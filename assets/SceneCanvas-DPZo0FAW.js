import{d as pS,o as mS,w as Td,a as _S,b as Ed,c as Ad,e as gS,r as wd}from"./index-D3Dz-mRk.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Su="171",vS=0,Cd=1,xS=2,Lh=1,yS=2,pi=3,Bi=0,xn=1,mi=2,Ni=0,is=1,Rl=2,Pd=3,Rd=4,SS=5,_r=100,MS=101,bS=102,TS=103,ES=104,AS=200,wS=201,CS=202,PS=203,Dl=204,Il=205,RS=206,DS=207,IS=208,LS=209,US=210,OS=211,NS=212,FS=213,BS=214,Ll=0,Ul=1,Ol=2,as=3,Nl=4,Fl=5,Bl=6,zl=7,Uh=0,zS=1,kS=2,Fi=0,VS=1,HS=2,GS=3,WS=4,jS=5,XS=6,qS=7,Oh=300,os=301,cs=302,kl=303,Vl=304,go=306,Hl=1e3,vr=1001,Gl=1002,jn=1003,YS=1004,Na=1005,$n=1006,Zc=1007,xr=1008,xi=1009,Nh=1010,Fh=1011,Ws=1012,Mu=1013,Sr=1014,_i=1015,js=1016,bu=1017,Tu=1018,ls=1020,Bh=35902,zh=1021,kh=1022,Wn=1023,Vh=1024,Hh=1025,rs=1026,us=1027,Gh=1028,Eu=1029,Wh=1030,Au=1031,wu=1033,oo=33776,co=33777,lo=33778,uo=33779,Wl=35840,jl=35841,Xl=35842,ql=35843,Yl=36196,Kl=37492,$l=37496,Zl=37808,Jl=37809,Ql=37810,eu=37811,tu=37812,nu=37813,iu=37814,ru=37815,su=37816,au=37817,ou=37818,cu=37819,lu=37820,uu=37821,fo=36492,fu=36494,du=36495,jh=36283,hu=36284,pu=36285,mu=36286,KS=3200,$S=3201,ZS=0,JS=1,Oi="",Rn="srgb",fs="srgb-linear",po="linear",Et="srgb",kr=7680,Dd=519,QS=512,eM=513,tM=514,Xh=515,nM=516,iM=517,rM=518,sM=519,Id=35044,Ld="300 es",gi=2e3,mo=2001;class hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jc=Math.PI/180,_u=180/Math.PI;function Xs(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function pt(r,e,t){return Math.max(e,Math.min(t,r))}function aM(r,e){return(r%e+e)%e}function Qc(r,e,t){return(1-t)*r+t*e}function Ns(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function gn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Mt{constructor(e=0,t=0){Mt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*s+e.x,this.y=o*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,n,s,o,l,u,f,h){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,u,f,h)}set(e,t,n,s,o,l,u,f,h){const m=this.elements;return m[0]=e,m[1]=s,m[2]=u,m[3]=t,m[4]=o,m[5]=f,m[6]=n,m[7]=l,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,l=n[0],u=n[3],f=n[6],h=n[1],m=n[4],g=n[7],v=n[2],x=n[5],b=n[8],C=s[0],y=s[3],p=s[6],U=s[1],I=s[4],T=s[7],j=s[2],F=s[5],B=s[8];return o[0]=l*C+u*U+f*j,o[3]=l*y+u*I+f*F,o[6]=l*p+u*T+f*B,o[1]=h*C+m*U+g*j,o[4]=h*y+m*I+g*F,o[7]=h*p+m*T+g*B,o[2]=v*C+x*U+b*j,o[5]=v*y+x*I+b*F,o[8]=v*p+x*T+b*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],u=e[5],f=e[6],h=e[7],m=e[8];return t*l*m-t*u*h-n*o*m+n*u*f+s*o*h-s*l*f}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],u=e[5],f=e[6],h=e[7],m=e[8],g=m*l-u*h,v=u*f-m*o,x=h*o-l*f,b=t*g+n*v+s*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=g*C,e[1]=(s*h-m*n)*C,e[2]=(u*n-s*l)*C,e[3]=v*C,e[4]=(m*t-s*f)*C,e[5]=(s*o-u*t)*C,e[6]=x*C,e[7]=(n*f-h*t)*C,e[8]=(l*t-n*o)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,l,u){const f=Math.cos(o),h=Math.sin(o);return this.set(n*f,n*h,-n*(f*l+h*u)+l+e,-s*h,s*f,-s*(-h*l+f*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const el=new tt;function qh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _o(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function oM(){const r=_o("canvas");return r.style.display="block",r}const Ud={};function es(r){r in Ud||(Ud[r]=!0,console.warn(r))}function cM(r,e,t){return new Promise(function(n,s){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function lM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function uM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Od=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fM(){const r={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Et&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Et&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?po:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[fs]:{primaries:e,whitePoint:n,transfer:po,toXYZ:Od,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Od,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),r}const gt=fM();function vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Vr;class dM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vr===void 0&&(Vr=_o("canvas")),Vr.width=e.width,Vr.height=e.height;const n=Vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=vi(o[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hM=0;class Yh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,u=s.length;l<u;l++)s[l].isDataTexture?o.push(tl(s[l].image)):o.push(tl(s[l]))}else o=tl(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function tl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?dM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pM=0;class yn extends hs{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,n=vr,s=vr,o=$n,l=xr,u=Wn,f=xi,h=yn.DEFAULT_ANISOTROPY,m=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=Xs(),this.name="",this.source=new Yh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=f,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hl:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hl:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Oh;yn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,n=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const f=e.elements,h=f[0],m=f[4],g=f[8],v=f[1],x=f[5],b=f[9],C=f[2],y=f[6],p=f[10];if(Math.abs(m-v)<.01&&Math.abs(g-C)<.01&&Math.abs(b-y)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+C)<.1&&Math.abs(b+y)<.1&&Math.abs(h+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(h+1)/2,T=(x+1)/2,j=(p+1)/2,F=(m+v)/4,B=(g+C)/4,W=(b+y)/4;return I>T&&I>j?I<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(I),s=F/n,o=B/n):T>j?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=F/s,o=W/s):j<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(j),n=B/o,s=W/o),this.set(n,s,o,t),this}let U=Math.sqrt((y-b)*(y-b)+(g-C)*(g-C)+(v-m)*(v-m));return Math.abs(U)<.001&&(U=1),this.x=(y-b)/U,this.y=(g-C)/U,this.z=(v-m)/U,this.w=Math.acos((h+x+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mM extends hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const l=n.count;for(let u=0;u<l;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Yh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends mM{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kh extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _M extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,l,u){let f=n[s+0],h=n[s+1],m=n[s+2],g=n[s+3];const v=o[l+0],x=o[l+1],b=o[l+2],C=o[l+3];if(u===0){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(u===1){e[t+0]=v,e[t+1]=x,e[t+2]=b,e[t+3]=C;return}if(g!==C||f!==v||h!==x||m!==b){let y=1-u;const p=f*v+h*x+m*b+g*C,U=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){const j=Math.sqrt(I),F=Math.atan2(j,p*U);y=Math.sin(y*F)/j,u=Math.sin(u*F)/j}const T=u*U;if(f=f*y+v*T,h=h*y+x*T,m=m*y+b*T,g=g*y+C*T,y===1-u){const j=1/Math.sqrt(f*f+h*h+m*m+g*g);f*=j,h*=j,m*=j,g*=j}}e[t]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,o,l){const u=n[s],f=n[s+1],h=n[s+2],m=n[s+3],g=o[l],v=o[l+1],x=o[l+2],b=o[l+3];return e[t]=u*b+m*g+f*x-h*v,e[t+1]=f*b+m*v+h*g-u*x,e[t+2]=h*b+m*x+u*v-f*g,e[t+3]=m*b-u*g-f*v-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,l=e._order,u=Math.cos,f=Math.sin,h=u(n/2),m=u(s/2),g=u(o/2),v=f(n/2),x=f(s/2),b=f(o/2);switch(l){case"XYZ":this._x=v*m*g+h*x*b,this._y=h*x*g-v*m*b,this._z=h*m*b+v*x*g,this._w=h*m*g-v*x*b;break;case"YXZ":this._x=v*m*g+h*x*b,this._y=h*x*g-v*m*b,this._z=h*m*b-v*x*g,this._w=h*m*g+v*x*b;break;case"ZXY":this._x=v*m*g-h*x*b,this._y=h*x*g+v*m*b,this._z=h*m*b+v*x*g,this._w=h*m*g-v*x*b;break;case"ZYX":this._x=v*m*g-h*x*b,this._y=h*x*g+v*m*b,this._z=h*m*b-v*x*g,this._w=h*m*g+v*x*b;break;case"YZX":this._x=v*m*g+h*x*b,this._y=h*x*g+v*m*b,this._z=h*m*b-v*x*g,this._w=h*m*g-v*x*b;break;case"XZY":this._x=v*m*g-h*x*b,this._y=h*x*g-v*m*b,this._z=h*m*b+v*x*g,this._w=h*m*g+v*x*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],l=t[1],u=t[5],f=t[9],h=t[2],m=t[6],g=t[10],v=n+u+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(m-f)*x,this._y=(o-h)*x,this._z=(l-s)*x}else if(n>u&&n>g){const x=2*Math.sqrt(1+n-u-g);this._w=(m-f)/x,this._x=.25*x,this._y=(s+l)/x,this._z=(o+h)/x}else if(u>g){const x=2*Math.sqrt(1+u-n-g);this._w=(o-h)/x,this._x=(s+l)/x,this._y=.25*x,this._z=(f+m)/x}else{const x=2*Math.sqrt(1+g-n-u);this._w=(l-s)/x,this._x=(o+h)/x,this._y=(f+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,l=e._w,u=t._x,f=t._y,h=t._z,m=t._w;return this._x=n*m+l*u+s*h-o*f,this._y=s*m+l*f+o*u-n*h,this._z=o*m+l*h+n*f-s*u,this._w=l*m-n*u-s*f-o*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,l=this._w;let u=l*e._w+n*e._x+s*e._y+o*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=l,this._x=n,this._y=s,this._z=o,this;const f=1-u*u;if(f<=Number.EPSILON){const x=1-t;return this._w=x*l+t*this._w,this._x=x*n+t*this._x,this._y=x*s+t*this._y,this._z=x*o+t*this._z,this.normalize(),this}const h=Math.sqrt(f),m=Math.atan2(h,u),g=Math.sin((1-t)*m)/h,v=Math.sin(t*m)/h;return this._w=l*g+this._w*v,this._x=n*g+this._x*v,this._y=s*g+this._y*v,this._z=o*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,n=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,l=e.y,u=e.z,f=e.w,h=2*(l*s-u*n),m=2*(u*t-o*s),g=2*(o*n-l*t);return this.x=t+f*h+l*g-u*m,this.y=n+f*m+u*h-o*g,this.z=s+f*g+o*m-l*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,l=t.x,u=t.y,f=t.z;return this.x=s*f-o*u,this.y=o*l-n*f,this.z=n*u-s*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nl=new X,Fd=new qs;class Ys{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let l=0,u=o.count;l<u;l++)e.isMesh===!0?e.getVertexPosition(l,kn):kn.fromBufferAttribute(o,l),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}const s=e.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Ba.subVectors(this.max,Fs),Hr.subVectors(e.a,Fs),Gr.subVectors(e.b,Fs),Wr.subVectors(e.c,Fs),Pi.subVectors(Gr,Hr),Ri.subVectors(Wr,Gr),cr.subVectors(Hr,Wr);let t=[0,-Pi.z,Pi.y,0,-Ri.z,Ri.y,0,-cr.z,cr.y,Pi.z,0,-Pi.x,Ri.z,0,-Ri.x,cr.z,0,-cr.x,-Pi.y,Pi.x,0,-Ri.y,Ri.x,0,-cr.y,cr.x,0];return!il(t,Hr,Gr,Wr,Ba)||(t=[1,0,0,0,1,0,0,0,1],!il(t,Hr,Gr,Wr,Ba))?!1:(za.crossVectors(Pi,Ri),t=[za.x,za.y,za.z],il(t,Hr,Gr,Wr,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new X,new X,new X,new X,new X,new X,new X,new X],kn=new X,Fa=new Ys,Hr=new X,Gr=new X,Wr=new X,Pi=new X,Ri=new X,cr=new X,Fs=new X,Ba=new X,za=new X,lr=new X;function il(r,e,t,n,s){for(let o=0,l=r.length-3;o<=l;o+=3){lr.fromArray(r,o);const u=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),f=e.dot(lr),h=t.dot(lr),m=n.dot(lr);if(Math.max(-Math.max(f,h,m),Math.min(f,h,m))>u)return!1}return!0}const gM=new Ys,Bs=new X,rl=new X;class vo{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gM.setFromPoints(e).getCenter(n);let s=0;for(let o=0,l=e.length;o<l;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(rl)),this.expandByPoint(Bs.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ui=new X,sl=new X,ka=new X,Di=new X,al=new X,Va=new X,ol=new X;class $h{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sl.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(sl);const o=e.distanceTo(t)*.5,l=-this.direction.dot(ka),u=Di.dot(this.direction),f=-Di.dot(ka),h=Di.lengthSq(),m=Math.abs(1-l*l);let g,v,x,b;if(m>0)if(g=l*f-u,v=l*u-f,b=o*m,g>=0)if(v>=-b)if(v<=b){const C=1/m;g*=C,v*=C,x=g*(g+l*v+2*u)+v*(l*g+v+2*f)+h}else v=o,g=Math.max(0,-(l*v+u)),x=-g*g+v*(v+2*f)+h;else v=-o,g=Math.max(0,-(l*v+u)),x=-g*g+v*(v+2*f)+h;else v<=-b?(g=Math.max(0,-(-l*o+u)),v=g>0?-o:Math.min(Math.max(-o,-f),o),x=-g*g+v*(v+2*f)+h):v<=b?(g=0,v=Math.min(Math.max(-o,-f),o),x=v*(v+2*f)+h):(g=Math.max(0,-(l*o+u)),v=g>0?o:Math.min(Math.max(-o,-f),o),x=-g*g+v*(v+2*f)+h);else v=l>0?-o:o,g=Math.max(0,-(l*v+u)),x=-g*g+v*(v+2*f)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(sl).addScaledVector(ka,v),x}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),s=ui.dot(ui)-n*n,o=e.radius*e.radius;if(s>o)return null;const l=Math.sqrt(o-s),u=n-l,f=n+l;return f<0?null:u<0?this.at(f,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,l,u,f;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(n=(e.min.x-v.x)*h,s=(e.max.x-v.x)*h):(n=(e.max.x-v.x)*h,s=(e.min.x-v.x)*h),m>=0?(o=(e.min.y-v.y)*m,l=(e.max.y-v.y)*m):(o=(e.max.y-v.y)*m,l=(e.min.y-v.y)*m),n>l||o>s||((o>n||isNaN(n))&&(n=o),(l<s||isNaN(s))&&(s=l),g>=0?(u=(e.min.z-v.z)*g,f=(e.max.z-v.z)*g):(u=(e.max.z-v.z)*g,f=(e.min.z-v.z)*g),n>f||u>s)||((u>n||n!==n)&&(n=u),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,o){al.subVectors(t,e),Va.subVectors(n,e),ol.crossVectors(al,Va);let l=this.direction.dot(ol),u;if(l>0){if(s)return null;u=1}else if(l<0)u=-1,l=-l;else return null;Di.subVectors(this.origin,e);const f=u*this.direction.dot(Va.crossVectors(Di,Va));if(f<0)return null;const h=u*this.direction.dot(al.cross(Di));if(h<0||f+h>l)return null;const m=-u*Di.dot(ol);return m<0?null:this.at(m/l,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,n,s,o,l,u,f,h,m,g,v,x,b,C,y){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,u,f,h,m,g,v,x,b,C,y)}set(e,t,n,s,o,l,u,f,h,m,g,v,x,b,C,y){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=l,p[9]=u,p[13]=f,p[2]=h,p[6]=m,p[10]=g,p[14]=v,p[3]=x,p[7]=b,p[11]=C,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),o=1/jr.setFromMatrixColumn(e,1).length(),l=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,l=Math.cos(n),u=Math.sin(n),f=Math.cos(s),h=Math.sin(s),m=Math.cos(o),g=Math.sin(o);if(e.order==="XYZ"){const v=l*m,x=l*g,b=u*m,C=u*g;t[0]=f*m,t[4]=-f*g,t[8]=h,t[1]=x+b*h,t[5]=v-C*h,t[9]=-u*f,t[2]=C-v*h,t[6]=b+x*h,t[10]=l*f}else if(e.order==="YXZ"){const v=f*m,x=f*g,b=h*m,C=h*g;t[0]=v+C*u,t[4]=b*u-x,t[8]=l*h,t[1]=l*g,t[5]=l*m,t[9]=-u,t[2]=x*u-b,t[6]=C+v*u,t[10]=l*f}else if(e.order==="ZXY"){const v=f*m,x=f*g,b=h*m,C=h*g;t[0]=v-C*u,t[4]=-l*g,t[8]=b+x*u,t[1]=x+b*u,t[5]=l*m,t[9]=C-v*u,t[2]=-l*h,t[6]=u,t[10]=l*f}else if(e.order==="ZYX"){const v=l*m,x=l*g,b=u*m,C=u*g;t[0]=f*m,t[4]=b*h-x,t[8]=v*h+C,t[1]=f*g,t[5]=C*h+v,t[9]=x*h-b,t[2]=-h,t[6]=u*f,t[10]=l*f}else if(e.order==="YZX"){const v=l*f,x=l*h,b=u*f,C=u*h;t[0]=f*m,t[4]=C-v*g,t[8]=b*g+x,t[1]=g,t[5]=l*m,t[9]=-u*m,t[2]=-h*m,t[6]=x*g+b,t[10]=v-C*g}else if(e.order==="XZY"){const v=l*f,x=l*h,b=u*f,C=u*h;t[0]=f*m,t[4]=-g,t[8]=h*m,t[1]=v*g+C,t[5]=l*m,t[9]=x*g-b,t[2]=b*g-x,t[6]=u*m,t[10]=C*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vM,e,xM)}lookAt(e,t,n){const s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ii.crossVectors(n,Cn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ii.crossVectors(n,Cn)),Ii.normalize(),Ha.crossVectors(Cn,Ii),s[0]=Ii.x,s[4]=Ha.x,s[8]=Cn.x,s[1]=Ii.y,s[5]=Ha.y,s[9]=Cn.y,s[2]=Ii.z,s[6]=Ha.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,l=n[0],u=n[4],f=n[8],h=n[12],m=n[1],g=n[5],v=n[9],x=n[13],b=n[2],C=n[6],y=n[10],p=n[14],U=n[3],I=n[7],T=n[11],j=n[15],F=s[0],B=s[4],W=s[8],R=s[12],w=s[1],z=s[5],ae=s[9],J=s[13],re=s[2],fe=s[6],K=s[10],me=s[14],te=s[3],xe=s[7],Se=s[11],Fe=s[15];return o[0]=l*F+u*w+f*re+h*te,o[4]=l*B+u*z+f*fe+h*xe,o[8]=l*W+u*ae+f*K+h*Se,o[12]=l*R+u*J+f*me+h*Fe,o[1]=m*F+g*w+v*re+x*te,o[5]=m*B+g*z+v*fe+x*xe,o[9]=m*W+g*ae+v*K+x*Se,o[13]=m*R+g*J+v*me+x*Fe,o[2]=b*F+C*w+y*re+p*te,o[6]=b*B+C*z+y*fe+p*xe,o[10]=b*W+C*ae+y*K+p*Se,o[14]=b*R+C*J+y*me+p*Fe,o[3]=U*F+I*w+T*re+j*te,o[7]=U*B+I*z+T*fe+j*xe,o[11]=U*W+I*ae+T*K+j*Se,o[15]=U*R+I*J+T*me+j*Fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],l=e[1],u=e[5],f=e[9],h=e[13],m=e[2],g=e[6],v=e[10],x=e[14],b=e[3],C=e[7],y=e[11],p=e[15];return b*(+o*f*g-s*h*g-o*u*v+n*h*v+s*u*x-n*f*x)+C*(+t*f*x-t*h*v+o*l*v-s*l*x+s*h*m-o*f*m)+y*(+t*h*g-t*u*x-o*l*g+n*l*x+o*u*m-n*h*m)+p*(-s*u*m-t*f*g+t*u*v+s*l*g-n*l*v+n*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],u=e[5],f=e[6],h=e[7],m=e[8],g=e[9],v=e[10],x=e[11],b=e[12],C=e[13],y=e[14],p=e[15],U=g*y*h-C*v*h+C*f*x-u*y*x-g*f*p+u*v*p,I=b*v*h-m*y*h-b*f*x+l*y*x+m*f*p-l*v*p,T=m*C*h-b*g*h+b*u*x-l*C*x-m*u*p+l*g*p,j=b*g*f-m*C*f-b*u*v+l*C*v+m*u*y-l*g*y,F=t*U+n*I+s*T+o*j;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return e[0]=U*B,e[1]=(C*v*o-g*y*o-C*s*x+n*y*x+g*s*p-n*v*p)*B,e[2]=(u*y*o-C*f*o+C*s*h-n*y*h-u*s*p+n*f*p)*B,e[3]=(g*f*o-u*v*o-g*s*h+n*v*h+u*s*x-n*f*x)*B,e[4]=I*B,e[5]=(m*y*o-b*v*o+b*s*x-t*y*x-m*s*p+t*v*p)*B,e[6]=(b*f*o-l*y*o-b*s*h+t*y*h+l*s*p-t*f*p)*B,e[7]=(l*v*o-m*f*o+m*s*h-t*v*h-l*s*x+t*f*x)*B,e[8]=T*B,e[9]=(b*g*o-m*C*o-b*n*x+t*C*x+m*n*p-t*g*p)*B,e[10]=(l*C*o-b*u*o+b*n*h-t*C*h-l*n*p+t*u*p)*B,e[11]=(m*u*o-l*g*o-m*n*h+t*g*h+l*n*x-t*u*x)*B,e[12]=j*B,e[13]=(m*C*s-b*g*s+b*n*v-t*C*v-m*n*y+t*g*y)*B,e[14]=(b*u*s-l*C*s-b*n*f+t*C*f+l*n*y-t*u*y)*B,e[15]=(l*g*s-m*u*s+m*n*f-t*g*f-l*n*v+t*u*v)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,l=e.x,u=e.y,f=e.z,h=o*l,m=o*u;return this.set(h*l+n,h*u-s*f,h*f+s*u,0,h*u+s*f,m*u+n,m*f-s*l,0,h*f-s*u,m*f+s*l,o*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,l){return this.set(1,n,o,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,l=t._y,u=t._z,f=t._w,h=o+o,m=l+l,g=u+u,v=o*h,x=o*m,b=o*g,C=l*m,y=l*g,p=u*g,U=f*h,I=f*m,T=f*g,j=n.x,F=n.y,B=n.z;return s[0]=(1-(C+p))*j,s[1]=(x+T)*j,s[2]=(b-I)*j,s[3]=0,s[4]=(x-T)*F,s[5]=(1-(v+p))*F,s[6]=(y+U)*F,s[7]=0,s[8]=(b+I)*B,s[9]=(y-U)*B,s[10]=(1-(v+C))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=jr.set(s[0],s[1],s[2]).length();const l=jr.set(s[4],s[5],s[6]).length(),u=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);const h=1/o,m=1/l,g=1/u;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=m,Vn.elements[5]*=m,Vn.elements[6]*=m,Vn.elements[8]*=g,Vn.elements[9]*=g,Vn.elements[10]*=g,t.setFromRotationMatrix(Vn),n.x=o,n.y=l,n.z=u,this}makePerspective(e,t,n,s,o,l,u=gi){const f=this.elements,h=2*o/(t-e),m=2*o/(n-s),g=(t+e)/(t-e),v=(n+s)/(n-s);let x,b;if(u===gi)x=-(l+o)/(l-o),b=-2*l*o/(l-o);else if(u===mo)x=-l/(l-o),b=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=h,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,o,l,u=gi){const f=this.elements,h=1/(t-e),m=1/(n-s),g=1/(l-o),v=(t+e)*h,x=(n+s)*m;let b,C;if(u===gi)b=(l+o)*g,C=-2*g;else if(u===mo)b=o*g,C=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=2*h,f[4]=0,f[8]=0,f[12]=-v,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-x,f[2]=0,f[6]=0,f[10]=C,f[14]=-b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const jr=new X,Vn=new Bt,vM=new X(0,0,0),xM=new X(1,1,1),Ii=new X,Ha=new X,Cn=new X,Bd=new Bt,zd=new qs;class yi{constructor(e=0,t=0,n=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],l=s[4],u=s[8],f=s[1],h=s[5],m=s[9],g=s[2],v=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(f,o));break;case"ZYX":this._y=Math.asin(-pt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(f,o)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-m,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yM=0;const kd=new X,Xr=new qs,fi=new Bt,Ga=new X,zs=new X,SM=new X,MM=new qs,Vd=new X(1,0,0),Hd=new X(0,1,0),Gd=new X(0,0,1),Wd={type:"added"},bM={type:"removed"},qr={type:"childadded",child:null},cl={type:"childremoved",child:null};class rn extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new X,t=new yi,n=new qs,s=new X(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new tt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(zs,Ga,this.up):fi.lookAt(Ga,zs,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(fi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bM),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,SM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,MM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(u,f){return u[f.uuid]===void 0&&(u[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const f=u.shapes;if(Array.isArray(f))for(let h=0,m=f.length;h<m;h++){const g=f[h];o(e.shapes,g)}else o(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let f=0,h=this.material.length;f<h;f++)u.push(o(e.materials,this.material[f]));s.material=u}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const f=this.animations[u];s.animations.push(o(e.animations,f))}}if(t){const u=l(e.geometries),f=l(e.materials),h=l(e.textures),m=l(e.images),g=l(e.shapes),v=l(e.skeletons),x=l(e.animations),b=l(e.nodes);u.length>0&&(n.geometries=u),f.length>0&&(n.materials=f),h.length>0&&(n.textures=h),m.length>0&&(n.images=m),g.length>0&&(n.shapes=g),v.length>0&&(n.skeletons=v),x.length>0&&(n.animations=x),b.length>0&&(n.nodes=b)}return n.object=s,n;function l(u){const f=[];for(const h in u){const m=u[h];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}rn.DEFAULT_UP=new X(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new X,di=new X,ll=new X,hi=new X,Yr=new X,Kr=new X,jd=new X,ul=new X,fl=new X,dl=new X,hl=new At,pl=new At,ml=new At;class Gn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Hn.subVectors(s,t),di.subVectors(n,t),ll.subVectors(e,t);const l=Hn.dot(Hn),u=Hn.dot(di),f=Hn.dot(ll),h=di.dot(di),m=di.dot(ll),g=l*h-u*u;if(g===0)return o.set(0,0,0),null;const v=1/g,x=(h*f-u*m)*v,b=(l*m-u*f)*v;return o.set(1-x-b,b,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,o,l,u,f){return this.getBarycoord(e,t,n,s,hi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,hi.x),f.addScaledVector(l,hi.y),f.addScaledVector(u,hi.z),f)}static getInterpolatedAttribute(e,t,n,s,o,l){return hl.setScalar(0),pl.setScalar(0),ml.setScalar(0),hl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,s),l.setScalar(0),l.addScaledVector(hl,o.x),l.addScaledVector(pl,o.y),l.addScaledVector(ml,o.z),l}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),di.subVectors(e,t),Hn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let l,u;Yr.subVectors(s,n),Kr.subVectors(o,n),ul.subVectors(e,n);const f=Yr.dot(ul),h=Kr.dot(ul);if(f<=0&&h<=0)return t.copy(n);fl.subVectors(e,s);const m=Yr.dot(fl),g=Kr.dot(fl);if(m>=0&&g<=m)return t.copy(s);const v=f*g-m*h;if(v<=0&&f>=0&&m<=0)return l=f/(f-m),t.copy(n).addScaledVector(Yr,l);dl.subVectors(e,o);const x=Yr.dot(dl),b=Kr.dot(dl);if(b>=0&&x<=b)return t.copy(o);const C=x*h-f*b;if(C<=0&&h>=0&&b<=0)return u=h/(h-b),t.copy(n).addScaledVector(Kr,u);const y=m*b-x*g;if(y<=0&&g-m>=0&&x-b>=0)return jd.subVectors(o,s),u=(g-m)/(g-m+(x-b)),t.copy(s).addScaledVector(jd,u);const p=1/(y+C+v);return l=C*p,u=v*p,t.copy(n).addScaledVector(Yr,l).addScaledVector(Kr,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function _l(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=aM(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=_l(l,o,e+1/3),this.g=_l(l,o,e),this.b=_l(l,o,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const l=s[1],u=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=Jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return gt.fromWorkingColorSpace(fn.copy(this),e),Math.round(pt(fn.r*255,0,255))*65536+Math.round(pt(fn.g*255,0,255))*256+Math.round(pt(fn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(fn.copy(this),t);const n=fn.r,s=fn.g,o=fn.b,l=Math.max(n,s,o),u=Math.min(n,s,o);let f,h;const m=(u+l)/2;if(u===l)f=0,h=0;else{const g=l-u;switch(h=m<=.5?g/(l+u):g/(2-l-u),l){case n:f=(s-o)/g+(s<o?6:0);break;case s:f=(o-n)/g+2;break;case o:f=(n-s)/g+4;break}f/=6}return e.h=f,e.s=h,e.l=m,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Rn){gt.fromWorkingColorSpace(fn.copy(this),e);const t=fn.r,n=fn.g,s=fn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Wa);const n=Qc(Li.h,Wa.h,t),s=Qc(Li.s,Wa.s,t),o=Qc(Li.l,Wa.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new ht;ht.NAMES=Jh;let TM=0;class Ks extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=is,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Il,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}if(t){const o=s(e.textures),l=s(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qh extends Ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new X,ja=new Mt;class In{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),o=gn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Id&&(e.usage=this.usage),e}}class ep extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tp extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yr extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}}let EM=0;const Nn=new Bt,gl=new rn,$r=new X,Pn=new Ys,ks=new Ys,en=new X;class Si extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?tp:ep)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new tt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const l=e[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new yr(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];Pn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){const u=t[o];ks.setFromBufferAttribute(u),this.morphTargetsRelative?(en.addVectors(Pn.min,ks.min),Pn.expandByPoint(en),en.addVectors(Pn.max,ks.max),Pn.expandByPoint(en)):(Pn.expandByPoint(ks.min),Pn.expandByPoint(ks.max))}Pn.getCenter(n);let s=0;for(let o=0,l=e.count;o<l;o++)en.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(en));if(t)for(let o=0,l=t.length;o<l;o++){const u=t[o],f=this.morphTargetsRelative;for(let h=0,m=u.count;h<m;h++)en.fromBufferAttribute(u,h),f&&($r.fromBufferAttribute(e,h),en.add($r)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*n.count),4));const l=this.getAttribute("tangent"),u=[],f=[];for(let W=0;W<n.count;W++)u[W]=new X,f[W]=new X;const h=new X,m=new X,g=new X,v=new Mt,x=new Mt,b=new Mt,C=new X,y=new X;function p(W,R,w){h.fromBufferAttribute(n,W),m.fromBufferAttribute(n,R),g.fromBufferAttribute(n,w),v.fromBufferAttribute(o,W),x.fromBufferAttribute(o,R),b.fromBufferAttribute(o,w),m.sub(h),g.sub(h),x.sub(v),b.sub(v);const z=1/(x.x*b.y-b.x*x.y);isFinite(z)&&(C.copy(m).multiplyScalar(b.y).addScaledVector(g,-x.y).multiplyScalar(z),y.copy(g).multiplyScalar(x.x).addScaledVector(m,-b.x).multiplyScalar(z),u[W].add(C),u[R].add(C),u[w].add(C),f[W].add(y),f[R].add(y),f[w].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let W=0,R=U.length;W<R;++W){const w=U[W],z=w.start,ae=w.count;for(let J=z,re=z+ae;J<re;J+=3)p(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const I=new X,T=new X,j=new X,F=new X;function B(W){j.fromBufferAttribute(s,W),F.copy(j);const R=u[W];I.copy(R),I.sub(j.multiplyScalar(j.dot(R))).normalize(),T.crossVectors(F,R);const z=T.dot(f[W])<0?-1:1;l.setXYZW(W,I.x,I.y,I.z,z)}for(let W=0,R=U.length;W<R;++W){const w=U[W],z=w.start,ae=w.count;for(let J=z,re=z+ae;J<re;J+=3)B(e.getX(J+0)),B(e.getX(J+1)),B(e.getX(J+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let v=0,x=n.count;v<x;v++)n.setXYZ(v,0,0,0);const s=new X,o=new X,l=new X,u=new X,f=new X,h=new X,m=new X,g=new X;if(e)for(let v=0,x=e.count;v<x;v+=3){const b=e.getX(v+0),C=e.getX(v+1),y=e.getX(v+2);s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,C),l.fromBufferAttribute(t,y),m.subVectors(l,o),g.subVectors(s,o),m.cross(g),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.add(m),f.add(m),h.add(m),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(C,f.x,f.y,f.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let v=0,x=t.count;v<x;v+=3)s.fromBufferAttribute(t,v+0),o.fromBufferAttribute(t,v+1),l.fromBufferAttribute(t,v+2),m.subVectors(l,o),g.subVectors(s,o),m.cross(g),n.setXYZ(v+0,m.x,m.y,m.z),n.setXYZ(v+1,m.x,m.y,m.z),n.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(u,f){const h=u.array,m=u.itemSize,g=u.normalized,v=new h.constructor(f.length*m);let x=0,b=0;for(let C=0,y=f.length;C<y;C++){u.isInterleavedBufferAttribute?x=f[C]*u.data.stride+u.offset:x=f[C]*m;for(let p=0;p<m;p++)v[b++]=h[x++]}return new In(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Si,n=this.index.array,s=this.attributes;for(const u in s){const f=s[u],h=e(f,n);t.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const f=[],h=o[u];for(let m=0,g=h.length;m<g;m++){const v=h[m],x=e(v,n);f.push(x)}t.morphAttributes[u]=f}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let u=0,f=l.length;u<f;u++){const h=l[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const h=n[f];e.data.attributes[f]=h.toJSON(e.data)}const s={};let o=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],m=[];for(let g=0,v=h.length;g<v;g++){const x=h[g];m.push(x.toJSON(e.data))}m.length>0&&(s[f]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const m=s[h];this.setAttribute(h,m.clone(t))}const o=e.morphAttributes;for(const h in o){const m=[],g=o[h];for(let v=0,x=g.length;v<x;v++)m.push(g[v].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let h=0,m=l.length;h<m;h++){const g=l[h];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xd=new Bt,ur=new $h,Xa=new vo,qd=new X,qa=new X,Ya=new X,Ka=new X,vl=new X,$a=new X,Yd=new X,Za=new X;class Zn extends rn{constructor(e=new Si,t=new Qh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(o&&u){$a.set(0,0,0);for(let f=0,h=o.length;f<h;f++){const m=u[f],g=o[f];m!==0&&(vl.fromBufferAttribute(g,e),l?$a.addScaledVector(vl,m):$a.addScaledVector(vl.sub(t),m))}t.add($a)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(o),ur.copy(e.ray).recast(e.near),!(Xa.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Xa,qd)===null||ur.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Xd.copy(o).invert(),ur.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let s;const o=this.geometry,l=this.material,u=o.index,f=o.attributes.position,h=o.attributes.uv,m=o.attributes.uv1,g=o.attributes.normal,v=o.groups,x=o.drawRange;if(u!==null)if(Array.isArray(l))for(let b=0,C=v.length;b<C;b++){const y=v[b],p=l[y.materialIndex],U=Math.max(y.start,x.start),I=Math.min(u.count,Math.min(y.start+y.count,x.start+x.count));for(let T=U,j=I;T<j;T+=3){const F=u.getX(T),B=u.getX(T+1),W=u.getX(T+2);s=Ja(this,p,e,n,h,m,g,F,B,W),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const b=Math.max(0,x.start),C=Math.min(u.count,x.start+x.count);for(let y=b,p=C;y<p;y+=3){const U=u.getX(y),I=u.getX(y+1),T=u.getX(y+2);s=Ja(this,l,e,n,h,m,g,U,I,T),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(l))for(let b=0,C=v.length;b<C;b++){const y=v[b],p=l[y.materialIndex],U=Math.max(y.start,x.start),I=Math.min(f.count,Math.min(y.start+y.count,x.start+x.count));for(let T=U,j=I;T<j;T+=3){const F=T,B=T+1,W=T+2;s=Ja(this,p,e,n,h,m,g,F,B,W),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const b=Math.max(0,x.start),C=Math.min(f.count,x.start+x.count);for(let y=b,p=C;y<p;y+=3){const U=y,I=y+1,T=y+2;s=Ja(this,l,e,n,h,m,g,U,I,T),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}}function AM(r,e,t,n,s,o,l,u){let f;if(e.side===xn?f=n.intersectTriangle(l,o,s,!0,u):f=n.intersectTriangle(s,o,l,e.side===Bi,u),f===null)return null;Za.copy(u),Za.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Za);return h<t.near||h>t.far?null:{distance:h,point:Za.clone(),object:r}}function Ja(r,e,t,n,s,o,l,u,f,h){r.getVertexPosition(u,qa),r.getVertexPosition(f,Ya),r.getVertexPosition(h,Ka);const m=AM(r,e,t,n,qa,Ya,Ka,Yd);if(m){const g=new X;Gn.getBarycoord(Yd,qa,Ya,Ka,g),s&&(m.uv=Gn.getInterpolatedAttribute(s,u,f,h,g,new Mt)),o&&(m.uv1=Gn.getInterpolatedAttribute(o,u,f,h,g,new Mt)),l&&(m.normal=Gn.getInterpolatedAttribute(l,u,f,h,g,new X),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));const v={a:u,b:f,c:h,normal:new X,materialIndex:0};Gn.getNormal(qa,Ya,Ka,v.normal),m.face=v,m.barycoord=g}return m}class $s extends Si{constructor(e=1,t=1,n=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:l};const u=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);const f=[],h=[],m=[],g=[];let v=0,x=0;b("z","y","x",-1,-1,n,t,e,l,o,0),b("z","y","x",1,-1,n,t,-e,l,o,1),b("x","z","y",1,1,e,n,t,s,l,2),b("x","z","y",1,-1,e,n,-t,s,l,3),b("x","y","z",1,-1,e,t,n,s,o,4),b("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(f),this.setAttribute("position",new yr(h,3)),this.setAttribute("normal",new yr(m,3)),this.setAttribute("uv",new yr(g,2));function b(C,y,p,U,I,T,j,F,B,W,R){const w=T/B,z=j/W,ae=T/2,J=j/2,re=F/2,fe=B+1,K=W+1;let me=0,te=0;const xe=new X;for(let Se=0;Se<K;Se++){const Fe=Se*z-J;for(let de=0;de<fe;de++){const Ge=de*w-ae;xe[C]=Ge*U,xe[y]=Fe*I,xe[p]=re,h.push(xe.x,xe.y,xe.z),xe[C]=0,xe[y]=0,xe[p]=F>0?1:-1,m.push(xe.x,xe.y,xe.z),g.push(de/B),g.push(1-Se/W),me+=1}}for(let Se=0;Se<W;Se++)for(let Fe=0;Fe<B;Fe++){const de=v+Fe+fe*Se,Ge=v+Fe+fe*(Se+1),ie=v+(Fe+1)+fe*(Se+1),le=v+(Fe+1)+fe*Se;f.push(de,Ge,le),f.push(Ge,ie,le),te+=6}u.addGroup(x,te,R),x+=te,v+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ds(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const s=r[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(r){const e={};for(let t=0;t<r.length;t++){const n=ds(r[t]);for(const s in n)e[s]=n[s]}return e}function wM(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function np(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const CM={clone:ds,merge:pn};var PM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PM,this.fragmentShader=RM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=wM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ip extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new X,Kd=new Mt,$d=new Mt;class Dn extends ip{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_u*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _u*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,$d),t.subVectors($d,Kd)}setViewOffset(e,t,n,s,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const l=this.view;if(this.view!==null&&this.view.enabled){const f=l.fullWidth,h=l.fullHeight;o+=l.offsetX*s/f,t-=l.offsetY*n/h,s*=l.width/f,n*=l.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zr=-90,Jr=1;class DM extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(Zr,Jr,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Zr,Jr,e,t);o.layers=this.layers,this.add(o);const l=new Dn(Zr,Jr,e,t);l.layers=this.layers,this.add(l);const u=new Dn(Zr,Jr,e,t);u.layers=this.layers,this.add(u);const f=new Dn(Zr,Jr,e,t);f.layers=this.layers,this.add(f);const h=new Dn(Zr,Jr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,l,u,f]=t;for(const h of t)this.remove(h);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,l,u,f,h,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const C=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,l),e.setRenderTarget(n,2,s),e.render(t,u),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=C,e.setRenderTarget(n,5,s),e.render(t,m),e.setRenderTarget(g,v,x),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}}class rp extends yn{constructor(e,t,n,s,o,l,u,f,h,m){e=e!==void 0?e:[],t=t!==void 0?t:os,super(e,t,n,s,o,l,u,f,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class IM extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),o=new Jn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ni});o.uniforms.tEquirect.value=t;const l=new Zn(s,o),u=t.minFilter;return t.minFilter===xr&&(t.minFilter=$n),new DM(1,10,this).update(e,l),t.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(o)}}class LM extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xl=new X,UM=new X,OM=new tt;class pr{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=xl.subVectors(n,t).cross(UM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||OM.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new vo,Qa=new X;class Cu{constructor(e=new pr,t=new pr,n=new pr,s=new pr,o=new pr,l=new pr){this.planes=[e,t,n,s,o,l]}set(e,t,n,s,o,l){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(n),u[3].copy(s),u[4].copy(o),u[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi){const n=this.planes,s=e.elements,o=s[0],l=s[1],u=s[2],f=s[3],h=s[4],m=s[5],g=s[6],v=s[7],x=s[8],b=s[9],C=s[10],y=s[11],p=s[12],U=s[13],I=s[14],T=s[15];if(n[0].setComponents(f-o,v-h,y-x,T-p).normalize(),n[1].setComponents(f+o,v+h,y+x,T+p).normalize(),n[2].setComponents(f+l,v+m,y+b,T+U).normalize(),n[3].setComponents(f-l,v-m,y-b,T-U).normalize(),n[4].setComponents(f-u,v-g,y-C,T-I).normalize(),t===gi)n[5].setComponents(f+u,v+g,y+C,T+I).normalize();else if(t===mo)n[5].setComponents(u,g,C,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class NM extends Ks{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zd=new Bt,gu=new $h,eo=new vo,to=new X;class FM extends rn{constructor(e=new Si,t=new NM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=o,e.ray.intersectsSphere(eo)===!1)return;Zd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Zd);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=u*u,h=n.index,g=n.attributes.position;if(h!==null){const v=Math.max(0,l.start),x=Math.min(h.count,l.start+l.count);for(let b=v,C=x;b<C;b++){const y=h.getX(b);to.fromBufferAttribute(g,y),Jd(to,y,f,s,e,t,this)}}else{const v=Math.max(0,l.start),x=Math.min(g.count,l.start+l.count);for(let b=v,C=x;b<C;b++)to.fromBufferAttribute(g,b),Jd(to,b,f,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function Jd(r,e,t,n,s,o,l){const u=gu.distanceSqToPoint(r);if(u<t){const f=new X;gu.closestPointToPoint(r,f),f.applyMatrix4(n);const h=s.ray.origin.distanceTo(f);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(u),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}class no extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class sp extends yn{constructor(e,t,n,s,o,l,u,f,h,m=rs){if(m!==rs&&m!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===rs&&(n=Sr),n===void 0&&m===us&&(n=ls),super(null,s,o,l,u,f,m,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:jn,this.minFilter=f!==void 0?f:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zs extends Si{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,l=t/2,u=Math.floor(n),f=Math.floor(s),h=u+1,m=f+1,g=e/u,v=t/f,x=[],b=[],C=[],y=[];for(let p=0;p<m;p++){const U=p*v-l;for(let I=0;I<h;I++){const T=I*g-o;b.push(T,-U,0),C.push(0,0,1),y.push(I/u),y.push(1-p/f)}}for(let p=0;p<f;p++)for(let U=0;U<u;U++){const I=U+h*p,T=U+h*(p+1),j=U+1+h*(p+1),F=U+1+h*p;x.push(I,T,F),x.push(T,j,F)}this.setIndex(x),this.setAttribute("position",new yr(b,3)),this.setAttribute("normal",new yr(C,3)),this.setAttribute("uv",new yr(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.widthSegments,e.heightSegments)}}class BM extends Ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=KS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zM extends Ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pu extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const yl=new Bt,Qd=new X,eh=new X;class ap{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cu,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const th=new Bt,Vs=new X,Sl=new X;class kM extends ap{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th)}}class VM extends Pu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class op extends ip{constructor(e=-1,t=1,n=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,l=n+e,u=s+t,f=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,l=o+h*this.view.width,u-=m*this.view.offsetY,f=u-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,u,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class HM extends ap{constructor(){super(new op(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class GM extends Pu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new HM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class WM extends Pu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class jM extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function nh(r,e,t,n){const s=XM(n);switch(t){case zh:return r*e;case Vh:return r*e;case Hh:return r*e*2;case Gh:return r*e/s.components*s.byteLength;case Eu:return r*e/s.components*s.byteLength;case Wh:return r*e*2/s.components*s.byteLength;case Au:return r*e*2/s.components*s.byteLength;case kh:return r*e*3/s.components*s.byteLength;case Wn:return r*e*4/s.components*s.byteLength;case wu:return r*e*4/s.components*s.byteLength;case oo:case co:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case lo:case uo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jl:case ql:return Math.max(r,16)*Math.max(e,8)/4;case Wl:case Xl:return Math.max(r,8)*Math.max(e,8)/2;case Yl:case Kl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $l:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ru:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case au:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case cu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case fo:case fu:case du:return Math.ceil(r/4)*Math.ceil(e/4)*16;case jh:case hu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case pu:case mu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function XM(r){switch(r){case xi:case Nh:return{byteLength:1,components:1};case Ws:case Fh:case js:return{byteLength:2,components:1};case bu:case Tu:return{byteLength:2,components:4};case Sr:case Mu:case _i:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cp(){let r=null,e=!1,t=null,n=null;function s(o,l){t(o,l),n=r.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(s),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function qM(r){const e=new WeakMap;function t(u,f){const h=u.array,m=u.usage,g=h.byteLength,v=r.createBuffer();r.bindBuffer(f,v),r.bufferData(f,h,m),u.onUploadCallback();let x;if(h instanceof Float32Array)x=r.FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?x=r.HALF_FLOAT:x=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=r.SHORT;else if(h instanceof Uint32Array)x=r.UNSIGNED_INT;else if(h instanceof Int32Array)x=r.INT;else if(h instanceof Int8Array)x=r.BYTE;else if(h instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:g}}function n(u,f,h){const m=f.array,g=f.updateRanges;if(r.bindBuffer(h,u),g.length===0)r.bufferSubData(h,0,m);else{g.sort((x,b)=>x.start-b.start);let v=0;for(let x=1;x<g.length;x++){const b=g[v],C=g[x];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++v,g[v]=C)}g.length=v+1;for(let x=0,b=g.length;x<b;x++){const C=g[x];r.bufferSubData(h,C.start*m.BYTES_PER_ELEMENT,m,C.start,C.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=e.get(u);f&&(r.deleteBuffer(f.buffer),e.delete(u))}function l(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,f));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,u,f),h.version=u.version}}return{get:s,remove:o,update:l}}var YM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KM=`#ifdef USE_ALPHAHASH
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
#endif`,$M=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eb=`#ifdef USE_AOMAP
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
#endif`,tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nb=`#ifdef USE_BATCHING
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
#endif`,ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ob=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_b=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gb=`#define PI 3.141592653589793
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
} // validated`,vb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xb=`vec3 transformedNormal = objectNormal;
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
#endif`,yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ab=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cb=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ob=`#ifdef USE_GRADIENTMAP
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
}`,Nb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zb=`uniform bool receiveShadow;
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
#endif`,kb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jb=`PhysicalMaterial material;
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
#endif`,Xb=`struct PhysicalMaterial {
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
}`,qb=`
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$b=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iT=`#if defined( USE_POINTS_UV )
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
#endif`,rT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lT=`#ifdef USE_MORPHTARGETS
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
#endif`,uT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_T=`#ifdef USE_NORMALMAP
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
#endif`,gT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ST=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ET=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IT=`float getShadowMask() {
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
}`,LT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UT=`#ifdef USE_SKINNING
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
#endif`,OT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NT=`#ifdef USE_SKINNING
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
#endif`,FT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VT=`#ifdef USE_TRANSMISSION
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
#endif`,HT=`#ifdef USE_TRANSMISSION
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
#endif`,GT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YT=`uniform sampler2D t2D;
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
}`,KT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$T=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QT=`#include <common>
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
}`,eE=`#if DEPTH_PACKING == 3200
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
}`,tE=`#define DISTANCE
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
}`,nE=`#define DISTANCE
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
}`,iE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sE=`uniform float scale;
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
}`,aE=`uniform vec3 diffuse;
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
}`,oE=`#include <common>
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
}`,cE=`uniform vec3 diffuse;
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
}`,lE=`#define LAMBERT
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
}`,uE=`#define LAMBERT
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
}`,fE=`#define MATCAP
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
}`,dE=`#define MATCAP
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
}`,hE=`#define NORMAL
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
}`,pE=`#define NORMAL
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
}`,mE=`#define PHONG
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
}`,_E=`#define PHONG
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
}`,gE=`#define STANDARD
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
}`,vE=`#define STANDARD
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
}`,xE=`#define TOON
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
}`,yE=`#define TOON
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
}`,SE=`uniform float size;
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
}`,ME=`uniform vec3 diffuse;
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
}`,bE=`#include <common>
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
}`,TE=`uniform vec3 color;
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
}`,EE=`uniform float rotation;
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
}`,AE=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:YM,alphahash_pars_fragment:KM,alphamap_fragment:$M,alphamap_pars_fragment:ZM,alphatest_fragment:JM,alphatest_pars_fragment:QM,aomap_fragment:eb,aomap_pars_fragment:tb,batching_pars_vertex:nb,batching_vertex:ib,begin_vertex:rb,beginnormal_vertex:sb,bsdfs:ab,iridescence_fragment:ob,bumpmap_pars_fragment:cb,clipping_planes_fragment:lb,clipping_planes_pars_fragment:ub,clipping_planes_pars_vertex:fb,clipping_planes_vertex:db,color_fragment:hb,color_pars_fragment:pb,color_pars_vertex:mb,color_vertex:_b,common:gb,cube_uv_reflection_fragment:vb,defaultnormal_vertex:xb,displacementmap_pars_vertex:yb,displacementmap_vertex:Sb,emissivemap_fragment:Mb,emissivemap_pars_fragment:bb,colorspace_fragment:Tb,colorspace_pars_fragment:Eb,envmap_fragment:Ab,envmap_common_pars_fragment:wb,envmap_pars_fragment:Cb,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:kb,envmap_vertex:Rb,fog_vertex:Db,fog_pars_vertex:Ib,fog_fragment:Lb,fog_pars_fragment:Ub,gradientmap_pars_fragment:Ob,lightmap_pars_fragment:Nb,lights_lambert_fragment:Fb,lights_lambert_pars_fragment:Bb,lights_pars_begin:zb,lights_toon_fragment:Vb,lights_toon_pars_fragment:Hb,lights_phong_fragment:Gb,lights_phong_pars_fragment:Wb,lights_physical_fragment:jb,lights_physical_pars_fragment:Xb,lights_fragment_begin:qb,lights_fragment_maps:Yb,lights_fragment_end:Kb,logdepthbuf_fragment:$b,logdepthbuf_pars_fragment:Zb,logdepthbuf_pars_vertex:Jb,logdepthbuf_vertex:Qb,map_fragment:eT,map_pars_fragment:tT,map_particle_fragment:nT,map_particle_pars_fragment:iT,metalnessmap_fragment:rT,metalnessmap_pars_fragment:sT,morphinstance_vertex:aT,morphcolor_vertex:oT,morphnormal_vertex:cT,morphtarget_pars_vertex:lT,morphtarget_vertex:uT,normal_fragment_begin:fT,normal_fragment_maps:dT,normal_pars_fragment:hT,normal_pars_vertex:pT,normal_vertex:mT,normalmap_pars_fragment:_T,clearcoat_normal_fragment_begin:gT,clearcoat_normal_fragment_maps:vT,clearcoat_pars_fragment:xT,iridescence_pars_fragment:yT,opaque_fragment:ST,packing:MT,premultiplied_alpha_fragment:bT,project_vertex:TT,dithering_fragment:ET,dithering_pars_fragment:AT,roughnessmap_fragment:wT,roughnessmap_pars_fragment:CT,shadowmap_pars_fragment:PT,shadowmap_pars_vertex:RT,shadowmap_vertex:DT,shadowmask_pars_fragment:IT,skinbase_vertex:LT,skinning_pars_vertex:UT,skinning_vertex:OT,skinnormal_vertex:NT,specularmap_fragment:FT,specularmap_pars_fragment:BT,tonemapping_fragment:zT,tonemapping_pars_fragment:kT,transmission_fragment:VT,transmission_pars_fragment:HT,uv_pars_fragment:GT,uv_pars_vertex:WT,uv_vertex:jT,worldpos_vertex:XT,background_vert:qT,background_frag:YT,backgroundCube_vert:KT,backgroundCube_frag:$T,cube_vert:ZT,cube_frag:JT,depth_vert:QT,depth_frag:eE,distanceRGBA_vert:tE,distanceRGBA_frag:nE,equirect_vert:iE,equirect_frag:rE,linedashed_vert:sE,linedashed_frag:aE,meshbasic_vert:oE,meshbasic_frag:cE,meshlambert_vert:lE,meshlambert_frag:uE,meshmatcap_vert:fE,meshmatcap_frag:dE,meshnormal_vert:hE,meshnormal_frag:pE,meshphong_vert:mE,meshphong_frag:_E,meshphysical_vert:gE,meshphysical_frag:vE,meshtoon_vert:xE,meshtoon_frag:yE,points_vert:SE,points_frag:ME,shadow_vert:bE,shadow_frag:TE,sprite_vert:EE,sprite_frag:AE},Ee={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Yn={basic:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:pn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:pn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:pn([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:pn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:pn([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:pn([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:pn([Ee.common,Ee.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:pn([Ee.lights,Ee.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Yn.physical={uniforms:pn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const io={r:0,b:0,g:0},dr=new yi,wE=new Bt;function CE(r,e,t,n,s,o,l){const u=new ht(0);let f=o===!0?0:1,h,m,g=null,v=0,x=null;function b(I){let T=I.isScene===!0?I.background:null;return T&&T.isTexture&&(T=(I.backgroundBlurriness>0?t:e).get(T)),T}function C(I){let T=!1;const j=b(I);j===null?p(u,f):j&&j.isColor&&(p(j,1),T=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,l):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(r.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(I,T){const j=b(T);j&&(j.isCubeTexture||j.mapping===go)?(m===void 0&&(m=new Zn(new $s(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:ds(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(F,B,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),dr.copy(T.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.material.uniforms.envMap.value=j,m.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(wE.makeRotationFromEuler(dr)),m.material.toneMapped=gt.getTransfer(j.colorSpace)!==Et,(g!==j||v!==j.version||x!==r.toneMapping)&&(m.material.needsUpdate=!0,g=j,v=j.version,x=r.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null)):j&&j.isTexture&&(h===void 0&&(h=new Zn(new Zs(2,2),new Jn({name:"BackgroundMaterial",uniforms:ds(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=j,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=gt.getTransfer(j.colorSpace)!==Et,j.matrixAutoUpdate===!0&&j.updateMatrix(),h.material.uniforms.uvTransform.value.copy(j.matrix),(g!==j||v!==j.version||x!==r.toneMapping)&&(h.material.needsUpdate=!0,g=j,v=j.version,x=r.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function p(I,T){I.getRGB(io,np(r)),n.buffers.color.setClear(io.r,io.g,io.b,T,l)}function U(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return u},setClearColor:function(I,T=1){u.set(I),f=T,p(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(I){f=I,p(u,f)},render:C,addToRenderList:y,dispose:U}}function PE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},s=v(null);let o=s,l=!1;function u(w,z,ae,J,re){let fe=!1;const K=g(J,ae,z);o!==K&&(o=K,h(o.object)),fe=x(w,J,ae,re),fe&&b(w,J,ae,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(fe||l)&&(l=!1,T(w,z,ae,J),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function f(){return r.createVertexArray()}function h(w){return r.bindVertexArray(w)}function m(w){return r.deleteVertexArray(w)}function g(w,z,ae){const J=ae.wireframe===!0;let re=n[w.id];re===void 0&&(re={},n[w.id]=re);let fe=re[z.id];fe===void 0&&(fe={},re[z.id]=fe);let K=fe[J];return K===void 0&&(K=v(f()),fe[J]=K),K}function v(w){const z=[],ae=[],J=[];for(let re=0;re<t;re++)z[re]=0,ae[re]=0,J[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ae,attributeDivisors:J,object:w,attributes:{},index:null}}function x(w,z,ae,J){const re=o.attributes,fe=z.attributes;let K=0;const me=ae.getAttributes();for(const te in me)if(me[te].location>=0){const Se=re[te];let Fe=fe[te];if(Fe===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(Fe=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(Fe=w.instanceColor)),Se===void 0||Se.attribute!==Fe||Fe&&Se.data!==Fe.data)return!0;K++}return o.attributesNum!==K||o.index!==J}function b(w,z,ae,J){const re={},fe=z.attributes;let K=0;const me=ae.getAttributes();for(const te in me)if(me[te].location>=0){let Se=fe[te];Se===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor));const Fe={};Fe.attribute=Se,Se&&Se.data&&(Fe.data=Se.data),re[te]=Fe,K++}o.attributes=re,o.attributesNum=K,o.index=J}function C(){const w=o.newAttributes;for(let z=0,ae=w.length;z<ae;z++)w[z]=0}function y(w){p(w,0)}function p(w,z){const ae=o.newAttributes,J=o.enabledAttributes,re=o.attributeDivisors;ae[w]=1,J[w]===0&&(r.enableVertexAttribArray(w),J[w]=1),re[w]!==z&&(r.vertexAttribDivisor(w,z),re[w]=z)}function U(){const w=o.newAttributes,z=o.enabledAttributes;for(let ae=0,J=z.length;ae<J;ae++)z[ae]!==w[ae]&&(r.disableVertexAttribArray(ae),z[ae]=0)}function I(w,z,ae,J,re,fe,K){K===!0?r.vertexAttribIPointer(w,z,ae,re,fe):r.vertexAttribPointer(w,z,ae,J,re,fe)}function T(w,z,ae,J){C();const re=J.attributes,fe=ae.getAttributes(),K=z.defaultAttributeValues;for(const me in fe){const te=fe[me];if(te.location>=0){let xe=re[me];if(xe===void 0&&(me==="instanceMatrix"&&w.instanceMatrix&&(xe=w.instanceMatrix),me==="instanceColor"&&w.instanceColor&&(xe=w.instanceColor)),xe!==void 0){const Se=xe.normalized,Fe=xe.itemSize,de=e.get(xe);if(de===void 0)continue;const Ge=de.buffer,ie=de.type,le=de.bytesPerElement,Re=ie===r.INT||ie===r.UNSIGNED_INT||xe.gpuType===Mu;if(xe.isInterleavedBufferAttribute){const ve=xe.data,We=ve.stride,Ke=xe.offset;if(ve.isInstancedInterleavedBuffer){for(let Qe=0;Qe<te.locationSize;Qe++)p(te.location+Qe,ve.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Qe=0;Qe<te.locationSize;Qe++)y(te.location+Qe);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let Qe=0;Qe<te.locationSize;Qe++)I(te.location+Qe,Fe/te.locationSize,ie,Se,We*le,(Ke+Fe/te.locationSize*Qe)*le,Re)}else{if(xe.isInstancedBufferAttribute){for(let ve=0;ve<te.locationSize;ve++)p(te.location+ve,xe.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ve=0;ve<te.locationSize;ve++)y(te.location+ve);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let ve=0;ve<te.locationSize;ve++)I(te.location+ve,Fe/te.locationSize,ie,Se,Fe*le,Fe/te.locationSize*ve*le,Re)}}else if(K!==void 0){const Se=K[me];if(Se!==void 0)switch(Se.length){case 2:r.vertexAttrib2fv(te.location,Se);break;case 3:r.vertexAttrib3fv(te.location,Se);break;case 4:r.vertexAttrib4fv(te.location,Se);break;default:r.vertexAttrib1fv(te.location,Se)}}}}U()}function j(){W();for(const w in n){const z=n[w];for(const ae in z){const J=z[ae];for(const re in J)m(J[re].object),delete J[re];delete z[ae]}delete n[w]}}function F(w){if(n[w.id]===void 0)return;const z=n[w.id];for(const ae in z){const J=z[ae];for(const re in J)m(J[re].object),delete J[re];delete z[ae]}delete n[w.id]}function B(w){for(const z in n){const ae=n[z];if(ae[w.id]===void 0)continue;const J=ae[w.id];for(const re in J)m(J[re].object),delete J[re];delete ae[w.id]}}function W(){R(),l=!0,o!==s&&(o=s,h(o.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:W,resetDefaultState:R,dispose:j,releaseStatesOfGeometry:F,releaseStatesOfProgram:B,initAttributes:C,enableAttribute:y,disableUnusedAttributes:U}}function RE(r,e,t){let n;function s(h){n=h}function o(h,m){r.drawArrays(n,h,m),t.update(m,n,1)}function l(h,m,g){g!==0&&(r.drawArraysInstanced(n,h,m,g),t.update(m,n,g))}function u(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,m,0,g);let x=0;for(let b=0;b<g;b++)x+=m[b];t.update(x,n,1)}function f(h,m,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<h.length;b++)l(h[b],m[b],v[b]);else{x.multiDrawArraysInstancedWEBGL(n,h,0,m,0,v,0,g);let b=0;for(let C=0;C<g;C++)b+=m[C]*v[C];t.update(b,n,1)}}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function DE(r,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(B){return!(B!==Wn&&n.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(B){const W=B===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==xi&&n.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==_i&&!W)}function f(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=f(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),U=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),j=b>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:l,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:x,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:U,maxVaryings:I,maxFragmentUniforms:T,vertexTextures:j,maxSamples:F}}function IE(r){const e=this;let t=null,n=0,s=!1,o=!1;const l=new pr,u=new tt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||n!==0||s;return s=v,n=g.length,x},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,x){const b=g.clippingPlanes,C=g.clipIntersection,y=g.clipShadows,p=r.get(g);if(!s||b===null||b.length===0||o&&!y)o?m(null):h();else{const U=o?0:n,I=U*4;let T=p.clippingState||null;f.value=T,T=m(b,v,I,x);for(let j=0;j!==I;++j)T[j]=t[j];p.clippingState=T,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(g,v,x,b){const C=g!==null?g.length:0;let y=null;if(C!==0){if(y=f.value,b!==!0||y===null){const p=x+C*4,U=v.matrixWorldInverse;u.getNormalMatrix(U),(y===null||y.length<p)&&(y=new Float32Array(p));for(let I=0,T=x;I!==C;++I,T+=4)l.copy(g[I]).applyMatrix4(U,u),l.normal.toArray(y,T),y[T+3]=l.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}function LE(r){let e=new WeakMap;function t(l,u){return u===kl?l.mapping=os:u===Vl&&(l.mapping=cs),l}function n(l){if(l&&l.isTexture){const u=l.mapping;if(u===kl||u===Vl)if(e.has(l)){const f=e.get(l).texture;return t(f,l.mapping)}else{const f=l.image;if(f&&f.height>0){const h=new IM(f.height);return h.fromEquirectangularTexture(r,l),e.set(l,h),l.addEventListener("dispose",s),t(h.texture,l.mapping)}else return null}}return l}function s(l){const u=l.target;u.removeEventListener("dispose",s);const f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}const ns=4,ih=[.125,.215,.35,.446,.526,.582],gr=20,Ml=new op,rh=new ht;let bl=null,Tl=0,El=0,Al=!1;const mr=(1+Math.sqrt(5))/2,Qr=1/mr,sh=[new X(-mr,Qr,0),new X(mr,Qr,0),new X(-Qr,0,mr),new X(Qr,0,mr),new X(0,mr,-Qr),new X(0,mr,Qr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class ah{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){bl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,Tl,El),this._renderer.xr.enabled=Al,e.scissorTest=!1,ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:js,format:Wn,colorSpace:fs,depthBuffer:!1},s=oh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UE(o)),this._blurMaterial=OE(o,e,t)}return s}_compileMaterial(e){const t=new Zn(this._lodPlanes[0],e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,n,s){const u=new Dn(90,1,t,n),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(rh),m.toneMapping=Fi,m.autoClear=!1;const x=new Qh({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),b=new Zn(new $s,x);let C=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,C=!0):(x.color.copy(rh),C=!0);for(let p=0;p<6;p++){const U=p%3;U===0?(u.up.set(0,f[p],0),u.lookAt(h[p],0,0)):U===1?(u.up.set(0,0,f[p]),u.lookAt(0,h[p],0)):(u.up.set(0,f[p],0),u.lookAt(0,0,h[p]));const I=this._cubeSize;ro(s,U*I,p>2?I:0,I,I),m.setRenderTarget(s),C&&m.render(b,u),m.render(e,u)}b.geometry.dispose(),b.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===os||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const o=s?this._cubemapMaterial:this._equirectMaterial,l=new Zn(this._lodPlanes[0],o),u=o.uniforms;u.envMap.value=e;const f=this._cubeSize;ro(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(l,Ml)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),u=sh[(s-o-1)%sh.length];this._blur(e,o-1,o,l,u)}t.autoClear=n}_blur(e,t,n,s,o){const l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,s,"latitudinal",o),this._halfBlur(l,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,l,u){const f=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Zn(this._lodPlanes[s],h),v=h.uniforms,x=this._sizeLods[n]-1,b=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*gr-1),C=o/b,y=isFinite(o)?1+Math.floor(m*C):gr;y>gr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${gr}`);const p=[];let U=0;for(let B=0;B<gr;++B){const W=B/C,R=Math.exp(-W*W/2);p.push(R),B===0?U+=R:B<y&&(U+=2*R)}for(let B=0;B<p.length;B++)p[B]=p[B]/U;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=p,v.latitudinal.value=l==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:I}=this;v.dTheta.value=b,v.mipInt.value=I-n;const T=this._sizeLods[s],j=3*T*(s>I-ns?s-I+ns:0),F=4*(this._cubeSize-T);ro(t,j,F,3*T,2*T),f.setRenderTarget(t),f.render(g,Ml)}}function UE(r){const e=[],t=[],n=[];let s=r;const o=r-ns+1+ih.length;for(let l=0;l<o;l++){const u=Math.pow(2,s);t.push(u);let f=1/u;l>r-ns?f=ih[l-r+ns-1]:l===0&&(f=0),n.push(f);const h=1/(u-2),m=-h,g=1+h,v=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,b=6,C=3,y=2,p=1,U=new Float32Array(C*b*x),I=new Float32Array(y*b*x),T=new Float32Array(p*b*x);for(let F=0;F<x;F++){const B=F%3*2/3-1,W=F>2?0:-1,R=[B,W,0,B+2/3,W,0,B+2/3,W+1,0,B,W,0,B+2/3,W+1,0,B,W+1,0];U.set(R,C*b*F),I.set(v,y*b*F);const w=[F,F,F,F,F,F];T.set(w,p*b*F)}const j=new Si;j.setAttribute("position",new In(U,C)),j.setAttribute("uv",new In(I,y)),j.setAttribute("faceIndex",new In(T,p)),e.push(j),s>ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function oh(r,e,t){const n=new Mr(r,e,t);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(r,e,t,n,s){r.viewport.set(e,t,n,s),r.scissor.set(e,t,n,s)}function OE(r,e,t){const n=new Float32Array(gr),s=new X(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ch(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function lh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Ru(){return`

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
	`}function NE(r){let e=new WeakMap,t=null;function n(u){if(u&&u.isTexture){const f=u.mapping,h=f===kl||f===Vl,m=f===os||f===cs;if(h||m){let g=e.get(u);const v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return t===null&&(t=new ah(r)),g=h?t.fromEquirectangular(u,g):t.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return h&&x&&x.height>0||m&&x&&s(x)?(t===null&&(t=new ah(r)),g=h?t.fromEquirectangular(u):t.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",o),g.texture):null}}}return u}function s(u){let f=0;const h=6;for(let m=0;m<h;m++)u[m]!==void 0&&f++;return f===h}function o(u){const f=u.target;f.removeEventListener("dispose",o);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function FE(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=r.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function BE(r,e,t,n){const s={},o=new WeakMap;function l(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);v.removeEventListener("dispose",l),delete s[v.id];const x=o.get(v);x&&(e.remove(x),o.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(g,v){return s[v.id]===!0||(v.addEventListener("dispose",l),s[v.id]=!0,t.memory.geometries++),v}function f(g){const v=g.attributes;for(const x in v)e.update(v[x],r.ARRAY_BUFFER)}function h(g){const v=[],x=g.index,b=g.attributes.position;let C=0;if(x!==null){const U=x.array;C=x.version;for(let I=0,T=U.length;I<T;I+=3){const j=U[I+0],F=U[I+1],B=U[I+2];v.push(j,F,F,B,B,j)}}else if(b!==void 0){const U=b.array;C=b.version;for(let I=0,T=U.length/3-1;I<T;I+=3){const j=I+0,F=I+1,B=I+2;v.push(j,F,F,B,B,j)}}else return;const y=new(qh(v)?tp:ep)(v,1);y.version=C;const p=o.get(g);p&&e.remove(p),o.set(g,y)}function m(g){const v=o.get(g);if(v){const x=g.index;x!==null&&v.version<x.version&&h(g)}else h(g);return o.get(g)}return{get:u,update:f,getWireframeAttribute:m}}function zE(r,e,t){let n;function s(v){n=v}let o,l;function u(v){o=v.type,l=v.bytesPerElement}function f(v,x){r.drawElements(n,x,o,v*l),t.update(x,n,1)}function h(v,x,b){b!==0&&(r.drawElementsInstanced(n,x,o,v*l,b),t.update(x,n,b))}function m(v,x,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,v,0,b);let y=0;for(let p=0;p<b;p++)y+=x[p];t.update(y,n,1)}function g(v,x,b,C){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<v.length;p++)h(v[p]/l,x[p],C[p]);else{y.multiDrawElementsInstancedWEBGL(n,x,0,o,v,0,C,0,b);let p=0;for(let U=0;U<b;U++)p+=x[U]*C[U];t.update(p,n,1)}}this.setMode=s,this.setIndex=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function kE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,u){switch(t.calls++,l){case r.TRIANGLES:t.triangles+=u*(o/3);break;case r.LINES:t.lines+=u*(o/2);break;case r.LINE_STRIP:t.lines+=u*(o-1);break;case r.LINE_LOOP:t.lines+=u*o;break;case r.POINTS:t.points+=u*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function VE(r,e,t){const n=new WeakMap,s=new At;function o(l,u,f){const h=l.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0;let v=n.get(u);if(v===void 0||v.count!==g){let R=function(){B.dispose(),n.delete(u),u.removeEventListener("dispose",R)};v!==void 0&&v.texture.dispose();const x=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],p=u.morphAttributes.normal||[],U=u.morphAttributes.color||[];let I=0;x===!0&&(I=1),b===!0&&(I=2),C===!0&&(I=3);let T=u.attributes.position.count*I,j=1;T>e.maxTextureSize&&(j=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const F=new Float32Array(T*j*4*g),B=new Kh(F,T,j,g);B.type=_i,B.needsUpdate=!0;const W=I*4;for(let w=0;w<g;w++){const z=y[w],ae=p[w],J=U[w],re=T*j*4*w;for(let fe=0;fe<z.count;fe++){const K=fe*W;x===!0&&(s.fromBufferAttribute(z,fe),F[re+K+0]=s.x,F[re+K+1]=s.y,F[re+K+2]=s.z,F[re+K+3]=0),b===!0&&(s.fromBufferAttribute(ae,fe),F[re+K+4]=s.x,F[re+K+5]=s.y,F[re+K+6]=s.z,F[re+K+7]=0),C===!0&&(s.fromBufferAttribute(J,fe),F[re+K+8]=s.x,F[re+K+9]=s.y,F[re+K+10]=s.z,F[re+K+11]=J.itemSize===4?s.w:1)}}v={count:g,texture:B,size:new Mt(T,j)},n.set(u,v),u.addEventListener("dispose",R)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(r,"morphTexture",l.morphTexture,t);else{let x=0;for(let C=0;C<h.length;C++)x+=h[C];const b=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(r,"morphTargetBaseInfluence",b),f.getUniforms().setValue(r,"morphTargetInfluences",h)}f.getUniforms().setValue(r,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:o}}function HE(r,e,t,n){let s=new WeakMap;function o(f){const h=n.render.frame,m=f.geometry,g=e.get(f,m);if(s.get(g)!==h&&(e.update(g),s.set(g,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),s.get(f)!==h&&(t.update(f.instanceMatrix,r.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,r.ARRAY_BUFFER),s.set(f,h))),f.isSkinnedMesh){const v=f.skeleton;s.get(v)!==h&&(v.update(),s.set(v,h))}return g}function l(){s=new WeakMap}function u(f){const h=f.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:l}}const lp=new yn,uh=new sp(1,1),up=new Kh,fp=new _M,dp=new rp,fh=[],dh=[],hh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function ps(r,e,t){const n=r[0];if(n<=0||n>0)return r;const s=e*t;let o=fh[s];if(o===void 0&&(o=new Float32Array(s),fh[s]=o),e!==0){n.toArray(o,0);for(let l=1,u=0;l!==e;++l)u+=t,r[l].toArray(o,u)}return o}function Yt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Kt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function xo(r,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function GE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function WE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2fv(this.addr,e),Kt(t,e)}}function jE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;r.uniform3fv(this.addr,e),Kt(t,e)}}function XE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4fv(this.addr,e),Kt(t,e)}}function qE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;mh.set(n),r.uniformMatrix2fv(this.addr,!1,mh),Kt(t,n)}}function YE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;ph.set(n),r.uniformMatrix3fv(this.addr,!1,ph),Kt(t,n)}}function KE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;hh.set(n),r.uniformMatrix4fv(this.addr,!1,hh),Kt(t,n)}}function $E(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ZE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2iv(this.addr,e),Kt(t,e)}}function JE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3iv(this.addr,e),Kt(t,e)}}function QE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4iv(this.addr,e),Kt(t,e)}}function eA(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function tA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2uiv(this.addr,e),Kt(t,e)}}function nA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3uiv(this.addr,e),Kt(t,e)}}function iA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4uiv(this.addr,e),Kt(t,e)}}function rA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s);let o;this.type===r.SAMPLER_2D_SHADOW?(uh.compareFunction=Xh,o=uh):o=lp,t.setTexture2D(e||o,s)}function sA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fp,s)}function aA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dp,s)}function oA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||up,s)}function cA(r){switch(r){case 5126:return GE;case 35664:return WE;case 35665:return jE;case 35666:return XE;case 35674:return qE;case 35675:return YE;case 35676:return KE;case 5124:case 35670:return $E;case 35667:case 35671:return ZE;case 35668:case 35672:return JE;case 35669:case 35673:return QE;case 5125:return eA;case 36294:return tA;case 36295:return nA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return rA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return aA;case 36289:case 36303:case 36311:case 36292:return oA}}function lA(r,e){r.uniform1fv(this.addr,e)}function uA(r,e){const t=ps(e,this.size,2);r.uniform2fv(this.addr,t)}function fA(r,e){const t=ps(e,this.size,3);r.uniform3fv(this.addr,t)}function dA(r,e){const t=ps(e,this.size,4);r.uniform4fv(this.addr,t)}function hA(r,e){const t=ps(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function pA(r,e){const t=ps(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function mA(r,e){const t=ps(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function _A(r,e){r.uniform1iv(this.addr,e)}function gA(r,e){r.uniform2iv(this.addr,e)}function vA(r,e){r.uniform3iv(this.addr,e)}function xA(r,e){r.uniform4iv(this.addr,e)}function yA(r,e){r.uniform1uiv(this.addr,e)}function SA(r,e){r.uniform2uiv(this.addr,e)}function MA(r,e){r.uniform3uiv(this.addr,e)}function bA(r,e){r.uniform4uiv(this.addr,e)}function TA(r,e,t){const n=this.cache,s=e.length,o=xo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTexture2D(e[l]||lp,o[l])}function EA(r,e,t){const n=this.cache,s=e.length,o=xo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||fp,o[l])}function AA(r,e,t){const n=this.cache,s=e.length,o=xo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTextureCube(e[l]||dp,o[l])}function wA(r,e,t){const n=this.cache,s=e.length,o=xo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||up,o[l])}function CA(r){switch(r){case 5126:return lA;case 35664:return uA;case 35665:return fA;case 35666:return dA;case 35674:return hA;case 35675:return pA;case 35676:return mA;case 5124:case 35670:return _A;case 35667:case 35671:return gA;case 35668:case 35672:return vA;case 35669:case 35673:return xA;case 5125:return yA;case 36294:return SA;case 36295:return MA;case 36296:return bA;case 35678:case 36198:case 36298:case 36306:case 35682:return TA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return AA;case 36289:case 36303:case 36311:case 36292:return wA}}class PA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cA(t.type)}}class RA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CA(t.type)}}class DA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,l=s.length;o!==l;++o){const u=s[o];u.setValue(e,t[u.id],n)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function _h(r,e){r.seq.push(e),r.map[e.id]=e}function IA(r,e,t){const n=r.name,s=n.length;for(wl.lastIndex=0;;){const o=wl.exec(n),l=wl.lastIndex;let u=o[1];const f=o[2]==="]",h=o[3];if(f&&(u=u|0),h===void 0||h==="["&&l+2===s){_h(t,h===void 0?new PA(u,r,e):new RA(u,r,e));break}else{let g=t.map[u];g===void 0&&(g=new DA(u),_h(t,g)),t=g}}}class ho{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);IA(o,l,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,l=t.length;o!==l;++o){const u=t[o],f=n[u.id];f.needsUpdate!==!1&&u.setValue(e,f.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const l=e[s];l.id in t&&n.push(l)}return n}}function gh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const LA=37297;let UA=0;function OA(r,e){const t=r.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=s;l<o;l++){const u=l+1;n.push(`${u===e?">":" "} ${u}: ${t[l]}`)}return n.join(`
`)}const vh=new tt;function NA(r){gt._getMatrix(vh,gt.workingColorSpace,r);const e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(r)){case po:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function xh(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=r.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+OA(r.getShaderSource(e),l)}else return s}function FA(r,e){const t=NA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function BA(r,e){let t;switch(e){case VS:t="Linear";break;case HS:t="Reinhard";break;case GS:t="Cineon";break;case WS:t="ACESFilmic";break;case XS:t="AgX";break;case qS:t="Neutral";break;case jS:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const so=new X;function zA(){gt.getLuminanceCoefficients(so);const r=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function VA(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function HA(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=r.getActiveAttrib(e,s),l=o.name;let u=1;o.type===r.FLOAT_MAT2&&(u=2),o.type===r.FLOAT_MAT3&&(u=3),o.type===r.FLOAT_MAT4&&(u=4),t[l]={type:o.type,location:r.getAttribLocation(e,l),locationSize:u}}return t}function Hs(r){return r!==""}function yh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(r){return r.replace(GA,jA)}const WA=new Map;function jA(r,e){let t=nt[e];if(t===void 0){const n=WA.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}const XA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(r){return r.replace(XA,qA)}function qA(r,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function bh(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function YA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===yS?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function KA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case os:case cs:e="ENVMAP_TYPE_CUBE";break;case go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $A(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function ZA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case zS:e="ENVMAP_BLENDING_MIX";break;case kS:e="ENVMAP_BLENDING_ADD";break}return e}function JA(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function QA(r,e,t,n){const s=r.getContext(),o=t.defines;let l=t.vertexShader,u=t.fragmentShader;const f=YA(t),h=KA(t),m=$A(t),g=ZA(t),v=JA(t),x=kA(t),b=VA(o),C=s.createProgram();let y,p,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Hs).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(y=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?BA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,FA("linearToOutputTexel",t.outputColorSpace),zA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),l=vu(l),l=yh(l,t),l=Sh(l,t),u=vu(u),u=yh(u,t),u=Sh(u,t),l=Mh(l),u=Mh(u),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const I=U+y+l,T=U+p+u,j=gh(s,s.VERTEX_SHADER,I),F=gh(s,s.FRAGMENT_SHADER,T);s.attachShader(C,j),s.attachShader(C,F),t.index0AttributeName!==void 0?s.bindAttribLocation(C,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function B(z){if(r.debug.checkShaderErrors){const ae=s.getProgramInfoLog(C).trim(),J=s.getShaderInfoLog(j).trim(),re=s.getShaderInfoLog(F).trim();let fe=!0,K=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(fe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,C,j,F);else{const me=xh(s,j,"vertex"),te=xh(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ae+`
`+me+`
`+te)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(J===""||re==="")&&(K=!1);K&&(z.diagnostics={runnable:fe,programLog:ae,vertexShader:{log:J,prefix:y},fragmentShader:{log:re,prefix:p}})}s.deleteShader(j),s.deleteShader(F),W=new ho(s,C),R=HA(s,C)}let W;this.getUniforms=function(){return W===void 0&&B(this),W};let R;this.getAttributes=function(){return R===void 0&&B(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(C,LA)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UA++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=j,this.fragmentShader=F,this}let ew=0;class tw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(o)===!1&&(l.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new nw(e),t.set(e,n)),n}}class nw{constructor(e){this.id=ew++,this.code=e,this.usedTimes=0}}function iw(r,e,t,n,s,o,l){const u=new Zh,f=new tw,h=new Set,m=[],g=s.logarithmicDepthBuffer,v=s.vertexTextures;let x=s.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(R){return h.add(R),R===0?"uv":`uv${R}`}function y(R,w,z,ae,J){const re=ae.fog,fe=J.geometry,K=R.isMeshStandardMaterial?ae.environment:null,me=(R.isMeshStandardMaterial?t:e).get(R.envMap||K),te=me&&me.mapping===go?me.image.height:null,xe=b[R.type];R.precision!==null&&(x=s.getMaxPrecision(R.precision),x!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",x,"instead."));const Se=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Fe=Se!==void 0?Se.length:0;let de=0;fe.morphAttributes.position!==void 0&&(de=1),fe.morphAttributes.normal!==void 0&&(de=2),fe.morphAttributes.color!==void 0&&(de=3);let Ge,ie,le,Re;if(xe){const it=Yn[xe];Ge=it.vertexShader,ie=it.fragmentShader}else Ge=R.vertexShader,ie=R.fragmentShader,f.update(R),le=f.getVertexShaderID(R),Re=f.getFragmentShaderID(R);const ve=r.getRenderTarget(),We=r.state.buffers.depth.getReversed(),Ke=J.isInstancedMesh===!0,Qe=J.isBatchedMesh===!0,vt=!!R.map,lt=!!R.matcap,Ut=!!me,N=!!R.aoMap,sn=!!R.lightMap,st=!!R.bumpMap,at=!!R.normalMap,Be=!!R.displacementMap,St=!!R.emissiveMap,ze=!!R.metalnessMap,D=!!R.roughnessMap,M=R.anisotropy>0,Y=R.clearcoat>0,se=R.dispersion>0,ue=R.iridescence>0,oe=R.sheen>0,Ue=R.transmission>0,Te=M&&!!R.anisotropyMap,De=Y&&!!R.clearcoatMap,ut=Y&&!!R.clearcoatNormalMap,ge=Y&&!!R.clearcoatRoughnessMap,Ie=ue&&!!R.iridescenceMap,Oe=ue&&!!R.iridescenceThicknessMap,Xe=oe&&!!R.sheenColorMap,Le=oe&&!!R.sheenRoughnessMap,ot=!!R.specularMap,Ze=!!R.specularColorMap,xt=!!R.specularIntensityMap,k=Ue&&!!R.transmissionMap,ye=Ue&&!!R.thicknessMap,ne=!!R.gradientMap,ce=!!R.alphaMap,we=R.alphaTest>0,Ae=!!R.alphaHash,$e=!!R.extensions;let Ct=Fi;R.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Ct=r.toneMapping);const Vt={shaderID:xe,shaderType:R.type,shaderName:R.name,vertexShader:Ge,fragmentShader:ie,defines:R.defines,customVertexShaderID:le,customFragmentShaderID:Re,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:x,batching:Qe,batchingColor:Qe&&J._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&J.instanceColor!==null,instancingMorph:Ke&&J.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ve===null?r.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:fs,alphaToCoverage:!!R.alphaToCoverage,map:vt,matcap:lt,envMap:Ut,envMapMode:Ut&&me.mapping,envMapCubeUVHeight:te,aoMap:N,lightMap:sn,bumpMap:st,normalMap:at,displacementMap:v&&Be,emissiveMap:St,normalMapObjectSpace:at&&R.normalMapType===JS,normalMapTangentSpace:at&&R.normalMapType===ZS,metalnessMap:ze,roughnessMap:D,anisotropy:M,anisotropyMap:Te,clearcoat:Y,clearcoatMap:De,clearcoatNormalMap:ut,clearcoatRoughnessMap:ge,dispersion:se,iridescence:ue,iridescenceMap:Ie,iridescenceThicknessMap:Oe,sheen:oe,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:ot,specularColorMap:Ze,specularIntensityMap:xt,transmission:Ue,transmissionMap:k,thicknessMap:ye,gradientMap:ne,opaque:R.transparent===!1&&R.blending===is&&R.alphaToCoverage===!1,alphaMap:ce,alphaTest:we,alphaHash:Ae,combine:R.combine,mapUv:vt&&C(R.map.channel),aoMapUv:N&&C(R.aoMap.channel),lightMapUv:sn&&C(R.lightMap.channel),bumpMapUv:st&&C(R.bumpMap.channel),normalMapUv:at&&C(R.normalMap.channel),displacementMapUv:Be&&C(R.displacementMap.channel),emissiveMapUv:St&&C(R.emissiveMap.channel),metalnessMapUv:ze&&C(R.metalnessMap.channel),roughnessMapUv:D&&C(R.roughnessMap.channel),anisotropyMapUv:Te&&C(R.anisotropyMap.channel),clearcoatMapUv:De&&C(R.clearcoatMap.channel),clearcoatNormalMapUv:ut&&C(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&C(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&C(R.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&C(R.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&C(R.sheenColorMap.channel),sheenRoughnessMapUv:Le&&C(R.sheenRoughnessMap.channel),specularMapUv:ot&&C(R.specularMap.channel),specularColorMapUv:Ze&&C(R.specularColorMap.channel),specularIntensityMapUv:xt&&C(R.specularIntensityMap.channel),transmissionMapUv:k&&C(R.transmissionMap.channel),thicknessMapUv:ye&&C(R.thicknessMap.channel),alphaMapUv:ce&&C(R.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(at||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!fe.attributes.uv&&(vt||ce),fog:!!re,useFog:R.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:We,skinning:J.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:de,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:R.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ct,decodeVideoTexture:vt&&R.map.isVideoTexture===!0&&gt.getTransfer(R.map.colorSpace)===Et,decodeVideoTextureEmissive:St&&R.emissiveMap.isVideoTexture===!0&&gt.getTransfer(R.emissiveMap.colorSpace)===Et,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===mi,flipSided:R.side===xn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:$e&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&R.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Vt.vertexUv1s=h.has(1),Vt.vertexUv2s=h.has(2),Vt.vertexUv3s=h.has(3),h.clear(),Vt}function p(R){const w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)w.push(z),w.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(U(w,R),I(w,R),w.push(r.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function U(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function I(R,w){u.disableAll(),w.supportsVertexTextures&&u.enable(0),w.instancing&&u.enable(1),w.instancingColor&&u.enable(2),w.instancingMorph&&u.enable(3),w.matcap&&u.enable(4),w.envMap&&u.enable(5),w.normalMapObjectSpace&&u.enable(6),w.normalMapTangentSpace&&u.enable(7),w.clearcoat&&u.enable(8),w.iridescence&&u.enable(9),w.alphaTest&&u.enable(10),w.vertexColors&&u.enable(11),w.vertexAlphas&&u.enable(12),w.vertexUv1s&&u.enable(13),w.vertexUv2s&&u.enable(14),w.vertexUv3s&&u.enable(15),w.vertexTangents&&u.enable(16),w.anisotropy&&u.enable(17),w.alphaHash&&u.enable(18),w.batching&&u.enable(19),w.dispersion&&u.enable(20),w.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),w.fog&&u.enable(0),w.useFog&&u.enable(1),w.flatShading&&u.enable(2),w.logarithmicDepthBuffer&&u.enable(3),w.reverseDepthBuffer&&u.enable(4),w.skinning&&u.enable(5),w.morphTargets&&u.enable(6),w.morphNormals&&u.enable(7),w.morphColors&&u.enable(8),w.premultipliedAlpha&&u.enable(9),w.shadowMapEnabled&&u.enable(10),w.doubleSided&&u.enable(11),w.flipSided&&u.enable(12),w.useDepthPacking&&u.enable(13),w.dithering&&u.enable(14),w.transmission&&u.enable(15),w.sheen&&u.enable(16),w.opaque&&u.enable(17),w.pointsUvs&&u.enable(18),w.decodeVideoTexture&&u.enable(19),w.decodeVideoTextureEmissive&&u.enable(20),w.alphaToCoverage&&u.enable(21),R.push(u.mask)}function T(R){const w=b[R.type];let z;if(w){const ae=Yn[w];z=CM.clone(ae.uniforms)}else z=R.uniforms;return z}function j(R,w){let z;for(let ae=0,J=m.length;ae<J;ae++){const re=m[ae];if(re.cacheKey===w){z=re,++z.usedTimes;break}}return z===void 0&&(z=new QA(r,w,R,o),m.push(z)),z}function F(R){if(--R.usedTimes===0){const w=m.indexOf(R);m[w]=m[m.length-1],m.pop(),R.destroy()}}function B(R){f.remove(R)}function W(){f.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:T,acquireProgram:j,releaseProgram:F,releaseShaderCache:B,programs:m,dispose:W}}function rw(){let r=new WeakMap;function e(l){return r.has(l)}function t(l){let u=r.get(l);return u===void 0&&(u={},r.set(l,u)),u}function n(l){r.delete(l)}function s(l,u,f){r.get(l)[u]=f}function o(){r=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function sw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Th(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Eh(){const r=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function l(g,v,x,b,C,y){let p=r[e];return p===void 0?(p={id:g.id,object:g,geometry:v,material:x,groupOrder:b,renderOrder:g.renderOrder,z:C,group:y},r[e]=p):(p.id=g.id,p.object=g,p.geometry=v,p.material=x,p.groupOrder=b,p.renderOrder=g.renderOrder,p.z=C,p.group=y),e++,p}function u(g,v,x,b,C,y){const p=l(g,v,x,b,C,y);x.transmission>0?n.push(p):x.transparent===!0?s.push(p):t.push(p)}function f(g,v,x,b,C,y){const p=l(g,v,x,b,C,y);x.transmission>0?n.unshift(p):x.transparent===!0?s.unshift(p):t.unshift(p)}function h(g,v){t.length>1&&t.sort(g||sw),n.length>1&&n.sort(v||Th),s.length>1&&s.sort(v||Th)}function m(){for(let g=e,v=r.length;g<v;g++){const x=r[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:u,unshift:f,finish:m,sort:h}}function aw(){let r=new WeakMap;function e(n,s){const o=r.get(n);let l;return o===void 0?(l=new Eh,r.set(n,[l])):s>=o.length?(l=new Eh,o.push(l)):l=o[s],l}function t(){r=new WeakMap}return{get:e,dispose:t}}function ow(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ht};break;case"SpotLight":t={position:new X,direction:new X,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function cw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let lw=0;function uw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function fw(r){const e=new ow,t=cw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);const s=new X,o=new Bt,l=new Bt;function u(h){let m=0,g=0,v=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let x=0,b=0,C=0,y=0,p=0,U=0,I=0,T=0,j=0,F=0,B=0;h.sort(uw);for(let R=0,w=h.length;R<w;R++){const z=h[R],ae=z.color,J=z.intensity,re=z.distance,fe=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)m+=ae.r*J,g+=ae.g*J,v+=ae.b*J;else if(z.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(z.sh.coefficients[K],J);B++}else if(z.isDirectionalLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const me=z.shadow,te=t.get(z);te.shadowIntensity=me.intensity,te.shadowBias=me.bias,te.shadowNormalBias=me.normalBias,te.shadowRadius=me.radius,te.shadowMapSize=me.mapSize,n.directionalShadow[x]=te,n.directionalShadowMap[x]=fe,n.directionalShadowMatrix[x]=z.shadow.matrix,U++}n.directional[x]=K,x++}else if(z.isSpotLight){const K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(ae).multiplyScalar(J),K.distance=re,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,n.spot[C]=K;const me=z.shadow;if(z.map&&(n.spotLightMap[j]=z.map,j++,me.updateMatrices(z),z.castShadow&&F++),n.spotLightMatrix[C]=me.matrix,z.castShadow){const te=t.get(z);te.shadowIntensity=me.intensity,te.shadowBias=me.bias,te.shadowNormalBias=me.normalBias,te.shadowRadius=me.radius,te.shadowMapSize=me.mapSize,n.spotShadow[C]=te,n.spotShadowMap[C]=fe,T++}C++}else if(z.isRectAreaLight){const K=e.get(z);K.color.copy(ae).multiplyScalar(J),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),n.rectArea[y]=K,y++}else if(z.isPointLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),K.distance=z.distance,K.decay=z.decay,z.castShadow){const me=z.shadow,te=t.get(z);te.shadowIntensity=me.intensity,te.shadowBias=me.bias,te.shadowNormalBias=me.normalBias,te.shadowRadius=me.radius,te.shadowMapSize=me.mapSize,te.shadowCameraNear=me.camera.near,te.shadowCameraFar=me.camera.far,n.pointShadow[b]=te,n.pointShadowMap[b]=fe,n.pointShadowMatrix[b]=z.shadow.matrix,I++}n.point[b]=K,b++}else if(z.isHemisphereLight){const K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(J),K.groundColor.copy(z.groundColor).multiplyScalar(J),n.hemi[p]=K,p++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=g,n.ambient[2]=v;const W=n.hash;(W.directionalLength!==x||W.pointLength!==b||W.spotLength!==C||W.rectAreaLength!==y||W.hemiLength!==p||W.numDirectionalShadows!==U||W.numPointShadows!==I||W.numSpotShadows!==T||W.numSpotMaps!==j||W.numLightProbes!==B)&&(n.directional.length=x,n.spot.length=C,n.rectArea.length=y,n.point.length=b,n.hemi.length=p,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=T+j-F,n.spotLightMap.length=j,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=B,W.directionalLength=x,W.pointLength=b,W.spotLength=C,W.rectAreaLength=y,W.hemiLength=p,W.numDirectionalShadows=U,W.numPointShadows=I,W.numSpotShadows=T,W.numSpotMaps=j,W.numLightProbes=B,n.version=lw++)}function f(h,m){let g=0,v=0,x=0,b=0,C=0;const y=m.matrixWorldInverse;for(let p=0,U=h.length;p<U;p++){const I=h[p];if(I.isDirectionalLight){const T=n.directional[g];T.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(y),g++}else if(I.isSpotLight){const T=n.spot[x];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(y),x++}else if(I.isRectAreaLight){const T=n.rectArea[b];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(y),l.identity(),o.copy(I.matrixWorld),o.premultiply(y),l.extractRotation(o),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),T.halfWidth.applyMatrix4(l),T.halfHeight.applyMatrix4(l),b++}else if(I.isPointLight){const T=n.point[v];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(y),v++}else if(I.isHemisphereLight){const T=n.hemi[C];T.direction.setFromMatrixPosition(I.matrixWorld),T.direction.transformDirection(y),C++}}}return{setup:u,setupView:f,state:n}}function Ah(r){const e=new fw(r),t=[],n=[];function s(m){h.camera=m,t.length=0,n.length=0}function o(m){t.push(m)}function l(m){n.push(m)}function u(){e.setup(t)}function f(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:u,setupLightsView:f,pushLight:o,pushShadow:l}}function dw(r){let e=new WeakMap;function t(s,o=0){const l=e.get(s);let u;return l===void 0?(u=new Ah(r),e.set(s,[u])):o>=l.length?(u=new Ah(r),l.push(u)):u=l[o],u}function n(){e=new WeakMap}return{get:t,dispose:n}}const hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pw=`uniform sampler2D shadow_pass;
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
}`;function mw(r,e,t){let n=new Cu;const s=new Mt,o=new Mt,l=new At,u=new BM({depthPacking:$S}),f=new zM,h={},m=t.maxTextureSize,g={[Bi]:xn,[xn]:Bi,[mi]:mi},v=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:hw,fragmentShader:pw}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const b=new Si;b.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Zn(b,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let p=this.type;this.render=function(F,B,W){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const R=r.getRenderTarget(),w=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),ae=r.state;ae.setBlending(Ni),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const J=p!==pi&&this.type===pi,re=p===pi&&this.type!==pi;for(let fe=0,K=F.length;fe<K;fe++){const me=F[fe],te=me.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);const xe=te.getFrameExtents();if(s.multiply(xe),o.copy(te.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/xe.x),s.x=o.x*xe.x,te.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/xe.y),s.y=o.y*xe.y,te.mapSize.y=o.y)),te.map===null||J===!0||re===!0){const Fe=this.type!==pi?{minFilter:jn,magFilter:jn}:{};te.map!==null&&te.map.dispose(),te.map=new Mr(s.x,s.y,Fe),te.map.texture.name=me.name+".shadowMap",te.camera.updateProjectionMatrix()}r.setRenderTarget(te.map),r.clear();const Se=te.getViewportCount();for(let Fe=0;Fe<Se;Fe++){const de=te.getViewport(Fe);l.set(o.x*de.x,o.y*de.y,o.x*de.z,o.y*de.w),ae.viewport(l),te.updateMatrices(me,Fe),n=te.getFrustum(),T(B,W,te.camera,me,this.type)}te.isPointLightShadow!==!0&&this.type===pi&&U(te,W),te.needsUpdate=!1}p=this.type,y.needsUpdate=!1,r.setRenderTarget(R,w,z)};function U(F,B){const W=e.update(C);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Mr(s.x,s.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(B,null,W,v,C,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(B,null,W,x,C,null)}function I(F,B,W,R){let w=null;const z=W.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(z!==void 0)w=z;else if(w=W.isPointLight===!0?f:u,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ae=w.uuid,J=B.uuid;let re=h[ae];re===void 0&&(re={},h[ae]=re);let fe=re[J];fe===void 0&&(fe=w.clone(),re[J]=fe,B.addEventListener("dispose",j)),w=fe}if(w.visible=B.visible,w.wireframe=B.wireframe,R===pi?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:g[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ae=r.properties.get(w);ae.light=W}return w}function T(F,B,W,R,w){if(F.visible===!1)return;if(F.layers.test(B.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===pi)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,F.matrixWorld);const J=e.update(F),re=F.material;if(Array.isArray(re)){const fe=J.groups;for(let K=0,me=fe.length;K<me;K++){const te=fe[K],xe=re[te.materialIndex];if(xe&&xe.visible){const Se=I(F,xe,R,w);F.onBeforeShadow(r,F,B,W,J,Se,te),r.renderBufferDirect(W,null,J,Se,F,te),F.onAfterShadow(r,F,B,W,J,Se,te)}}}else if(re.visible){const fe=I(F,re,R,w);F.onBeforeShadow(r,F,B,W,J,fe,null),r.renderBufferDirect(W,null,J,fe,F,null),F.onAfterShadow(r,F,B,W,J,fe,null)}}const ae=F.children;for(let J=0,re=ae.length;J<re;J++)T(ae[J],B,W,R,w)}function j(F){F.target.removeEventListener("dispose",j);for(const W in h){const R=h[W],w=F.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}const _w={[Ll]:Ul,[Ol]:Bl,[Nl]:zl,[as]:Fl,[Ul]:Ll,[Bl]:Ol,[zl]:Nl,[Fl]:as};function gw(r,e){function t(){let k=!1;const ye=new At;let ne=null;const ce=new At(0,0,0,0);return{setMask:function(we){ne!==we&&!k&&(r.colorMask(we,we,we,we),ne=we)},setLocked:function(we){k=we},setClear:function(we,Ae,$e,Ct,Vt){Vt===!0&&(we*=Ct,Ae*=Ct,$e*=Ct),ye.set(we,Ae,$e,Ct),ce.equals(ye)===!1&&(r.clearColor(we,Ae,$e,Ct),ce.copy(ye))},reset:function(){k=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,ne=null,ce=null,we=null;return{setReversed:function(Ae){if(ye!==Ae){const $e=e.get("EXT_clip_control");ye?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const Ct=we;we=null,this.setClear(Ct)}ye=Ae},getReversed:function(){return ye},setTest:function(Ae){Ae?ve(r.DEPTH_TEST):We(r.DEPTH_TEST)},setMask:function(Ae){ne!==Ae&&!k&&(r.depthMask(Ae),ne=Ae)},setFunc:function(Ae){if(ye&&(Ae=_w[Ae]),ce!==Ae){switch(Ae){case Ll:r.depthFunc(r.NEVER);break;case Ul:r.depthFunc(r.ALWAYS);break;case Ol:r.depthFunc(r.LESS);break;case as:r.depthFunc(r.LEQUAL);break;case Nl:r.depthFunc(r.EQUAL);break;case Fl:r.depthFunc(r.GEQUAL);break;case Bl:r.depthFunc(r.GREATER);break;case zl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ce=Ae}},setLocked:function(Ae){k=Ae},setClear:function(Ae){we!==Ae&&(ye&&(Ae=1-Ae),r.clearDepth(Ae),we=Ae)},reset:function(){k=!1,ne=null,ce=null,we=null,ye=!1}}}function s(){let k=!1,ye=null,ne=null,ce=null,we=null,Ae=null,$e=null,Ct=null,Vt=null;return{setTest:function(it){k||(it?ve(r.STENCIL_TEST):We(r.STENCIL_TEST))},setMask:function(it){ye!==it&&!k&&(r.stencilMask(it),ye=it)},setFunc:function(it,dn,Sn){(ne!==it||ce!==dn||we!==Sn)&&(r.stencilFunc(it,dn,Sn),ne=it,ce=dn,we=Sn)},setOp:function(it,dn,Sn){(Ae!==it||$e!==dn||Ct!==Sn)&&(r.stencilOp(it,dn,Sn),Ae=it,$e=dn,Ct=Sn)},setLocked:function(it){k=it},setClear:function(it){Vt!==it&&(r.clearStencil(it),Vt=it)},reset:function(){k=!1,ye=null,ne=null,ce=null,we=null,Ae=null,$e=null,Ct=null,Vt=null}}}const o=new t,l=new n,u=new s,f=new WeakMap,h=new WeakMap;let m={},g={},v=new WeakMap,x=[],b=null,C=!1,y=null,p=null,U=null,I=null,T=null,j=null,F=null,B=new ht(0,0,0),W=0,R=!1,w=null,z=null,ae=null,J=null,re=null;const fe=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,me=0;const te=r.getParameter(r.VERSION);te.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(te)[1]),K=me>=1):te.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),K=me>=2);let xe=null,Se={};const Fe=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),Ge=new At().fromArray(Fe),ie=new At().fromArray(de);function le(k,ye,ne,ce){const we=new Uint8Array(4),Ae=r.createTexture();r.bindTexture(k,Ae),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $e=0;$e<ne;$e++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ye,0,r.RGBA,1,1,ce,0,r.RGBA,r.UNSIGNED_BYTE,we):r.texImage2D(ye+$e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,we);return Ae}const Re={};Re[r.TEXTURE_2D]=le(r.TEXTURE_2D,r.TEXTURE_2D,1),Re[r.TEXTURE_CUBE_MAP]=le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[r.TEXTURE_2D_ARRAY]=le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Re[r.TEXTURE_3D]=le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),ve(r.DEPTH_TEST),l.setFunc(as),st(!1),at(Cd),ve(r.CULL_FACE),N(Ni);function ve(k){m[k]!==!0&&(r.enable(k),m[k]=!0)}function We(k){m[k]!==!1&&(r.disable(k),m[k]=!1)}function Ke(k,ye){return g[k]!==ye?(r.bindFramebuffer(k,ye),g[k]=ye,k===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=ye),k===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=ye),!0):!1}function Qe(k,ye){let ne=x,ce=!1;if(k){ne=v.get(ye),ne===void 0&&(ne=[],v.set(ye,ne));const we=k.textures;if(ne.length!==we.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let Ae=0,$e=we.length;Ae<$e;Ae++)ne[Ae]=r.COLOR_ATTACHMENT0+Ae;ne.length=we.length,ce=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,ce=!0);ce&&r.drawBuffers(ne)}function vt(k){return b!==k?(r.useProgram(k),b=k,!0):!1}const lt={[_r]:r.FUNC_ADD,[MS]:r.FUNC_SUBTRACT,[bS]:r.FUNC_REVERSE_SUBTRACT};lt[TS]=r.MIN,lt[ES]=r.MAX;const Ut={[AS]:r.ZERO,[wS]:r.ONE,[CS]:r.SRC_COLOR,[Dl]:r.SRC_ALPHA,[US]:r.SRC_ALPHA_SATURATE,[IS]:r.DST_COLOR,[RS]:r.DST_ALPHA,[PS]:r.ONE_MINUS_SRC_COLOR,[Il]:r.ONE_MINUS_SRC_ALPHA,[LS]:r.ONE_MINUS_DST_COLOR,[DS]:r.ONE_MINUS_DST_ALPHA,[OS]:r.CONSTANT_COLOR,[NS]:r.ONE_MINUS_CONSTANT_COLOR,[FS]:r.CONSTANT_ALPHA,[BS]:r.ONE_MINUS_CONSTANT_ALPHA};function N(k,ye,ne,ce,we,Ae,$e,Ct,Vt,it){if(k===Ni){C===!0&&(We(r.BLEND),C=!1);return}if(C===!1&&(ve(r.BLEND),C=!0),k!==SS){if(k!==y||it!==R){if((p!==_r||T!==_r)&&(r.blendEquation(r.FUNC_ADD),p=_r,T=_r),it)switch(k){case is:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Rl:r.blendFunc(r.ONE,r.ONE);break;case Pd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rd:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case is:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Rl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Pd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rd:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,I=null,j=null,F=null,B.set(0,0,0),W=0,y=k,R=it}return}we=we||ye,Ae=Ae||ne,$e=$e||ce,(ye!==p||we!==T)&&(r.blendEquationSeparate(lt[ye],lt[we]),p=ye,T=we),(ne!==U||ce!==I||Ae!==j||$e!==F)&&(r.blendFuncSeparate(Ut[ne],Ut[ce],Ut[Ae],Ut[$e]),U=ne,I=ce,j=Ae,F=$e),(Ct.equals(B)===!1||Vt!==W)&&(r.blendColor(Ct.r,Ct.g,Ct.b,Vt),B.copy(Ct),W=Vt),y=k,R=!1}function sn(k,ye){k.side===mi?We(r.CULL_FACE):ve(r.CULL_FACE);let ne=k.side===xn;ye&&(ne=!ne),st(ne),k.blending===is&&k.transparent===!1?N(Ni):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),o.setMask(k.colorWrite);const ce=k.stencilWrite;u.setTest(ce),ce&&(u.setMask(k.stencilWriteMask),u.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),u.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),St(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):We(r.SAMPLE_ALPHA_TO_COVERAGE)}function st(k){w!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),w=k)}function at(k){k!==vS?(ve(r.CULL_FACE),k!==z&&(k===Cd?r.cullFace(r.BACK):k===xS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):We(r.CULL_FACE),z=k}function Be(k){k!==ae&&(K&&r.lineWidth(k),ae=k)}function St(k,ye,ne){k?(ve(r.POLYGON_OFFSET_FILL),(J!==ye||re!==ne)&&(r.polygonOffset(ye,ne),J=ye,re=ne)):We(r.POLYGON_OFFSET_FILL)}function ze(k){k?ve(r.SCISSOR_TEST):We(r.SCISSOR_TEST)}function D(k){k===void 0&&(k=r.TEXTURE0+fe-1),xe!==k&&(r.activeTexture(k),xe=k)}function M(k,ye,ne){ne===void 0&&(xe===null?ne=r.TEXTURE0+fe-1:ne=xe);let ce=Se[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Se[ne]=ce),(ce.type!==k||ce.texture!==ye)&&(xe!==ne&&(r.activeTexture(ne),xe=ne),r.bindTexture(k,ye||Re[k]),ce.type=k,ce.texture=ye)}function Y(){const k=Se[xe];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function se(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(k){Ge.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Ge.copy(k))}function Le(k){ie.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function ot(k,ye){let ne=h.get(ye);ne===void 0&&(ne=new WeakMap,h.set(ye,ne));let ce=ne.get(k);ce===void 0&&(ce=r.getUniformBlockIndex(ye,k.name),ne.set(k,ce))}function Ze(k,ye){const ce=h.get(ye).get(k);f.get(ye)!==ce&&(r.uniformBlockBinding(ye,ce,k.__bindingPointIndex),f.set(ye,ce))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),l.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),m={},xe=null,Se={},g={},v=new WeakMap,x=[],b=null,C=!1,y=null,p=null,U=null,I=null,T=null,j=null,F=null,B=new ht(0,0,0),W=0,R=!1,w=null,z=null,ae=null,J=null,re=null,Ge.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:ve,disable:We,bindFramebuffer:Ke,drawBuffers:Qe,useProgram:vt,setBlending:N,setMaterial:sn,setFlipSided:st,setCullFace:at,setLineWidth:Be,setPolygonOffset:St,setScissorTest:ze,activeTexture:D,bindTexture:M,unbindTexture:Y,compressedTexImage2D:se,compressedTexImage3D:ue,texImage2D:Ie,texImage3D:Oe,updateUBOMapping:ot,uniformBlockBinding:Ze,texStorage2D:ut,texStorage3D:ge,texSubImage2D:oe,texSubImage3D:Ue,compressedTexSubImage2D:Te,compressedTexSubImage3D:De,scissor:Xe,viewport:Le,reset:xt}}function vw(r,e,t,n,s,o,l){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,m=new WeakMap;let g;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(D,M){return x?new OffscreenCanvas(D,M):_o("canvas")}function C(D,M,Y){let se=1;const ue=ze(D);if((ue.width>Y||ue.height>Y)&&(se=Y/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const oe=Math.floor(se*ue.width),Ue=Math.floor(se*ue.height);g===void 0&&(g=b(oe,Ue));const Te=M?b(oe,Ue):g;return Te.width=oe,Te.height=Ue,Te.getContext("2d").drawImage(D,0,0,oe,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+oe+"x"+Ue+")."),Te}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function y(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function I(D,M,Y,se,ue=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let oe=M;if(M===r.RED&&(Y===r.FLOAT&&(oe=r.R32F),Y===r.HALF_FLOAT&&(oe=r.R16F),Y===r.UNSIGNED_BYTE&&(oe=r.R8)),M===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(oe=r.R8UI),Y===r.UNSIGNED_SHORT&&(oe=r.R16UI),Y===r.UNSIGNED_INT&&(oe=r.R32UI),Y===r.BYTE&&(oe=r.R8I),Y===r.SHORT&&(oe=r.R16I),Y===r.INT&&(oe=r.R32I)),M===r.RG&&(Y===r.FLOAT&&(oe=r.RG32F),Y===r.HALF_FLOAT&&(oe=r.RG16F),Y===r.UNSIGNED_BYTE&&(oe=r.RG8)),M===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(oe=r.RG8UI),Y===r.UNSIGNED_SHORT&&(oe=r.RG16UI),Y===r.UNSIGNED_INT&&(oe=r.RG32UI),Y===r.BYTE&&(oe=r.RG8I),Y===r.SHORT&&(oe=r.RG16I),Y===r.INT&&(oe=r.RG32I)),M===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(oe=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(oe=r.RGB16UI),Y===r.UNSIGNED_INT&&(oe=r.RGB32UI),Y===r.BYTE&&(oe=r.RGB8I),Y===r.SHORT&&(oe=r.RGB16I),Y===r.INT&&(oe=r.RGB32I)),M===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(oe=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(oe=r.RGBA16UI),Y===r.UNSIGNED_INT&&(oe=r.RGBA32UI),Y===r.BYTE&&(oe=r.RGBA8I),Y===r.SHORT&&(oe=r.RGBA16I),Y===r.INT&&(oe=r.RGBA32I)),M===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(oe=r.RGB9_E5),M===r.RGBA){const Ue=ue?po:gt.getTransfer(se);Y===r.FLOAT&&(oe=r.RGBA32F),Y===r.HALF_FLOAT&&(oe=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(oe=Ue===Et?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(oe=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(oe=r.RGB5_A1)}return(oe===r.R16F||oe===r.R32F||oe===r.RG16F||oe===r.RG32F||oe===r.RGBA16F||oe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function T(D,M){let Y;return D?M===null||M===Sr||M===ls?Y=r.DEPTH24_STENCIL8:M===_i?Y=r.DEPTH32F_STENCIL8:M===Ws&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Sr||M===ls?Y=r.DEPTH_COMPONENT24:M===_i?Y=r.DEPTH_COMPONENT32F:M===Ws&&(Y=r.DEPTH_COMPONENT16),Y}function j(D,M){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==jn&&D.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function F(D){const M=D.target;M.removeEventListener("dispose",F),W(M),M.isVideoTexture&&m.delete(M)}function B(D){const M=D.target;M.removeEventListener("dispose",B),w(M)}function W(D){const M=n.get(D);if(M.__webglInit===void 0)return;const Y=D.source,se=v.get(Y);if(se){const ue=se[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&R(D),Object.keys(se).length===0&&v.delete(Y)}n.remove(D)}function R(D){const M=n.get(D);r.deleteTexture(M.__webglTexture);const Y=D.source,se=v.get(Y);delete se[M.__cacheKey],l.memory.textures--}function w(D){const M=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ue=0;ue<M.__webglFramebuffer[se].length;ue++)r.deleteFramebuffer(M.__webglFramebuffer[se][ue]);else r.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)r.deleteFramebuffer(M.__webglFramebuffer[se]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Y=D.textures;for(let se=0,ue=Y.length;se<ue;se++){const oe=n.get(Y[se]);oe.__webglTexture&&(r.deleteTexture(oe.__webglTexture),l.memory.textures--),n.remove(Y[se])}n.remove(D)}let z=0;function ae(){z=0}function J(){const D=z;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function re(D){const M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function fe(D,M){const Y=n.get(D);if(D.isVideoTexture&&Be(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){const se=D.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Y,D,M);return}}t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+M)}function K(D,M){const Y=n.get(D);if(D.version>0&&Y.__version!==D.version){ie(Y,D,M);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+M)}function me(D,M){const Y=n.get(D);if(D.version>0&&Y.__version!==D.version){ie(Y,D,M);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+M)}function te(D,M){const Y=n.get(D);if(D.version>0&&Y.__version!==D.version){le(Y,D,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+M)}const xe={[Hl]:r.REPEAT,[vr]:r.CLAMP_TO_EDGE,[Gl]:r.MIRRORED_REPEAT},Se={[jn]:r.NEAREST,[YS]:r.NEAREST_MIPMAP_NEAREST,[Na]:r.NEAREST_MIPMAP_LINEAR,[$n]:r.LINEAR,[Zc]:r.LINEAR_MIPMAP_NEAREST,[xr]:r.LINEAR_MIPMAP_LINEAR},Fe={[QS]:r.NEVER,[sM]:r.ALWAYS,[eM]:r.LESS,[Xh]:r.LEQUAL,[tM]:r.EQUAL,[rM]:r.GEQUAL,[nM]:r.GREATER,[iM]:r.NOTEQUAL};function de(D,M){if(M.type===_i&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$n||M.magFilter===Zc||M.magFilter===Na||M.magFilter===xr||M.minFilter===$n||M.minFilter===Zc||M.minFilter===Na||M.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,xe[M.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,xe[M.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,xe[M.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Se[M.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Se[M.minFilter]),M.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jn||M.minFilter!==Na&&M.minFilter!==xr||M.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ge(D,M){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",F));const se=M.source;let ue=v.get(se);ue===void 0&&(ue={},v.set(se,ue));const oe=re(M);if(oe!==D.__cacheKey){ue[oe]===void 0&&(ue[oe]={texture:r.createTexture(),usedTimes:0},l.memory.textures++,Y=!0),ue[oe].usedTimes++;const Ue=ue[D.__cacheKey];Ue!==void 0&&(ue[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&R(M)),D.__cacheKey=oe,D.__webglTexture=ue[oe].texture}return Y}function ie(D,M,Y){let se=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=r.TEXTURE_3D);const ue=Ge(D,M),oe=M.source;t.bindTexture(se,D.__webglTexture,r.TEXTURE0+Y);const Ue=n.get(oe);if(oe.version!==Ue.__version||ue===!0){t.activeTexture(r.TEXTURE0+Y);const Te=gt.getPrimaries(gt.workingColorSpace),De=M.colorSpace===Oi?null:gt.getPrimaries(M.colorSpace),ut=M.colorSpace===Oi||Te===De?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let ge=C(M.image,!1,s.maxTextureSize);ge=St(M,ge);const Ie=o.convert(M.format,M.colorSpace),Oe=o.convert(M.type);let Xe=I(M.internalFormat,Ie,Oe,M.colorSpace,M.isVideoTexture);de(se,M);let Le;const ot=M.mipmaps,Ze=M.isVideoTexture!==!0,xt=Ue.__version===void 0||ue===!0,k=oe.dataReady,ye=j(M,ge);if(M.isDepthTexture)Xe=T(M.format===us,M.type),xt&&(Ze?t.texStorage2D(r.TEXTURE_2D,1,Xe,ge.width,ge.height):t.texImage2D(r.TEXTURE_2D,0,Xe,ge.width,ge.height,0,Ie,Oe,null));else if(M.isDataTexture)if(ot.length>0){Ze&&xt&&t.texStorage2D(r.TEXTURE_2D,ye,Xe,ot[0].width,ot[0].height);for(let ne=0,ce=ot.length;ne<ce;ne++)Le=ot[ne],Ze?k&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Le.width,Le.height,Ie,Oe,Le.data):t.texImage2D(r.TEXTURE_2D,ne,Xe,Le.width,Le.height,0,Ie,Oe,Le.data);M.generateMipmaps=!1}else Ze?(xt&&t.texStorage2D(r.TEXTURE_2D,ye,Xe,ge.width,ge.height),k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge.width,ge.height,Ie,Oe,ge.data)):t.texImage2D(r.TEXTURE_2D,0,Xe,ge.width,ge.height,0,Ie,Oe,ge.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ze&&xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,Xe,ot[0].width,ot[0].height,ge.depth);for(let ne=0,ce=ot.length;ne<ce;ne++)if(Le=ot[ne],M.format!==Wn)if(Ie!==null)if(Ze){if(k)if(M.layerUpdates.size>0){const we=nh(Le.width,Le.height,M.format,M.type);for(const Ae of M.layerUpdates){const $e=Le.data.subarray(Ae*we/Le.data.BYTES_PER_ELEMENT,(Ae+1)*we/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,Ae,Le.width,Le.height,1,Ie,$e)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,Le.width,Le.height,ge.depth,Ie,Le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ne,Xe,Le.width,Le.height,ge.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?k&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,Le.width,Le.height,ge.depth,Ie,Oe,Le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ne,Xe,Le.width,Le.height,ge.depth,0,Ie,Oe,Le.data)}else{Ze&&xt&&t.texStorage2D(r.TEXTURE_2D,ye,Xe,ot[0].width,ot[0].height);for(let ne=0,ce=ot.length;ne<ce;ne++)Le=ot[ne],M.format!==Wn?Ie!==null?Ze?k&&t.compressedTexSubImage2D(r.TEXTURE_2D,ne,0,0,Le.width,Le.height,Ie,Le.data):t.compressedTexImage2D(r.TEXTURE_2D,ne,Xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?k&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Le.width,Le.height,Ie,Oe,Le.data):t.texImage2D(r.TEXTURE_2D,ne,Xe,Le.width,Le.height,0,Ie,Oe,Le.data)}else if(M.isDataArrayTexture)if(Ze){if(xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,Xe,ge.width,ge.height,ge.depth),k)if(M.layerUpdates.size>0){const ne=nh(ge.width,ge.height,M.format,M.type);for(const ce of M.layerUpdates){const we=ge.data.subarray(ce*ne/ge.data.BYTES_PER_ELEMENT,(ce+1)*ne/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ce,ge.width,ge.height,1,Ie,Oe,we)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ie,Oe,ge.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Xe,ge.width,ge.height,ge.depth,0,Ie,Oe,ge.data);else if(M.isData3DTexture)Ze?(xt&&t.texStorage3D(r.TEXTURE_3D,ye,Xe,ge.width,ge.height,ge.depth),k&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ie,Oe,ge.data)):t.texImage3D(r.TEXTURE_3D,0,Xe,ge.width,ge.height,ge.depth,0,Ie,Oe,ge.data);else if(M.isFramebufferTexture){if(xt)if(Ze)t.texStorage2D(r.TEXTURE_2D,ye,Xe,ge.width,ge.height);else{let ne=ge.width,ce=ge.height;for(let we=0;we<ye;we++)t.texImage2D(r.TEXTURE_2D,we,Xe,ne,ce,0,Ie,Oe,null),ne>>=1,ce>>=1}}else if(ot.length>0){if(Ze&&xt){const ne=ze(ot[0]);t.texStorage2D(r.TEXTURE_2D,ye,Xe,ne.width,ne.height)}for(let ne=0,ce=ot.length;ne<ce;ne++)Le=ot[ne],Ze?k&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Ie,Oe,Le):t.texImage2D(r.TEXTURE_2D,ne,Xe,Ie,Oe,Le);M.generateMipmaps=!1}else if(Ze){if(xt){const ne=ze(ge);t.texStorage2D(r.TEXTURE_2D,ye,Xe,ne.width,ne.height)}k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ie,Oe,ge)}else t.texImage2D(r.TEXTURE_2D,0,Xe,Ie,Oe,ge);y(M)&&p(se),Ue.__version=oe.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function le(D,M,Y){if(M.image.length!==6)return;const se=Ge(D,M),ue=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+Y);const oe=n.get(ue);if(ue.version!==oe.__version||se===!0){t.activeTexture(r.TEXTURE0+Y);const Ue=gt.getPrimaries(gt.workingColorSpace),Te=M.colorSpace===Oi?null:gt.getPrimaries(M.colorSpace),De=M.colorSpace===Oi||Ue===Te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const ut=M.isCompressedTexture||M.image[0].isCompressedTexture,ge=M.image[0]&&M.image[0].isDataTexture,Ie=[];for(let ce=0;ce<6;ce++)!ut&&!ge?Ie[ce]=C(M.image[ce],!0,s.maxCubemapSize):Ie[ce]=ge?M.image[ce].image:M.image[ce],Ie[ce]=St(M,Ie[ce]);const Oe=Ie[0],Xe=o.convert(M.format,M.colorSpace),Le=o.convert(M.type),ot=I(M.internalFormat,Xe,Le,M.colorSpace),Ze=M.isVideoTexture!==!0,xt=oe.__version===void 0||se===!0,k=ue.dataReady;let ye=j(M,Oe);de(r.TEXTURE_CUBE_MAP,M);let ne;if(ut){Ze&&xt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,ot,Oe.width,Oe.height);for(let ce=0;ce<6;ce++){ne=Ie[ce].mipmaps;for(let we=0;we<ne.length;we++){const Ae=ne[we];M.format!==Wn?Xe!==null?Ze?k&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,0,0,Ae.width,Ae.height,Xe,Ae.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,ot,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,0,0,Ae.width,Ae.height,Xe,Le,Ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,ot,Ae.width,Ae.height,0,Xe,Le,Ae.data)}}}else{if(ne=M.mipmaps,Ze&&xt){ne.length>0&&ye++;const ce=ze(Ie[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,ot,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ge){Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ie[ce].width,Ie[ce].height,Xe,Le,Ie[ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ot,Ie[ce].width,Ie[ce].height,0,Xe,Le,Ie[ce].data);for(let we=0;we<ne.length;we++){const $e=ne[we].image[ce].image;Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,0,0,$e.width,$e.height,Xe,Le,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,ot,$e.width,$e.height,0,Xe,Le,$e.data)}}else{Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Xe,Le,Ie[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ot,Xe,Le,Ie[ce]);for(let we=0;we<ne.length;we++){const Ae=ne[we];Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,0,0,Xe,Le,Ae.image[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,ot,Xe,Le,Ae.image[ce])}}}y(M)&&p(r.TEXTURE_CUBE_MAP),oe.__version=ue.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Re(D,M,Y,se,ue,oe){const Ue=o.convert(Y.format,Y.colorSpace),Te=o.convert(Y.type),De=I(Y.internalFormat,Ue,Te,Y.colorSpace),ut=n.get(M),ge=n.get(Y);if(ge.__renderTarget=M,!ut.__hasExternalTextures){const Ie=Math.max(1,M.width>>oe),Oe=Math.max(1,M.height>>oe);ue===r.TEXTURE_3D||ue===r.TEXTURE_2D_ARRAY?t.texImage3D(ue,oe,De,Ie,Oe,M.depth,0,Ue,Te,null):t.texImage2D(ue,oe,De,Ie,Oe,0,Ue,Te,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),at(M)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ue,ge.__webglTexture,0,st(M)):(ue===r.TEXTURE_2D||ue>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ue,ge.__webglTexture,oe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(D,M,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,D),M.depthBuffer){const se=M.depthTexture,ue=se&&se.isDepthTexture?se.type:null,oe=T(M.stencilBuffer,ue),Ue=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=st(M);at(M)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te,oe,M.width,M.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te,oe,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,oe,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ue,r.RENDERBUFFER,D)}else{const se=M.textures;for(let ue=0;ue<se.length;ue++){const oe=se[ue],Ue=o.convert(oe.format,oe.colorSpace),Te=o.convert(oe.type),De=I(oe.internalFormat,Ue,Te,oe.colorSpace),ut=st(M);Y&&at(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,De,M.width,M.height):at(M)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,De,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,De,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function We(D,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=n.get(M.depthTexture);se.__renderTarget=M,(!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),fe(M.depthTexture,0);const ue=se.__webglTexture,oe=st(M);if(M.depthTexture.format===rs)at(M)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ue,0,oe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ue,0);else if(M.depthTexture.format===us)at(M)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ue,0,oe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ke(D){const M=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){const se=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){const ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=se}if(D.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");We(M.__webglFramebuffer,D)}else if(Y){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=r.createRenderbuffer(),ve(M.__webglDepthbuffer[se],D,!1);else{const ue=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),ve(M.__webglDepthbuffer,D,!1);else{const se=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ue)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(D,M,Y){const se=n.get(D);M!==void 0&&Re(se.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&Ke(D)}function vt(D){const M=D.texture,Y=n.get(D),se=n.get(M);D.addEventListener("dispose",B);const ue=D.textures,oe=D.isWebGLCubeRenderTarget===!0,Ue=ue.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=M.version,l.memory.textures++),oe){Y.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[Te]=[];for(let De=0;De<M.mipmaps.length;De++)Y.__webglFramebuffer[Te][De]=r.createFramebuffer()}else Y.__webglFramebuffer[Te]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Te=0;Te<M.mipmaps.length;Te++)Y.__webglFramebuffer[Te]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Ue)for(let Te=0,De=ue.length;Te<De;Te++){const ut=n.get(ue[Te]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),l.memory.textures++)}if(D.samples>0&&at(D)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<ue.length;Te++){const De=ue[Te];Y.__webglColorRenderbuffer[Te]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);const ut=o.convert(De.format,De.colorSpace),ge=o.convert(De.type),Ie=I(De.internalFormat,ut,ge,De.colorSpace,D.isXRRenderTarget===!0),Oe=st(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe,Ie,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),ve(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(oe){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),de(r.TEXTURE_CUBE_MAP,M);for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)Re(Y.__webglFramebuffer[Te][De],D,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,De);else Re(Y.__webglFramebuffer[Te],D,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);y(M)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Te=0,De=ue.length;Te<De;Te++){const ut=ue[Te],ge=n.get(ut);t.bindTexture(r.TEXTURE_2D,ge.__webglTexture),de(r.TEXTURE_2D,ut),Re(Y.__webglFramebuffer,D,ut,r.COLOR_ATTACHMENT0+Te,r.TEXTURE_2D,0),y(ut)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let Te=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Te,se.__webglTexture),de(Te,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)Re(Y.__webglFramebuffer[De],D,M,r.COLOR_ATTACHMENT0,Te,De);else Re(Y.__webglFramebuffer,D,M,r.COLOR_ATTACHMENT0,Te,0);y(M)&&p(Te),t.unbindTexture()}D.depthBuffer&&Ke(D)}function lt(D){const M=D.textures;for(let Y=0,se=M.length;Y<se;Y++){const ue=M[Y];if(y(ue)){const oe=U(D),Ue=n.get(ue).__webglTexture;t.bindTexture(oe,Ue),p(oe),t.unbindTexture()}}}const Ut=[],N=[];function sn(D){if(D.samples>0){if(at(D)===!1){const M=D.textures,Y=D.width,se=D.height;let ue=r.COLOR_BUFFER_BIT;const oe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=n.get(D),Te=M.length>1;if(Te)for(let De=0;De<M.length;De++)t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<M.length;De++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=r.STENCIL_BUFFER_BIT)),Te){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);const ut=n.get(M[De]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ut,0)}r.blitFramebuffer(0,0,Y,se,0,0,Y,se,ue,r.NEAREST),f===!0&&(Ut.length=0,N.length=0,Ut.push(r.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ut.push(oe),N.push(oe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Te)for(let De=0;De<M.length;De++){t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);const ut=n.get(M[De]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,ut,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const M=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function at(D){const M=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(D){const M=l.render.frame;m.get(D)!==M&&(m.set(D,M),D.update())}function St(D,M){const Y=D.colorSpace,se=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==fs&&Y!==Oi&&(gt.getTransfer(Y)===Et?(se!==Wn||ue!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=ae,this.setTexture2D=fe,this.setTexture2DArray=K,this.setTexture3D=me,this.setTextureCube=te,this.rebindTextures=Qe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=at}function xw(r,e){function t(n,s=Oi){let o;const l=gt.getTransfer(s);if(n===xi)return r.UNSIGNED_BYTE;if(n===bu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Tu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return r.BYTE;if(n===Fh)return r.SHORT;if(n===Ws)return r.UNSIGNED_SHORT;if(n===Mu)return r.INT;if(n===Sr)return r.UNSIGNED_INT;if(n===_i)return r.FLOAT;if(n===js)return r.HALF_FLOAT;if(n===zh)return r.ALPHA;if(n===kh)return r.RGB;if(n===Wn)return r.RGBA;if(n===Vh)return r.LUMINANCE;if(n===Hh)return r.LUMINANCE_ALPHA;if(n===rs)return r.DEPTH_COMPONENT;if(n===us)return r.DEPTH_STENCIL;if(n===Gh)return r.RED;if(n===Eu)return r.RED_INTEGER;if(n===Wh)return r.RG;if(n===Au)return r.RG_INTEGER;if(n===wu)return r.RGBA_INTEGER;if(n===oo||n===co||n===lo||n===uo)if(l===Et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===oo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===oo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===jl||n===Xl||n===ql)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Wl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Kl||n===$l)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Yl||n===Kl)return l===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===$l)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===Jl||n===Ql||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===au||n===ou||n===cu||n===lu||n===uu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Zl)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===iu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ru)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===au)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===fu||n===du)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===fo)return l===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===du)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jh||n===hu||n===pu||n===mu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===fo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===hu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const yw={type:"move"};class Cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new no,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new no,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new no,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,l=null;const u=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){l=!0;for(const C of e.hand.values()){const y=t.getJointPose(C,n),p=this._getHandJoint(h,C);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=m.position.distanceTo(g.position),x=.02,b=.005;h.inputState.pinching&&v>x+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=x-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(yw)))}return u!==null&&(u.visible=s!==null),f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new no;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mw=`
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

}`;class bw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new yn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jn({vertexShader:Sw,fragmentShader:Mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zn(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tw extends hs{constructor(e,t){super();const n=this;let s=null,o=1,l=null,u="local-floor",f=1,h=null,m=null,g=null,v=null,x=null,b=null;const C=new bw,y=t.getContextAttributes();let p=null,U=null;const I=[],T=[],j=new Mt;let F=null;const B=new Dn;B.viewport=new At;const W=new Dn;W.viewport=new At;const R=[B,W],w=new jM;let z=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=I[ie];return le===void 0&&(le=new Cl,I[ie]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=I[ie];return le===void 0&&(le=new Cl,I[ie]=le),le.getGripSpace()},this.getHand=function(ie){let le=I[ie];return le===void 0&&(le=new Cl,I[ie]=le),le.getHandSpace()};function J(ie){const le=T.indexOf(ie.inputSource);if(le===-1)return;const Re=I[le];Re!==void 0&&(Re.update(ie.inputSource,ie.frame,h||l),Re.dispatchEvent({type:ie.type,data:ie.inputSource}))}function re(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",fe);for(let ie=0;ie<I.length;ie++){const le=T[ie];le!==null&&(T[ie]=null,I[ie].disconnect(le))}z=null,ae=null,C.reset(),e.setRenderTarget(p),x=null,v=null,g=null,s=null,U=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){o=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){u=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",re),s.addEventListener("inputsourceschange",fe),y.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(j),s.renderState.layers===void 0){const le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),U=new Mr(x.framebufferWidth,x.framebufferHeight,{format:Wn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let le=null,Re=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?us:rs,Re=y.stencil?ls:Sr);const We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:o};g=new XRWebGLBinding(s,t),v=g.createProjectionLayer(We),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new Mr(v.textureWidth,v.textureHeight,{format:Wn,type:xi,depthTexture:new sp(v.textureWidth,v.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(f),h=null,l=await s.requestReferenceSpace(u),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function fe(ie){for(let le=0;le<ie.removed.length;le++){const Re=ie.removed[le],ve=T.indexOf(Re);ve>=0&&(T[ve]=null,I[ve].disconnect(Re))}for(let le=0;le<ie.added.length;le++){const Re=ie.added[le];let ve=T.indexOf(Re);if(ve===-1){for(let Ke=0;Ke<I.length;Ke++)if(Ke>=T.length){T.push(Re),ve=Ke;break}else if(T[Ke]===null){T[Ke]=Re,ve=Ke;break}if(ve===-1)break}const We=I[ve];We&&We.connect(Re)}}const K=new X,me=new X;function te(ie,le,Re){K.setFromMatrixPosition(le.matrixWorld),me.setFromMatrixPosition(Re.matrixWorld);const ve=K.distanceTo(me),We=le.projectionMatrix.elements,Ke=Re.projectionMatrix.elements,Qe=We[14]/(We[10]-1),vt=We[14]/(We[10]+1),lt=(We[9]+1)/We[5],Ut=(We[9]-1)/We[5],N=(We[8]-1)/We[0],sn=(Ke[8]+1)/Ke[0],st=Qe*N,at=Qe*sn,Be=ve/(-N+sn),St=Be*-N;if(le.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(St),ie.translateZ(Be),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),We[10]===-1)ie.projectionMatrix.copy(le.projectionMatrix),ie.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const ze=Qe+Be,D=vt+Be,M=st-St,Y=at+(ve-St),se=lt*vt/D*ze,ue=Ut*vt/D*ze;ie.projectionMatrix.makePerspective(M,Y,se,ue,ze,D),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function xe(ie,le){le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let le=ie.near,Re=ie.far;C.texture!==null&&(C.depthNear>0&&(le=C.depthNear),C.depthFar>0&&(Re=C.depthFar)),w.near=W.near=B.near=le,w.far=W.far=B.far=Re,(z!==w.near||ae!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),z=w.near,ae=w.far),B.layers.mask=ie.layers.mask|2,W.layers.mask=ie.layers.mask|4,w.layers.mask=B.layers.mask|W.layers.mask;const ve=ie.parent,We=w.cameras;xe(w,ve);for(let Ke=0;Ke<We.length;Ke++)xe(We[Ke],ve);We.length===2?te(w,B,W):w.projectionMatrix.copy(B.projectionMatrix),Se(ie,w,ve)};function Se(ie,le,Re){Re===null?ie.matrix.copy(le.matrixWorld):(ie.matrix.copy(Re.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(le.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(le.projectionMatrix),ie.projectionMatrixInverse.copy(le.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=_u*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(v===null&&x===null))return f},this.setFoveation=function(ie){f=ie,v!==null&&(v.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(w)};let Fe=null;function de(ie,le){if(m=le.getViewerPose(h||l),b=le,m!==null){const Re=m.views;x!==null&&(e.setRenderTargetFramebuffer(U,x.framebuffer),e.setRenderTarget(U));let ve=!1;Re.length!==w.cameras.length&&(w.cameras.length=0,ve=!0);for(let Ke=0;Ke<Re.length;Ke++){const Qe=Re[Ke];let vt=null;if(x!==null)vt=x.getViewport(Qe);else{const Ut=g.getViewSubImage(v,Qe);vt=Ut.viewport,Ke===0&&(e.setRenderTargetTextures(U,Ut.colorTexture,v.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(U))}let lt=R[Ke];lt===void 0&&(lt=new Dn,lt.layers.enable(Ke),lt.viewport=new At,R[Ke]=lt),lt.matrix.fromArray(Qe.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Qe.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(vt.x,vt.y,vt.width,vt.height),Ke===0&&(w.matrix.copy(lt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ve===!0&&w.cameras.push(lt)}const We=s.enabledFeatures;if(We&&We.includes("depth-sensing")){const Ke=g.getDepthInformation(Re[0]);Ke&&Ke.isValid&&Ke.texture&&C.init(e,Ke,s.renderState)}}for(let Re=0;Re<I.length;Re++){const ve=T[Re],We=I[Re];ve!==null&&We!==void 0&&We.update(ve,le,h||l)}Fe&&Fe(ie,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),b=null}const Ge=new cp;Ge.setAnimationLoop(de),this.setAnimationLoop=function(ie){Fe=ie},this.dispose=function(){}}}const hr=new yi,Ew=new Bt;function Aw(r,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,np(r)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,U,I,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(y,p):p.isMeshToonMaterial?(o(y,p),g(y,p)):p.isMeshPhongMaterial?(o(y,p),m(y,p)):p.isMeshStandardMaterial?(o(y,p),v(y,p),p.isMeshPhysicalMaterial&&x(y,p,T)):p.isMeshMatcapMaterial?(o(y,p),b(y,p)):p.isMeshDepthMaterial?o(y,p):p.isMeshDistanceMaterial?(o(y,p),C(y,p)):p.isMeshNormalMaterial?o(y,p):p.isLineBasicMaterial?(l(y,p),p.isLineDashedMaterial&&u(y,p)):p.isPointsMaterial?f(y,p,U,I):p.isSpriteMaterial?h(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===xn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===xn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);const U=e.get(p),I=U.envMap,T=U.envMapRotation;I&&(y.envMap.value=I,hr.copy(T),hr.x*=-1,hr.y*=-1,hr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),y.envMapRotation.value.setFromMatrix4(Ew.makeRotationFromEuler(hr)),y.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function l(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function u(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function f(y,p,U,I){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*U,y.scale.value=I*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function m(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function g(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function v(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function x(y,p,U){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,p){p.matcap&&(y.matcap.value=p.matcap)}function C(y,p){const U=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ww(r,e,t,n){let s={},o={},l=[];const u=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function f(U,I){const T=I.program;n.uniformBlockBinding(U,T)}function h(U,I){let T=s[U.id];T===void 0&&(b(U),T=m(U),s[U.id]=T,U.addEventListener("dispose",y));const j=I.program;n.updateUBOMapping(U,j);const F=e.render.frame;o[U.id]!==F&&(v(U),o[U.id]=F)}function m(U){const I=g();U.__bindingPointIndex=I;const T=r.createBuffer(),j=U.__size,F=U.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,j,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,I,T),T}function g(){for(let U=0;U<u;U++)if(l.indexOf(U)===-1)return l.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const I=s[U.id],T=U.uniforms,j=U.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let F=0,B=T.length;F<B;F++){const W=Array.isArray(T[F])?T[F]:[T[F]];for(let R=0,w=W.length;R<w;R++){const z=W[R];if(x(z,F,R,j)===!0){const ae=z.__offset,J=Array.isArray(z.value)?z.value:[z.value];let re=0;for(let fe=0;fe<J.length;fe++){const K=J[fe],me=C(K);typeof K=="number"||typeof K=="boolean"?(z.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,ae+re,z.__data)):K.isMatrix3?(z.__data[0]=K.elements[0],z.__data[1]=K.elements[1],z.__data[2]=K.elements[2],z.__data[3]=0,z.__data[4]=K.elements[3],z.__data[5]=K.elements[4],z.__data[6]=K.elements[5],z.__data[7]=0,z.__data[8]=K.elements[6],z.__data[9]=K.elements[7],z.__data[10]=K.elements[8],z.__data[11]=0):(K.toArray(z.__data,re),re+=me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ae,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function x(U,I,T,j){const F=U.value,B=I+"_"+T;if(j[B]===void 0)return typeof F=="number"||typeof F=="boolean"?j[B]=F:j[B]=F.clone(),!0;{const W=j[B];if(typeof F=="number"||typeof F=="boolean"){if(W!==F)return j[B]=F,!0}else if(W.equals(F)===!1)return W.copy(F),!0}return!1}function b(U){const I=U.uniforms;let T=0;const j=16;for(let B=0,W=I.length;B<W;B++){const R=Array.isArray(I[B])?I[B]:[I[B]];for(let w=0,z=R.length;w<z;w++){const ae=R[w],J=Array.isArray(ae.value)?ae.value:[ae.value];for(let re=0,fe=J.length;re<fe;re++){const K=J[re],me=C(K),te=T%j,xe=te%me.boundary,Se=te+xe;T+=xe,Se!==0&&j-Se<me.storage&&(T+=j-Se),ae.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=T,T+=me.storage}}}const F=T%j;return F>0&&(T+=j-F),U.__size=T,U.__cache={},this}function C(U){const I={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(I.boundary=4,I.storage=4):U.isVector2?(I.boundary=8,I.storage=8):U.isVector3||U.isColor?(I.boundary=16,I.storage=12):U.isVector4?(I.boundary=16,I.storage=16):U.isMatrix3?(I.boundary=48,I.storage=48):U.isMatrix4?(I.boundary=64,I.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),I}function y(U){const I=U.target;I.removeEventListener("dispose",y);const T=l.indexOf(I.__bindingPointIndex);l.splice(T,1),r.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function p(){for(const U in s)r.deleteBuffer(s[U]);l=[],s={},o={}}return{bind:f,update:h,dispose:p}}class Cw{constructor(e={}){const{canvas:t=oM(),context:n=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=l;const b=new Uint32Array(4),C=new Int32Array(4);let y=null,p=null;const U=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=Fi,this.toneMappingExposure=1;const T=this;let j=!1,F=0,B=0,W=null,R=-1,w=null;const z=new At,ae=new At;let J=null;const re=new ht(0);let fe=0,K=t.width,me=t.height,te=1,xe=null,Se=null;const Fe=new At(0,0,K,me),de=new At(0,0,K,me);let Ge=!1;const ie=new Cu;let le=!1,Re=!1;const ve=new Bt,We=new Bt,Ke=new X,Qe=new At,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Ut(){return W===null?te:1}let N=n;function sn(E,V){return t.getContext(E,V)}try{const E={alpha:!0,depth:s,stencil:o,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Su}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){const V="webgl2";if(N=sn(V,E),N===null)throw sn(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,at,Be,St,ze,D,M,Y,se,ue,oe,Ue,Te,De,ut,ge,Ie,Oe,Xe,Le,ot,Ze,xt,k;function ye(){st=new FE(N),st.init(),Ze=new xw(N,st),at=new DE(N,st,e,Ze),Be=new gw(N,st),at.reverseDepthBuffer&&v&&Be.buffers.depth.setReversed(!0),St=new kE(N),ze=new rw,D=new vw(N,st,Be,ze,at,Ze,St),M=new LE(T),Y=new NE(T),se=new qM(N),xt=new PE(N,se),ue=new BE(N,se,St,xt),oe=new HE(N,ue,se,St),Xe=new VE(N,at,D),ge=new IE(ze),Ue=new iw(T,M,Y,st,at,xt,ge),Te=new Aw(T,ze),De=new aw,ut=new dw(st),Oe=new CE(T,M,Y,Be,oe,x,f),Ie=new mw(T,oe,at),k=new ww(N,St,at,Be),Le=new RE(N,st,St),ot=new zE(N,st,St),St.programs=Ue.programs,T.capabilities=at,T.extensions=st,T.properties=ze,T.renderLists=De,T.shadowMap=Ie,T.state=Be,T.info=St}ye();const ne=new Tw(T,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(E){E!==void 0&&(te=E,this.setSize(K,me,!1))},this.getSize=function(E){return E.set(K,me)},this.setSize=function(E,V,$=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,me=V,t.width=Math.floor(E*te),t.height=Math.floor(V*te),$===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(K*te,me*te).floor()},this.setDrawingBufferSize=function(E,V,$){K=E,me=V,te=$,t.width=Math.floor(E*$),t.height=Math.floor(V*$),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,V,$,Z){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,V,$,Z),Be.viewport(z.copy(Fe).multiplyScalar(te).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,V,$,Z){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,V,$,Z),Be.scissor(ae.copy(de).multiplyScalar(te).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(E){Be.setScissorTest(Ge=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(E=!0,V=!0,$=!0){let Z=0;if(E){let G=!1;if(W!==null){const pe=W.texture.format;G=pe===wu||pe===Au||pe===Eu}if(G){const pe=W.texture.type,Me=pe===xi||pe===Sr||pe===Ws||pe===ls||pe===bu||pe===Tu,Pe=Oe.getClearColor(),Ce=Oe.getClearAlpha(),qe=Pe.r,Ye=Pe.g,He=Pe.b;Me?(b[0]=qe,b[1]=Ye,b[2]=He,b[3]=Ce,N.clearBufferuiv(N.COLOR,0,b)):(C[0]=qe,C[1]=Ye,C[2]=He,C[3]=Ce,N.clearBufferiv(N.COLOR,0,C))}else Z|=N.COLOR_BUFFER_BIT}V&&(Z|=N.DEPTH_BUFFER_BIT),$&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Oe.dispose(),De.dispose(),ut.dispose(),ze.dispose(),M.dispose(),Y.dispose(),oe.dispose(),xt.dispose(),k.dispose(),Ue.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",br),ne.removeEventListener("sessionend",Tr),Fn.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const E=St.autoReset,V=Ie.enabled,$=Ie.autoUpdate,Z=Ie.needsUpdate,G=Ie.type;ye(),St.autoReset=E,Ie.enabled=V,Ie.autoUpdate=$,Ie.needsUpdate=Z,Ie.type=G}function Ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $e(E){const V=E.target;V.removeEventListener("dispose",$e),Ct(V)}function Ct(E){Vt(E),ze.remove(E)}function Vt(E){const V=ze.get(E).programs;V!==void 0&&(V.forEach(function($){Ue.releaseProgram($)}),E.isShaderMaterial&&Ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,$,Z,G,pe){V===null&&(V=vt);const Me=G.isMesh&&G.matrixWorld.determinant()<0,Pe=ms(E,V,$,Z,G);Be.setMaterial(Z,Me);let Ce=$.index,qe=1;if(Z.wireframe===!0){if(Ce=ue.getWireframeAttribute($),Ce===void 0)return;qe=2}const Ye=$.drawRange,He=$.attributes.position;let ft=Ye.start*qe,rt=(Ye.start+Ye.count)*qe;pe!==null&&(ft=Math.max(ft,pe.start*qe),rt=Math.min(rt,(pe.start+pe.count)*qe)),Ce!==null?(ft=Math.max(ft,0),rt=Math.min(rt,Ce.count)):He!=null&&(ft=Math.max(ft,0),rt=Math.min(rt,He.count));const Ot=rt-ft;if(Ot<0||Ot===1/0)return;xt.setup(G,Z,Pe,$,Ce);let Pt,dt=Le;if(Ce!==null&&(Pt=se.get(Ce),dt=ot,dt.setIndex(Pt)),G.isMesh)Z.wireframe===!0?(Be.setLineWidth(Z.wireframeLinewidth*Ut()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(G.isLine){let ke=Z.linewidth;ke===void 0&&(ke=1),Be.setLineWidth(ke*Ut()),G.isLineSegments?dt.setMode(N.LINES):G.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else G.isPoints?dt.setMode(N.POINTS):G.isSprite&&dt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)dt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ke=G._multiDrawStarts,zt=G._multiDrawCounts,mt=G._multiDrawCount,$t=Ce?se.get(Ce).bytesPerElement:1,Xn=ze.get(Z).currentProgram.getUniforms();for(let tn=0;tn<mt;tn++)Xn.setValue(N,"_gl_DrawID",tn),dt.render(ke[tn]/$t,zt[tn])}else if(G.isInstancedMesh)dt.renderInstances(ft,Ot,G.count);else if($.isInstancedBufferGeometry){const ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,zt=Math.min($.instanceCount,ke);dt.renderInstances(ft,Ot,zt)}else dt.render(ft,Ot)};function it(E,V,$){E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Mi(E,V,$),E.side=Bi,E.needsUpdate=!0,Mi(E,V,$),E.side=mi):Mi(E,V,$)}this.compile=function(E,V,$=null){$===null&&($=E),p=ut.get($),p.init(V),I.push(p),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==$&&E.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const Z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pe=G.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){const Pe=pe[Me];it(Pe,$,G),Z.add(Pe)}else it(pe,$,G),Z.add(pe)}),I.pop(),p=null,Z},this.compileAsync=function(E,V,$=null){const Z=this.compile(E,V,$);return new Promise(G=>{function pe(){if(Z.forEach(function(Me){ze.get(Me).currentProgram.isReady()&&Z.delete(Me)}),Z.size===0){G(E);return}setTimeout(pe,10)}st.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let dn=null;function Sn(E){dn&&dn(E)}function br(){Fn.stop()}function Tr(){Fn.start()}const Fn=new cp;Fn.setAnimationLoop(Sn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(E){dn=E,ne.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},ne.addEventListener("sessionstart",br),ne.addEventListener("sessionend",Tr),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(V),V=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,V,W),p=ut.get(E,I.length),p.init(V),I.push(p),We.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ie.setFromProjectionMatrix(We),Re=this.localClippingEnabled,le=ge.init(this.clippingPlanes,Re),y=De.get(E,U.length),y.init(),U.push(y),ne.enabled===!0&&ne.isPresenting===!0){const pe=T.xr.getDepthSensingMesh();pe!==null&&zi(pe,V,-1/0,T.sortObjects)}zi(E,V,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(xe,Se),lt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,lt&&Oe.addToRenderList(y,E),this.info.render.frame++,le===!0&&ge.beginShadows();const $=p.state.shadowsArray;Ie.render($,E,V),le===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=y.opaque,G=y.transmissive;if(p.setupLights(),V.isArrayCamera){const pe=V.cameras;if(G.length>0)for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ce=pe[Me];Ar(Z,G,E,Ce)}lt&&Oe.render(E);for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ce=pe[Me];Er(y,E,Ce,Ce.viewport)}}else G.length>0&&Ar(Z,G,E,V),lt&&Oe.render(E),Er(y,E,V);W!==null&&(D.updateMultisampleRenderTarget(W),D.updateRenderTargetMipmap(W)),E.isScene===!0&&E.onAfterRender(T,E,V),xt.resetDefaultState(),R=-1,w=null,I.pop(),I.length>0?(p=I[I.length-1],le===!0&&ge.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function zi(E,V,$,Z){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ie.intersectsSprite(E)){Z&&Qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(We);const Me=oe.update(E),Pe=E.material;Pe.visible&&y.push(E,Me,Pe,$,Qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ie.intersectsObject(E))){const Me=oe.update(E),Pe=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qe.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Qe.copy(Me.boundingSphere.center)),Qe.applyMatrix4(E.matrixWorld).applyMatrix4(We)),Array.isArray(Pe)){const Ce=Me.groups;for(let qe=0,Ye=Ce.length;qe<Ye;qe++){const He=Ce[qe],ft=Pe[He.materialIndex];ft&&ft.visible&&y.push(E,Me,ft,$,Qe.z,He)}}else Pe.visible&&y.push(E,Me,Pe,$,Qe.z,null)}}const pe=E.children;for(let Me=0,Pe=pe.length;Me<Pe;Me++)zi(pe[Me],V,$,Z)}function Er(E,V,$,Z){const G=E.opaque,pe=E.transmissive,Me=E.transparent;p.setupLightsView($),le===!0&&ge.setGlobalState(T.clippingPlanes,$),Z&&Be.viewport(z.copy(Z)),G.length>0&&Mn(G,V,$),pe.length>0&&Mn(pe,V,$),Me.length>0&&Mn(Me,V,$),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Ar(E,V,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Mr(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?js:xi,minFilter:xr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const pe=p.state.transmissionRenderTarget[Z.id],Me=Z.viewport||z;pe.setSize(Me.z,Me.w);const Pe=T.getRenderTarget();T.setRenderTarget(pe),T.getClearColor(re),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),lt&&Oe.render($);const Ce=T.toneMapping;T.toneMapping=Fi;const qe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),le===!0&&ge.setGlobalState(T.clippingPlanes,Z),Mn(E,$,Z),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let He=0,ft=V.length;He<ft;He++){const rt=V[He],Ot=rt.object,Pt=rt.geometry,dt=rt.material,ke=rt.group;if(dt.side===mi&&Ot.layers.test(Z.layers)){const zt=dt.side;dt.side=xn,dt.needsUpdate=!0,ki(Ot,$,Z,Pt,dt,ke),dt.side=zt,dt.needsUpdate=!0,Ye=!0}}Ye===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}T.setRenderTarget(Pe),T.setClearColor(re,fe),qe!==void 0&&(Z.viewport=qe),T.toneMapping=Ce}function Mn(E,V,$){const Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,pe=E.length;G<pe;G++){const Me=E[G],Pe=Me.object,Ce=Me.geometry,qe=Z===null?Me.material:Z,Ye=Me.group;Pe.layers.test($.layers)&&ki(Pe,V,$,Ce,qe,Ye)}}function ki(E,V,$,Z,G,pe){E.onBeforeRender(T,V,$,Z,G,pe),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(T,V,$,Z,E,pe),G.transparent===!0&&G.side===mi&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,T.renderBufferDirect($,V,Z,G,E,pe),G.side=Bi,G.needsUpdate=!0,T.renderBufferDirect($,V,Z,G,E,pe),G.side=mi):T.renderBufferDirect($,V,Z,G,E,pe),E.onAfterRender(T,V,$,Z,G,pe)}function Mi(E,V,$){V.isScene!==!0&&(V=vt);const Z=ze.get(E),G=p.state.lights,pe=p.state.shadowsArray,Me=G.state.version,Pe=Ue.getParameters(E,G.state,pe,V,$),Ce=Ue.getProgramCacheKey(Pe);let qe=Z.programs;Z.environment=E.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(E.isMeshStandardMaterial?Y:M).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",$e),qe=new Map,Z.programs=qe);let Ye=qe.get(Ce);if(Ye!==void 0){if(Z.currentProgram===Ye&&Z.lightsStateVersion===Me)return Ln(E,Pe),Ye}else Pe.uniforms=Ue.getUniforms(E),E.onBeforeCompile(Pe,T),Ye=Ue.acquireProgram(Pe,Ce),qe.set(Ce,Ye),Z.uniforms=Pe.uniforms;const He=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=ge.uniform),Ln(E,Pe),Z.needsLights=bi(E),Z.lightsStateVersion=Me,Z.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.lightProbe.value=G.state.probe,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.directionalShadowMap.value=G.state.directionalShadowMap,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotShadowMap.value=G.state.spotShadowMap,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMap.value=G.state.pointShadowMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Ye,Z.uniformsList=null,Ye}function wr(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=ho.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Ln(E,V){const $=ze.get(E);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ms(E,V,$,Z,G){V.isScene!==!0&&(V=vt),D.resetTextureUnits();const pe=V.fog,Me=Z.isMeshStandardMaterial?V.environment:null,Pe=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fs,Ce=(Z.isMeshStandardMaterial?Y:M).get(Z.envMap||Me),qe=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!$.morphAttributes.position,ft=!!$.morphAttributes.normal,rt=!!$.morphAttributes.color;let Ot=Fi;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ot=T.toneMapping);const Pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dt=Pt!==void 0?Pt.length:0,ke=ze.get(Z),zt=p.state.lights;if(le===!0&&(Re===!0||E!==w)){const Ht=E===w&&Z.id===R;ge.setState(Z,E,Ht)}let mt=!1;Z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==zt.state.version||ke.outputColorSpace!==Pe||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ce||Z.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ge.numPlanes||ke.numIntersection!==ge.numIntersection)||ke.vertexAlphas!==qe||ke.vertexTangents!==Ye||ke.morphTargets!==He||ke.morphNormals!==ft||ke.morphColors!==rt||ke.toneMapping!==Ot||ke.morphTargetsCount!==dt)&&(mt=!0):(mt=!0,ke.__version=Z.version);let $t=ke.currentProgram;mt===!0&&($t=Mi(Z,V,G));let Xn=!1,tn=!1,ei=!1;const Tt=$t.getUniforms(),an=ke.uniforms;if(Be.useProgram($t.program)&&(Xn=!0,tn=!0,ei=!0),Z.id!==R&&(R=Z.id,tn=!0),Xn||w!==E){Be.buffers.depth.getReversed()?(ve.copy(E.projectionMatrix),lM(ve),uM(ve),Tt.setValue(N,"projectionMatrix",ve)):Tt.setValue(N,"projectionMatrix",E.projectionMatrix),Tt.setValue(N,"viewMatrix",E.matrixWorldInverse);const Zt=Tt.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,Ke.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&Tt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Tt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,tn=!0,ei=!0)}if(G.isSkinnedMesh){Tt.setOptional(N,G,"bindMatrix"),Tt.setOptional(N,G,"bindMatrixInverse");const Ht=G.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Tt.setValue(N,"boneTexture",Ht.boneTexture,D))}G.isBatchedMesh&&(Tt.setOptional(N,G,"batchingTexture"),Tt.setValue(N,"batchingTexture",G._matricesTexture,D),Tt.setOptional(N,G,"batchingIdTexture"),Tt.setValue(N,"batchingIdTexture",G._indirectTexture,D),Tt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Tt.setValue(N,"batchingColorTexture",G._colorsTexture,D));const kt=$.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&Xe.update(G,$,$t),(tn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,Tt.setValue(N,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(an.envMap.value=Ce,an.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),tn&&(Tt.setValue(N,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&Qn(an,ei),pe&&Z.fog===!0&&Te.refreshFogUniforms(an,pe),Te.refreshMaterialUniforms(an,Z,te,me,p.state.transmissionRenderTarget[E.id]),ho.upload(N,wr(ke),an,D)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ho.upload(N,wr(ke),an,D),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Tt.setValue(N,"center",G.center),Tt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Tt.setValue(N,"normalMatrix",G.normalMatrix),Tt.setValue(N,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ht=Z.uniformsGroups;for(let Zt=0,ti=Ht.length;Zt<ti;Zt++){const Bn=Ht[Zt];k.update(Bn,$t),k.bind(Bn,$t)}}return $t}function Qn(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function bi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,V,$){ze.get(E.texture).__webglTexture=V,ze.get(E.depthTexture).__webglTexture=$;const Z=ze.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){const $=ze.get(E);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,$=0){W=E,F=V,B=$;let Z=!0,G=null,pe=!1,Me=!1;if(E){const Ce=ze.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Ce.__hasExternalTextures)D.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const He=E.depthTexture;if(Ce.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}const qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Me=!0);const Ye=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?G=Ye[V][$]:G=Ye[V],pe=!0):E.samples>0&&D.useMultisampledRTT(E)===!1?G=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[$]:G=Ye,z.copy(E.viewport),ae.copy(E.scissor),J=E.scissorTest}else z.copy(Fe).multiplyScalar(te).floor(),ae.copy(de).multiplyScalar(te).floor(),J=Ge;if(Be.bindFramebuffer(N.FRAMEBUFFER,G)&&Z&&Be.drawBuffers(E,G),Be.viewport(z),Be.scissor(ae),Be.setScissorTest(J),pe){const Ce=ze.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,$)}else if(Me){const Ce=ze.get(E.texture),qe=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,$||0,qe)}R=-1},this.readRenderTargetPixels=function(E,V,$,Z,G,pe,Me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){Be.bindFramebuffer(N.FRAMEBUFFER,Pe);try{const Ce=E.texture,qe=Ce.format,Ye=Ce.type;if(!at.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Z&&$>=0&&$<=E.height-G&&N.readPixels(V,$,Z,G,Ze.convert(qe),Ze.convert(Ye),pe)}finally{const Ce=W!==null?ze.get(W).__webglFramebuffer:null;Be.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,V,$,Z,G,pe,Me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){const Ce=E.texture,qe=Ce.format,Ye=Ce.type;if(!at.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-Z&&$>=0&&$<=E.height-G){Be.bindFramebuffer(N.FRAMEBUFFER,Pe);const He=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(V,$,Z,G,Ze.convert(qe),Ze.convert(Ye),0);const ft=W!==null?ze.get(W).__webglFramebuffer:null;Be.bindFramebuffer(N.FRAMEBUFFER,ft);const rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cM(N,rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.deleteBuffer(He),N.deleteSync(rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,$=0){E.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);const Z=Math.pow(2,-$),G=Math.floor(E.image.width*Z),pe=Math.floor(E.image.height*Z),Me=V!==null?V.x:0,Pe=V!==null?V.y:0;D.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Me,Pe,G,pe),Be.unbindTexture()};const _s=N.createFramebuffer(),gs=N.createFramebuffer();this.copyTextureToTexture=function(E,V,$=null,Z=null,G=0,pe=null){E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],V=arguments[2],pe=arguments[3]||0,$=null),pe===null&&(G!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=G,G=0):pe=0);let Me,Pe,Ce,qe,Ye,He,ft,rt,Ot;const Pt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if($!==null)Me=$.max.x-$.min.x,Pe=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,qe=$.min.x,Ye=$.min.y,He=$.isBox3?$.min.z:0;else{const kt=Math.pow(2,-G);Me=Math.floor(Pt.width*kt),Pe=Math.floor(Pt.height*kt),E.isDataArrayTexture?Ce=Pt.depth:E.isData3DTexture?Ce=Math.floor(Pt.depth*kt):Ce=1,qe=0,Ye=0,He=0}Z!==null?(ft=Z.x,rt=Z.y,Ot=Z.z):(ft=0,rt=0,Ot=0);const dt=Ze.convert(V.format),ke=Ze.convert(V.type);let zt;V.isData3DTexture?(D.setTexture3D(V,0),zt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),zt=N.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),zt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);const mt=N.getParameter(N.UNPACK_ROW_LENGTH),$t=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xn=N.getParameter(N.UNPACK_SKIP_PIXELS),tn=N.getParameter(N.UNPACK_SKIP_ROWS),ei=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He);const Tt=E.isDataArrayTexture||E.isData3DTexture,an=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const kt=ze.get(E),Ht=ze.get(V),Zt=ze.get(kt.__renderTarget),ti=ze.get(Ht.__renderTarget);Be.bindFramebuffer(N.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Bn=0;Bn<Ce;Bn++)Tt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,G,He+Bn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,pe,Ot+Bn)),N.blitFramebuffer(qe,Ye,Me,Pe,ft,rt,Me,Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);Be.bindFramebuffer(N.READ_FRAMEBUFFER,null),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||ze.has(E)){const kt=ze.get(E),Ht=ze.get(V);Be.bindFramebuffer(N.READ_FRAMEBUFFER,_s),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,gs);for(let Zt=0;Zt<Ce;Zt++)Tt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,G,He+Zt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,G),an?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,pe,Ot+Zt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ht.__webglTexture,pe),G!==0?N.blitFramebuffer(qe,Ye,Me,Pe,ft,rt,Me,Pe,N.COLOR_BUFFER_BIT,N.NEAREST):an?N.copyTexSubImage3D(zt,pe,ft,rt,Ot+Zt,qe,Ye,Me,Pe):N.copyTexSubImage2D(zt,pe,ft,rt,qe,Ye,Me,Pe);Be.bindFramebuffer(N.READ_FRAMEBUFFER,null),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else an?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(zt,pe,ft,rt,Ot,Me,Pe,Ce,dt,ke,Pt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(zt,pe,ft,rt,Ot,Me,Pe,Ce,dt,Pt.data):N.texSubImage3D(zt,pe,ft,rt,Ot,Me,Pe,Ce,dt,ke,Pt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,ft,rt,Me,Pe,dt,ke,Pt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,ft,rt,Pt.width,Pt.height,dt,Pt.data):N.texSubImage2D(N.TEXTURE_2D,pe,ft,rt,Me,Pe,dt,ke,Pt);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xn),N.pixelStorei(N.UNPACK_SKIP_ROWS,tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ei),pe===0&&V.generateMipmaps&&N.generateMipmap(zt),Be.unbindTexture()},this.copyTextureToTexture3D=function(E,V,$=null,Z=null,G=0){return E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],V=arguments[3],G=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,$,Z,G)},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),Be.unbindTexture()},this.resetState=function(){F=0,B=0,W=null,Be.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}var Kn=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Gs={exports:{}},Pl={},wh;function qt(){return wh||(wh=1,(function(r){var e=Object.defineProperty,t=Object.defineProperties,n=Object.getOwnPropertyDescriptors,s=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,l=Object.prototype.propertyIsEnumerable,u=(_,P,O)=>P in _?e(_,P,{enumerable:!0,configurable:!0,writable:!0,value:O}):_[P]=O,f=(_,P)=>{for(var O in P||(P={}))o.call(P,O)&&u(_,O,P[O]);if(s)for(var O of s(P))l.call(P,O)&&u(_,O,P[O]);return _},h=(_,P)=>t(_,n(P)),m=_=>e(_,"__esModule",{value:!0}),g=(_,P)=>{m(_);for(var O in P)e(_,O,{get:P[O],enumerable:!0})};g(r,{Atom:()=>ma,PointerProxy:()=>ac,Ticker:()=>ga,getPointerParts:()=>Wi,isPointer:()=>ni,isPrism:()=>Ir,iterateAndCountTicks:()=>ic,iterateOver:()=>sc,pointer:()=>xs,pointerToPrism:()=>Ur,prism:()=>Yi,val:()=>Es});var v=Array.isArray,x=v,b=typeof Kn=="object"&&Kn&&Kn.Object===Object&&Kn,C=b,y=typeof self=="object"&&self&&self.Object===Object&&self,p=C||y||Function("return this")(),U=p,I=U.Symbol,T=I,j=Object.prototype,F=j.hasOwnProperty,B=j.toString,W=T?T.toStringTag:void 0;function R(_){var P=F.call(_,W),O=_[W];try{_[W]=void 0;var Q=!0}catch{}var je=B.call(_);return Q&&(P?_[W]=O:delete _[W]),je}var w=R,z=Object.prototype,ae=z.toString;function J(_){return ae.call(_)}var re=J,fe="[object Null]",K="[object Undefined]",me=T?T.toStringTag:void 0;function te(_){return _==null?_===void 0?K:fe:me&&me in Object(_)?w(_):re(_)}var xe=te;function Se(_){return _!=null&&typeof _=="object"}var Fe=Se,de="[object Symbol]";function Ge(_){return typeof _=="symbol"||Fe(_)&&xe(_)==de}var ie=Ge,le=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Re=/^\w*$/;function ve(_,P){if(x(_))return!1;var O=typeof _;return O=="number"||O=="symbol"||O=="boolean"||_==null||ie(_)?!0:Re.test(_)||!le.test(_)||P!=null&&_ in Object(P)}var We=ve;function Ke(_){var P=typeof _;return _!=null&&(P=="object"||P=="function")}var Qe=Ke,vt="[object AsyncFunction]",lt="[object Function]",Ut="[object GeneratorFunction]",N="[object Proxy]";function sn(_){if(!Qe(_))return!1;var P=xe(_);return P==lt||P==Ut||P==vt||P==N}var st=sn,at=U["__core-js_shared__"],Be=at,St=(function(){var _=/[^.]+$/.exec(Be&&Be.keys&&Be.keys.IE_PROTO||"");return _?"Symbol(src)_1."+_:""})();function ze(_){return!!St&&St in _}var D=ze,M=Function.prototype,Y=M.toString;function se(_){if(_!=null){try{return Y.call(_)}catch{}try{return _+""}catch{}}return""}var ue=se,oe=/[\\^$.*+?()[\]{}|]/g,Ue=/^\[object .+?Constructor\]$/,Te=Function.prototype,De=Object.prototype,ut=Te.toString,ge=De.hasOwnProperty,Ie=RegExp("^"+ut.call(ge).replace(oe,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function Oe(_){if(!Qe(_)||D(_))return!1;var P=st(_)?Ie:Ue;return P.test(ue(_))}var Xe=Oe;function Le(_,P){return _==null?void 0:_[P]}var ot=Le;function Ze(_,P){var O=ot(_,P);return Xe(O)?O:void 0}var xt=Ze,k=xt(Object,"create"),ye=k;function ne(){this.__data__=ye?ye(null):{},this.size=0}var ce=ne;function we(_){var P=this.has(_)&&delete this.__data__[_];return this.size-=P?1:0,P}var Ae=we,$e="__lodash_hash_undefined__",Ct=Object.prototype,Vt=Ct.hasOwnProperty;function it(_){var P=this.__data__;if(ye){var O=P[_];return O===$e?void 0:O}return Vt.call(P,_)?P[_]:void 0}var dn=it,Sn=Object.prototype,br=Sn.hasOwnProperty;function Tr(_){var P=this.__data__;return ye?P[_]!==void 0:br.call(P,_)}var Fn=Tr,zi="__lodash_hash_undefined__";function Er(_,P){var O=this.__data__;return this.size+=this.has(_)?0:1,O[_]=ye&&P===void 0?zi:P,this}var Ar=Er;function Mn(_){var P=-1,O=_==null?0:_.length;for(this.clear();++P<O;){var Q=_[P];this.set(Q[0],Q[1])}}Mn.prototype.clear=ce,Mn.prototype.delete=Ae,Mn.prototype.get=dn,Mn.prototype.has=Fn,Mn.prototype.set=Ar;var ki=Mn;function Mi(){this.__data__=[],this.size=0}var wr=Mi;function Ln(_,P){return _===P||_!==_&&P!==P}var ms=Ln;function Qn(_,P){for(var O=_.length;O--;)if(ms(_[O][0],P))return O;return-1}var bi=Qn,_s=Array.prototype,gs=_s.splice;function E(_){var P=this.__data__,O=bi(P,_);if(O<0)return!1;var Q=P.length-1;return O==Q?P.pop():gs.call(P,O,1),--this.size,!0}var V=E;function $(_){var P=this.__data__,O=bi(P,_);return O<0?void 0:P[O][1]}var Z=$;function G(_){return bi(this.__data__,_)>-1}var pe=G;function Me(_,P){var O=this.__data__,Q=bi(O,_);return Q<0?(++this.size,O.push([_,P])):O[Q][1]=P,this}var Pe=Me;function Ce(_){var P=-1,O=_==null?0:_.length;for(this.clear();++P<O;){var Q=_[P];this.set(Q[0],Q[1])}}Ce.prototype.clear=wr,Ce.prototype.delete=V,Ce.prototype.get=Z,Ce.prototype.has=pe,Ce.prototype.set=Pe;var qe=Ce,Ye=xt(U,"Map"),He=Ye;function ft(){this.size=0,this.__data__={hash:new ki,map:new(He||qe),string:new ki}}var rt=ft;function Ot(_){var P=typeof _;return P=="string"||P=="number"||P=="symbol"||P=="boolean"?_!=="__proto__":_===null}var Pt=Ot;function dt(_,P){var O=_.__data__;return Pt(P)?O[typeof P=="string"?"string":"hash"]:O.map}var ke=dt;function zt(_){var P=ke(this,_).delete(_);return this.size-=P?1:0,P}var mt=zt;function $t(_){return ke(this,_).get(_)}var Xn=$t;function tn(_){return ke(this,_).has(_)}var ei=tn;function Tt(_,P){var O=ke(this,_),Q=O.size;return O.set(_,P),this.size+=O.size==Q?0:1,this}var an=Tt;function kt(_){var P=-1,O=_==null?0:_.length;for(this.clear();++P<O;){var Q=_[P];this.set(Q[0],Q[1])}}kt.prototype.clear=rt,kt.prototype.delete=mt,kt.prototype.get=Xn,kt.prototype.has=ei,kt.prototype.set=an;var Ht=kt,Zt="Expected a function";function ti(_,P){if(typeof _!="function"||P!=null&&typeof P!="function")throw new TypeError(Zt);var O=function(){var Q=arguments,je=P?P.apply(this,Q):Q[0],_t=O.cache;if(_t.has(je))return _t.get(je);var nn=_.apply(this,Q);return O.cache=_t.set(je,nn)||_t,nn};return O.cache=new(ti.Cache||Ht),O}ti.Cache=Ht;var Bn=ti,Ti=500;function Cr(_){var P=Bn(_,function(Q){return O.size===Ti&&O.clear(),Q}),O=P.cache;return P}var yo=Cr,Vi=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,So=/\\(\\)?/g,Mo=yo(function(_){var P=[];return _.charCodeAt(0)===46&&P.push(""),_.replace(Vi,function(O,Q,je,_t){P.push(je?_t.replace(So,"$1"):Q||O)}),P}),bo=Mo;function To(_,P){for(var O=-1,Q=_==null?0:_.length,je=Array(Q);++O<Q;)je[O]=P(_[O],O,_);return je}var Eo=To,Hi=T?T.prototype:void 0,Js=Hi?Hi.toString:void 0;function Qs(_){if(typeof _=="string")return _;if(x(_))return Eo(_,Qs)+"";if(ie(_))return Js?Js.call(_):"";var P=_+"";return P=="0"&&1/_==-1/0?"-0":P}var Ao=Qs;function wo(_){return _==null?"":Ao(_)}var Co=wo;function Po(_,P){return x(_)?_:We(_,P)?[_]:bo(Co(_))}var Ro=Po;function Do(_){if(typeof _=="string"||ie(_))return _;var P=_+"";return P=="0"&&1/_==-1/0?"-0":P}var Ei=Do;function Pr(_,P){P=Ro(P,_);for(var O=0,Q=P.length;_!=null&&O<Q;)_=_[Ei(P[O++])];return O&&O==Q?_:void 0}var Io=Pr;function vs(_,P,O){var Q=_==null?void 0:Io(_,P);return Q===void 0?O:Q}var Lo=vs;function Uo(_,P){return function(O){return _(P(O))}}var Oo=Uo,No=Oo(Object.getPrototypeOf,Object),Fo=No,Bo="[object Object]",zo=Function.prototype,ko=Object.prototype,ea=zo.toString,Vo=ko.hasOwnProperty,ta=ea.call(Object);function na(_){if(!Fe(_)||xe(_)!=Bo)return!1;var P=Fo(_);if(P===null)return!0;var O=Vo.call(P,"constructor")&&P.constructor;return typeof O=="function"&&O instanceof O&&ea.call(O)==ta}var ia=na;function ra(_){var P=_==null?0:_.length;return P?_[P-1]:void 0}var Ho=ra,Rr=new WeakMap,sa=new WeakMap,Gi=Symbol("pointerMeta"),Go={get(_,P){if(P===Gi)return Rr.get(_);let O=sa.get(_);O||(O=new Map,sa.set(_,O));const Q=O.get(P);if(Q!==void 0)return Q;const je=Rr.get(_),_t=Dr({root:je.root,path:[...je.path,P]});return O.set(P,_t),_t}},zn=_=>_[Gi],Wi=_=>{const{root:P,path:O}=zn(_);return{root:P,path:O}};function Dr(_){var P;const O={root:_.root,path:(P=_.path)!=null?P:[]},Q={};return Rr.set(Q,O),new Proxy(Q,Go)}var xs=Dr,ni=_=>_&&!!zn(_);function aa(_,P,O){return P.length===0?O(_):Ai(_,P,O)}var Ai=(_,P,O)=>{if(P.length===0)return O(_);if(Array.isArray(_)){let[Q,...je]=P;Q=parseInt(String(Q),10),isNaN(Q)&&(Q=0);const _t=_[Q],nn=Ai(_t,je,O);if(_t===nn)return _;const Un=[..._];return Un.splice(Q,1,nn),Un}else if(typeof _=="object"&&_!==null){const[Q,...je]=P,_t=_[Q],nn=Ai(_t,je,O);return _t===nn?_:h(f({},_),{[Q]:nn})}else{const[Q,...je]=P;return{[Q]:Ai(void 0,je,O)}}},jt=class{constructor(){this._head=void 0}peek(){return this._head&&this._head.data}pop(){const _=this._head;if(_)return this._head=_.next,_.data}push(_){const P={next:this._head,data:_};this._head=P}};function Ir(_){return!!(_&&_.isPrism&&_.isPrism===!0)}function ys(){const _=()=>{},P=new jt,O=_;return{type:"Dataverse_discoveryMechanism",startIgnoringDependencies:()=>{P.push(O)},stopIgnoringDependencies:()=>{P.peek()!==O||P.pop()},reportResolutionStart:wi=>{const Ki=P.peek();Ki&&Ki(wi),P.push(O)},reportResolutionEnd:wi=>{P.pop()},pushCollector:wi=>{P.push(wi)},popCollector:wi=>{if(P.peek()!==wi)throw new Error("Popped collector is not on top of the stack");P.pop()}}}function Wo(){const _="__dataverse_discoveryMechanism_sharedStack",P=typeof window<"u"?window:typeof Kn<"u"?Kn:{};if(P){const O=P[_];if(O&&typeof O=="object"&&O.type==="Dataverse_discoveryMechanism")return O;{const Q=ys();return P[_]=Q,Q}}else return ys()}var{startIgnoringDependencies:ii,stopIgnoringDependencies:ji,reportResolutionEnd:jo,reportResolutionStart:Xo,pushCollector:Ss,popCollector:qo}=Wo(),oa=()=>{},Yo=class{constructor(_,P){this._fn=_,this._prismInstance=P,this._didMarkDependentsAsStale=!1,this._isFresh=!1,this._cacheOfDendencyValues=new Map,this._dependents=new Set,this._dependencies=new Set,this._possiblyStaleDeps=new Set,this._scope=new ca(this),this._lastValue=void 0,this._forciblySetToStale=!1,this._reactToDependencyGoingStale=O=>{this._possiblyStaleDeps.add(O),this._markAsStale()};for(const O of this._dependencies)O._addDependent(this._reactToDependencyGoingStale);ii(),this.getValue(),ji()}get hasDependents(){return this._dependents.size>0}removeDependent(_){this._dependents.delete(_)}addDependent(_){this._dependents.add(_)}destroy(){for(const _ of this._dependencies)_._removeDependent(this._reactToDependencyGoingStale);la(this._scope)}getValue(){if(!this._isFresh){const _=this._recalculate();this._lastValue=_,this._isFresh=!0,this._didMarkDependentsAsStale=!1,this._forciblySetToStale=!1}return this._lastValue}_recalculate(){let _;if(!this._forciblySetToStale&&this._possiblyStaleDeps.size>0){let Q=!1;ii();for(const je of this._possiblyStaleDeps)if(this._cacheOfDendencyValues.get(je)!==je.getValue()){Q=!0;break}if(ji(),this._possiblyStaleDeps.clear(),!Q)return this._lastValue}const P=new Set;this._cacheOfDendencyValues.clear();const O=Q=>{P.add(Q),this._addDependency(Q)};Ss(O),Jt.push(this._scope);try{_=this._fn()}catch(Q){console.error(Q)}finally{Jt.pop()!==this._scope&&console.warn("The Prism hook stack has slipped. This is a bug.")}qo(O);for(const Q of this._dependencies)P.has(Q)||this._removeDependency(Q);this._dependencies=P,ii();for(const Q of P)this._cacheOfDendencyValues.set(Q,Q.getValue());return ji(),_}forceStale(){this._forciblySetToStale=!0,this._markAsStale()}_markAsStale(){if(!this._didMarkDependentsAsStale){this._didMarkDependentsAsStale=!0,this._isFresh=!1;for(const _ of this._dependents)_(this._prismInstance)}}_addDependency(_){this._dependencies.has(_)||(this._dependencies.add(_),_._addDependent(this._reactToDependencyGoingStale))}_removeDependency(_){this._dependencies.has(_)&&(this._dependencies.delete(_),_._removeDependent(this._reactToDependencyGoingStale))}},Ms={},Ko=class{constructor(_){this._fn=_,this.isPrism=!0,this._state={hot:!1,handle:void 0}}get isHot(){return this._state.hot}onChange(_,P,O=!1){const Q=()=>{_.onThisOrNextTick(_t)};let je=Ms;const _t=()=>{const Un=this.getValue();Un!==je&&(je=Un,P(Un))};return this._addDependent(Q),O&&(je=this.getValue(),P(je)),()=>{this._removeDependent(Q),_.offThisOrNextTick(_t),_.offNextTick(_t)}}onStale(_){const P=()=>{this._removeDependent(O)},O=()=>_();return this._addDependent(O),P}keepHot(){return this.onStale(()=>{})}_addDependent(_){this._state.hot||this._goHot(),this._state.handle.addDependent(_)}_goHot(){const _=new Yo(this._fn,this);this._state={hot:!0,handle:_}}_removeDependent(_){const P=this._state;if(!P.hot)return;const O=P.handle;O.removeDependent(_),O.hasDependents||(this._state={hot:!1,handle:void 0},O.destroy())}getValue(){Xo(this);const _=this._state;let P;return _.hot?P=_.handle.getValue():P=qi(this._fn),jo(this),P}},ca=class{constructor(_){this._hotHandle=_,this._refs=new Map,this.isPrismScope=!0,this.subs={},this.effects=new Map,this.memos=new Map}ref(_,P){let O=this._refs.get(_);if(O!==void 0)return O;{const Q={current:P};return this._refs.set(_,Q),Q}}effect(_,P,O){let Q=this.effects.get(_);Q===void 0&&(Q={cleanup:oa,deps:void 0},this.effects.set(_,Q)),ua(Q.deps,O)&&(Q.cleanup(),ii(),Q.cleanup=Lr(P,oa).value,ji(),Q.deps=O)}memo(_,P,O){let Q=this.memos.get(_);return Q===void 0&&(Q={cachedValue:null,deps:void 0},this.memos.set(_,Q)),ua(Q.deps,O)&&(ii(),Q.cachedValue=Lr(P,void 0).value,ji(),Q.deps=O),Q.cachedValue}state(_,P){const{value:O,setValue:Q}=this.memo("state/"+_,()=>{const je={current:P};return{value:je,setValue:nn=>{je.current=nn,this._hotHandle.forceStale()}}},[]);return[O.current,Q]}sub(_){return this.subs[_]||(this.subs[_]=new ca(this._hotHandle)),this.subs[_]}cleanupEffects(){for(const _ of this.effects.values())Lr(_.cleanup,void 0);this.effects.clear()}source(_,P){return this.effect("$$source/blah",()=>_(()=>{this._hotHandle.forceStale()}),[_]),P()}};function la(_){for(const P of Object.values(_.subs))la(P);_.cleanupEffects()}function Lr(_,P){try{return{value:_(),ok:!0}}catch(O){return setTimeout(function(){throw O}),{value:P,ok:!1}}}var Jt=new jt;function $o(_,P){const O=Jt.peek();if(!O)throw new Error("prism.ref() is called outside of a prism() call.");return O.ref(_,P)}function bs(_,P,O){const Q=Jt.peek();if(!Q)throw new Error("prism.effect() is called outside of a prism() call.");return Q.effect(_,P,O)}function ua(_,P){if(_===void 0||P===void 0)return!0;const O=_.length;if(O!==P.length)return!0;for(let Q=0;Q<O;Q++)if(_[Q]!==P[Q])return!0;return!1}function fa(_,P,O){const Q=Jt.peek();if(!Q)throw new Error("prism.memo() is called outside of a prism() call.");return Q.memo(_,P,O)}function hn(_,P){const O=Jt.peek();if(!O)throw new Error("prism.state() is called outside of a prism() call.");return O.state(_,P)}function Zo(){if(!Jt.peek())throw new Error("The parent function is called outside of a prism() call.")}function Jo(_,P){const O=Jt.peek();if(!O)throw new Error("prism.scope() is called outside of a prism() call.");const Q=O.sub(_);Jt.push(Q);const je=Lr(P,void 0).value;return Jt.pop(),je}function Qo(_,P,O){return fa(_,()=>Xt(P),O).getValue()}function da(){return!!Jt.peek()}function ec(_,P){const O=Jt.peek();if(!O)throw new Error("prism.source() is called outside of a prism() call.");return O.source(_,P)}var Xt=_=>new Ko(_),Xi=class{effect(_,P,O){console.warn("prism.effect() does not run in cold prisms")}memo(_,P,O){return P()}state(_,P){return[P,()=>{}]}ref(_,P){return{current:P}}sub(_){return new Xi}source(_,P){return P()}};function qi(_){const P=new Xi;Jt.push(P);let O;try{O=_()}catch(Q){console.error(Q)}finally{Jt.pop()!==P&&console.warn("The Prism hook stack has slipped. This is a bug.")}return O}Xt.ref=$o,Xt.effect=bs,Xt.memo=fa,Xt.ensurePrism=Zo,Xt.state=hn,Xt.scope=Jo,Xt.sub=Qo,Xt.inPrism=da,Xt.source=ec;var Yi=Xt,ha;(function(_){_[_.Dict=0]="Dict",_[_.Array=1]="Array",_[_.Other=2]="Other"})(ha||(ha={}));var bt=_=>Array.isArray(_)?1:ia(_)?0:2,Ts=(_,P,O=bt(_))=>O===0&&typeof P=="string"||O===1&&tc(P)?_[P]:void 0,tc=_=>{const P=typeof _=="number"?_:parseInt(_,10);return!isNaN(P)&&P>=0&&P<1/0&&(P|0)===P},pa=class{constructor(_,P){this._parent=_,this._path=P,this.children=new Map,this.identityChangeListeners=new Set}addIdentityChangeListener(_){this.identityChangeListeners.add(_)}removeIdentityChangeListener(_){this.identityChangeListeners.delete(_),this._checkForGC()}removeChild(_){this.children.delete(_),this._checkForGC()}getChild(_){return this.children.get(_)}getOrCreateChild(_){let P=this.children.get(_);return P||(P=P=new pa(this,this._path.concat([_])),this.children.set(_,P)),P}_checkForGC(){this.identityChangeListeners.size>0||this.children.size>0||this._parent&&this._parent.removeChild(Ho(this._path))}},ma=class{constructor(_){this.$$isPointerToPrismProvider=!0,this.pointer=xs({root:this,path:[]}),this.prism=this.pointerToPrism(this.pointer),this._onPointerValueChange=(P,O)=>{const{path:Q}=Wi(P),je=this._getOrCreateScopeForPath(Q);return je.identityChangeListeners.add(O),()=>{je.identityChangeListeners.delete(O)}},this._currentState=_,this._rootScope=new pa(void 0,[])}set(_){const P=this._currentState;this._currentState=_,this._checkUpdates(this._rootScope,P,_)}get(){return this._currentState}getByPointer(_){const P=ni(_)?_:_(this.pointer),O=Wi(P).path;return this._getIn(O)}_getIn(_){return _.length===0?this.get():Lo(this.get(),_)}reduce(_){this.set(_(this.get()))}reduceByPointer(_,P){const O=ni(_)?_:_(this.pointer),Q=Wi(O).path,je=aa(this.get(),Q,P);this.set(je)}setByPointer(_,P){this.reduceByPointer(_,()=>P)}_checkUpdates(_,P,O){if(P===O)return;for(const _t of _.identityChangeListeners)_t(O);if(_.children.size===0)return;const Q=bt(P),je=bt(O);if(!(Q===2&&Q===je))for(const[_t,nn]of _.children){const Un=Ts(P,_t,Q),va=Ts(O,_t,je);this._checkUpdates(nn,Un,va)}}_getOrCreateScopeForPath(_){let P=this._rootScope;for(const O of _)P=P.getOrCreateChild(O);return P}pointerToPrism(_){const{path:P}=Wi(_),O=je=>this._onPointerValueChange(_,je),Q=()=>this._getIn(P);return Yi(()=>Yi.source(O,Q))}},_a=new WeakMap;function nc(_){return typeof _=="object"&&_!==null&&_.$$isPointerToPrismProvider===!0}var Ur=_=>{const P=zn(_);let O=_a.get(P);if(!O){const Q=P.root;if(!nc(Q))throw new Error("Cannot run pointerToPrism() on a pointer whose root is not an PointerToPrismProvider");O=Q.pointerToPrism(_),_a.set(P,O)}return O},Es=_=>ni(_)?Ur(_).getValue():Ir(_)?_.getValue():_;function*ic(_){let P;if(ni(_))P=Ur(_);else if(Ir(_))P=_;else throw new Error("Only pointers and prisms are supported");let O=0;const Q=P.onStale(()=>{O++});try{for(;;){const je=O;O=0,yield{value:P.getValue(),ticks:je}}}finally{Q()}}var rc=180,ga=class{constructor(_){this._conf=_,this._ticking=!1,this._dormant=!0,this._numberOfDormantTicks=0,this.__ticks=0,this._scheduledForThisOrNextTick=new Set,this._scheduledForNextTick=new Set,this._timeAtCurrentTick=0}get dormant(){return this._dormant}onThisOrNextTick(_){this._scheduledForThisOrNextTick.add(_),this._dormant&&this._goActive()}onNextTick(_){this._scheduledForNextTick.add(_),this._dormant&&this._goActive()}offThisOrNextTick(_){this._scheduledForThisOrNextTick.delete(_)}offNextTick(_){this._scheduledForNextTick.delete(_)}get time(){return this._ticking?this._timeAtCurrentTick:performance.now()}_goActive(){var _,P;this._dormant&&(this._dormant=!1,(P=(_=this._conf)==null?void 0:_.onActive)==null||P.call(_))}_goDormant(){var _,P;this._dormant||(this._dormant=!0,this._numberOfDormantTicks=0,(P=(_=this._conf)==null?void 0:_.onDormant)==null||P.call(_))}tick(_=performance.now()){if(this.__ticks++,!this._dormant&&this._scheduledForNextTick.size===0&&this._scheduledForThisOrNextTick.size===0&&(this._numberOfDormantTicks++,this._numberOfDormantTicks>=rc)){this._goDormant();return}this._ticking=!0,this._timeAtCurrentTick=_;for(const P of this._scheduledForNextTick)this._scheduledForThisOrNextTick.add(P);this._scheduledForNextTick.clear(),this._tick(0),this._ticking=!1}_tick(_){const P=this.time;if(_>10&&console.warn("_tick() recursing for 10 times"),_>100)throw new Error("Maximum recursion limit for _tick()");const O=this._scheduledForThisOrNextTick;this._scheduledForThisOrNextTick=new Set;for(const Q of O)Q(P);if(this._scheduledForThisOrNextTick.size>0)return this._tick(_+1)}};function*sc(_){let P;if(ni(_))P=Ur(_);else if(Ir(_))P=_;else throw new Error("Only pointers and prisms are supported");const O=new ga,Q=P.onChange(O,je=>{});try{for(;;)O.tick(),yield P.getValue()}finally{Q()}}var ac=class{constructor(_){this.$$isPointerToPrismProvider=!0,this._currentPointerBox=new ma(_),this.pointer=xs({root:this,path:[]})}setPointer(_){this._currentPointerBox.set(_)}pointerToPrism(_){const{path:P}=zn(_);return Yi(()=>{const O=this._currentPointerBox.prism.getValue(),Q=P.reduce((je,_t)=>je[_t],O);return Es(Q)})}}})(Pl)),Pl}Gs.exports;var Ch;function Pw(){return Ch||(Ch=1,(function(r,e){var t=Object.create,n=Object.defineProperty,s=Object.defineProperties,o=Object.getOwnPropertyDescriptor,l=Object.getOwnPropertyDescriptors,u=Object.getOwnPropertyNames,f=Object.getOwnPropertySymbols,h=Object.getPrototypeOf,m=Object.prototype.hasOwnProperty,g=Object.prototype.propertyIsEnumerable,v=(i,a,c)=>a in i?n(i,a,{enumerable:!0,configurable:!0,writable:!0,value:c}):i[a]=c,x=(i,a)=>{for(var c in a||(a={}))m.call(a,c)&&v(i,c,a[c]);if(f)for(var c of f(a))g.call(a,c)&&v(i,c,a[c]);return i},b=(i,a)=>s(i,l(a)),C=(i,a)=>function(){return a||(0,i[u(i)[0]])((a={exports:{}}).exports,a),a.exports},y=(i,a)=>{for(var c in a)n(i,c,{get:a[c],enumerable:!0})},p=(i,a,c,d)=>{if(a&&typeof a=="object"||typeof a=="function")for(let S of u(a))!m.call(i,S)&&S!==c&&n(i,S,{get:()=>a[S],enumerable:!(d=o(a,S))||d.enumerable});return i},U=(i,a,c)=>(c=i!=null?t(h(i)):{},p(!i||!i.__esModule?n(c,"default",{value:i,enumerable:!0}):c,i)),I=i=>p(n({},"__esModule",{value:!0}),i),T=(i,a,c)=>(v(i,typeof a!="symbol"?a+"":a,c),c),j=C({"../node_modules/timing-function/lib/UnitBezier.js"(i,a){a.exports=(function(){function c(d,S,A,L){this.set(d,S,A,L)}return c.prototype.set=function(d,S,A,L){this._cx=3*d,this._bx=3*(A-d)-this._cx,this._ax=1-this._cx-this._bx,this._cy=3*S,this._by=3*(L-S)-this._cy,this._ay=1-this._cy-this._by},c.epsilon=1e-6,c.prototype._sampleCurveX=function(d){return((this._ax*d+this._bx)*d+this._cx)*d},c.prototype._sampleCurveY=function(d){return((this._ay*d+this._by)*d+this._cy)*d},c.prototype._sampleCurveDerivativeX=function(d){return(3*this._ax*d+2*this._bx)*d+this._cx},c.prototype._solveCurveX=function(d,S){var A,L,H,q,ee,he;for(H=void 0,q=void 0,ee=void 0,he=void 0,A=void 0,L=void 0,ee=d,L=0;L<8;){if(he=this._sampleCurveX(ee)-d,Math.abs(he)<S)return ee;if(A=this._sampleCurveDerivativeX(ee),Math.abs(A)<S)break;ee=ee-he/A,L++}if(H=0,q=1,ee=d,ee<H)return H;if(ee>q)return q;for(;H<q;){if(he=this._sampleCurveX(ee),Math.abs(he-d)<S)return ee;d>he?H=ee:q=ee,ee=(q-H)*.5+H}return ee},c.prototype.solve=function(d,S){return this._sampleCurveY(this._solveCurveX(d,S))},c.prototype.solveSimple=function(d){return this._sampleCurveY(this._solveCurveX(d,1e-6))},c})()}}),F=C({"../node_modules/levenshtein-edit-distance/index.js"(i,a){var c,d;c=[],d=[];function S(A,L,H){var q,ee,he,_e,be,Ve,Ne,et;if(A===L)return 0;if(q=A.length,ee=L.length,q===0)return ee;if(ee===0)return q;for(H&&(A=A.toLowerCase(),L=L.toLowerCase()),Ne=0;Ne<q;)d[Ne]=A.charCodeAt(Ne),c[Ne]=++Ne;for(et=0;et<ee;)for(he=L.charCodeAt(et),_e=be=et++,Ne=-1;++Ne<q;)Ve=he===d[Ne]?be:be+1,be=c[Ne],c[Ne]=_e=be>_e?Ve>_e?_e+1:Ve:Ve>be?be+1:Ve;return _e}a.exports=S}}),B=C({"../node_modules/propose/propose.js"(i,a){var c=F();function d(){var S,A,L,H,q,ee=0,he=arguments[0],_e=arguments[1],be=_e.length,Ve=arguments[2];Ve&&(H=Ve.threshold,q=Ve.ignoreCase),H===void 0&&(H=0);for(var Ne=0;Ne<be;++Ne)q?A=c(he,_e[Ne],!0):A=c(he,_e[Ne]),A>he.length?S=1-A/_e[Ne].length:S=1-A/he.length,S>ee&&(ee=S,L=_e[Ne]);return ee>=H?L:null}a.exports=d}}),W=C({"../node_modules/fast-deep-equal/index.js"(i,a){a.exports=function c(d,S){if(d===S)return!0;if(d&&S&&typeof d=="object"&&typeof S=="object"){if(d.constructor!==S.constructor)return!1;var A,L,H;if(Array.isArray(d)){if(A=d.length,A!=S.length)return!1;for(L=A;L--!==0;)if(!c(d[L],S[L]))return!1;return!0}if(d.constructor===RegExp)return d.source===S.source&&d.flags===S.flags;if(d.valueOf!==Object.prototype.valueOf)return d.valueOf()===S.valueOf();if(d.toString!==Object.prototype.toString)return d.toString()===S.toString();if(H=Object.keys(d),A=H.length,A!==Object.keys(S).length)return!1;for(L=A;L--!==0;)if(!Object.prototype.hasOwnProperty.call(S,H[L]))return!1;for(L=A;L--!==0;){var q=H[L];if(!c(d[q],S[q]))return!1}return!0}return d!==d&&S!==S}}}),R={};y(R,{createRafDriver:()=>Cc,getProject:()=>Md,notify:()=>Fr,onChange:()=>$c,types:()=>Pc,val:()=>bd}),r.exports=I(R);var w={};y(w,{createRafDriver:()=>Cc,getProject:()=>Md,notify:()=>Fr,onChange:()=>$c,types:()=>Pc,val:()=>bd});var z=qt(),ae=class{constructor(){T(this,"atom",new z.Atom({projects:{}}))}add(i,a){this.atom.setByPointer(c=>c.projects[i],a)}get(i){return this.atom.get().projects[i]}has(i){return!!this.get(i)}},J=new ae,re=J,fe=new WeakMap;function K(i){return fe.get(i)}function me(i,a){fe.set(i,a)}var te=[],xe=Array.isArray,Se=xe,Fe=typeof Kn=="object"&&Kn&&Kn.Object===Object&&Kn,de=Fe,Ge=typeof self=="object"&&self&&self.Object===Object&&self,ie=de||Ge||Function("return this")(),le=ie,Re=le.Symbol,ve=Re,We=Object.prototype,Ke=We.hasOwnProperty,Qe=We.toString,vt=ve?ve.toStringTag:void 0;function lt(i){var a=Ke.call(i,vt),c=i[vt];try{i[vt]=void 0;var d=!0}catch{}var S=Qe.call(i);return d&&(a?i[vt]=c:delete i[vt]),S}var Ut=lt,N=Object.prototype,sn=N.toString;function st(i){return sn.call(i)}var at=st,Be="[object Null]",St="[object Undefined]",ze=ve?ve.toStringTag:void 0;function D(i){return i==null?i===void 0?St:Be:ze&&ze in Object(i)?Ut(i):at(i)}var M=D;function Y(i){return i!=null&&typeof i=="object"}var se=Y,ue="[object Symbol]";function oe(i){return typeof i=="symbol"||se(i)&&M(i)==ue}var Ue=oe,Te=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,De=/^\w*$/;function ut(i,a){if(Se(i))return!1;var c=typeof i;return c=="number"||c=="symbol"||c=="boolean"||i==null||Ue(i)?!0:De.test(i)||!Te.test(i)||a!=null&&i in Object(a)}var ge=ut;function Ie(i){var a=typeof i;return i!=null&&(a=="object"||a=="function")}var Oe=Ie,Xe="[object AsyncFunction]",Le="[object Function]",ot="[object GeneratorFunction]",Ze="[object Proxy]";function xt(i){if(!Oe(i))return!1;var a=M(i);return a==Le||a==ot||a==Xe||a==Ze}var k=xt,ye=le["__core-js_shared__"],ne=ye,ce=(function(){var i=/[^.]+$/.exec(ne&&ne.keys&&ne.keys.IE_PROTO||"");return i?"Symbol(src)_1."+i:""})();function we(i){return!!ce&&ce in i}var Ae=we,$e=Function.prototype,Ct=$e.toString;function Vt(i){if(i!=null){try{return Ct.call(i)}catch{}try{return i+""}catch{}}return""}var it=Vt,dn=/[\\^$.*+?()[\]{}|]/g,Sn=/^\[object .+?Constructor\]$/,br=Function.prototype,Tr=Object.prototype,Fn=br.toString,zi=Tr.hasOwnProperty,Er=RegExp("^"+Fn.call(zi).replace(dn,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function Ar(i){if(!Oe(i)||Ae(i))return!1;var a=k(i)?Er:Sn;return a.test(it(i))}var Mn=Ar;function ki(i,a){return i==null?void 0:i[a]}var Mi=ki;function wr(i,a){var c=Mi(i,a);return Mn(c)?c:void 0}var Ln=wr,ms=Ln(Object,"create"),Qn=ms;function bi(){this.__data__=Qn?Qn(null):{},this.size=0}var _s=bi;function gs(i){var a=this.has(i)&&delete this.__data__[i];return this.size-=a?1:0,a}var E=gs,V="__lodash_hash_undefined__",$=Object.prototype,Z=$.hasOwnProperty;function G(i){var a=this.__data__;if(Qn){var c=a[i];return c===V?void 0:c}return Z.call(a,i)?a[i]:void 0}var pe=G,Me=Object.prototype,Pe=Me.hasOwnProperty;function Ce(i){var a=this.__data__;return Qn?a[i]!==void 0:Pe.call(a,i)}var qe=Ce,Ye="__lodash_hash_undefined__";function He(i,a){var c=this.__data__;return this.size+=this.has(i)?0:1,c[i]=Qn&&a===void 0?Ye:a,this}var ft=He;function rt(i){var a=-1,c=i==null?0:i.length;for(this.clear();++a<c;){var d=i[a];this.set(d[0],d[1])}}rt.prototype.clear=_s,rt.prototype.delete=E,rt.prototype.get=pe,rt.prototype.has=qe,rt.prototype.set=ft;var Ot=rt;function Pt(){this.__data__=[],this.size=0}var dt=Pt;function ke(i,a){return i===a||i!==i&&a!==a}var zt=ke;function mt(i,a){for(var c=i.length;c--;)if(zt(i[c][0],a))return c;return-1}var $t=mt,Xn=Array.prototype,tn=Xn.splice;function ei(i){var a=this.__data__,c=$t(a,i);if(c<0)return!1;var d=a.length-1;return c==d?a.pop():tn.call(a,c,1),--this.size,!0}var Tt=ei;function an(i){var a=this.__data__,c=$t(a,i);return c<0?void 0:a[c][1]}var kt=an;function Ht(i){return $t(this.__data__,i)>-1}var Zt=Ht;function ti(i,a){var c=this.__data__,d=$t(c,i);return d<0?(++this.size,c.push([i,a])):c[d][1]=a,this}var Bn=ti;function Ti(i){var a=-1,c=i==null?0:i.length;for(this.clear();++a<c;){var d=i[a];this.set(d[0],d[1])}}Ti.prototype.clear=dt,Ti.prototype.delete=Tt,Ti.prototype.get=kt,Ti.prototype.has=Zt,Ti.prototype.set=Bn;var Cr=Ti,yo=Ln(le,"Map"),Vi=yo;function So(){this.size=0,this.__data__={hash:new Ot,map:new(Vi||Cr),string:new Ot}}var Mo=So;function bo(i){var a=typeof i;return a=="string"||a=="number"||a=="symbol"||a=="boolean"?i!=="__proto__":i===null}var To=bo;function Eo(i,a){var c=i.__data__;return To(a)?c[typeof a=="string"?"string":"hash"]:c.map}var Hi=Eo;function Js(i){var a=Hi(this,i).delete(i);return this.size-=a?1:0,a}var Qs=Js;function Ao(i){return Hi(this,i).get(i)}var wo=Ao;function Co(i){return Hi(this,i).has(i)}var Po=Co;function Ro(i,a){var c=Hi(this,i),d=c.size;return c.set(i,a),this.size+=c.size==d?0:1,this}var Do=Ro;function Ei(i){var a=-1,c=i==null?0:i.length;for(this.clear();++a<c;){var d=i[a];this.set(d[0],d[1])}}Ei.prototype.clear=Mo,Ei.prototype.delete=Qs,Ei.prototype.get=wo,Ei.prototype.has=Po,Ei.prototype.set=Do;var Pr=Ei,Io="Expected a function";function vs(i,a){if(typeof i!="function"||a!=null&&typeof a!="function")throw new TypeError(Io);var c=function(){var d=arguments,S=a?a.apply(this,d):d[0],A=c.cache;if(A.has(S))return A.get(S);var L=i.apply(this,d);return c.cache=A.set(S,L)||A,L};return c.cache=new(vs.Cache||Pr),c}vs.Cache=Pr;var Lo=vs,Uo=500;function Oo(i){var a=Lo(i,function(d){return c.size===Uo&&c.clear(),d}),c=a.cache;return a}var No=Oo,Fo=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Bo=/\\(\\)?/g,zo=No(function(i){var a=[];return i.charCodeAt(0)===46&&a.push(""),i.replace(Fo,function(c,d,S,A){a.push(S?A.replace(Bo,"$1"):d||c)}),a}),ko=zo;function ea(i,a){for(var c=-1,d=i==null?0:i.length,S=Array(d);++c<d;)S[c]=a(i[c],c,i);return S}var Vo=ea,ta=ve?ve.prototype:void 0,na=ta?ta.toString:void 0;function ia(i){if(typeof i=="string")return i;if(Se(i))return Vo(i,ia)+"";if(Ue(i))return na?na.call(i):"";var a=i+"";return a=="0"&&1/i==-1/0?"-0":a}var ra=ia;function Ho(i){return i==null?"":ra(i)}var Rr=Ho;function sa(i,a){return Se(i)?i:ge(i,a)?[i]:ko(Rr(i))}var Gi=sa;function Go(i){if(typeof i=="string"||Ue(i))return i;var a=i+"";return a=="0"&&1/i==-1/0?"-0":a}var zn=Go;function Wi(i,a){a=Gi(a,i);for(var c=0,d=a.length;i!=null&&c<d;)i=i[zn(a[c++])];return c&&c==d?i:void 0}var Dr=Wi;function xs(i,a,c){var d=i==null?void 0:Dr(i,a);return d===void 0?c:d}var ni=xs;function aa(i,a){return a.length===0?i:ni(i,a)}var Ai=class{constructor(){T(this,"_values",{})}get(i,a){if(this.has(i))return this._values[i];{const c=a();return this._values[i]=c,c}}has(i){return this._values.hasOwnProperty(i)}},jt=qt(),Ir=(function(){try{var i=Ln(Object,"defineProperty");return i({},"",{}),i}catch{}})(),ys=Ir;function Wo(i,a,c){a=="__proto__"&&ys?ys(i,a,{configurable:!0,enumerable:!0,value:c,writable:!0}):i[a]=c}var ii=Wo,ji=Object.prototype,jo=ji.hasOwnProperty;function Xo(i,a,c){var d=i[a];(!(jo.call(i,a)&&zt(d,c))||c===void 0&&!(a in i))&&ii(i,a,c)}var Ss=Xo,qo=9007199254740991,oa=/^(?:0|[1-9]\d*)$/;function Yo(i,a){var c=typeof i;return a=a??qo,!!a&&(c=="number"||c!="symbol"&&oa.test(i))&&i>-1&&i%1==0&&i<a}var Ms=Yo;function Ko(i,a,c,d){if(!Oe(i))return i;a=Gi(a,i);for(var S=-1,A=a.length,L=A-1,H=i;H!=null&&++S<A;){var q=zn(a[S]),ee=c;if(q==="__proto__"||q==="constructor"||q==="prototype")return i;if(S!=L){var he=H[q];ee=d?d(he,q,H):void 0,ee===void 0&&(ee=Oe(he)?he:Ms(a[S+1])?[]:{})}Ss(H,q,ee),H=H[q]}return i}var ca=Ko;function la(i,a,c){return i==null?i:ca(i,a,c)}var Lr=la,Jt=new WeakMap;function $o(i){return bs(i)}function bs(i){if(Jt.has(i))return Jt.get(i);const a=i.type==="compound"?fa(i):i.type==="enum"?ua(i):i.default;return Jt.set(i,a),a}function ua(i){const a={$case:i.defaultCase};for(const[c,d]of Object.entries(i.cases))a[c]=bs(d);return a}function fa(i){const a={};for(const[c,d]of Object.entries(i.props))a[c]=bs(d);return a}var hn=qt(),Zo=U(j());function Jo(i,a,c){return(0,hn.prism)(()=>{const d=(0,hn.val)(a);return hn.prism.memo("driver",()=>d?d.type==="BasicKeyframedTrack"?Qo(i,d,c):(i.logger.error("Track type not yet supported."),(0,hn.prism)(()=>{})):(0,hn.prism)(()=>{}),[d]).getValue()})}function Qo(i,a,c){return(0,hn.prism)(()=>{let d=hn.prism.ref("state",{started:!1}),S=d.current;const A=c.getValue();return(!S.started||A<S.validFrom||S.validTo<=A)&&(d.current=S=ec(i,c,a)),S.der.getValue()})}var da=(0,hn.prism)(()=>{});function ec(i,a,c){const d=a.getValue();if(c.keyframes.length===0)return{started:!0,validFrom:-1/0,validTo:1/0,der:da};let S=0;for(;;){const A=c.keyframes[S];if(!A)return Xt.error;const L=S===c.keyframes.length-1;if(d<A.position)return S===0?Xt.beforeFirstKeyframe(A):Xt.error;if(A.position===d)return L?Xt.lastKeyframe(A):Xt.between(A,c.keyframes[S+1],a);if(S===c.keyframes.length-1)return Xt.lastKeyframe(A);{const H=S+1;if(c.keyframes[H].position<=d){S=H;continue}else return Xt.between(A,c.keyframes[S+1],a)}}}var Xt={beforeFirstKeyframe(i){return{started:!0,validFrom:-1/0,validTo:i.position,der:(0,hn.prism)(()=>({left:i.value,progression:0}))}},lastKeyframe(i){return{started:!0,validFrom:i.position,validTo:1/0,der:(0,hn.prism)(()=>({left:i.value,progression:0}))}},between(i,a,c){if(!i.connectedRight)return{started:!0,validFrom:i.position,validTo:a.position,der:(0,hn.prism)(()=>({left:i.value,progression:0}))};const d=A=>(A-i.position)/(a.position-i.position);if(!i.type||i.type==="bezier"){const A=new Zo.default(i.handles[2],i.handles[3],a.handles[0],a.handles[1]),L=(0,hn.prism)(()=>{const H=d(c.getValue()),q=A.solveSimple(H);return{left:i.value,right:a.value,progression:q}});return{started:!0,validFrom:i.position,validTo:a.position,der:L}}const S=(0,hn.prism)(()=>{const A=d(c.getValue()),L=Math.floor(A);return{left:i.value,right:a.value,progression:L}});return{started:!0,validFrom:i.position,validTo:a.position,der:S}},error:{started:!0,validFrom:-1/0,validTo:1/0,der:da}};function Xi(i,a,c){const S=c.get(i);if(S&&S.override===a)return S.merged;const A=x({},i);for(const L of Object.keys(a)){const H=a[L],q=i[L];A[L]=typeof H=="object"&&typeof q=="object"?Xi(q,H,c):H===void 0?q:H}return c.set(i,{override:a,merged:A}),A}function qi(i,a){let c=i;for(const d of a)c=c[d];return c}var Yi=qt(),ha=(i,a)=>{const c=Yi.prism.memo(i,()=>new Yi.Atom(a),[]);return c.set(a),c},bt=qt(),Ts=qt(),tc=/\s/;function pa(i){for(var a=i.length;a--&&tc.test(i.charAt(a)););return a}var ma=pa,_a=/^\s+/;function nc(i){return i&&i.slice(0,ma(i)+1).replace(_a,"")}var Ur=nc,Es=NaN,ic=/^[-+]0x[0-9a-f]+$/i,rc=/^0b[01]+$/i,ga=/^0o[0-7]+$/i,sc=parseInt;function ac(i){if(typeof i=="number")return i;if(Ue(i))return Es;if(Oe(i)){var a=typeof i.valueOf=="function"?i.valueOf():i;i=Oe(a)?a+"":a}if(typeof i!="string")return i===0?i:+i;i=Ur(i);var c=rc.test(i);return c||ga.test(i)?sc(i.slice(2),c?2:8):ic.test(i)?Es:+i}var _=ac,P=1/0,O=17976931348623157e292;function Q(i){if(!i)return i===0?i:0;if(i=_(i),i===P||i===-P){var a=i<0?-1:1;return a*O}return i===i?i:0}var je=Q;function _t(i){var a=je(i),c=a%1;return a===a?c?a-c:a:0}var nn=_t;function Un(i){return i}var va=Un,wi=Ln(le,"WeakMap"),Ki=wi,Iu=Object.create,pp=(function(){function i(){}return function(a){if(!Oe(a))return{};if(Iu)return Iu(a);i.prototype=a;var c=new i;return i.prototype=void 0,c}})(),mp=pp;function _p(i,a){var c=-1,d=i.length;for(a||(a=Array(d));++c<d;)a[c]=i[c];return a}var gp=_p;function vp(i,a){for(var c=-1,d=i==null?0:i.length;++c<d&&a(i[c],c,i)!==!1;);return i}var xp=vp;function yp(i,a,c,d){var S=!c;c||(c={});for(var A=-1,L=a.length;++A<L;){var H=a[A],q=d?d(c[H],i[H],H,c,i):void 0;q===void 0&&(q=i[H]),S?ii(c,H,q):Ss(c,H,q)}return c}var xa=yp,Sp=9007199254740991;function Mp(i){return typeof i=="number"&&i>-1&&i%1==0&&i<=Sp}var oc=Mp;function bp(i){return i!=null&&oc(i.length)&&!k(i)}var Lu=bp,Tp=Object.prototype;function Ep(i){var a=i&&i.constructor,c=typeof a=="function"&&a.prototype||Tp;return i===c}var cc=Ep;function Ap(i,a){for(var c=-1,d=Array(i);++c<i;)d[c]=a(c);return d}var wp=Ap,Cp="[object Arguments]";function Pp(i){return se(i)&&M(i)==Cp}var Uu=Pp,Ou=Object.prototype,Rp=Ou.hasOwnProperty,Dp=Ou.propertyIsEnumerable,Ip=Uu((function(){return arguments})())?Uu:function(i){return se(i)&&Rp.call(i,"callee")&&!Dp.call(i,"callee")},Nu=Ip;function Lp(){return!1}var Up=Lp,Fu=e&&!e.nodeType&&e,Bu=Fu&&!0&&r&&!r.nodeType&&r,Op=Bu&&Bu.exports===Fu,zu=Op?le.Buffer:void 0,Np=zu?zu.isBuffer:void 0,Fp=Np||Up,ya=Fp,Bp="[object Arguments]",zp="[object Array]",kp="[object Boolean]",Vp="[object Date]",Hp="[object Error]",Gp="[object Function]",Wp="[object Map]",jp="[object Number]",Xp="[object Object]",qp="[object RegExp]",Yp="[object Set]",Kp="[object String]",$p="[object WeakMap]",Zp="[object ArrayBuffer]",Jp="[object DataView]",Qp="[object Float32Array]",em="[object Float64Array]",tm="[object Int8Array]",nm="[object Int16Array]",im="[object Int32Array]",rm="[object Uint8Array]",sm="[object Uint8ClampedArray]",am="[object Uint16Array]",om="[object Uint32Array]",Nt={};Nt[Qp]=Nt[em]=Nt[tm]=Nt[nm]=Nt[im]=Nt[rm]=Nt[sm]=Nt[am]=Nt[om]=!0,Nt[Bp]=Nt[zp]=Nt[Zp]=Nt[kp]=Nt[Jp]=Nt[Vp]=Nt[Hp]=Nt[Gp]=Nt[Wp]=Nt[jp]=Nt[Xp]=Nt[qp]=Nt[Yp]=Nt[Kp]=Nt[$p]=!1;function cm(i){return se(i)&&oc(i.length)&&!!Nt[M(i)]}var lm=cm;function um(i){return function(a){return i(a)}}var lc=um,ku=e&&!e.nodeType&&e,As=ku&&!0&&r&&!r.nodeType&&r,fm=As&&As.exports===ku,uc=fm&&de.process,dm=(function(){try{var i=As&&As.require&&As.require("util").types;return i||uc&&uc.binding&&uc.binding("util")}catch{}})(),Or=dm,Vu=Or&&Or.isTypedArray,hm=Vu?lc(Vu):lm,Hu=hm,pm=Object.prototype,mm=pm.hasOwnProperty;function _m(i,a){var c=Se(i),d=!c&&Nu(i),S=!c&&!d&&ya(i),A=!c&&!d&&!S&&Hu(i),L=c||d||S||A,H=L?wp(i.length,String):[],q=H.length;for(var ee in i)(a||mm.call(i,ee))&&!(L&&(ee=="length"||S&&(ee=="offset"||ee=="parent")||A&&(ee=="buffer"||ee=="byteLength"||ee=="byteOffset")||Ms(ee,q)))&&H.push(ee);return H}var Gu=_m;function gm(i,a){return function(c){return i(a(c))}}var Wu=gm,vm=Wu(Object.keys,Object),xm=vm,ym=Object.prototype,Sm=ym.hasOwnProperty;function Mm(i){if(!cc(i))return xm(i);var a=[];for(var c in Object(i))Sm.call(i,c)&&c!="constructor"&&a.push(c);return a}var bm=Mm;function Tm(i){return Lu(i)?Gu(i):bm(i)}var ws=Tm;function Em(i){var a=[];if(i!=null)for(var c in Object(i))a.push(c);return a}var Am=Em,wm=Object.prototype,Cm=wm.hasOwnProperty;function Pm(i){if(!Oe(i))return Am(i);var a=cc(i),c=[];for(var d in i)d=="constructor"&&(a||!Cm.call(i,d))||c.push(d);return c}var Rm=Pm;function Dm(i){return Lu(i)?Gu(i,!0):Rm(i)}var fc=Dm;function Im(i,a){for(var c=-1,d=a.length,S=i.length;++c<d;)i[S+c]=a[c];return i}var ju=Im,Lm=Wu(Object.getPrototypeOf,Object),dc=Lm,Um="[object Object]",Om=Function.prototype,Nm=Object.prototype,Xu=Om.toString,Fm=Nm.hasOwnProperty,Bm=Xu.call(Object);function zm(i){if(!se(i)||M(i)!=Um)return!1;var a=dc(i);if(a===null)return!0;var c=Fm.call(a,"constructor")&&a.constructor;return typeof c=="function"&&c instanceof c&&Xu.call(c)==Bm}var km=zm;function Vm(i,a,c){var d=-1,S=i.length;a<0&&(a=-a>S?0:S+a),c=c>S?S:c,c<0&&(c+=S),S=a>c?0:c-a>>>0,a>>>=0;for(var A=Array(S);++d<S;)A[d]=i[d+a];return A}var qu=Vm;function Hm(i,a,c){var d=i.length;return c=c===void 0?d:c,!a&&c>=d?i:qu(i,a,c)}var Gm=Hm,Wm="\\ud800-\\udfff",jm="\\u0300-\\u036f",Xm="\\ufe20-\\ufe2f",qm="\\u20d0-\\u20ff",Ym=jm+Xm+qm,Km="\\ufe0e\\ufe0f",$m="\\u200d",Zm=RegExp("["+$m+Wm+Ym+Km+"]");function Jm(i){return Zm.test(i)}var hc=Jm;function Qm(i){return i.split("")}var e_=Qm,Yu="\\ud800-\\udfff",t_="\\u0300-\\u036f",n_="\\ufe20-\\ufe2f",i_="\\u20d0-\\u20ff",r_=t_+n_+i_,s_="\\ufe0e\\ufe0f",a_="["+Yu+"]",pc="["+r_+"]",mc="\\ud83c[\\udffb-\\udfff]",o_="(?:"+pc+"|"+mc+")",Ku="[^"+Yu+"]",$u="(?:\\ud83c[\\udde6-\\uddff]){2}",Zu="[\\ud800-\\udbff][\\udc00-\\udfff]",c_="\\u200d",Ju=o_+"?",Qu="["+s_+"]?",l_="(?:"+c_+"(?:"+[Ku,$u,Zu].join("|")+")"+Qu+Ju+")*",u_=Qu+Ju+l_,f_="(?:"+[Ku+pc+"?",pc,$u,Zu,a_].join("|")+")",d_=RegExp(mc+"(?="+mc+")|"+f_+u_,"g");function h_(i){return i.match(d_)||[]}var p_=h_;function m_(i){return hc(i)?p_(i):e_(i)}var __=m_;function g_(i,a,c){return i===i&&(c!==void 0&&(i=i<=c?i:c),a!==void 0&&(i=i>=a?i:a)),i}var v_=g_;function x_(i,a,c){return c===void 0&&(c=a,a=void 0),c!==void 0&&(c=_(c),c=c===c?c:0),a!==void 0&&(a=_(a),a=a===a?a:0),v_(_(i),a,c)}var ef=x_;function y_(){this.__data__=new Cr,this.size=0}var S_=y_;function M_(i){var a=this.__data__,c=a.delete(i);return this.size=a.size,c}var b_=M_;function T_(i){return this.__data__.get(i)}var E_=T_;function A_(i){return this.__data__.has(i)}var w_=A_,C_=200;function P_(i,a){var c=this.__data__;if(c instanceof Cr){var d=c.__data__;if(!Vi||d.length<C_-1)return d.push([i,a]),this.size=++c.size,this;c=this.__data__=new Pr(d)}return c.set(i,a),this.size=c.size,this}var R_=P_;function Nr(i){var a=this.__data__=new Cr(i);this.size=a.size}Nr.prototype.clear=S_,Nr.prototype.delete=b_,Nr.prototype.get=E_,Nr.prototype.has=w_,Nr.prototype.set=R_;var Cs=Nr;function D_(i,a){return i&&xa(a,ws(a),i)}var I_=D_;function L_(i,a){return i&&xa(a,fc(a),i)}var U_=L_,tf=e&&!e.nodeType&&e,nf=tf&&!0&&r&&!r.nodeType&&r,O_=nf&&nf.exports===tf,rf=O_?le.Buffer:void 0,sf=rf?rf.allocUnsafe:void 0;function N_(i,a){if(a)return i.slice();var c=i.length,d=sf?sf(c):new i.constructor(c);return i.copy(d),d}var F_=N_;function B_(i,a){for(var c=-1,d=i==null?0:i.length,S=0,A=[];++c<d;){var L=i[c];a(L,c,i)&&(A[S++]=L)}return A}var z_=B_;function k_(){return[]}var af=k_,V_=Object.prototype,H_=V_.propertyIsEnumerable,of=Object.getOwnPropertySymbols,G_=of?function(i){return i==null?[]:(i=Object(i),z_(of(i),function(a){return H_.call(i,a)}))}:af,_c=G_;function W_(i,a){return xa(i,_c(i),a)}var j_=W_,X_=Object.getOwnPropertySymbols,q_=X_?function(i){for(var a=[];i;)ju(a,_c(i)),i=dc(i);return a}:af,cf=q_;function Y_(i,a){return xa(i,cf(i),a)}var K_=Y_;function $_(i,a,c){var d=a(i);return Se(i)?d:ju(d,c(i))}var lf=$_;function Z_(i){return lf(i,ws,_c)}var gc=Z_;function J_(i){return lf(i,fc,cf)}var Q_=J_,eg=Ln(le,"DataView"),vc=eg,tg=Ln(le,"Promise"),xc=tg,ng=Ln(le,"Set"),yc=ng,uf="[object Map]",ig="[object Object]",ff="[object Promise]",df="[object Set]",hf="[object WeakMap]",pf="[object DataView]",rg=it(vc),sg=it(Vi),ag=it(xc),og=it(yc),cg=it(Ki),$i=M;(vc&&$i(new vc(new ArrayBuffer(1)))!=pf||Vi&&$i(new Vi)!=uf||xc&&$i(xc.resolve())!=ff||yc&&$i(new yc)!=df||Ki&&$i(new Ki)!=hf)&&($i=function(i){var a=M(i),c=a==ig?i.constructor:void 0,d=c?it(c):"";if(d)switch(d){case rg:return pf;case sg:return uf;case ag:return ff;case og:return df;case cg:return hf}return a});var Ps=$i,lg=Object.prototype,ug=lg.hasOwnProperty;function fg(i){var a=i.length,c=new i.constructor(a);return a&&typeof i[0]=="string"&&ug.call(i,"index")&&(c.index=i.index,c.input=i.input),c}var dg=fg,hg=le.Uint8Array,Sa=hg;function pg(i){var a=new i.constructor(i.byteLength);return new Sa(a).set(new Sa(i)),a}var Sc=pg;function mg(i,a){var c=a?Sc(i.buffer):i.buffer;return new i.constructor(c,i.byteOffset,i.byteLength)}var _g=mg,gg=/\w*$/;function vg(i){var a=new i.constructor(i.source,gg.exec(i));return a.lastIndex=i.lastIndex,a}var xg=vg,mf=ve?ve.prototype:void 0,_f=mf?mf.valueOf:void 0;function yg(i){return _f?Object(_f.call(i)):{}}var Sg=yg;function Mg(i,a){var c=a?Sc(i.buffer):i.buffer;return new i.constructor(c,i.byteOffset,i.length)}var bg=Mg,Tg="[object Boolean]",Eg="[object Date]",Ag="[object Map]",wg="[object Number]",Cg="[object RegExp]",Pg="[object Set]",Rg="[object String]",Dg="[object Symbol]",Ig="[object ArrayBuffer]",Lg="[object DataView]",Ug="[object Float32Array]",Og="[object Float64Array]",Ng="[object Int8Array]",Fg="[object Int16Array]",Bg="[object Int32Array]",zg="[object Uint8Array]",kg="[object Uint8ClampedArray]",Vg="[object Uint16Array]",Hg="[object Uint32Array]";function Gg(i,a,c){var d=i.constructor;switch(a){case Ig:return Sc(i);case Tg:case Eg:return new d(+i);case Lg:return _g(i,c);case Ug:case Og:case Ng:case Fg:case Bg:case zg:case kg:case Vg:case Hg:return bg(i,c);case Ag:return new d;case wg:case Rg:return new d(i);case Cg:return xg(i);case Pg:return new d;case Dg:return Sg(i)}}var Wg=Gg;function jg(i){return typeof i.constructor=="function"&&!cc(i)?mp(dc(i)):{}}var Xg=jg,qg="[object Map]";function Yg(i){return se(i)&&Ps(i)==qg}var Kg=Yg,gf=Or&&Or.isMap,$g=gf?lc(gf):Kg,Zg=$g,Jg="[object Set]";function Qg(i){return se(i)&&Ps(i)==Jg}var ev=Qg,vf=Or&&Or.isSet,tv=vf?lc(vf):ev,nv=tv,iv=1,rv=2,sv=4,xf="[object Arguments]",av="[object Array]",ov="[object Boolean]",cv="[object Date]",lv="[object Error]",yf="[object Function]",uv="[object GeneratorFunction]",fv="[object Map]",dv="[object Number]",Sf="[object Object]",hv="[object RegExp]",pv="[object Set]",mv="[object String]",_v="[object Symbol]",gv="[object WeakMap]",vv="[object ArrayBuffer]",xv="[object DataView]",yv="[object Float32Array]",Sv="[object Float64Array]",Mv="[object Int8Array]",bv="[object Int16Array]",Tv="[object Int32Array]",Ev="[object Uint8Array]",Av="[object Uint8ClampedArray]",wv="[object Uint16Array]",Cv="[object Uint32Array]",Rt={};Rt[xf]=Rt[av]=Rt[vv]=Rt[xv]=Rt[ov]=Rt[cv]=Rt[yv]=Rt[Sv]=Rt[Mv]=Rt[bv]=Rt[Tv]=Rt[fv]=Rt[dv]=Rt[Sf]=Rt[hv]=Rt[pv]=Rt[mv]=Rt[_v]=Rt[Ev]=Rt[Av]=Rt[wv]=Rt[Cv]=!0,Rt[lv]=Rt[yf]=Rt[gv]=!1;function Ma(i,a,c,d,S,A){var L,H=a&iv,q=a&rv,ee=a&sv;if(c&&(L=S?c(i,d,S,A):c(i)),L!==void 0)return L;if(!Oe(i))return i;var he=Se(i);if(he){if(L=dg(i),!H)return gp(i,L)}else{var _e=Ps(i),be=_e==yf||_e==uv;if(ya(i))return F_(i,H);if(_e==Sf||_e==xf||be&&!S){if(L=q||be?{}:Xg(i),!H)return q?K_(i,U_(L,i)):j_(i,I_(L,i))}else{if(!Rt[_e])return S?i:{};L=Wg(i,_e,H)}}A||(A=new Cs);var Ve=A.get(i);if(Ve)return Ve;A.set(i,L),nv(i)?i.forEach(function(ct){L.add(Ma(ct,a,c,ct,i,A))}):Zg(i)&&i.forEach(function(ct,Je){L.set(Je,Ma(ct,a,c,Je,i,A))});var Ne=ee?q?Q_:gc:q?fc:ws,et=he?void 0:Ne(i);return xp(et||i,function(ct,Je){et&&(Je=ct,ct=i[Je]),Ss(L,Je,Ma(ct,a,c,Je,i,A))}),L}var Pv=Ma,Rv=1,Dv=4;function Iv(i){return Pv(i,Rv|Dv)}var Lv=Iv,Uv="__lodash_hash_undefined__";function Ov(i){return this.__data__.set(i,Uv),this}var Nv=Ov;function Fv(i){return this.__data__.has(i)}var Bv=Fv;function ba(i){var a=-1,c=i==null?0:i.length;for(this.__data__=new Pr;++a<c;)this.add(i[a])}ba.prototype.add=ba.prototype.push=Nv,ba.prototype.has=Bv;var zv=ba;function kv(i,a){for(var c=-1,d=i==null?0:i.length;++c<d;)if(a(i[c],c,i))return!0;return!1}var Vv=kv;function Hv(i,a){return i.has(a)}var Gv=Hv,Wv=1,jv=2;function Xv(i,a,c,d,S,A){var L=c&Wv,H=i.length,q=a.length;if(H!=q&&!(L&&q>H))return!1;var ee=A.get(i),he=A.get(a);if(ee&&he)return ee==a&&he==i;var _e=-1,be=!0,Ve=c&jv?new zv:void 0;for(A.set(i,a),A.set(a,i);++_e<H;){var Ne=i[_e],et=a[_e];if(d)var ct=L?d(et,Ne,_e,a,i,A):d(Ne,et,_e,i,a,A);if(ct!==void 0){if(ct)continue;be=!1;break}if(Ve){if(!Vv(a,function(Je,yt){if(!Gv(Ve,yt)&&(Ne===Je||S(Ne,Je,c,d,A)))return Ve.push(yt)})){be=!1;break}}else if(!(Ne===et||S(Ne,et,c,d,A))){be=!1;break}}return A.delete(i),A.delete(a),be}var Mf=Xv;function qv(i){var a=-1,c=Array(i.size);return i.forEach(function(d,S){c[++a]=[S,d]}),c}var Yv=qv;function Kv(i){var a=-1,c=Array(i.size);return i.forEach(function(d){c[++a]=d}),c}var $v=Kv,Zv=1,Jv=2,Qv="[object Boolean]",e0="[object Date]",t0="[object Error]",n0="[object Map]",i0="[object Number]",r0="[object RegExp]",s0="[object Set]",a0="[object String]",o0="[object Symbol]",c0="[object ArrayBuffer]",l0="[object DataView]",bf=ve?ve.prototype:void 0,Mc=bf?bf.valueOf:void 0;function u0(i,a,c,d,S,A,L){switch(c){case l0:if(i.byteLength!=a.byteLength||i.byteOffset!=a.byteOffset)return!1;i=i.buffer,a=a.buffer;case c0:return!(i.byteLength!=a.byteLength||!A(new Sa(i),new Sa(a)));case Qv:case e0:case i0:return zt(+i,+a);case t0:return i.name==a.name&&i.message==a.message;case r0:case a0:return i==a+"";case n0:var H=Yv;case s0:var q=d&Zv;if(H||(H=$v),i.size!=a.size&&!q)return!1;var ee=L.get(i);if(ee)return ee==a;d|=Jv,L.set(i,a);var he=Mf(H(i),H(a),d,S,A,L);return L.delete(i),he;case o0:if(Mc)return Mc.call(i)==Mc.call(a)}return!1}var f0=u0,d0=1,h0=Object.prototype,p0=h0.hasOwnProperty;function m0(i,a,c,d,S,A){var L=c&d0,H=gc(i),q=H.length,ee=gc(a),he=ee.length;if(q!=he&&!L)return!1;for(var _e=q;_e--;){var be=H[_e];if(!(L?be in a:p0.call(a,be)))return!1}var Ve=A.get(i),Ne=A.get(a);if(Ve&&Ne)return Ve==a&&Ne==i;var et=!0;A.set(i,a),A.set(a,i);for(var ct=L;++_e<q;){be=H[_e];var Je=i[be],yt=a[be];if(d)var on=L?d(yt,Je,be,a,i,A):d(Je,yt,be,i,a,A);if(!(on===void 0?Je===yt||S(Je,yt,c,d,A):on)){et=!1;break}ct||(ct=be=="constructor")}if(et&&!ct){var _n=i.constructor,cn=a.constructor;_n!=cn&&"constructor"in i&&"constructor"in a&&!(typeof _n=="function"&&_n instanceof _n&&typeof cn=="function"&&cn instanceof cn)&&(et=!1)}return A.delete(i),A.delete(a),et}var _0=m0,g0=1,Tf="[object Arguments]",Ef="[object Array]",Ta="[object Object]",v0=Object.prototype,Af=v0.hasOwnProperty;function x0(i,a,c,d,S,A){var L=Se(i),H=Se(a),q=L?Ef:Ps(i),ee=H?Ef:Ps(a);q=q==Tf?Ta:q,ee=ee==Tf?Ta:ee;var he=q==Ta,_e=ee==Ta,be=q==ee;if(be&&ya(i)){if(!ya(a))return!1;L=!0,he=!1}if(be&&!he)return A||(A=new Cs),L||Hu(i)?Mf(i,a,c,d,S,A):f0(i,a,q,c,d,S,A);if(!(c&g0)){var Ve=he&&Af.call(i,"__wrapped__"),Ne=_e&&Af.call(a,"__wrapped__");if(Ve||Ne){var et=Ve?i.value():i,ct=Ne?a.value():a;return A||(A=new Cs),S(et,ct,c,d,A)}}return be?(A||(A=new Cs),_0(i,a,c,d,S,A)):!1}var y0=x0;function wf(i,a,c,d,S){return i===a?!0:i==null||a==null||!se(i)&&!se(a)?i!==i&&a!==a:y0(i,a,c,d,wf,S)}var Cf=wf,S0=1,M0=2;function b0(i,a,c,d){var S=c.length,A=S,L=!d;if(i==null)return!A;for(i=Object(i);S--;){var H=c[S];if(L&&H[2]?H[1]!==i[H[0]]:!(H[0]in i))return!1}for(;++S<A;){H=c[S];var q=H[0],ee=i[q],he=H[1];if(L&&H[2]){if(ee===void 0&&!(q in i))return!1}else{var _e=new Cs;if(d)var be=d(ee,he,q,i,a,_e);if(!(be===void 0?Cf(he,ee,S0|M0,d,_e):be))return!1}}return!0}var T0=b0;function E0(i){return i===i&&!Oe(i)}var Pf=E0;function A0(i){for(var a=ws(i),c=a.length;c--;){var d=a[c],S=i[d];a[c]=[d,S,Pf(S)]}return a}var w0=A0;function C0(i,a){return function(c){return c==null?!1:c[i]===a&&(a!==void 0||i in Object(c))}}var Rf=C0;function P0(i){var a=w0(i);return a.length==1&&a[0][2]?Rf(a[0][0],a[0][1]):function(c){return c===i||T0(c,i,a)}}var R0=P0;function D0(i,a){return i!=null&&a in Object(i)}var I0=D0;function L0(i,a,c){a=Gi(a,i);for(var d=-1,S=a.length,A=!1;++d<S;){var L=zn(a[d]);if(!(A=i!=null&&c(i,L)))break;i=i[L]}return A||++d!=S?A:(S=i==null?0:i.length,!!S&&oc(S)&&Ms(L,S)&&(Se(i)||Nu(i)))}var U0=L0;function O0(i,a){return i!=null&&U0(i,a,I0)}var N0=O0,F0=1,B0=2;function z0(i,a){return ge(i)&&Pf(a)?Rf(zn(i),a):function(c){var d=ni(c,i);return d===void 0&&d===a?N0(c,i):Cf(a,d,F0|B0)}}var k0=z0;function V0(i){return function(a){return a==null?void 0:a[i]}}var Df=V0;function H0(i){return function(a){return Dr(a,i)}}var G0=H0;function W0(i){return ge(i)?Df(zn(i)):G0(i)}var j0=W0;function X0(i){return typeof i=="function"?i:i==null?va:typeof i=="object"?Se(i)?k0(i[0],i[1]):R0(i):j0(i)}var q0=X0;function Y0(i){return function(a,c,d){for(var S=-1,A=Object(a),L=d(a),H=L.length;H--;){var q=L[i?H:++S];if(c(A[q],q,A)===!1)break}return a}}var K0=Y0,$0=K0(),Z0=$0;function J0(i,a){return i&&Z0(i,a,ws)}var Q0=J0,ex=function(){return le.Date.now()},bc=ex,tx="Expected a function",nx=Math.max,ix=Math.min;function rx(i,a,c){var d,S,A,L,H,q,ee=0,he=!1,_e=!1,be=!0;if(typeof i!="function")throw new TypeError(tx);a=_(a)||0,Oe(c)&&(he=!!c.leading,_e="maxWait"in c,A=_e?nx(_(c.maxWait)||0,a):A,be="trailing"in c?!!c.trailing:be);function Ve(wt){var ln=d,An=S;return d=S=void 0,ee=wt,L=i.apply(An,ln),L}function Ne(wt){return ee=wt,H=setTimeout(Je,a),he?Ve(wt):L}function et(wt){var ln=wt-q,An=wt-ee,qn=a-ln;return _e?ix(qn,A-An):qn}function ct(wt){var ln=wt-q,An=wt-ee;return q===void 0||ln>=a||ln<0||_e&&An>=A}function Je(){var wt=bc();if(ct(wt))return yt(wt);H=setTimeout(Je,et(wt))}function yt(wt){return H=void 0,be&&d?Ve(wt):(d=S=void 0,L)}function on(){H!==void 0&&clearTimeout(H),ee=0,d=q=S=H=void 0}function _n(){return H===void 0?L:yt(bc())}function cn(){var wt=bc(),ln=ct(wt);if(d=arguments,S=this,q=wt,ln){if(H===void 0)return Ne(q);if(_e)return clearTimeout(H),H=setTimeout(Je,a),Ve(q)}return H===void 0&&(H=setTimeout(Je,a)),L}return cn.cancel=on,cn.flush=_n,cn}var sx=rx;function ax(i){var a=i==null?0:i.length;return a?i[a-1]:void 0}var ox=ax;function cx(i,a){return a.length<2?i:Dr(i,qu(a,0,-1))}var lx=cx;function ux(i){return typeof i=="number"&&i==nn(i)}var fx=ux;function dx(i,a){var c={};return a=q0(a),Q0(i,function(d,S,A){ii(c,S,a(d,S,A))}),c}var hx=dx;function px(i,a){return a=Gi(a,i),i=lx(i,a),i==null||delete i[zn(ox(a))]}var mx=px,_x=9007199254740991,gx=Math.floor;function vx(i,a){var c="";if(!i||a<1||a>_x)return c;do a%2&&(c+=i),a=gx(a/2),a&&(i+=i);while(a);return c}var If=vx,xx=Df("length"),yx=xx,Lf="\\ud800-\\udfff",Sx="\\u0300-\\u036f",Mx="\\ufe20-\\ufe2f",bx="\\u20d0-\\u20ff",Tx=Sx+Mx+bx,Ex="\\ufe0e\\ufe0f",Ax="["+Lf+"]",Tc="["+Tx+"]",Ec="\\ud83c[\\udffb-\\udfff]",wx="(?:"+Tc+"|"+Ec+")",Uf="[^"+Lf+"]",Of="(?:\\ud83c[\\udde6-\\uddff]){2}",Nf="[\\ud800-\\udbff][\\udc00-\\udfff]",Cx="\\u200d",Ff=wx+"?",Bf="["+Ex+"]?",Px="(?:"+Cx+"(?:"+[Uf,Of,Nf].join("|")+")"+Bf+Ff+")*",Rx=Bf+Ff+Px,Dx="(?:"+[Uf+Tc+"?",Tc,Of,Nf,Ax].join("|")+")",zf=RegExp(Ec+"(?="+Ec+")|"+Dx+Rx,"g");function Ix(i){for(var a=zf.lastIndex=0;zf.test(i);)++a;return a}var Lx=Ix;function Ux(i){return hc(i)?Lx(i):yx(i)}var kf=Ux,Ox=Math.ceil;function Nx(i,a){a=a===void 0?" ":ra(a);var c=a.length;if(c<2)return c?If(a,i):a;var d=If(a,Ox(i/kf(a)));return hc(a)?Gm(__(d),0,i).join(""):d.slice(0,i)}var Fx=Nx;function Bx(i,a,c){i=Rr(i),a=nn(a);var d=a?kf(i):0;return a&&d<a?Fx(a-d,c)+i:i}var Rs=Bx;function zx(i,a){return i==null?!0:mx(i,a)}var Vf=zx,kx=5*1e3,Vx=class{constructor(i){T(this,"_cache",new Ai),T(this,"_keepHotUntapDebounce"),me(this,i)}get type(){return"Theatre_SheetObject_PublicAPI"}get props(){return K(this).propsP}get sheet(){return K(this).sheet.publicApi}get project(){return K(this).sheet.project.publicApi}get address(){return x({},K(this).address)}_valuesPrism(){return this._cache.get("_valuesPrism",()=>{const i=K(this);return(0,Ts.prism)(()=>(0,Ts.val)(i.getValues().getValue()))})}onValuesChange(i,a){return $c(this._valuesPrism(),i,a)}get value(){const i=this._valuesPrism();{if(!i.isHot){this._keepHotUntapDebounce!=null&&this._keepHotUntapDebounce.flush();const a=i.keepHot();this._keepHotUntapDebounce=sx(()=>{a(),this._keepHotUntapDebounce=void 0},kx)}this._keepHotUntapDebounce&&this._keepHotUntapDebounce()}return i.getValue()}set initialValue(i){K(this).setInitialValue(i)}};function Hx(i){const a=new WeakMap;return c=>(a.has(c)||a.set(c,i(c)),a.get(c))}function Ea(i){return i.type==="compound"||i.type==="enum"}function Ac(i,a){if(!i)return;const[c,...d]=a;if(c===void 0)return i;if(!Ea(i))return;const S=i.type==="enum"?i.cases[c]:i.props[c];return Ac(S,d)}function Gx(i){return!Ea(i)}var Wx=class{constructor(i,a,c){this.sheet=i,this.template=a,this.nativeObject=c,T(this,"$$isPointerToPrismProvider",!0),T(this,"address"),T(this,"publicApi"),T(this,"_initialValue",new bt.Atom({})),T(this,"_cache",new Ai),T(this,"_logger"),T(this,"_internalUtilCtx"),this._logger=i._logger.named("SheetObject",a.address.objectKey),this._logger._trace("creating object"),this._internalUtilCtx={logger:this._logger.utilFor.internal()},this.address=b(x({},a.address),{sheetInstanceId:i.address.sheetInstanceId}),this.publicApi=new Vx(this)}get type(){return"Theatre_SheetObject"}getValues(){return this._cache.get("getValues()",()=>(0,bt.prism)(()=>{const i=(0,bt.val)(this.template.getDefaultValues()),a=(0,bt.val)(this._initialValue.pointer),c=bt.prism.memo("withInitialCache",()=>new WeakMap,[]),d=Xi(i,a,c),S=(0,bt.val)(this.template.getStaticValues()),A=bt.prism.memo("withStatics",()=>new WeakMap,[]);let H=Xi(d,S,A),q;{const he=bt.prism.memo("seq",()=>this.getSequencedValues(),[]),_e=bt.prism.memo("withSeqsCache",()=>new WeakMap,[]);q=(0,bt.val)((0,bt.val)(he)),H=Xi(H,q,_e)}return ha("finalAtom",H).pointer}))}getValueByPointer(i){const a=(0,bt.val)(this.getValues()),{path:c}=(0,bt.getPointerParts)(i);return(0,bt.val)(qi(a,c))}pointerToPrism(i){const{path:a}=(0,bt.getPointerParts)(i);return(0,bt.prism)(()=>{const c=(0,bt.val)(this.getValues());return(0,bt.val)(qi(c,a))})}getSequencedValues(){return(0,bt.prism)(()=>{const i=bt.prism.memo("tracksToProcess",()=>this.template.getArrayOfValidSequenceTracks(),[]),a=(0,bt.val)(i),c=new bt.Atom({}),d=(0,bt.val)(this.template.configPointer);return bt.prism.effect("processTracks",()=>{const S=[];for(const{trackId:A,pathToProp:L}of a){const H=this._trackIdToPrism(A),q=Ac(d,L),ee=q.deserializeAndSanitize,he=q.interpolate,_e=()=>{const Ve=H.getValue();if(!Ve)return c.setByPointer(yt=>qi(yt,L),void 0);const Ne=ee(Ve.left),et=Ne===void 0?q.default:Ne;if(Ve.right===void 0)return c.setByPointer(yt=>qi(yt,L),et);const ct=ee(Ve.right),Je=ct===void 0?q.default:ct;return c.setByPointer(yt=>qi(yt,L),he(et,Je,Ve.progression))},be=H.onStale(_e);_e(),S.push(be)}return()=>{for(const A of S)A()}},[d,...a]),c.pointer})}_trackIdToPrism(i){const a=this.template.project.pointers.historic.sheetsById[this.address.sheetId].sequence.tracksByObject[this.address.objectKey].trackData[i],c=this.sheet.getSequence().positionPrism;return Jo(this._internalUtilCtx,a,c)}get propsP(){return this._cache.get("propsP",()=>(0,bt.pointer)({root:this,path:[]}))}validateValue(i,a){}setInitialValue(i){this.validateValue(this.propsP,i),this._initialValue.set(i)}};function Dt(i){return function(c,d){return i(c,d())}}var bn={_hmm:Tn(524),_todo:Tn(522),_error:Tn(521),errorDev:Tn(529),errorPublic:Tn(545),_kapow:Tn(268),_warn:Tn(265),warnDev:Tn(273),warnPublic:Tn(289),_debug:Tn(137),debugDev:Tn(145),_trace:Tn(73),traceDev:Tn(81)};function Tn(i){return Object.freeze({audience:Zi(i,8)?"internal":Zi(i,16)?"dev":"public",category:Zi(i,4)?"troubleshooting":Zi(i,2)?"todo":"general",level:Zi(i,512)?512:Zi(i,256)?256:Zi(i,128)?128:64})}function Zi(i,a){return(i&a)===a}function It(i,a){return((a&32)===32?!0:(a&16)===16?i.dev:(a&8)===8?i.internal:!1)&&i.min<=a}var ri={loggingConsoleStyle:!0,loggerConsoleStyle:!0,includes:Object.freeze({internal:!1,dev:!1,min:256}),filtered:function(){},include:function(){return{}},create:null,creatExt:null,named(i,a,c){return this.create({names:[...i.names,{name:a,key:c}]})},style:{bold:void 0,italic:void 0,cssMemo:new Map([["",""]]),collapseOnRE:/[a-z- ]+/g,color:void 0,collapsed(i){if(i.length<5)return i;const a=i.replace(this.collapseOnRE,"");return this.cssMemo.has(a)||this.cssMemo.set(a,this.css(i)),a},css(i){var a,c,d,S;const A=this.cssMemo.get(i);if(A)return A;let L="color:".concat((c=(a=this.color)==null?void 0:a.call(this,i))!=null?c:"hsl(".concat((i.charCodeAt(0)+i.charCodeAt(i.length-1))%360,", 100%, 60%)"));return(d=this.bold)!=null&&d.test(i)&&(L+=";font-weight:600"),(S=this.italic)!=null&&S.test(i)&&(L+=";font-style:italic"),this.cssMemo.set(i,L),L}}};function Hf(i=console,a={}){const c=b(x({},ri),{includes:x({},ri.includes)}),d={styled:qx.bind(c,i),noStyle:Kx.bind(c,i)},S=Xx.bind(c);function A(){return c.loggingConsoleStyle&&c.loggerConsoleStyle?d.styled:d.noStyle}return c.create=A(),{configureLogger(L){var H;L==="console"?(c.loggerConsoleStyle=ri.loggerConsoleStyle,c.create=A()):L.type==="console"?(c.loggerConsoleStyle=(H=L.style)!=null?H:ri.loggerConsoleStyle,c.create=A()):L.type==="keyed"?(c.creatExt=q=>L.keyed(q.names),c.create=S):L.type==="named"&&(c.creatExt=jx.bind(null,L.named),c.create=S)},configureLogging(L){var H,q,ee,he,_e;c.includes.dev=(H=L.dev)!=null?H:ri.includes.dev,c.includes.internal=(q=L.internal)!=null?q:ri.includes.internal,c.includes.min=(ee=L.min)!=null?ee:ri.includes.min,c.include=(he=L.include)!=null?he:ri.include,c.loggingConsoleStyle=(_e=L.consoleStyle)!=null?_e:ri.loggingConsoleStyle,c.create=A()},getLogger(){return c.create({names:[]})}}}function jx(i,a){const c=[];for(let{name:d,key:S}of a.names)c.push(S==null?d:"".concat(d," (").concat(S,")"));return i(c)}function Xx(i){const a=x(x({},this.includes),this.include(i)),c=this.filtered,d=this.named.bind(this,i),S=this.creatExt(i),A=It(a,524),L=It(a,522),H=It(a,521),q=It(a,529),ee=It(a,545),he=It(a,265),_e=It(a,268),be=It(a,273),Ve=It(a,289),Ne=It(a,137),et=It(a,145),ct=It(a,73),Je=It(a,81),yt=A?S.error.bind(S,bn._hmm):c.bind(i,524),on=L?S.error.bind(S,bn._todo):c.bind(i,522),_n=H?S.error.bind(S,bn._error):c.bind(i,521),cn=q?S.error.bind(S,bn.errorDev):c.bind(i,529),wt=ee?S.error.bind(S,bn.errorPublic):c.bind(i,545),ln=_e?S.warn.bind(S,bn._kapow):c.bind(i,268),An=he?S.warn.bind(S,bn._warn):c.bind(i,265),qn=be?S.warn.bind(S,bn.warnDev):c.bind(i,273),ir=Ve?S.warn.bind(S,bn.warnPublic):c.bind(i,273),rr=Ne?S.debug.bind(S,bn._debug):c.bind(i,137),sr=et?S.debug.bind(S,bn.debugDev):c.bind(i,145),ar=ct?S.trace.bind(S,bn._trace):c.bind(i,73),or=Je?S.trace.bind(S,bn.traceDev):c.bind(i,81),Gt={_hmm:yt,_todo:on,_error:_n,errorDev:cn,errorPublic:wt,_kapow:ln,_warn:An,warnDev:qn,warnPublic:ir,_debug:rr,debugDev:sr,_trace:ar,traceDev:or,lazy:{_hmm:A?Dt(yt):yt,_todo:L?Dt(on):on,_error:H?Dt(_n):_n,errorDev:q?Dt(cn):cn,errorPublic:ee?Dt(wt):wt,_kapow:_e?Dt(ln):ln,_warn:he?Dt(An):An,warnDev:be?Dt(qn):qn,warnPublic:Ve?Dt(ir):ir,_debug:Ne?Dt(rr):rr,debugDev:et?Dt(sr):sr,_trace:ct?Dt(ar):ar,traceDev:Je?Dt(or):or},named:d,utilFor:{internal(){return{debug:Gt._debug,error:Gt._error,warn:Gt._warn,trace:Gt._trace,named(wn,Lt){return Gt.named(wn,Lt).utilFor.internal()}}},dev(){return{debug:Gt.debugDev,error:Gt.errorDev,warn:Gt.warnDev,trace:Gt.traceDev,named(wn,Lt){return Gt.named(wn,Lt).utilFor.dev()}}},public(){return{error:Gt.errorPublic,warn:Gt.warnPublic,debug(wn,Lt){Gt._warn('(public "debug" filtered out) '.concat(wn),Lt)},trace(wn,Lt){Gt._warn('(public "trace" filtered out) '.concat(wn),Lt)},named(wn,Lt){return Gt.named(wn,Lt).utilFor.public()}}}}};return Gt}function qx(i,a){const c=x(x({},this.includes),this.include(a)),d=[];let S="";for(let q=0;q<a.names.length;q++){const{name:ee,key:he}=a.names[q];if(S+=" %c".concat(ee),d.push(this.style.css(ee)),he!=null){const _e="%c#".concat(he);S+=_e,d.push(this.style.css(_e))}}const A=this.filtered,L=this.named.bind(this,a),H=[S,...d];return Gf(A,a,c,i,H,Yx(H),L)}function Yx(i){const a=i.slice(0);for(let c=1;c<a.length;c++)a[c]+=";background-color:#e0005a;padding:2px;color:white";return a}function Kx(i,a){const c=x(x({},this.includes),this.include(a));let d="";for(let H=0;H<a.names.length;H++){const{name:q,key:ee}=a.names[H];d+=" ".concat(q),ee!=null&&(d+="#".concat(ee))}const S=this.filtered,A=this.named.bind(this,a),L=[d];return Gf(S,a,c,i,L,L,A)}function Gf(i,a,c,d,S,A,L){const H=It(c,524),q=It(c,522),ee=It(c,521),he=It(c,529),_e=It(c,545),be=It(c,265),Ve=It(c,268),Ne=It(c,273),et=It(c,289),ct=It(c,137),Je=It(c,145),yt=It(c,73),on=It(c,81),_n=H?d.error.bind(d,...S):i.bind(a,524),cn=q?d.error.bind(d,...S):i.bind(a,522),wt=ee?d.error.bind(d,...S):i.bind(a,521),ln=he?d.error.bind(d,...S):i.bind(a,529),An=_e?d.error.bind(d,...S):i.bind(a,545),qn=Ve?d.warn.bind(d,...A):i.bind(a,268),ir=be?d.warn.bind(d,...S):i.bind(a,265),rr=Ne?d.warn.bind(d,...S):i.bind(a,273),sr=et?d.warn.bind(d,...S):i.bind(a,273),ar=ct?d.info.bind(d,...S):i.bind(a,137),or=Je?d.info.bind(d,...S):i.bind(a,145),Gt=yt?d.debug.bind(d,...S):i.bind(a,73),wn=on?d.debug.bind(d,...S):i.bind(a,81),Lt={_hmm:_n,_todo:cn,_error:wt,errorDev:ln,errorPublic:An,_kapow:qn,_warn:ir,warnDev:rr,warnPublic:sr,_debug:ar,debugDev:or,_trace:Gt,traceDev:wn,lazy:{_hmm:H?Dt(_n):_n,_todo:q?Dt(cn):cn,_error:ee?Dt(wt):wt,errorDev:he?Dt(ln):ln,errorPublic:_e?Dt(An):An,_kapow:Ve?Dt(qn):qn,_warn:be?Dt(ir):ir,warnDev:Ne?Dt(rr):rr,warnPublic:et?Dt(sr):sr,_debug:ct?Dt(ar):ar,debugDev:Je?Dt(or):or,_trace:yt?Dt(Gt):Gt,traceDev:on?Dt(wn):wn},named:L,utilFor:{internal(){return{debug:Lt._debug,error:Lt._error,warn:Lt._warn,trace:Lt._trace,named(oi,ci){return Lt.named(oi,ci).utilFor.internal()}}},dev(){return{debug:Lt.debugDev,error:Lt.errorDev,warn:Lt.warnDev,trace:Lt.traceDev,named(oi,ci){return Lt.named(oi,ci).utilFor.dev()}}},public(){return{error:Lt.errorPublic,warn:Lt.warnPublic,debug(oi,ci){Lt._warn('(public "debug" filtered out) '.concat(oi),ci)},trace(oi,ci){Lt._warn('(public "trace" filtered out) '.concat(oi),ci)},named(oi,ci){return Lt.named(oi,ci).utilFor.public()}}}}};return Lt}var Wf=Hf(console,{});Wf.configureLogging({dev:!0,min:64});var Aa=Wf.getLogger().named("Theatre.js (default logger)").utilFor.dev(),jf=new WeakMap;function $x(i){const a=jf.get(i);if(a)return a;const c=new Map;return jf.set(i,c),Xf([],i,c),c}function Xf(i,a,c){for(const[d,S]of Object.entries(a.props))if(!Ea(S)){const A=[...i,d];c.set(JSON.stringify(A),c.size),qf(A,S,c)}for(const[d,S]of Object.entries(a.props))if(Ea(S)){const A=[...i,d];c.set(JSON.stringify(A),c.size),qf(A,S,c)}}function qf(i,a,c){if(a.type==="compound")Xf(i,a,c);else{if(a.type==="enum")throw new Error("Enums aren't supported yet");c.set(JSON.stringify(i),c.size)}}function Yf(i){return typeof i=="object"&&i!==null&&Object.keys(i).length===0}var Zx=class{constructor(i,a,c,d,S){this.sheetTemplate=i,T(this,"address"),T(this,"type","Theatre_SheetObjectTemplate"),T(this,"_config"),T(this,"_temp_actions_atom"),T(this,"_cache",new Ai),T(this,"project"),T(this,"pointerToSheetState"),T(this,"pointerToStaticOverrides"),this.address=b(x({},i.address),{objectKey:a}),this._config=new jt.Atom(d),this._temp_actions_atom=new jt.Atom(S),this.project=i.project,this.pointerToSheetState=this.sheetTemplate.project.pointers.historic.sheetsById[this.address.sheetId],this.pointerToStaticOverrides=this.pointerToSheetState.staticOverrides.byObject[this.address.objectKey]}get staticConfig(){return this._config.get()}get configPointer(){return this._config.pointer}get _temp_actions(){return this._temp_actions_atom.get()}get _temp_actionsPointer(){return this._temp_actions_atom.pointer}createInstance(i,a,c){return this._config.set(c),new Wx(i,this,a)}reconfigure(i){this._config.set(i)}_temp_setActions(i){this._temp_actions_atom.set(i)}getDefaultValues(){return this._cache.get("getDefaultValues()",()=>(0,jt.prism)(()=>{const i=(0,jt.val)(this.configPointer);return $o(i)}))}getStaticValues(){return this._cache.get("getStaticValues",()=>(0,jt.prism)(()=>{var i;const a=(i=(0,jt.val)(this.pointerToStaticOverrides))!=null?i:{};return(0,jt.val)(this.configPointer).deserializeAndSanitize(a)||{}}))}getArrayOfValidSequenceTracks(){return this._cache.get("getArrayOfValidSequenceTracks",()=>(0,jt.prism)(()=>{const i=this.project.pointers.historic.sheetsById[this.address.sheetId],a=(0,jt.val)(i.sequence.tracksByObject[this.address.objectKey].trackIdByPropPath);if(!a)return te;const c=[];if(!a)return te;const d=(0,jt.val)(this.configPointer),S=Object.entries(a);for(const[L,H]of S){const q=Jx(L);if(!q)continue;const ee=Ac(d,q);ee&&Gx(ee)&&c.push({pathToProp:q,trackId:H})}const A=$x(d);return c.sort((L,H)=>{const q=L.pathToProp,ee=H.pathToProp,he=A.get(JSON.stringify(q)),_e=A.get(JSON.stringify(ee));return he>_e?1:-1}),c.length===0?te:c}))}getMapOfValidSequenceTracks_forStudio(){return this._cache.get("getMapOfValidSequenceTracks_forStudio",()=>(0,jt.prism)(()=>{const i=(0,jt.val)(this.getArrayOfValidSequenceTracks());let a={};for(const{pathToProp:c,trackId:d}of i)Lr(a,c,d);return a}))}getStaticButNotSequencedOverrides(){return this._cache.get("getStaticButNotSequencedOverrides",()=>(0,jt.prism)(()=>{const i=(0,jt.val)(this.getStaticValues()),a=(0,jt.val)(this.getArrayOfValidSequenceTracks()),c=Lv(i);for(const{pathToProp:d}of a){Vf(c,d);let S=d.slice(0,-1);for(;S.length>0;){const A=aa(c,S);if(!Yf(A))break;Vf(c,S),S=S.slice(0,-1)}}if(!Yf(c))return c}))}getDefaultsAtPointer(i){const{path:a}=(0,jt.getPointerParts)(i),c=this.getDefaultValues().getValue();return aa(c,a)}};function Jx(i){try{return JSON.parse(i)}catch{Aa.warn("property ".concat(JSON.stringify(i)," cannot be parsed. Skipping."));return}}var Kf=qt(),Qx=Hx(i=>JSON.stringify(i));U(B());var ey=class extends Error{},Ds=class extends ey{},$f=qt(),ty=qt(),ny=qt(),Qt=qt();function Ci(){let i,a;const c=new Promise((S,A)=>{i=L=>{S(L),d.status="resolved"},a=L=>{A(L),d.status="rejected"}}),d={resolve:i,reject:a,promise:c,status:"pending"};return d}var iy=()=>{},wa=iy,ry=qt(),sy=class{constructor(){T(this,"_stopPlayCallback",wa),T(this,"_state",new ry.Atom({position:0,playing:!1})),T(this,"statePointer"),this.statePointer=this._state.pointer}destroy(){}pause(){this._stopPlayCallback(),this.playing=!1,this._stopPlayCallback=wa}gotoPosition(i){this._updatePositionInState(i)}_updatePositionInState(i){this._state.setByPointer(a=>a.position,i)}getCurrentPosition(){return this._state.get().position}get playing(){return this._state.get().playing}set playing(i){this._state.setByPointer(a=>a.playing,i)}play(i,a,c,d,S){this.playing&&this.pause(),this.playing=!0;const A=a[1]-a[0];{const be=this.getCurrentPosition();be<a[0]||be>a[1]?d==="normal"||d==="alternate"?this._updatePositionInState(a[0]):(d==="reverse"||d==="alternateReverse")&&this._updatePositionInState(a[1]):d==="normal"||d==="alternate"?be===a[1]&&this._updatePositionInState(a[0]):be===a[0]&&this._updatePositionInState(a[1])}const L=Ci(),H=S.time,q=A*i;let ee=this.getCurrentPosition()-a[0];(d==="reverse"||d==="alternateReverse")&&(ee=a[1]-this.getCurrentPosition());const he=be=>{const Ne=Math.max(be-H,0)/1e3,et=Math.min(Ne*c+ee,q);if(et!==q){const ct=Math.floor(et/A);let Je=et/A%1*A;if(d!=="normal")if(d==="reverse")Je=A-Je;else{const yt=ct%2===0;d==="alternate"?yt||(Je=A-Je):yt&&(Je=A-Je)}this._updatePositionInState(Je+a[0]),_e()}else{if(d==="normal")this._updatePositionInState(a[1]);else if(d==="reverse")this._updatePositionInState(a[0]);else{const ct=(i-1)%2===0;d==="alternate"?ct?this._updatePositionInState(a[1]):this._updatePositionInState(a[0]):ct?this._updatePositionInState(a[0]):this._updatePositionInState(a[1])}this.playing=!1,L.resolve(!0)}};this._stopPlayCallback=()=>{S.offThisOrNextTick(he),S.offNextTick(he),this.playing&&L.resolve(!1)};const _e=()=>S.onNextTick(he);return S.onThisOrNextTick(he),L.promise}playDynamicRange(i,a){this.playing&&this.pause(),this.playing=!0;const c=Ci(),d=i.keepHot();c.promise.then(d,d);let S=a.time;const A=H=>{const q=Math.max(H-S,0);S=H;const ee=q/1e3,he=this.getCurrentPosition(),_e=i.getValue();if(he<_e[0]||he>_e[1])this.gotoPosition(_e[0]);else{let be=he+ee;be>_e[1]&&(be=_e[0]+(be-_e[1])),this.gotoPosition(be)}L()};this._stopPlayCallback=()=>{a.offThisOrNextTick(A),a.offNextTick(A),c.resolve(!1)};const L=()=>a.onNextTick(A);return a.onThisOrNextTick(A),c.promise}},ay=qt(),oy="__TheatreJS_StudioBundle",wc="__TheatreJS_CoreBundle",cy="__TheatreJS_Notifications",Ca=i=>(...a)=>{var c;switch(i){case"success":{Aa.debug(a.slice(0,2).join(`
`));break}case"info":{Aa.debug(a.slice(0,2).join(`
`));break}case"warning":{Aa.warn(a.slice(0,2).join(`
`));break}}return typeof window<"u"?(c=window[cy])==null?void 0:c.notify[i](...a):void 0},Fr={warning:Ca("warning"),success:Ca("success"),info:Ca("info"),error:Ca("error")};typeof window<"u"&&(window.addEventListener("error",i=>{Fr.error("An error occurred","<pre>".concat(i.message,`</pre>

See **console** for details.`))}),window.addEventListener("unhandledrejection",i=>{Fr.error("An error occurred","<pre>".concat(i.reason,`</pre>

See **console** for details.`))}));var ly=class{constructor(i,a,c){this._decodedBuffer=i,this._audioContext=a,this._nodeDestination=c,T(this,"_mainGain"),T(this,"_state",new ay.Atom({position:0,playing:!1})),T(this,"statePointer"),T(this,"_stopPlayCallback",wa),this.statePointer=this._state.pointer,this._mainGain=this._audioContext.createGain(),this._mainGain.connect(this._nodeDestination)}playDynamicRange(i,a){const c=Ci();this._playing&&this.pause(),this._playing=!0;let d;const S=()=>{d==null||d(),d=this._loopInRange(i.getValue(),a).stop},A=i.onStale(S);return S(),this._stopPlayCallback=()=>{d==null||d(),A(),c.resolve(!1)},c.promise}_loopInRange(i,a){let d=this.getCurrentPosition();const S=i[1]-i[0];d<i[0]||d>i[1]?this._updatePositionInState(i[0]):d===i[1]&&this._updatePositionInState(i[0]),d=this.getCurrentPosition();const A=this._audioContext.createBufferSource();A.buffer=this._decodedBuffer,A.connect(this._mainGain),A.playbackRate.value=1,A.loop=!0,A.loopStart=i[0],A.loopEnd=i[1];const L=a.time;let H=d-i[0];A.start(0,d);const q=_e=>{let et=(Math.max(_e-L,0)/1e3*1+H)/S%1*S;this._updatePositionInState(et+i[0]),ee()},ee=()=>a.onNextTick(q);return a.onThisOrNextTick(q),{stop:()=>{A.stop(),A.disconnect(),a.offThisOrNextTick(q),a.offNextTick(q)}}}get _playing(){return this._state.get().playing}set _playing(i){this._state.setByPointer(a=>a.playing,i)}destroy(){}pause(){this._stopPlayCallback(),this._playing=!1,this._stopPlayCallback=wa}gotoPosition(i){this._updatePositionInState(i)}_updatePositionInState(i){this._state.reduce(a=>b(x({},a),{position:i}))}getCurrentPosition(){return this._state.get().position}play(i,a,c,d,S){this._playing&&this.pause(),this._playing=!0;let A=this.getCurrentPosition();const L=a[1]-a[0];if(d!=="normal")throw new Ds('Audio-controlled sequences can only be played in the "normal" direction. '+"'".concat(d,"' given."));A<a[0]||A>a[1]?this._updatePositionInState(a[0]):A===a[1]&&this._updatePositionInState(a[0]),A=this.getCurrentPosition();const H=Ci(),q=this._audioContext.createBufferSource();q.buffer=this._decodedBuffer,q.connect(this._mainGain),q.playbackRate.value=c,i>1e3&&(Fr.warning("Can't play sequences with audio more than 1000 times","The sequence will still play, but only 1000 times. The `iterationCount: ".concat(i,"` provided to `sequence.play()`\nis too high for a sequence with audio.\n\nTo fix this, either set `iterationCount` to a lower value, or remove the audio from the sequence."),[{url:"https://www.theatrejs.com/docs/latest/manual/audio",title:"Using Audio"},{url:"https://www.theatrejs.com/docs/latest/api/core#sequence.attachaudio",title:"Audio API"}]),i=1e3),i>1&&(q.loop=!0,q.loopStart=a[0],q.loopEnd=a[1]);const ee=S.time;let he=A-a[0];const _e=L*i;q.start(0,A,_e-he);const be=et=>{const Je=Math.max(et-ee,0)/1e3,yt=Math.min(Je*c+he,_e);if(yt!==_e){let on=yt/L%1*L;this._updatePositionInState(on+a[0]),Ne()}else this._updatePositionInState(a[1]),this._playing=!1,Ve(),H.resolve(!0)},Ve=()=>{q.stop(),q.disconnect()};this._stopPlayCallback=()=>{Ve(),S.offThisOrNextTick(be),S.offNextTick(be),this._playing&&H.resolve(!1)};const Ne=()=>S.onNextTick(be);return S.onThisOrNextTick(be),H.promise}},uy=qt(),Zf=0;function Cc(i){var a;const c=L=>{d.tick(L)},d=new uy.Ticker({onActive(){var L;(L=i==null?void 0:i.start)==null||L.call(i)},onDormant(){var L;(L=i==null?void 0:i.stop)==null||L.call(i)}}),S={tick:c,id:Zf++,name:(a=i==null?void 0:i.name)!=null?a:"CustomRafDriver-".concat(Zf),type:"Theatre_RafDriver_PublicAPI"},A={type:"Theatre_RafDriver_PrivateAPI",publicApi:S,ticker:d,start:i==null?void 0:i.start,stop:i==null?void 0:i.stop};return me(S,A),S}function fy(){let i=null;const d=Cc({name:"DefaultCoreRafDriver",start:()=>{if(typeof window<"u"){const S=A=>{d.tick(A),i=window.requestAnimationFrame(S)};i=window.requestAnimationFrame(S)}else d.tick(0),setTimeout(()=>d.tick(1),0)},stop:()=>{typeof window<"u"&&i!==null&&window.cancelAnimationFrame(i)}});return d}var Pa;function Jf(){return Pa||dy(fy()),Pa}function Qf(){return Jf().ticker}function dy(i){if(Pa)throw new Error("`setCoreRafDriver()` is already called.");Pa=K(i)}var hy=class{get type(){return"Theatre_Sequence_PublicAPI"}constructor(i){me(this,i)}play(i){const a=K(this);if(a._project.isReady()){const c=i!=null&&i.rafDriver?K(i.rafDriver).ticker:Qf();return a.play(i??{},c)}else{const c=Ci();return c.resolve(!0),c.promise}}pause(){K(this).pause()}get position(){return K(this).position}set position(i){K(this).position=i}__experimental_getKeyframes(i){return K(this).getKeyframesOfSimpleProp(i)}async attachAudio(i){const{audioContext:a,destinationNode:c,decodedBuffer:d,gainNode:S}=await py(i),A=new ly(d,a,S);return K(this).replacePlaybackController(A),{audioContext:a,destinationNode:c,decodedBuffer:d,gainNode:S}}get pointer(){return K(this).pointer}};async function py(i){function a(){if(i.audioContext)return Promise.resolve(i.audioContext);const ee=new AudioContext;return ee.state==="running"||typeof window>"u"?Promise.resolve(ee):new Promise(he=>{const _e=()=>{ee.resume().catch(Ne=>{console.error(Ne)})},be=["mousedown","keydown","touchstart"],Ve={capture:!0,passive:!1};be.forEach(Ne=>{window.addEventListener(Ne,_e,Ve)}),ee.addEventListener("statechange",()=>{ee.state==="running"&&(be.forEach(Ne=>{window.removeEventListener(Ne,_e,Ve)}),he(ee))})})}async function c(){if(i.source instanceof AudioBuffer)return i.source;const ee=Ci();if(typeof i.source!="string")throw new Error("Error validating arguments to sequence.attachAudio(). args.source must either be a string or an instance of AudioBuffer.");let he;try{he=await fetch(i.source)}catch(Ne){throw console.error(Ne),new Error("Could not fetch '".concat(i.source,"'. Network error logged above."))}let _e;try{_e=await he.arrayBuffer()}catch(Ne){throw console.error(Ne),new Error("Could not read '".concat(i.source,"' as an arrayBuffer."))}(await d).decodeAudioData(_e,ee.resolve,ee.reject);let Ve;try{Ve=await ee.promise}catch(Ne){throw console.error(Ne),new Error("Could not decode ".concat(i.source," as an audio file."))}return Ve}const d=a(),S=c(),[A,L]=await Promise.all([d,S]),H=i.destinationNode||A.destination,q=A.createGain();return q.connect(H),{audioContext:A,decodedBuffer:L,gainNode:q,destinationNode:H}}var my=_y("Theatre_SheetObject");function _y(i){return a=>typeof a=="object"&&!!a&&a.type===i}var gy=class{constructor(i,a,c,d,S){this._project=i,this._sheet=a,this._lengthD=c,this._subUnitsPerUnitD=d,T(this,"address"),T(this,"publicApi"),T(this,"_playbackControllerBox"),T(this,"_prismOfStatePointer"),T(this,"_positionD"),T(this,"_positionFormatterD"),T(this,"_playableRangeD"),T(this,"pointer",(0,ny.pointer)({root:this,path:[]})),T(this,"$$isPointerToPrismProvider",!0),T(this,"_logger"),T(this,"closestGridPosition",A=>{const H=1/this.subUnitsPerUnit;return parseFloat((Math.round(A/H)*H).toFixed(3))}),this._logger=i._logger.named("Sheet",a.address.sheetId).named("Instance",a.address.sheetInstanceId),this.address=b(x({},this._sheet.address),{sequenceName:"default"}),this.publicApi=new hy(this),this._playbackControllerBox=new ty.Atom(S??new sy),this._prismOfStatePointer=(0,Qt.prism)(()=>this._playbackControllerBox.prism.getValue().statePointer),this._positionD=(0,Qt.prism)(()=>{const A=this._prismOfStatePointer.getValue();return(0,Qt.val)(A.position)}),this._positionFormatterD=(0,Qt.prism)(()=>{const A=(0,Qt.val)(this._subUnitsPerUnitD);return new vy(A)})}get type(){return"Theatre_Sequence"}pointerToPrism(i){const{path:a}=(0,$f.getPointerParts)(i);if(a.length===0)return(0,Qt.prism)(()=>({length:(0,Qt.val)(this.pointer.length),playing:(0,Qt.val)(this.pointer.playing),position:(0,Qt.val)(this.pointer.position),subUnitsPerUnit:(0,Qt.val)(this.pointer.subUnitsPerUnit)}));if(a.length>1)return(0,Qt.prism)(()=>{});const[c]=a;return c==="length"?this._lengthD:c==="subUnitsPerUnit"?this._subUnitsPerUnitD:c==="position"?this._positionD:c==="playing"?(0,Qt.prism)(()=>(0,Qt.val)(this._prismOfStatePointer.getValue().playing)):(0,Qt.prism)(()=>{})}getKeyframesOfSimpleProp(i){const{path:a,root:c}=(0,$f.getPointerParts)(i);if(!my(c))throw new Ds("Argument prop must be a pointer to a SheetObject property");const d=(0,Qt.val)(this._project.pointers.historic.sheetsById[this._sheet.address.sheetId].sequence.tracksByObject[c.address.objectKey]);if(!d)return[];const{trackData:S,trackIdByPropPath:A}=d,L=Qx(a),H=A[L];if(!H)return[];const q=S[H];return q?q.keyframes:[]}get positionFormatter(){return this._positionFormatterD.getValue()}get prismOfStatePointer(){return this._prismOfStatePointer}get length(){return this._lengthD.getValue()}get positionPrism(){return this._positionD}get position(){return this._playbackControllerBox.get().getCurrentPosition()}get subUnitsPerUnit(){return this._subUnitsPerUnitD.getValue()}get positionSnappedToGrid(){return this.closestGridPosition(this.position)}set position(i){let a=i;this.pause(),a>this.length&&(a=this.length);const c=this.length;this._playbackControllerBox.get().gotoPosition(a>c?c:a)}getDurationCold(){return this._lengthD.getValue()}get playing(){return(0,Qt.val)(this._playbackControllerBox.get().statePointer.playing)}_makeRangeFromSequenceTemplate(){return(0,Qt.prism)(()=>[0,(0,Qt.val)(this._lengthD)])}playDynamicRange(i,a){return this._playbackControllerBox.get().playDynamicRange(i,a)}async play(i,a){const c=this.length,d=i&&i.range?i.range:[0,c],S=i&&typeof i.iterationCount=="number"?i.iterationCount:1,A=i&&typeof i.rate<"u"?i.rate:1,L=i&&i.direction?i.direction:"normal";return await this._play(S,[d[0],d[1]],A,L,a)}_play(i,a,c,d,S){return this._playbackControllerBox.get().play(i,a,c,d,S)}pause(){this._playbackControllerBox.get().pause()}replacePlaybackController(i){this.pause();const a=this._playbackControllerBox.get();this._playbackControllerBox.set(i);const c=a.getCurrentPosition();a.destroy(),i.gotoPosition(c)}},vy=class{constructor(i){this._fps=i}formatSubUnitForGrid(i){const a=i%1,c=1/this._fps;return Math.round(a/c)+"f"}formatFullUnitForGrid(i){let a=i,c="";if(a>=Br){const S=Math.floor(a/Br);c+=S+"h",a=a%Br}if(a>=Qi){const S=Math.floor(a/Qi);c+=S+"m",a=a%Qi}if(a>=Ji){const S=Math.floor(a/Ji);c+=S+"s",a=a%Ji}const d=1/this._fps;if(a>=d){const S=Math.floor(a/d);c+=S+"f",a=a%d}return c.length===0?"0s":c}formatForPlayhead(i){let a=i,c="";if(a>=Br){const S=Math.floor(a/Br);c+=Rs(S.toString(),2,"0")+"h",a=a%Br}if(a>=Qi){const S=Math.floor(a/Qi);c+=Rs(S.toString(),2,"0")+"m",a=a%Qi}else c.length>0&&(c+="00m");if(a>=Ji){const S=Math.floor(a/Ji);c+=Rs(S.toString(),2,"0")+"s",a=a%Ji}else c+="00s";const d=1/this._fps;if(a>=d){const S=Math.round(a/d);c+=Rs(S.toString(),2,"0")+"f",a=a%d}else a/d>.98?(c+=Rs("1",2,"0")+"f",a=a%d):c+="00f";return c.length===0?"00s00f":c}formatBasic(i){return i.toFixed(2)+"s"}},Ji=1,Qi=Ji*60,Br=Qi*60,Pc={};y(Pc,{boolean:()=>ad,compound:()=>Dc,file:()=>Ay,image:()=>Cy,number:()=>sd,rgba:()=>Ly,string:()=>od,stringLiteral:()=>By});function ed(i,a){return i.length<=a?i:i.substr(0,a-3)+"..."}var xy=i=>typeof i=="string"?'string("'.concat(ed(i,10),'")'):typeof i=="number"?"number(".concat(ed(String(i),10),")"):i===null?"null":i===void 0?"undefined":typeof i=="boolean"?String(i):Array.isArray(i)?"array":typeof i=="object"?"object":"unknown",td=xy;function yy(i,{removeAlphaIfOpaque:a=!1}={}){const c=(i.a*255|256).toString(16).slice(1),d=(i.r*255|256).toString(16).slice(1)+(i.g*255|256).toString(16).slice(1)+(i.b*255|256).toString(16).slice(1)+(a&&c==="ff"?"":c);return"#".concat(d)}function Rc(i){return b(x({},i),{toString(){return yy(this,{removeAlphaIfOpaque:!0})}})}function Sy(i){return Object.fromEntries(Object.entries(i).map(([a,c])=>[a,ef(c,0,1)]))}function My(i){function a(c){return c>=.0031308?1.055*c**(1/2.4)-.055:12.92*c}return Sy({r:a(i.r),g:a(i.g),b:a(i.b),a:i.a})}function nd(i){function a(c){return c>=.04045?((c+.055)/(1+.055))**2.4:c/12.92}return{r:a(i.r),g:a(i.g),b:a(i.b),a:i.a}}function id(i){let a=.4122214708*i.r+.5363325363*i.g+.0514459929*i.b,c=.2119034982*i.r+.6806995451*i.g+.1073969566*i.b,d=.0883024619*i.r+.2817188376*i.g+.6299787005*i.b,S=Math.cbrt(a),A=Math.cbrt(c),L=Math.cbrt(d);return{L:.2104542553*S+.793617785*A-.0040720468*L,a:1.9779984951*S-2.428592205*A+.4505937099*L,b:.0259040371*S+.7827717662*A-.808675766*L,alpha:i.a}}function by(i){let a=i.L+.3963377774*i.a+.2158037573*i.b,c=i.L-.1055613458*i.a-.0638541728*i.b,d=i.L-.0894841775*i.a-1.291485548*i.b,S=a*a*a,A=c*c*c,L=d*d*d;return{r:4.0767416621*S-3.3077115913*A+.2309699292*L,g:-1.2684380046*S+2.6097574011*A-.3413193965*L,b:-.0041960863*S-.7034186147*A+1.707614701*L,a:i.alpha}}var si=Symbol("TheatrePropType_Basic");function rd(i){return typeof i=="object"&&!!i&&i[si]==="TheatrePropType"}function Ty(i){if(typeof i=="number")return sd(i);if(typeof i=="boolean")return ad(i);if(typeof i=="string")return od(i);if(typeof i=="object"&&i){if(rd(i))return i;if(km(i))return Dc(i);throw new Ds("This value is not a valid prop type: ".concat(td(i)))}else throw new Ds("This value is not a valid prop type: ".concat(td(i)))}function Ey(i){const a={};for(const c of Object.keys(i)){const d=i[c];rd(d)?a[c]=d:a[c]=Ty(d)}return a}var Dc=(i,a={})=>{const c=Ey(i),d=new WeakMap;return{type:"compound",props:c,valueType:null,[si]:"TheatrePropType",label:a.label,default:hx(c,A=>A.default),deserializeAndSanitize:A=>{if(typeof A!="object"||!A)return;if(d.has(A))return d.get(A);const L={};let H=!1;for(const[q,ee]of Object.entries(c))if(Object.prototype.hasOwnProperty.call(A,q)){const he=ee.deserializeAndSanitize(A[q]);he!=null&&(H=!0,L[q]=he)}if(d.set(A,L),H)return L}}},Ay=(i,a={})=>{const c=(d,S,A)=>{var L;return{type:"file",id:((L=a.interpolate)!=null?L:Is)(d.id,S.id,A)}};return{type:"file",default:{type:"file",id:i},valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:c,deserializeAndSanitize:wy}},wy=i=>{if(!i)return;let a=!0;if(typeof i.id!="string"&&![null,void 0].includes(i.id)&&(a=!1),i.type!=="file"&&(a=!1),!!a)return i},Cy=(i,a={})=>{const c=(d,S,A)=>{var L;return{type:"image",id:((L=a.interpolate)!=null?L:Is)(d.id,S.id,A)}};return{type:"image",default:{type:"image",id:i},valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:c,deserializeAndSanitize:Py}},Py=i=>{if(!i)return;let a=!0;if(typeof i.id!="string"&&![null,void 0].includes(i.id)&&(a=!1),i.type!=="image"&&(a=!1),!!a)return i},sd=(i,a={})=>{var c;return b(x({type:"number",valueType:0,default:i,[si]:"TheatrePropType"},a||{}),{label:a.label,nudgeFn:(c=a.nudgeFn)!=null?c:zy,nudgeMultiplier:typeof a.nudgeMultiplier=="number"?a.nudgeMultiplier:void 0,interpolate:Iy,deserializeAndSanitize:Ry(a.range)})},Ry=i=>i?a=>{if(typeof a=="number"&&isFinite(a))return ef(a,i[0],i[1])}:Dy,Dy=i=>typeof i=="number"&&isFinite(i)?i:void 0,Iy=(i,a,c)=>i+c*(a-i),Ly=(i={r:0,g:0,b:0,a:1},a={})=>{const c={};for(const d of["r","g","b","a"])c[d]=Math.min(Math.max(i[d],0),1);return{type:"rgba",valueType:null,default:Rc(c),[si]:"TheatrePropType",label:a.label,interpolate:Oy,deserializeAndSanitize:Uy}},Uy=i=>{if(!i)return;let a=!0;for(const d of["r","g","b","a"])(!Object.prototype.hasOwnProperty.call(i,d)||typeof i[d]!="number")&&(a=!1);if(!a)return;const c={};for(const d of["r","g","b","a"])c[d]=Math.min(Math.max(i[d],0),1);return Rc(c)},Oy=(i,a,c)=>{const d=id(nd(i)),S=id(nd(a)),A={L:(1-c)*d.L+c*S.L,a:(1-c)*d.a+c*S.a,b:(1-c)*d.b+c*S.b,alpha:(1-c)*d.alpha+c*S.alpha},L=My(by(A));return Rc(L)},ad=(i,a={})=>{var c;return{type:"boolean",default:i,valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:(c=a.interpolate)!=null?c:Is,deserializeAndSanitize:Ny}},Ny=i=>typeof i=="boolean"?i:void 0;function Is(i){return i}var od=(i,a={})=>{var c;return{type:"string",default:i,valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:(c=a.interpolate)!=null?c:Is,deserializeAndSanitize:Fy}};function Fy(i){return typeof i=="string"?i:void 0}function By(i,a,c={}){var d,S;return{type:"stringLiteral",default:i,valuesAndLabels:x({},a),[si]:"TheatrePropType",valueType:null,as:(d=c.as)!=null?d:"menu",label:c.label,interpolate:(S=c.interpolate)!=null?S:Is,deserializeAndSanitize(A){if(typeof A=="string"&&Object.prototype.hasOwnProperty.call(a,A))return A}}}var zy=({config:i,deltaX:a,deltaFraction:c,magnitude:d})=>{var S;const{range:A}=i;return!i.nudgeMultiplier&&A&&!A.includes(1/0)&&!A.includes(-1/0)?c*(A[1]-A[0])*d:a*d*((S=i.nudgeMultiplier)!=null?S:1)},ky=i=>i.replace(/^[\s\/]*/,"").replace(/[\s\/]*$/,"").replace(/\s*\/\s*/g," / ");function Ra(i,a){return ky(i)}U(W());var Vy=class{get type(){return"Theatre_Sheet_PublicAPI"}constructor(i){me(this,i)}object(i,a,c){const d=K(this),S=Ra(i),A=d.getObject(S),L=null,H=c==null?void 0:c.__actions__THIS_API_IS_UNSTABLE_AND_WILL_CHANGE_IN_THE_NEXT_VERSION;if(A)return H&&A.template._temp_setActions(H),A.publicApi;{const q=Dc(a);return d.createObject(S,L,q,H).publicApi}}__experimental_getExistingObject(i){const a=K(this),c=Ra(i),d=a.getObject(c);return d==null?void 0:d.publicApi}get sequence(){return K(this).getSequence().publicApi}get project(){return K(this).project.publicApi}get address(){return x({},K(this).address)}detachObject(i){const a=K(this),c=Ra(i);if(!a.getObject(c)){Fr.warning(`Couldn't delete object "`.concat(c,'"'),'There is no object with key "'.concat(c,`".

To fix this, make sure you are calling \`sheet.deleteObject("`).concat(c,'")` with the correct key.')),console.warn('Object key "'.concat(c,'" does not exist.'));return}a.deleteObject(c)}},Ls=qt(),Hy=class{constructor(i,a){this.template=i,this.instanceId=a,T(this,"_objects",new Ls.Atom({})),T(this,"_sequence"),T(this,"address"),T(this,"publicApi"),T(this,"project"),T(this,"objectsP",this._objects.pointer),T(this,"type","Theatre_Sheet"),T(this,"_logger"),this._logger=i.project._logger.named("Sheet",a),this._logger._trace("creating sheet"),this.project=i.project,this.address=b(x({},i.address),{sheetInstanceId:this.instanceId}),this.publicApi=new Vy(this)}createObject(i,a,c,d={}){const A=this.template.getObjectTemplate(i,a,c,d).createInstance(this,a,c);return this._objects.setByPointer(L=>L[i],A),A}getObject(i){return this._objects.get()[i]}deleteObject(i){this._objects.reduce(a=>{const c=x({},a);return delete c[i],c})}getSequence(){if(!this._sequence){const i=(0,Ls.prism)(()=>{const c=(0,Ls.val)(this.project.pointers.historic.sheetsById[this.address.sheetId].sequence.length);return Gy(c)}),a=(0,Ls.prism)(()=>{const c=(0,Ls.val)(this.project.pointers.historic.sheetsById[this.address.sheetId].sequence.subUnitsPerUnit);return Wy(c)});this._sequence=new gy(this.template.project,this,i,a)}return this._sequence}},Gy=i=>typeof i=="number"&&isFinite(i)&&i>0?i:10,Wy=i=>typeof i=="number"&&fx(i)&&i>=1&&i<=1e3?i:30,jy=class{constructor(i,a){this.project=i,T(this,"type","Theatre_SheetTemplate"),T(this,"address"),T(this,"_instances",new Kf.Atom({})),T(this,"instancesP",this._instances.pointer),T(this,"_objectTemplates",new Kf.Atom({})),T(this,"objectTemplatesP",this._objectTemplates.pointer),this.address=b(x({},i.address),{sheetId:a})}getInstance(i){let a=this._instances.get()[i];return a||(a=new Hy(this,i),this._instances.setByPointer(c=>c[i],a)),a}getObjectTemplate(i,a,c,d){let S=this._objectTemplates.get()[i];return S||(S=new Zx(this,i,a,c,d),this._objectTemplates.setByPointer(A=>A[i],S)),S}},Ic=qt(),cd=qt(),Xy=i=>new Promise(a=>setTimeout(a,i)),qy=Xy;function On(i){for(var a=arguments.length,c=Array(a>1?a-1:0),d=1;d<a;d++)c[d-1]=arguments[d];throw Error("[Immer] minified error nr: "+i+(c.length?" "+c.map(function(S){return"'"+S+"'"}).join(","):"")+". Find the full error at: https://bit.ly/3cXEKWf")}function er(i){return!!i&&!!i[mn]}function tr(i){return!!i&&((function(a){if(!a||typeof a!="object")return!1;var c=Object.getPrototypeOf(a);if(c===null)return!0;var d=Object.hasOwnProperty.call(c,"constructor")&&c.constructor;return d===Object||typeof d=="function"&&Function.toString.call(d)===nS})(i)||Array.isArray(i)||!!i[vd]||!!i.constructor[vd]||Uc(i)||Oc(i))}function Yy(i){return er(i)||On(23,i),i[mn].t}function Us(i,a,c){c===void 0&&(c=!1),zr(i)===0?(c?Object.keys:qc)(i).forEach(function(d){c&&typeof d=="symbol"||a(d,i[d],i)}):i.forEach(function(d,S){return a(S,d,i)})}function zr(i){var a=i[mn];return a?a.i>3?a.i-4:a.i:Array.isArray(i)?1:Uc(i)?2:Oc(i)?3:0}function Lc(i,a){return zr(i)===2?i.has(a):Object.prototype.hasOwnProperty.call(i,a)}function Ky(i,a){return zr(i)===2?i.get(a):i[a]}function ld(i,a,c){var d=zr(i);d===2?i.set(a,c):d===3?(i.delete(a),i.add(c)):i[a]=c}function $y(i,a){return i===a?i!==0||1/i==1/a:i!=i&&a!=a}function Uc(i){return eS&&i instanceof Map}function Oc(i){return tS&&i instanceof Set}function nr(i){return i.o||i.t}function Nc(i){if(Array.isArray(i))return Array.prototype.slice.call(i);var a=iS(i);delete a[mn];for(var c=qc(a),d=0;d<c.length;d++){var S=c[d],A=a[S];A.writable===!1&&(A.writable=!0,A.configurable=!0),(A.get||A.set)&&(a[S]={configurable:!0,writable:!0,enumerable:A.enumerable,value:i[S]})}return Object.create(Object.getPrototypeOf(i),a)}function Fc(i,a){return a===void 0&&(a=!1),Bc(i)||er(i)||!tr(i)||(zr(i)>1&&(i.set=i.add=i.clear=i.delete=Zy),Object.freeze(i),a&&Us(i,function(c,d){return Fc(d,!0)},!0)),i}function Zy(){On(2)}function Bc(i){return i==null||typeof i!="object"||Object.isFrozen(i)}function ai(i){var a=rS[i];return a||On(18,i),a}function ud(){return Os}function zc(i,a){a&&(ai("Patches"),i.u=[],i.s=[],i.v=a)}function Da(i){kc(i),i.p.forEach(Jy),i.p=null}function kc(i){i===Os&&(Os=i.l)}function fd(i){return Os={p:[],l:Os,h:i,m:!0,_:0}}function Jy(i){var a=i[mn];a.i===0||a.i===1?a.j():a.O=!0}function Vc(i,a){a._=a.p.length;var c=a.p[0],d=i!==void 0&&i!==c;return a.h.g||ai("ES5").S(a,i,d),d?(c[mn].P&&(Da(a),On(4)),tr(i)&&(i=Ia(a,i),a.l||La(a,i)),a.u&&ai("Patches").M(c[mn],i,a.u,a.s)):i=Ia(a,c,[]),Da(a),a.u&&a.v(a.u,a.s),i!==gd?i:void 0}function Ia(i,a,c){if(Bc(a))return a;var d=a[mn];if(!d)return Us(a,function(A,L){return dd(i,d,a,A,L,c)},!0),a;if(d.A!==i)return a;if(!d.P)return La(i,d.t,!0),d.t;if(!d.I){d.I=!0,d.A._--;var S=d.i===4||d.i===5?d.o=Nc(d.k):d.o;Us(d.i===3?new Set(S):S,function(A,L){return dd(i,d,S,A,L,c)}),La(i,S,!1),c&&i.u&&ai("Patches").R(d,c,i.u,i.s)}return d.o}function dd(i,a,c,d,S,A){if(er(S)){var L=Ia(i,S,A&&a&&a.i!==3&&!Lc(a.D,d)?A.concat(d):void 0);if(ld(c,d,L),!er(L))return;i.m=!1}if(tr(S)&&!Bc(S)){if(!i.h.F&&i._<1)return;Ia(i,S),a&&a.A.l||La(i,S)}}function La(i,a,c){c===void 0&&(c=!1),i.h.F&&i.m&&Fc(a,c)}function Hc(i,a){var c=i[mn];return(c?nr(c):i)[a]}function hd(i,a){if(a in i)for(var c=Object.getPrototypeOf(i);c;){var d=Object.getOwnPropertyDescriptor(c,a);if(d)return d;c=Object.getPrototypeOf(c)}}function Gc(i){i.P||(i.P=!0,i.l&&Gc(i.l))}function Wc(i){i.o||(i.o=Nc(i.t))}function jc(i,a,c){var d=Uc(a)?ai("MapSet").N(a,c):Oc(a)?ai("MapSet").T(a,c):i.g?(function(S,A){var L=Array.isArray(S),H={i:L?1:0,A:A?A.A:ud(),P:!1,I:!1,D:{},l:A,t:S,k:null,o:null,j:null,C:!1},q=H,ee=Ua;L&&(q=[H],ee=Oa);var he=Proxy.revocable(q,ee),_e=he.revoke,be=he.proxy;return H.k=be,H.j=_e,be})(a,c):ai("ES5").J(a,c);return(c?c.A:ud()).p.push(d),d}function Qy(i){return er(i)||On(22,i),(function a(c){if(!tr(c))return c;var d,S=c[mn],A=zr(c);if(S){if(!S.P&&(S.i<4||!ai("ES5").K(S)))return S.t;S.I=!0,d=pd(c,A),S.I=!1}else d=pd(c,A);return Us(d,function(L,H){S&&Ky(S.t,L)===H||ld(d,L,a(H))}),A===3?new Set(d):d})(i)}function pd(i,a){switch(a){case 2:return new Map(i);case 3:return Array.from(i)}return Nc(i)}var md,Os,Xc=typeof Symbol<"u"&&typeof Symbol("x")=="symbol",eS=typeof Map<"u",tS=typeof Set<"u",_d=typeof Proxy<"u"&&Proxy.revocable!==void 0&&typeof Reflect<"u",gd=Xc?Symbol.for("immer-nothing"):((md={})["immer-nothing"]=!0,md),vd=Xc?Symbol.for("immer-draftable"):"__$immer_draftable",mn=Xc?Symbol.for("immer-state"):"__$immer_state",nS=""+Object.prototype.constructor,qc=typeof Reflect<"u"&&Reflect.ownKeys?Reflect.ownKeys:Object.getOwnPropertySymbols!==void 0?function(i){return Object.getOwnPropertyNames(i).concat(Object.getOwnPropertySymbols(i))}:Object.getOwnPropertyNames,iS=Object.getOwnPropertyDescriptors||function(i){var a={};return qc(i).forEach(function(c){a[c]=Object.getOwnPropertyDescriptor(i,c)}),a},rS={},Ua={get:function(i,a){if(a===mn)return i;var c=nr(i);if(!Lc(c,a))return(function(S,A,L){var H,q=hd(A,L);return q?"value"in q?q.value:(H=q.get)===null||H===void 0?void 0:H.call(S.k):void 0})(i,c,a);var d=c[a];return i.I||!tr(d)?d:d===Hc(i.t,a)?(Wc(i),i.o[a]=jc(i.A.h,d,i)):d},has:function(i,a){return a in nr(i)},ownKeys:function(i){return Reflect.ownKeys(nr(i))},set:function(i,a,c){var d=hd(nr(i),a);if(d!=null&&d.set)return d.set.call(i.k,c),!0;if(!i.P){var S=Hc(nr(i),a),A=S==null?void 0:S[mn];if(A&&A.t===c)return i.o[a]=c,i.D[a]=!1,!0;if($y(c,S)&&(c!==void 0||Lc(i.t,a)))return!0;Wc(i),Gc(i)}return i.o[a]===c&&typeof c!="number"&&(c!==void 0||a in i.o)||(i.o[a]=c,i.D[a]=!0,!0)},deleteProperty:function(i,a){return Hc(i.t,a)!==void 0||a in i.t?(i.D[a]=!1,Wc(i),Gc(i)):delete i.D[a],i.o&&delete i.o[a],!0},getOwnPropertyDescriptor:function(i,a){var c=nr(i),d=Reflect.getOwnPropertyDescriptor(c,a);return d&&{writable:!0,configurable:i.i!==1||a!=="length",enumerable:d.enumerable,value:c[a]}},defineProperty:function(){On(11)},getPrototypeOf:function(i){return Object.getPrototypeOf(i.t)},setPrototypeOf:function(){On(12)}},Oa={};Us(Ua,function(i,a){Oa[i]=function(){return arguments[0]=arguments[0][0],a.apply(this,arguments)}}),Oa.deleteProperty=function(i,a){return Ua.deleteProperty.call(this,i[0],a)},Oa.set=function(i,a,c){return Ua.set.call(this,i[0],a,c,i[0])};var sS=(function(){function i(c){var d=this;this.g=_d,this.F=!0,this.produce=function(S,A,L){if(typeof S=="function"&&typeof A!="function"){var H=A;A=S;var q=d;return function(Ve){var Ne=this;Ve===void 0&&(Ve=H);for(var et=arguments.length,ct=Array(et>1?et-1:0),Je=1;Je<et;Je++)ct[Je-1]=arguments[Je];return q.produce(Ve,function(yt){var on;return(on=A).call.apply(on,[Ne,yt].concat(ct))})}}var ee;if(typeof A!="function"&&On(6),L!==void 0&&typeof L!="function"&&On(7),tr(S)){var he=fd(d),_e=jc(d,S,void 0),be=!0;try{ee=A(_e),be=!1}finally{be?Da(he):kc(he)}return typeof Promise<"u"&&ee instanceof Promise?ee.then(function(Ve){return zc(he,L),Vc(Ve,he)},function(Ve){throw Da(he),Ve}):(zc(he,L),Vc(ee,he))}if(!S||typeof S!="object")return(ee=A(S))===gd?void 0:(ee===void 0&&(ee=S),d.F&&Fc(ee,!0),ee);On(21,S)},this.produceWithPatches=function(S,A){return typeof S=="function"?function(q){for(var ee=arguments.length,he=Array(ee>1?ee-1:0),_e=1;_e<ee;_e++)he[_e-1]=arguments[_e];return d.produceWithPatches(q,function(be){return S.apply(void 0,[be].concat(he))})}:[d.produce(S,A,function(q,ee){L=q,H=ee}),L,H];var L,H},typeof(c==null?void 0:c.useProxies)=="boolean"&&this.setUseProxies(c.useProxies),typeof(c==null?void 0:c.autoFreeze)=="boolean"&&this.setAutoFreeze(c.autoFreeze)}var a=i.prototype;return a.createDraft=function(c){tr(c)||On(8),er(c)&&(c=Qy(c));var d=fd(this),S=jc(this,c,void 0);return S[mn].C=!0,kc(d),S},a.finishDraft=function(c,d){var S=c&&c[mn],A=S.A;return zc(A,d),Vc(void 0,A)},a.setAutoFreeze=function(c){this.F=c},a.setUseProxies=function(c){c&&!_d&&On(20),this.g=c},a.applyPatches=function(c,d){var S;for(S=d.length-1;S>=0;S--){var A=d[S];if(A.path.length===0&&A.op==="replace"){c=A.value;break}}var L=ai("Patches").$;return er(c)?L(c,d):this.produce(c,function(H){return L(H,d.slice(S+1))})},i})(),En=new sS;En.produce,En.produceWithPatches.bind(En),En.setAutoFreeze.bind(En),En.setUseProxies.bind(En),En.applyPatches.bind(En),En.createDraft.bind(En),En.finishDraft.bind(En);var aS={currentProjectStateDefinitionVersion:"0.4.0"},Yc=aS;async function oS(i,a,c){await qy(0),i.transaction(({drafts:d})=>{var S;const A=a.address.projectId;d.ephemeral.coreByProject[A]={lastExportedObject:null,loadingState:{type:"loading"}},d.ahistoric.coreByProject[A]={ahistoricStuff:""};function L(){d.ephemeral.coreByProject[A].loadingState={type:"loaded"},d.historic.coreByProject[A]={sheetsById:{},definitionVersion:Yc.currentProjectStateDefinitionVersion,revisionHistory:[]}}function H(_e){d.ephemeral.coreByProject[A].loadingState={type:"loaded"},d.historic.coreByProject[A]=_e}function q(){d.ephemeral.coreByProject[A].loadingState={type:"loaded"}}function ee(_e){d.ephemeral.coreByProject[A].loadingState={type:"browserStateIsNotBasedOnDiskState",onDiskState:_e}}const he=(S=Yy(d.historic))==null?void 0:S.coreByProject[a.address.projectId];he?c&&he.revisionHistory.indexOf(c.revisionHistory[0])==-1?ee(c):q():c?H(c):L()})}function xd(){}function yd(i){var a,c;const d=(a=i==null?void 0:i.logging)!=null&&a.internal?(c=i.logging.min)!=null?c:256:1/0,S=d<=128,A=d<=512,L=Hf(void 0,{_debug:S?console.debug.bind(console,"_coreLogger(TheatreInternalLogger) debug"):xd,_error:A?console.error.bind(console,"_coreLogger(TheatreInternalLogger) error"):xd});if(i){const{logger:H,logging:q}=i;H&&L.configureLogger(H),q?L.configureLogging(q):L.configureLogging({dev:!1})}return L.getLogger().named("Theatre")}var cS=class{constructor(i,a={},c){this.config=a,this.publicApi=c,T(this,"pointers"),T(this,"_pointerProxies"),T(this,"address"),T(this,"_studioReadyDeferred"),T(this,"_assetStorageReadyDeferred"),T(this,"_readyPromise"),T(this,"_sheetTemplates",new cd.Atom({})),T(this,"sheetTemplatesP",this._sheetTemplates.pointer),T(this,"_studio"),T(this,"assetStorage"),T(this,"type","Theatre_Project"),T(this,"_logger");var d;this._logger=yd({logging:{dev:!0}}).named("Project",i),this._logger.traceDev("creating project"),this.address={projectId:i};const S=new cd.Atom({ahistoric:{ahistoricStuff:""},historic:(d=a.state)!=null?d:{sheetsById:{},definitionVersion:Yc.currentProjectStateDefinitionVersion,revisionHistory:[]},ephemeral:{loadingState:{type:"loaded"},lastExportedObject:null}});this._assetStorageReadyDeferred=Ci(),this.assetStorage={getAssetUrl:A=>{var L;return"".concat((L=a.assets)==null?void 0:L.baseUrl,"/").concat(A)},createAsset:()=>{throw new Error("Please wait for Project.ready to use assets.")}},this._pointerProxies={historic:new Ic.PointerProxy(S.pointer.historic),ahistoric:new Ic.PointerProxy(S.pointer.ahistoric),ephemeral:new Ic.PointerProxy(S.pointer.ephemeral)},this.pointers={historic:this._pointerProxies.historic.pointer,ahistoric:this._pointerProxies.ahistoric.pointer,ephemeral:this._pointerProxies.ephemeral.pointer},re.add(i,this),this._studioReadyDeferred=Ci(),this._readyPromise=Promise.all([this._studioReadyDeferred.promise,this._assetStorageReadyDeferred.promise]).then(()=>{}),a.state?setTimeout(()=>{this._studio||(this._studioReadyDeferred.resolve(void 0),this._assetStorageReadyDeferred.resolve(void 0),this._logger._trace("ready deferred resolved with no state"))},0):typeof window>"u"?console.error('Argument config.state in Theatre.getProject("'.concat(i,'", config) is empty. ')+"You can safely ignore this message if you're developing a Next.js/Remix project in development mode. But if you are shipping to your end-users, then you need to set config.state, otherwise your project's state will be empty and nothing will animate. Learn more at https://www.theatrejs.com/docs/latest/manual/projects#state"):setTimeout(()=>{if(!this._studio)throw new Error('Argument config.state in Theatre.getProject("'.concat(i,'", config) is empty. This is fine ')+"while you are using @theatre/core along with @theatre/studio. But since @theatre/studio "+'is not loaded, the state of project "'.concat(i,`" will be empty.

`)+`To fix this, you need to add @theatre/studio into the bundle and export the project's state. Learn how to do that at https://www.theatrejs.com/docs/latest/manual/projects#state
`)},1e3)}attachToStudio(i){if(this._studio){if(this._studio!==i)throw new Error("Project ".concat(this.address.projectId," is already attached to studio ").concat(this._studio.address.studioId));console.warn("Project ".concat(this.address.projectId," is already attached to studio ").concat(this._studio.address.studioId));return}this._studio=i,i.initialized.then(async()=>{var a;await oS(i,this,this.config.state),this._pointerProxies.historic.setPointer(i.atomP.historic.coreByProject[this.address.projectId]),this._pointerProxies.ahistoric.setPointer(i.atomP.ahistoric.coreByProject[this.address.projectId]),this._pointerProxies.ephemeral.setPointer(i.atomP.ephemeral.coreByProject[this.address.projectId]),await i.createAssetStorage(this,(a=this.config.assets)==null?void 0:a.baseUrl).then(c=>{this.assetStorage=c,this._assetStorageReadyDeferred.resolve(void 0)}),this._studioReadyDeferred.resolve(void 0)}).catch(a=>{throw console.error(a),a})}get isAttachedToStudio(){return!!this._studio}get ready(){return this._readyPromise}isReady(){return this._studioReadyDeferred.status==="resolved"&&this._assetStorageReadyDeferred.status==="resolved"}getOrCreateSheet(i,a="default"){let c=this._sheetTemplates.get()[i];return c||(c=new jy(this,i),this._sheetTemplates.reduce(d=>b(x({},d),{[i]:c}))),c.getInstance(a)}},lS=class{get type(){return"Theatre_Project_PublicAPI"}constructor(i,a={}){me(this,new cS(i,a,this))}get ready(){return K(this).ready}get isReady(){return K(this).isReady()}get address(){return x({},K(this).address)}getAssetUrl(i){if(!this.isReady){console.error("Calling `project.getAssetUrl()` before `project.ready` is resolved, will always return `undefined`. Either use `project.ready.then(() => project.getAssetUrl())` or `await project.ready` before calling `project.getAssetUrl()`.");return}return i.id?K(this).assetStorage.getAssetUrl(i.id):void 0}sheet(i,a="default"){const c=Ra(i);return K(this).getOrCreateSheet(c,a).publicApi}};U(W());var Sd=qt(),Kc=qt();function Md(i,a={}){const c=re.get(i);if(c)return c.publicApi;const S=yd().named("Project",i);return a.state?(fS(i,a.state),S._debug("deep validated config.state on disk")):S._debug("no config.state"),new lS(i,a)}var uS=(i,a)=>{if(Array.isArray(a)||a==null||a.definitionVersion!==Yc.currentProjectStateDefinitionVersion)throw new Ds("Error validating conf.state in Theatre.getProject(".concat(JSON.stringify(i),", conf). The state seems to be formatted in a way that is unreadable to Theatre.js. Read more at https://www.theatrejs.com/docs/latest/manual/projects#state"))},fS=(i,a)=>{uS(i,a)};function $c(i,a,c){const d=c?K(c).ticker:Qf();if((0,Sd.isPointer)(i))return(0,Kc.pointerToPrism)(i).onChange(d,a,!0);if((0,Kc.isPrism)(i))return i.onChange(d,a,!0);throw new Error("Called onChange(p) where p is neither a pointer nor a prism.")}function bd(i){if((0,Sd.isPointer)(i))return(0,Kc.pointerToPrism)(i).getValue();throw new Error("Called val(p) where p is not a pointer.")}var dS=class{constructor(){T(this,"_studio")}get type(){return"Theatre_CoreBundle"}get version(){return"0.7.2"}getBitsForStudio(i,a){if(this._studio)throw new Error("@theatre/core is already attached to @theatre/studio");this._studio=i;const c={projectsP:re.atom.pointer.projects,privateAPI:K,coreExports:w,getCoreRafDriver:Jf};a(c)}};hS();function hS(){if(typeof window>"u")return;const i=window[wc];if(typeof i<"u")throw typeof i=="object"&&i&&typeof i.version=="string"?new Error(`It seems that the module '@theatre/core' is loaded more than once. This could have two possible causes:
1. You might have two separate versions of Theatre.js in node_modules.
2. Or this might be a bundling misconfiguration, in case you're using a bundler like Webpack/ESBuild/Rollup.

Note that it **is okay** to import '@theatre/core' multiple times. But those imports should point to the same module.`):new Error("The variable window.".concat(wc," seems to be already set by a module other than @theatre/core."));const a=new dS;window[wc]=a;const c=window[oy];c&&c!==null&&c.type==="Theatre_StudioBundle"&&c.registerCoreBundle(a)}/*! Bundled license information:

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
		*/})(Gs,Gs.exports)),Gs.exports}var Ft=Pw();const Rw={"Resume Scene":{staticOverrides:{byObject:{}},sequence:{subUnitsPerUnit:30,length:5,type:"PositionalSequence",tracksByObject:{}}}},Dw="0.4.0",Iw=["theatre-resume-initial-state"],Lw={sheetsById:Rw,definitionVersion:Dw,revisionHistory:Iw},ao={coreCount:5e4,discCount:1e5,coreRadiusMin:9.5,coreRadiusRange:.5,discInnerRadius:10,discOuterRadius:40,discHeight:2,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1,colorInner:{r:227/255,g:155/255,b:0,a:1},colorOuter:{r:100/255,g:50/255,b:1,a:1},opacity:1},xu=[{id:"hero",label:"Engineer identity",camera:{x:.2,y:.45,z:7.4,rotationY:.03,lookAtX:.16,lookAtY:.08,lookAtZ:0},object:{accent:"#e9d8ad"},atmosphere:{backgroundMix:.42,vignette:.72,lineOpacity:.24,grain:.018},motion:{flowSpeed:.42,cameraDamping:.08,transitionWeight:.18},galaxy:{...ao,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1}},{id:"skills",label:"Skill system",camera:{x:-.55,y:.7,z:7.1,rotationY:-.08,lookAtX:.1,lookAtY:.12,lookAtZ:0},object:{accent:"#7f95ad"},atmosphere:{backgroundMix:.5,vignette:.76,lineOpacity:.28,grain:.02},motion:{flowSpeed:.48,cameraDamping:.085,transitionWeight:.22},galaxy:{...ao,particleScale:.27,pointScale:.92,discTilt:-.035,timeScale:.86,direction:-1,colorInner:{r:238/255,g:204/255,b:128/255,a:1},colorOuter:{r:127/255,g:149/255,b:173/255,a:1},opacity:.92}},{id:"projects",label:"Project focus",camera:{x:.55,y:.2,z:6.7,rotationY:.11,lookAtX:.24,lookAtY:-.02,lookAtZ:0},object:{accent:"#c9b88f"},atmosphere:{backgroundMix:.58,vignette:.78,lineOpacity:.32,grain:.022},motion:{flowSpeed:.54,cameraDamping:.09,transitionWeight:.28},galaxy:{...ao,particleScale:.31,pointScale:1.1,discTilt:.045,timeScale:1.12,direction:1,discOuterRadius:42,colorInner:{r:227/255,g:155/255,b:0,a:1},colorOuter:{r:120/255,g:72/255,b:255/255,a:1},opacity:1}},{id:"experience",label:"Delivery timeline",camera:{x:-.25,y:.82,z:7.25,rotationY:-.04,lookAtX:.1,lookAtY:.16,lookAtZ:0},object:{accent:"#d6c6a1"},atmosphere:{backgroundMix:.46,vignette:.74,lineOpacity:.26,grain:.018},motion:{flowSpeed:.4,cameraDamping:.078,transitionWeight:.2},galaxy:{...ao,particleScale:.26,pointScale:.86,discTilt:-.02,timeScale:.74,direction:1,discHeight:1.7,colorInner:{r:214/255,g:198/255,b:161/255,a:1},colorOuter:{r:92/255,g:105/255,b:154/255,a:1},opacity:.9}}];function Uw(r){return xu.find(e=>e.id===r)??xu[0]}function Ow(r,e){const n=Ft.getProject("Theatre Resume",{state:Lw}).sheet("Single Stage Resume Scene"),s=n.object("Camera",{x:r.camera.position.x,y:r.camera.position.y,z:r.camera.position.z,rotationY:r.camera.rotation.y,lookAtX:.16,lookAtY:.08,lookAtZ:0}),o=n.object("Stage Atmosphere",{backgroundMix:Ft.types.number(.42,{range:[0,1]}),vignette:Ft.types.number(.72,{range:[.3,1]}),lineOpacity:Ft.types.number(.24,{range:[0,.6]}),grain:Ft.types.number(.018,{range:[0,.04]}),accent:Ft.types.rgba({r:233/255,g:216/255,b:173/255,a:1})}),l=n.object("Stage Motion",{flowSpeed:Ft.types.number(.42,{range:[.12,.9]}),cameraDamping:Ft.types.number(.08,{range:[.04,.16]}),transitionWeight:Ft.types.number(.18,{range:[0,.5]})}),u=n.object("Stage Galaxy",{particleScale:Ft.types.number(.28,{range:[.14,.5]}),pointScale:Ft.types.number(1,{range:[.2,2.4]}),discTilt:Ft.types.number(0,{range:[-.32,.32]}),timeScale:Ft.types.number(1,{range:[0,2.4]}),direction:Ft.types.number(1,{range:[-1,1]}),opacity:Ft.types.number(1,{range:[.18,1.6]}),coreCount:Ft.types.number(5e4,{range:[1e3,15e4]}),discCount:Ft.types.number(1e5,{range:[1e3,25e4]}),coreRadiusMin:Ft.types.number(9.5,{range:[.1,30]}),coreRadiusRange:Ft.types.number(.5,{range:[.1,20]}),discInnerRadius:Ft.types.number(10,{range:[.1,80]}),discOuterRadius:Ft.types.number(40,{range:[.2,120]}),discHeight:Ft.types.number(2,{range:[.01,20]}),colorInner:Ft.types.rgba({r:227/255,g:155/255,b:0,a:1}),colorOuter:Ft.types.rgba({r:100/255,g:50/255,b:1,a:1})});return s.onValuesChange(h=>{r.setCameraTarget(h)}),o.onValuesChange(h=>{r.setAtmosphere(h)}),l.onValuesChange(h=>{r.setMotion(h)}),u.onValuesChange(h=>{r.setGalaxy(h)}),{sheet:n,applySection:(h,m=!1)=>{const g=Uw(h),v=new ht(g.object.accent),x={...g.camera},b={...g.atmosphere,accent:Fw(g.object.accent)},C={...g.motion},y={...g.galaxy};s.initialValue=x,o.initialValue=b,l.initialValue=C,u.initialValue=y,r.pointLight.color=v,r.keyLight.color=v,r.setCameraTarget(x,m),r.setAtmosphere(b),r.setMotion(C),r.setGalaxy(y),n.sequence.position=Nw(h)},setSequencePosition(h){n.sequence.position=h}}}function Nw(r){const e=xu.findIndex(t=>t.id===r);return Math.max(e,0)}function Fw(r){const e=new ht(r);return{r:e.r,g:e.g,b:e.b,a:1}}const Ph={core:5e4,disc:1e5},vn={coreCount:Ph.core,discCount:Ph.disc,coreRadiusMin:9.5,coreRadiusRange:.5,discInnerRadius:10,discOuterRadius:40,discHeight:2,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1,colorInner:{r:227/255,g:155/255,b:0,a:1},colorOuter:{r:100/255,g:50/255,b:1,a:1},opacity:1},Bw=`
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
`,zw=`
  varying vec3 vColor;

  uniform float uOpacity;

  void main() {
    float d = length(gl_PointCoord.xy - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.1, d) * uOpacity);
  }
`;function kw(r={}){const e=Du(r),t=hp(e),n=new Jn({vertexShader:Bw,fragmentShader:zw,uniforms:{uTime:{value:0},uPointScale:{value:vn.pointScale},uDirection:{value:vn.direction},uColorInner:{value:Dh(vn.colorInner)},uColorOuter:{value:Dh(vn.colorOuter)},uOpacity:{value:vn.opacity}},transparent:!0,blending:Rl,depthWrite:!1,depthTest:!1}),s=new FM(t,n);return s.rotation.order="ZYX",s.rotation.z=.2,s.position.set(0,-.06,-7.2),s.scale.setScalar(vn.particleScale),{points:s,material:n,geometry:t}}function hp(r={}){const{coreCount:e,discCount:t,coreRadiusMin:n,coreRadiusRange:s,discInnerRadius:o,discOuterRadius:l,discHeight:u}=Du(r),f=new Si,h=e+t,m=new Float32Array(h*3),g=new Float32Array(h),v=new Float32Array(h*4),x=new X;for(let b=0;b<h;b+=1){const C=Math.random()*Math.PI*2,y=Math.acos(Math.random()*2-1),p=(Math.random()*.9+.1)*Math.PI*.1,U=Math.random()*.9+.1,I=b*3,T=b*4;if(v[T]=C,v[T+1]=y,v[T+2]=p,v[T+3]=U,g[b]=Math.random()*1.5+.5,b<e){const B=Math.random()*s+n;x.randomDirection().multiplyScalar(B),m[I]=x.x,m[I+1]=x.y,m[I+2]=x.z;continue}const j=Math.pow(Math.random(),1.5),F=Math.sqrt(l*l*j+(1-j)*o*o);x.setFromCylindricalCoords(F,Math.random()*2*Math.PI,(Math.random()-.5)*u),m[I]=x.x,m[I+1]=x.y,m[I+2]=x.z}return f.setAttribute("position",new In(m,3)),f.setAttribute("aSize",new In(g,1)),f.setAttribute("aShift",new In(v,4)),f}function Rh(r){const e=Du(r);return[e.coreCount,e.discCount,e.coreRadiusMin,e.coreRadiusRange,e.discInnerRadius,e.discOuterRadius,e.discHeight].join(":")}function Du(r){return{coreCount:Ih(r.coreCount??vn.coreCount,0,15e4),discCount:Ih(r.discCount??vn.discCount,0,25e4),coreRadiusMin:ts(r.coreRadiusMin??vn.coreRadiusMin,.1,30),coreRadiusRange:ts(r.coreRadiusRange??vn.coreRadiusRange,.1,20),discInnerRadius:ts(r.discInnerRadius??vn.discInnerRadius,.1,80),discOuterRadius:ts(r.discOuterRadius??vn.discOuterRadius,.2,120),discHeight:ts(r.discHeight??vn.discHeight,.01,20)}}function Dh(r){return yu(new ht,r)}function yu(r,e){return r.setRGB(e.r,e.g,e.b,Rn)}function ts(r,e,t){return Math.min(Math.max(r,e),t)}function Ih(r,e,t){return Math.round(ts(r,e,t))}const Vw={key:0,class:"scene-fallback"},Hw=pS({__name:"SceneCanvas",props:{activeSection:{},sequencePosition:{},reducedMotion:{type:Boolean}},setup(r){const e=r,t=wd(null),n=wd(!1);let s,o,l,u,f,h,m,g,v=0,x,b;const C={x:.2,y:.45,z:7.4,rotationY:.03,lookAtX:.16,lookAtY:.08,lookAtZ:0},y={backgroundMix:.42,vignette:.72,lineOpacity:.24,grain:.018,accent:{r:233/255,g:216/255,b:173/255,a:1}},p={flowSpeed:.42,cameraDamping:.08,transitionWeight:.18},U={...vn,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1},I=new X(.16,.08,0),T=new X(0,-.06,-7.2),j=new X,F=new X,B=[],W=[],R=[];let w=Rh(U);mS(()=>{if(t.value)try{z(t.value),J()}catch(de){n.value=!0,console.error("WebGL scene unavailable:",de)}}),Td(()=>e.activeSection,de=>{x==null||x(de,e.reducedMotion)}),Td(()=>e.sequencePosition,de=>{b==null||b(de)}),_S(()=>{cancelAnimationFrame(v),window.removeEventListener("resize",xe),s==null||s.dispose(),B.forEach(Fe),W.forEach(de=>de.dispose()),R.forEach(de=>de.dispose()),s!=null&&s.domElement.parentElement&&s.domElement.parentElement.removeChild(s.domElement)});function z(de){o=new LM,o.background=new ht("#050608"),l=new Dn(42,de.clientWidth/de.clientHeight,.1,60),l.position.set(C.x,C.y,C.z),l.lookAt(I),s=new Cw({antialias:!0,alpha:!1,powerPreference:"high-performance"}),s.setPixelRatio(Math.min(window.devicePixelRatio,1.45)),s.setSize(de.clientWidth,de.clientHeight),s.setClearColor("#050608",1),de.appendChild(s.domElement);const Ge=new WM("#f7f3ec",.58);m=new GM("#e9d8ad",2.1),m.position.set(-3.5,4.5,5.2),h=new VM("#e9d8ad",18,18),h.position.set(2.8,2.2,3.8);const ie=ae(),le=kw();u=le.points,f=le.material,W.push(le.geometry),R.push(le.material),o.add(ie,Ge,m,h,u);const Re=Ow({camera:l,pointLight:h,keyLight:m,setCameraTarget:re,setAtmosphere:fe,setMotion:K,setGalaxy:me});x=Re.applySection,b=Re.setSequencePosition,x(e.activeSection,!0),b(e.sequencePosition),window.addEventListener("resize",xe)}function ae(){g=new Jn({depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0},uResolution:{value:[window.innerWidth,window.innerHeight]},uAccent:{value:new ht("#e9d8ad")},uBackgroundMix:{value:y.backgroundMix},uVignette:{value:y.vignette},uLineOpacity:{value:y.lineOpacity},uGrain:{value:y.grain},uFlowSpeed:{value:p.flowSpeed}},vertexShader:`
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
    `});const de=new Zn(new Zs(2,2),g);return de.frustumCulled=!1,B.push(de),de}function J(){var ie,le;if(v=requestAnimationFrame(J),!s||!o||!l)return;const de=performance.now()*.001,Ge=e.reducedMotion?1:p.cameraDamping;if(j.set(C.x,C.y,C.z),l.position.lerp(j,Ge),l.rotation.y+=(C.rotationY-l.rotation.y)*Ge,I.set(C.lookAtX,C.lookAtY,C.lookAtZ),l.lookAt(I),u&&f){te(),u.position.lerp(T,Ge);const Re=U.particleScale;F.set(Re,Re,Re),u.scale.lerp(F,Ge),u.rotation.x=Se(U.discTilt,-.32,.32),u.rotation.y=de*.01*U.direction,u.rotation.z=.2,f.uniforms.uTime.value=e.reducedMotion?0:de*U.timeScale,f.uniforms.uPointScale.value=U.pointScale,f.uniforms.uDirection.value=U.direction,yu(f.uniforms.uColorInner.value,U.colorInner),yu(f.uniforms.uColorOuter.value,U.colorOuter),f.uniforms.uOpacity.value=U.opacity}g&&(g.uniforms.uTime.value=e.reducedMotion?0:de,g.uniforms.uResolution.value=[((ie=t.value)==null?void 0:ie.clientWidth)??window.innerWidth,((le=t.value)==null?void 0:le.clientHeight)??window.innerHeight],g.uniforms.uFlowSpeed.value=p.flowSpeed),s.render(o,l)}function re(de,Ge=!1){Object.assign(C,de),Ge&&l&&(l.position.set(de.x,de.y,de.z),l.rotation.y=de.rotationY)}function fe(de){Object.assign(y,de);const Ge=new ht(de.accent.r,de.accent.g,de.accent.b);g&&(g.uniforms.uAccent.value=Ge,g.uniforms.uBackgroundMix.value=de.backgroundMix,g.uniforms.uVignette.value=de.vignette,g.uniforms.uLineOpacity.value=de.lineOpacity,g.uniforms.uGrain.value=de.grain)}function K(de){Object.assign(p,de)}function me(de){Object.assign(U,de)}function te(){if(!u)return;const de=Rh(U);if(de===w)return;const Ge=u.geometry,ie=hp(U);u.geometry=ie,w=de;const le=W.indexOf(Ge);le>=0&&W.splice(le,1),Ge.dispose(),W.push(ie)}function xe(){if(!t.value||!s||!l)return;const{clientWidth:de,clientHeight:Ge}=t.value;l.aspect=de/Ge,l.updateProjectionMatrix(),s.setSize(de,Ge)}function Se(de,Ge,ie){return Math.min(Math.max(de,Ge),ie)}function Fe(de){de.geometry.dispose();const Ge=de.material;if(Array.isArray(Ge)){Ge.forEach(ie=>ie.dispose());return}Ge.dispose()}return(de,Ge)=>(Ed(),Ad("div",{ref_key:"canvasHost",ref:t,class:"scene-canvas","aria-hidden":"true"},[n.value?(Ed(),Ad("div",Vw)):gS("",!0)],512))}}),Gw=(r,e)=>{const t=r.__vccOpts||r;for(const[n,s]of e)t[n]=s;return t},jw=Gw(Hw,[["__scopeId","data-v-a8621bf1"]]);export{jw as default};
