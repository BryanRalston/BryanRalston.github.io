var Ld=Object.defineProperty;var Id=(i,t,e)=>t in i?Ld(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var it=(i,t,e)=>Id(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();let Fs=null,gu=!1;function xu(){if(gu)return null;if(!Fs){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Fs=new i}return Fs.state==="suspended"&&Fs.resume(),Fs}function pc(i){gu=i}function Ie(){xu()}function Ct(i,t,e,n,s=0){const r=xu();if(!r)return;const a=r.createOscillator(),o=r.createGain();a.type=e,a.frequency.setValueAtTime(i,r.currentTime),s&&a.frequency.exponentialRampToValueAtTime(Math.max(40,i+s),r.currentTime+t),o.gain.setValueAtTime(n,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),a.connect(o),o.connect(r.destination),a.start(),a.stop(r.currentTime+t)}const te={click(){Ct(520,.06,"triangle",.04)},jump(){Ct(280,.1,"square",.035,240),Ct(540,.12,"triangle",.025,90)},doubleJump(){Ct(420,.09,"square",.032,280),Ct(760,.14,"triangle",.028,160),Ct(1040,.1,"sine",.02,80)},land(){Ct(150,.08,"triangle",.03,-40)},slash(){Ct(240,.12,"sawtooth",.028,460),Ct(720,.08,"triangle",.02,-220)},hit(){Ct(880,.07,"square",.03),Ct(1320,.1,"triangle",.022,-380)},cash(){Ct(880,.07,"sine",.04),Ct(1174,.1,"triangle",.03),Ct(1568,.14,"sine",.025)},drop(){Ct(640,.05,"square",.018)},build(){Ct(320,.08,"square",.03),Ct(520,.12,"triangle",.03),Ct(760,.16,"sine",.025)},deny(){Ct(180,.14,"sawtooth",.03,-40)},coin(){Ct(980,.08,"sine",.035),Ct(1480,.12,"triangle",.025)},ride(){Ct(360,.1,"triangle",.03,180),Ct(620,.14,"sine",.024,90)},clang(){Ct(180,.08,"square",.03,-40),Ct(920,.1,"triangle",.028,-280),Ct(1480,.07,"sawtooth",.016,-400)},zap(){Ct(740,.08,"sawtooth",.026,420),Ct(1240,.1,"square",.018,-360)},burst(){Ct(220,.12,"square",.03,-80),Ct(540,.16,"triangle",.024,180),Ct(980,.12,"sine",.02,-120)},goal(){Ct(523,.1,"triangle",.035),Ct(659,.12,"sine",.03),Ct(784,.16,"triangle",.028),Ct(1046,.22,"sine",.024)},firework(){Ct(180,.08,"sawtooth",.028,520),Ct(640,.16,"triangle",.022,-280),Ct(1200,.2,"sine",.016,-500)},hurt(){Ct(160,.1,"sawtooth",.034,-50),Ct(90,.16,"square",.022,-20)},smash(){Ct(70,.18,"square",.04,-20),Ct(140,.12,"sawtooth",.026,-40)},laser(){Ct(980,.16,"sawtooth",.028,-420),Ct(420,.2,"triangle",.02,-80)},ko(){Ct(320,.16,"triangle",.03,-80),Ct(180,.28,"sine",.026,-60)},grumble(){Ct(140,.12,"sawtooth",.028,-30),Ct(210,.16,"triangle",.02,-50)},bonk(){Ct(190,.08,"square",.032,-40),Ct(320,.1,"triangle",.022,-80)},shove(){Ct(240,.08,"triangle",.026,80),Ct(160,.1,"square",.02,-40)},stomp(){Ct(80,.16,"square",.038,-18),Ct(150,.12,"triangle",.024,-30)},tantrum(){Ct(90,.2,"sawtooth",.034,-24),Ct(180,.18,"square",.022,40),Ct(260,.14,"triangle",.018,-60)},checkpoint(){Ct(660,.08,"triangle",.03),Ct(880,.12,"sine",.026),Ct(1174,.16,"triangle",.022)},bounce(){Ct(220,.08,"square",.03,180),Ct(520,.12,"triangle",.024,140)}},Mr="roblox-park-tycoon-v1",Dd=22,bi=[{id:"dropper1",label:"Buy Dropper 1",shortName:"Dropper 1",price:46,requires:[],x:-44,z:22,kind:"income"},{id:"carousel",label:"Buy Carousel",shortName:"Carousel",price:165,requires:[],x:20,z:4,kind:"ride"},{id:"obby",label:"Buy Parkour Obby",shortName:"Parkour Obby",price:90,requires:[],x:62,z:28,kind:"park"},{id:"ferris",label:"Buy Ferris Wheel",shortName:"Ferris Wheel",price:480,requires:["carousel"],x:46,z:-24,kind:"ride"},{id:"burger",label:"Buy Burger Diner",shortName:"Burger Diner",price:155,requires:["dropper1"],x:18,z:28,kind:"food"},{id:"bumpers",label:"Buy Bumper Cars",shortName:"Bumper Cars",price:340,requires:["carousel"],x:-22,z:32,kind:"ride"},{id:"upgrader",label:"Buy Upgrader",shortName:"Upgrader",price:230,requires:["dropper1"],x:-54,z:22,kind:"income"},{id:"dropper2",label:"Buy Dropper 2",shortName:"Dropper 2",price:360,requires:["dropper1"],x:-64,z:22,kind:"income"},{id:"hqfloor",label:"Buy Collector House Floor",shortName:"House Floor",price:150,requires:["dropper1"],x:-34,z:18,kind:"income"},{id:"hqwalls",label:"Buy House Walls & Windows",shortName:"House Walls",price:270,requires:["hqfloor"],x:-34,z:13,kind:"income"},{id:"hqarch",label:"Buy Laser Entrance Arch",shortName:"Laser Arch",price:390,requires:["hqwalls"],x:-34,z:8,kind:"income"},{id:"hqroof",label:"Buy Roof & PARK HQ Sign",shortName:"PARK HQ Roof",price:540,requires:["hqarch"],x:-34,z:3,kind:"income"},{id:"icecream",label:"Buy Ice Cream Parlor",shortName:"Ice Cream Parlor",price:310,requires:["burger"],x:30,z:28,kind:"food"},{id:"gate",label:"Buy Entrance Lights",shortName:"Entrance Lights",price:280,requires:["carousel"],x:0,z:70,kind:"park"},{id:"pirate",label:"Buy Pirate Ship",shortName:"Pirate Ship",price:740,requires:["ferris"],x:52,z:16,kind:"ride"},{id:"coaster",label:"Buy Roller Coaster",shortName:"Roller Coaster",price:1450,requires:["ferris"],x:-28,z:-36,kind:"ride"},{id:"droptower",label:"Buy Sky Drop",shortName:"Sky Drop",price:1980,requires:["coaster"],x:8,z:-40,kind:"ride"},{id:"teacups",label:"Buy Spinning Teacups",shortName:"Spinning Teacups",price:290,requires:["carousel"],x:-28,z:-4,kind:"ride"},{id:"flume",label:"Buy Log Flume",shortName:"Log Flume",price:880,requires:["teacups"],x:-54,z:2,kind:"ride"},{id:"swinger",label:"Buy Wave Swinger",shortName:"Wave Swinger",price:1020,requires:["flume"],x:32,z:-50,kind:"ride"},{id:"vip",label:"Buy VIP Tower",shortName:"VIP Tower",price:2650,requires:["droptower"],x:-62,z:-28,kind:"park"}],ka={carousel:"Carousel",ferris:"Ferris Wheel",pirate:"Pirate Ship",coaster:"Roller Coaster",droptower:"Sky Drop",bumpers:"Bumper Cars",teacups:"Spinning Teacups",flume:"Log Flume",swinger:"Wave Swinger"},Sl=[{id:"wood",name:"Wooden Sword",price:55,damage:1,reach:6.2,color:12880442,trail:16769187,blurb:"A starter blade for balloons, crates, and troublemakers."},{id:"linked",name:"Classic Linked Sword",price:280,damage:2,reach:6.8,color:12107980,trail:15265528,blurb:"The classic linked blade with a wider slash."},{id:"neon",name:"Neon Laser Blade",price:920,damage:3,reach:7.4,color:3798015,trail:8058879,blurb:"A glowing cyan edge that cuts clean through bonus targets."},{id:"crown",name:"Golden Crown Blade",price:2280,damage:4,reach:8,color:16765514,trail:16773544,blurb:"A royal gold sword with a heavy, rewarding swing."},{id:"rainbow",name:"Rainbow Hyperblade",price:5400,damage:6,reach:8.8,color:16732120,trail:16777215,blurb:"The top blade. Huge reach, huge payouts."}],Nd=[{id:"wood",x:24,z:44},{id:"linked",x:30,z:44},{id:"neon",x:36,z:44},{id:"crown",x:24,z:38},{id:"rainbow",x:36,z:38}];function Xe(i){const t=bi.find(e=>e.id===i);if(!t)throw new Error(`Missing unlock ${i}`);return t}function Xn(i){const t=Sl.find(e=>e.id===i);if(!t)throw new Error(`Missing sword ${i}`);return t}function pa(i){return bi.some(t=>t.id===i)}function mc(i){return Sl.some(t=>t.id===i)}function gc(i){return i==="carousel"||i==="ferris"||i==="pirate"||i==="coaster"||i==="droptower"||i==="bumpers"||i==="teacups"||i==="flume"||i==="swinger"}const Ro=[{id:"collect",label:"Collect Cash",hint:"Walk onto the green collector pad.",reward:16},{id:"firstRide",label:"Build First Ride",hint:"Build the Carousel from the Build menu.",reward:24},{id:"robots",label:"Defeat 3 Angry Customers",hint:"Buy a sword and send grumpy guests packing, or grow a 4★ park.",reward:32},{id:"ride",label:"Ride an Attraction",hint:"Walk to a blue Board pad and tap Ride.",reward:26},{id:"sword",label:"Unlock a Sword Upgrade",hint:"Buy a stronger blade from the Sword Shop.",reward:34},{id:"attractions",label:"Build 4 Attractions",hint:"Keep building rides from the Build menu.",reward:55},{id:"boss",label:"Defeat the Mega Critic Boss",hint:"A Mega Critic Boss shows up while the park is under 4 stars.",reward:85},{id:"stars",label:"Reach 5-Star Park",hint:"Build rides, food, and HQ, and keep 20 happy guests.",reward:120}];function Ud(i){return Ro.some(t=>t.id===i)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yl="188",Fd=0,xc=1,Od=2,ra=1,_u=2,Qs=3,Zi=0,rn=1,Ke=2,ws=0,tr=1,ar=2,_c=3,vc=4,zd=5,ys=100,Bd=101,kd=102,Gd=103,Hd=104,Vd=200,Wd=201,Xd=202,qd=203,vu=204,Mu=205,Yd=206,Zd=207,$d=208,Kd=209,Jd=210,Qd=211,jd=212,tf=213,ef=214,Co=0,Po=1,Lo=2,or=3,Io=4,Do=5,No=6,Uo=7,bl=0,nf=1,sf=2,ui=0,Su=1,yu=2,bu=3,wl=4,wu=5,Eu=6,Tu=7,Au=300,Li=301,$i=302,aa=303,oa=304,Gn=1e3,Fn=1001,Fo=1002,Le=1003,Ga=1004,Mc=1005,hn=1006,rf=1007,Ts=1008,_n=1009,Ru=1010,Cu=1011,lr=1012,El=1013,ti=1014,An=1015,ei=1016,Tl=1017,Al=1018,As=1020,Pu=35902,Lu=35899,Iu=1021,Du=1022,Qn=1023,fi=1026,li=1027,Rl=1028,Cl=1029,Ki=1030,Pl=1031,Ll=1033,la=33776,ca=33777,ha=33778,ua=33779,Oo=35840,zo=35841,Bo=35842,ko=35843,Go=36196,Ho=37492,Vo=37496,Wo=37488,Xo=37489,ma=37490,qo=37491,Yo=37808,Zo=37809,$o=37810,Ko=37811,Jo=37812,Qo=37813,jo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,ga=36285,dl=36286,af=3200,xa=0,of=1,Ei="",Ne="srgb",_a="srgb-linear",va="linear",pe="srgb",Ha=7680,lf=519,cf=512,hf=513,uf=514,Nu=515,df=516,ff=517,Uu=518,Fu=519,Ou=35044,Sc="300 es",On=2e3,cr=2001;function pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){const i=Ma("canvas");return i.style.display="block",i}const yc={};function Sa(...i){const t="THREE."+i.shift();console.log(t,...i)}function zu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=zu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=zu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){const t=i.join(" ");t in yc||(yc[t]=!0,Ht(...i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const xf={[Co]:Co,[Lo]:No,[Io]:Io,[or]:Do,[Po]:Po,[No]:Lo,[Uo]:Uo,[Do]:or};class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const er=Math.PI/180,hr=180/Math.PI;function Di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Il(i,t){return(i%t+t)%t}function _f(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vf(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function Mf(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function Sf(i,t=1){return t-Math.abs(Il(i,t*2)-t)}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ef(i,t){return i+Math.random()*(t-i)}function Tf(i){return i*(.5-Math.random())}function Af(i){i!==void 0&&(bc=i);let t=bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rf(i){return i*er}function Cf(i){return i*hr}function Pf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ya(i){return Math.pow(2,Math.floor(Math.log2(i)))}function If(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Da(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Da(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Da(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Yi={DEG2RAD:er,RAD2DEG:hr,generateUUID:Di,clamp:Kt,euclideanModulo:Il,mapLinear:_f,inverseLerp:vf,lerp:nr,damp:Mf,pingpong:Sf,smoothstep:yf,smootherstep:bf,randInt:wf,randFloat:Ef,randFloatSpread:Tf,seededRandom:Af,degToRad:Rf,radToDeg:Cf,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:ya,setQuaternionFromProperEuler:If,normalize:Nl,denormalize:Dl},jl=class jl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jl.prototype.isVector2=!0;let gt=jl;class Is{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==g){let p=c*u+l*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){const M=Math.acos(p),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,c=c*m+u*o,l=l*m+f*o,h=h*m+g*o,d=d*m+_*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+g*o,d=d*m+_*o;const M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-o*f,t[e+2]=l*g+h*f+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tc=class tc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;let P=tc;const Va=new P,wc=new Is,ec=class ec{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],T=s[4],w=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*M+c*A,r[3]=a*p+o*T+c*b,r[6]=a*m+o*w+c*x,r[1]=l*_+h*M+d*A,r[4]=l*p+h*T+d*b,r[7]=l*m+h*w+d*x,r[2]=u*_+f*M+g*A,r[5]=u*p+f*T+g*b,r[8]=u*m+f*w+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ec.prototype.isMatrix3=!0;let qt=ec;const Wa=new qt,Ec=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){const i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:t,whitePoint:n,transfer:va,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}const se=Df();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class Nf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=Ma("canvas")),is.width=t.width,is.height=t.height;const s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ma("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uf=0;class Ul{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}let Ff=0;const qa=new P;class an extends Qi{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Fn,s=Fn,r=hn,a=Ts,o=Qn,c=_n,l=an.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Di(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Au;an.DEFAULT_ANISOTROPY=1;const nc=class nc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Kt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,w=(f+1)/2,A=(m+1)/2,b=(h+u)/4,x=(d+_)/4,y=(g+p)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nc.prototype.isVector4=!0;let Me=nc;class Of extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ul(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bu extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zf extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ia=class Ia{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,p)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ia().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,kf)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),_i.crossVectors(n,fn),_i.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),_i.crossVectors(n,fn)),_i.normalize(),Sr.crossVectors(fn,_i),s[0]=_i.x,s[4]=Sr.x,s[8]=fn.x,s[1]=_i.y,s[5]=Sr.y,s[9]=fn.y,s[2]=_i.z,s[6]=Sr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],T=n[7],w=n[11],A=n[15],b=s[0],x=s[4],y=s[8],L=s[12],R=s[1],U=s[5],F=s[9],D=s[13],G=s[2],V=s[6],K=s[10],k=s[14],et=s[3],q=s[7],nt=s[11],bt=s[15];return r[0]=a*b+o*R+c*G+l*et,r[4]=a*x+o*U+c*V+l*q,r[8]=a*y+o*F+c*K+l*nt,r[12]=a*L+o*D+c*k+l*bt,r[1]=h*b+d*R+u*G+f*et,r[5]=h*x+d*U+u*V+f*q,r[9]=h*y+d*F+u*K+f*nt,r[13]=h*L+d*D+u*k+f*bt,r[2]=g*b+_*R+p*G+m*et,r[6]=g*x+_*U+p*V+m*q,r[10]=g*y+_*F+p*K+m*nt,r[14]=g*L+_*D+p*k+m*bt,r[3]=M*b+T*R+w*G+A*et,r[7]=M*x+T*U+w*V+A*q,r[11]=M*y+T*F+w*K+A*nt,r[15]=M*L+T*D+w*k+A*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],M=c*f-l*u,T=o*f-l*d,w=o*u-c*d,A=a*f-l*h,b=a*u-c*h,x=a*d-o*h;return e*(_*M-p*T+m*w)-n*(g*M-p*A+m*b)+s*(g*T-_*A+m*x)-r*(g*w-_*b+p*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=e*o-n*a,T=e*c-s*a,w=e*l-r*a,A=n*c-s*o,b=n*l-r*o,x=s*l-r*c,y=h*_-d*g,L=h*p-u*g,R=h*m-f*g,U=d*p-u*_,F=d*m-f*_,D=u*m-f*p,G=M*D-T*F+w*U+A*R-b*L+x*y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/G;return t[0]=(o*D-c*F+l*U)*V,t[1]=(s*F-n*D-r*U)*V,t[2]=(_*x-p*b+m*A)*V,t[3]=(u*b-d*x-f*A)*V,t[4]=(c*R-a*D-l*L)*V,t[5]=(e*D-s*R+r*L)*V,t[6]=(p*w-g*x-m*T)*V,t[7]=(h*x-u*w+f*T)*V,t[8]=(a*F-o*R+l*y)*V,t[9]=(n*R-e*F-r*y)*V,t[10]=(g*b-_*w+m*M)*V,t[11]=(d*w-h*b-f*M)*V,t[12]=(o*L-a*U-c*y)*V,t[13]=(e*U-n*L+s*y)*V,t[14]=(_*T-g*A-p*M)*V,t[15]=(h*A-d*T+u*M)*V,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,M=c*l,T=c*h,w=c*d,A=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+w)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(p-M)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),c=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);const l=1/a,h=1/o,d=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=On,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===On)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===cr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===On)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===cr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ia.prototype.isMatrix4=!0;let de=Ia;const ss=new P,In=new de,Bf=new P(0,0,0),kf=new P(1,1,1),_i=new P,Sr=new P,fn=new P,Ac=new de,Rc=new Is;class pi{constructor(t=0,e=0,n=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gf=0;const Cc=new P,rs=new Is,ni=new de,yr=new P,Os=new P,Hf=new P,Vf=new Is,Pc=new P(1,0,0),Lc=new P(0,1,0),Ic=new P(0,0,1),Dc={type:"added"},Wf={type:"removed"},as={type:"childadded",child:null},Ya={type:"childremoved",child:null};let Za=!0,$a=!0;class Ae extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new P,e=new pi,n=new Is,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Za,this.matrixWorldAutoUpdate=$a,this.matrixWorldNeedsUpdate=!1,this.layers=new ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Os,yr,this.up):ni.lookAt(yr,Os,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ni),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),as.child=t,this.dispatchEvent(as),as.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Za}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Za=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$a}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$a=t}}Ae.DEFAULT_UP=new P(0,1,0);class Ft extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xf={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Il(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ja(a,r,t+1/3),this.g=Ja(a,r,t),this.b=Ja(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return se.workingToColorSpace(sn.copy(this),t),Math.round(Kt(sn.r*255,0,255))*65536+Math.round(Kt(sn.g*255,0,255))*256+Math.round(Kt(sn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ne){se.workingToColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(zi),Dn.s===0&&(Dn.h=zi.h),zi.s===0&&(zi.h=Dn.h);const n=nr(Dn.h,zi.h,e),s=nr(Dn.s,zi.s,e),r=nr(Dn.l,zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new It;It.NAMES=Gu;class ba{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new ba(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hu extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nn=new P,ii=new P,Qa=new P,si=new P,os=new P,ls=new P,Nc=new P,ja=new P,to=new P,eo=new P,no=new Me,io=new Me,so=new Me;class ci{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ii.subVectors(n,e),Qa.subVectors(t,e);const a=Nn.dot(Nn),o=Nn.dot(ii),c=Nn.dot(Qa),l=ii.dot(ii),h=ii.dot(Qa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ii.subVectors(t,e),Nn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Nn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ci.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;os.subVectors(s,n),ls.subVectors(r,n),ja.subVectors(t,n);const c=os.dot(ja),l=ls.dot(ja);if(c<=0&&l<=0)return e.copy(n);to.subVectors(t,s);const h=os.dot(to),d=ls.dot(to);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(os,a);eo.subVectors(t,r);const f=os.dot(eo),g=ls.dot(eo);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ls,o);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Nc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Nc,o);const m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ji{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zs),wr.subVectors(this.max,zs),cs.subVectors(t.a,zs),hs.subVectors(t.b,zs),us.subVectors(t.c,zs),!ro(qf,cs,hs,us,wr)))return!1;vi.subVectors(hs,cs),Mi.subVectors(us,hs),Bi.subVectors(cs,us);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return ro(e,cs,hs,us,wr)?(Er.crossVectors(vi,Mi),e=[Er.x,Er.y,Er.z],ro(e,cs,hs,us,wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,br=new ji,cs=new P,hs=new P,us=new P,vi=new P,Mi=new P,Bi=new P,zs=new P,wr=new P,Er=new P,ki=new P,qf=[1,0,0,0,1,0,0,0,1];function ro(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);const o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Oe=new P,Tr=new gt;let Yf=0;class Qe extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Da(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nl(t,this.array)}}class Vu extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Zf=new ji,Bs=new P,ao=new P;class ts{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(ao)),this.expandByPoint(Bs.copy(t.center).sub(ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let $f=0;const bn=new de,oo=new Ae,ds=new P,pn=new ji,ks=new ji,qn=new P,Ar=new P,Rr=new P;class De extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pf(t)?Wu:Vu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,pn.min),Rr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ar),this.boundingBox.expandByPoint(Rr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ar.addVectors(pn.min,ks.min),Rr.addVectors(pn.max,ks.max),pn.expandByPoint(Ar),pn.expandByPoint(Rr)):(pn.expandByPoint(ks.min),pn.expandByPoint(ks.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qn.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(t,l),qn.add(ds)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new P,c[L]=new P;const h=new P,d=new P,u=new P,f=new gt,g=new gt,_=new gt,p=new P,m=new P;function M(L,R,U){l[L]=l[R]=l[U]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(f),_.sub(f);const F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),o[L].add(p),o[R].add(p),o[U].add(p),c[L].add(m),c[R].add(m),c[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,R=T.length;L<R;++L){const U=T[L],F=U.start,D=U.count;for(let G=F,V=Math.min(t.count,F+D);G<V;G+=3)M(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const w=new P,A=new P,b=new P,x=new P;function y(L){b.fromBufferAttribute(s,L),x.copy(b);const R=o[L];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,R);const F=A.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,F)}for(let L=0,R=n.count;L<R;++L)l[L]&&y(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Qe(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Uc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Uc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Uc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new P;class wa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Da(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nl(t,this.data.array)}}const lo=new P,Jf=new P,Qf=new qt;class wi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lo.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(lo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let jf=0;class Hn extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=tr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=Mu,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pr extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const Gs=new P,ps=new P,ms=new P,gs=new gt,Hs=new gt,Xu=new de,Cr=new P,Vs=new P,Pr=new P,Fc=new gt,co=new gt,Oc=new gt;class Fl extends Ae{constructor(t=new pr){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kf(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new wa(n,3,0,!1)),fs.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Lr(Cr.set(-.5,-.5,0),ms,a,ps,s,r),Lr(Vs.set(.5,-.5,0),ms,a,ps,s,r),Lr(Pr.set(.5,.5,0),ms,a,ps,s,r),Fc.set(0,0),co.set(1,0),Oc.set(1,1);let o=t.ray.intersectTriangle(Cr,Vs,Pr,!1,Gs);if(o===null&&(Lr(Vs.set(-.5,.5,0),ms,a,ps,s,r),co.set(0,1),o=t.ray.intersectTriangle(Cr,Pr,Vs,!1,Gs),o===null))return;const c=t.ray.origin.distanceTo(Gs);c<t.near||c>t.far||e.push({distance:c,point:Gs.clone(),uv:ci.getInterpolation(Gs,Cr,Vs,Pr,Fc,co,Oc,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Lr(i,t,e,n,s,r){gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hs.x=r*gs.x-s*gs.y,Hs.y=s*gs.x+r*gs.y):Hs.copy(gs),i.copy(t),i.x+=Hs.x,i.y+=Hs.y,i.applyMatrix4(Xu)}const ai=new P,ho=new P,Ir=new P,Dr=new P;class Ol{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ho.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Dr.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=Dr.dot(this.direction),c=-Dr.dot(Ir),l=Dr.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ho).addScaledVector(Ir,u),f}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,w=Math.abs(c),A=Math.abs(l),b=Math.abs(h);let x,y,L,R,U,F,D,G,V,K,k,et;if(w>=A&&w>=b?(L=c,F=d,V=g,et=m,c>=0?(x=l,y=h,R=u,U=f,D=_,G=p,K=M,k=T):(x=h,y=l,R=f,U=u,D=p,G=_,K=T,k=M)):A>=b?(L=l,F=u,V=_,et=M,l>=0?(x=h,y=c,R=f,U=d,D=p,G=g,K=T,k=m):(x=c,y=h,R=d,U=f,D=g,G=p,K=m,k=T)):(L=h,F=f,V=p,et=T,h>=0?(x=c,y=l,R=d,U=u,D=g,G=_,K=m,k=M):(x=l,y=c,R=u,U=d,D=_,G=g,K=M,k=m)),L===0)return null;const q=x/L,nt=y/L,bt=1/L,wt=R-q*F,ee=U-nt*F,Q=D-q*V,Mt=G-nt*V,Tt=K-q*et,Ot=k-nt*et,St=Tt*Mt-Ot*Q,Zt=wt*Ot-ee*Tt,Ue=Q*ee-Mt*wt;if(s){if(St<0||Zt<0||Ue<0)return null}else if((St<0||Zt<0||Ue<0)&&(St>0||Zt>0||Ue>0))return null;const zt=St+Zt+Ue;if(zt===0)return null;const fe=bt*(St*F+Zt*V+Ue*et);return(zt>0?fe<0:fe>0)?null:this.at(fe/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const zc=new de,Gi=new Ol,Nr=new ts,Bc=new P,Ur=new P,Fr=new P,Or=new P,kc=new P,Gc=new P,Hc=new P,zr=new gt,Br=new gt,kr=new gt,uo=new Me,Gr=new Me,Vc=new P,Hr=new P;class Z extends Ae{constructor(t=new De,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){Gr.setScalar(0);for(let l=0,h=a.length;l<h;l++){const d=c[l];d!==0&&(uo.fromBufferAttribute(a[l],e),o?Gr.addScaledVector(uo,d):Gr.addScaledVector(uo.sub(n),d))}n.add(Gr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Nr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Nr,Bc)===null||Gi.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(zc.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(zc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=M,A=T;w<A;w+=3){const b=o.getX(w),x=o.getX(w+1),y=o.getX(w+2);s=Vr(this,m,t,n,l,h,d,b,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);s=Vr(this,a,t,n,l,h,d,M,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let w=M,A=T;w<A;w+=3){const b=w,x=w+1,y=w+2;s=Vr(this,m,t,n,l,h,d,b,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,T=p+1,w=p+2;s=Vr(this,a,t,n,l,h,d,M,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function tp(i,t,e,n,s,r,a,o){let c;if(t.side===rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Zi,o),c===null)return null;Hr.copy(o),Hr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:i}}function Vr(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ur),i.getVertexAttribute("position",c,Fr),i.getVertexAttribute("position",l,Or);const h=tp(i,t,e,n,Ur,Fr,Or,Vc);if(h){const d=new P;ci.getBarycoord(Vc,Ur,Fr,Or,d),s&&(i.getVertexAttribute("uv",o,zr),i.getVertexAttribute("uv",c,Br),i.getVertexAttribute("uv",l,kr),h.uv=new gt().addScaledVector(zr,d.x).addScaledVector(Br,d.y).addScaledVector(kr,d.z)),r&&(i.getVertexAttribute("uv1",o,zr),i.getVertexAttribute("uv1",c,Br),i.getVertexAttribute("uv1",l,kr),h.uv1=new gt().addScaledVector(zr,d.x).addScaledVector(Br,d.y).addScaledVector(kr,d.z)),a&&(i.getVertexAttribute("normal",o,kc),i.getVertexAttribute("normal",c,Gc),i.getVertexAttribute("normal",l,Hc),h.normal=new P().addScaledVector(kc,d.x).addScaledVector(Gc,d.y).addScaledVector(Hc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new P,materialIndex:0};ci.getNormal(Ur,Fr,Or,u.normal),h.face=u,h.barycoord=d}return h}class qu extends an{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Le,h=Le,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wc extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new de,Xc=new de,Wr=[],qc=new ji,ep=new de,Ws=new Z,Xs=new ts;class un extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),qc.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(qc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Xs.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Xc.multiplyMatrices(n,xs),Ws.matrixWorld=Xc,Ws.raycast(t,Wr);for(let a=0,o=Wr.length;a<o;a++){const c=Wr[a];c.instanceId=r,c.object=this,e.push(c)}Wr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qu(new Float32Array(s*this.count),s,this.count,Rl,An));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Hi=new ts,np=new gt(.5,.5),Xr=new P;class ur{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-g,A-M).normalize(),s[1].setComponents(l+a,f+h,m+g,A+M).normalize(),s[2].setComponents(l+o,f+d,m+_,A+T).normalize(),s[3].setComponents(l-o,f-d,m-_,A-T).normalize(),n)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(l-c,f-u,m-p,A-w).normalize();else if(s[4].setComponents(l-c,f-u,m-p,A-w).normalize(),e===On)s[5].setComponents(l+c,f+u,m+p,A+w).normalize();else if(e===cr)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=np.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yc=new de;class zl{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ur),n[s].setFromProjectionMatrix(Yc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new zl().copy(this)}}class Yu extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ea=new P,Ta=new P,Zc=new de,qs=new Ol,qr=new ts,fo=new P,$c=new P;class ip extends Ae{constructor(t=new De,e=new Yu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ea.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new ae(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Zc.copy(s).invert(),qs.copy(t.ray).applyMatrix4(Zc);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=l){const m=h.getX(_),M=h.getX(_+1),T=Yr(this,t,qs,c,m,M,_);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=Yr(this,t,qs,c,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=l){const m=Yr(this,t,qs,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Yr(this,t,qs,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ea.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),e.distanceSqToSegment(Ea,Ta,fo,$c)>n)return;fo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(fo);if(!(l<t.near||l>t.far))return{distance:l,point:$c.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Kc=new P,Jc=new P;class sp extends ip{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Kc.fromBufferAttribute(e,s),Jc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kc.distanceTo(Jc);t.setAttribute("lineDistance",new ae(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pi extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qc=new de,fl=new Ol,Zr=new ts,$r=new P;class Na extends Ae{constructor(t=new De,e=new Pi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Qc.copy(s).invert(),fl.copy(t.ray).applyMatrix4(Qc);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,_=f;g<_;g++){const p=l.getX(g);$r.fromBufferAttribute(d,p),jc($r,p,c,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)$r.fromBufferAttribute(d,g),jc($r,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jc(i,t,e,n,s,r,a){const o=fl.distanceSqToPoint(i);if(o<e){const c=new P;fl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Zu extends an{constructor(t=[],e=Li,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ni extends an{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rs extends an{constructor(t,e,n=ti,s,r,a,o=Le,c=Le,l,h=fi,d=1){if(h!==fi&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class $u extends Rs{constructor(t,e=ti,n=Li,s,r,a=Le,o=Le,c,l=fi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ku extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tt extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(_,p,m,M,T,w,A,b,x,y,L){const R=w/x,U=A/y,F=w/2,D=A/2,G=b/2,V=x+1,K=y+1;let k=0,et=0;const q=new P;for(let nt=0;nt<K;nt++){const bt=nt*U-D;for(let wt=0;wt<V;wt++){const ee=wt*R-F;q[_]=ee*M,q[p]=bt*T,q[m]=G,l.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(wt/x),d.push(1-nt/y),k+=1}}for(let nt=0;nt<y;nt++)for(let bt=0;bt<x;bt++){const wt=u+bt+V*nt,ee=u+bt+V*(nt+1),Q=u+(bt+1)+V*(nt+1),Mt=u+(bt+1)+V*nt;c.push(wt,ee,Mt),c.push(ee,Q,Mt),et+=6}o.addGroup(f,et,L),f+=et,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ji extends De{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,_=s+1,p=new P,m=new P;for(let M=0;M<=g;M++){let T=0,w=0,A=0,b=0;if(M<=n){const L=M/n,R=L*Math.PI/2;w=-h-t*Math.cos(R),A=t*Math.sin(R),b=-t*Math.cos(R),T=L*d}else if(M<=n+r){const L=(M-n)/r;w=-h+L*e,A=t,b=0,T=d+L*u}else{const L=(M-n-r)/n,R=L*Math.PI/2;w=h+t*Math.sin(R),A=t*Math.cos(R),b=t*Math.sin(R),T=d+u+L*d}const x=Math.max(0,Math.min(1,T/f));let y=0;M===0?y=-.5/s:M===g&&(y=.5/s);for(let L=0;L<=s;L++){const R=L/s,U=R*Math.PI*2,F=Math.sin(U),D=Math.cos(U);m.x=-A*D,m.y=w,m.z=A*F,o.push(m.x,m.y,m.z),p.set(-A*D,b,A*F),p.normalize(),c.push(p.x,p.y,p.z),l.push(R+y,x)}if(M>0){const L=(M-1)*_;for(let R=0;R<s;R++){const U=L+R,F=L+R+1,D=M*_+R,G=M*_+R+1;a.push(U,F,D),a.push(F,G,D)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Pt extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],p=n/2;let m=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function M(){const w=new P,A=new P;let b=0;const x=(e-t)/n;for(let y=0;y<=r;y++){const L=[],R=y/r,U=R*(e-t)+t;for(let F=0;F<=s;F++){const D=F/s,G=D*c+o,V=Math.sin(G),K=Math.cos(G);A.x=U*V,A.y=-R*n+p,A.z=U*K,d.push(A.x,A.y,A.z),w.set(V,x,K).normalize(),u.push(w.x,w.y,w.z),f.push(D,1-R),L.push(g++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){const R=_[L][y],U=_[L+1][y],F=_[L+1][y+1],D=_[L][y+1];(t>0||L!==0)&&(h.push(R,U,D),b+=3),(e>0||L!==r-1)&&(h.push(U,F,D),b+=3)}l.addGroup(m,b,0),m+=b}function T(w){const A=g,b=new gt,x=new P;let y=0;const L=w===!0?t:e,R=w===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;const U=g;for(let F=0;F<=s;F++){const G=F/s*c+o,V=Math.cos(G),K=Math.sin(G);x.x=L*K,x.y=p*R,x.z=L*V,d.push(x.x,x.y,x.z),u.push(0,R,0),b.x=V*.5+.5,b.y=K*.5*R+.5,f.push(b.x,b.y),g++}for(let F=0;F<s;F++){const D=A+F,G=U+F;w===!0?h.push(G,G+1,D):h.push(G+1,G,D),y+=3}l.addGroup(m,y,w===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vn extends Pt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Vn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new gt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],a=[],o=new P,c=new de;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ju extends gi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rp extends Ju{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Bl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const th=new P,eh=new P,po=new Bl,mo=new Bl,go=new Bl;class Aa extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(eh.subVectors(s[0],s[1]).add(s[0]),l=eh);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(th.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=th),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),po.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),mo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),go.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(po.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),mo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),go.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(po.calc(c),mo.calc(c),go.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ap(i,t){const e=1-i;return e*e*t}function op(i,t){return 2*(1-i)*i*t}function lp(i,t){return i*i*t}function ir(i,t,e,n){return ap(i,t)+op(i,e)+lp(i,n)}function cp(i,t){const e=1-i;return e*e*e*t}function hp(i,t){const e=1-i;return 3*e*e*i*t}function up(i,t){return 3*(1-i)*i*i*t}function dp(i,t){return i*i*i*t}function sr(i,t,e,n,s){return cp(i,t)+hp(i,e)+up(i,n)+dp(i,s)}class fp extends gi{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pp extends gi{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y),sr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mp extends gi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gp extends gi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xp extends gi{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends gi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y),ir(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _p extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(nh(o,c.x,l.x,h.x,d.x),nh(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var vp=Object.freeze({__proto__:null,ArcCurve:rp,CatmullRomCurve3:Aa,CubicBezierCurve:fp,CubicBezierCurve3:pp,EllipseCurve:Ju,LineCurve:mp,LineCurve3:gp,QuadraticBezierCurve:xp,QuadraticBezierCurve3:Qu,SplineCurve:_p});class kl extends De{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,d=new P,u=new gt,f=new P,g=new P,_=new P;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const T=n+M*h*s,w=Math.sin(T),A=Math.cos(T);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*w,d.y=t[b].y,d.z=t[b].x*A,a.push(d.x,d.y,d.z),u.x=M/e,u.y=b/(t.length-1),o.push(u.x,u.y);const x=c[3*b+0]*w,y=c[3*b+1],L=c[3*b+0]*A;l.push(x,y,L)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){const w=T+M*t.length,A=w,b=w+t.length,x=w+t.length+1,y=w+1;r.push(A,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.points,t.segments,t.phiStart,t.phiLength)}}class es extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*u-a;for(let T=0;T<l;T++){const w=T*d-r;g.push(w,-M,0),_.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const T=M+l*m,w=M+l*(m+1),A=M+1+l*(m+1),b=M+1+l*m;f.push(T,w,b),f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.width,t.height,t.widthSegments,t.heightSegments)}}class bs extends De{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new P,g=new gt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const M=m+p,T=M,w=M+n+1,A=M+n+2,b=M+1;o.push(T,w,b),o.push(w,A,b)}}this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wt extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new P,u=new P,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const M=[],T=m/n,w=a+T*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A);let x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){const L=y/e,R=s+L*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(L+x,1-T),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const T=h[m][M+1],w=h[m][M],A=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&f.push(T,w,b),(m!==n-1||c<Math.PI)&&f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ue extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],d=[],u=new P,f=new P,g=new P;for(let _=0;_<=n;_++){const p=a+_/n*o;for(let m=0;m<=s;m++){const M=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,w=(s+1)*_+p;c.push(m,M,w),c.push(M,T,w)}this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Gl extends De{constructor(t=new Qu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,c=new P,l=new gt;let h=new P;const d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function _(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),M(),m()}function p(T){h=t.getPointAt(T/e,h);const w=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){const x=b/s*Math.PI*2,y=Math.sin(x),L=-Math.cos(x);c.x=L*w.x+y*A.x,c.y=L*w.y+y*A.y,c.z=L*w.z+y*A.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){const A=(s+1)*(T-1)+(w-1),b=(s+1)*T+(w-1),x=(s+1)*T+w,y=(s+1)*(T-1)+w;g.push(A,b,y),g.push(b,x,y)}}function M(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)l.x=T/e,l.y=w/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Gl(new vp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ih(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ih(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Sp={clone:Cs,merge:cn};var yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class wp extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pl extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bn extends pl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ra extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ep extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tp extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Hl extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Ap extends Hl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const xo=new de,sh=new P,rh=new P;class td{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kr=new P,Jr=new Is,Yn=new P;class ed extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kr,Jr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Jr,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Kr,Jr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Jr,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Si=new P,ah=new gt,oh=new gt;class Tn extends ed{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,ah,oh),e.subVectors(oh,ah)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Rp extends td{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cp extends Hl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class nd extends ed{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pp extends td{constructor(){super(new nd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lp extends Hl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Pp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const _s=-90,vs=1;class Vl extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(_s,vs,t,e);s.layers=this.layers,this.add(s);const r=new Tn(_s,vs,t,e);r.layers=this.layers,this.add(r);const a=new Tn(_s,vs,t,e);a.layers=this.layers,this.add(a);const o=new Tn(_s,vs,t,e);o.layers=this.layers,this.add(o);const c=new Tn(_s,vs,t,e);c.layers=this.layers,this.add(c);const l=new Tn(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ip extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function lh(i,t,e,n){const s=Dp(n);switch(e){case Iu:return i*t;case Rl:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case Du:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case Bo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Ho:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case ma:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(i){switch(i){case _n:case Ru:return{byteLength:1,components:1};case lr:case Cu:case ei:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case ti:case El:case An:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yl}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function id(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Np(i){const t=new WeakMap;function e(c,l){const h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){const d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){const _=u[f],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,_=u.length;g<_;g++){const p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Im=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:zp,alphatest_fragment:Bp,alphatest_pars_fragment:kp,aomap_fragment:Gp,aomap_pars_fragment:Hp,batching_pars_vertex:Vp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:jp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Tm,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:vm,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:ym,lights_lambert_fragment:bm,lights_lambert_pars_fragment:wm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Im,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:Gm,map_pars_fragment:Hm,map_particle_fragment:Vm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:$m,morphtarget_pars_vertex:Km,morphtarget_vertex:Jm,normal_fragment_begin:Qm,normal_fragment_maps:jm,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:x0,shadowmap_vertex:_0,shadowmask_pars_fragment:v0,skinbase_vertex:M0,skinning_pars_vertex:S0,skinning_vertex:y0,skinnormal_vertex:b0,specularmap_fragment:w0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:I0,worldpos_vertex:D0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:z0,cube_frag:B0,depth_vert:k0,depth_frag:G0,distance_vert:H0,distance_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:Q0,meshmatcap_frag:j0,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg};class Wl extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tt(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ws});r.uniforms.tEquirect.value=e;const a=new Z(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=hn),new Vl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class sd{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vl(1,10,null),this._boxMesh=new Z(new tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ch(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ca(i,t,e){return new Wl(i,{minFilter:Ts,generateMipmaps:t,type:ei,colorSpace:_a,depthBuffer:e})}function Ds(i,t,e){return new mi({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:rn,blending:ws,depthTest:!1,depthWrite:!1})}function ch(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hh(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const pg=256,uh=256,mg=512;class gg{constructor(t){this._cubeMapGenerator=new sd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ya(6/r),16),pg),o=Math.min(2*a,uh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ca(a,!1,!1),n.texture.minFilter=hn);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xg());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Li||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ya(s),uh),mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ca(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function xg(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const vt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:cn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:cn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new It(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:cn([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:cn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:cn([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:cn([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:cn([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:cn([vt.lights,vt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Qr={r:0,b:0,g:0},_g=new de,rd=new qt;rd.set(-1,0,0,0,1,0,0,0,1);function vg(i,t,e,n,s,r){const a=new It(0);let o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,g=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const x=b.mapping;(x===Li||x===$i||x===aa||x===oa)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){const b=A.background;let x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));const y=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new gg(i)),x.renderTarget=g.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(A){let b=!1;const x=_(A);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,b){const x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new Z(new tt(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Cs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rd),l.material.toneMapped=se.getTransfer(x.colorSpace)!==pe,(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Z(new es(2,2),new mi({name:"BackgroundMaterial",uniforms:Cs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,b){A.getRGB(Qr,ju(i)),e.buffers.color.setClear(Qr.r,Qr.g,Qr.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:M,dispose:w}}function Mg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(U,F,D,G,V){let K=!1;const k=d(U,G,D,F);r!==k&&(r=k,l(r.object)),K=f(U,G,D,V),K&&g(U,G,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(U,F,D,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,F,D,G){const V=G.wireframe===!0;let K=n[F.id];K===void 0&&(K={},n[F.id]=K);const k=U.isInstancedMesh===!0?U.id:0;let et=K[k];et===void 0&&(et={},K[k]=et);let q=et[D.id];q===void 0&&(q={},et[D.id]=q);let nt=q[V];return nt===void 0&&(nt=u(c()),q[V]=nt),nt}function u(U){const F=[],D=[],G=[];for(let V=0;V<e;V++)F[V]=0,D[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:G,object:U,attributes:{},index:null}}function f(U,F,D,G){const V=r.attributes,K=F.attributes;let k=0;const et=D.getAttributes();for(const q in et)if(et[q].location>=0){const bt=V[q];let wt=K[q];if(wt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),bt===void 0||bt.attribute!==wt||wt&&bt.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function g(U,F,D,G){const V={},K=F.attributes;let k=0;const et=D.getAttributes();for(const q in et)if(et[q].location>=0){let bt=K[q];bt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor));const wt={};wt.attribute=bt,bt&&bt.data&&(wt.data=bt.data),V[q]=wt,k++}r.attributes=V,r.attributesNum=k,r.index=G}function _(){const U=r.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function p(U){m(U,0)}function m(U,F){const D=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;D[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),V[U]!==F&&(i.vertexAttribDivisor(U,F),V[U]=F)}function M(){const U=r.newAttributes,F=r.enabledAttributes;for(let D=0,G=F.length;D<G;D++)F[D]!==U[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(U,F,D,G,V,K,k){k===!0?i.vertexAttribIPointer(U,F,D,V,K):i.vertexAttribPointer(U,F,D,G,V,K)}function w(U,F,D,G){_();const V=G.attributes,K=D.getAttributes(),k=F.defaultAttributeValues;for(const et in K){const q=K[et];if(q.location>=0){let nt=V[et];if(nt===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){const bt=nt.normalized,wt=nt.itemSize,ee=t.get(nt);if(ee===void 0)continue;const Q=ee.buffer,Mt=ee.type,Tt=ee.bytesPerElement,Ot=Mt===i.INT||Mt===i.UNSIGNED_INT||nt.gpuType===El;if(nt.isInterleavedBufferAttribute){const St=nt.data,Zt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ue=nt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt,St.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let zt=0;zt<q.locationSize;zt++)p(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let zt=0;zt<q.locationSize;zt++)T(q.location+zt,wt/q.locationSize,Mt,bt,Zt*Tt,(Ue+wt/q.locationSize*zt)*Tt,Ot)}else{if(nt.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)m(q.location+St,nt.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<q.locationSize;St++)p(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let St=0;St<q.locationSize;St++)T(q.location+St,wt/q.locationSize,Mt,bt,wt*Tt,wt/q.locationSize*St*Tt,Ot)}}else if(k!==void 0){const bt=k[et];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(q.location,bt);break;case 3:i.vertexAttrib3fv(q.location,bt);break;case 4:i.vertexAttrib4fv(q.location,bt);break;default:i.vertexAttrib1fv(q.location,bt)}}}}M()}function A(){L();for(const U in n){const F=n[U];for(const D in F){const G=F[D];for(const V in G){const K=G[V];for(const k in K)h(K[k].object),delete K[k];delete G[V]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;const F=n[U.id];for(const D in F){const G=F[D];for(const V in G){const K=G[V];for(const k in K)h(K[k].object),delete K[k];delete G[V]}}delete n[U.id]}function x(U){for(const F in n){const D=n[F];for(const G in D){const V=D[G];if(V[U.id]===void 0)continue;const K=V[U.id];for(const k in K)h(K[k].object),delete K[k];delete V[U.id]}}}function y(U){for(const F in n){const D=n[F],G=U.isInstancedMesh===!0?U.id:0,V=D[G];if(V!==void 0){for(const K in V){const k=V[K];for(const et in k)h(k[et].object),delete k[et];delete V[K]}delete D[G],Object.keys(D).length===0&&delete n[F]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Sg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==An&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Ht("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function bg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new wi,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,T=M*4;let w=m.clippingState||null;c.value=w,w=h(g,u,T,f);for(let A=0;A!==T;++A)w[A]=e[A];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,w=f;T!==_;++T,w+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const dh=256,wg=3,Eg=20,ad=256,od=16,Tg=3,Ag=new P,Rg=new It;class dr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Ag}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Rg));const p=new Vl(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dh,ya(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===$i?this._setSize(t.image.length===0?dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ca(t,!1,!1),n=Math.log2(t)-wg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ca(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cg(),this._integrationMaterial=Pg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=n;a++){const o=dr.lodToRoughness(a,n);if(a>n-Tg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Cg(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function Pg(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function Lg(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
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
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===aa||f===oa)if(t.has(u)){const g=t.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new Wl(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===aa||f===oa,_=f===Li||f===$i;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new dr(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const M=u.image;return g&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new dr(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===aa?u.mapping=Li:f===oa&&(u.mapping=$i),u}function c(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Dg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ng(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){const _=g.attributes;for(const p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(g){const _=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const M=_!==null?_.count:p.count-1,T=p.count>=65535?Wu:Vu,w=new T(Math.ceil(M/3)*6,1),A=w.array;if(_!==null){const x=_.array;m=_.version;for(let y=0,L=0;y<M;y+=3){const R=x[y+0],U=x[y+1],F=x[y+2];A[L++]=R,A[L++]=U,A[L++]=U,A[L++]=F,A[L++]=F,A[L++]=R}}else{m=p.version;for(let x=0,y=0;x<M;x+=3){const L=x+0,R=x+1,U=x+2;A[y++]=L,A[y++]=R,A[y++]=R,A[y++]=U,A[y++]=U,A[y++]=L}}w.version=m;const b=r.get(g);b&&t.remove(b),r.set(g,w)}function u(g){const _=r.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Ug(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,t,e){const n=new WeakMap,s=new Me;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let w=0;g===!0&&(w=1),_===!0&&(w=2),p===!0&&(w=3);let A=o.attributes.position.count*w,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const x=new Float32Array(A*b*4*d),y=new Bu(x,A,b,d);y.type=An,y.needsUpdate=!0;const L=w*4;for(let U=0;U<d;U++){const F=m[U],D=M[U],G=T[U],V=A*b*4*U;for(let K=0;K<F.count;K++){const k=K*L;g===!0&&(s.fromBufferAttribute(F,K),x[V+k+0]=s.x,x[V+k+1]=s.y,x[V+k+2]=s.z,x[V+k+3]=0),_===!0&&(s.fromBufferAttribute(D,K),x[V+k+4]=s.x,x[V+k+5]=s.y,x[V+k+6]=s.z,x[V+k+7]=0),p===!0&&(s.fromBufferAttribute(G,K),x[V+k+8]=s.x,x[V+k+9]=s.y,x[V+k+10]=s.z,x[V+k+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new gt(A,b)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function zg(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Bg={[Su]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[wl]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[wu]:"CUSTOM_TONE_MAPPING"};function kg(i,t,e,n,s,r){const a=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new De;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));const d=new wp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Z(h,d),f=new nd(-1,1,1,-1,0,1);let g=null,_=null,p=!1,m,M=null,T=[],w=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let y=0;y<T.length;y++){const L=T[y];L.setSize&&L.setSize(b,x)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;const x=a.width,y=a.height;T.length>0&&o===null&&(o=new jn(x,y,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new jn(x,y,{type:ei,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Rs(x,y),r===!0&&(l.format=li,l.type=As)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){const U=T[R];U.setSize&&U.setSize(x,y),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,x){if(p||b.toneMapping===ui&&T.length===0)return!1;if(M=x,x!==null){const y=x.width,L=x.height;(a.width!==y||a.height!==L)&&this.setSize(y,L)}return w===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=m,p=!0;const x=performance.now(),y=(x-A)/1e3;A=x;let L=a,R=o;for(let U=0;U<T.length;U++){const F=T[U];F.enabled!==!1&&(F.render(b,R,L,y),F.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,d.defines={},se.getTransfer(g)===pe&&(d.defines.SRGB_TRANSFER="");const U=Bg[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const ld=new an,cd=new Rs(1,1),hd=new $u(1),ud=new Bu,dd=new zf,fd=new Zu,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),xh=new Float32Array(4);function Ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),Ve(e,n)}}function qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),Ve(e,n)}}function Yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),Ve(e,n)}}function Zg(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Qg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Fa(i){return i.version===0&&(i.compareFunction=Fu,i.needsUpdate=!0),i}function nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fa(cd):r=ld,e.setTexture2D(t||r,s)}function ix(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function sx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fa(hd):r=fd,e.setTextureCube(t||r,s)}function rx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function ax(i){switch(i){case 5126:return Gg;case 35664:return Hg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return jg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(i,t){i.uniform1fv(this.addr,t)}function lx(i,t){const e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function cx(i,t){const e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function hx(i,t){const e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function ux(i,t){const e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dx(i,t){const e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fx(i,t){const e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function px(i,t){i.uniform1iv(this.addr,t)}function mx(i,t){i.uniform2iv(this.addr,t)}function gx(i,t){i.uniform3iv(this.addr,t)}function xx(i,t){i.uniform4iv(this.addr,t)}function _x(i,t){i.uniform1uiv(this.addr,t)}function vx(i,t){i.uniform2uiv(this.addr,t)}function Mx(i,t){i.uniform3uiv(this.addr,t)}function Sx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){const n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fa(cd):a=ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bx(i,t,e){const n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function wx(i,t,e){const n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fa(hd):a=fd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ex(i,t,e){const n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ud,r[a])}function Tx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}class Ax{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}}class Rx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}}class Cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function Px(i,t,e){const n=i.name,s=n.length;for(_o.lastIndex=0;;){const r=_o.exec(n),a=_o.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_h(e,l===void 0?new Ax(o,i,t):new Rx(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Cx(o),_h(e,d)),e=d}}}class da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Px(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Lx=37297;let Ix=0;function Dx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Mh=new qt;function Nx(i){se._getMatrix(Mh,se.workingColorSpace,i);const t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(t),o)}else return r}function Ux(i,t){const e=Nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fx={[Su]:"Linear",[yu]:"Reinhard",[bu]:"Cineon",[wl]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[wu]:"Custom"};function Ox(i,t){const e=Fx[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new P;function zx(){se.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function kx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function js(i){return i!==""}function yh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(Hx,Vx)}function Vx(i,t){const e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ml(e)}const Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(Wx,Xx)}function Xx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const qx={[ra]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Yx(i){return qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zx={[$i]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kx={[bl]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function Jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Qx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Yx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(e),d=Jx(e),u=Bx(e),f=kx(r),g=s.createProgram();let _,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(js).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(js).join(`
`),p.length>0&&(p+=`
`)):(_=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ui?Ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=ml(a),a=yh(a,e),a=bh(a,e),o=ml(o),o=yh(o,e),o=bh(o,e),a=wh(a),o=wh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=m+_+a,T=m+p+o,w=vh(s,s.VERTEX_SHADER,M),A=vh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,w),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(A)||"",G=U.trim(),V=F.trim(),K=D.trim();let k=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,A);else{const q=Sh(s,w,"vertex"),nt=Sh(s,A,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+q+`
`+nt)}else G!==""?Ht("WebGLProgram: Program Info Log:",G):(V===""||K==="")&&(et=!1);et&&(R.diagnostics={runnable:k,programLog:G,vertexShader:{log:V,prefix:_},fragmentShader:{log:K,prefix:p}})}s.deleteShader(w),s.deleteShader(A),x=new da(s,g),y=Gx(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Lx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ix++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}let jx=0;class t1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e1(t),e.set(t,n)),n}}class e1{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}}function n1(i){return i===Ki||i===ma||i===ga}function i1(i,t,e,n,s,r){const a=new ku,o=new t1,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,L,R,U,F){const D=R.fog,G=U.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||V,K),et=u[x.type];let q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));const nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=nt!==void 0?nt.length:0;let wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let ee,Q,Mt,Tt;if(et){const _t=Jn[et];ee=_t.vertexShader,Q=_t.fragmentShader}else{ee=x.vertexShader,Q=x.fragmentShader;const _t=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,_t,Jt),Mt=_t.id,Tt=Jt.id}const Ot=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Zt=U.isInstancedMesh===!0,Ue=U.isBatchedMesh===!0,zt=!!x.map,fe=!!x.matcap,Se=!!k,ne=Se&&k.isPMREMTexture===!0,Ye=!!x.aoMap,Re=!!x.lightMap,vn=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Cn=!!x.displacementMap,Ze=!!x.emissiveMap,dn=!!x.metalnessMap,Mn=!!x.roughnessMap,Sn=x.anisotropy>0,N=x.clearcoat>0,yn=x.diffuseRoughness>0,be=x.dispersion>0,we=x.retroreflectivity>0,ut=x.iridescence>0,ze=x.sheen>0,Bt=x.transmission>0,Xt=Sn&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,O=N&&!!x.clearcoatRoughnessMap,st=yn&&!!x.diffuseRoughnessMap,j=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,dt=ze&&!!x.sheenColorMap,$=ze&&!!x.sheenRoughnessMap,J=!!x.specularMap,ct=!!x.specularColorMap,Et=!!x.specularIntensityMap,C=Bt&&!!x.transmissionMap,Y=Bt&&!!x.thicknessMap,rt=!!x.gradientMap,ot=!!x.alphaMap,mt=x.alphaTest>0,xt=!!x.alphaHash,kt=!!x.extensions;let at=ui;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(at=i.toneMapping);const $t=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Dt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:Q,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ue,batchingColor:Ue&&U._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&U.instanceColor!==null,instancingMorph:Zt&&U.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:fe,envMap:Se,envMapMode:Se&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?$t.length-1:null,envMapSize:ne?$t[0].width:null,aoMap:Ye,lightMap:Re,bumpMap:vn,normalMap:ye,displacementMap:Cn,emissiveMap:Ze,normalMapObjectSpace:ye&&x.normalMapType===of,normalMapTangentSpace:ye&&x.normalMapType===xa,packedNormalMap:ye&&x.normalMapType===xa&&n1(x.normalMap.format),metalnessMap:dn,roughnessMap:Mn,anisotropy:Sn,anisotropyMap:Xt,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:yn,diffuseRoughnessMap:st,dispersion:be,retroreflection:we,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:ze,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:J,specularColorMap:ct,specularIntensityMap:Et,transmission:Bt,transmissionMap:C,thicknessMap:Y,gradientMap:rt,opaque:x.transparent===!1&&x.blending===tr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:mt,alphaHash:xt,combine:x.combine,mapUv:zt&&f(x.map.channel),aoMapUv:Ye&&f(x.aoMap.channel),lightMapUv:Re&&f(x.lightMap.channel),bumpMapUv:vn&&f(x.bumpMap.channel),normalMapUv:ye&&f(x.normalMap.channel),displacementMapUv:Cn&&f(x.displacementMap.channel),emissiveMapUv:Ze&&f(x.emissiveMap.channel),metalnessMapUv:dn&&f(x.metalnessMap.channel),roughnessMapUv:Mn&&f(x.roughnessMap.channel),anisotropyMapUv:Xt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:Et&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ye||Sn),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(zt||ot),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:wt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ke,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function _(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){const y=u[x.type];let L;if(y){const R=Jn[y];L=Sp.clone(R.uniforms)}else L=x.uniforms;return L}function T(x,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new Qx(i,y,x,s),l.push(L),h.set(y,L)),L}function w(x){if(--x.usedTimes===0){const y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:b}}function s1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=p,M.group=m),t++,M}function c(u,f,g,_,p,m,M){M.reversedDepth===!0&&(p=-p);const T=o(u,f,g,_,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(u,f,g,_,p,m){const M=o(u,f,g,_,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||r1),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function d(){for(let u=t,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function a1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ah,i.set(n,[a])):s>=r.length?(a=new Ah,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function o1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function l1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let c1=0;function h1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u1(i){const t=new o1,e=l1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new de,a=new de;function o(l){let h=0,d=0,u=0,f=0,g=0,_=0,p=0,m=0,M=0,T=0,w=0,A=0,b=0,x=0,y=0,L=0;l.sort(h1);for(let U=0,F=l.length;U<F;U++){const D=l[U],G=D.color,V=D.intensity,K=D.distance;let k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ki?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*V,d+=G.g*V,u+=G.b*V;else if(D.isSunLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,nt=e.get(D);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=k;const bt=q.getViewportCount();for(let wt=0;wt<bt;wt++)n.sunShadowMatrix[_+wt]=q.getMatrix(wt),n.sunShadowCascade[_+wt]=q._cascadeData[wt];_+=bt,g++}n.sun[f]=et,f++}else if(D.isDirectionalLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,nt=e.get(D);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=et,p++}else if(D.isSpotLight){const et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(G).multiplyScalar(V),et.distance=K,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[M]=et;const q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[M]=q.matrix,D.castShadow){const nt=e.get(D);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,n.spotShadow[M]=nt,n.spotShadowMap[M]=k,x++}M++}else if(D.isRectAreaLight){const et=t.get(D);et.color.copy(G).multiplyScalar(V),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=et,T++}else if(D.isPointLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){const q=D.shadow,nt=e.get(D);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,nt.shadowCameraNear=q.camera.near,nt.shadowCameraFar=q.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=et,m++}else if(D.isHemisphereLight){const et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(V),et.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[w]=et,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=y,n.version=c1++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0,p=0;const m=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){const w=l[M];if(w.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),d++}else if(w.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(w.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(w.isRectAreaLight){const A=n.rectArea[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Rh(i){const t=new u1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function d1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Rh(i),t.set(s,[o])):r>=a.length?(o=new Rh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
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
}`,m1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],g1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ch=new de,Ys=new P,vo=new P;function x1(i,t,e){let n=new ur;const s=new gt,r=new gt,a=new Me,o=new Ep,c=new Tp,l={},h=e.maxTextureSize,d={[Zi]:rn,[rn]:Zi,[Ke]:Ke},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:f1,fragmentShader:p1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Z(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let m=this.type;this.render=function(b,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===_u&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ws),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=m!==this.type;D&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=b.length;G<V;G++){const K=b[G],k=K.shadow;if(k===void 0){Ht("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const et=k.getFrameExtents();s.multiply(et),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,k.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Qs){if(K.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new jn(s.x,s.y,{format:Ki,type:ei,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new Rs(s.x,s.y,An),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le}else K.isPointLight?(k.map=new Wl(s.x),k.map.depthTexture=new $u(s.x,ti)):(k.map=new jn(s.x,s.y),k.map.depthTexture=new Rs(s.x,s.y,ti)),k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=fi,this.type===ra?(k.map.depthTexture.compareFunction=q?Uu:Nu,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const nt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();K.isPointLight!==!0&&k.updateMatrices(K,y);const bt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let wt=0;wt<nt;wt++){const ee=k.getCamera(wt);if(K.isPointLight){const Q=k.camera,Mt=k.matrix,Tt=K.distance||Q.far;Tt!==Q.far&&(Q.far=Tt,Q.updateProjectionMatrix()),Ys.setFromMatrixPosition(K.matrixWorld),Q.position.copy(Ys),vo.copy(Q.position),vo.add(m1[wt]),Q.up.copy(g1[wt]),Q.lookAt(vo),Q.updateMatrixWorld(),Mt.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Ch.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ch,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(k.map),i.clear());const Q=k.getViewport(wt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(a)}n=k.getFrustum(wt),w(x,y,ee,K,bt,this.type)}k.isPointLightShadow!==!0&&this.type===Qs&&M(k,y),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,U)};function M(b,x){const y=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new jn(s.x,s.y,{format:Ki,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(b,x,y,L){let R=null;const U=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=R.uuid,D=x.uuid;let G=l[F];G===void 0&&(G={},l[F]=G);let V=G[D];V===void 0&&(V=R.clone(),G[D]=V,x.addEventListener("dispose",A)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Qs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=y}return R}function w(b,x,y,L,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Qs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const G=t.update(b),V=b.material;if(Array.isArray(V)){const K=G.groups;for(let k=0,et=K.length;k<et;k++){const q=K[k],nt=V[q.materialIndex];if(nt&&nt.visible){const bt=T(b,nt,L,U);b.onBeforeShadow(i,b,x,y,G,bt,q),i.renderBufferDirect(y,null,G,bt,b,q),b.onAfterShadow(i,b,x,y,G,bt,q)}}}else if(V.visible){const K=T(b,V,L,U);b.onBeforeShadow(i,b,x,y,G,K,null),i.renderBufferDirect(y,null,G,K,b,null),b.onAfterShadow(i,b,x,y,G,K,null)}}const D=b.children;for(let G=0,V=D.length;G<V;G++)w(D[G],x,y,L,R,U)}function A(b){b.target.removeEventListener("dispose",A);for(const y in l){const L=l[y],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function _1(i,t){function e(){let C=!1;const Y=new Me;let rt=null;const ot=new Me(0,0,0,0);return{setMask:function(mt){rt!==mt&&!C&&(i.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){C=mt},setClear:function(mt,xt,kt,at,$t){$t===!0&&(mt*=at,xt*=at,kt*=at),Y.set(mt,xt,kt,at),ot.equals(Y)===!1&&(i.clearColor(mt,xt,kt,at),ot.copy(Y))},reset:function(){C=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,rt=null,ot=null,mt=null;return{setReversed:function(xt){if(Y!==xt){const kt=t.get("EXT_clip_control");xt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Y=xt;const at=mt;mt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(xt){xt?St(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(xt){rt!==xt&&!C&&(i.depthMask(xt),rt=xt)},setFunc:function(xt){if(Y&&(xt=xf[xt]),ot!==xt){switch(xt){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=xt}},setLocked:function(xt){C=xt},setClear:function(xt){mt!==xt&&(mt=xt,Y&&(xt=1-xt),i.clearDepth(xt))},reset:function(){C=!1,rt=null,ot=null,mt=null,Y=!1}}}function s(){let C=!1,Y=null,rt=null,ot=null,mt=null,xt=null,kt=null,at=null,$t=null;return{setTest:function(Dt){C||(Dt?St(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Dt){Y!==Dt&&!C&&(i.stencilMask(Dt),Y=Dt)},setFunc:function(Dt,_t,Jt){(rt!==Dt||ot!==_t||mt!==Jt)&&(i.stencilFunc(Dt,_t,Jt),rt=Dt,ot=_t,mt=Jt)},setOp:function(Dt,_t,Jt){(xt!==Dt||kt!==_t||at!==Jt)&&(i.stencilOp(Dt,_t,Jt),xt=Dt,kt=_t,at=Jt)},setLocked:function(Dt){C=Dt},setClear:function(Dt){$t!==Dt&&(i.clearStencil(Dt),$t=Dt)},reset:function(){C=!1,Y=null,rt=null,ot=null,mt=null,xt=null,kt=null,at=null,$t=null}}}const r=new e,a=new n,o=new s;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,T=null,w=null,A=null,b=null,x=null,y=new It(0,0,0),L=0,R=!1,U=null,F=null,D=null,G=null,V=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,et=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=et>=2);let nt=null,bt={};const wt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Q=new Me().fromArray(wt),Mt=new Me().fromArray(ee);function Tt(C,Y,rt,ot){const mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(C,xt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<rt;kt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Y+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}const Ot={};Ot[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(or),ye(!1),Cn(xc),St(i.CULL_FACE),Re(ws);function St(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Zt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Ue(C,Y){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(i.bindFramebuffer(C,Y),u[C]=Y,!0)}function zt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function fe(C,Y){let rt=g,ot=!1;if(C){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));const mt=C.textures;if(rt.length!==mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,kt=mt.length;xt<kt;xt++)rt[xt]=i.COLOR_ATTACHMENT0+xt;rt.length=mt.length,ot=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(rt)}function Se(C){return _!==C?(i.useProgram(C),_=C,!0):!1}const ne={[ys]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};ne[Gd]=i.MIN,ne[Hd]=i.MAX;const Ye={[Vd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[vu]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Mu]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(C,Y,rt,ot,mt,xt,kt,at,$t,Dt){if(C===ws){p===!0&&(Zt(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),C!==zd){if(C!==m||Dt!==R){if((M!==ys||A!==ys)&&(i.blendEquation(i.FUNC_ADD),M=ys,A=ys),Dt)switch(C){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",C);break}else switch(C){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",C);break}T=null,w=null,b=null,x=null,y.set(0,0,0),L=0,m=C,R=Dt}return}mt=mt||Y,xt=xt||rt,kt=kt||ot,(Y!==M||mt!==A)&&(i.blendEquationSeparate(ne[Y],ne[mt]),M=Y,A=mt),(rt!==T||ot!==w||xt!==b||kt!==x)&&(i.blendFuncSeparate(Ye[rt],Ye[ot],Ye[xt],Ye[kt]),T=rt,w=ot,b=xt,x=kt),(at.equals(y)===!1||$t!==L)&&(i.blendColor(at.r,at.g,at.b,$t),y.copy(at),L=$t),m=C,R=!1}function vn(C,Y){C.side===Ke?Zt(i.CULL_FACE):St(i.CULL_FACE);let rt=C.side===rn;Y&&(rt=!rt),ye(rt),C.blending===tr&&C.transparent===!1?Re(ws):Re(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ot=C.stencilWrite;o.setTest(ot),ot&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),dn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Cn(C){C!==Fd?(St(i.CULL_FACE),C!==F&&(C===xc?i.cullFace(i.BACK):C===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),F=C}function Ze(C){C!==D&&(k&&i.lineWidth(C),D=C)}function dn(C,Y,rt){C?(St(i.POLYGON_OFFSET_FILL),(G!==Y||V!==rt)&&(G=Y,V=rt,a.getReversed()&&(Y=-Y,rt=-rt),i.polygonOffset(Y,rt))):Zt(i.POLYGON_OFFSET_FILL)}function Mn(C){C?St(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Sn(C){C===void 0&&(C=i.TEXTURE0+K-1),nt!==C&&(i.activeTexture(C),nt=C)}function N(C,Y,rt){rt===void 0&&(nt===null?rt=i.TEXTURE0+K-1:rt=nt);let ot=bt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},bt[rt]=ot),(ot.type!==C||ot.texture!==Y)&&(nt!==rt&&(i.activeTexture(rt),nt=rt),i.bindTexture(C,Y||Ot[C]),ot.type=C,ot.texture=Y)}function yn(){const C=bt[nt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(C){oe("WebGLState:",C)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(C){oe("WebGLState:",C)}}function ut(){try{i.texSubImage2D(...arguments)}catch(C){oe("WebGLState:",C)}}function ze(){try{i.texSubImage3D(...arguments)}catch(C){oe("WebGLState:",C)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){oe("WebGLState:",C)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){oe("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){oe("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){oe("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){oe("WebGLState:",C)}}function st(){try{i.texImage3D(...arguments)}catch(C){oe("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function lt(C,Y){d[C]!==Y&&(i.pixelStorei(C,Y),d[C]=Y)}function dt(C){Q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Q.copy(C))}function $(C){Mt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Mt.copy(C))}function J(C,Y){let rt=l.get(Y);rt===void 0&&(rt=new WeakMap,l.set(Y,rt));let ot=rt.get(C);ot===void 0&&(ot=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,ot,ot),rt.set(C,ot))}function ct(C,Y,rt){const mt=l.get(Y).get(C);c[mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,rt),c[mt]=rt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,bt={},u={},c={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,T=null,w=null,A=null,b=null,x=null,y=new It(0,0,0),L=0,R=!1,U=null,F=null,D=null,G=null,V=null,Q.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Zt,bindFramebuffer:Ue,getBoundFramebuffer:zt,drawBuffers:fe,useProgram:Se,setBlending:Re,setMaterial:vn,setFlipSided:ye,setCullFace:Cn,setLineWidth:Ze,setPolygonOffset:dn,setScissorTest:Mn,activeTexture:Sn,bindTexture:N,unbindTexture:yn,compressedTexImage2D:be,compressedTexImage3D:we,texImage2D:O,texImage3D:st,pixelStorei:lt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:E,texStorage3D:v,texSubImage2D:ut,texSubImage3D:ze,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Xt,scissor:dt,viewport:$,reset:Et}}function v1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return p?new OffscreenCanvas(E,v):Ma("canvas")}function M(E,v,O){let st=1;const j=Xt(E);if((j.width>O||j.height>O)&&(st=O/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const lt=Math.floor(st*j.width),dt=Math.floor(st*j.height);u===void 0&&(u=m(lt,dt));const $=v?m(lt,dt):u;return $.width=lt,$.height=dt,$.getContext("2d").drawImage(E,0,0,lt,dt),Ht("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+dt+")."),$}else return"data"in E&&Ht("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,O,st,j,lt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),O===i.SHORT&&dt&&($=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),v===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),O===i.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),O===i.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){const J=lt?va:se.getTransfer(j);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=J===pe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),O===i.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(E,v){let O;return E?v===null||v===ti||v===As?O=i.DEPTH24_STENCIL8:v===An?O=i.DEPTH32F_STENCIL8:v===lr&&(O=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ti||v===As?O=i.DEPTH_COMPONENT24:v===An?O=i.DEPTH_COMPONENT32F:v===lr&&(O=i.DEPTH_COMPONENT16),O}function y(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Le&&E.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function L(E){const v=new WeakRef(E);n.get(E).__ref=v,g.add(v),_.register(E,v,v)}function R(E){const v=n.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function U(E){D(E.target)}function F(E){G(E.target)}function D(E){E.removeEventListener("dispose",U),R(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function G(E){E.removeEventListener("dispose",F),R(E),et(E)}function V(){for(const E of g){const v=E.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}g.clear(),d.clear()}function K(E){const v=n.get(E);if(v.__webglInit===void 0)return;const O=E.source,st=f.get(O);if(st){const j=st[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(E),Object.keys(st).length===0&&f.delete(O)}n.remove(E)}function k(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const O=E.source,st=f.get(O);delete st[v.__cacheKey],a.memory.textures--}function et(E){const v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();const O=E.depthTexture;if(O&&O.renderTarget===E&&D(O),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let lt=0;lt<v.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const st=E.textures;for(let j=0,lt=st.length;j<lt;j++){const dt=n.get(st[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(st[j])}n.remove(E)}let q=0;function nt(){q=0}function bt(){return q}function wt(E){q=E}function ee(){const E=q;return E>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function Q(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Mt(E,v){const O=n.get(E);if(E.isVideoTexture&&ze(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const st=E.image;if(st===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(O,E,v);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function Tt(E,v){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Re(O,E,v);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function Ot(E,v){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Re(O,E,v);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function St(E,v){const O=n.get(E);if(E.version>0&&O.__version!==E.version){vn(O,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}const Zt={[Gn]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},Ue={[Le]:i.NEAREST,[Ga]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[rf]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},zt={[cf]:i.NEVER,[Fu]:i.ALWAYS,[hf]:i.LESS,[Nu]:i.LEQUAL,[uf]:i.EQUAL,[Uu]:i.GEQUAL,[df]:i.GREATER,[ff]:i.NOTEQUAL};function fe(E,v){let O=v.magFilter,st=v.minFilter;if(v.type===An&&v.format!==fi&&v.format!==li&&t.has("OES_texture_float_linear")===!1&&((O!==Le||st!==Le&&st!==Ga)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Le,st=st!==Le&&st!==hn&&v.mipmaps.length>0?Ga:Le),i.texParameteri(E,i.TEXTURE_WRAP_S,Zt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Zt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Zt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ue[O]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ue[st]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,zt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Le||v.minFilter!==Mc&&v.minFilter!==Ts||v.type===An&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Se(E,v){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U),L(v));const st=v.source;let j=f.get(st);j===void 0&&(j={},f.set(st,j));const lt=Q(v);if(lt!==E.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[lt].usedTimes++;const dt=j[E.__cacheKey];dt!==void 0&&(j[E.__cacheKey].usedTimes--,dt.usedTimes===0&&k(v)),E.__cacheKey=lt,E.__webglTexture=j[lt].texture}return O}function ne(E,v,O){return Math.floor(Math.floor(E/O)/v)}function Ye(E,v,O,st){const lt=E.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,st,v.data);else{lt.sort((Et,C)=>Et.start-C.start);let dt=0;for(let Et=1;Et<lt.length;Et++){const C=lt[dt],Y=lt[Et],rt=C.start+C.count,ot=ne(Y.start,v.width,4),mt=ne(C.start,v.width,4);Y.start<=rt+1&&ot===mt&&ne(Y.start+Y.count-1,v.width,4)===ot?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++dt,lt[dt]=Y)}lt.length=dt+1;const $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Et=0,C=lt.length;Et<C;Et++){const Y=lt[Et],rt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),mt=rt%v.width,xt=Math.floor(rt/v.width),kt=ot,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,kt,at,O,st,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Re(E,v,O){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);const j=Se(E,v),lt=v.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+O);const dt=n.get(lt);if(lt.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const at=se.getPrimaries(se.workingColorSpace),$t=v.colorSpace===Ei?null:se.getPrimaries(v.colorSpace),Dt=v.colorSpace===Ei||at===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,s.maxTextureSize);J=Bt(v,J);const ct=r.convert(v.format,v.colorSpace),Et=r.convert(v.type);let C=b(v.internalFormat,ct,Et,v.normalized,v.colorSpace,v.isVideoTexture);fe(st,v);let Y;const rt=v.mipmaps,ot=v.isVideoTexture!==!0,mt=dt.__version===void 0||j===!0,xt=lt.dataReady,kt=y(v,J);if(v.isDepthTexture)C=x(v.format===li,v.type),mt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ct,Et,null));else if(v.isDataTexture)if(rt.length>0){ot&&mt&&e.texStorage2D(i.TEXTURE_2D,kt,C,rt[0].width,rt[0].height);for(let at=0,$t=rt.length;at<$t;at++)Y=rt[at],ot?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,ct,Et,Y.data):e.texImage2D(i.TEXTURE_2D,at,C,Y.width,Y.height,0,ct,Et,Y.data);v.generateMipmaps=!1}else ot?(mt&&e.texStorage2D(i.TEXTURE_2D,kt,C,J.width,J.height),xt&&Ye(v,J,ct,Et)):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ct,Et,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,rt[0].width,rt[0].height,J.depth);for(let at=0,$t=rt.length;at<$t;at++)if(Y=rt[at],v.format!==Qn)if(ct!==null)if(ot){if(xt)if(v.layerUpdates.size>0){const Dt=lh(Y.width,Y.height,v.format,v.type);for(const _t of v.layerUpdates){const Jt=Y.data.subarray(_t*Dt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Dt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,_t,Y.width,Y.height,1,ct,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,C,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ct,Et,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,C,Y.width,Y.height,J.depth,0,ct,Et,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&mt&&e.texStorage2D(i.TEXTURE_2D,kt,C,rt[0].width,rt[0].height);for(let at=0,$t=rt.length;at<$t;at++)Y=rt[at],v.format!==Qn?ct!==null?ot?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,at,C,Y.width,Y.height,0,Y.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,ct,Et,Y.data):e.texImage2D(i.TEXTURE_2D,at,C,Y.width,Y.height,0,ct,Et,Y.data)}else if(v.isDataArrayTexture)if(ot){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,J.width,J.height,J.depth),xt)if(v.layerUpdates.size>0){const at=lh(J.width,J.height,v.format,v.type);for(const $t of v.layerUpdates){const Dt=J.data.subarray($t*at/J.data.BYTES_PER_ELEMENT,($t+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,J.width,J.height,1,ct,Et,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ct,Et,J.data);else if(v.isData3DTexture)ot?(mt&&e.texStorage3D(i.TEXTURE_3D,kt,C,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ct,Et,J.data);else if(v.isFramebufferTexture){if(mt)if(ot)e.texStorage2D(i.TEXTURE_2D,kt,C,J.width,J.height);else{let at=J.width,$t=J.height;for(let Dt=0;Dt<kt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,C,at,$t,0,ct,Et,null),at>>=1,$t>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),d.add(v),at.onpaint=Jt=>{const Fe=Jt.changedElements;for(const Pn of d)Fe.includes(Pn.image)&&(Pn.needsUpdate=!0)},at.requestPaint();return}let $t;try{$t=at.getElementImageDefaultSize(J)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;at.requestPaint();return}const Dt=Math.ceil($t.width),_t=Math.ceil($t.height);if(Dt===0||_t===0)return;(mt||E.__width!==Dt||E.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Dt,E.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Dt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&mt){const at=Xt(rt[0]);e.texStorage2D(i.TEXTURE_2D,kt,C,at.width,at.height)}for(let at=0,$t=rt.length;at<$t;at++)Y=rt[at],ot?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ct,Et,Y):e.texImage2D(i.TEXTURE_2D,at,C,ct,Et,Y);v.generateMipmaps=!1}else if(ot){if(mt){const at=Xt(J);e.texStorage2D(i.TEXTURE_2D,kt,C,at.width,at.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,C,ct,Et,J);T(v)&&v.mipmapsAutoUpdate===!0&&w(st),dt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function vn(E,v,O){if(v.image.length!==6)return;const st=Se(E,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);const lt=n.get(j);if(j.version!==lt.__version||st===!0){e.activeTexture(i.TEXTURE0+O);const dt=se.getPrimaries(se.workingColorSpace),$=v.colorSpace===Ei?null:se.getPrimaries(v.colorSpace),J=v.colorSpace===Ei||dt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ct=v.isCompressedTexture||v.image[0].isCompressedTexture,Et=v.image[0]&&v.image[0].isDataTexture,C=[];for(let _t=0;_t<6;_t++)!ct&&!Et?C[_t]=M(v.image[_t],!0,s.maxCubemapSize):C[_t]=Et?v.image[_t].image:v.image[_t],C[_t]=Bt(v,C[_t]);const Y=C[0],rt=r.convert(v.format,v.colorSpace),ot=r.convert(v.type);let mt=b(v.internalFormat,rt,ot,v.normalized,v.colorSpace);const xt=v.isVideoTexture!==!0,kt=lt.__version===void 0||st===!0,at=j.dataReady;let $t=y(v,Y);fe(i.TEXTURE_CUBE_MAP,v);let Dt;if(v.isDepthTexture){if(mt=x(v.format===li,v.type),kt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,Y.width,Y.height,0,rt,ot,null)}else if(ct){xt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,Y.width,Y.height);for(let _t=0;_t<6;_t++){Dt=C[_t].mipmaps;for(let Jt=0;Jt<Dt.length;Jt++){const Fe=Dt[Jt];v.format!==Qn?rt!==null?xt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Fe.width,Fe.height,rt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,mt,Fe.width,Fe.height,0,Fe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Fe.width,Fe.height,rt,ot,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,mt,Fe.width,Fe.height,0,rt,ot,Fe.data)}}}else{if(Dt=v.mipmaps,xt&&kt){Dt.length>0&&$t++;const _t=Xt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Et){xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,C[_t].width,C[_t].height,rt,ot,C[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,C[_t].width,C[_t].height,0,rt,ot,C[_t].data);for(let Jt=0;Jt<Dt.length;Jt++){const Pn=Dt[Jt].image[_t].image;xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,Pn.width,Pn.height,rt,ot,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,mt,Pn.width,Pn.height,0,rt,ot,Pn.data)}}else{xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,rt,ot,C[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,rt,ot,C[_t]);for(let Jt=0;Jt<Dt.length;Jt++){const Fe=Dt[Jt];xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,rt,ot,Fe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,mt,rt,ot,Fe.image[_t])}}}T(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),lt.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ye(E,v,O,st,j,lt){const dt=r.convert(O.format,O.colorSpace),$=r.convert(O.type),J=b(O.internalFormat,dt,$,O.normalized,O.colorSpace),ct=n.get(v),Et=n.get(O);if(Et.__renderTarget=v,!ct.__hasExternalTextures){const C=Math.max(1,v.width>>lt),Y=Math.max(1,v.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,J,C,Y,v.depth,0,dt,$,null):e.texImage2D(j,lt,J,C,Y,0,dt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,Et.__webglTexture,0,we(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,j,Et.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(E,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const st=v.depthTexture,j=st&&st.isDepthTexture?st.type:null,lt=x(v.stencilBuffer,j),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),lt,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,E)}else{const st=v.textures;for(let j=0;j<st.length;j++){const lt=st[j],dt=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),J=b(lt.internalFormat,dt,$,lt.normalized,lt.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),J,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(E,v,O){const st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(v.depthTexture);j.__renderTarget=v;const lt=st?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),st?St(v.depthTexture,0):Mt(v.depthTexture,0);const dt=j.__webglTexture,$=we(v),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ct=v.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(v.depthTexture.format===li)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(E){const v=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const st=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=st}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let st=0;st<6;st++)Ze(v.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?Ze(v.__webglFramebuffer[0],E,0):Ze(v.__webglFramebuffer,E,0);else if(O){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),Cn(v.__webglDepthbuffer[st],E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Cn(v.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(E,v,O){const st=n.get(E);v!==void 0&&ye(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&dn(E)}function Sn(E){const v=E.texture,O=n.get(E),st=n.get(v);E.addEventListener("dispose",F),L(E);const j=E.textures,lt=E.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,a.memory.textures++),lt){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[$][J]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(dt)for(let $=0,J=j.length;$<J;$++){const ct=n.get(j[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ut(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){const J=j[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);const ct=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),C=b(J.internalFormat,ct,Et,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),Y=we(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Cn(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),fe(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ye(O.__webglFramebuffer[$][J],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ye(O.__webglFramebuffer[$],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,J=j.length;$<J;$++){const ct=j[$],Et=n.get(ct);let C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Et.__webglTexture),fe(C,ct),ye(O.__webglFramebuffer,E,ct,i.COLOR_ATTACHMENT0+$,C,0),T(ct)&&w(C)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),fe($,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ye(O.__webglFramebuffer[J],E,v,i.COLOR_ATTACHMENT0,$,J);else ye(O.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,$,0);T(v)?w($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&dn(E)}function N(E){const v=E.textures;for(let O=0,st=v.length;O<st;O++){const j=v[O];if(T(j)&&j.mipmapsAutoUpdate===!0){const lt=A(E),dt=n.get(j).__webglTexture;e.bindTexture(lt,dt),w(lt),e.unbindTexture()}}}const yn=[];function be(E){if(E.samples>0){if(ut(E)===!1){const v=E.textures,O=E.width,st=E.height;let j=i.COLOR_BUFFER_BIT;const lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(E),$=v.length>1;if($)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);const Et=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,O,st,0,0,O,st,j,i.NEAREST),c===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&yn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);const Et=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function we(E){return Math.min(s.maxSamples,E.samples)}function ut(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ze(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Bt(E,v){const O=E.colorSpace,st=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==_a&&O!==Ei&&(se.getTransfer(O)===pe?(st!==Qn||j!==_n)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",O)),v}function Xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=nt,this.getTextureUnits=bt,this.setTextureUnits=wt,this.setTexture2D=Mt,this.setTexture2DArray=Tt,this.setTexture3D=Ot,this.setTextureCube=St,this.rebindTextures=Mn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ut,this.dispose=V}function M1(i,t){function e(n,s=Ei){let r;const a=se.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Du)return i.RGB;if(n===Qn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===zo||n===Bo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===ma||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Ho)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===$o||n===Ko||n===Jo||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===ga||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`;class b1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ku(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new mi({vertexShader:S1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w1 extends Qi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new b1,m={},M=e.getContextAttributes();let T=null,w=null;const A=[],b=[],x=new gt;let y=null,L=null;const R=new Tn;R.viewport=new Me;const U=new Tn;U.viewport=new Me;const F=[R,U],D=new Ip;let G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Mt=A[Q];return Mt===void 0&&(Mt=new Ka,A[Q]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Mt=A[Q];return Mt===void 0&&(Mt=new Ka,A[Q]=Mt),Mt.getGripSpace()},this.getHand=function(Q){let Mt=A[Q];return Mt===void 0&&(Mt=new Ka,A[Q]=Mt),Mt.getHandSpace()};function K(Q){const Mt=b.indexOf(Q.inputSource);if(Mt===-1)return;const Tt=A[Mt];Tt!==void 0&&(Tt.update(Q.inputSource,Q.frame,l||a),Tt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",et);for(let Q=0;Q<A.length;Q++){const Mt=b[Q];Mt!==null&&(b[Q]=null,A[Q].disconnect(Mt))}G=null,V=null,p.reset();for(const Q in m)delete m[Q];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,w=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",k),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ot=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=M.stencil?li:fi,Ot=M.stencil?As:ti);const Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new jn(u.textureWidth,u.textureHeight,{format:Qn,type:_n,depthTexture:new Rs(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Tt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new jn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(Q){for(let Mt=0;Mt<Q.removed.length;Mt++){const Tt=Q.removed[Mt],Ot=b.indexOf(Tt);Ot>=0&&(b[Ot]=null,A[Ot].disconnect(Tt))}for(let Mt=0;Mt<Q.added.length;Mt++){const Tt=Q.added[Mt];let Ot=b.indexOf(Tt);if(Ot===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=b.length){b.push(Tt),Ot=Zt;break}else if(b[Zt]===null){b[Zt]=Tt,Ot=Zt;break}if(Ot===-1)break}const St=A[Ot];St&&St.connect(Tt)}}function q(Q,Mt){Mt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Mt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Mt=Q.near,Tt=Q.far;p.texture!==null&&(p.depthNear>0&&(Mt=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),D.near=U.near=R.near=Mt,D.far=U.far=R.far=Tt,(G!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,V=D.far),D.layers.mask=Q.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Ot=Q.parent,St=D.cameras;q(D,Ot);for(let Zt=0;Zt<St.length;Zt++)q(St[Zt],Ot);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),nt(Q,D,Ot)};function nt(Q,Mt,Tt){Tt===null?Q.matrix.copy(Mt.matrixWorld):(Q.matrix.copy(Tt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Mt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Mt.projectionMatrix),Q.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=hr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Q){return m[Q]};let bt=null;function wt(Q,Mt){if(h=Mt.getViewerPose(l||a),g=Mt,h!==null){const Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Ot=!1;Tt.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let zt=0;zt<Tt.length;zt++){const fe=Tt[zt];let Se=null;if(f!==null)Se=f.getViewport(fe);else{const Ye=d.getViewSubImage(u,fe);Se=Ye.viewport,zt===0&&(t.setRenderTargetTextures(w,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(w))}let ne=F[zt];ne===void 0&&(ne=new Tn,ne.layers.enable(zt),ne.viewport=new Me,F[zt]=ne),ne.matrix.fromArray(fe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(fe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Se.x,Se.y,Se.width,Se.height),zt===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(ne)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const zt=d.getDepthInformation(Tt[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<Tt.length;zt++){const fe=Tt[zt].camera;if(fe){let Se=m[fe];Se||(Se=new Ku,m[fe]=Se);const ne=d.getCameraImage(fe);Se.sourceTexture=ne}}}}for(let Tt=0;Tt<A.length;Tt++){const Ot=b[Tt],St=A[Tt];Ot!==null&&St!==void 0&&St.update(Ot,Mt,l||a)}bt&&bt(Q,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}const ee=new id;ee.setAnimationLoop(wt),this.setAnimationLoop=function(Q){bt=Q},this.dispose=function(){}}}const E1=new de,pd=new qt;pd.set(-1,0,0,0,1,0,0,0,1);function T1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ju(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,T,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,M,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),T=M.envMap,w=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A1(i,t,e,n){let s={},r={};function a(M,T){const w=T.program;n.uniformBlockBinding(M,w,s[M.id])}function o(M,T){let w=s[M.id];w===void 0&&(g(M),w=c(M),s[M.id]=w,M.addEventListener("dispose",p));const A=T.program;n.updateUBOMapping(M,A);const b=t.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){const T=i.createBuffer(),w=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){const T=s[M.id],w=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=w.length;b<x;b++){const y=w[b];if(Array.isArray(y))for(let L=0,R=y.length;L<R;L++)h(y[L],b,L,A);else h(y,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,w,A){if(u(M,T,w,A)===!0){const b=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let L=0;L<x.length;L++){const R=x[L],U=_(R,!0);d(R,M.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,T,w){typeof M=="number"||typeof M=="boolean"?T[w]=M:M.isMatrix3?(T[w]=M.elements[0],T[w+1]=M.elements[1],T[w+2]=M.elements[2],T[w+3]=0,T[w+4]=M.elements[3],T[w+5]=M.elements[4],T[w+6]=M.elements[5],T[w+7]=0,T[w+8]=M.elements[6],T[w+9]=M.elements[7],T[w+10]=M.elements[8],T[w+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-w),w):M.toArray(T,w)}function u(M,T,w,A){const b=M.value,x=T+"_"+w;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);const y=A[x];let L=!1;for(let R=0;R<b.length;R++)f(b[R],y,R)===!0&&(L=!0);return L}return f(b,A,x)}function f(M,T,w){if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{const A=T[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function g(M){const T=M.uniforms;let w=0;const A=16;for(let x=0,y=T.length;x<y;x++){const L=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,U=L.length;R<U;R++){const F=L[R],D=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(T[x])||Array.isArray(F.value);let V=w;for(let k=0,et=D.length;k<et;k++){const q=D[k],nt=_(q,G),bt=w%A,wt=bt%nt.boundary,ee=bt+wt;w+=wt,ee!==0&&A-ee<nt.storage&&(w+=A-ee),k===0&&(V=w),w+=nt.storage}const K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((w-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const b=w%A;return b>0&&(w+=A-b),M.__size=w,M.__cache={},this}function _(M,T){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(M){const T=M.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}const R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function C1(){return Zn===null&&(Zn=new qu(R1,16,16,Ki,ei),Zn.name="DFG_LUT",Zn.minFilter=hn,Zn.magFilter=hn,Zn.wrapS=Fn,Zn.wrapT=Fn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class P1{constructor(t={}){const{canvas:e=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,p=new Set([Ll,Pl,Cl]),m=new Set([_n,ti,lr,As,Tl,Al]),M=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const x=[],y=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,F=null,D=null,G=null,V=null;this._outputColorSpace=Ne;let K=0,k=0,et=null,q=-1,nt=null;const bt=new Me,wt=new Me;let ee=null;const Q=new It(0);let Mt=0,Tt=e.width,Ot=e.height,St=1,Zt=null,Ue=null;const zt=new Me(0,0,Tt,Ot),fe=new Me(0,0,Tt,Ot);let Se=!1;const ne=new ur,Ye=new zl;let Re=!1,vn=!1;const ye=new de,Cn=new P,Ze=new Me,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mn=!1;function Sn(){return et===null?St:1}let N=n;function yn(S,I){return e.getContext(S,I)}let be,we,ut,ze,Bt,Xt,E,v,O,st,j,lt,dt,$,J,ct,Et,C,Y,rt,ot,mt,xt;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yl}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){const I="webgl2";if(N=yn(I,S),N===null)throw yn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),oe("WebGLRenderer: "+S.message),S}function kt(){be=new Dg(N),be.init(),ot=new M1(N,be),we=new yg(N,be,t,ot),ut=new _1(N,be),we.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),D=N.createFramebuffer(),G=N.createFramebuffer(),V=N.createFramebuffer(),ze=new Fg(N),Bt=new s1,Xt=new v1(N,be,ut,Bt,we,ot,ze),E=new Ig(R),v=new Np(N),mt=new Mg(N,v),O=new Ng(N,v,ze,mt),st=new zg(N,O,v,mt,ze),C=new Og(N,we,Xt),J=new bg(Bt),j=new i1(R,E,be,we,mt,J),lt=new T1(R,Bt),dt=new a1,$=new d1(be),Et=new vg(R,E,ut,st,g,c),ct=new x1(R,st,we),xt=new A1(N,ze,we,ut),Y=new Sg(N,be,ze),rt=new Ug(N,be,ze),ze.programs=j.programs,R.capabilities=we,R.extensions=be,R.properties=Bt,R.renderLists=dt,R.shadowMap=ct,R.state=ut,R.info=ze}_!==_n&&(L=new kg(_,e.width,e.height,o,s,r));const at=new w1(R,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(S){S===void 0||S===St||(St=S,this.setSize(Tt,Ot,!1))},this.getSize=function(S){return S.set(Tt,Ot)},this.setSize=function(S,I,X=!0){if(at.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=S,Ot=I,e.width=Math.floor(S*St),e.height=Math.floor(I*St),X===!0&&(e.style.width=S+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(Tt*St,Ot*St).floor()},this.setDrawingBufferSize=function(S,I,X){Tt=S,Ot=I,St=X,e.width=Math.floor(S*X),e.height=Math.floor(I*X),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(_===_n){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(bt)},this.getViewport=function(S){return S.copy(zt)},this.setViewport=function(S,I,X,z){S.isVector4?zt.set(S.x,S.y,S.z,S.w):zt.set(S,I,X,z),ut.viewport(bt.copy(zt).multiplyScalar(Sn()).round())},this.getScissor=function(S){return S.copy(fe)},this.setScissor=function(S,I,X,z){S.isVector4?fe.set(S.x,S.y,S.z,S.w):fe.set(S,I,X,z),ut.scissor(wt.copy(fe).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(S){ut.setScissorTest(Se=S)},this.setOpaqueSort=function(S){Zt=S},this.setTransparentSort=function(S){Ue=S},this.getClearColor=function(S){return S.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,X=!0){let z=0;if(S){let H=!1;if(et!==null){const ft=et.texture.format;H=p.has(ft)}if(H){const ft=et.texture.type,At=m.has(ft),pt=Et.getClearColor(),yt=Et.getClearAlpha(),Nt=pt.r,Vt=pt.g,ie=pt.b;At?(M[0]=Nt,M[1]=Vt,M[2]=ie,M[3]=yt,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=Nt,T[1]=Vt,T[2]=ie,T[3]=yt,N.clearBufferiv(N.COLOR,0,T))}else z|=N.COLOR_BUFFER_BIT}I&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L!==null&&L.dispose(),Et.dispose(),dt.dispose(),$.dispose(),Xt.dispose(),Bt.dispose(),E.dispose(),st.dispose(),O.dispose(),mt.dispose(),xt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",sc),at.removeEventListener("sessionend",rc),Ui.stop()};function $t(S){S.preventDefault(),Sa("WebGLRenderer: Context Lost."),U=!0}function Dt(){Sa("WebGLRenderer: Context Restored."),U=!1;const S=ze.autoReset,I=ct.enabled,X=ct.autoUpdate,z=ct.needsUpdate,H=ct.type;kt(),ze.autoReset=S,ct.enabled=I,ct.autoUpdate=X,ct.needsUpdate=z,ct.type=H}function _t(S){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){const I=S.target;I.removeEventListener("dispose",Jt),Fe(I)}function Fe(S){Pn(S),Bt.remove(S)}function Pn(S){const I=Bt.get(S).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,X,z,H,ft){I===null&&(I=dn);const At=H.isMesh&&H.matrixWorld.determinantAffine()<0,pt=Rd(S,I,X,z,H);ut.setMaterial(z,At);let yt=X.index,Nt=1;if(z.wireframe===!0){if(yt=O.getWireframeAttribute(X),yt===void 0)return;Nt=2}const Vt=X.drawRange,ie=X.attributes.position;let Lt=Vt.start*Nt,jt=(Vt.start+Vt.count)*Nt;ft!==null&&(Lt=Math.max(Lt,ft.start*Nt),jt=Math.min(jt,(ft.start+ft.count)*Nt)),yt!==null?(Lt=Math.max(Lt,0),jt=Math.min(jt,yt.count)):ie!=null&&(Lt=Math.max(Lt,0),jt=Math.min(jt,ie.count));const Ce=jt-Lt;if(Ce<0||Ce===1/0)return;mt.setup(H,z,pt,X,yt);let _e,me=Y;if(yt!==null&&(_e=v.get(yt),me=rt,me.setIndex(_e)),H.isMesh)z.wireframe===!0?(ut.setLineWidth(z.wireframeLinewidth*Sn()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(H.isLine){let tn=z.linewidth;tn===void 0&&(tn=1),ut.setLineWidth(tn*Sn()),H.isLineSegments?me.setMode(N.LINES):H.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else H.isPoints?me.setMode(N.POINTS):H.isSprite&&me.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(be.get("WEBGL_multi_draw"))me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const tn=H._multiDrawStarts,Rt=H._multiDrawCounts,on=H._multiDrawCount,ce=yt?v.get(yt).bytesPerElement:1,Fi=Bt.get(z).currentProgram.getUniforms();for(let en=0;en<on;en++)Fi.setValue(N,"_gl_DrawID",en),me.render(tn[en]/ce,Rt[en])}else if(H.isInstancedMesh)me.renderInstances(Lt,Ce,H.count);else if(X.isInstancedBufferGeometry){const tn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,tn);me.renderInstances(Lt,Ce,Rt)}else me.render(Lt,Ce)};function ic(S,I,X,z){F!==null&&S.isNodeMaterial&&F.setObject(z,S),Re===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===Ke&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,Us(S,I,z),S.side=Zi,S.needsUpdate=!0,Us(S,I,z),S.side=Ke):Us(S,I,z)}this.compile=function(S,I,X=null){X===null&&(X=S),F!==null&&F.renderStart(S,I,X),b=$.get(X),b.init(I),y.push(b),X.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),vn=this.localClippingEnabled,Re=J.init(this.clippingPlanes,vn),Re===!0&&J.setGlobalState(this.clippingPlanes,I),F!==null&&ct.render(b.state.shadowsArray,X,I);const z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ft=H.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const pt=ft[At];ic(pt,X,I,H),z.add(pt)}else ic(ft,X,I,H),z.add(ft)}),b=y.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(S,I,X=null){const z=this.compile(S,I,X);return new Promise(H=>{function ft(){if(z.forEach(function(At){const yt=Bt.get(At).currentProgram;(yt===void 0||yt.isReady())&&z.delete(At)}),z.size===0){H(S);return}setTimeout(ft,10)}be.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let za=null;function Td(S){za&&za(S)}function sc(){Ui.stop()}function rc(){Ui.start()}const Ui=new id;Ui.setAnimationLoop(Td),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(S){za=S,at.setAnimationLoop(S),S===null?Ui.stop():Ui.start()},at.addEventListener("sessionstart",sc),at.addEventListener("sessionend",rc),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(S,I);const X=at.enabled===!0&&at.isPresenting===!0,z=L!==null&&(et===null||X)&&L.begin(R,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,I,et),b=$.get(S,y.length),b.init(I),b.state.textureUnits=Xt.getTextureUnits(),y.push(b),ye.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ye.setFromArrayCamera(I):ne.setFromProjectionMatrix(ye,On,I.reversedDepth),vn=this.localClippingEnabled,Re=J.init(this.clippingPlanes,vn),A=dt.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const At=R.xr.getDepthSensingMesh();At!==null&&Ba(At,I,-1/0,R.sortObjects)}Ba(S,I,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Zt,Ue),Mn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Mn&&Et.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Re===!0&&J.beginShadows();const H=b.state.shadowsArray;if(ct.render(H,S,I),Re===!0&&J.endShadows(),(z&&L.hasRenderPass())===!1){const At=A.opaque,pt=A.transmissive;if(b.setupLights(),I.isArrayCamera){const yt=I.cameras;if(pt.length>0)for(let Nt=0,Vt=yt.length;Nt<Vt;Nt++){const ie=yt[Nt];oc(At,pt,S,ie)}Mn&&Et.render(S);for(let Nt=0,Vt=yt.length;Nt<Vt;Nt++){const ie=yt[Nt];ac(A,S,ie,ie.viewport)}}else pt.length>0&&oc(At,pt,S,I),Mn&&Et.render(S),ac(A,S,I)}et!==null&&k===0&&(Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et)),z&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,I),mt.resetDefaultState(),q=-1,nt=null,y.pop(),y.length>0?(b=y[y.length-1],Xt.setTextureUnits(b.state.textureUnits),Re===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function Ba(S,I,X,z){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){const At=I.isArrayCamera?Ye:ne;if(!S.frustumCulled||S.intersectsFrustum(At)){z&&Ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);const pt=st.update(S),yt=S.material;yt.visible&&A.push(S,pt,yt,X,Ze.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){const At=I.isArrayCamera?Ye:ne;if(!S.frustumCulled||S.intersectsFrustum(At)){const pt=st.update(S),yt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ze.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ze.copy(pt.boundingSphere.center)),Ze.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(yt)){const Nt=pt.groups;for(let Vt=0,ie=Nt.length;Vt<ie;Vt++){const Lt=Nt[Vt],jt=yt[Lt.materialIndex];jt&&jt.visible&&A.push(S,pt,jt,X,Ze.z,Lt,I)}}else yt.visible&&A.push(S,pt,yt,X,Ze.z,null,I)}}}const ft=S.children;for(let At=0,pt=ft.length;At<pt;At++)Ba(ft[At],I,X,z)}function ac(S,I,X,z){const{opaque:H,transmissive:ft,transparent:At}=S;b.setupLightsView(X),Re===!0&&J.setGlobalState(R.clippingPlanes,X),z&&ut.viewport(bt.copy(z)),H.length>0&&_r(H,I,X),ft.length>0&&_r(ft,I,X),At.length>0&&_r(At,I,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function oc(S,I,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){const Lt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new jn(1,1,{generateMipmaps:!0,type:Lt?ei:_n,minFilter:Ts,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}const ft=b.state.transmissionRenderTarget[z.id],At=z.viewport||bt;ft.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);const pt=R.getRenderTarget(),yt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(Q),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),Mn&&Et.render(X);const Vt=R.toneMapping;R.toneMapping=ui;const ie=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),Re===!0&&J.setGlobalState(R.clippingPlanes,z),_r(S,X,z),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),be.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let jt=0,Ce=I.length;jt<Ce;jt++){const _e=I[jt],{object:me,geometry:tn,material:Rt,group:on}=_e;if(Rt.side===Ke&&me.layers.test(z.layers)){const ce=Rt.side;Rt.side=rn,Rt.needsUpdate=!0,lc(me,X,z,tn,Rt,on),Rt.side=ce,Rt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,yt,Nt),R.setClearColor(Q,Mt),ie!==void 0&&(z.viewport=ie),R.toneMapping=Vt}function _r(S,I,X){const z=I.isScene===!0?I.overrideMaterial:null;for(let H=0,ft=S.length;H<ft;H++){const At=S[H],{object:pt,geometry:yt,group:Nt}=At;let Vt=At.material;Vt.allowOverride===!0&&z!==null&&(Vt=z),pt.layers.test(X.layers)&&lc(pt,I,X,yt,Vt,Nt)}}function lc(S,I,X,z,H,ft){F!==null&&H.isNodeMaterial&&F.setObject(S,H),S.onBeforeRender(R,I,X,z,H,ft),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,I,X,z,S,ft),H.transparent===!0&&H.side===Ke&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,R.renderBufferDirect(X,I,z,H,S,ft),H.side=Zi,H.needsUpdate=!0,R.renderBufferDirect(X,I,z,H,S,ft),H.side=Ke):R.renderBufferDirect(X,I,z,H,S,ft),S.onAfterRender(R,I,X,z,H,ft)}function cc(S){let I=0;for(const X of S)X.texture!==null&&I++;return I}function Us(S,I,X){I.isScene!==!0&&(I=dn);const z=Bt.get(S),H=b.state.lights,ft=b.state.shadowsArray,At=H.state.version,pt=j.getParameters(S,H.state,ft,I,X,b.state.lightProbeGridArray),yt=j.getProgramCacheKey(pt);let Nt=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;const Vt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=E.get(S.envMap||z.environment,Vt),z.envMapRotation=z.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Jt),Nt=new Map,z.programs=Nt,z.programVariants=new Map);let ie=Nt.get(yt);if(ie!==void 0){if(z.currentProgram===ie&&z.lightsStateVersion===At)return uc(S,pt),ie}else pt.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,X,pt),S.onBeforeCompile(pt,R),ie=j.acquireProgram(pt,yt),Nt.set(yt,ie),z.uniforms=pt.uniforms;const Lt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=J.uniform),uc(S,pt),z.needsLights=Pd(S),z.lightsStateVersion=At,z.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.sunLights.value=H.state.sun,Lt.sunLightShadows.value=H.state.sunShadow,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.sunShadowMatrix.value=H.state.sunShadowMatrix,Lt.sunShadowCascade.value=H.state.sunShadowCascade,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=cc(b.state.lightProbeGridArray),z.currentProgram=ie,z.uniformsList=null,ie}function Ad(S,I,X,z,H){const ft=Bt.get(S),At=ft.currentProgram.id+","+z+","+H;let pt=ft.programVariants.get(At);return pt===void 0?(pt=Us(S,I,X),ft.programVariants.set(At,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=z,ft.toneMapping=H),pt}function hc(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=da.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function uc(S,I){const X=Bt.get(S);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Rd(S,I,X,z,H){I.isScene!==!0&&(I=dn),Xt.resetTextureUnits();const ft=I.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,pt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:se.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Nt=E.get(z.envMap||At,yt),Vt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Lt=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,Ce=!!X.morphAttributes.color;let _e=ui;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_e=R.toneMapping);const me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,tn=me!==void 0?me.length:0,Rt=Bt.get(z),on=b.state.lights;if(Re===!0&&(vn===!0||S!==nt)){const ve=S===nt&&z.id===q;J.setState(z,S,ve)}let ce=!1,Fi=!1;z.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==on.state.version||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==Nt||z.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==J.numPlanes||Rt.numIntersection!==J.numIntersection)||Rt.vertexAlphas!==Vt||Rt.vertexTangents!==ie||Rt.morphTargets!==Lt||Rt.morphNormals!==jt||Rt.morphColors!==Ce||Rt.morphTargetsCount!==tn||Rt.numLightProbeGrids!==cc(b.state.lightProbeGridArray)?ce=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==_e)&&(Fi=!0):(ce=!0,Rt.__version=z.version);let en=Rt.currentProgram;(ce===!0||Fi===!0)&&(en=Fi===!0?Ad(z,I,H,pt,_e):Us(z,I,H),F&&z.isNodeMaterial&&F.onUpdateProgram(z,en,Rt));let vr=!1,xi=!1,Oi=!1;const re=en.getUniforms(),We=Rt.uniforms;if(ut.useProgram(en.program)&&(vr=!0,xi=!0,Oi=!0),z.id!==q&&(q=z.id,xi=!0),vr||nt!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),re.setValue(N,"projectionMatrix",S.projectionMatrix),re.setValue(N,"viewMatrix",S.matrixWorldInverse);const Be=re.map.cameraPosition;Be!==void 0&&Be.setValue(N,Cn.setFromMatrixPosition(S.matrixWorld)),we.logarithmicDepthBuffer&&re.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),nt!==S&&(nt=S,xi=!0,Oi=!0)}if(Rt.needsLights&&(on.state.sunShadowMap.length>0&&re.setValue(N,"sunShadowMap",on.state.sunShadowMap,Xt),on.state.directionalShadowMap.length>0&&re.setValue(N,"directionalShadowMap",on.state.directionalShadowMap,Xt),on.state.spotShadowMap.length>0&&re.setValue(N,"spotShadowMap",on.state.spotShadowMap,Xt),on.state.pointShadowMap.length>0&&re.setValue(N,"pointShadowMap",on.state.pointShadowMap,Xt)),H.isSkinnedMesh){re.setOptional(N,H,"bindMatrix"),re.setOptional(N,H,"bindMatrixInverse");const ve=H.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),re.setValue(N,"boneTexture",ve.boneTexture,Xt))}H.isBatchedMesh&&(re.setOptional(N,H,"batchingTexture"),re.setValue(N,"batchingTexture",H._matricesTexture,Xt),re.setOptional(N,H,"batchingIdTexture"),re.setValue(N,"batchingIdTexture",H._indirectTexture,Xt),re.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&re.setValue(N,"batchingColorTexture",H._colorsTexture,Xt));const Ln=X.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&C.update(H,X,en),(xi||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,re.setValue(N,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(We.envMapIntensity.value=I.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=C1()),xi){if(re.setValue(N,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Cd(We,Oi),ft&&z.fog===!0&&lt.refreshFogUniforms(We,ft),lt.refreshMaterialUniforms(We,z,St,Ot,b.state.transmissionRenderTarget[S.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){const ve=w;let Be=0;for(const Wn of b.state.lightProbeGridArray)Wn.texture!==null&&(ve.textures[Be]=Wn.texture,ve.min[Be]=Wn.boundingBox.min,ve.max[Be]=Wn.boundingBox.max,ve.resolution[Be]=Wn.resolution,ve.intensity[Be]=Wn.intensity,Be++);for(const Wn in ve)ve[Wn].length=Be;We.probesSH.value=ve.textures,We.probesMin.value=ve.min,We.probesMax.value=ve.max,We.probesResolution.value=ve.resolution,We.probesIntensity.value=ve.intensity}da.upload(N,hc(Rt),We,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(da.upload(N,hc(Rt),We,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(N,"center",H.center),re.setValue(N,"modelViewMatrix",H.modelViewMatrix),re.setValue(N,"normalMatrix",H.normalMatrix),re.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){const ve=z.uniformsGroups;for(let Be=0,Wn=ve.length;Be<Wn;Be++){const fc=ve[Be];xt.update(fc,en),xt.bind(fc,en)}}return en}function Cd(S,I){S.ambientLightColor.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Pd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,I,X){const z=Bt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Bt.get(S.texture).__webglTexture=I,Bt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const X=Bt.get(S);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,X=0){et=S,K=I,k=X;let z=null,H=!1,ft=!1;if(S){const pt=Bt.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(N.FRAMEBUFFER,pt.__webglFramebuffer),bt.copy(S.viewport),wt.copy(S.scissor),ee=S.scissorTest,ut.viewport(bt),ut.scissor(wt),ut.setScissorTest(ee),q=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Xt.rebindTextures(S,Bt.get(S.texture).__webglTexture,Bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Vt=S.depthTexture;if(pt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(S.width!==Vt.image.width||S.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}const yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);const Nt=Bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?z=Nt[I][X]:z=Nt[I],H=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?z=Bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[X]:z=Nt,bt.copy(S.viewport),wt.copy(S.scissor),ee=S.scissorTest}else bt.copy(zt).multiplyScalar(St).round(),wt.copy(fe).multiplyScalar(St).round(),ee=Se;if(X!==0&&(z=D),ut.bindFramebuffer(N.FRAMEBUFFER,z)&&ut.drawBuffers(S,z),ut.viewport(bt),ut.scissor(wt),ut.setScissorTest(ee),H){const pt=Bt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,X)}else if(ft){const pt=I;for(let yt=0;yt<S.textures.length;yt++){const Nt=Bt.get(S.textures[yt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+yt,Nt.__webglTexture,X,pt)}}else if(S!==null&&X!==0){const pt=Bt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,X)}q=-1};function dc(S){const I=Bt.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=we.textureFormatReadable(S.format),I.__typeReadable=we.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,X,z,H,ft,At,pt=0){if(!(S&&S.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt){const Nt=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,yt);try{const Vt=S.textures[pt],ie=Vt.format,Lt=Vt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);const jt=dc(Vt);if(jt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-z&&X>=0&&X<=S.height-H&&N.readPixels(I,X,z,H,ot.convert(ie),ot.convert(Lt),ft)}finally{ut.bindFramebuffer(N.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(S,I,X,z,H,ft,At,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt)if(I>=0&&I<=S.width-z&&X>=0&&X<=S.height-H){const Nt=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,yt);const Vt=S.textures[pt],ie=Vt.format,Lt=Vt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);const jt=dc(Vt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(I,X,z,H,ot.convert(ie),ot.convert(Lt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);const _e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gf(N,_e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ce),N.deleteSync(_e),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,X=0){const z=Math.pow(2,-X),H=Math.floor(S.image.width*z),ft=Math.floor(S.image.height*z),At=I!==null?I.x:0,pt=I!==null?I.y:0;Xt.setTexture2D(S,0),ut.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,At,pt,H,ft),ut.unbindTexture()},this.copyTextureToTexture=function(S,I,X=null,z=null,H=0,ft=0){let At,pt,yt,Nt,Vt,ie,Lt,jt,Ce;const _e=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(X!==null)At=X.max.x-X.min.x,pt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Vt=X.min.y,ie=X.isBox3?X.min.z:0;else{const re=Math.pow(2,-H);At=Math.floor(S.width*re),pt=Math.floor(S.height*re),S.isDataArrayTexture?yt=_e.depth:S.isData3DTexture?yt=Math.floor(_e.depth*re):yt=1,Nt=0,Vt=0,ie=0}z!==null?(Lt=z.x,jt=z.y,Ce=z.z):(Lt=0,jt=0,Ce=0);const me=ot.convert(I.format),tn=ot.convert(I.type);let Rt;I.isData3DTexture?(Xt.setTexture3D(I,0),Rt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Xt.setTexture2DArray(I,0),Rt=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(I,0),Rt=N.TEXTURE_2D),ut.activeTexture(N.TEXTURE0),ut.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const on=ut.getParameter(N.UNPACK_ROW_LENGTH),ce=ut.getParameter(N.UNPACK_IMAGE_HEIGHT),Fi=ut.getParameter(N.UNPACK_SKIP_PIXELS),en=ut.getParameter(N.UNPACK_SKIP_ROWS),vr=ut.getParameter(N.UNPACK_SKIP_IMAGES);ut.pixelStorei(N.UNPACK_ROW_LENGTH,_e.width),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_e.height),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),ut.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,ie);const xi=S.isDataArrayTexture||S.isData3DTexture,Oi=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const re=Bt.get(S),We=Bt.get(I),Ln=Bt.get(re.__renderTarget),ve=Bt.get(We.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Be=0;Be<yt;Be++)xi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.get(S).__webglTexture,H,ie+Be),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,ft,Ce+Be)),N.blitFramebuffer(Nt,Vt,Nt+At,Vt+pt,Lt,jt,Lt+At,jt+pt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Bt.has(S)){const re=Bt.get(S),We=Bt.get(I);ut.bindFramebuffer(N.READ_FRAMEBUFFER,G),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Ln=0;Ln<yt;Ln++)xi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,re.__webglTexture,H,ie+Ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,re.__webglTexture,H),Oi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.__webglTexture,ft,Ce+Ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,We.__webglTexture,ft),H!==0?N.blitFramebuffer(Nt,Vt,Nt+At,Vt+pt,Lt,jt,Lt+At,jt+pt,N.COLOR_BUFFER_BIT,N.NEAREST):Oi?N.copyTexSubImage3D(Rt,ft,Lt,jt,Ce+Ln,Nt,Vt,At,pt):N.copyTexSubImage2D(Rt,ft,Lt,jt,Nt,Vt,At,pt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Oi?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Rt,ft,Lt,jt,Ce,At,pt,yt,me,tn,_e.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Rt,ft,Lt,jt,Ce,_e.width,_e.height,yt,me,_e.data):N.texSubImage3D(Rt,ft,Lt,jt,Ce,At,pt,yt,me,tn,_e):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,Lt,jt,At,pt,me,tn,_e.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,Lt,jt,_e.width,_e.height,me,_e.data):N.texSubImage2D(N.TEXTURE_2D,ft,Lt,jt,At,pt,me,tn,_e);ut.pixelStorei(N.UNPACK_ROW_LENGTH,on),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Fi),ut.pixelStorei(N.UNPACK_SKIP_ROWS,en),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,vr),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Rt),ut.unbindTexture()},this.initRenderTarget=function(S){Bt.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){K=0,k=0,et=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Zs=new P;function wn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Zs.copy(t),Zs[n]=0,Zs.normalize();const l=.5*a/(a+o),h=1-Zs.angleTo(i)/c;return Math.sign(Zs[e])===1?h*l:o/(a+o)+l+l*(1-h)}class Je extends tt{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new P,p=.5/a;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[M+0]=wn(_,l,"z","y",r,n),f[M+1]=1-wn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-wn(_,l,"z","y",r,n),f[M+1]=1-wn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-wn(_,l,"x","z",r,t),f[M+1]=wn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-wn(_,l,"x","z",r,t),f[M+1]=1-wn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-wn(_,l,"x","y",r,t),f[M+1]=1-wn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=wn(_,l,"x","y",r,t),f[M+1]=1-wn(_,l,"y","x",r,e);break}}static fromJSON(t){return new Je(t.width,t.height,t.depth,t.segments,t.radius)}}function qe(i,t){const e=i.replace("#",""),n=Number.parseInt(e,16),s=Math.max(0,Math.min(255,(n>>16&255)+t)),r=Math.max(0,Math.min(255,(n>>8&255)+t)),a=Math.max(0,Math.min(255,(n&255)+t));return`rgb(${s}, ${r}, ${a})`}function L1(i,t=4){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.fillStyle=i,s.fillRect(0,0,128,128);const r=128/t,a=r*.28;for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=l*r+r/2,d=c*r+r/2;s.beginPath(),s.fillStyle=qe(i,-28),s.arc(h+1.2,d+1.6,a,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=qe(i,26),s.arc(h-.6,d-.8,a*.72,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=qe(i,8),s.arc(h,d,a*.42,0,Math.PI*2),s.fill()}const o=new Ni(n);return o.wrapS=Gn,o.wrapT=Gn,o.colorSpace=Ne,o.anisotropy=4,o}const Ph=new Map,Lh=new Map,Ih=new Map;function Oa(i){const t=new Ni(i);return t.colorSpace=Ne,t.anisotropy=8,t.wrapS=Fn,t.wrapT=Fn,t}function mn(i,t,e,n,s){i.fillStyle="#111111",i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fill()}function I1(i="smile"){const t=Ph.get(i);if(t)return t;const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");switch(n.clearRect(0,0,512,512),n.lineCap="round",n.lineJoin="round",i){case"smile":mn(n,198,188,13,28),mn(n,314,188,13,28),n.strokeStyle="#111111",n.lineWidth=14,n.beginPath(),n.moveTo(196,268),n.quadraticCurveTo(256,332,316,268),n.stroke();break;case"checkit":n.strokeStyle="#111111",n.lineWidth=14,n.beginPath(),n.moveTo(150,168),n.lineTo(214,186),n.stroke(),mn(n,186,214,18,34),mn(n,326,214,18,34),n.lineWidth=16,n.beginPath(),n.arc(268,276,58,.12*Math.PI,.72*Math.PI),n.stroke();break;case"chill":n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(146,176),n.lineTo(214,196),n.moveTo(366,176),n.lineTo(298,196),n.stroke(),mn(n,180,220,24,34),mn(n,332,220,24,34),n.lineWidth=18,n.beginPath(),n.arc(256,268,62,.2*Math.PI,.8*Math.PI),n.stroke();break;case"winning":mn(n,178,200,24,42),mn(n,334,200,24,42),n.fillStyle="#111111",n.beginPath(),n.moveTo(168,292),n.quadraticCurveTo(256,392,344,292),n.closePath(),n.fill(),n.fillStyle="#ffffff",n.fillRect(188,292,136,22);break;case"superhappy":mn(n,176,204,28,46),mn(n,336,204,28,46),n.strokeStyle="#111111",n.lineWidth=22,n.beginPath(),n.arc(256,246,100,.14*Math.PI,.86*Math.PI),n.stroke();break;case"tongue":mn(n,178,208,26,46),n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(306,214),n.quadraticCurveTo(334,192,362,214),n.stroke(),n.lineWidth=18,n.beginPath(),n.arc(250,262,70,.18*Math.PI,.82*Math.PI),n.stroke(),n.fillStyle="#e53935",n.beginPath(),n.ellipse(292,332,24,38,.15,0,Math.PI*2),n.fill();break;case"shades":n.fillStyle="#111111",n.beginPath(),n.ellipse(176,214,58,34,0,0,Math.PI*2),n.ellipse(336,214,58,34,0,0,Math.PI*2),n.fill(),n.fillRect(230,204,52,14),n.strokeStyle="#111111",n.lineWidth=18,n.beginPath(),n.arc(256,268,68,.2*Math.PI,.8*Math.PI),n.stroke();break;case"angry":case"furious":case"rage":if(n.strokeStyle="#111111",n.lineWidth=i==="angry"?18:24,n.beginPath(),n.moveTo(124,156),n.lineTo(222,206),n.moveTo(388,156),n.lineTo(290,206),n.stroke(),mn(n,184,232,24,32),mn(n,328,232,24,32),i==="furious"){n.fillStyle="#111111",n.fillRect(184,318,144,28),n.fillStyle="#ffffff";for(let r=0;r<5;r++)n.fillRect(192+r*28,318,16,28)}else n.strokeStyle="#111111",n.lineWidth=20,n.beginPath(),n.arc(256,372,70,1.18*Math.PI,1.82*Math.PI),n.stroke(),i==="rage"&&(n.fillStyle="#111111",n.beginPath(),n.ellipse(256,338,46,32,0,0,Math.PI*2),n.fill());break;default:{const r=i;throw new Error(`Unhandled face ${r}`)}}const s=Oa(e);return Ph.set(i,s),s}function $e(i){return`#${i.toString(16).padStart(6,"0")}`}function D1(i,t){const e=$e(t);i.fillStyle=e,i.fillRect(0,0,512,512);for(let s=0;s<512;s+=4)for(let r=0;r<512;r+=4){const a=(r*11+s*19)%15-7;i.fillStyle=qe(e,a),i.fillRect(r,s,4,4)}const n=i.createLinearGradient(0,0,512,512);n.addColorStop(0,"rgba(255,255,255,0.08)"),n.addColorStop(.55,"rgba(0,0,0,0.05)"),n.addColorStop(1,"rgba(20,40,70,0.12)"),i.fillStyle=n,i.fillRect(0,0,512,512)}function N1(){const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.clearRect(0,0,512,512),t.save(),t.translate(250,230),t.rotate(-.62),t.scale(1.18,1.18),t.fillStyle="#b56a22",t.beginPath(),t.moveTo(-18,-168),t.quadraticCurveTo(78,-150,92,-78),t.lineTo(18,150),t.quadraticCurveTo(-8,168,-36,142),t.lineTo(-78,-70),t.quadraticCurveTo(-86,-148,-18,-168),t.closePath(),t.fill(),t.fillStyle="#d4922e",t.beginPath(),t.moveTo(-8,-148),t.quadraticCurveTo(62,-132,72,-74),t.lineTo(10,128),t.quadraticCurveTo(-6,140,-24,118),t.lineTo(-58,-62),t.quadraticCurveTo(-64,-130,-8,-148),t.closePath(),t.fill(),t.fillStyle="#f2cc62",t.beginPath(),t.moveTo(-4,-118),t.quadraticCurveTo(48,-104,54,-58),t.lineTo(6,108),t.quadraticCurveTo(-4,116,-16,98),t.lineTo(-42,-48),t.quadraticCurveTo(-46,-104,-4,-118),t.closePath(),t.fill(),t.fillStyle="#c62828";const e=[[8,-62,16],[-18,-18,14],[16,8,15],[-8,42,13],[10,72,12]];for(const[n,s,r]of e)t.beginPath(),t.ellipse(n,s,r,r*.82,.3,0,Math.PI*2),t.fill();return t.restore(),t.fillStyle="#f0c14a",t.beginPath(),t.moveTo(168,318),t.quadraticCurveTo(150,372,176,404),t.quadraticCurveTo(196,368,188,322),t.closePath(),t.fill(),t.beginPath(),t.moveTo(214,338),t.quadraticCurveTo(206,392,232,424),t.quadraticCurveTo(248,384,236,340),t.closePath(),t.fill(),t.beginPath(),t.moveTo(252,328),t.quadraticCurveTo(258,378,244,408),t.quadraticCurveTo(232,372,238,330),t.closePath(),t.fill(),Oa(i)}function U1(i,t,e,n,s){i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+r*Math.PI/5,o=r%2===0?n:s,c=t+Math.cos(a)*o,l=e+Math.sin(a)*o;r===0?i.moveTo(c,l):i.lineTo(c,l)}i.closePath(),i.fill()}function F1(i,t,e){const n=`${i}:${t}:${e}`,s=Lh.get(n);if(s)return s;const r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");a.fillStyle=$e(t),a.fillRect(0,0,512,512);const o=$e(e);switch(i){case"tee":a.fillStyle=o,a.fillRect(0,0,512,54),a.beginPath(),a.moveTo(176,54),a.quadraticCurveTo(256,118,336,54),a.lineTo(336,78),a.quadraticCurveTo(256,142,176,78),a.closePath(),a.fill(),a.fillRect(0,468,512,44);break;case"hoodie":a.fillStyle=qe($e(t),-18),a.beginPath(),a.moveTo(150,0),a.quadraticCurveTo(256,150,362,0),a.lineTo(362,70),a.quadraticCurveTo(256,188,150,70),a.closePath(),a.fill(),a.strokeStyle=o,a.lineWidth=10,a.beginPath(),a.moveTo(214,78),a.lineTo(206,168),a.moveTo(298,78),a.lineTo(306,168),a.stroke(),a.fillStyle=o,a.beginPath(),a.arc(206,176,10,0,Math.PI*2),a.arc(306,176,10,0,Math.PI*2),a.fill(),a.fillStyle="rgba(0,0,0,0.2)",a.fillRect(118,318,276,118),a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=8,a.strokeRect(118,318,276,118);break;case"denim":case"bacon":{const l=i==="bacon"?"#4a4f57":$e(t);a.fillStyle=l,a.fillRect(0,0,512,512),a.fillStyle=i==="bacon"?"#6d7c88":"#f5f5f5",a.fillRect(188,64,136,372),i==="bacon"&&(a.fillStyle="#d7dee4",a.beginPath(),a.ellipse(256,210,46,28,0,0,Math.PI*2),a.fill(),a.fillRect(214,206,84,10),a.fillStyle="#2f3a42",a.fillRect(236,188,40,8)),a.fillStyle=i==="bacon"?"#3d424a":qe($e(t),-24),a.fillRect(0,0,180,512),a.fillRect(332,0,180,512),a.fillStyle=i==="bacon"?"#5c6570":o,a.fillRect(164,0,28,512),a.fillRect(320,0,28,512),a.fillStyle="#cfd8dc";for(let h=108;h<420;h+=62)a.beginPath(),a.arc(178,h,8,0,Math.PI*2),a.arc(334,h,8,0,Math.PI*2),a.fill();a.fillStyle=i==="bacon"?"#2f3338":qe($e(t),-36),a.fillRect(0,0,512,42);break}case"varsity":a.fillStyle=o,a.fillRect(0,0,92,512),a.fillRect(420,0,92,512),a.fillRect(0,0,512,62),a.fillStyle="#fffde7",a.font="bold 148px sans-serif",a.textAlign="center",a.fillText("P",256,310),a.fillStyle="rgba(255,255,255,0.2)",a.fillRect(92,468,328,18);break;case"flannel":a.fillStyle=o;for(let l=0;l<512;l+=64)a.fillRect(l,0,22,512);for(let l=0;l<512;l+=64)a.fillRect(0,l,512,22);a.fillStyle="rgba(0,0,0,0.18)";for(let l=32;l<512;l+=64)a.fillRect(l,0,10,512);for(let l=32;l<512;l+=64)a.fillRect(0,l,512,10);a.fillStyle=qe($e(t),-30),a.fillRect(0,0,512,50);break;case"graphic":a.fillStyle=o,a.fillRect(0,0,512,50),U1(a,256,236,92,40),a.fillStyle="#fffde7",a.font="bold 54px sans-serif",a.textAlign="center",a.fillText("PARK",256,400),a.fillStyle=o,a.fillRect(0,468,512,44);break;case"pizza":{D1(a,t),a.fillStyle=o,a.fillRect(0,0,512,62),a.fillStyle=qe(o,18);for(let l=10;l<512;l+=22)a.fillRect(l,8,8,46);a.fillStyle=qe($e(t),-28),a.fillRect(0,430,512,82),a.fillStyle=qe(o,-8),a.fillRect(0,438,512,16),a.fillRect(0,468,512,16),a.fillRect(0,496,512,16);break}case"track":a.fillStyle=$e(t),a.fillRect(0,0,512,512),a.fillStyle=o,a.fillRect(0,0,512,54),a.fillRect(118,0,36,512),a.fillRect(358,0,36,512),a.fillStyle="#ffffff",a.fillRect(236,70,40,360),a.fillStyle=qe($e(t),-28),a.fillRect(0,454,512,58);break;default:{const l=i;throw new Error(`Unhandled outfit ${l}`)}}const c=Oa(r);return Lh.set(n,c),c}function O1(i,t,e=16119285){const n=`${i}:${t}:${e}`,s=Ih.get(n);if(s)return s;const r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");if(a.fillStyle=$e(t),a.fillRect(0,0,512,512),i==="jeans"){for(let c=0;c<512;c+=4)for(let l=0;l<512;l+=4){const h=(l*13+c*29)%17-8;a.fillStyle=qe($e(t),h),a.fillRect(l,c,4,4)}a.fillStyle="rgba(168,176,184,0.22)",a.fillRect(0,150,512,18),a.fillRect(0,300,512,20),a.fillStyle="rgba(0,0,0,0.32)",a.fillRect(0,456,512,56)}else a.fillStyle=qe($e(t),-28),a.fillRect(0,0,512,58),a.fillStyle="#ffd54f",a.fillRect(236,16,40,26);if(a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=6,i==="khaki"){for(let c=78;c<430;c+=28)a.beginPath(),a.moveTo(0,c),a.lineTo(512,c+16),a.stroke();a.strokeStyle="rgba(0,0,0,0.28)",a.lineWidth=8,a.strokeRect(78,92,110,86),a.strokeRect(324,92,110,86),a.beginPath(),a.moveTo(256,58),a.lineTo(256,430),a.stroke(),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,250,512,18)}else i==="shorts"||i==="cargo"?(a.fillStyle=qe($e(t),16),a.fillRect(0,300,512,70),a.strokeStyle="rgba(0,0,0,0.22)",a.lineWidth=8,a.strokeRect(86,96,104,78),a.strokeRect(322,96,104,78),i==="cargo"&&(a.strokeRect(70,210,120,90),a.strokeRect(322,210,120,90))):i==="joggers"&&(a.fillStyle=qe($e(t),-18),a.fillRect(0,430,512,40),a.fillStyle="rgba(255,255,255,0.16)",a.fillRect(36,70,18,360),a.fillRect(458,70,18,360));a.fillStyle=qe($e(t),-34),a.fillRect(0,468,512,44);const o=Oa(r);return Ih.set(n,o),o}function z1(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");for(let n=0;n<8;n++)for(let s=0;s<8;s++)t.fillStyle=(s+n)%2===0?"#f7f3ea":"#243040",t.fillRect(s*16,n*16,16,16),t.fillStyle="rgba(255,255,255,0.08)",t.fillRect(s*16+2,n*16+2,12,3);const e=new Ni(i);return e.wrapS=Gn,e.wrapT=Gn,e.repeat.set(4,4),e.colorSpace=Ne,e.anisotropy=4,e}function mr(i,t=1,e=1){const n=new Ni(i);return n.wrapS=Gn,n.wrapT=Gn,n.repeat.set(t,e),n.colorSpace=Ne,n.anisotropy=4,n}function B1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#43a047",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",e.fillRect(0,n,256,8);for(let n=0;n<900;n++){const s=n*47%256,r=n*91%256;e.fillStyle=n%3===0?"rgba(129, 199, 84, 0.55)":"rgba(27, 94, 32, 0.35)",e.fillRect(s,r,2,3)}return mr(t,28,28)}function k1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#cbb892",e.fillRect(0,0,256,256);const n=32;for(let s=0;s<256;s+=n)for(let r=0;r<256;r+=n){const a=(r+s)/n%2===0?10:-8;e.fillStyle=qe("#d7c4a0",a),e.fillRect(r+2,s+2,n-4,n-4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(r+4,s+4,n-10,3)}e.strokeStyle="rgba(120, 96, 64, 0.35)",e.lineWidth=2;for(let s=0;s<=256;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();return mr(t,1,1)}function fr(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");for(let e=0;e<128;e+=16){t.fillStyle=e%32===0?"#a67c52":"#8d623c",t.fillRect(0,e,256,15),t.fillStyle="rgba(255, 236, 200, 0.18)",t.fillRect(0,e+2,256,2),t.fillStyle="rgba(62, 39, 22, 0.28)",t.fillRect(0,e+14,256,2);for(let n=12;n<256;n+=48)t.fillStyle="rgba(90, 52, 28, 0.18)",t.fillRect(n,e+4,18,6)}return mr(i,2,2)}function gr(i="#e53935",t="#fff8e1"){const e=document.createElement("canvas");e.width=128,e.height=64;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");for(let s=0;s<128;s+=16)n.fillStyle=s/16%2===0?i:t,n.fillRect(s,0,16,64);return n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,128,8),mr(e,2,1)}function md(i="#f6c445"){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");return e.fillStyle=i,e.fillRect(0,0,128,128),e.strokeStyle="rgba(255,255,255,0.28)",e.lineWidth=6,e.beginPath(),e.arc(64,64,46,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(120, 40, 20, 0.22)",e.lineWidth=3,e.beginPath(),e.arc(64,64,28,0,Math.PI*2),e.stroke(),mr(t,1,1)}function G1(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.fillStyle="#3a3f46",t.fillRect(0,0,128,64),t.fillStyle="#f2c14e";for(let n=0;n<128;n+=32)t.beginPath(),t.moveTo(n+6,18),t.lineTo(n+22,32),t.lineTo(n+6,46),t.closePath(),t.fill();const e=new Ni(i);return e.wrapS=Gn,e.wrapT=Gn,e.repeat.set(4,1),e.colorSpace=Ne,e}function H1(i,t){const e=document.createElement("canvas");e.width=512,e.height=160;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");n.clearRect(0,0,512,160),n.font="900 78px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=14,n.strokeStyle="rgba(18, 22, 28, 0.88)",n.strokeText(i,256,84,480),n.fillStyle=t,n.fillText(i,256,84,480);const s=new Ni(e);s.colorSpace=Ne;const r=new pr({map:s,transparent:!0,depthWrite:!1}),a=new Fl(r);return a.scale.set(4.2,1.3,1),a}function xn(i,t,e="rgba(12, 18, 28, 0.72)"){const n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.clearRect(0,0,512,128),s.fillStyle=e,Ai(s,16,24,480,80,28),s.fill(),s.strokeStyle="rgba(255,255,255,0.38)",s.lineWidth=4,Ai(s,16,24,480,80,28),s.stroke(),s.fillStyle=t,s.font="bold 42px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,66,450);const r=new Ni(n);r.colorSpace=Ne;const a=new pr({map:r,transparent:!0,depthWrite:!1}),o=new Fl(a);return o.scale.set(6.4,1.6,1),o.userData.canvas=n,o.userData.texture=r,o}function V1(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=160;const r=new Ni(s);r.colorSpace=Ne;const a=new pr({map:r,transparent:!0,depthWrite:!1}),o=new Fl(a);return o.scale.set(n?3.8:3.2,n?1.2:1.02,1),o.userData.canvas=s,o.userData.texture=r,gd(o,i,t,e,n),o}function gd(i,t,e,n,s){const r=i.userData.canvas,a=i.userData.texture;if(!r||!a)return;const o=r.getContext("2d");if(!o)return;o.clearRect(0,0,r.width,r.height),o.fillStyle=s?"rgba(40, 8, 16, 0.82)":"rgba(12, 18, 28, 0.78)",Ai(o,18,12,476,136,26),o.fill(),o.strokeStyle=s?"rgba(255, 82, 82, 0.7)":"rgba(255,255,255,0.38)",o.lineWidth=4,Ai(o,18,12,476,136,26),o.stroke(),o.fillStyle=s?"#ffe082":"#ffffff",o.font="bold 40px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(t,256,52,440);const c=Math.max(0,Math.min(1,e/Math.max(1,n)));o.fillStyle="rgba(0,0,0,0.45)",Ai(o,56,88,400,36,16),o.fill(),o.fillStyle=c>.45?"#69f0ae":c>.2?"#ffd54f":"#ff5252",Ai(o,56,88,Math.max(18,400*c),36,16),o.fill(),a.needsUpdate=!0}function Dh(i,t,e,n="rgba(12, 18, 28, 0.72)"){const s=i.userData.canvas,r=i.userData.texture;if(!s||!r)return;const a=s.getContext("2d");a&&(a.clearRect(0,0,s.width,s.height),a.fillStyle=n,Ai(a,16,24,480,80,28),a.fill(),a.strokeStyle="rgba(255,255,255,0.38)",a.lineWidth=4,Ai(a,16,24,480,80,28),a.stroke(),a.fillStyle=e,a.font="bold 42px Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,256,66,450),r.needsUpdate=!0)}function Ai(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const xd="tpt_avatar_v3",yi={shirt:"pizza",pants:"dark",shoes:"tan",skin:"classic",hair:"none",face:"smile"},Xl=[{id:"pizza",name:"Pizza Sweatshirt",swatch:"#6d8eae"},{id:"hoodie",name:"Black Hoodie",swatch:"#212121"},{id:"varsity",name:"Red Varsity Jacket",swatch:"#c62828"},{id:"vip",name:"Park VIP Tee",swatch:"#1b5e20"},{id:"denim",name:"Denim Jacket",swatch:"#1565c0"},{id:"flannel",name:"Green Flannel",swatch:"#2e7d32"},{id:"track",name:"Neon Track Jacket",swatch:"#00c853"},{id:"classic",name:"Classic Roblox Blue Torso",swatch:"#0d69ac"}],ql=[{id:"dark",name:"Dark Jeans",swatch:"#2a2d33"},{id:"blue",name:"Blue Denim",swatch:"#1e4d8c"},{id:"joggers",name:"Black Joggers",swatch:"#212121"},{id:"khaki",name:"Khaki Pants",swatch:"#c2b280"},{id:"cargo",name:"Cargo Shorts",swatch:"#6d6a4f"},{id:"classic",name:"Classic Roblox Green Legs",swatch:"#4b974b"}],Yl=[{id:"tan",name:"Tan Sneakers",swatch:"#9b6326"},{id:"red",name:"Red High-Tops",swatch:"#c62828"},{id:"white",name:"White Sneakers",swatch:"#f4f1ea"},{id:"black",name:"Black Kicks",swatch:"#212121"},{id:"blue",name:"Blue Runners",swatch:"#1565c0"}],Zl=[{id:"classic",name:"Classic Light",swatch:"#cfd2d6"},{id:"fair",name:"Fair",swatch:"#f3d7c4"},{id:"warm",name:"Warm Tan",swatch:"#e0b089"},{id:"medium",name:"Medium",swatch:"#c68642"},{id:"deep",name:"Deep Brown",swatch:"#6d4c41"},{id:"yellow",name:"Classic Yellow",swatch:"#f5cd30"}],$l=[{id:"none",name:"None (Classic)"},{id:"bacon",name:"Bacon Hair",swatch:"#3b2414"},{id:"spiky",name:"Spiky Hair",swatch:"#1a1a1a"},{id:"ponytail",name:"Ponytail",swatch:"#f6d365"},{id:"curly",name:"Curly Afro",swatch:"#1a1a1a"},{id:"cap",name:"Red Cap",swatch:"#c62828"},{id:"crown",name:"Crown",swatch:"#ffd54f"}],Kl=[{id:"smile",name:"Classic Smile"},{id:"checkit",name:"Check It"},{id:"chill",name:"Chill"},{id:"winning",name:"Winning Smile"},{id:"shades",name:"Cool Shades"}],Nh={pizza:{shirt:2312818,outfit:"pizza",accent:1717584,arms:"shirt"},hoodie:{shirt:2171169,outfit:"hoodie",accent:4342338,arms:"shirt"},varsity:{shirt:12986408,outfit:"varsity",accent:16775393,arms:"shirt"},vip:{shirt:1793568,outfit:"graphic",accent:16766287,arms:"shirt"},denim:{shirt:1402304,outfit:"denim",accent:9489145,arms:"shirt"},flannel:{shirt:3046706,outfit:"flannel",accent:1793568,arms:"shirt"},track:{shirt:51283,outfit:"track",accent:16771584,arms:"shirt"},classic:{shirt:879020,outfit:"tee",accent:879020,arms:"skin"}},Uh={dark:{pants:2435374,pantsStyle:"jeans"},blue:{pants:1985932,pantsStyle:"jeans"},joggers:{pants:2171169,pantsStyle:"joggers"},khaki:{pants:12759680,pantsStyle:"khaki"},cargo:{pants:7170639,pantsStyle:"cargo"},classic:{pants:4953931,pantsStyle:"classic"}},Fh={classic:13619926,fair:15980484,warm:14725257,medium:13010498,deep:7162945,yellow:16108848};function W1(i){return new Set(i.map(t=>t.id))}function Ms(i,t,e){return typeof i=="string"&&W1(t).has(i)?i:e}function Oh(i){const t=Nh[i.shirt]??Nh.pizza,e=Uh[i.pants]??Uh.dark,n=i.hair,s=n==="cap"?"cap":n==="crown"?"crown":"none",r=n==="bacon"||n==="spiky"||n==="ponytail"||n==="curly"?n:"none",a=i.face==="checkit"||i.face==="chill"||i.face==="winning"||i.face==="shades"?i.face:"smile",o=i.shoes==="red"||i.shoes==="white"||i.shoes==="black"||i.shoes==="blue"?i.shoes:"tan";return{...t,...e,skin:Fh[i.skin]??Fh.classic,face:!0,faceStyle:a,hair:r,hairColor:n==="ponytail"?16175973:n==="bacon"?3875860:1710618,accessory:s,shoeStyle:o,shoe:o==="tan"?10183462:16119285}}function X1(){try{const i=localStorage.getItem(xd);if(!i)return{...yi};const t=JSON.parse(i);return{shirt:Ms(t.shirt,Xl,yi.shirt),pants:Ms(t.pants,ql,yi.pants),shoes:Ms(t.shoes,Yl,yi.shoes),skin:Ms(t.skin,Zl,yi.skin),hair:Ms(t.hair,$l,yi.hair),face:Ms(t.face,Kl,yi.face)}}catch{return{...yi}}}function q1(i){try{localStorage.setItem(xd,JSON.stringify(i))}catch{}}function Y1(i){switch(i){case"shirt":return Xl;case"pants":return ql;case"shoes":return Yl;case"skin":return Zl;case"hair":return $l;case"face":return Kl;default:{const t=i;throw new Error(`Unhandled outfit part ${t}`)}}}function W(i,t={}){return new Bn({color:i,roughness:.28,metalness:.06,clearcoat:.78,clearcoatRoughness:.16,envMapIntensity:1.2,...t})}function xe(i,t={}){return new Bn({color:i,roughness:.35,metalness:.02,clearcoat:.18,clearcoatRoughness:.42,envMapIntensity:.85,...t})}function Ge(i,t={}){return W(i,{roughness:.2,metalness:.86,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.35,...t})}function Jl(i,t={}){return W(i,{roughness:.9,metalness:.02,clearcoat:.04,clearcoatRoughness:.8,envMapIntensity:.35,...t})}function ta(i){const t=Array.isArray(i)?i[0]:i;return t instanceof Bn?t:null}const Ut=1.18,rr=Ut*2,En=Ut*2,Pa=Ut,le=Ut,Ee=Ut*2,zh=Ut*.03,_d=Ut*.07,kn=Ut*.64,Ps=Ut*1.14,Z1=Ee+En+Ut*.08+Ps*.5,Bh=-Math.PI/2;let ea=null,kh=null,Gh=null,Hh=null,Vh=null,Wh=null;function $1(){if(ea)return ea;const i=kn,t=Ps*.5;return ea=new kl([new gt(.01,-t),new gt(i*.62,-t),new gt(i*.9,-t+i*.16),new gt(i,-t+i*.34),new gt(i*1.01,0),new gt(i,t-i*.34),new gt(i*.9,t-i*.16),new gt(i*.62,t),new gt(.01,t)],36),ea}function Mo(i,t,e,n,s){const r=new Je(i,t,e,4,n),a=r.getAttribute("position");for(let o=0;o<a.count;o++){const c=a.getX(o),l=a.getY(o),h=a.getZ(o),d=(l+t/2)/t;if(s==="torso"){const u=.86+d*.16,f=.9+Math.sin(Math.min(1,d*1.05)*Math.PI)*.08;a.setXYZ(o,c*u,l,h*f)}else if(s==="arm"){const u=.82+d*.18;a.setXYZ(o,c*u,l,h*u)}else{const u=.94+d*.06;a.setXYZ(o,c*u,l,h*(.96+d*.04))}}return a.needsUpdate=!0,r.computeVertexNormals(),r}function K1(i){switch(i){case"torso":return kh??(kh=Mo(rr,En,Pa*.96,Ut*.18,"torso")),kh;case"arm":return Gh??(Gh=Mo(le*.98,Ee,le*.98,Ut*.18,"arm")),Gh;case"leg":return Hh??(Hh=Mo(le*1.02,Ee,le*1.02,Ut*.14,"leg")),Hh;default:{const t=i;throw new Error(`Unhandled limb ${t}`)}}}function $s(i,t){const e=new Z(K1(i),t);return e.castShadow=!0,e.receiveShadow=!0,e}function vd(i){return xe(i,{roughness:.4,metalness:.02,clearcoat:.12})}function Pe(i,t,e,n){Vh??(Vh=new Je(1,1,1,2,.08));const s=new Z(Vh,vd(n));return s.scale.set(i,t,e),s.castShadow=!0,s}function oi(i,t){Wh??(Wh=new Wt(1,10,8));const e=new Z(Wh,vd(t));return e.scale.setScalar(i),e.castShadow=!0,e}function J1(i,t,e){const n=new Ft,s=new Z($1(),xe(i));if(s.castShadow=!0,s.receiveShadow=!0,n.add(s),t){const r=new Z(new es(kn*1.42,Ps*.72),new Te({map:I1(e),transparent:!0,depthWrite:!1}));r.position.set(0,Ps*.02,kn*1.01),n.add(r)}return n}function Vi(i,t,e=Ps*.28){const n=Pe(kn*1.85,Ps*.28,kn*1.7,t);n.position.set(0,e,-kn*.04),i.add(n)}function Q1(i,t,e){const n=kn;switch(t){case"none":return;case"bacon":{Vi(i,e,n*.42);const s=[[.28,.52,.62,.72,.28,.38,.42,.18,-.55],[-.22,.56,.66,.78,.26,.36,.28,-.16,.48],[.04,.68,.48,.62,.24,.34,.55,.04,-.08],[.78,.16,.22,.34,.78,.48,.08,.28,-.22],[-.8,.12,.16,.34,.82,.5,.06,-.26,.24],[.7,.08,-.52,.38,.72,.42,-.16,.42,.1],[-.68,.04,-.56,.4,.76,.44,-.14,-.38,-.08],[.06,.02,-.86,.92,.78,.38,-.32,0,0],[.26,.78,-.08,.62,.28,.58,.62,.2,-.18],[-.3,.74,-.12,.58,.26,.54,.55,-.22,.16],[.48,.38,.34,.4,.42,.34,.18,.32,-.4],[-.46,.34,.3,.38,.44,.34,.14,-.3,.36]];for(const[r,a,o,c,l,h,d,u,f]of s){const g=Pe(c*n*1.15,l*n*1.15,h*n*1.15,e);g.position.set(r*n*1.15,a*n*1.15,o*n*1.15),g.rotation.set(d,u,f),i.add(g)}return}case"spiky":{Vi(i,e,n*.4);const s=[[0,1.05,.02,.34,.95,.12,0],[.34,.96,.12,.3,.86,-.38,.2],[-.36,.94,.08,.3,.84,-.34,-.2],[.22,.9,-.26,.28,.8,.46,.16],[-.18,.88,-.3,.28,.78,.44,-.14],[.58,.62,.16,.28,.74,-.12,.58],[-.6,.6,.12,.28,.74,-.1,-.58],[.08,.78,.5,.26,.7,-.78,.06],[-.06,.74,-.56,.26,.68,.64,-.04]];for(const[o,c,l,h,d,u,f]of s){const g=Pe(h*n*1.2,d*n*1.2,h*n*1.2,e);g.position.set(o*n*1.15,c*n*1.15,l*n*1.15),g.rotation.set(u,0,f),i.add(g)}const r=Pe(n*.38,n*.72,n*.62,e);r.position.set(-n*.98,n*.12,n*.04);const a=Pe(n*.38,n*.72,n*.62,e);a.position.set(n*.98,n*.12,n*.04),i.add(r,a);return}case"long":case"wavy":{Vi(i,e,n*.42);const s=Pe(n*1.55,n*.32,n*.4,e);s.position.set(.02,n*.4,n*.78),s.rotation.x=.32;const r=t==="long"?n*1.85:n*1.4,a=Pe(n*.42,r,n*.7,e);a.position.set(-n*1.02,-r*.28,-.02),a.rotation.z=.08;const o=Pe(n*.42,r,n*.7,e);o.position.set(n*1.02,-r*.28,-.02),o.rotation.z=-.08;const c=Pe(n*1.45,t==="long"?n*2.05:n*1.5,n*.46,e);if(c.position.set(0,t==="long"?-n*.62:-n*.36,-n*.92),i.add(s,a,o,c),t==="wavy"){const l=oi(n*.36,e);l.position.set(-n*.95,-n*.82,n*.12);const h=oi(n*.36,e);h.position.set(n*.95,-n*.82,n*.12),i.add(l,h)}return}case"ponytail":{Vi(i,e,n*.4);const s=Pe(n*1.4,n*.28,n*.36,e);s.position.set(0,n*.38,n*.8);const r=oi(n*.18,16744619);r.position.set(0,n*.4,-n*1.02);const a=Pe(n*.46,n*1.35,n*.46,e);a.position.set(0,-n*.28,-n*1.18),a.rotation.x=.32;const o=oi(n*.4,e);o.position.set(0,-n*.95,-n*1.32),i.add(s,r,a,o);return}case"pigtails":{Vi(i,e,n*.4);const s=Pe(n*1.4,n*.26,n*.34,e);s.position.set(0,n*.4,n*.8);const r=oi(n*.16,4244735);r.position.set(-n*1.02,n*.22,-n*.08);const a=oi(n*.16,4244735);a.position.set(n*1.02,n*.22,-n*.08);const o=Pe(n*.4,n*1.1,n*.4,e);o.position.set(-n*1.16,-n*.36,-n*.06),o.rotation.z=.22;const c=Pe(n*.4,n*1.1,n*.4,e);c.position.set(n*1.16,-n*.36,-n*.06),c.rotation.z=-.22;const l=oi(n*.36,e);l.position.set(-n*1.24,-n*.95,-n*.04);const h=oi(n*.36,e);h.position.set(n*1.24,-n*.95,-n*.04),i.add(s,r,a,o,c,l,h);return}case"curly":{const s=[[0,.7,-.04,.56],[.5,.54,.18,.44],[-.5,.54,.18,.44],[.4,.56,-.42,.42],[-.4,.56,-.42,.42],[0,.5,-.72,.44],[.82,.22,.1,.42],[-.82,.22,.1,.42],[.68,.16,-.48,.4],[-.68,.16,-.48,.4],[.18,.86,.14,.34],[-.24,.84,-.1,.34],[.48,.34,.54,.32],[-.48,.34,.54,.32]];for(const[r,a,o,c]of s){const l=oi(c*n,e);l.position.set(r*n,a*n,o*n),i.add(l)}return}case"sidesweep":{Vi(i,e,n*.42);const s=Pe(n*1.35,n*.34,n*.46,e);s.position.set(n*.26,n*.38,n*.78),s.rotation.z=-.38;const r=Pe(n*.46,n*.9,n*.82,e);r.position.set(-n*.98,n*.04,n*.02);const a=Pe(n*1.2,n*.7,n*.46,e);a.position.set(.04,n*.12,-n*.88);const o=Pe(n*.58,n*.34,n*.58,e);o.position.set(n*.46,n*.66,n*.16),o.rotation.z=-.4,i.add(s,r,a,o);return}case"bob":{Vi(i,e,n*.42);const s=Pe(n*1.48,n*.3,n*.38,e);s.position.set(0,n*.36,n*.82);const r=Pe(n*.4,n*1.02,n*.82,e);r.position.set(-n*1.02,-n*.16,0);const a=Pe(n*.4,n*1.02,n*.82,e);a.position.set(n*1.02,-n*.16,0);const o=Pe(n*1.4,n*1.02,n*.4,e);o.position.set(0,-n*.14,-n*.9),i.add(s,r,a,o);return}default:{const s=t;throw new Error(`Unhandled hair ${s}`)}}}function j1(i,t,e,n){const s=n==="none"?0:kn*.22,r=kn;switch(t){case"none":return;case"cap":case"capBack":{const a=e===12986408?1710618:e,o=new Z(new Pt(r*1.12,r*1.12,r*.1,18),xe(a));o.position.set(0,r*.42+s,t==="capBack"?-r*.38:r*.32),o.scale.z=1.15;const c=new Z(new Wt(r*.92,16,10,0,Math.PI*2,0,Math.PI/2),xe(e));c.position.y=r*.48+s;const l=new Z(new Wt(r*.1,8,6),xe(16777215));l.position.y=r*1.28+s,i.add(o,c,l);return}case"phones":{const a=new Z(new ue(r*1.05,r*.08,8,16,Math.PI),xe(e));a.rotation.z=Math.PI,a.position.y=r*.16+s*.4;const o=new Z(new Pt(r*.28,r*.28,r*.18,12),xe(e));o.rotation.z=Math.PI/2,o.position.set(-r*1.05,.02,0);const c=o.clone();c.position.x=r*1.05,i.add(a,o,c);return}case"beanie":{const a=new Z(new Wt(r*1.05,14,10,0,Math.PI*2,0,Math.PI/1.7),xe(e));a.position.y=r*.28+s*.3;const o=new Z(new ue(r*.92,r*.12,8,16),xe(e));o.rotation.x=Math.PI/2,o.position.y=r*.28,i.add(a,o);return}case"visor":{const a=new Z(new ue(r*1.02,r*.07,8,16),xe(e));a.rotation.x=Math.PI/2,a.position.y=r*.22+s*.2;const o=new Z(new Je(r*1.55,r*.08,r*.55,2,.03),xe(e));o.position.set(0,r*.2,r*.72),i.add(a,o);return}case"crown":{const a=new Z(new Pt(r*.72,r*.8,r*.2,8),xe(16766287,{metalness:.45,roughness:.28}));a.position.y=r*.82+s,i.add(a);for(let o=0;o<5;o++){const c=new Z(new Vn(r*.11,r*.34,5),xe(16769154,{metalness:.4,roughness:.26})),l=o/5*Math.PI*2;c.position.set(Math.cos(l)*r*.56,r*1.05+s,Math.sin(l)*r*.56),i.add(c)}return}default:{const a=t;throw new Error(`Unhandled accessory ${a}`)}}}function t_(i){switch(i){case"tan":return{upper:10183462,toe:16777215,lace:16777215,sole:3817285};case"red":return{upper:12986408,toe:16250094,lace:16777215,sole:1710618};case"white":return{upper:16052714,toe:16777215,lace:14737632,sole:3355443};case"black":return{upper:2171169,toe:4342338,lace:12434877,sole:1118481};case"blue":return{upper:1402304,toe:16250094,lace:16777215,sole:1710618};default:{const t=i;throw new Error(`Unhandled shoe ${t}`)}}}function Xh(i,t){const e=new Ft;e.position.y=-Ee+Ut*.02;const n=new Z(new Wt(le*.34,14,12),i);n.scale.set(1.05,.72,.78),n.position.set(0,-le*.06,Ut*.04),n.castShadow=!0;const s=new Z(new Ji(le*.12,le*.26,5,8),i);s.position.set(t*-le*.3,-le*.02,le*.16),s.rotation.set(.7,t*.2,t*1.15),s.castShadow=!0;const r=new Ft;for(let a=0;a<3;a++){const o=new Z(new Ji(le*.09,le*.24,4,8),i);o.position.set((a-1)*le*.15,-le*.28,le*.12),o.rotation.x=1.15,o.rotation.z=t*-.18,o.castShadow=!0,r.add(o)}return e.add(n,s,r),e}function qh(i){const t=t_(i),e=new Ft;e.position.y=-Ee;const n=new Z(new Je(le*1.02,Ut*.14,le*1.42,2,Ut*.05),xe(t.sole,{roughness:.72}));n.position.set(0,Ut*.07,Ut*.12),n.castShadow=!0;const s=new Z(new Je(le*.94,Ut*.32,le*1.12,3,Ut*.1),xe(t.upper,{roughness:.5}));s.position.set(0,Ut*.28,Ut*.02),s.castShadow=!0;const r=new Z(new Je(le*.78,Ut*.2,le*.4,3,Ut*.08),xe(t.toe,{roughness:.38}));r.position.set(0,Ut*.22,Ut*.5),r.castShadow=!0;const a=new Z(new Je(le*.34,Ut*.05,le*.38,2,Ut*.02),xe(t.lace,{roughness:.35}));a.position.set(0,Ut*.44,Ut*.14);const o=a.clone();return o.position.z=Ut*.28,e.add(n,s,r,a,o),e}function Yh(i){const t=new Z(new Pt(le*.46,le*.48,Ut*.2,16),i);return t.position.y=-Ee+Ut*.22,t.castShadow=!0,t}function e_(i,t,e,n){switch(t){case"hoodie":{const s=new Z(new Wt(kn*.72,12,8,0,Math.PI*2,0,Math.PI/1.55),xe(e));s.position.set(0,Ee+En-.08,-kn*.7),s.rotation.x=.7,i.add(s);return}case"varsity":{const s=new Z(new Je(rr*.72,Ut*.16,Pa*.82,2,_d*.6),xe(n));s.position.y=Ee+En-Ut*.08,i.add(s);return}case"tee":case"denim":case"flannel":case"graphic":case"bacon":case"pizza":case"track":return;default:{const s=t;throw new Error(`Unhandled outfit ${s}`)}}}function Ti(i){const t=i.skin??16108848,e=i.accent??16777215,n=i.outfit??"tee",s=i.hair??"none",r=i.hairColor??5125166,a=i.pantsStyle??"jeans",o=i.shoe??16119285,c=i.shoeStyle??"tan",l=new Ft,h=new Ft;l.add(h);const d=xe(16777215,{map:O1(a,i.pants,o),roughness:.52,clearcoat:.08}),u=xe(16777215,{map:F1(n,i.shirt,e),roughness:.5,clearcoat:.08}),f=xe(t,{roughness:.46,clearcoat:.1}),g=i.arms==="skin"?f:u,_=le*.5+zh*.5,p=new Ft;p.position.set(-_,Ee,0);const m=$s("leg",d);m.scale.y=.9,m.position.y=-Ee/2+Ut*.12,p.add(m,qh(c));const M=new Ft;M.position.set(_,Ee,0);const T=$s("leg",d);T.scale.y=.9,T.position.y=-Ee/2+Ut*.12,M.add(T,qh(c));const w=$s("torso",u);if(w.position.y=Ee+En/2,n==="pizza"){const K=new Z(new es(rr*.92,En*.92),new Te({map:N1(),transparent:!0,depthWrite:!1}));K.position.set(.02,Ee+En*.5,Pa*.52),h.add(K)}const A=new Ft;A.position.set(-1.8054000000000001,Ee+En,0);const b=$s("arm",g);b.position.y=-Ee/2;const x=new Z(new Wt(le*.4,12,10),g);x.position.y=-le*.08,x.castShadow=!0,A.add(b,x,Xh(f,-1)),i.arms!=="skin"&&A.add(Yh(xe(e,{roughness:.55})));const y=new Ft;y.position.set(rr/2+le/2+zh,Ee+En,0);const L=$s("arm",g);L.position.y=-Ee/2;const R=new Z(new Wt(le*.4,12,10),g);R.position.y=-le*.08,R.castShadow=!0,y.add(L,R,Xh(f,1)),i.arms!=="skin"&&y.add(Yh(xe(e,{roughness:.55})));const U=new Z(new Pt(Ut*.16,Ut*.18,Ut*.12,10),f);if(U.position.y=Ee+En+Ut*.04,U.castShadow=!0,i.arms!=="skin"){const K=new Z(new ue(Ut*.32,Ut*.1,8,18),xe(e,{roughness:.55}));if(K.rotation.x=Math.PI/2,K.position.y=Ee+En-Ut*.01,K.castShadow=!0,h.add(K),n==="pizza"){const k=new Z(new Je(rr*.9,Ut*.2,Pa*.9,2,Ut*.05),xe(e,{roughness:.55}));k.position.y=Ee+Ut*.12,k.castShadow=!0,h.add(k)}}const F=J1(t,i.face!==!1,i.faceStyle??"smile");if(F.position.y=Z1,Q1(F,s,r),j1(F,i.accessory??"none",e,s),i.backpack){const K=new Z(new Je(Ut*.95,Ut*1.05,Ut*.42,2,_d),xe(e));K.position.set(0,Ee+En*.52,-.8732),K.castShadow=!0,h.add(K)}const D=new Ft;D.position.set(.04,-Ee+Ut*.12,Ut*.16),y.add(D);const G=new Z(new ue(3.15,.18,8,28,Math.PI*1.05),new Te({color:16777215,transparent:!0,opacity:0,side:Ke,depthWrite:!1,blending:ar}));G.rotation.x=Math.PI/2,G.position.set(.45,3.7,1.7),G.visible=!1;const V=new Z(new ue(2.65,.09,6,22,Math.PI*.72),new Te({color:16774338,transparent:!0,opacity:0,side:Ke,depthWrite:!1,blending:ar}));return V.rotation.x=Math.PI/2,V.position.set(.18,3.6,1.4),V.visible=!1,h.add(G,V),h.add(p,M,w,A,y,U,F),e_(h,n,i.shirt,e),{root:l,flip:h,head:F,torso:w,leftArm:A,rightArm:y,leftLeg:p,rightLeg:M,swordMount:D,slash:G,slashTrail:V}}function Ks(i,t){for(;i.swordMount.children.length;){const l=i.swordMount.children[0];i.swordMount.remove(l)}if(!t)return;const e=new Ft,n=new Z(new Ji(.12,.5,4,8),W(5913114,{roughness:.55,metalness:.05}));n.position.y=-.24;const s=new Z(new Je(1.05,.16,.3,2,.05),Ge(t.id==="wood"?13214570:15265526));s.position.y=.24,s.castShadow=!0;const r=t.id==="neon"||t.id==="rainbow"||t.id==="crown",a=new Z(new Je(.26,2.9,.56,2,.08),Ge(t.color,r?{emissive:new It(t.color),emissiveIntensity:t.id==="crown"?.35:.7}:{}));a.position.y=1.65,a.castShadow=!0,e.add(n,s,a),e.position.set(.14,-.06,.32),e.rotation.set(.35,0,-.55),i.swordMount.add(e);const o=i.slash.material;o instanceof Te&&o.color.setHex(t.trail);const c=i.slashTrail.material;c instanceof Te&&c.color.setHex(t.trail)}function n_(i){i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0,i.slash.visible=!1,i.slashTrail.visible=!1,i.leftArm.rotation.x=0,i.rightArm.rotation.x=0,i.leftArm.rotation.z=0,i.rightArm.rotation.z=0,i.leftLeg.rotation.x=0,i.rightLeg.rotation.x=0,i.leftLeg.rotation.z=0,i.rightLeg.rotation.z=0}function Js(i){i.leftLeg.rotation.x=Bh,i.rightLeg.rotation.x=Bh}function So(i,t){i.leftArm.rotation.x=t,i.rightArm.rotation.x=t,i.leftArm.rotation.z=-.08,i.rightArm.rotation.z=.08}function yo(i,t){i.leftArm.rotation.x=-2.42+t,i.rightArm.rotation.x=-2.42-t,i.leftArm.rotation.z=-.24,i.rightArm.rotation.z=.24}function i_(i){switch(i){case"horse":return{y:-Ee+.16,z:.04};case"seat":case"coaster":case"bumper":case"ship":case"drop":case"swing":return{y:-1.77,z:.06};default:{const t=i;throw new Error(`Unhandled ride pose ${t}`)}}}function Wi(i,t,e){const n=Math.sin(e*6)*.08;switch(n_(i),t){case"horse":i.flip.rotation.x=-.08,i.leftLeg.rotation.x=-1.05,i.rightLeg.rotation.x=-1.05,i.leftLeg.rotation.z=.62,i.rightLeg.rotation.z=-.62,So(i,-1.18);break;case"coaster":i.flip.rotation.x=-.08,Js(i),yo(i,n);break;case"bumper":i.flip.rotation.x=-.06,Js(i),So(i,-1.18);break;case"seat":case"ship":i.flip.rotation.x=-.04,Js(i),So(i,-.72);break;case"drop":i.flip.rotation.x=-.08,Js(i),yo(i,n*.5);break;case"swing":i.flip.rotation.x=-.06,Js(i),yo(i,n);break;default:{const s=t;throw new Error(`Unhandled ride pose ${s}`)}}}function gl(i,t,e,n,s){i.leftArm.rotation.z=-.21,i.rightArm.rotation.z=.21,i.leftLeg.rotation.z=-.122,i.rightLeg.rotation.z=.122,i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0;const r=e&&!n?Math.sin(t)*.95:0;if(e&&!n&&(i.flip.position.y=Math.abs(Math.sin(t))*.08),i.leftLeg.rotation.x=r,i.rightLeg.rotation.x=-r,i.leftArm.rotation.x=-r,s>0){const a=1-s/.28;i.rightArm.rotation.x=-1.4+a*2.4,i.rightArm.rotation.z=-.4+a*.8,i.slash.visible=!0,i.slashTrail.visible=!0,i.slash.rotation.z=-.8+a*1.8,i.slashTrail.rotation.z=-1.15+a*1.8;const o=i.slash.material;o instanceof Te&&(o.opacity=Math.max(0,.95-a));const c=i.slashTrail.material;c instanceof Te&&(c.opacity=Math.max(0,.55-a*.7))}else i.rightArm.rotation.x=r,i.rightArm.rotation.z=.21,i.slash.visible=!1,i.slashTrail.visible=!1;n&&(i.flip.position.y=0,i.flip.rotation.x=0,i.flip.rotation.z=0,i.leftLeg.rotation.x=.22,i.rightLeg.rotation.x=-.22,i.leftArm.rotation.x=-2.85,i.leftArm.rotation.z=.12,s<=0&&(i.rightArm.rotation.x=-2.85,i.rightArm.rotation.z=-.12))}const Zh=["none","bacon","spiky","long","ponytail","pigtails","curly","sidesweep","bob"],$h=[3875860,5125166,1710618,16175973,7162945,12986408],Kh=["smile","smile","chill","winning","superhappy","tongue"],Jh=["tee","hoodie","denim","graphic","bacon","flannel"],Qh=["none","none","none","cap","beanie","visor"];function bo(i){if(i%5===0)return{shirt:879020,pants:4953931,skin:16108848,face:!0,faceStyle:"smile",hair:"none",outfit:"tee",pantsStyle:"jeans",accessory:"none",accent:879020,arms:"skin",shoe:16108848,shoeStyle:"white"};if(i%5===1)return{shirt:4869975,pants:1718891,skin:15843965,face:!0,faceStyle:"smile",hair:"bacon",hairColor:3875860,outfit:"bacon",pantsStyle:"jeans",accessory:"none",accent:7175304,shoeStyle:"tan"};const t=[4367861,11225020,16754470,2533018,15684432,8280002];return{shirt:t[i%t.length],pants:i%2===0?3622735:2001125,skin:16108848,face:!0,faceStyle:Kh[i%Kh.length],accessory:Qh[i%Qh.length],accent:t[(i+2)%t.length],outfit:Jh[i%Jh.length],hair:Zh[i%Zh.length],hairColor:$h[i%$h.length],pantsStyle:i%2===0?"jeans":"shorts",backpack:i%4===0,shoeStyle:["tan","red","white","black","blue"][i%5]}}const Md=new P(28,46,18).normalize();function s_(){const i=new mi({side:rn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:Md.clone()},night:{value:0},golden:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vDir = normalize(world.xyz - cameraPosition);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 sunDir;
      uniform float night;
      uniform float golden;
      varying vec3 vDir;
      void main() {
        vec3 dir = normalize(vDir);
        float h = dir.y;
        vec3 zenith = mix(vec3(0.16, 0.46, 0.96), vec3(0.03, 0.05, 0.16), night);
        vec3 mid = mix(vec3(0.42, 0.74, 1.0), vec3(0.08, 0.1, 0.28), night);
        vec3 horizon = mix(vec3(0.86, 0.93, 0.98), vec3(0.18, 0.12, 0.28), night);
        vec3 ground = mix(vec3(0.62, 0.76, 0.48), vec3(0.08, 0.1, 0.12), night);
        zenith = mix(zenith, vec3(0.22, 0.28, 0.62), golden * (1.0 - night));
        mid = mix(mid, vec3(0.95, 0.52, 0.32), golden * (1.0 - night));
        horizon = mix(horizon, vec3(1.0, 0.62, 0.34), golden * (1.0 - night));
        vec3 col = mix(horizon, mid, smoothstep(-0.02, 0.28, h));
        col = mix(col, zenith, smoothstep(0.22, 0.78, h));
        col = mix(ground, col, smoothstep(-0.18, 0.04, h));
        float sun = pow(max(dot(dir, sunDir), 0.0), 220.0);
        float glow = pow(max(dot(dir, sunDir), 0.0), 8.0);
        col += vec3(1.0, 0.86, 0.55) * glow * (0.28 + golden * 0.35) * (1.0 - night * 0.85);
        col += vec3(1.0, 0.96, 0.82) * sun * 1.8 * (1.0 - night);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),t=new Z(new Wt(340,28,18),i);return t.frustumCulled=!1,t}function r_(){const t=new Float32Array(540);for(let s=0;s<180;s++){const r=Math.random()*Math.PI*2,a=.18+Math.random()*.78,o=Math.sqrt(Math.max(.05,1-a*a));t[s*3]=Math.cos(r)*o*300,t[s*3+1]=a*300,t[s*3+2]=Math.sin(r)*o*300}const e=new De;e.setAttribute("position",new Qe(t,3));const n=new Na(e,new Pi({color:16054271,size:1.8,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return n.frustumCulled=!1,n}function a_(i,t,e,n){i.traverse(s=>{if(!(s instanceof Z))return;const r=s.material;r instanceof mi&&r.uniforms.night&&(r.uniforms.night.value=e,r.uniforms.golden.value=n),r instanceof Te&&s.geometry instanceof Wt&&(r.opacity=s.geometry.parameters.radius>10?.28*(1-e):1,r.transparent=!0,r.color.setHex(e>.55?14542591:n>.4?16765066:16774340))}),t&&t.material instanceof Pi&&(t.material.opacity=Math.max(0,e*.95))}function o_(){const i=new Z(new Wt(7.5,16,12),new Te({color:16774340,fog:!1}));i.position.copy(Md).multiplyScalar(210);const t=new Z(new Wt(13,16,12),new Te({color:16769154,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));return i.add(t),i}function l_(){const i=[],t=new Ra({color:16777215,transparent:!0,opacity:.88});for(let e=0;e<12;e++){const n=new Ft,s=(r,a,o,c)=>{const l=new Z(new Wt(r,12,10),t);l.position.set(a,o,c),l.scale.y=.62,n.add(l)};s(3.1,0,0,0),s(2.2,2.8,.25,.3),s(1.9,-2.5,.1,-.25),s(1.6,.5,.85,.35),s(1.3,1.4,-.15,-1.1),n.position.set(-110+e*20,26+e%4*2.4,-70+e%5*28),n.userData.speed=.45+e%3*.12,i.push(n)}return i}function c_(i){const t=new Ra({color:6134346}),e=new Ra({color:7311202}),n=new Wt(1,12,8),s=[];for(let g=0;g<18;g++){const _=g/18*Math.PI*2,p=128+g%3*10;s.push([Math.cos(_)*p,Math.sin(_)*p,18+g%4*4,10+g%3*3])}const r=new un(n,t,s.length),a=new Ae;s.forEach(([g,_,p,m],M)=>{a.position.set(g,m*.15,_),a.scale.set(p,m,p*.85),a.updateMatrix(),r.setMatrixAt(M,a.matrix)}),r.castShadow=!1,r.receiveShadow=!1,i.add(r);const o=[];for(let g=0;g<14;g++){const _=g/14*Math.PI*2+.2;o.push([Math.cos(_)*168,Math.sin(_)*168])}const c=new un(n,e,o.length);o.forEach(([g,_],p)=>{a.position.set(g,4,_),a.scale.set(28,16,22),a.updateMatrix(),c.setMatrixAt(p,a.matrix)}),i.add(c);const l=new Pt(.4,.55,3.2,5),h=new Wt(2.1,7,5),d=[];for(let g=0;g<28;g++){const _=g/28*Math.PI*2,p=108+g%4*3;d.push([Math.cos(_)*p,Math.sin(_)*p])}const u=new un(l,W(7162945),d.length),f=new un(h,Jl(3046706),d.length);d.forEach(([g,_],p)=>{a.position.set(g,1.6,_),a.scale.setScalar(1),a.updateMatrix(),u.setMatrixAt(p,a.matrix),a.position.set(g,4.1,_),a.scale.setScalar(.9+p%3*.12),a.updateMatrix(),f.setMatrixAt(p,a.matrix)}),u.castShadow=!1,f.castShadow=!1,i.add(u,f)}function h_(i,t){const e=[],n=new Map;for(const[l,h]of t){const d=Math.abs(l)<8?`z:${l.toFixed(1)}`:`x:${h.toFixed(1)}`,u=n.get(d)??[];u.push([l,h]),n.set(d,u)}for(const l of n.values()){l.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);for(let h=0;h<l.length-1;h++){const[d,u]=l[h],[f,g]=l[h+1];if(!(Math.hypot(f-d,g-u)>14))for(let p=1;p<=5;p++){const m=p/6,M=Math.sin(m*Math.PI)*.55,T=new P(d+(f-d)*m,4.15-M,u+(g-u)*m);e.push(T)}}}if(!e.length)return;const s=W(16774064,{emissive:new It(16769154),emissiveIntensity:1.15,roughness:.28});s.userData.baseGlow=1.15;const r=new un(new Wt(.11,6,5),s,e.length),a=new Ae;e.forEach((l,h)=>{a.position.copy(l),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!1,i.add(r);const o=[];for(const l of n.values()){l.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);for(let h=0;h<l.length-1;h++){const[d,u]=l[h],[f,g]=l[h+1];if(Math.hypot(f-d,g-u)>14)continue;let _=new P(d,4.2,u);for(let p=1;p<=6;p++){const m=p/6,M=Math.sin(m*Math.PI)*.55,T=new P(d+(f-d)*m,4.2-M,u+(g-u)*m);o.push(_.x,_.y,_.z,T.x,T.y,T.z),_=T}}}const c=new De;c.setAttribute("position",new ae(o,3)),i.add(new sp(c,new Yu({color:7166528,transparent:!0,opacity:.7})))}function u_(i){const t=[],e=[15022389,16763432,2001125,4431943,11225020,16740419],n=[{x1:-16,z1:18,x2:16,z2:18,y:6.2},{x1:-16,z1:-2,x2:16,z2:-2,y:6.2},{x1:-8,z1:70,x2:8,z2:70,y:7.4}];for(const s of n)for(let a=0;a<9;a++){const o=(a+.5)/9,c=new Z(new Vn(.28,.7,3),W(e[a%e.length],{roughness:.48,metalness:.02,clearcoat:.2}));c.position.set(s.x1+(s.x2-s.x1)*o,s.y,s.z1+(s.z2-s.z1)*o),c.rotation.x=Math.PI,c.userData.phase=a*.7+s.z1,i.add(c),t.push(c)}return t}function d_(i,t){const e=[],n=[15753874,16772696,16740419,11225020,16777215,15684432];t.forEach(([o,c],l)=>{for(let h=0;h<6;h++){const d=h/6*Math.PI*2;e.push({x:o+Math.cos(d)*.85,z:c+Math.sin(d)*.85,color:n[(l+h)%n.length]})}});const s=new un(new Pt(.03,.04,.28,4),Jl(3046706),e.length),r=new un(new Wt(.12,6,5),W(16777215),e.length),a=new Ae;e.forEach((o,c)=>{a.position.set(o.x,.16,o.z),a.updateMatrix(),s.setMatrixAt(c,a.matrix),a.position.set(o.x,.34,o.z),a.updateMatrix(),r.setMatrixAt(c,a.matrix),r.setColorAt(c,new It(o.color))}),s.castShadow=!1,r.castShadow=!1,r.instanceColor&&(r.instanceColor.needsUpdate=!0),i.add(s,r)}function f_(i){const t=[{x:-5.5,z:56,yaw:.2,text:"PLAZA & RIDES"},{x:5.5,z:30,yaw:-.4,text:"FOOD COURT"},{x:-18,z:12,yaw:1.2,text:"TYCOON YARD"},{x:14,z:-16,yaw:-.8,text:"CAROUSEL"}];for(const e of t){const n=new Ft;n.position.set(e.x,0,e.z),n.rotation.y=e.yaw;const s=new Z(new Pt(.08,.1,2.6,6),Ge(9479342));s.position.y=1.3;const r=new Z(new tt(2.4,.7,.1),W(1402304));r.position.set(.7,2.15,0);const a=xn(e.text,"#fffde7","rgba(13, 71, 161, 0.82)");a.position.set(.7,2.15,.12),a.scale.set(2.6,.7,1),n.add(s,r,a),i.add(n)}}function p_(i){const t=[],e=W(11789820,{emissive:new It(5227511),emissiveIntensity:.45,transparent:!0,opacity:.72,roughness:.12,metalness:.05});e.userData.baseGlow=.45;for(let o=0;o<6;o++){const c=o/6*Math.PI*2,l=new Z(new Pt(.05,.09,1.6,6),e);l.position.set(Math.cos(c)*1.7,1.7,Math.sin(c)*1.7),l.castShadow=!1,i.add(l),t.push(l)}const n=48,s=new Float32Array(n*3);for(let o=0;o<n;o++)s[o*3]=(Math.random()-.5)*2.4,s[o*3+1]=2.2+Math.random()*2.2,s[o*3+2]=(Math.random()-.5)*2.4;const r=new De;r.setAttribute("position",new Qe(s,3));const a=new Na(r,new Pi({color:14808574,size:.18,transparent:!0,opacity:.7,depthWrite:!1}));return i.add(a),{jets:t,mist:a}}function m_(i,t,e){for(const n of i.clouds)n.position.x+=t*n.userData.speed,n.position.x>130&&(n.position.x=-130);for(const n of i.pennants)n.rotation.z=Math.sin(e*3.2+n.userData.phase)*.28,n.rotation.y=Math.sin(e*2.1+n.userData.phase)*.18;for(let n=0;n<i.jets.length;n++){const s=i.jets[n],r=.85+Math.sin(e*4+n)*.22;s.scale.y=r,s.position.y=1.35+r*.45}if(i.mist){const n=i.mist.geometry.getAttribute("position");if(n instanceof Qe){for(let s=0;s<n.count;s++){let r=n.getY(s)+t*(.7+s%5*.08);r>4.6&&(r=2.1),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(e*2+s)*t*.15)}n.needsUpdate=!0}}}class g_ extends Hu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new tt;t.deleteAttribute("uv");const e=new pl({side:rn}),n=new pl,s=new Cp(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Z(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new un(t,n,6),o=new Ae;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Z(t,Ss(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Z(t,Ss(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new Z(t,Ss(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new Z(t,Ss(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new Z(t,Ss(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new Z(t,Ss(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ss(i){return new Ra({color:0,emissive:16777215,emissiveIntensity:i})}function x_(i){const t=[];return i.traverse(e=>{if(!(e instanceof Z))return;const n=e.material;n instanceof Bn&&(n.userData.baseEmissive=n.emissive.clone(),n.userData.baseIntensity=n.emissiveIntensity,t.push(n))}),t}function wo(i){const t=new Ft;for(let n=0;n<3;n++){const s=new Z(new Wt(.12+n*.03,8,6),W(16764370,{transparent:!0,opacity:.72,emissive:new It(16747136),emissiveIntensity:.55}));s.position.set((n-1)*.2,.72+n*.16,.08),t.add(s)}const e=new Z(new Wt(.07,8,6),W(16732754,{emissive:new It(16717636),emissiveIntensity:1.2}));return e.position.set(.28,.86,.12),t.add(e),i.head.add(t),t}function jh(i,t){var n;const e=new Z(new Je(2.48,2.12,1.28,2,.08),W(t,{roughness:.35,metalness:.02}));e.position.y=3.54,e.castShadow=!0,(n=i.torso.parent)==null||n.add(e)}function __(i){let t,e=null,n=null;const s=new Ft;switch(i){case"scout":{t=Ti({shirt:15684432,pants:6111287,skin:16108848,face:!0,faceStyle:"angry",accessory:"none",accent:12986408,outfit:"hoodie",hair:"spiky",hairColor:4073251,pantsStyle:"jeans",shoeStyle:"black"}),e=wo(t),s.scale.setScalar(1);break}case"heavy":{t=Ti({shirt:2635155,pants:2171169,skin:15843965,face:!0,faceStyle:"furious",accessory:"none",accent:16766287,outfit:"varsity",hair:"bacon",hairColor:2171169,pantsStyle:"jeans",backpack:!0,shoeStyle:"black"}),jh(t,1713022),e=wo(t),s.scale.setScalar(1.22);break}case"boss":{t=Ti({shirt:4854924,pants:3218322,skin:16108848,face:!0,faceStyle:"rage",accessory:"none",accent:16717636,outfit:"varsity",hair:"spiky",hairColor:1710618,pantsStyle:"jeans",shoeStyle:"red"}),jh(t,6953882),e=wo(t),n=new Z(new ue(2.45,.11,8,28),W(16717636,{emissive:new It(16717636),emissiveIntensity:1.25,transparent:!0,opacity:.85})),n.rotation.x=Math.PI/2,n.position.y=.16,t.root.add(n);const r=new Z(new tt(.7,.42,.08),W(16773494,{emissive:new It(16771584),emissiveIntensity:.7}));r.position.set(0,3.7,.64),t.root.add(r),s.scale.setScalar(1.58);break}default:{const r=i;throw new Error(`Unhandled customer ${r}`)}}return s.add(t.root),{root:s,kind:i,body:t,leftArm:t.leftArm,rightArm:t.rightArm,leftLeg:t.leftLeg,rightLeg:t.rightLeg,steam:e,aura:n,flashMats:x_(s)}}function v_(i,t,e,n,s){gl(i.body,t,e,n>.12,0);const r=e?Math.abs(Math.sin(t*1.15))*.16:0;i.root.position.y=n+r,i.leftArm.rotation.z=e?.18:.08,i.rightArm.rotation.z=e?-.18:-.08,i.steam&&i.steam.children.forEach((a,o)=>{a.position.y=1.02+o*.2+Math.sin(s*7+o)*.08,a.scale.setScalar(.85+Math.abs(Math.sin(s*5+o))*.35)}),i.aura&&i.aura.material instanceof Bn&&(i.aura.rotation.z=s*1.4,i.aura.material.emissiveIntensity=1.05+Math.sin(s*5)*.4,i.aura.material.userData.baseIntensity=i.aura.material.emissiveIntensity)}function M_(i,t){const e=Math.max(0,Math.min(1,t));if(i.kind==="scout"){i.rightArm.rotation.x=-2.2*e,i.leftArm.rotation.x=-.7*e,i.rightArm.rotation.z=.4*e;return}i.leftLeg.rotation.x=-.85*e,i.rightLeg.rotation.x=.35*e,i.leftArm.rotation.x=-1.4*e,i.rightArm.rotation.x=-1.4*e,i.body.root.position.y=.18*e}function S_(i,t){if(!(t<=.02))for(const e of i.flashMats){const n=typeof e.userData.baseIntensity=="number"?e.userData.baseIntensity:e.emissiveIntensity;n<.45||(e.emissiveIntensity=n+t*1.4)}}function y_(i,t){for(const e of i.flashMats){const n=e.userData.baseEmissive,s=typeof e.userData.baseIntensity=="number"?e.userData.baseIntensity:e.emissiveIntensity;t>.05?(e.emissive.setRGB(t,t*.22,t*.12),e.emissiveIntensity=1.05):n&&(e.emissive.copy(n),e.emissiveIntensity=s)}}function Eo(i){switch(i){case"scout":return{name:"Grumpy Guest",hp:3,bounty:12,coins:2,speed:6.4,plateY:8.5};case"heavy":return{name:"Raging VIP",hp:7,bounty:28,coins:3,speed:4.5,plateY:10.1};case"boss":return{name:"Mega Critic Boss",hp:16,bounty:90,coins:5,speed:3.7,plateY:12.4};default:{const t=i;throw new Error(`Unhandled customer ${t}`)}}}const na=["😡","REFUND!","NO STARS!","TOO SLOW!"];function B(i,t,e=0,n=0,s=0){const r=new Z(i,t);return r.position.set(e,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function je(i,t=.7){return W(i,{emissive:new It(i),emissiveIntensity:t,roughness:.28})}function xr(i,t,e,n,s,r,a){for(let o=0;o<e;o++){const c=o/e*Math.PI*2,l=B(new Wt(.14,6,5),je(o%2?r:a,1.05),Math.cos(c)*n,s,Math.sin(c)*n);l.castShadow=!1,l.userData.chase=o,i.add(l),t.marquees.push(l)}}function Rn(i,t,e,n,s=0){const r=new Ft;return r.position.set(t,e,n),r.rotation.y=s,i.add(r),r}function b_(){return{carousel:[],ferris:[],pirate:[],coaster:[],droptower:[],bumpers:[],teacups:[],flume:[],swinger:[]}}function w_(i,t){const e={carousel:null,horses:[],ferris:null,coasterCurve:null,coasterTrain:null,pirate:null,dropCarriage:null,dropBeacon:null,bumpers:[],bumperBounds:null,fountain:null,teacups:null,teacupCups:[],flumeCurve:null,flumeBoats:[],flumeT:0,flumeSplash:null,swinger:null,swings:[],seats:b_(),benchSeats:[],marquees:[],pennants:[],jets:[],mist:null,nightBoost:0},n=k1(),s=W(11576460,{roughness:.7,metalness:.02,clearcoat:.08}),r=(l,h,d,u)=>{const f=n.clone();f.repeat.set(Math.max(1,l/4),Math.max(1,h/4)),f.needsUpdate=!0;const g=B(new tt(l,.16,h),W(16777215,{map:f,roughness:.62,metalness:.04,clearcoat:.18}),d,.09,u);g.castShadow=!1,i.add(g),l>=h?(i.add(B(new tt(l,.18,.22),s,d,.12,u+h/2)),i.add(B(new tt(l,.18,.22),s,d,.12,u-h/2))):(i.add(B(new tt(.22,.18,h),s,d+l/2,.12,u)),i.add(B(new tt(.22,.18,h),s,d-l/2,.12,u)))};r(12,150,0,4),r(150,10,0,8),r(8,70,48,-4),r(8,64,-48,0),r(70,8,8,40),r(56,8,-10,-28),e.fountain=E_();const a=p_(e.fountain);e.jets=a.jets,e.mist=a.mist,i.add(e.fountain),t.addSolid(0,8,7.2,7.2,1.3,!1),i.add(T_()),t.addSolid(-7.2,80,2.2,2.2,11,!1),t.addSolid(7.2,80,2.2,2.2,11,!1),t.addSolid(-12.5,78.5,4.2,3.4,3.2,!1),t.addSolid(12.5,78.5,4.2,3.4,3.2,!1);const o=[];for(let l=-5;l<=5;l++)l!==0&&o.push([-10,l*12],[10,l*12+4],[l*14,52],[l*14,-52]);o.push([-78,20],[78,-10],[-76,-40],[74,36],[-30,58],[34,60],[-70,48],[68,-48]),A_(i,o);const c=[];for(let l=-48;l<=72;l+=12)c.push([-7.2,l],[7.2,l]);for(let l=-60;l<=60;l+=12)Math.abs(l)<8||c.push([l,14.2],[l,1.8]);R_(i,c),h_(i,c),e.pennants=u_(i),f_(i);for(const[l,h]of[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24]]){const d=C_(l,h);i.add(d),e.benchSeats.push({mount:Rn(d,-1.28,.71,.32,0),pose:"seat"},{mount:Rn(d,1.28,.71,.32,0),pose:"seat"}),i.add(P_(l+2.4,h)),i.add(L_(l-2.2,h+1.2))}return d_(i,[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[-13.6,16],[18.4,16],[4.2,10.2],[-4.2,5.8],[20,2],[-22,36],[46,-20]]),I_(i,t),e}function E_(){const i=new Ft;i.position.set(0,0,8);const t=B(new Pt(4.4,4.8,.7,28),W(15527921),0,.35,0),e=B(new Pt(3.8,3.8,.18,28),je(5227511,.35),0,.72,0);e.castShadow=!1;const n=B(new Pt(.45,.6,2.4,12),W(16119285),0,1.8,0),s=B(new Pt(1.5,1.1,.35,16),W(16777215),0,3.05,0),r=B(new Wt(.35,10,8),je(11789820,.8),0,3.7,0);r.castShadow=!1,r.userData.spray=!0,i.add(t,e,n,s,r);const a=xn("CENTRAL PLAZA","#fff8e1");return a.position.set(0,5.4,0),i.add(a),i}function T_(){const i=new Ft,t=B(new tt(2.2,11,2.2),W(12986408),-7.2,5.5,80),e=B(new tt(2.2,11,2.2),W(12986408),7.2,5.5,80),n=B(new ue(7.2,.55,8,24,Math.PI),W(16766287),0,11,80);n.rotation.z=Math.PI;const s=B(new tt(12.5,1.6,.3),W(1402304),0,12.6,80),r=xn("THEME PARK","#fffde7");r.position.set(0,14.4,80),i.add(t,e,n,s,r);for(const a of[-12.5,12.5]){const o=B(new tt(4.2,3.2,3.4),W(16775393),a,1.6,78.5),c=B(new tt(4.8,.35,4),W(15022389),a,3.35,78.5),l=B(new tt(2.2,1.2,.08),je(8508666,.25),a,1.8,80.25);l.castShadow=!1,i.add(o,c,l)}return i}function A_(i,t){const e=new Pt(.28,.38,2.4,6),n=new Wt(1.55,8,6),s=new un(e,W(7162945),t.length),r=new un(n,Jl(4431943),t.length),a=new Ae;t.forEach(([o,c],l)=>{a.position.set(o,1.2,c),a.scale.setScalar(.9+l%3*.12),a.updateMatrix(),s.setMatrixAt(l,a.matrix),a.position.set(o,3.1,c),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),s.castShadow=!0,r.castShadow=!1,i.add(s,r)}function R_(i,t){const e=new un(new Pt(.1,.14,4.2,6),W(3622735),t.length),n=je(16769154,.95);n.userData.baseGlow=.95;const s=new un(new Wt(.38,8,6),n,t.length),r=new Ae;t.forEach(([a,o],c)=>{r.position.set(a,2.1,o),r.scale.setScalar(1),r.updateMatrix(),e.setMatrixAt(c,r.matrix),r.position.set(a,4.35,o),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}),e.castShadow=!1,s.castShadow=!1,i.add(e,s)}function C_(i,t){const e=new Ft;e.position.set(i,0,t);const n=W(16777215,{map:fr(),roughness:.58,metalness:.04,clearcoat:.16});return e.add(B(new tt(5.8,.18,2.15),n,0,.62,.28)),e.add(B(new tt(5.8,1.45,.14),n,0,1.38,-1.92)),e.add(B(new tt(.14,.56,1.55),Ge(9479342),-2.45,.3,.18)),e.add(B(new tt(.14,.56,1.55),Ge(9479342),2.45,.3,.18)),e}function P_(i,t){const e=new Ft;return e.position.set(i,0,t),e.add(B(new Pt(.7,.6,.55,10),W(12364452),0,.28,0)),e.add(B(new Wt(.55,8,6),W(6732650),0,.85,0)),e.add(B(new Wt(.16,6,5),W(15753874),.2,1.15,.1)),e}function L_(i,t){return B(new Pt(.32,.28,.9,10),W(4545124),i,.45,t)}function I_(i,t){const e=[];for(let a=-88;a<=88;a+=4)Math.abs(a)<10||e.push([a,90],[a,-90]);for(let a=-86;a<=86;a+=4)e.push([90,a],[-90,a]);const n=new un(new tt(.16,1.8,.16),W(4073251),e.length),s=new Ae;e.forEach(([a,o],c)=>{s.position.set(a,.9,o),s.updateMatrix(),n.setMatrixAt(c,s.matrix)}),n.castShadow=!1,i.add(n);const r=(a,o,c,l)=>{const h=B(new tt(a,.08,o),W(6111287),c,1.45,l);h.castShadow=!1,i.add(h)};r(78,.08,-49,90),r(78,.08,49,90),r(176,.08,0,-90),r(.08,176,90,0),r(.08,176,-90,0),t.addSolid(-49,90,78,.4,1.8,!1),t.addSolid(49,90,78,.4,1.8,!1),t.addSolid(0,-90,176,.4,1.8,!1),t.addSolid(90,0,.4,176,1.8,!1),t.addSolid(-90,0,.4,176,1.8,!1)}function D_(i,t,e){const n=new Ft;n.position.set(20,0,-8);const s=B(new Pt(9.3,9.5,.85,32),W(16777215,{map:md("#f0b429"),roughness:.4,metalness:.12}),0,.5,0),r=B(new ue(9.3,.14,8,32),Ge(16766287),0,.95,0);r.rotation.x=Math.PI/2,n.add(s,r),xr(n,t,16,9.05,1.05,16773494,16747136);const a=new Ft;for(let l=0;l<12;l++){const h=B(new Pt(9.5,9.7,.2,8,1,!1,l/12*Math.PI*2,Math.PI/6),W(16777215,{map:gr(l%2?"#ffffff":"#e53935",l%2?"#ffebee":"#ffffff"),roughness:.46}),0,9.15,0);h.rotation.x=.16,a.add(h);const d=B(new Wt(.16,6,5),je(16774557,1),Math.cos(l/12*Math.PI*2)*9.1,8.8,Math.sin(l/12*Math.PI*2)*9.1);d.castShadow=!1,a.add(d)}const o=B(new Vn(9.7,2.6,16),W(12986408),0,10.45,0),c=B(new Wt(.42,10,8),W(16766287),0,11.95,0);a.add(o,c),n.add(a),t.horses=[],t.seats.carousel=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,d=new Ft;d.position.set(Math.cos(h)*6.35,2.42,Math.sin(h)*6.35),d.rotation.y=-h+Math.PI/2;const u=l%2?16777215:16764032,f=B(new Ji(.9,2.05,4,8),W(u),0,.22,0);f.rotation.z=Math.PI/2;const g=B(new Ji(.3,.85,3,6),W(u),1.28,.95,0);g.rotation.z=-.55;const _=B(new Wt(.42,8,6),W(l%2?16448250:16769202),1.82,1.42,0),p=B(new tt(1.7,.22,1.95),W(12986408),-.08,1.12,0);d.add(f,g,_,p),d.userData.baseY=2.42,d.userData.phase=l*.8,n.add(d),t.horses.push(d);const m=B(new Pt(.09,.09,7.6,8),Ge(16769154),Math.cos(h)*6.35,5.15,Math.sin(h)*6.35);n.add(m),t.seats.carousel.push({mount:Rn(d,-.08,1.23,0,Math.PI/2),pose:"horse"})}i.add(n),t.carousel=n,e.addSolid(20,-8,16,16,.95,!0)}function N_(i,t,e){const o=new Ft;o.position.set(50,18,-36);const c=B(new ue(14,.26,8,48),Ge(16119802),0,0,.45),l=B(new ue(14,.26,8,48),Ge(16119802),0,0,-.45),h=je(4244735,.85),d=je(16744619,.85);h.userData.baseGlow=.85,d.userData.baseGlow=.85;const u=B(new ue(14,.08,8,48),h,0,0,.72),f=B(new ue(14,.08,8,48),d,0,0,-.72);u.castShadow=!1,f.castShadow=!1,o.add(c,l,u,f),xr(o,t,18,14,0,16773494,8444159),t.seats.ferris=[];for(let p=0;p<12;p++){const m=p/12*Math.PI*2,M=B(new Pt(.08,.08,14,6),W(13621468),Math.cos(m)*14*.5,Math.sin(m)*14*.5,0);M.rotation.z=m-Math.PI/2,o.add(M);const T=new Ft;T.position.set(Math.cos(m)*14,Math.sin(m)*14,0);const w=B(new Pt(.08,.08,3.4,6),W(9479342),0,1.7,0),A=B(new tt(4.9,.18,6.3),W(p%2?16772696:16740419),0,-2.72,.15),b=B(new tt(3.35,.3,1.75),W(6111287),0,-2.38,-.12),x=B(new tt(3.35,1.95,.14),W(5125166),0,-1.38,-2.28),y=B(new tt(.1,.95,5.6),W(16775393),-2.35,-2.05,.2),L=B(new tt(.1,.95,5.6),W(16775393),2.35,-2.05,.2),R=B(new tt(4.5,.18,.12),W(16775393),0,-.92,2.55),U=B(new Vn(2.7,.7,4),W(1402304),0,3.85,.1);U.rotation.y=Math.PI/4;const F=B(new tt(.1,5.4,.1),W(16775393),-2.3,.05,2.85),D=B(new tt(.1,5.4,.1),W(16775393),2.3,.05,2.85),G=B(new tt(.1,5.4,.1),W(16775393),-2.3,.05,-2.75),V=B(new tt(.1,5.4,.1),W(16775393),2.3,.05,-2.75);T.add(w,A,b,x,y,L,R,U,F,D,G,V),T.userData.cabin=!0,o.add(T),t.seats.ferris.push({mount:Rn(T,0,-2.23,-.06,0),pose:"seat"})}const g=B(new Pt(1.35,1.35,1.4,16),W(16766287),0,0,0);g.rotation.x=Math.PI/2,o.add(g);for(let p=0;p<12;p++){const m=p/12*Math.PI*2,M=B(new Wt(.18,6,5),je(16773494,1),Math.cos(m)*1.6,Math.sin(m)*1.6,.85);M.castShadow=!1,o.add(M)}i.add(o);const _=p=>{const m=B(new Pt(.34,.5,20,8),Ge(11583173),50+p*4.2,9.2,-36);m.rotation.z=p*.26,i.add(m)};_(-1),_(1),i.add(B(new tt(10,.55,4),W(5533306),50,.3,-36)),t.ferris=o,e.addSolid(50,-36,10,5,1.2,!1)}function U_(i,t,e){const n=new Aa([new P(-42,2.2,-42),new P(-34,8.5,-52),new P(-22,14.5,-58),new P(-12,7.2,-52),new P(-16,4.4,-40),new P(-28,9.6,-34),new P(-40,3.4,-32),new P(-48,2.4,-38)],!0);t.coasterCurve=n;const s=Ge(15527921);for(const l of[-.38,.38]){const h=n.getSpacedPoints(120).map((f,g,_)=>{const m=_[(g+1)%_.length].clone().sub(f).normalize(),M=new P(-m.z,0,m.x).normalize().multiplyScalar(l);return f.clone().add(M)}),d=new Aa(h,!0),u=new Z(new Gl(d,168,.09,6,!0),s);u.castShadow=!0,i.add(u)}const r=n.getSpacedPoints(18);for(const l of r)l.y<2.6||(i.add(B(new Pt(.16,.2,l.y,6),W(7901340),l.x,l.y/2,l.z)),i.add(B(new tt(1.1,.12,.12),W(9479342),l.x,l.y-.2,l.z)));const a=B(new tt(10,.45,6.2),W(16777215,{map:fr(),roughness:.55}),-42,2.15,-42),o=B(new tt(10.6,.28,6.8),W(16777215,{map:gr("#c62828","#fff8e1"),roughness:.48}),-42,7.1,-42);i.add(a,o);for(let l=0;l<8;l++){const h=B(new Wt(.12,6,5),je(l%2?16773494:16747136,1.05),-46.2+l*1.2,6.85,-38.7);h.castShadow=!1,h.userData.chase=l,i.add(h),t.marquees.push(h)}for(const l of[-44.6,-39.4])i.add(B(new tt(9.2,.12,.12),W(16774557),-42,3.4,l));e.addSolid(-42,-42,10,6.2,2.4,!0);const c=new Ft;t.seats.coaster=[];for(let l=0;l<4;l++){const h=new Ft;h.userData.offset=l*.058;const d=B(new tt(3.55,.7,5.8),W(l===0?16772696:2733814),0,.15,.35),u=B(new tt(3.15,.3,1.7),W(3622735),0,.62,-.15),f=B(new tt(3.15,1.75,.14),W(2503224),0,1.52,-2.22),g=B(new tt(2.95,.12,.12),W(15658734),0,2.16,1.45);h.add(d,u,f,g),c.add(h),t.seats.coaster.push({mount:Rn(h,0,.77,-.08,0),pose:"coaster"})}i.add(c),t.coasterTrain=c}function F_(i,t,e){i.add(B(new tt(1.3,14,1.3),W(6111287),54-9.3,7,8)),i.add(B(new tt(1.3,14,1.3),W(6111287),54+9.3,7,8)),i.add(B(new tt(20.2,.8,1.4),W(5125166),54,14.1,8));const r=new Ft;r.position.set(54,13.2,8);const a=B(new tt(16.4,2.1,10.2),W(7162945),0,-4.1,0),o=B(new Vn(3.1,3.4,4),W(6111287),9,-4,0);o.rotation.z=-Math.PI/2;const c=B(new tt(1.5,2.6,9.4),W(5125166),-8.4,-3.8,0),l=B(new tt(16,.45,.2),W(9268835),0,-2.75,4.7),h=B(new tt(16,.45,.2),W(9268835),0,-2.75,-4.7),d=B(new tt(15.4,.24,9.3),W(16777215,{map:fr(),roughness:.56}),0,-2.95,0);r.add(a,o,c,l,h,d),t.seats.pirate=[];for(const p of[-2.55,2.55])for(let m=-2;m<=2;m++)r.add(B(new tt(2.85,.32,1.7),W(4073251),m*3.05,-2.48,p)),r.add(B(new tt(2.85,1.55,.14),W(5125166),m*3.05,-1.62,p+Math.sign(p)*1.72)),t.seats.pirate.push({mount:Rn(r,m*3.05,-2.32,p,p>0?Math.PI:0),pose:"ship"});const u=B(new Pt(.14,.18,7.2,8),W(15723497),.2,.8,0),f=B(new tt(.12,4.4,3.8),W(16775393),.4,1,0),g=B(new tt(.14,.48,3.8),W(12986408),.44,1.8,0),_=B(new tt(.14,.48,3.8),W(1402304),.44,.3,0);r.add(u,f,g,_);for(let p=0;p<8;p++){const m=B(new Wt(.1,6,5),je(p%2?16773494:8444159,1.05),-5.2+p*1.45,-2.55,2.35);m.castShadow=!1,m.userData.chase=p,r.add(m),t.marquees.push(m)}i.add(r),t.pirate=r,e.addSolid(54,8,19,10.6,1.2,!1)}function O_(i,t,e){for(const[l,h]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])i.add(B(new tt(.48,28,.48),Ge(13621468),8+l,14,-56+h));for(let l=2;l<28;l+=2.2)i.add(B(new tt(5.4,.16,.16),W(9479342),8,l,-56-2.6)),i.add(B(new tt(5.4,.16,.16),W(9479342),8,l,-56+2.6)),i.add(B(new tt(.16,.16,5.4),W(9479342),8-2.6,l,-56)),i.add(B(new tt(.16,.16,5.4),W(9479342),8+2.6,l,-56));i.add(B(new Pt(3.1,3.1,.7,14),W(15022389),8,28.4,-56)),i.add(B(new Pt(3.1,3.1,.45,14),W(16777215),8,29,-56));const r=B(new Wt(.5,8,6),je(16717636,1),8,29.7,-56);r.castShadow=!1,i.add(r);const a=new Ft;a.position.set(8,2.2,-56);const o=B(new ue(7.5,.42,8,28),Ge(16763432),0,.15,0);xr(a,t,12,7.45,.55,16773494,16732754),o.rotation.x=Math.PI/2;const c=B(new Pt(7.1,7.1,.32,22),W(16772275),0,-.35,0);a.add(o,c),t.seats.droptower=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,d=Math.atan2(-Math.cos(h),-Math.sin(h)),u=Math.cos(h)*4.55,f=Math.sin(h)*4.55,g=new Ft;g.position.set(u,0,f),g.rotation.y=d,g.add(B(new tt(2.95,.3,1.75),W(6111287),0,.08,.02)),g.add(B(new tt(2.95,1.7,.14),W(5125166),0,.98,-2.12)),a.add(g),t.seats.droptower.push({mount:Rn(g,0,.23,.04,0),pose:"drop"})}i.add(a),t.dropCarriage=a,t.dropBeacon=r,e.addSolid(8,-56,15.2,15.2,1.4,!1)}function z_(i,t,e){const r=B(new tt(18,.28,16),W(16777215,{map:z1(),roughness:.38,metalness:.08}),-22,.22,44);r.castShadow=!1,i.add(r),i.add(B(new tt(18.6,1.35,.45),W(2171169),-22,.8,36)),i.add(B(new tt(18.6,1.35,.45),W(2171169),-22,.8,52)),i.add(B(new tt(.45,1.35,16),W(2171169),-31,.8,44)),i.add(B(new tt(.45,1.35,16),W(2171169),-13,.8,44));const a=B(new tt(19.2,.22,17),W(16777215,{map:gr("#3949ab","#e8eaf6"),roughness:.46}),-22,8.1,44);i.add(a);for(let c=0;c<10;c++){const l=B(new Wt(.12,6,5),je(c%2?16773494:8444159,1.05),-30+c*1.7,7.85,52.2);l.castShadow=!1,l.userData.chase=c,i.add(l),t.marquees.push(l)}for(const[c,l]of[[-8.4,-7.4],[8.4,-7.4],[-8.4,7.4],[8.4,7.4]])i.add(B(new Pt(.22,.22,7.8,8),W(16774557),-22+c,4,44+l));const o=[16732754,4244735,16772696,6942894,16744619];t.seats.bumpers=[],t.bumpers=o.map((c,l)=>{const h=new Ft,d=B(new Pt(2.85,3.05,.62,14),W(c),0,.48,0),u=B(new ue(2.95,.2,8,16),Ge(3622735),0,.44,0);u.rotation.x=Math.PI/2;const f=B(new tt(2.9,.3,1.7),W(2503224),0,.92,-.08),g=B(new tt(2.9,1.5,.12),W(2171169),0,1.72,-2.15),_=B(new ue(.42,.05,6,12),W(15658734),0,2.52,1.38);h.add(d,u,f,g,_);const p=-27+l%3*4.2,m=41+Math.floor(l/3)*4.2;return h.position.set(p,.2,m),i.add(h),t.seats.bumpers.push({mount:Rn(h,0,1.07,0,0),pose:"bumper"}),{mesh:h,x:p,z:m,vx:2.4+l*.3,vz:l%2?2.1:-1.8}}),t.bumperBounds={minX:-22-7.2,maxX:-22+7.2,minZ:44-6.2,maxZ:44+6.2},e.addSolid(-22,44,18.6,16.4,1.4,!1)}function B_(i,t){i.add(B(new tt(7,3.2,5),W(16775393),18,1.6,22)),i.add(B(new tt(7.6,.3,5.6),W(15022389),18,3.35,22));const s=B(new tt(7.2,.12,1.6),W(16777215,{map:gr("#e53935","#fff8e1"),roughness:.48}),18,2.7,25);i.add(s),i.add(B(new tt(2.4,1.1,.2),W(2503224),18,2.1,22+2.55));const r=B(new Wt(1.1,12,8),W(16764032),18,4.5,22);r.scale.y=.55;const a=B(new Pt(1,1,.28,12),W(7162945),18,4.15,22);i.add(r,a),i.add(B(new Pt(1.3,1.3,.12,12),W(16777215),24,.9,26)),i.add(B(new Pt(.08,.08,1.6,6),W(9479342),24,.8,26)),t.addSolid(18,22,7,5,3.2,!1)}function k_(i,t){i.add(B(new tt(6.4,3,4.6),W(16301008),32,1.5,22)),i.add(B(new tt(7,.28,5.2),W(15483002),32,3.15,22)),i.add(B(new tt(6.6,.12,1.4),W(16777215,{map:gr("#ec407a","#fff0f5"),roughness:.48}),32,2.55,22+2.7));const s=B(new Vn(.7,1.8,10),W(16769202),32,4.3,22);s.rotation.x=Math.PI;const r=B(new Wt(.75,10,8),W(16774112),32,5.3,22);i.add(s,r),i.add(B(new tt(2.2,1,.16),W(5125166),32,2,22+2.35)),t.addSolid(32,22,6.4,4.6,3,!1),tu(i,24,16,16744619,"COTTON"),tu(i,36,16,16773494,"POPCORN")}function tu(i,t,e,n,s){i.add(B(new tt(2.4,1.5,1.6),W(n),t,1.1,e)),i.add(B(new tt(2.8,.1,2),W(16777215),t,2.3,e)),i.add(B(new Pt(.28,.28,.16,10),W(2171169),t-.8,.35,e+.9)),i.add(B(new Pt(.28,.28,.16,10),W(2171169),t+.8,.35,e+.9));const r=xn(s,"#fffde7");r.position.set(t,3.2,e),r.scale.set(3.2,.9,1),i.add(r)}function G_(i,t){i.add(B(new tt(6,14,6),W(8280002),-62,7,-28)),i.add(B(new tt(7,.5,7),W(16766282),-62,14.3,-28)),i.add(B(new Wt(1.1,10,8),je(16773494,.6),-62,15.4,-28));for(let s=3;s<13;s+=3)i.add(B(new tt(1.4,1.4,.1),je(11789820,.3),-62,s,-28+3.05));t.addSolid(-62,-28,6,6,14,!1)}function H_(i){for(let t=0;t<8;t++){const e=B(new Wt(.22,6,5),je(t%2?16773494:16747136,1),-6+t*1.7,11.4,80);e.castShadow=!1,i.add(e)}}function V_(i,t,e){const r=new Ft;r.position.set(-28,0,-16);const a=B(new Pt(8.3,8.6,.7,28),W(16777215,{map:md("#7e57c2"),roughness:.38,metalness:.1}),0,.42,0);a.scale.set(1.32,1,1.32);const o=B(new ue(10.7,.12,8,28),Ge(16766287),0,.8,0);o.rotation.x=Math.PI/2,r.add(a,o),xr(r,t,16,10.3,.92,16773494,15368444);const c=B(new Pt(1.1,1.3,1.4,16),W(16744619),0,1.15,0);r.add(c);const l=[16732754,4244735,16772696,6942894,16744619,16755520];t.teacupCups=[],t.seats.teacups=[];for(let d=0;d<6;d++){const u=d/6*Math.PI*2,f=new Ft;f.position.set(Math.cos(u)*6.95,.85,Math.sin(u)*6.95),f.userData.phase=d*.9;const g=W(l[d]);g.side=Ke;const _=B(new Pt(3.4,2.8,1.55,18,1,!0),g,0,.78,0),p=B(new Pt(2.72,2.72,.12,18),W(l[d]),0,.08,0),m=B(new ue(3.4,.09,8,16),W(16777215),0,1.55,0);m.rotation.x=Math.PI/2;const M=B(new tt(2.9,.22,1.7),W(16775393),0,.42,-.06),T=B(new tt(2.9,1.25,.12),W(16775393),0,1.1,-2.15),w=B(new ue(.52,.08,8,12),W(l[d]),3.4,.86,0);w.rotation.y=Math.PI/2,f.add(_,p,m,M,T,w),r.add(f),t.teacupCups.push(f),t.seats.teacups.push({mount:Rn(f,0,.53,0),pose:"seat"})}const h=new Ft;h.position.y=4.6;for(let d=0;d<10;d++){const u=d/10*Math.PI*2,f=B(new Pt(.05,.05,3.6,6),Ge(16119802),Math.cos(u)*8.8,-1.7,Math.sin(u)*8.8),g=B(new Wt(.22,8,6),je(d%2?16773494:16744619,1.05),Math.cos(u)*8.8,.15,Math.sin(u)*8.8);g.castShadow=!1,h.add(f,g)}r.add(h),i.add(r),t.teacups=r,e.addSolid(-28,-16,22.2,22.2,.9,!0)}function W_(i,t,e){const r=W(2541274,{roughness:.18,metalness:.08,transparent:!0,opacity:.88,emissive:new It(44225),emissiveIntensity:.22}),a=W(9268835,{map:fr(),roughness:.62}),o=new Aa([new P(-62,1.1,-2),new P(-68,1.1,1),new P(-77,1.2,-2),new P(-80,4.8,-9),new P(-76,7.4,-15),new P(-69,3.2,-17),new P(-62,.7,-12),new P(-60,1,-6)],!0,"catmullrom",.35);t.flumeCurve=o;const c=48;for(let g=0;g<c;g++){const _=g/c,p=o.getPointAt(_),m=o.getPointAt((_+1/c)%1),M=Math.atan2(m.x-p.x,m.z-p.z),T=B(new tt(5.9,.28,2.3),r,p.x,p.y,p.z);T.rotation.y=M,T.castShadow=!1;const w=B(new tt(.28,.7,2.3),a,p.x,p.y+.2,p.z);w.rotation.y=M,w.translateX(2.95);const A=w.clone();A.translateX(-5.9),i.add(T,w,A)}const l=B(new tt(1.2,7.2,1.2),Ge(9479342),-70-8.4,3.6,-8-3.2);i.add(l),t.flumeBoats=[],t.seats.flume=[];for(let g=0;g<3;g++){const _=new Ft;_.userData.offset=g*.33;const p=W(16777215,{map:fr(),roughness:.55}),m=B(new tt(3.55,.16,9.6),p,0,.42,0),M=B(new tt(.16,.95,9.6),p,-1.78,.88,0),T=B(new tt(.16,.95,9.6),p,1.78,.88,0),w=B(new tt(3.55,.95,.16),p,0,.88,4.8),A=B(new tt(3.55,.95,.16),p,0,.88,-4.8),b=B(new tt(3.05,.18,1.55),W(7162945),0,.62,1.7),x=B(new tt(3.05,.18,1.55),W(7162945),0,.62,-2.15),y=B(new tt(3.05,1.2,.12),W(6111287),0,1.24,-.48),L=B(new tt(3.05,1.2,.12),W(6111287),0,1.24,-4.32);_.add(m,M,T,w,A,b,x,y,L),i.add(_),t.flumeBoats.push(_),t.seats.flume.push({mount:Rn(_,0,.71,1.7),pose:"seat"}),t.seats.flume.push({mount:Rn(_,0,.71,-2.15),pose:"seat"})}const h=36,d=new Float32Array(h*3);for(let g=0;g<h;g++)d[g*3]=-62+(Math.random()-.5)*2.4,d[g*3+1]=.8+Math.random()*1.6,d[g*3+2]=-12+(Math.random()-.5)*2.4;const u=new De;u.setAttribute("position",new Qe(d,3));const f=new Na(u,new Pi({color:16121343,size:.28,transparent:!0,opacity:.85,depthWrite:!1}));f.userData.origin={x:-62,z:-12},i.add(f),t.flumeSplash=f,e.addSolid(-71,-8,20,18,1.1,!1)}function X_(i,t,e){const r=new Ft;r.position.set(32,0,-62);const a=B(new Pt(2.2,2.6,1.1,16),W(6111287),0,.55,0),o=B(new Pt(.55,.75,13.5,12),Ge(15527921),0,7.2,0);r.add(a,o);const c=new Ft;c.position.y=13.2;for(let h=0;h<12;h++){const d=B(new Pt(7.4,7.6,.28,8,1,!1,h/12*Math.PI*2,Math.PI/6),W(h%2?16732754:16773494),0,0,0);c.add(d)}const l=B(new Vn(1.4,1.6,10),W(16717636),0,1.1,0);c.add(l),xr(c,t,18,7.3,-.2,16773494,4244735),r.add(c),t.swings=[],t.seats.swinger=[];for(let h=0;h<8;h++){const d=h/8*Math.PI*2,u=new Ft;u.position.set(Math.cos(d)*1.4,12.6,Math.sin(d)*1.4),u.rotation.y=-d,u.userData.phase=h*.4;const f=B(new Pt(.04,.04,5.4,6),Ge(11583173),2.6,-2.6,0);f.rotation.z=.7;const g=B(new tt(2.25,.16,2.95),W(h%2?2733814:16740419),4.55,-5.1,0),_=B(new tt(.12,1.5,2.95),W(h%2?166097:15092249),2.42,-4.32,0);u.add(f,g,_),c.add(u),t.swings.push(u),t.seats.swinger.push({mount:Rn(u,4.72,-5.02,0,Math.PI/2),pose:"swing"})}i.add(r),t.swinger=r,e.addSolid(32,-62,6,6,13.5,!1)}function q_(i,t,e,n,s){if(i.fountain){const r=i.fountain.children.find(a=>a.userData.spray);r&&(r.position.y=3.7+Math.sin(e*3)*.18)}for(let r=0;r<i.marquees.length;r++){const a=i.marquees[r].material;if(a instanceof Bn){const o=i.marquees[r].userData.chase??r;a.emissiveIntensity=(.28+(Math.floor(e*7+o)%3===0?1.15:.2))*(1+i.nightBoost*.7)}}if(i.carousel){i.carousel.rotation.y+=t*.62;for(const r of i.horses)r.position.y=r.userData.baseY+Math.sin(e*3+r.userData.phase)*.35}if(i.ferris){i.ferris.rotation.z+=t*.24;for(const r of i.ferris.children)r.userData.cabin&&(r.rotation.z=-i.ferris.rotation.z)}if(i.coasterTrain&&i.coasterCurve){const r=i.coasterCurve.getPointAt(n.value).y,a=r>10?.045:r<4?.16:.1;n.value=(n.value+t*a)%1;for(const o of i.coasterTrain.children){const c=(n.value-o.userData.offset+1)%1,l=i.coasterCurve.getPointAt(c),h=i.coasterCurve.getPointAt((c+.008)%1);o.position.copy(l),o.lookAt(h)}}if(i.pirate&&(i.pirate.rotation.x=Math.sin(e*.82)*.92),i.dropCarriage&&(s.phase===0?(s.y+=t*4.2,s.y>=24&&(s.y=24,s.phase=1,s.wait=1.1)):s.phase===1?(s.wait-=t,s.wait<=0&&(s.phase=2)):s.phase===2?(s.y-=t*22,s.y<=2.4&&(s.y=2.2,s.phase=3,s.wait=1.4)):(s.wait-=t,s.y=2.2+Math.max(0,s.wait-1)*.4,s.wait<=0&&(s.phase=0)),i.dropCarriage.position.y=s.y),i.dropBeacon){const r=i.dropBeacon.material;r instanceof Bn&&(r.emissiveIntensity=.45+Math.abs(Math.sin(e*6))*1.05)}if(i.bumperBounds){const r=i.bumperBounds;for(const a of i.bumpers)a.x+=a.vx*t,a.z+=a.vz*t,(a.x<r.minX||a.x>r.maxX)&&(a.vx*=-1),(a.z<r.minZ||a.z>r.maxZ)&&(a.vz*=-1),a.x=Yi.clamp(a.x,r.minX,r.maxX),a.z=Yi.clamp(a.z,r.minZ,r.maxZ),a.mesh.position.set(a.x,.2,a.z),a.mesh.rotation.y=Math.atan2(a.vx,a.vz);for(let a=0;a<i.bumpers.length;a++)for(let o=a+1;o<i.bumpers.length;o++){const c=i.bumpers[a],l=i.bumpers[o],h=l.x-c.x,d=l.z-c.z,u=Math.hypot(h,d);if(u>.01&&u<6.3){const f=h/u,g=d/u;c.vx-=f*1.4,c.vz-=g*1.4,l.vx+=f*1.4,l.vz+=g*1.4}}}if(i.teacups){i.teacups.rotation.y+=t*.85;for(const r of i.teacupCups)r.rotation.y+=t*(1.6+r.userData.phase%1*.4)}if(i.flumeCurve){i.flumeT=(i.flumeT+t*.08)%1;for(const r of i.flumeBoats){const a=(i.flumeT+r.userData.offset)%1,o=i.flumeCurve.getPointAt(a),c=i.flumeCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.flumeSplash){const r=i.flumeSplash.geometry.getAttribute("position"),a=i.flumeSplash.userData.origin;if(r instanceof Qe){for(let o=0;o<r.count;o++){let c=r.getY(o)+t*(1.4+o%4*.25);c>3.2&&(c=.7,r.setX(o,a.x+(Math.random()-.5)*2.2),r.setZ(o,a.z+(Math.random()-.5)*2.2)),r.setY(o,c)}r.needsUpdate=!0}}if(i.swinger){const r=i.swinger.children.find(a=>a instanceof Ft&&a.position.y>10);r&&(r.rotation.y+=t*.72);for(const a of i.swings)a.rotation.z=.55+Math.sin(e*1.4+a.userData.phase)*.08}}const ge=96,To={x:0,z:62},Gt={beltX:-54,beltZ:6,beltLength:16,collectorX:-44,collectorZ:6,cashX:-44,cashZ:14,dropper1:{x:-64,z:6},dropper2:{x:-64,z:1},upgraderX:-54},ht={minX:-72,maxX:-37,minZ:-2,maxZ:26,doorZ:12.5,doorHalf:3.1,wallH:8.8},$n={x:30,z:50},ia={x:0,z:8},Y_=80,gn=10,sa={minX:65.5,maxX:93.5,minZ:-33,maxZ:42},Ao={x:70,y:1.35,z:34},eu={x:60,z:32};function Ii(i,t,e,n){const s=new Z(new Je(i,t,e,2,Math.min(.14,i*.16,t*.16,e*.16)),W(n));return s.castShadow=!0,s.receiveShadow=!0,s}function he(i,t,e,n,s,r,a,o,c){const h=Ii(r,.55,a,o);h.position.set(e,n,s);const d=new Z(new ue(Math.min(r,a)*.42,.06,8,18),t.glow(c,.85));d.rotation.x=Math.PI/2,d.position.set(e,n+.3,s),i.group.add(h,d);const u={minX:e-r/2,maxX:e+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0};return t.addSolid(u),u}function Xi(i,t,e,n,s,r,a,o,c,l,h,d){const f=Ii(r,.55,a,o);f.position.set(e,n,s);const g=new Z(new ue(Math.min(r,a)*.42,.06,8,18),t.glow(15368444,1));g.rotation.x=Math.PI/2,g.position.set(e,n+.3,s),i.group.add(f,g);const _={minX:e-r/2,maxX:e+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0},p={mesh:f,rim:g,solid:_,x:e,y:n,z:s,w:r,d:a,h:.55,axis:c,amp:l,speed:h,phase:d};_.mover=p,t.addSolid(_),i.movers.push(p)}function Kn(i,t,e,n,s,r){const a=new Z(new Pt(1.55,1.55,.22,22),t.glow(4244735,.9));a.position.set(n,s+.12,r);const o=t.label(`LEVEL ${e}`,"#e3f2fd","rgba(13, 71, 161, 0.82)");o.position.set(n,s+2.4,r),i.group.add(a,o),i.checkpoints.push({level:e,x:n,y:s,z:r,mesh:a,label:o,lit:!1})}function nu(i,t,e,n,s,r,a){const o=Ii(r,.18,a,16717636);o.material=t.glow(16717636,1.15),o.position.set(e,n,s),i.group.add(o),i.hazards.push({kind:"lava",x:e,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function Z_(i,t,e,n,s,r,a){const o=Ii(r,.12,a,1638399);o.material=t.glow(1638399,1.25),o.position.set(e,n,s),i.group.add(o),i.hazards.push({kind:"laser",x:e,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function iu(i,t,e,n,s,r){const a=new Ft;a.position.set(e,n,s);const o=Ii(6.8,.18,.26,16748800);o.material=t.glow(16748800,1.05);const c=new Z(new Wt(.22,10,8),t.glow(16771584,1.1));a.add(o,c),i.group.add(a),i.hazards.push({kind:"spinner",x:e,y:n,z:s,w:6.8,d:.34,mesh:a,spin:r})}function qi(i,t,e,n,s,r,a,o){const c=new Z(new Pt(1.7,1.85,.38,20),t.glow(6942894,1.05));c.position.set(e,n,s);const l=new Z(new ue(1.8,.08,8,20),t.glow(12187338,1));l.rotation.x=Math.PI/2,l.position.set(e,n+.22,s),i.group.add(c,l);const h={minX:e-1.75,maxX:e+1.75,minZ:s-1.75,maxZ:s+1.75,top:n+.2,bottom:n-.2,walkable:!0};t.addSolid(h),i.bounces.push({x:e,y:n+.2,z:s,radius:1.8,power:r,pushX:a,pushZ:o,mesh:c})}function su(i,t,e,n,s){const r=new Z(new ue(1.7,.1,8,22),t.glow(4244735,1.1));r.position.set(e,n,s),i.group.add(r)}function $_(i,t,e,n,s,r){const a=new Z(new ue(3.15,.16,10,28),t.glow(r,1.15));a.rotation.x=Math.PI/2,a.position.set(e,n+.08,s),i.group.add(a)}function ru(i,t,e,n,s){const r=Ii(2.2,n,2.2,s);r.position.set(t,n/2,e),i.group.add(r)}function K_(i){const t=new Ft,e={group:t,movers:[],checkpoints:[],hazards:[],bounces:[],summit:{x:82,y:77.45,z:28},backPad:{x:82,y:77.55,z:31,mesh:new Z}},n=Ii(.55,8.2,.55,2503224);n.position.set(67.2,4.1,36.4);const s=n.clone();s.position.x=72.8;const r=Ii(6.4,.5,.55,2503224);r.position.set(70,8.3,36.4);const a=new Z(new tt(6.2,.14,.14),i.glow(16744619,1.2));a.position.set(70,8.3,36.7);const o=new Z(new tt(.12,7.9,.12),i.glow(4244735,1.15));o.position.set(67.2,4.1,36.7);const c=o.clone();c.position.x=72.8;const l=i.label("PARKOUR OBBY","#fffde7","rgba(136, 14, 79, 0.86)");l.position.set(70,9.6,36.4),l.scale.set(8.2,1.8,1),t.add(n,s,r,a,o,c,l);const h=[[70,1.15,34,16744619],[73.8,2.05,31.4,16773494],[77.6,2.95,28.8,4244735],[74,3.85,26.2,6942894],[78,4.75,23.6,16747109],[74.4,5.65,21,15368444],[78.2,6.55,18.4,5227511],[75.2,7.45,15.8,16766282]];for(const[T,w,A,b]of h)he(e,i,T,w,A,5.6,5.6,b,16777215);Kn(e,i,1,70,1.45,34),Kn(e,i,2,75.2,7.75,15.8),Xi(e,i,79.6,8.6,13,5,5,8146431,"x",2.4,.83,0),he(e,i,83.4,9.6,10.2,5,5,5467646,8565247),Xi(e,i,79.6,10.6,7.4,4.9,4.9,6627327,"y",1.15,.97,.6),he(e,i,76,12.2,4.6,5,5,3166206,9215743),Xi(e,i,79.8,13.2,1.8,4.9,4.9,8146431,"z",1.9,.76,1.2),he(e,i,76.4,14.2,-1,5.1,5.1,4020990,11766015),Kn(e,i,3,76.4,14.5,-1),he(e,i,76.6,15.5,-5.2,5,5,16747109,16764092),he(e,i,80.6,16.6,-8.6,4.8,4.8,16740419,16755601),nu(e,i,78.2,16.5,-11.5,4.8,.82),he(e,i,75.4,17.7,-14.4,4.8,4.8,16733986,16747109),iu(e,i,79.3,19.85,-16.4,.94),he(e,i,82.6,18.8,-16.4,4.7,4.7,16011550,16764032),nu(e,i,79,18.7,-19.4,5,.82),he(e,i,75.8,19.9,-22.4,4.8,4.8,15092249,16755601),iu(e,i,79.6,22.05,-24.2,-1.08),he(e,i,83.2,21,-24.2,4.7,4.7,16739904,16764032),Kn(e,i,4,83.2,21.3,-24.2),qi(e,i,79.4,21.3,-27.2,25.6,-22.8,-13.2),he(e,i,75.6,26.4,-29.4,4.5,4.5,2533018,11010027),su(e,i,77.4,28.2,-28.4),qi(e,i,79.6,26.6,-26.6,24.8,24.6,14.4),he(e,i,83.6,31.5,-24.2,4.5,4.5,35195,6619098),su(e,i,81.6,33.4,-25.2),he(e,i,79.2,33,-21.4,4.4,4.4,2541274,8716287),qi(e,i,76,33.2,-18.6,24.2,27,-18),he(e,i,80.4,37.4,-21.6,4.5,4.5,44225,14743546),Kn(e,i,5,80.4,37.7,-21.6),Xi(e,i,84.2,38.5,-24.4,3.3,3.3,16766282,"x",1.8,.9,.3),he(e,i,87.4,39.4,-27.2,2.45,6.2,16763432,16774557),he(e,i,83.6,40.3,-29.6,6.2,2.35,16761095,16769154),Xi(e,i,79.4,41.2,-27.4,3.3,3.3,16757504,"y",.95,1,.8),qi(e,i,81.6,41.4,-25,22.8,14.4,-18),he(e,i,84,43.1,-28,9.4,9.4,16766282,16773494),Kn(e,i,6,84,43.4,-28);const d=[[80,44.15,-25,16744619],[84.4,45.05,-22.2,16773494],[80.2,45.95,-19.4,4244735],[84.6,46.85,-16.6,6942894],[80.4,47.75,-13.8,16747109],[84.4,48.65,-11,15368444],[80.6,49.55,-8.2,16744619]];for(const[T,w,A,b]of d)he(e,i,T,w,A,5.4,5.4,b,16777215);Kn(e,i,7,80.6,49.85,-8.2);const u=[[84.4,50.5,-5.4,4244735],[80.4,51.45,-2.6,6942894],[84.2,52.4,.2,16773494],[80.2,53.35,3,15368444],[84,54.3,5.8,4244735]];for(const[T,w,A,b]of u)he(e,i,T,w,A,5.2,5.2,b,16777215),$_(e,i,T,w,A,b);Kn(e,i,8,84,54.6,5.8),ru(e,75.6,12.4,54.2,8146431),ru(e,86.2,18.6,66.8,48340),he(e,i,79.4,55.25,8.4,5.2,5.2,11766015,15368444),qi(e,i,75.8,55.45,10.8,23.6,62.4,16.8),he(e,i,86,59.55,13.4,5.2,5.2,8445674,8716287),qi(e,i,86.2,59.75,16,23.4,-62,15.6),he(e,i,75.8,63.75,18.4,5.2,5.2,11766015,15368444),qi(e,i,75.6,63.95,21,23.2,63,16.2),he(e,i,86,67.95,23.6,5.4,5.4,8445674,8716287),Kn(e,i,9,86,68.25,23.6),he(e,i,81.6,68.9,26.2,6.8,4.6,1638399,14743546),Xi(e,i,77.4,69.75,28.8,4.8,4.8,58879,"x",1.3,.7,.2),he(e,i,81.8,70.6,31,6.8,4.2,58879,8716287),Z_(e,i,81.7,70.5,33.55,5.4,.68),he(e,i,81.6,71.45,36.1,6.8,4.2,1638399,14743546),Xi(e,i,85.4,72.3,38.4,4.8,4.8,48340,"y",.75,.78,.6),he(e,i,81.4,73.15,39.6,6.6,4.2,58879,8716287),Kn(e,i,10,81.4,73.45,39.6),he(e,i,77.6,74.15,36.8,5.4,5.4,16773494,16774557),he(e,i,81.8,75.1,34,5.4,5.4,16769154,16773494),he(e,i,78,76.05,31.2,5.4,5.4,16766282,16769154),he(e,i,82,77.15,28,10.2,10.2,16766282,16773494),e.summit={x:82,y:77.45,z:28};const f=new Z(new Pt(.55,.7,1.5,12),i.glow(16769154,1.2));f.position.set(82,78.35,26.4);const g=new Z(new Wt(.72,14,10),i.glow(16766282,1.15));g.position.set(82,79.35,26.4);const _=new Z(new ue(1.15,.1,8,20),i.glow(16773494,1.2));_.rotation.x=Math.PI/2,_.position.set(82,80.15,26.4);const p=i.label("GOLDEN TROPHY DECK","#fff8e1","rgba(245, 127, 23, 0.88)");p.position.set(82,81.5,26.4),p.scale.set(8.4,1.7,1),t.add(f,g,_,p);const m=new Z(new Pt(1.7,1.7,.24,22),i.glow(6942894,1));m.position.set(82,77.55,31);const M=i.label("BACK TO PARK","#e8f5e9","rgba(27, 94, 32, 0.84)");return M.position.set(82,79.65,31),t.add(m,M),e.backPad={x:82,y:77.55,z:31,mesh:m},e}function J_(i,t){for(const e of i.movers){const n=Math.sin(t*e.speed+e.phase)*e.amp,s=e.axis==="x"?e.x+n:e.x,r=e.axis==="y"?e.y+n:e.y,a=e.axis==="z"?e.z+n:e.z;e.mesh.position.set(s,r,a),e.rim.position.set(s,r+.3,a),e.solid.minX=s-e.w/2,e.solid.maxX=s+e.w/2,e.solid.minZ=a-e.d/2,e.solid.maxZ=a+e.d/2,e.solid.top=r+e.h/2,e.solid.bottom=r-e.h/2}for(const e of i.hazards)e.kind==="spinner"&&(e.mesh.rotation.y=t*e.spin)}function Q_(i,t){return i>=sa.minX&&i<=sa.maxX&&t>=sa.minZ&&t<=sa.maxZ}const j_=52,au=18.5,ou=16;class tv{constructor(t,e){it(this,"canvas");it(this,"hud");it(this,"renderer");it(this,"scene",new Hu);it(this,"camera",new Tn(60,1,.1,420));it(this,"player");it(this,"avatarOutfit",X1());it(this,"solids",[]);it(this,"pads",[]);it(this,"drops",[]);it(this,"floaters",[]);it(this,"guests",[]);it(this,"rideGuests",[]);it(this,"benchGuests",[]);it(this,"boardPads",[]);it(this,"enemies",[]);it(this,"sparks",[]);it(this,"coins",[]);it(this,"popIns",[]);it(this,"structures",new Map);it(this,"keys",new Set);it(this,"lastTime",performance.now());it(this,"beltMap",null);it(this,"cash",Dd);it(this,"bank",0);it(this,"owned",new Set);it(this,"swords",new Set);it(this,"equipped",null);it(this,"muted",!1);it(this,"px",0);it(this,"py",0);it(this,"pz",To.z);it(this,"vy",0);it(this,"facing",Math.PI);it(this,"step",0);it(this,"grounded",!0);it(this,"jumpsLeft",2);it(this,"airRings",[]);it(this,"slashTime",0);it(this,"slashCool",0);it(this,"camYaw",0);it(this,"camPitch",.42);it(this,"cameraReady",!1);it(this,"stickX",0);it(this,"stickY",0);it(this,"dropClock",.4);it(this,"guestClock",1);it(this,"targetClock",2);it(this,"lastSaveAt",0);it(this,"incomeClock",0);it(this,"orbiting",!1);it(this,"lastOrbitX",0);it(this,"lastOrbitY",0);it(this,"running",!0);it(this,"rig",null);it(this,"coasterT",{value:0});it(this,"dropMotion",{phase:0,y:2.2,wait:0});it(this,"atmosphere",{clouds:[],pennants:[],mist:null,jets:[]});it(this,"skyRig",new Ft);it(this,"hemi",null);it(this,"sun",null);it(this,"starsField",null);it(this,"nightLights",[]);it(this,"fireworks",[]);it(this,"completedGoals",new Set);it(this,"stars",1);it(this,"robotsDefeated",0);it(this,"bossDefeated",!1);it(this,"peaceAnnounced",!1);it(this,"parkour",null);it(this,"onObby",!1);it(this,"obbyCheckpoint",1);it(this,"obbyBest",0);it(this,"obbyCleared",!1);it(this,"obbyRewarded",new Set);it(this,"summitCool",0);it(this,"standingMover",null);it(this,"hazardCool",0);it(this,"coyote",0);it(this,"bounceAir",0);it(this,"collectedCash",!1);it(this,"rodeAttraction",!1);it(this,"timeOfDay",.18);it(this,"nightFireworkClock",8);it(this,"goalsReady",!1);it(this,"riding",null);it(this,"nearbyRide",null);it(this,"maxHp",100);it(this,"hp",100);it(this,"iFrames",0);it(this,"hitFlash",0);it(this,"outOfCombat",8);it(this,"koTimer",0);it(this,"menusOpen",!1);it(this,"kx",0);it(this,"kz",0);it(this,"attackFx",[]);it(this,"guidedUnlock",null);it(this,"worldPos",new P);it(this,"beacon",null);it(this,"guideArrow",null);it(this,"buildSignature","");this.canvas=t,this.hud=e,this.renderer=new P1({canvas:t,antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_u,this.renderer.outputColorSpace=Ne,this.renderer.toneMapping=wl,this.renderer.toneMappingExposure=1.12,this.player=Ti(Oh(this.avatarOutfit)),this.scene.add(this.player.root),this.buildWorld(),this.load(),this.lightObbyCheckpoints(),this.save(),this.syncOwnedWorld(!1),this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1),this.checkGoals(!1),this.goalsReady=!0,this.applyDayNight(),this.bindInput(),this.resize(),this.hud.setMuted(this.muted),pc(this.muted),this.refreshHud(),this.exposeDebug(),this.renderer.setAnimationLoop(()=>this.frame())}dispose(){this.running=!1,this.renderer.setAnimationLoop(null),this.renderer.dispose()}setStick(t,e){this.stickX=t,this.stickY=e}setMenusOpen(t){this.menusOpen=t}jump(){if(Ie(),!(this.koTimer>0)){if(this.riding){this.exitRide();return}if(this.grounded||this.onObby&&this.coyote>0){this.vy=au,this.grounded=!1,this.coyote=0,this.jumpsLeft=1,te.jump();return}this.jumpsLeft<=0||(this.jumpsLeft=0,this.vy=au*1.05,this.spawnAirRing(),this.spawnDust(),te.doubleJump())}}slash(){if(Ie(),!(this.riding||this.koTimer>0)&&!(this.slashCool>0)){if(!this.equipped){this.hud.toast("Buy a sword first"),te.deny();return}this.slashCool=.38,this.slashTime=.28,te.slash(),this.resolveSlash()}}buySword(t){this.trySword(t)}equipSword(t){this.swords.has(t)&&(this.equipped=t,Ks(this.player,Xn(t)),this.refreshHud(),this.save(),te.click())}toggleMute(){this.muted=!this.muted,pc(this.muted),this.hud.setMuted(this.muted),this.save()}toggleDayNight(){this.timeOfDay=this.nightAmount()>.45?.18:.84,this.applyDayNight(),this.refreshHud(),this.save()}getAvatarOutfit(){return{...this.avatarOutfit}}setAvatarPart(t,e){Y1(t).some(n=>n.id===e)&&(this.avatarOutfit={...this.avatarOutfit,[t]:e},q1(this.avatarOutfit),this.rebuildPlayer())}rebuildPlayer(){const t=this.player.root.parent,e=this.player.root.position.clone(),n=this.player.root.rotation.clone(),s=!this.riding;t==null||t.remove(this.player.root),this.player=Ti(Oh(this.avatarOutfit)),this.player.root.position.copy(e),this.player.root.rotation.copy(n),t==null||t.add(this.player.root),this.player.root.traverse(r=>{r instanceof Z&&(r.castShadow=s)}),this.equipped&&Ks(this.player,Xn(this.equipped)),this.riding&&Wi(this.player,this.riding.pose,performance.now()/1e3)}tapGoal(){const t=this.currentGoal();if(!t){this.hud.toast("All park goals complete!");return}if(t.id==="firstRide"||t.id==="attractions"||t.id==="stars"){this.tapNextGoal();return}this.hud.toast(t.hint)}resetPark(){localStorage.removeItem(Mr),window.location.reload()}buyUnlock(t){if(this.owned.has(t)){this.hud.toast(`${Xe(t).shortName} is already built`);return}if(!this.unlocked(t)){this.hud.toast("Build the earlier unlock first"),te.deny();return}this.tryBuy(t)}guideTo(t){if(this.owned.has(t)){this.hud.toast(`${Xe(t).shortName} is already built`);return}this.guidedUnlock=t;const e=Xe(t);this.hud.toast(`Follow the green beacon to ${e.shortName}`),te.click()}tapNextGoal(){const t=this.nextGoal();if(t){if(this.cash>=t.price&&this.unlocked(t.id)){this.tryBuy(t.id);return}this.guideTo(t.id)}}rideOrExit(){if(Ie(),this.riding){this.exitRide();return}this.nearbyRide&&this.boardRide(this.nearbyRide)}startObby(){var e;if(Ie(),!this.owned.has("obby")){this.hud.toast("Buy the Parkour Obby first"),this.guideTo("obby"),te.deny();return}this.riding&&this.exitRide(),(this.obbyCleared||this.obbyRewarded.has(gn)&&this.obbyCheckpoint>=gn)&&this.resetObbyRun();const t=((e=this.parkour)==null?void 0:e.checkpoints.find(n=>n.level===this.obbyCheckpoint))??null;this.px=(t==null?void 0:t.x)??Ao.x,this.pz=(t==null?void 0:t.z)??Ao.z,this.py=((t==null?void 0:t.y)??Ao.y)+.05,this.vy=0,this.coyote=0,this.bounceAir=0,this.onObby=!0,this.cameraReady=!1,this.hud.toast(`Parkour Obby · Level ${this.obbyCheckpoint}`),te.ride()}leaveObby(){Ie(),(this.obbyCleared||this.obbyRewarded.has(gn)&&this.obbyCheckpoint>=gn)&&this.resetObbyRun(),this.onObby=!1,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.px=eu.x,this.pz=eu.z,this.py=0,this.vy=0,this.cameraReady=!1,this.hud.toast("Back at the park"),te.click(),this.save()}restartObby(){if(Ie(),!this.owned.has("obby")||!this.parkour){this.hud.toast("Buy the Parkour Obby first"),te.deny();return}this.riding&&this.exitRide(),this.resetObbyRun(),this.onObby=!0,this.respawnObby("Obby restarted at Level 1"),te.click()}brick(t,e=!0){const n=`#${t.toString(16).padStart(6,"0")}`;return e?W(16777215,{map:L1(n,2)}):W(t)}glow(t,e=.55){return W(t,{emissive:new It(t),emissiveIntensity:e,roughness:.26})}box(t,e,n,s,r,a,o,c=!0){const l=Math.min(.16,t*.18,e*.18,n*.18),h=new Z(new Je(t,e,n,2,l),this.brick(s,c));return h.position.set(r,a,o),h.castShadow=!0,h.receiveShadow=!0,h}addSolid(t,e,n,s,r,a,o=0){this.solids.push({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,top:r,bottom:o,walkable:a})}buildWorld(){this.scene.background=new It(9425151),this.scene.fog=new ba(12969718,88,230),this.starsField=r_(),this.skyRig.add(s_(),o_(),this.starsField),this.scene.add(this.skyRig);const t=new dr(this.renderer),e=new g_;this.scene.environment=t.fromScene(e,.04).texture,this.scene.environmentIntensity=.9,t.dispose();const n=new Ap(15202047,6989903,.82);this.hemi=n,this.scene.add(n);const s=new Lp(16773583,1.55);this.sun=s,s.position.set(28,46,18),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=4,s.shadow.camera.far=180,s.shadow.camera.left=-80,s.shadow.camera.right=80,s.shadow.camera.top=80,s.shadow.camera.bottom=-80,s.shadow.bias=-6e-4,s.shadow.normalBias=.02,this.scene.add(s);const r=B1(),a=new Z(new tt(ge*2.6,2,ge*2.6),W(16777215,{map:r,roughness:.86,metalness:.02,clearcoat:.04}));a.position.y=-1,a.receiveShadow=!0,this.scene.add(a),c_(this.scene),this.rig=w_(this.scene,this),this.spawnBenchGuests();const o=l_();for(const h of o)this.scene.add(h);this.atmosphere={clouds:o,pennants:this.rig.pennants,mist:this.rig.mist,jets:this.rig.jets},this.buildFactory(),this.buildShop(),this.spawnPads();const c=6056896;this.scene.add(this.box(ge*2,1.1,1.2,c,0,.55,ge-.4,!1)),this.scene.add(this.box(ge*2,1.1,1.2,c,0,.55,-ge+.4,!1)),this.scene.add(this.box(1.2,1.1,ge*2,c,ge-.4,.55,0,!1)),this.scene.add(this.box(1.2,1.1,ge*2,c,-ge+.4,.55,0,!1));const l=(h,d,u,f)=>{const g=new Z(new tt(h,.12,d),this.glow(4244735,.9));g.position.set(u,1.16,f),this.scene.add(g)};l(ge*2,.18,0,ge-.4),l(ge*2,.18,0,-ge+.4),l(.18,ge*2,ge-.4,0),l(.18,ge*2,-ge+.4,0),this.addSolid(0,ge-.4,ge*2,1.2,1.1,!1),this.addSolid(0,-ge+.4,ge*2,1.2,1.1,!1),this.addSolid(ge-.4,0,1.2,ge*2,1.1,!1),this.addSolid(-ge+.4,0,1.2,ge*2,1.1,!1),this.buildGuideFx()}buildGuideFx(){const t=new Ft,e=new Z(new Pt(.55,.85,28,12,1,!0),new Te({color:6942894,transparent:!0,opacity:.38,side:Ke}));e.position.y=14;const n=new Z(new ue(2.4,.12,8,24),this.glow(6942894,.95));n.rotation.x=Math.PI/2,n.position.y=.35,t.add(e,n),t.visible=!1,this.scene.add(t),this.beacon=t;const s=new Ft,r=new Z(new Vn(.28,1.1,8),this.glow(7798531,.9));r.rotation.x=Math.PI/2,r.position.z=.55;const a=new Z(new Vn(.48,.8,8),this.glow(11730777,1));a.rotation.x=Math.PI/2,a.position.z=1.35,s.add(r,a),s.visible=!1,this.scene.add(s),this.guideArrow=s}buildFactory(){const t=this.box(Gt.beltLength,.5,2.4,4870232,Gt.beltX,1.05,Gt.beltZ,!1);this.beltMap=G1(),t.material=W(16777215,{map:this.beltMap}),this.scene.add(t),this.scene.add(this.box(Gt.beltLength+.4,.7,.28,2503224,Gt.beltX,1.15,Gt.beltZ-1.3,!1)),this.scene.add(this.box(Gt.beltLength+.4,.7,.28,2503224,Gt.beltX,1.15,Gt.beltZ+1.3,!1));const e=new Z(new tt(Gt.beltLength,.08,.08),this.glow(6942894,.8));e.position.set(Gt.beltX,1.55,Gt.beltZ-1.3);const n=e.clone();n.position.z=Gt.beltZ+1.3,this.scene.add(e,n);const s=new Ft;s.add(this.box(3.2,2.6,3.2,51283,Gt.collectorX,1.3,Gt.collectorZ,!1)),s.add(this.box(2.2,.4,1.4,1793568,Gt.collectorX,2.5,Gt.collectorZ+1.2,!1));const r=new Z(new ue(1.15,.08,8,20),this.glow(6942894,.95));r.rotation.x=Math.PI/2,r.position.set(Gt.collectorX,2.7,Gt.collectorZ),s.add(r);const a=xn("COLLECTOR","#d8ffe4");a.position.set(Gt.collectorX,4.2,Gt.collectorZ),s.add(a),this.scene.add(s),this.addSolid(Gt.collectorX,Gt.collectorZ,3.2,3.2,2.6,!1);const o=new Z(new Pt(2.1,2.1,.28,24),this.glow(58998,.7));o.position.set(Gt.cashX,.16,Gt.cashZ),o.receiveShadow=!0;const c=xn("CASH COLLECTOR","#eafff0","rgba(10, 70, 28, 0.78)");c.position.set(Gt.cashX,2.5,Gt.cashZ),this.scene.add(o,c),this.pads.push({id:"collect",kind:"collect",x:Gt.cashX,z:Gt.cashZ,mesh:o,label:c,cooldown:0})}buildShop(){const t=new Ft;t.add(this.box(8,3.2,4,6111287,$n.x,1.6,$n.z,!1)),t.add(this.box(8.6,.4,4.6,16717636,$n.x,3.4,$n.z,!1));const e=new Z(new tt(8.2,.1,.1),this.glow(16771584,.9));e.position.set($n.x,3.15,$n.z+2.05),t.add(e);const n=xn("SWORD SHOP","#fff4c8");n.position.set($n.x,5,$n.z),t.add(n),this.scene.add(t),this.addSolid($n.x,$n.z,8,4,3.2,!1)}spawnPads(){for(const t of bi){const e=new Z(new Pt(1.7,1.7,.26,22),this.glow(58998,.62));e.position.set(t.x,.15,t.z);const n=xn(`STEP TO BUILD: ${t.shortName.toUpperCase()} ($${t.price})`,"#ffffff");n.position.set(t.x,3.8,t.z),n.scale.set(8.4,1.7,1),this.scene.add(e,n),this.pads.push({id:t.id,kind:"buy",unlock:t.id,x:t.x,z:t.z,mesh:e,label:n,cooldown:0})}for(const t of Nd){const e=Xn(t.id),n=new Z(new Pt(1.45,1.45,.24,20),this.glow(16766282,.5));n.position.set(t.x,.14,t.z);const s=xn(`${e.name.replace("Classic ","").replace(" Blade","")} $${e.price}`,"#fff8dc");s.position.set(t.x,2.4,t.z),s.scale.set(5.4,1.4,1),this.scene.add(n,s),this.pads.push({id:`sword-${t.id}`,kind:"sword",sword:t.id,x:t.x,z:t.z,mesh:n,label:s,cooldown:0})}}unlocked(t){return Xe(t).requires.every(e=>this.owned.has(e))}syncOwnedWorld(t){for(const e of bi)this.owned.has(e.id)&&this.ensureStructure(e.id,t);this.owned.has("obby")&&this.ensureCoins(),this.updatePadVisibility(),this.equipped&&Ks(this.player,Xn(this.equipped))}updatePadVisibility(){for(const t of this.pads){if(t.kind==="buy"&&t.unlock){const e=!this.owned.has(t.unlock)&&this.unlocked(t.unlock);t.mesh.visible=e,t.label.visible=e;const n=Xe(t.unlock),s=this.cash>=n.price,r=ta(t.mesh.material);r&&(r.color.setHex(s?58998:16732754),r.emissive.setHex(s?51283:13959168)),Dh(t.label,`STEP TO BUILD: ${n.shortName.toUpperCase()} ($${n.price})`,s?"#eafff0":"#ffe3e3")}if(t.kind==="sword"&&t.sword){const e=Xn(t.sword),n=this.swords.has(t.sword),s=n||this.cash>=e.price,r=ta(t.mesh.material);r&&(r.color.setHex(n?4244735:s?16766282:16732754),r.emissive.setHex(n?37354:s?16761095:13959168));const a=e.name.replace("Classic ","").replace(" Blade",""),o=n?this.equipped===t.sword?`${a} EQUIPPED`:`${a} EQUIP`:`${a} $${e.price}`;Dh(t.label,o,"#fff8dc")}}}ensureStructure(t,e){if(this.structures.has(t))return;const n=new Ft,s=this.rig;if(!s)throw new Error("Park scenery missing");switch(t){case"dropper1":this.makeDropper(n,Gt.dropper1.x,Gt.dropper1.z,16740419);break;case"dropper2":this.makeDropper(n,Gt.dropper2.x,Gt.dropper2.z,4367861);break;case"hqfloor":this.buildHqFloor(n);break;case"hqwalls":this.buildHqWalls(n);break;case"hqarch":this.buildHqArch(n);break;case"hqroof":this.buildHqRoof(n);break;case"upgrader":n.add(this.box(1.1,3.6,1.1,16773494,Gt.upgraderX-1.3,1.8,Gt.beltZ,!1)),n.add(this.box(1.1,3.6,1.1,16773494,Gt.upgraderX+1.3,1.8,Gt.beltZ,!1));const a=new Z(new tt(2.4,2.2,.08),W(16774557,{transparent:!0,opacity:.42,emissive:new It(16771584),emissiveIntensity:.85}));a.position.set(Gt.upgraderX,2.1,Gt.beltZ),n.add(a);const o=new Z(new tt(3.8,.12,.12),this.glow(16771584,1));o.position.set(Gt.upgraderX,3.7,Gt.beltZ),n.add(o),this.addSolid(Gt.upgraderX,Gt.beltZ,3.2,1.4,3.6,!1);break;case"burger":B_(n,this);break;case"icecream":k_(n,this);break;case"carousel":D_(n,s,this);break;case"gate":H_(n);break;case"bumpers":z_(n,s,this);break;case"ferris":N_(n,s,this);break;case"pirate":F_(n,s,this);break;case"coaster":U_(n,s,this);break;case"droptower":O_(n,s,this);break;case"teacups":V_(n,s,this);break;case"flume":W_(n,s,this);break;case"swinger":X_(n,s,this);break;case"vip":G_(n,this);break;case"obby":this.buildObby(n);break;default:{const c=t;throw new Error(`Unhandled unlock ${c}`)}}const r=xn(Xe(t).label.replace("Buy ",""),"#ffffff");r.position.set(Xe(t).x,6.5,Xe(t).z-3),t!=="obby"&&t!=="gate"&&t!=="hqfloor"&&t!=="hqwalls"&&t!=="hqarch"&&t!=="hqroof"&&(r.position.set(Xe(t).x,7.2,Xe(t).z-4),n.add(r)),this.scene.add(n),this.structures.set(t,n),gc(t)&&(this.ensureBoardPad(t),this.spawnRideGuests(t)),e&&(n.scale.setScalar(.05),this.popIns.push({object:n,t:0}))}insideHq(){return(this.owned.has("hqwalls")||this.owned.has("hqroof"))&&this.px>ht.minX&&this.px<ht.maxX&&this.pz>ht.minZ&&this.pz<ht.maxZ}buildHqFloor(t){const e=(ht.minX+ht.maxX)/2,n=(ht.minZ+ht.maxZ)/2,s=ht.maxX-ht.minX,r=ht.maxZ-ht.minZ,a=this.box(s,.16,r,14142664,e,.08,n,!0);t.add(a),this.addSolid(e,n,s,r,.16,!0);const o=[[ht.minX+.7,ht.minZ+.7],[ht.maxX-.7,ht.minZ+.7],[ht.minX+.7,ht.maxZ-.7],[ht.maxX-.7,ht.maxZ-.7]];for(const[l,h]of o)t.add(this.box(.7,ht.wallH,.7,6056896,l,ht.wallH/2,h,!1)),this.addSolid(l,h,.7,.7,ht.wallH,!1);const c=new Z(new tt(s,.12,r),this.glow(8444159,.45));c.position.set(e,.2,n),t.add(c)}buildHqWalls(t){const n=W(11789820,{transparent:!0,opacity:.28,roughness:.08,metalness:.05,emissive:new It(8508666),emissiveIntensity:.18}),s=(u,f,g,_)=>{t.add(this.box(u,ht.wallH,f,4367861,g,ht.wallH/2,_,!1)),this.addSolid(g,_,u,f,ht.wallH,!1)},r=(ht.minX+ht.maxX)/2,a=(ht.minZ+ht.maxZ)/2,o=ht.maxX-ht.minX,c=ht.maxZ-ht.minZ;s(.45,c,ht.minX,a),s(o,.45,r,ht.minZ),s(o,.45,r,ht.maxZ);const l=ht.doorZ-ht.doorHalf-ht.minZ,h=ht.maxZ-(ht.doorZ+ht.doorHalf);s(.45,l,ht.maxX,ht.minZ+l/2),s(.45,h,ht.maxX,ht.maxZ-h/2);const d=(u,f,g,_,p,m)=>{const M=new Z(new tt(_,p,m),n);M.position.set(u,f,g),t.add(M)};d(ht.minX+.28,4.4,a,.08,3.4,8),d(r-6,4.4,ht.minZ+.28,8,3.4,.08),d(r+4,4.4,ht.maxZ-.28,8,3.4,.08),d(ht.maxX-.28,4.4,ht.minZ+4.2,.08,3.4,4.2),d(ht.maxX-.28,4.4,ht.maxZ-4.2,.08,3.4,4.2)}buildHqArch(t){const e=ht.maxX+.15,n=ht.doorZ;t.add(this.box(.55,8.2,.55,2503224,e,4.1,n-ht.doorHalf,!1)),t.add(this.box(.55,8.2,.55,2503224,e,4.1,n+ht.doorHalf,!1)),t.add(this.box(.55,.55,ht.doorHalf*2+.55,2503224,e,8.3,n,!1));const s=new Z(new tt(.12,7.9,.12),this.glow(4244735,1.2));s.position.set(e+.28,4.1,n-ht.doorHalf);const r=s.clone();r.position.z=n+ht.doorHalf;const a=new Z(new tt(.12,.12,ht.doorHalf*2),this.glow(16744619,1.25));a.position.set(e+.28,8.3,n);const o=new Z(new es(ht.doorHalf*2-.3,7.5),W(8444159,{transparent:!0,opacity:.16,emissive:new It(4244735),emissiveIntensity:.7,side:Ke}));o.position.set(e+.05,4,n),o.rotation.y=Math.PI/2,t.add(s,r,a,o)}buildHqRoof(t){const e=(ht.minX+ht.maxX)/2,n=(ht.minZ+ht.maxZ)/2,s=ht.maxX-ht.minX+1.4,r=ht.maxZ-ht.minZ+1.4,a=this.box(s,.38,r,15684432,e,ht.wallH+.35,n,!1);t.add(a);const o=this.box(s*.42,1.5,r,15022389,e,ht.wallH+1.15,n,!1);t.add(o);for(const[h,d]of[[e-8,n-6],[e+6,n-6],[e-8,n+6],[e+6,n+6]]){const u=new Z(new Wt(.28,8,6),this.glow(16774064,1.05));u.position.set(h,ht.wallH-.35,d),t.add(u)}const c=xn("PARK HQ","#fffde7","rgba(183, 28, 28, 0.88)");c.position.set(e,ht.wallH+2.5,n),c.scale.set(8.5,2.1,1);const l=new Z(new tt(7.2,1.5,.18),this.glow(16773494,1.15));l.position.set(e,ht.wallH+2.5,n),t.add(c,l)}makeDropper(t,e,n,s){const r=new Z(new Pt(1.35,1.5,3.1,20),W(s));r.position.set(e,1.55,n),r.castShadow=!0;const a=new Z(new Pt(.28,.38,1.5,16),this.glow(7798531,.85));a.rotation.z=Math.PI/2,a.position.set(e+1.5,2.35,n);const o=new Z(new Wt(.28,12,10),this.glow(8191851,1));o.position.set(e,3.35,n),t.add(r,a,o),this.addSolid(e,n,3,3,3.2,!1)}buildObby(t){const e=K_({addSolid:n=>this.solids.push(n),label:(n,s="#ffffff",r)=>xn(n,s,r),glow:(n,s=.9)=>this.glow(n,s)});t.add(e.group),this.parkour=e,this.lightObbyCheckpoints()}ensureCoins(){if(this.coins.length)return;const t=[{x:73.8,y:2.4,z:31.4},{x:78,y:5.1,z:23.6},{x:79.6,y:8.95,z:13},{x:76,y:12.55,z:4.6},{x:75.4,y:18.05,z:-14.4},{x:83.2,y:21.35,z:-24.2},{x:83.6,y:31.85,z:-24.2},{x:80.4,y:37.75,z:-21.6},{x:84,y:43.45,z:-28},{x:80.2,y:46.3,z:-19.4},{x:84.2,y:52.75,z:.2},{x:86,y:59.9,z:13.4},{x:81.8,y:70.95,z:31},{x:82,y:77.5,z:28}];for(const e of t){const n=new Z(new Pt(.45,.45,.12,16),this.glow(16769126,.55));n.rotation.x=Math.PI/2,n.position.set(e.x,e.y,e.z),n.castShadow=!0,this.scene.add(n),this.coins.push({mesh:n,x:e.x,y:e.y,z:e.z,taken:!1,value:8})}}bindInput(){window.addEventListener("keydown",e=>{this.keys.add(e.code),e.code==="Space"&&(e.preventDefault(),e.repeat||this.jump()),e.code==="KeyF"&&this.slash(),e.code==="KeyE"&&!e.repeat&&this.rideOrExit()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("resize",()=>this.resize()),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("pointerdown",e=>{if(Ie(),e.button===2||e.pointerType==="touch"&&e.clientX>window.innerWidth*.42){this.orbiting=!0,this.lastOrbitX=e.clientX,this.lastOrbitY=e.clientY;try{this.canvas.setPointerCapture(e.pointerId)}catch{}return}e.button===0&&e.pointerType!=="touch"&&this.slash()}),this.canvas.addEventListener("pointermove",e=>{if(!this.orbiting)return;const n=e.clientX-this.lastOrbitX,s=e.clientY-this.lastOrbitY;this.lastOrbitX=e.clientX,this.lastOrbitY=e.clientY,this.camYaw-=n*.005,this.camPitch=Yi.clamp(this.camPitch+s*.004,.12,1.15)});const t=()=>{this.orbiting=!1};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",t),window.addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}frame(){if(!this.running)return;const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this.update(e),this.renderer.render(this.scene,this.camera)}update(t){this.keys.has("KeyQ")&&(this.camYaw+=t*1.8),this.keys.has("KeyR")&&(this.camYaw-=t*1.8),this.updateRides(t),this.updateParkour(t),this.riding?this.updateRiding(t):this.movePlayer(t),this.syncPlayerWorld(),this.updateCamera(t),this.updateTycoon(t),this.updatePads(t),this.updateBoardPads(),this.updateGuide(t),this.updateGuests(t),this.updateRideGuests(),this.updateEnemies(t),this.updateCombat(t),this.updateAttackFx(t),this.updateCoins(t),this.updateSparks(t),this.updateFloaters(t),this.updatePopIns(t),this.updateAirRings(t),this.updateDayNight(t),this.updateFireworks(t),this.checkGoals(!0),this.slashTime=Math.max(0,this.slashTime-t),this.slashCool=Math.max(0,this.slashCool-t),this.riding?Wi(this.player,this.riding.pose,performance.now()/1e3):(gl(this.player,this.step,this.isMoving(),!this.grounded,this.slashTime),this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.y=this.facing),m_(this.atmosphere,t,performance.now()/1e3),this.beltMap&&(this.beltMap.offset.x-=t*.8),performance.now()-this.lastSaveAt>=3e3&&this.save(),this.updatePadVisibility(),this.refreshHud()}isMoving(){return Math.hypot(this.moveAxis().x,this.moveAxis().z)>.08}moveAxis(){let t=this.stickX,e=this.stickY;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const s=Math.sin(this.camYaw),r=Math.cos(this.camYaw);return{x:t*r+e*s,z:-t*s+e*r}}movePlayer(t){if(this.koTimer>0){this.kx=0,this.kz=0;return}const e=this.moveAxis();Math.hypot(e.x,e.z)>.08&&(this.facing=Math.atan2(e.x,e.z),this.step+=t*10);const s=this.bounceAir>0&&!this.grounded?.22:1;this.px+=e.x*ou*s*t+this.kx*t,this.pz+=e.z*ou*s*t+this.kz*t,this.kx*=Math.max(0,1-t*6),this.kz*=Math.max(0,1-t*6),this.resolveWalls();const r=ge-1.6;this.px=Yi.clamp(this.px,-r,r),this.pz=Yi.clamp(this.pz,-r,r),this.vy-=j_*t,this.py+=this.vy*t;const a=this.vy<=0,o=this.floorHit(this.px,this.pz,a&&this.onObby?.42:0),c=o.top;this.standingMover=null,this.py<=c&&this.vy<=0?(!this.grounded&&this.vy<-8&&(te.land(),this.spawnDust()),this.py=c,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.coyote=this.onObby?.14:0,this.bounceAir=0,this.standingMover=o.mover,this.tryBouncePad()):(this.grounded=!1,this.coyote=Math.max(0,this.coyote-t),this.bounceAir=Math.max(0,this.bounceAir-t)),this.updateObbyState(t)}floorHit(t,e,n=0){let s=0,r=null;for(const a of this.solids)a.walkable&&(t<a.minX-n||t>a.maxX+n||e<a.minZ-n||e>a.maxZ+n||this.py+.35>=a.top&&a.top>s&&(s=a.top,r=a.mover??null));return{top:s,mover:r}}updateParkour(t){if(!this.parkour)return;this.summitCool=Math.max(0,this.summitCool-t),this.hazardCool=Math.max(0,this.hazardCool-t);const e=this.standingMover?{x:this.standingMover.mesh.position.x,y:this.standingMover.mesh.position.y,z:this.standingMover.mesh.position.z}:null;J_(this.parkour,performance.now()/1e3),this.standingMover&&e&&this.grounded&&(this.px+=this.standingMover.mesh.position.x-e.x,this.py+=this.standingMover.mesh.position.y-e.y,this.pz+=this.standingMover.mesh.position.z-e.z)}updateObbyState(t){if(!this.parkour||this.riding||(Q_(this.px,this.pz)&&(this.py>.8||this.onObby)&&(this.onObby=!0),this.onObby&&this.py<.7&&this.px<66&&(this.onObby=!1,(this.obbyCleared||this.obbyRewarded.has(gn)&&this.obbyCheckpoint>=gn)&&this.resetObbyRun()),!this.onObby))return;this.touchObbyCheckpoints(),this.touchObbyHazards(),this.touchSummit();const e=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint);e&&this.py<e.y-6.5&&this.respawnObby("Fell! Back to checkpoint")}touchObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){if(Math.hypot(this.px-t.x,this.pz-t.z)>2.3||Math.abs(this.py-t.y)>1.6||t.level<=this.obbyCheckpoint&&t.lit)continue;this.obbyCheckpoint=Math.max(this.obbyCheckpoint,t.level),this.obbyBest=Math.max(this.obbyBest,t.level),t.lit=!0;const n=t.mesh.material;n instanceof Bn&&(n.color.setHex(6942894),n.emissive.setHex(6942894)),this.hud.toast(`Checkpoint: Level ${t.level}!`),te.checkpoint(),t.level>1&&this.awardObbyLevel(t.level-1),this.save()}}awardObbyLevel(t){if(this.obbyRewarded.has(t))return;this.obbyRewarded.add(t);const e=t===1?18:t===2?28:t===3?40:t===4?55:t===5?80:t===6?92:t===7?108:t===8?124:t===9?142:170;this.cash+=e,this.spawnFloater(`+$${e}`,this.px,this.py+4.2,this.pz,"#ffe066"),this.hud.toast(`Level ${t} clear! +$${e}`),this.burstCelebrate(this.px,this.py+2.2,this.pz)}touchObbyHazards(){if(!(!this.parkour||this.hazardCool>0)){for(const t of this.parkour.hazards)if(!this.grounded&&this.obbyHazardHit(t)){this.respawnObby("Zapped! Back to checkpoint"),te.zap();return}}}obbyHazardHit(t){switch(t.kind){case"lava":case"laser":return Math.abs(this.px-t.x)>t.w/2+.22||Math.abs(this.pz-t.z)>t.d/2+.22?!1:this.py<=t.y+1.15;case"spinner":{const e=t.mesh.rotation.y,n=this.px-t.x,s=this.pz-t.z,r=n*Math.cos(e)+s*Math.sin(e),a=-n*Math.sin(e)+s*Math.cos(e);return Math.abs(r)>3.3||Math.abs(a)>.36?!1:this.py<=t.y+.62}default:{const e=t.kind;throw new Error(`Unhandled obby hazard ${e}`)}}}tryBouncePad(){if(!(!this.parkour||!this.onObby)){for(const t of this.parkour.bounces)if(!(Math.hypot(this.px-t.x,this.pz-t.z)>t.radius)&&!(Math.abs(this.py-t.y)>.45)){this.vy=t.power,this.kx=t.pushX,this.kz=t.pushZ,this.grounded=!1,this.coyote=0,this.bounceAir=.95,this.jumpsLeft=1,te.bounce(),this.spawnAirRing();return}}}touchSummit(){if(!this.parkour)return;const t=this.parkour.summit;if(Math.hypot(this.px-t.x,this.pz-t.z)>3.6||Math.abs(this.py-t.y)>1.4)return;this.awardObbyLevel(gn),this.obbyBest=Math.max(this.obbyBest,gn),this.obbyCleared||(this.obbyCleared=!0,this.obbyCheckpoint=1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()),this.summitCool<=0&&(this.summitCool=18,this.cash+=20,this.launchFireworks(8),this.burstCelebrate(this.px,this.py+2.4,this.pz),this.hud.toast("Summit clear! Next run starts at Level 1"),te.goal(),this.save());const e=this.parkour.backPad;Math.hypot(this.px-e.x,this.pz-e.z)<1.8&&this.leaveObby()}respawnObby(t){if(!this.parkour)return;const e=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint)??this.parkour.checkpoints[0];this.px=e.x,this.pz=e.z,this.py=e.y+.08,this.vy=0,this.kx=0,this.kz=0,this.grounded=!0,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.hazardCool=.7,this.cameraReady=!1,this.hud.toast(t)}resetObbyRun(){this.obbyCheckpoint=1,this.obbyCleared=!1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()}dimObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){t.lit=!1;const e=t.mesh.material;e instanceof Bn&&(e.color.setHex(4244735),e.emissive.setHex(4244735))}}lightObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){if(t.level>this.obbyCheckpoint)continue;t.lit=!0;const e=t.mesh.material;e instanceof Bn&&(e.color.setHex(6942894),e.emissive.setHex(6942894))}}resolveWalls(){for(const e of this.solids){if(e.walkable&&this.py>=e.top-.2||this.py>e.top-.05||this.py+6.5<e.bottom)continue;const n=Yi.clamp(this.px,e.minX,e.maxX),s=Yi.clamp(this.pz,e.minZ,e.maxZ),r=this.px-n,a=this.pz-s,o=Math.hypot(r,a);if(!(o>=1.08))if(o<1e-4){const c=Math.abs(this.px-e.minX),l=Math.abs(e.maxX-this.px),h=Math.abs(this.pz-e.minZ),d=Math.abs(e.maxZ-this.pz),u=Math.min(c,l,h,d);u===c?this.px=e.minX-1.08:u===l?this.px=e.maxX+1.08:u===h?this.pz=e.minZ-1.08:this.pz=e.maxZ+1.08}else{const c=(1.08-o)/o;this.px+=r*c,this.pz+=a*c}}}updateCamera(t){var c,l,h,d;const e=((c=this.riding)==null?void 0:c.ride)==="pirate"||((l=this.riding)==null?void 0:l.ride)==="swinger"?26:((h=this.riding)==null?void 0:h.ride)==="flume"?24:((d=this.riding)==null?void 0:d.ride)==="bumpers"?14:this.riding?20:18,n=this.riding?Math.min(this.camPitch,.32):this.camPitch,s=this.insideHq(),r=s?10.4:e+1.6,a=s?7.2:(this.riding?5.6:9.4)+n*6,o=new P(this.px+Math.sin(this.camYaw)*r,this.py+a,this.pz+Math.cos(this.camYaw)*r);this.cameraReady?this.camera.position.lerp(o,1-Math.pow(this.riding?1e-5:.001,t)):(this.camera.position.copy(o),this.cameraReady=!0),this.camera.lookAt(this.px,this.py+(this.riding?3.5:4.5),this.pz),this.skyRig.position.copy(this.camera.position)}updateTycoon(t){const e=[],n=this.owned.has("hqroof")?1.15:1;if(this.owned.has("dropper1")&&e.push({x:Gt.dropper1.x+1.8,z:Gt.dropper1.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?3:2)*n))}),this.owned.has("dropper2")&&e.push({x:Gt.dropper2.x+1.8,z:Gt.dropper2.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?5:3)*n))}),this.dropClock-=t,e.length&&this.dropClock<=0){const s=e[Math.floor(Math.random()*e.length)];this.spawnDrop(s.x,s.z,s.value),this.dropClock=this.owned.has("dropper2")?.95:1.15}for(const s of this.drops)s.onBelt?(s.x+=7.4*t,s.z+=(Gt.beltZ-s.z)*Math.min(1,t*4),s.x>=Gt.collectorX-1.2&&(this.bank+=s.value,this.spawnFloater(`+$${s.value}`,s.x,3.4,s.z,"#ffe066"),te.drop(),this.scene.remove(s.mesh),s.value=0)):(s.vy-=40*t,s.y+=s.vy*t,s.y<=1.55&&(s.y=1.55,s.onBelt=!0,s.vy=0)),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y+=t*2;if(this.drops.splice(0,this.drops.length,...this.drops.filter(s=>s.value>0)),this.incomeClock-=t,this.incomeClock<=0){const s=this.visitorRate();if(s>0){const r=Math.max(1,Math.round(s));this.bank+=r,this.spawnFloater(`+$${r}`,ia.x,4,ia.z,"#b9f6ca")}this.incomeClock=1}}visitorRate(){const t=this.happyCount();if(t<=0)return 0;let e=.32;for(const n of this.owned){const s=Xe(n).kind;switch(s){case"ride":e+=.035;break;case"food":e+=.045;break;case"income":case"park":e+=.008;break;default:{const r=s;throw new Error(`Unhandled unlock kind ${r}`)}}}return this.owned.has("hqroof")&&(e*=1.15),e*=.92+this.stars*.05,t*e}spawnDrop(t,e,n){if(this.drops.length>18)return;const s=this.owned.has("upgrader")?16766282:6732650,r=this.box(.9,.45,.7,s,t,3.3,e,!1);this.scene.add(r),this.drops.push({mesh:r,value:n,x:t,y:3.3,z:e,vy:1,onBelt:!1})}updatePads(t){for(const n of this.pads){if(n.cooldown=Math.max(0,n.cooldown-t),!n.mesh.visible||n.cooldown>0||!this.grounded||this.riding)continue;const s=this.px-n.x,r=this.pz-n.z;s*s+r*r>2.3*2.3||(n.cooldown=.8,n.kind==="collect"?this.collectBank():n.kind==="buy"&&n.unlock?this.tryBuy(n.unlock):n.kind==="sword"&&n.sword&&this.trySword(n.sword))}const e=this.pads.find(n=>n.kind==="collect");if(e){const n=ta(e.mesh.material);n&&(n.emissiveIntensity=.45+Math.sin(performance.now()/220)*.28)}}spawnDust(){const t=new Z(new bs(.35,1.05,18),new Te({color:15259568,transparent:!0,opacity:.72,side:Ke,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(this.px,this.py+.06,this.pz),this.scene.add(t),this.airRings.push({mesh:t,life:.48})}spawnAirRing(){const t=new Z(new ue(1.05,.12,10,32),new Te({color:14155775,transparent:!0,opacity:.98}));t.rotation.x=Math.PI/2,t.position.set(this.px,this.py+.15,this.pz),this.scene.add(t),this.airRings.push({mesh:t,life:.62})}updateAirRings(t){for(const e of this.airRings){e.life-=t;const n=1-Math.max(0,e.life)/.62;e.mesh.scale.setScalar(1+n*3.4);const s=e.mesh.material;s instanceof Te&&(s.opacity=Math.max(0,.95*(1-n)))}for(let e=this.airRings.length-1;e>=0;e--)this.airRings[e].life>0||(this.scene.remove(this.airRings[e].mesh),this.airRings.splice(e,1))}collectBank(){if(this.bank<=0){this.hud.toast("Collector is empty");return}const t=this.bank;this.cash+=t,this.bank=0,this.collectedCash=!0,this.spawnFloater(`+$${t}`,this.px,this.py+5,this.pz,"#ffe066"),this.hud.toast(`Collected $${t}`),te.cash(),this.save()}tryBuy(t){if(this.owned.has(t)||!this.unlocked(t))return;const e=Xe(t);if(this.cash<e.price){this.hud.toast(`Need $${e.price} for ${e.label.replace("Buy ","")}`),te.deny();return}this.cash-=e.price,this.owned.add(t),this.ensureStructure(t,!0),this.guidedUnlock===t&&(this.guidedUnlock=null),this.hud.toast(`${e.shortName} built!`),this.spawnFloater(`Built ${e.shortName}`,e.x,5.4,e.z,"#fff4b0"),this.burstCelebrate(e.x,2.2,e.z),te.build(),this.collectNightLights(),t==="obby"&&this.ensureCoins(),this.refreshStars(!0),this.checkGoals(!0),this.save()}trySword(t){const e=Xn(t);if(this.swords.has(t)){this.equipSword(t);return}if(this.cash<e.price){this.hud.toast(`Need $${e.price} for ${e.name}`),te.deny();return}this.cash-=e.price,this.swords.add(t),this.equipped=t,Ks(this.player,e),this.hud.toast(`${e.name} equipped`),te.build(),this.checkGoals(!0),this.save()}updateRides(t){var e;if(this.rig){if(this.rig.nightBoost=this.nightAmount(),((e=this.riding)==null?void 0:e.ride)==="bumpers"&&this.rig.bumpers[0]){const n=this.rig.bumpers[0],s=this.moveAxis();n.vx+=s.x*26*t,n.vz+=s.z*26*t,n.vx*=Math.max(0,1-t*1.8),n.vz*=Math.max(0,1-t*1.8);const r=Math.hypot(n.vx,n.vz);r>11&&(n.vx=n.vx/r*11,n.vz=n.vz/r*11)}q_(this.rig,t,performance.now()/1e3,this.coasterT,this.dropMotion)}}attachAvatar(t,e){const n=i_(e.pose);e.mount.add(t.root),t.root.position.set(0,n.y,n.z),t.root.rotation.set(0,0,0),t.root.traverse(s=>{s instanceof Z&&(s.castShadow=!1)})}ensureBoardPad(t){if(this.boardPads.some(r=>r.ride===t))return;const e=Xe(t),n=new Z(new Pt(1.85,1.85,.26,22),this.glow(4244735,.75));n.position.set(e.x,.16,e.z);const s=xn(`BOARD: ${ka[t].toUpperCase()}`,"#e1f5fe","rgba(8, 40, 70, 0.8)");s.position.set(e.x,4.8,e.z),s.scale.set(6.6,1.5,1),this.scene.add(n,s),this.boardPads.push({ride:t,x:e.x,z:e.z,exitX:e.x,exitZ:e.z+4.2,mesh:n,label:s})}spawnBenchGuests(){if(this.rig)for(let t=0;t<this.rig.benchSeats.length;t++){if(t%2===1)continue;const e=this.rig.benchSeats[t],n=Ti({...bo(t),backpack:!1});this.attachAvatar(n,e),Wi(n,e.pose,t),this.benchGuests.push({avatar:n,seat:t})}}spawnRideGuests(t){if(!this.rig)return;const e=this.rig.seats[t];for(let n=1;n<e.length;n++){if(t==="ferris"&&n%2===0||t==="pirate"&&n>6||t==="droptower"&&n>5)continue;const s=Ti(bo(n));this.attachAvatar(s,e[n]),Wi(s,e[n].pose,n),this.rideGuests.push({ride:t,seat:n,avatar:s})}}boardRide(t){if(!this.rig||this.riding)return;const n=this.rig.seats[t][0];if(!n)return;const s=this.rideGuests.find(r=>r.ride===t&&r.seat===0);s&&(s.avatar.root.visible=!1),this.attachAvatar(this.player,n),Wi(this.player,n.pose,performance.now()/1e3),this.riding={ride:t,seat:0,pose:n.pose},this.nearbyRide=null,this.grounded=!1,this.camPitch=t==="carousel"||t==="teacups"?.16:t==="swinger"?.2:.24,t==="pirate"&&(this.camYaw=Math.PI),t==="ferris"&&(this.camYaw=.9),t==="droptower"&&(this.camYaw=.7),t==="bumpers"&&(this.camYaw=.55),t==="teacups"&&(this.camYaw=.4),t==="flume"&&(this.camYaw=1.1),t==="swinger"&&(this.camYaw=.85),this.rodeAttraction=!0,this.hud.toast(`Riding ${ka[t]}`),te.ride(),this.save()}exitRide(){if(!this.riding)return;const t=this.boardPads.find(e=>{var n;return e.ride===((n=this.riding)==null?void 0:n.ride)});this.scene.add(this.player.root),this.player.root.traverse(e=>{e instanceof Z&&(e.castShadow=!0)}),this.px=(t==null?void 0:t.exitX)??this.px,this.pz=(t==null?void 0:t.exitZ)??this.pz,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.riding=null,this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.set(0,this.facing,0),this.hud.toast("Back on the midway"),te.land()}updateRiding(t){this.vy=0,this.grounded=!1}syncPlayerWorld(){this.riding&&(this.player.root.getWorldPosition(this.worldPos),this.px=this.worldPos.x,this.py=this.worldPos.y,this.pz=this.worldPos.z)}updateBoardPads(){if(this.nearbyRide=null,this.riding)return;let t=3.4;for(const e of this.boardPads){const n=ta(e.mesh.material);n&&(n.emissiveIntensity=.5+Math.sin(performance.now()/220)*.28);const s=Math.hypot(this.px-e.x,this.pz-e.z);s<t&&(t=s,this.nearbyRide=e.ride)}}updateRideGuests(){var e,n;const t=performance.now()/1e3;for(const s of this.rideGuests){if(!s.avatar.root.visible)continue;const r=(e=this.rig)==null?void 0:e.seats[s.ride][s.seat];r&&Wi(s.avatar,r.pose,t+s.seat)}for(const s of this.benchGuests){const r=(n=this.rig)==null?void 0:n.benchSeats[s.seat];r&&Wi(s.avatar,r.pose,t+s.seat)}}nextGoal(){if(this.guidedUnlock&&!this.owned.has(this.guidedUnlock)&&this.unlocked(this.guidedUnlock))return Xe(this.guidedUnlock);const t=bi.filter(n=>!this.owned.has(n.id)&&this.unlocked(n.id));if(!t.length)return null;const e=t.filter(n=>this.cash>=n.price).sort((n,s)=>n.price-s.price);return e.length?e.find(s=>s.kind==="ride")??e[0]:[...t].sort((n,s)=>n.price-s.price)[0]}buildItems(){return bi.map(t=>{if(this.owned.has(t.id))return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:"built",affordable:!1};if(!this.unlocked(t.id))return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:"locked",affordable:!1};const e=this.cash>=t.price;return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:e?"buy":"need",affordable:e}})}updateGuide(t){const e=this.nextGoal(),n=!!e&&!this.riding;if(this.beacon&&(this.beacon.visible=n,e)){this.beacon.position.set(e.x,0,e.z),this.beacon.rotation.y+=t*.8;const s=this.beacon.children[0];s instanceof Z&&s.material instanceof Te&&(s.material.opacity=.28+Math.sin(performance.now()/240)*.12)}if(this.guideArrow){const s=e?Math.hypot(e.x-this.px,e.z-this.pz):0;if(this.guideArrow.visible=n&&s>5,e&&s>5){const r=(e.x-this.px)/s,a=(e.z-this.pz)/s;this.guideArrow.position.set(this.px+r*3.4,this.py+4.6,this.pz+a*3.4),this.guideArrow.lookAt(e.x,this.py+4.6,e.z)}}}happyTarget(){let t=4;for(const e of this.owned){const n=Xe(e).kind;switch(n){case"ride":t+=2;break;case"food":t+=2;break;case"income":case"park":t+=1;break;default:{const s=n;throw new Error(`Unhandled unlock kind ${s}`)}}}return Math.min(28,t)}happyCount(){return this.guests.length}peacefulPark(){return this.stars>=4&&this.happyCount()>=20}fillHappyGuests(){const t=this.happyTarget();for(;this.guests.length<t;)this.spawnGuest(!0)}updateGuests(t){const e=this.happyTarget();this.guestClock-=t,this.guests.length<e&&this.guestClock<=0&&(this.spawnGuest(),this.guestClock=this.guests.length<20?.55:.9),this.refreshStars(!0);for(const n of this.guests){const s=n.tx-n.x,r=n.tz-n.z,a=Math.hypot(s,r);if(a<.5){const o=n.path.shift();o?(n.tx=o.x,n.tz=o.z):(n.wait-=t,n.wait<=0&&this.retargetGuest(n))}else n.x+=s/a*5.1*t,n.z+=r/a*5.1*t,n.step+=t*9,n.avatar.root.rotation.y=Math.atan2(s,r);n.cheer=Math.max(0,n.cheer-t),n.hop=Math.max(0,n.hop-t*2.4),n.wait>0&&n.cheer<=0&&Math.random()<t*.35&&(n.cheer=.7,n.hop=1),n.avatar.root.position.set(n.x,n.hop*.55,n.z),gl(n.avatar,n.step,a>=.4,n.hop>.15,0),n.cheer>0&&(n.avatar.leftArm.rotation.x=-2.2,n.avatar.rightArm.rotation.x=-2.2)}}spawnGuest(t=!1){const e=bo(Math.floor(Math.random()*24)),n=Ti(e),s={avatar:n,x:t?(Math.random()-.5)*36:(Math.random()-.5)*6,z:t?4+Math.random()*40:Y_-2,tx:0,tz:60,step:0,wait:0,shirt:e.shirt,path:[],cheer:0,hop:0};this.retargetGuest(s),this.scene.add(n.root),this.guests.push(s),t||(this.bank+=1,this.spawnFloater("+$1 ticket",s.x,3.4,s.z,"#b9f6ca"))}retargetGuest(t){const e=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-18,z:8},{x:18,z:8}];this.owned.has("burger")&&e.push({x:18,z:16}),this.owned.has("icecream")&&e.push({x:32,z:16}),this.owned.has("carousel")&&e.push({x:20,z:2}),this.owned.has("bumpers")&&e.push({x:-22,z:32}),this.owned.has("ferris")&&e.push({x:46,z:-24}),this.owned.has("pirate")&&e.push({x:48,z:16}),this.owned.has("coaster")&&e.push({x:-28,z:-28}),this.owned.has("droptower")&&e.push({x:8,z:-40}),this.owned.has("teacups")&&e.push({x:-28,z:-4}),this.owned.has("flume")&&e.push({x:-54,z:2}),this.owned.has("swinger")&&e.push({x:32,z:-50}),this.owned.has("obby")&&e.push({x:62,z:24});const n=e[Math.floor(Math.random()*e.length)],s={x:n.x+(Math.random()-.5)*2.4,z:n.z+(Math.random()-.5)*2.4},r=Math.abs(n.x)>16||n.z<0,a=this.owned.has("burger")&&n.x===18&&n.z===16||this.owned.has("icecream")&&n.x===32&&n.z===16;if((r||a)&&Math.random()<.4){const c=a?2:1;this.bank+=c,this.spawnFloater(a?`+$${c} snack`:`+$${c} ride`,s.x,3.6,s.z,"#b9f6ca")}t.path=[{x:0,z:t.z>20?36:8},{x:s.x>8?12:s.x<-8?-12:0,z:s.z>20?20:s.z<-8?-8:8},s];const o=t.path.shift();t.tx=(o==null?void 0:o.x)??s.x,t.tz=(o==null?void 0:o.z)??s.z,t.wait=.8+Math.random()*1.6}updateEnemies(t){if(this.targetClock-=t,this.peacefulPark()){this.peaceAnnounced||(this.peaceAnnounced=!0,this.hud.toast("4★ Peaceful Park! Angry customers stopped coming!"),this.checkGoals(!0));for(const r of this.enemies)r.leaving||(r.leaving=!0,r.aggro=!1,r.phase="leave",this.clearEnemyAttack(r),this.spawnFloater("OK FINE",r.x,6.4,r.z,"#ffe082"))}else{this.peaceAnnounced=!1;const r=this.owned.has("gate")?5:3,a=this.enemies.some(o=>o.kind==="boss");if(this.enemies.length<r&&this.targetClock<=0){const o=Math.random(),c=!a&&this.owned.size>=3&&o>.86?"boss":o>.62?"heavy":"scout";this.spawnEnemy(c),this.targetClock=3.2+Math.random()*2.4}}const n=performance.now()/1e3,s=this.playerSafe();for(const r of this.enemies){const a=Eo(r.kind);r.attackCool=Math.max(0,r.attackCool-t),r.complain=Math.max(0,r.complain-t);const o=this.px-r.x,c=this.pz-r.z,l=Math.hypot(o,c),h=r.kind==="boss"?22:r.kind==="heavy"?16:18;!r.leaving&&!s&&this.koTimer<=0&&(r.aggro||l<h)&&this.pz<56&&(r.aggro=!0),!r.leaving&&(s||this.pz>=56||l>h+10)&&(r.aggro=!1,(r.phase==="chase"||r.phase==="windup")&&this.clearEnemyAttack(r),r.phase!=="recover"&&(r.phase="wander"));let d=!1;if(r.leaving){r.phase="leave";const u=0-r.x,f=74-r.z,g=Math.hypot(u,f);g>.8&&(r.x+=u/g*a.speed*t,r.z+=f/g*a.speed*t,r.step+=t*9,r.root.rotation.y=Math.atan2(u,f),d=!0)}else if(r.phase==="windup"||r.phase==="strike"||r.phase==="recover"){if(r.phaseTime-=t,r.root.rotation.y=Math.atan2(o,c),r.ring){r.ring.position.set(r.x,.08,r.z);const u=.55+Math.sin(performance.now()/90)*.25,f=r.ring.material;f instanceof Te&&(f.opacity=u)}if(r.phase==="windup"&&r.phaseTime<=0)this.beginEnemyStrike(r);else if(r.phase==="strike"){if(r.attackKind==="swipe"){const u=Math.min(1,t*14);r.x+=o*u,r.z+=c*u,d=!0}r.phaseTime<=0&&(this.resolveEnemyStrike(r),r.phase="recover",r.phaseTime=r.kind==="boss"?1.05:r.kind==="heavy"?.85:.42,this.clearEnemyRing(r))}else r.phase==="recover"&&r.phaseTime<=0&&(r.phase=r.aggro?"chase":"wander",r.attackCool=r.kind==="scout"?.7:r.kind==="heavy"?1.15:1.35)}else if(r.aggro){r.phase="chase",r.root.rotation.y=Math.atan2(o,c);const u=this.attackReach(r);if(l>u*.72){const f=a.speed*(r.kind==="scout"?1.28:1.12);r.x+=o/Math.max(l,.001)*f*t,r.z+=c/Math.max(l,.001)*f*t,r.step+=t*10,d=!0}l<=u&&r.attackCool<=0&&this.beginEnemyWindup(r)}else{r.phase="wander";const u=r.tx-r.x,f=r.tz-r.z,g=Math.hypot(u,f);g<.6?this.retargetEnemy(r):(r.x+=u/g*a.speed*t,r.z+=f/g*a.speed*t,r.step+=t*9,r.root.rotation.y=Math.atan2(u,f),d=!0)}if(this.clampCustomer(r),r.hopVy-=38*t,r.hop+=r.hopVy*t,r.hop<=0&&(r.hop=0,r.hopVy=0),r.flash=Math.max(0,r.flash-t*3.2),y_(r.customer,r.flash),r.flash<=.05&&this.boostCustomerNight(r.customer),r.root.position.set(r.x,0,r.z),v_(r.customer,r.step,d,r.hop,n),r.phase==="windup"||r.phase==="strike"){const u=r.phase==="strike"?1:1-Math.max(0,r.phaseTime)/this.windupTime(r);M_(r.customer,u),S_(r.customer,.45+u*.8)}if(!r.leaving&&r.complain<=0&&(r.aggro||Math.random()<t*.18)){const u=na[Math.floor(Math.random()*na.length)];this.spawnFloater(u,r.x,a.plateY-.4,r.z,"#ff8a80"),r.aggro&&te.grumble(),r.complain=2.4+Math.random()*1.8}r.plate.position.set(r.x,a.plateY+r.hop,r.z)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(r=>!r.leaving||r.z<70?!0:(this.clearEnemyAttack(r),this.scene.remove(r.root,r.plate),!1)))}spawnEnemy(t){const e=Eo(t),n=__(t),s=V1(e.name,e.hp,e.hp,t==="boss"),r={kind:t,customer:n,root:n.root,plate:s,x:(Math.random()-.5)*8,y:0,z:18+Math.random()*20,tx:0,tz:8,hp:e.hp,maxHp:e.hp,step:0,hop:0,hopVy:0,flash:0,name:e.name,aggro:!1,phase:"wander",phaseTime:0,attackCool:.8+Math.random()*.6,attackKind:t==="boss"?"slam":t==="heavy"?"smash":"swipe",ring:null,complain:.6+Math.random(),leaving:!1};this.retargetEnemy(r),this.scene.add(n.root,s),this.enemies.push(r),this.spawnFloater(na[Math.floor(Math.random()*na.length)],r.x,e.plateY-.2,r.z,"#ff8a80")}retargetEnemy(t){const e=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-16,z:8},{x:16,z:8},{x:0,z:-8},{x:18,z:28},{x:-18,z:28}],n=e[Math.floor(Math.random()*e.length)];t.tx=n.x+(Math.random()-.5)*3,t.tz=n.z+(Math.random()-.5)*3}resolveSlash(){const t=this.equipped?Xn(this.equipped):null;if(!t)return;const e=t.reach+(this.grounded?0:1.2),n=Math.sin(this.facing),s=Math.cos(this.facing);let r=!1;for(const a of this.enemies){const o=a.x-this.px,c=a.z-this.pz,l=Math.hypot(o,c);if(l>e||(l<.001?1:(o*n+c*s)/l)<.15)continue;a.hp-=t.damage,a.flash=1,a.aggro=!0,a.hopVy=9.5,this.outOfCombat=0;const d=(l<.001,1);a.x+=o/Math.max(l,.001)*1.6*d,a.z+=c/Math.max(l,.001)*1.6*d,this.spawnFloater(`-${t.damage}`,a.x,6.2,a.z,"#ff8a80"),gd(a.plate,a.name,a.hp,a.maxHp,a.kind==="boss"),r=!0,a.hp<=0&&this.defeatEnemy(a,t.damage)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(a=>a.hp>0)),r&&(te.bonk(),te.grumble())}defeatEnemy(t,e){const n=Eo(t.kind),s=n.bounty+e*3;this.cash+=s,this.spawnFloater(`+$${s}`,t.x,6.6,t.z,"#ffe066"),this.burstSparks(t.x,2.4,t.z,t.kind==="boss"?18:10),this.burstCelebrate(t.x,2.6,t.z,!1);for(let r=0;r<n.coins;r++)this.spawnLootCoin(t.x+(Math.random()-.5)*3.2,t.z+(Math.random()-.5)*3.2,4+e);this.clearEnemyAttack(t),this.scene.remove(t.root,t.plate),t.hp=0,this.robotsDefeated+=1,t.kind==="boss"&&(this.bossDefeated=!0),te.burst(),this.checkGoals(!0),this.save()}spawnLootCoin(t,e,n){const s=new Z(new Pt(.45,.45,.12,16),this.glow(16769126,.7));s.rotation.x=Math.PI/2,s.position.set(t,1.1,e),s.castShadow=!0,this.scene.add(s),this.coins.push({mesh:s,x:t,y:1.1,z:e,taken:!1,value:n})}burstCelebrate(t,e,n,s=!0){const r=[16773494,16747136,8444159,6942894,16766282,15368444],a=s?22:8;for(let o=0;o<a;o++){const c=new Z(s?new tt(.16,.06,.22):new Wt(.1,6,5),new Te({color:r[o%r.length]}));c.position.set(t,e,n),this.scene.add(c),this.sparks.push({mesh:c,vx:(Math.random()-.5)*9,vy:5+Math.random()*6,vz:(Math.random()-.5)*9,life:.7+Math.random()*.35,spin:(Math.random()-.5)*10})}}burstSparks(t,e,n,s){for(let r=0;r<s;r++){const a=new Z(new Wt(.12,6,5),new Te({color:r%3===0?16773494:r%3===1?8444159:16769154}));a.position.set(t,e,n),this.scene.add(a),this.sparks.push({mesh:a,vx:(Math.random()-.5)*10,vy:4+Math.random()*6,vz:(Math.random()-.5)*10,life:.55+Math.random()*.25,spin:(Math.random()-.5)*8})}}updateSparks(t){for(const e of this.sparks)e.life-=t,e.vy-=18*t,e.mesh.position.x+=e.vx*t,e.mesh.position.y+=e.vy*t,e.mesh.position.z+=e.vz*t,e.mesh.rotation.z+=e.spin*t;for(let e=this.sparks.length-1;e>=0;e--)this.sparks[e].life>0||(this.scene.remove(this.sparks[e].mesh),this.sparks.splice(e,1))}updateCoins(t){for(const e of this.coins){if(e.taken)continue;e.mesh.rotation.z+=t*3,e.mesh.position.y=e.y+Math.sin(performance.now()/240+e.x)*.15;const n=this.px-e.x,s=this.py+2.4-e.mesh.position.y,r=this.pz-e.z;if(n*n+s*s+r*r<2.2*2.2){e.taken=!0,e.mesh.visible=!1;const a=e.value+(this.equipped?Xn(this.equipped).damage*4:0);this.cash+=a,this.spawnFloater(`+$${a}`,e.x,e.y+1,e.z,"#ffe066"),te.coin()}}}spawnFloater(t,e,n,s,r){const a=H1(t,r);a.position.set(e,n,s),a.scale.set(2.4,.75,1),this.scene.add(a),this.floaters.push({sprite:a,life:1.05,maxLife:1.05,vy:2.1})}updateFloaters(t){for(const e of this.floaters){e.life-=t,e.sprite.position.y+=e.vy*t;const n=1-Math.max(0,e.life)/e.maxLife,s=n<.18?.7+n*2.4:1.12-(n-.18)*.12;e.sprite.scale.set(4.2*s,1.3*s,1);const r=e.sprite.material;r instanceof pr&&(r.opacity=Math.max(0,e.life/e.maxLife))}for(let e=this.floaters.length-1;e>=0;e--)this.floaters[e].life>0||(this.scene.remove(this.floaters[e].sprite),this.floaters.splice(e,1))}updatePopIns(t){for(const e of this.popIns){e.t=Math.min(1,e.t+t*2.4);const n=e.t,s=1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2);e.object.scale.setScalar(Math.max(.05,s))}this.popIns.splice(0,this.popIns.length,...this.popIns.filter(e=>e.t<1))}refreshHud(){this.hud.setCash(this.cash),this.hud.setBank(this.bank),this.hud.setProgress(this.owned.size,bi.length),this.hud.setSword(this.equipped?Xn(this.equipped).name:"No sword"),this.hud.renderShop([...this.swords],this.equipped,this.cash);const t=this.buildItems(),e=t.map(s=>`${s.id}:${s.status}:${s.price}`).join("|");e!==this.buildSignature&&(this.buildSignature=e,this.hud.renderBuildMenu(t)),this.hud.setBuildBadge(t.filter(s=>s.status==="buy").length),this.hud.setStars(this.stars),this.hud.setHappy(this.happyCount(),20,this.visitorRate()),this.hud.setStarHint(this.happyCount()<20),this.hud.setPeaceful(this.peacefulPark()),this.hud.setDayNight(this.nightAmount()>.45),this.hud.setHp(this.hp,this.maxHp),this.hud.setHitFlash(this.hitFlash),this.hud.setKo(this.koTimer>0);const n=this.currentGoal();n?this.hud.setNextGoal(`Goal: ${n.label}`,!1,!this.riding):this.hud.setNextGoal("Park goals complete!",!0,!this.riding),this.riding?this.hud.setRidePrompt("Exit Ride"):this.nearbyRide?this.hud.setRidePrompt(`Ride ${ka[this.nearbyRide]}`):this.hud.setRidePrompt(null),this.hud.setObbyHud(this.onObby,this.obbyCheckpoint)}playerSafe(){return!!this.riding||this.menusOpen||this.koTimer>0||this.pz>=56||this.onObby}windupTime(t){return t.kind==="boss"?1.2:t.kind==="heavy"?.88:t.attackKind==="zap"?.34:.26}attackReach(t){return t.kind==="boss"?8.6:t.kind==="heavy"?5.4:3.8}beginEnemyWindup(t){if(t.kind==="scout"?t.attackKind="swipe":t.kind==="heavy"?t.attackKind="smash":t.attackKind="slam",t.phase="windup",t.phaseTime=this.windupTime(t),t.attackKind==="smash"||t.attackKind==="slam"){this.clearEnemyRing(t);const e=t.attackKind==="slam"?7.2:4.6,n=new Z(new bs(e*.72,e,28),new Te({color:16717636,transparent:!0,opacity:.72,side:Ke,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(t.x,.08,t.z),this.scene.add(n),t.ring=n}}beginEnemyStrike(t){t.phase="strike",t.phaseTime=t.attackKind==="swipe"?.16:t.attackKind==="zap"?.12:.18,t.attackKind==="slam"&&this.spawnAttackBeam(t),t.attackKind==="swipe"&&te.shove(),t.attackKind==="smash"&&te.stomp(),t.attackKind==="slam"&&te.tantrum()}resolveEnemyStrike(t){if(this.playerSafe()||this.iFrames>0)return;const e=Math.hypot(this.px-t.x,this.pz-t.z);if(t.attackKind==="swipe"){e<=3.6&&this.py<1.7&&this.hurtPlayer(12,t,11,7.2);return}if(t.attackKind==="zap"){e<=10.5&&this.py<2.1&&this.hurtPlayer(9,t,8,5.4);return}if(t.attackKind==="smash"){e<=4.6&&this.py<1.55&&this.hurtPlayer(22,t,18,10.5);return}e<=7.2&&this.py<2.45&&this.hurtPlayer(30,t,16,11.5)}hurtPlayer(t,e,n,s){if(this.playerSafe()||this.iFrames>0||this.koTimer>0)return;this.hp=Math.max(0,this.hp-t),this.iFrames=.95,this.hitFlash=.38,this.outOfCombat=0;const r=this.px-e.x,a=this.pz-e.z,o=Math.max(.001,Math.hypot(r,a));this.kx=r/o*n,this.kz=a/o*n,this.vy=Math.max(this.vy,s),this.grounded=!1,this.spawnFloater(`-${t}`,this.px,this.py+5.2,this.pz,"#ff8a80"),te.hurt(),this.hp<=0&&this.beginKo()}beginKo(){this.koTimer=1.5,this.hp=0,this.kx=0,this.kz=0,this.hud.toast("KO! Respawning..."),te.ko();for(const t of this.enemies)t.aggro=!1,this.clearEnemyAttack(t),t.phase="wander"}updateCombat(t){if(this.iFrames=Math.max(0,this.iFrames-t),this.hitFlash=Math.max(0,this.hitFlash-t),this.outOfCombat+=t,this.koTimer>0){this.koTimer-=t,this.koTimer<=0&&(this.koTimer=0,this.hp=this.maxHp,this.px=To.x,this.pz=To.z,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.iFrames=1.4,this.hud.toast("Back at the park entrance!"));return}this.outOfCombat>4&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+9*t))}spawnAttackBeam(t){const e=t.kind==="boss"?16717636:4244735,n=new Z(new Pt(t.kind==="boss"?.16:.08,t.kind==="boss"?.22:.1,1,8),new Te({color:e,transparent:!0,opacity:.9})),s=this.px-t.x,r=this.pz-t.z,a=Math.max(.4,Math.hypot(s,r));if(n.scale.y=a,n.position.set(t.x+s*.5,t.kind==="boss"?3.4:3.1,t.z+r*.5),n.quaternion.setFromUnitVectors(new P(0,1,0),new P(s/a,0,r/a)),this.scene.add(n),this.attackFx.push({mesh:n,life:.16}),t.kind==="boss"){const o=new Z(new bs(1.2,2.1,28),new Te({color:16747136,transparent:!0,opacity:.8,side:Ke,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(t.x,.1,t.z),this.scene.add(o),this.attackFx.push({mesh:o,life:.34})}}updateAttackFx(t){for(const e of this.attackFx){e.life-=t,e.mesh instanceof Z&&e.mesh.geometry instanceof bs&&e.mesh.scale.addScalar(t*10);const n=e.mesh instanceof Z?e.mesh.material:null;n instanceof Te&&(n.opacity=Math.max(0,e.life*4))}for(let e=this.attackFx.length-1;e>=0;e--){if(this.attackFx[e].life>0)continue;const n=this.attackFx[e];if(this.scene.remove(n.mesh),n.mesh instanceof Z){n.mesh.geometry.dispose();const s=n.mesh.material;s instanceof Hn&&s.dispose()}this.attackFx.splice(e,1)}}clampCustomer(t){if(t.leaving){t.z=Math.min(t.z,78);return}t.z=Math.min(t.z,52),t.x>64&&t.z>-34&&t.z<42&&(t.x=62);const e=[{x:20,z:4,r:10.5},{x:46,z:-24,r:16},{x:52,z:16,r:12},{x:-28,z:-36,r:15},{x:8,z:-40,r:10},{x:-22,z:32,r:12},{x:-28,z:-16,r:10},{x:-70,z:-8,r:14},{x:32,z:-62,r:11}];(this.owned.has("hqarch")||this.owned.has("hqwalls"))&&t.x>ht.minX&&t.x<ht.maxX&&t.z>ht.minZ&&t.z<ht.maxZ&&(t.x=ht.maxX+2.2,t.z=ht.doorZ);for(const n of e){const s=t.x-n.x,r=t.z-n.z,a=Math.hypot(s,r);a>=n.r||a<.001||(t.x=n.x+s/a*n.r,t.z=n.z+r/a*n.r)}t.z=Math.min(t.z,52)}clearEnemyRing(t){if(!t.ring)return;this.scene.remove(t.ring),t.ring.geometry.dispose();const e=t.ring.material;e instanceof Hn&&e.dispose(),t.ring=null}clearEnemyAttack(t){this.clearEnemyRing(t),t.phaseTime=0}currentGoal(){return Ro.find(t=>!this.completedGoals.has(t.id))??null}goalDone(t){switch(t){case"collect":return this.collectedCash;case"firstRide":return[...this.owned].some(e=>Xe(e).kind==="ride");case"robots":return this.robotsDefeated>=3||this.peacefulPark();case"ride":return this.rodeAttraction;case"sword":return this.swords.size>=1;case"attractions":return[...this.owned].filter(e=>Xe(e).kind==="ride").length>=4;case"boss":return this.bossDefeated||this.peacefulPark();case"stars":return this.stars>=5;default:{const e=t;throw new Error(`Unhandled goal ${e}`)}}}checkGoals(t){for(const e of Ro)if(!this.completedGoals.has(e.id)){if(!this.goalDone(e.id))break;this.completedGoals.add(e.id),t&&this.goalsReady&&(this.cash+=e.reward,this.burstCelebrate(this.px,this.py+2.4,this.pz),this.spawnFloater(`+$${e.reward}`,this.px,this.py+5.2,this.pz,"#fff59d"),this.hud.toast(`Goal complete: ${e.label}  +$${e.reward}`),te.goal(),this.save())}}parkStars(){let t=0;for(const n of this.owned){const s=Xe(n).kind;switch(s){case"ride":t+=2;break;case"food":case"income":case"park":t+=1;break;default:{const r=s;throw new Error(`Unhandled unlock kind ${r}`)}}}const e=Math.max(1,Math.min(5,1+Math.floor(t/4)));return this.happyCount()<20?Math.min(3,e):e}refreshStars(t){const e=this.parkStars();if(e!==this.stars){if(e<this.stars){this.stars=e;return}this.stars=e,t&&(this.launchFireworks(4),this.hud.toast(`${this.stars}-Star Park!`),te.goal())}}nightAmount(){return this.cycleMood().night}cycleMood(){const t=this.timeOfDay;if(t<.42)return{night:0,golden:0};if(t<.58){const n=(t-.42)/.16;return{night:n*.28,golden:n}}if(t<.86){const n=(t-.58)/.28;return{night:.28+n*.72,golden:Math.max(0,1-n*1.35)}}const e=(t-.86)/.14;return{night:1-e,golden:Math.sin(e*Math.PI)*.55}}applyDayNight(){const{night:t,golden:e}=this.cycleMood();a_(this.skyRig,this.starsField,t,e),this.hemi&&(this.hemi.intensity=.82*(1-t*.42),this.hemi.color.setHex(t>.45?10204927:e>.35?16769200:15202047),this.hemi.groundColor.setHex(t>.45?1779768:6989903)),this.sun&&(this.sun.intensity=1.55*(1-t*.72)+e*.12,this.sun.color.setHex(t>.5?12965119:e>.35?16761466:16773583)),this.scene.environmentIntensity=.9*(1-t*.38),this.renderer.toneMappingExposure=1.12-t*.1;const n=this.scene.fog;n instanceof ba&&n.color.setHex(t>.45?1713216:e>.35?16761994:12969718),this.scene.background instanceof It&&this.scene.background.setHex(t>.45?1185836:e>.35?16757611:9425151);for(const s of this.nightLights){const r=typeof s.userData.baseGlow=="number"?s.userData.baseGlow:s.emissiveIntensity;s.emissiveIntensity=r*(1+t*1.35+e*.25)}}updateDayNight(t){this.timeOfDay=(this.timeOfDay+t/240)%1,this.applyDayNight(),this.nightAmount()>.55&&(this.nightFireworkClock-=t,this.nightFireworkClock<=0&&(this.launchFireworks(2),this.nightFireworkClock=11+Math.random()*6))}collectNightLights(){var e;this.nightLights.length=0;const t=new Set(((e=this.rig)==null?void 0:e.marquees)??[]);for(const n of this.pads)t.add(n.mesh);for(const n of this.boardPads)t.add(n.mesh);this.scene.traverse(n=>{if(t.has(n)||!(n instanceof Z)&&!(n instanceof un))return;const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r instanceof Bn&&(typeof r.userData.baseGlow!="number"&&r.emissiveIntensity<.4||(typeof r.userData.baseGlow!="number"&&(r.userData.baseGlow=r.emissiveIntensity),this.nightLights.includes(r)||this.nightLights.push(r)))})}boostCustomerNight(t){const e=this.nightAmount();if(!(e<.08))for(const n of t.flashMats){const s=typeof n.userData.baseIntensity=="number"?n.userData.baseIntensity:n.emissiveIntensity;s<.45||(n.emissiveIntensity=s*(1+e*.9))}}launchFireworks(t){const e=[16732754,16771899,4244735,6942894,15368444,16748800];for(let n=0;n<t;n++){const r=new Float32Array(108),a=new Float32Array(108),o=new Float32Array(108),c=ia.x+(Math.random()-.5)*12,l=22+Math.random()*10,h=ia.z+(Math.random()-.5)*10,d=new It(e[n%e.length]);for(let g=0;g<36;g++){r[g*3]=c,r[g*3+1]=l,r[g*3+2]=h;const _=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),m=6+Math.random()*8;o[g*3]=Math.sin(p)*Math.cos(_)*m,o[g*3+1]=Math.cos(p)*m*.85+2,o[g*3+2]=Math.sin(p)*Math.sin(_)*m,a[g*3]=d.r,a[g*3+1]=d.g,a[g*3+2]=d.b}const u=new De;u.setAttribute("position",new Qe(r,3)),u.setAttribute("color",new Qe(a,3));const f=new Na(u,new Pi({size:.58,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:ar}));this.scene.add(f),this.fireworks.push({points:f,velocities:o,life:1.35})}te.firework()}updateFireworks(t){for(const e of this.fireworks){e.life-=t;const n=e.points.geometry.getAttribute("position");if(n instanceof Qe){for(let r=0;r<n.count;r++)e.velocities[r*3+1]-=9*t,n.setXYZ(r,n.getX(r)+e.velocities[r*3]*t,n.getY(r)+e.velocities[r*3+1]*t,n.getZ(r)+e.velocities[r*3+2]*t);n.needsUpdate=!0}const s=e.points.material;s instanceof Pi&&(s.opacity=Math.max(0,e.life/1.35))}for(let e=this.fireworks.length-1;e>=0;e--){if(this.fireworks[e].life>0)continue;const n=this.fireworks[e];this.scene.remove(n.points),n.points.geometry.dispose();const s=n.points.material;s instanceof Pi&&s.dispose(),this.fireworks.splice(e,1)}}save(){const t={cash:this.cash,bank:this.bank,owned:[...this.owned],swords:[...this.swords],equipped:this.equipped,muted:this.muted,goals:[...this.completedGoals],stars:this.stars,robotsDefeated:this.robotsDefeated,bossDefeated:this.bossDefeated,collectedCash:this.collectedCash,rodeAttraction:this.rodeAttraction,timeOfDay:this.timeOfDay,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest,obbyCleared:this.obbyCleared,obbyRewarded:[...this.obbyRewarded]};localStorage.setItem(Mr,JSON.stringify(t)),this.lastSaveAt=performance.now()}load(){const t=localStorage.getItem(Mr);if(t)try{const e=JSON.parse(t);if(typeof e.cash=="number"&&(this.cash=e.cash),typeof e.bank=="number"&&(this.bank=e.bank),Array.isArray(e.owned))for(const n of e.owned)typeof n=="string"&&pa(n)&&this.owned.add(n);if(Array.isArray(e.swords))for(const n of e.swords)typeof n=="string"&&mc(n)&&this.swords.add(n);if(e.equipped&&mc(e.equipped)&&this.swords.has(e.equipped)&&(this.equipped=e.equipped),this.muted=!!e.muted,Array.isArray(e.goals))for(const n of e.goals)typeof n=="string"&&Ud(n)&&this.completedGoals.add(n);if(typeof e.stars=="number"&&(this.stars=Math.max(1,Math.min(5,Math.floor(e.stars)))),typeof e.robotsDefeated=="number"&&(this.robotsDefeated=Math.max(0,Math.floor(e.robotsDefeated))),this.bossDefeated=!!e.bossDefeated,this.collectedCash=!!e.collectedCash,this.rodeAttraction=!!e.rodeAttraction,typeof e.timeOfDay=="number"&&(this.timeOfDay=(e.timeOfDay%1+1)%1),typeof e.obbyCheckpoint=="number"&&(this.obbyCheckpoint=Math.max(1,Math.min(gn,Math.floor(e.obbyCheckpoint)))),typeof e.obbyBest=="number"&&(this.obbyBest=Math.max(0,Math.min(gn,Math.floor(e.obbyBest)))),this.obbyCleared=!!e.obbyCleared,Array.isArray(e.obbyRewarded))for(const n of e.obbyRewarded)typeof n=="number"&&this.obbyRewarded.add(Math.max(1,Math.min(gn,Math.floor(n))));(this.obbyCleared||this.obbyRewarded.has(gn)&&this.obbyCheckpoint>=gn)&&(this.obbyCheckpoint=1,this.obbyCleared=!1)}catch{localStorage.removeItem(Mr)}}exposeDebug(){const t={snapshot:()=>{var e,n,s;return{cash:this.cash,bank:this.bank,x:this.px,y:this.py,z:this.pz,facing:this.facing,grounded:this.grounded,jumpsLeft:this.jumpsLeft,flipX:this.player.flip.rotation.x,flipZ:this.player.flip.rotation.z,airRings:this.airRings.length,owned:[...this.owned],equipped:this.equipped,drops:this.drops.length,riding:((e=this.riding)==null?void 0:e.ride)??null,nearbyRide:this.nearbyRide,playerParent:((n=this.player.root.parent)==null?void 0:n.type)??null,enemies:this.enemies.map(r=>({x:r.x,z:r.z,hp:r.hp,kind:r.kind,name:r.name})),rideGuests:this.rideGuests.length,stars:this.stars,goal:((s=this.currentGoal())==null?void 0:s.id)??null,night:this.nightAmount(),hp:this.hp,ko:this.koTimer>0,onObby:this.onObby,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest}},teleport:(e,n,s=0)=>{this.riding&&this.exitRide(),this.px=e,this.pz=n,this.py=s,this.vy=0,this.cameraReady=!1},face:e=>{this.facing=e},setCam:e=>{this.camYaw=e},giveCash:e=>{this.cash+=e},giveBank:e=>{this.bank+=e},buy:e=>{pa(e)&&this.tryBuy(e)},unlockAll:()=>{this.cash+=2e4;for(const e of bi)this.owned.has(e.id)||(this.owned.add(e.id),this.ensureStructure(e.id,!1));this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1)},board:e=>{gc(e)&&this.boardRide(e)},exitRide:()=>{this.exitRide()},spawnEnemy:e=>{(e==="scout"||e==="heavy"||e==="boss")&&this.spawnEnemy(e)},giveSword:()=>{this.swords.add("wood"),this.equipped="wood",Ks(this.player,Xn("wood"))},hitNearest:()=>{const e=this.enemies[0];e&&(this.px=e.x,this.pz=e.z+2.4,this.py=0,this.facing=Math.PI,this.slashCool=0,this.slash())},startObby:()=>this.startObby(),leaveObby:()=>this.leaveObby()};window.__parkTycoon=t}}function ev(i,t){return new tv(i,t)}function Yt(i){const t=document.querySelector(i);if(!t)throw new Error(`Missing ${i}`);return t}const nv=Yt("#park"),iv=Yt("#cash-label"),sv=Yt("#bank-label"),rv=Yt("#progress-label"),av=Yt("#sword-label"),ov=Yt("#stars-label"),lv=Yt("#happy-label"),cv=Yt("#peace-chip"),hv=Yt("#star-hint"),uv=Yt("#hp-fill"),dv=Yt("#hp-label"),lu=Yt("#hit-flash"),fv=Yt("#ko-pop"),xl=Yt("#mute-btn"),_l=Yt("#day-btn"),vl=Yt("#reset-btn"),Sd=Yt("#reset-confirm"),pv=Yt("#reset-yes"),mv=Yt("#reset-no"),gv=Yt("#shop-btn"),Ri=Yt("#shop"),xv=Yt("#shop-close"),cu=Yt("#shop-cards"),_v=Yt("#build-btn"),hu=Yt("#build-badge"),hi=Yt("#build-menu"),vv=Yt("#build-close"),uu=Yt("#build-cards"),fa=Yt("#next-goal"),Ml=Yt("#ride-btn"),Mv=Yt("#toasts"),du=Yt("#hint"),Ls=Yt("#stick"),Sv=Yt("#stick-knob"),yv=Yt("#jump-btn"),bv=Yt("#slash-btn"),wv=Yt("#obby-btn"),Ev=Yt("#obby-pill"),Tv=Yt("#obby-level"),Av=Yt("#obby-leave"),Rv=Yt("#obby-restart"),Cv=Yt("#avatar-btn"),Ci=Yt("#customize"),Pv=Yt("#customize-close"),fu=Yt("#customize-sections");let Lv=0,pu="",mu="";const Iv={setCash(i){iv.textContent=`$${Math.floor(i)}`},setBank(i){sv.textContent=`$${Math.floor(i)}`},setProgress(i,t){rv.textContent=`${i}/${t}`},setSword(i){av.textContent=i},setMuted(i){xl.textContent=i?"🔇":"♪",xl.setAttribute("aria-label",i?"Sound off":"Sound on")},setStars(i){const t=Math.max(1,Math.min(5,Math.floor(i)));ov.textContent=`${"★".repeat(t)}${"☆".repeat(5-t)}`},setHappy(i,t,e){lv.textContent=`😊 ${i}/${t}  +$${e.toFixed(1)}/s`},setStarHint(i){hv.hidden=!i},setPeaceful(i){cv.hidden=!i},setDayNight(i){_l.textContent=i?"☾":"☀",_l.setAttribute("aria-label",i?"Switch to day":"Switch to night")},setHp(i,t){const e=Math.max(0,Math.min(1,i/Math.max(1,t)));uv.style.width=`${Math.round(e*100)}%`,dv.textContent=String(Math.ceil(i))},setHitFlash(i){lu.hidden=i<=.02,lu.style.opacity=String(Math.max(0,Math.min(1,i*2.2)))},setKo(i){fv.hidden=!i},toast(i){const t=document.createElement("div");t.className="toast",t.textContent=i;const e=++Lv;t.dataset.id=String(e),Mv.append(t),window.setTimeout(()=>t.remove(),1800)},renderShop(i,t,e){const n=`${i.join(",")}|${t}|${Math.floor(e)}`;if(n!==pu){pu=n,cu.replaceChildren();for(const s of Sl){const r=document.createElement("div");r.className="shop-card";const a=document.createElement("strong");a.textContent=s.name;const o=document.createElement("span");o.textContent=s.blurb;const c=document.createElement("button");c.type="button";const l=i.includes(s.id);c.textContent=l?t===s.id?"Equipped":"Equip":`Buy $${s.price}`,c.disabled=l&&t===s.id,c.addEventListener("click",()=>{Ie(),l?ke.equipSword(s.id):ke.buySword(s.id)}),r.append(a,o,c),cu.append(r)}}},setBuildBadge(i){hu.hidden=i<=0,hu.textContent=String(i)},setNextGoal(i,t,e){fa.hidden=!e,fa.textContent=i,fa.classList.toggle("ready",t)},setRidePrompt(i){Ml.hidden=!i,i&&(Ml.textContent=i)},setObbyHud(i,t){Ev.hidden=!i,Tv.textContent=`Obby: Level ${t} / 10`},renderBuildMenu(i){const t=i.map(e=>`${e.id}:${e.status}`).join("|");if(t!==mu){mu=t,uu.replaceChildren();for(const e of i){const n=document.createElement("div");n.className=`shop-card ${e.status}`;const s=document.createElement("strong");s.textContent=e.name;const r=document.createElement("span");r.textContent=e.status==="built"?"Built":e.status==="locked"?"Locked":e.status==="buy"?`Buy $${e.price}`:`Need $${e.price}`;const a=document.createElement("div");a.className="build-card-actions";const o=document.createElement("button");o.type="button",o.textContent=e.status==="built"?"Built":e.status==="locked"?"Locked":e.status==="buy"?`Buy $${e.price}`:`Need $${e.price}`,o.disabled=e.status!=="buy",o.addEventListener("click",()=>{Ie(),pa(e.id)&&ke.buyUnlock(e.id)});const c=document.createElement("button");c.type="button",c.className="show-me",c.textContent="Show Me",c.disabled=e.status==="built",c.addEventListener("click",()=>{Ie(),pa(e.id)&&(ke.guideTo(e.id),hi.hidden=!0,ns())}),a.append(o,c),n.append(s,r,a),uu.append(n)}}}},ke=ev(nv,Iv);xl.addEventListener("click",()=>{Ie(),ke.toggleMute()});_l.addEventListener("click",()=>{Ie(),ke.toggleDayNight()});vl.addEventListener("click",()=>{Ie(),Sd.hidden=!1,vl.hidden=!0});pv.addEventListener("click",()=>{ke.resetPark()});mv.addEventListener("click",()=>{Sd.hidden=!0,vl.hidden=!1});function ns(){ke.setMenusOpen(!hi.hidden||!Ri.hidden||!Ci.hidden)}function Ql(i){i!==Ri&&(Ri.hidden=!0),i!==hi&&(hi.hidden=!0),i!==Ci&&(Ci.hidden=!0)}const Dv=[{part:"shirt",title:"Shirts",options:Xl},{part:"pants",title:"Pants",options:ql},{part:"shoes",title:"Shoes",options:Yl},{part:"skin",title:"Skin Tone",options:Zl},{part:"hair",title:"Hair / Hat",options:$l},{part:"face",title:"Face",options:Kl}];function yd(){const i=ke.getAvatarOutfit();fu.replaceChildren();for(const t of Dv){const e=document.createElement("section");e.className="customize-section";const n=document.createElement("h3");n.textContent=t.title;const s=document.createElement("div");s.className="customize-options";for(const r of t.options){const a=document.createElement("button");if(a.type="button",a.className=i[t.part]===r.id?"active":"",r.swatch){const o=document.createElement("i");o.className="customize-swatch",o.style.background=r.swatch,a.append(o)}a.append(r.name),a.addEventListener("click",()=>{Ie(),ke.setAvatarPart(t.part,r.id),yd()}),s.append(a)}e.append(n,s),fu.append(e)}}gv.addEventListener("click",()=>{Ie(),Ri.hidden=!Ri.hidden,Ri.hidden||Ql(Ri),ns()});_v.addEventListener("click",()=>{Ie(),hi.hidden=!hi.hidden,hi.hidden||Ql(hi),ns()});vv.addEventListener("click",()=>{hi.hidden=!0,ns()});fa.addEventListener("click",()=>{Ie(),ke.tapGoal()});Ml.addEventListener("pointerdown",i=>{i.preventDefault(),ke.rideOrExit()});wv.addEventListener("click",()=>{Ie(),ke.startObby()});Cv.addEventListener("click",()=>{Ie(),Ci.hidden=!Ci.hidden,Ci.hidden||(Ql(Ci),yd()),ns()});Pv.addEventListener("click",()=>{Ci.hidden=!0,ns()});Av.addEventListener("click",()=>{Ie(),ke.leaveObby()});Rv.addEventListener("click",()=>{Ie(),ke.restartObby()});xv.addEventListener("click",()=>{Ri.hidden=!0,ns()});yv.addEventListener("pointerdown",i=>{i.preventDefault(),ke.jump()});bv.addEventListener("pointerdown",i=>{i.preventDefault(),ke.slash()});let La=null;function bd(i,t){Sv.style.transform=`translate(${i}px, ${t}px)`}Ls.addEventListener("pointerdown",i=>{La=i.pointerId;try{Ls.setPointerCapture(i.pointerId)}catch{}Ed(i)});Ls.addEventListener("pointermove",i=>{La===i.pointerId&&Ed(i)});function wd(i){La===i.pointerId&&(La=null,ke.setStick(0,0),bd(0,0))}Ls.addEventListener("pointerup",wd);Ls.addEventListener("pointercancel",wd);function Ed(i){const t=Ls.getBoundingClientRect(),e=t.left+t.width/2,n=t.top+t.height/2;let s=i.clientX-e,r=i.clientY-n;const a=36,o=Math.hypot(s,r);o>a&&(s=s/o*a,r=r/o*a),bd(s,r),ke.setStick(s/a,r/a)}window.setTimeout(()=>{du.style.opacity="0",du.style.transition="opacity 0.6s ease"},7e3);window.addEventListener("pointerdown",()=>Ie(),{once:!0});
