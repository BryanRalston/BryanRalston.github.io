var jp=Object.defineProperty;var tm=i=>{throw TypeError(i)};var em=(i,t,e)=>t in i?jp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var tt=(i,t,e)=>em(i,typeof t!="symbol"?t+"":t,e);var or=(i,t,e)=>t.has(i)?tm("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e);function nm(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();let cr=null,Bd=!1;function Gd(){if(Bd)return null;if(!cr){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;cr=new i}return cr.state==="suspended"&&cr.resume(),cr}function wh(i){Bd=i}function ve(){Gd()}function Lt(i,t,e,n,s=0){const r=Gd();if(!r)return;const a=r.createOscillator(),o=r.createGain();a.type=e,a.frequency.setValueAtTime(i,r.currentTime),s&&a.frequency.exponentialRampToValueAtTime(Math.max(40,i+s),r.currentTime+t),o.gain.setValueAtTime(n,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),a.connect(o),o.connect(r.destination),a.start(),a.stop(r.currentTime+t)}const jt={click(){Lt(520,.06,"triangle",.04)},jump(){Lt(280,.1,"square",.035,240),Lt(540,.12,"triangle",.025,90)},doubleJump(){Lt(420,.09,"square",.032,280),Lt(760,.14,"triangle",.028,160),Lt(1040,.1,"sine",.02,80)},land(){Lt(150,.08,"triangle",.03,-40)},slash(){Lt(240,.12,"sawtooth",.028,460),Lt(720,.08,"triangle",.02,-220)},hit(){Lt(880,.07,"square",.03),Lt(1320,.1,"triangle",.022,-380)},cash(){Lt(880,.07,"sine",.04),Lt(1174,.1,"triangle",.03),Lt(1568,.14,"sine",.025)},drop(){Lt(640,.05,"square",.018)},build(){Lt(320,.08,"square",.03),Lt(520,.12,"triangle",.03),Lt(760,.16,"sine",.025)},deny(){Lt(180,.14,"sawtooth",.03,-40)},coin(){Lt(980,.08,"sine",.035),Lt(1480,.12,"triangle",.025)},ride(){Lt(360,.1,"triangle",.03,180),Lt(620,.14,"sine",.024,90)},clang(){Lt(180,.08,"square",.03,-40),Lt(920,.1,"triangle",.028,-280),Lt(1480,.07,"sawtooth",.016,-400)},zap(){Lt(740,.08,"sawtooth",.026,420),Lt(1240,.1,"square",.018,-360)},burst(){Lt(220,.12,"square",.03,-80),Lt(540,.16,"triangle",.024,180),Lt(980,.12,"sine",.02,-120)},goal(){Lt(523,.1,"triangle",.035),Lt(659,.12,"sine",.03),Lt(784,.16,"triangle",.028),Lt(1046,.22,"sine",.024)},firework(){Lt(180,.08,"sawtooth",.028,520),Lt(640,.16,"triangle",.022,-280),Lt(1200,.2,"sine",.016,-500)},hurt(){Lt(160,.1,"sawtooth",.034,-50),Lt(90,.16,"square",.022,-20)},smash(){Lt(70,.18,"square",.04,-20),Lt(140,.12,"sawtooth",.026,-40)},laser(){Lt(980,.16,"sawtooth",.028,-420),Lt(420,.2,"triangle",.02,-80)},ko(){Lt(320,.16,"triangle",.03,-80),Lt(180,.28,"sine",.026,-60)},grumble(){Lt(140,.12,"sawtooth",.028,-30),Lt(210,.16,"triangle",.02,-50)},bonk(){Lt(190,.08,"square",.032,-40),Lt(320,.1,"triangle",.022,-80)},shove(){Lt(240,.08,"triangle",.026,80),Lt(160,.1,"square",.02,-40)},stomp(){Lt(80,.16,"square",.038,-18),Lt(150,.12,"triangle",.024,-30)},tantrum(){Lt(90,.2,"sawtooth",.034,-24),Lt(180,.18,"square",.022,40),Lt(260,.14,"triangle",.018,-60)},checkpoint(){Lt(660,.08,"triangle",.03),Lt(880,.12,"sine",.026),Lt(1174,.16,"triangle",.022)},bounce(){Lt(220,.08,"square",.03,180),Lt(520,.12,"triangle",.024,140)}},na="roblox-park-tycoon-v1",im=22,Mi=[{id:"dropper1",label:"Buy Dropper 1",shortName:"Dropper 1",price:46,requires:[],x:-44,z:22,kind:"income"},{id:"carousel",label:"Buy Carousel",shortName:"Carousel",price:165,requires:[],x:20,z:4,kind:"ride"},{id:"obby",label:"Buy Parkour Obby",shortName:"Parkour Obby",price:90,requires:[],x:108,z:32,kind:"park"},{id:"ferris",label:"Buy Ferris Wheel",shortName:"Ferris Wheel",price:480,requires:["carousel"],x:46,z:-24,kind:"ride"},{id:"burger",label:"Buy Burger Diner",shortName:"Burger Diner",price:155,requires:["dropper1"],x:18,z:28,kind:"food"},{id:"bumpers",label:"Buy Bumper Cars",shortName:"Bumper Cars",price:340,requires:["carousel"],x:-22,z:32,kind:"ride"},{id:"upgrader",label:"Buy Upgrader",shortName:"Upgrader",price:230,requires:["dropper1"],x:-54,z:22,kind:"income"},{id:"dropper2",label:"Buy Dropper 2",shortName:"Dropper 2",price:360,requires:["dropper1"],x:-64,z:22,kind:"income"},{id:"hqfloor",label:"Buy Collector House Floor",shortName:"House Floor",price:150,requires:["dropper1"],x:-34,z:18,kind:"income"},{id:"hqwalls",label:"Buy House Walls & Windows",shortName:"House Walls",price:270,requires:["hqfloor"],x:-34,z:13,kind:"income"},{id:"hqarch",label:"Buy Laser Entrance Arch",shortName:"Laser Arch",price:390,requires:["hqwalls"],x:-34,z:8,kind:"income"},{id:"hqroof",label:"Buy Roof & PARK HQ Sign",shortName:"PARK HQ Roof",price:540,requires:["hqarch"],x:-34,z:3,kind:"income"},{id:"icecream",label:"Buy Ice Cream Parlor",shortName:"Ice Cream Parlor",price:310,requires:["burger"],x:30,z:28,kind:"food"},{id:"gate",label:"Buy Entrance Lights",shortName:"Entrance Lights",price:280,requires:["carousel"],x:0,z:70,kind:"park"},{id:"pirate",label:"Buy Pirate Ship",shortName:"Pirate Ship",price:740,requires:["ferris"],x:52,z:16,kind:"ride"},{id:"coaster",label:"Buy Roller Coaster",shortName:"Roller Coaster",price:1450,requires:["ferris"],x:-28,z:-36,kind:"ride"},{id:"droptower",label:"Buy Sky Drop",shortName:"Sky Drop",price:1980,requires:["coaster"],x:8,z:-40,kind:"ride"},{id:"teacups",label:"Buy Spinning Teacups",shortName:"Spinning Teacups",price:290,requires:["carousel"],x:-28,z:-4,kind:"ride"},{id:"flume",label:"Buy Log Flume",shortName:"Log Flume",price:880,requires:["teacups"],x:-54,z:2,kind:"ride"},{id:"swinger",label:"Buy Wave Swinger",shortName:"Wave Swinger",price:1020,requires:["flume"],x:32,z:-50,kind:"ride"},{id:"vip",label:"Buy VIP Tower",shortName:"VIP Tower",price:2650,requires:["droptower"],x:-62,z:-28,kind:"park"},{id:"cotton",label:"Buy Cotton Candy Stand",shortName:"Cotton Candy",price:240,requires:["burger"],x:72,z:52,kind:"food"},{id:"arcade",label:"Buy Prize Arcade Tent",shortName:"Prize Arcade",price:430,requires:["icecream"],x:90,z:18,kind:"food"},{id:"haunted",label:"Buy Haunted Manor",shortName:"Haunted Manor",price:1280,requires:["pirate"],x:78,z:-58,kind:"ride"},{id:"rocket",label:"Buy Space Rocket Spinner",shortName:"Rocket Spinner",price:1760,requires:["swinger"],x:58,z:-88,kind:"ride"}],Io={carousel:"Carousel",ferris:"Ferris Wheel",pirate:"Pirate Ship",coaster:"Roller Coaster",droptower:"Sky Drop",bumpers:"Bumper Cars",teacups:"Spinning Teacups",flume:"Log Flume",swinger:"Wave Swinger",haunted:"Haunted Manor",rocket:"Space Rocket Spinner"},Cl=[{id:"wood",name:"Wooden Sword",price:55,damage:1,reach:6.2,color:12880442,trail:16769187,blurb:"A starter blade for balloons, crates, and troublemakers."},{id:"linked",name:"Classic Linked Sword",price:280,damage:2,reach:6.8,color:12107980,trail:15265528,blurb:"The classic linked blade with a wider slash."},{id:"neon",name:"Neon Laser Blade",price:920,damage:3,reach:7.4,color:3798015,trail:8058879,blurb:"A glowing cyan edge that cuts clean through bonus targets."},{id:"crown",name:"Golden Crown Blade",price:2280,damage:4,reach:8,color:16765514,trail:16773544,blurb:"A royal gold sword with a heavy, rewarding swing."},{id:"rainbow",name:"Rainbow Hyperblade",price:5400,damage:6,reach:8.8,color:16732120,trail:16777215,blurb:"The top blade. Huge reach, huge payouts."}],sm=[{id:"wood",x:24,z:44},{id:"linked",x:30,z:44},{id:"neon",x:36,z:44},{id:"crown",x:24,z:38},{id:"rainbow",x:36,z:38}];function Qe(i){const t=Mi.find(e=>e.id===i);if(!t)throw new Error(`Missing unlock ${i}`);return t}function Dn(i){const t=Cl.find(e=>e.id===i);if(!t)throw new Error(`Missing sword ${i}`);return t}function Fr(i){return Mi.some(t=>t.id===i)}function bc(i){return Cl.some(t=>t.id===i)}function Eh(i){return i==="carousel"||i==="ferris"||i==="pirate"||i==="coaster"||i==="droptower"||i==="bumpers"||i==="teacups"||i==="flume"||i==="swinger"||i==="haunted"||i==="rocket"}const Rr=[{star:1,builds:0,happy:0},{star:2,builds:3,happy:6},{star:3,builds:6,happy:12},{star:4,builds:9,happy:18},{star:5,builds:12,happy:24},{star:6,builds:15,happy:30},{star:7,builds:18,happy:36},{star:8,builds:20,happy:40},{star:9,builds:23,happy:45},{star:10,builds:25,happy:50}],ia=10;function rm(i){return Rr[Math.max(0,Math.min(Rr.length-1,Math.floor(i)-1))]??Rr[0]}const wc=[{id:"collect",label:"Collect Cash",hint:"Walk onto the green collector pad.",reward:16},{id:"firstRide",label:"Build First Ride",hint:"Build the Carousel from the Build menu.",reward:24},{id:"robots",label:"Defeat 3 Angry Customers",hint:"Buy a sword and send grumpy guests packing, or reach a peaceful 10★ park.",reward:32},{id:"ride",label:"Ride an Attraction",hint:"Walk to a blue Board pad and tap Ride.",reward:26},{id:"sword",label:"Unlock a Sword Upgrade",hint:"Buy a stronger blade from the Sword Shop.",reward:34},{id:"attractions",label:"Build 4 Attractions",hint:"Keep building rides from the Build menu.",reward:55},{id:"boss",label:"Defeat the Mega Critic Boss",hint:"A Mega Critic Boss shows up while the park is under 10 stars.",reward:85},{id:"stars",label:"Reach 10-Star Park",hint:"Build all 25 upgrades and keep 50 happy guests. Angry customers stay through 9★.",reward:240}];function am(i){return wc.some(t=>t.id===i)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rl="188",om=0,Th=1,cm=2,Ga=1,Hd=2,Er=3,fs=0,hn=1,en=2,$s=0,Pr=1,zr=2,Ah=3,Ch=4,lm=5,Vs=100,hm=101,um=102,dm=103,fm=104,pm=200,mm=201,gm=202,_m=203,Vd=204,Wd=205,xm=206,vm=207,ym=208,Sm=209,Mm=210,bm=211,wm=212,Em=213,Tm=214,Ec=0,Tc=1,Ac=2,Br=3,Cc=4,Rc=5,Pc=6,Lc=7,Pl=0,Am=1,Cm=2,Ti=0,Xd=1,$d=2,qd=3,Ll=4,Yd=5,Zd=6,Kd=7,Jd=300,Yi=301,ps=302,Ha=303,Va=304,ti=1e3,Zn=1001,Ic=1002,Ne=1003,Do=1004,Rh=1005,yn=1006,Rm=1007,Ks=1008,Cn=1009,Qd=1010,jd=1011,Gr=1012,Il=1013,fi=1014,zn=1015,pi=1016,Dl=1017,Nl=1018,Js=1020,tf=35902,ef=35899,nf=1021,sf=1022,hi=1023,Ci=1026,bi=1027,Ul=1028,Ol=1029,ms=1030,kl=1031,Fl=1033,Wa=33776,Xa=33777,$a=33778,qa=33779,Dc=35840,Nc=35841,Uc=35842,Oc=35843,kc=36196,Fc=37492,zc=37496,Bc=37488,Gc=37489,io=37490,Hc=37491,Vc=37808,Wc=37809,Xc=37810,$c=37811,qc=37812,Yc=37813,Zc=37814,Kc=37815,Jc=37816,Qc=37817,jc=37818,tl=37819,el=37820,nl=37821,il=36492,sl=36494,rl=36495,al=36283,ol=36284,so=36285,cl=36286,Pm=3200,ro=0,Lm=1,Gi="",Oe="srgb",ao="srgb-linear",oo="linear",ge="srgb",No=7680,Im=519,Dm=512,Nm=513,Um=514,rf=515,Om=516,km=517,af=518,of=519,cf=35044,Ph="300 es",Kn=2e3,Hr=2001;function Fm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){const i=co("canvas");return i.style.display="block",i}const Lh={};function lo(...i){const t="THREE."+i.shift();console.log(t,...i)}function lf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=lf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=lf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){const t=i.join(" ");t in Lh||(Lh[t]=!0,Xt(...i))}function Bm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Gm={[Ec]:Ec,[Ac]:Pc,[Cc]:Cc,[Br]:Rc,[Tc]:Tc,[Pc]:Ac,[Lc]:Lc,[Rc]:Br};class _s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const Lr=Math.PI/180,Vr=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function zl(i,t){return(i%t+t)%t}function Hm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vm(i,t,e){return i!==t?(e-i)/(t-i):0}function Ir(i,t,e){return(1-e)*i+e*t}function Wm(i,t,e,n){return Ir(i,t,1-Math.exp(-e*n))}function Xm(i,t=1){return t-Math.abs(zl(i,t*2)-t)}function $m(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ym(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zm(i,t){return i+Math.random()*(t-i)}function Km(i){return i*(.5-Math.random())}function Jm(i){i!==void 0&&(Ih=i);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qm(i){return i*Lr}function jm(i){return i*Vr}function t0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function n0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const us={DEG2RAD:Lr,RAD2DEG:Vr,generateUUID:Ki,clamp:Jt,euclideanModulo:zl,mapLinear:Hm,inverseLerp:Vm,lerp:Ir,damp:Wm,pingpong:Xm,smoothstep:$m,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Km,seededRandom:Jm,degToRad:Qm,radToDeg:jm,isPowerOfTwo:t0,ceilPowerOfTwo:e0,floorPowerOfTwo:ho,setQuaternionFromProperEuler:n0,normalize:Gl,denormalize:Bl},lh=class lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;let mt=lh;class er{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o;const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;let R=hh;const Uo=new R,Dh=new er,uh=class uh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],T=s[4],w=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*x+o*y+c*A,r[3]=a*m+o*T+c*b,r[6]=a*g+o*w+c*_,r[1]=l*x+h*y+u*A,r[4]=l*m+h*T+u*b,r[7]=l*g+h*w+u*_,r[2]=d*x+f*y+p*A,r[5]=d*m+f*T+p*b,r[8]=d*g+f*w+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;let Yt=uh;const Oo=new Yt,Nh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:Nh,fromXYZ:Uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Nh,fromXYZ:Uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const ae=i0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ws;class s0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=co("canvas")),ws.width=t.width,ws.height=t.height;const s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=co("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let r0=0;class Hl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ko(s[a].image)):r.push(ko(s[a]))}else r=ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?s0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let a0=0;const Fo=new R;class un extends _s{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=Zn,s=Zn,r=yn,a=Ks,o=hi,c=Cn,l=un.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ki(),this.name="",this.source=new Hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Jd;un.DEFAULT_ANISOTROPY=1;const dh=class dh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Jt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,w=(f+1)/2,A=(g+1)/2,b=(h+d)/4,_=(u+x)/4,M=(p+m)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=_/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;let be=dh;class o0 extends _s{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends o0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hf extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class c0 extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const So=class So{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,h0)}lookAt(t,e,n){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ni.crossVectors(n,wn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ni.crossVectors(n,wn)),Ni.normalize(),sa.crossVectors(wn,Ni),s[0]=Ni.x,s[4]=sa.x,s[8]=wn.x,s[1]=Ni.y,s[5]=sa.y,s[9]=wn.y,s[2]=Ni.z,s[6]=sa.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],T=n[7],w=n[11],A=n[15],b=s[0],_=s[4],M=s[8],L=s[12],C=s[1],O=s[5],F=s[9],D=s[13],H=s[2],G=s[6],et=s[10],W=s[14],nt=s[3],q=s[7],it=s[11],bt=s[15];return r[0]=a*b+o*C+c*H+l*nt,r[4]=a*_+o*O+c*G+l*q,r[8]=a*M+o*F+c*et+l*it,r[12]=a*L+o*D+c*W+l*bt,r[1]=h*b+u*C+d*H+f*nt,r[5]=h*_+u*O+d*G+f*q,r[9]=h*M+u*F+d*et+f*it,r[13]=h*L+u*D+d*W+f*bt,r[2]=p*b+x*C+m*H+g*nt,r[6]=p*_+x*O+m*G+g*q,r[10]=p*M+x*F+m*et+g*it,r[14]=p*L+x*D+m*W+g*bt,r[3]=y*b+T*C+w*H+A*nt,r[7]=y*_+T*O+w*G+A*q,r[11]=y*M+T*F+w*et+A*it,r[15]=y*L+T*D+w*W+A*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=c*f-l*d,T=o*f-l*u,w=o*d-c*u,A=a*f-l*h,b=a*d-c*h,_=a*u-o*h;return e*(x*y-m*T+g*w)-n*(p*y-m*A+g*b)+s*(p*T-x*A+g*_)-r*(p*w-x*b+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-n*a,T=e*c-s*a,w=e*l-r*a,A=n*c-s*o,b=n*l-r*o,_=s*l-r*c,M=h*x-u*p,L=h*m-d*p,C=h*g-f*p,O=u*m-d*x,F=u*g-f*x,D=d*g-f*m,H=y*D-T*F+w*O+A*C-b*L+_*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return t[0]=(o*D-c*F+l*O)*G,t[1]=(s*F-n*D-r*O)*G,t[2]=(x*_-m*b+g*A)*G,t[3]=(d*b-u*_-f*A)*G,t[4]=(c*C-a*D-l*L)*G,t[5]=(e*D-s*C+r*L)*G,t[6]=(m*w-p*_-g*T)*G,t[7]=(h*_-d*w+f*T)*G,t[8]=(a*F-o*C+l*M)*G,t[9]=(n*C-e*F-r*M)*G,t[10]=(p*b-x*w+g*y)*G,t[11]=(u*w-h*b-f*y)*G,t[12]=(o*L-a*O-c*M)*G,t[13]=(e*O-n*L+s*M)*G,t[14]=(x*T-p*A-m*y)*G,t[15]=(h*A-u*T+d*y)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=c*l,T=c*h,w=c*u,A=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+w)*A,s[2]=(p-T)*A,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(d+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+T)*_,s[9]=(m-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length();const o=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);const l=1/a,h=1/o,u=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Kn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Kn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};So.prototype.isMatrix4=!0;let fe=So;const Es=new R,Wn=new fe,l0=new R(0,0,0),h0=new R(1,1,1),Ni=new R,sa=new R,wn=new R,Oh=new fe,kh=new er;class Ri{constructor(t=0,e=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class uf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let u0=0;const Fh=new R,Ts=new er,gi=new fe,ra=new R,lr=new R,d0=new R,f0=new er,zh=new R(1,0,0),Bh=new R(0,1,0),Gh=new R(0,0,1),Hh={type:"added"},p0={type:"removed"},As={type:"childadded",child:null},zo={type:"childremoved",child:null};let Bo=!0,Go=!0;class Re extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new R,e=new Ri,n=new er,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Yt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Bo,this.matrixWorldAutoUpdate=Go,this.matrixWorldNeedsUpdate=!1,this.layers=new uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(lr,ra,this.up):gi.lookAt(ra,lr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(gi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),As.child=t,this.dispatchEvent(As),As.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Go=t}}Re.DEFAULT_UP=new R(0,1,0);class kt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m0={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=zl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vo(a,r,t+1/3),this.g=Vo(a,r,t),this.b=Vo(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ae.workingToColorSpace(cn.copy(this),t),Math.round(Jt(cn.r*255,0,255))*65536+Math.round(Jt(cn.g*255,0,255))*256+Math.round(Jt(cn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Oe){ae.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(ns),Xn.s===0&&(Xn.h=ns.h),ns.s===0&&(ns.h=Xn.h);const n=Ir(Xn.h,ns.h,e),s=Ir(Xn.s,ns.s,e),r=Ir(Xn.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Dt;Dt.NAMES=df;class uo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new uo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ff extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const $n=new R,_i=new R,Wo=new R,xi=new R,Cs=new R,Rs=new R,Vh=new R,Xo=new R,$o=new R,qo=new R,Yo=new be,Zo=new be,Ko=new be;class wi{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),_i.subVectors(n,e),Wo.subVectors(t,e);const a=$n.dot($n),o=$n.dot(_i),c=$n.dot(Wo),l=_i.dot(_i),h=_i.dot(Wo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yo.setScalar(0),Zo.setScalar(0),Ko.setScalar(0),Yo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Ko,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),_i.subVectors(t,e),$n.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),$n.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return wi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Cs.subVectors(s,n),Rs.subVectors(r,n),Xo.subVectors(t,n);const c=Cs.dot(Xo),l=Rs.dot(Xo);if(c<=0&&l<=0)return e.copy(n);$o.subVectors(t,s);const h=Cs.dot($o),u=Rs.dot($o);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Cs,a);qo.subVectors(t,r);const f=Cs.dot(qo),p=Rs.dot(qo);if(p>=0&&f<=p)return e.copy(r);const x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Rs,o);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Vh.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Vh,o);const g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class xs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),oa.subVectors(this.max,hr),Ps.subVectors(t.a,hr),Ls.subVectors(t.b,hr),Is.subVectors(t.c,hr),!Jo(g0,Ps,Ls,Is,oa)))return!1;Ui.subVectors(Ls,Ps),Oi.subVectors(Is,Ls),is.subVectors(Ps,Is);let e=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-is.z,is.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,is.z,0,-is.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-is.y,is.x,0];return Jo(e,Ps,Ls,Is,oa)?(ca.crossVectors(Ui,Oi),e=[ca.x,ca.y,ca.z],Jo(e,Ps,Ls,Is,oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const vi=[new R,new R,new R,new R,new R,new R,new R,new R],qn=new R,aa=new xs,Ps=new R,Ls=new R,Is=new R,Ui=new R,Oi=new R,is=new R,hr=new R,oa=new R,ca=new R,ss=new R,g0=[1,0,0,0,1,0,0,0,1];function Jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);const o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const ze=new R,la=new mt;let _0=0;class sn extends _s{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Mo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gl(t,this.array)}}class pf extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mf extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const x0=new xs,ur=new R,Qo=new R;class vs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):x0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);const e=ur.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Qo)),this.expandByPoint(ur.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let v0=0;const Nn=new fe,jo=new Re,Ds=new R,En=new xs,dr=new xs,ii=new R,ha=new R,ua=new R;class Pe extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fm(t)?mf:pf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,En.min),ua.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(En.min,dr.min),ua.addVectors(En.max,dr.max),En.expandByPoint(ha),En.expandByPoint(ua)):(En.expandByPoint(dr.min),En.expandByPoint(dr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ii.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(t,l),ii.add(Ds)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new R,c[L]=new R;const h=new R,u=new R,d=new R,f=new mt,p=new mt,x=new mt,m=new R,g=new R;function y(L,C,O){l[L]=l[C]=l[O]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[L].add(m),o[C].add(m),o[O].add(m),c[L].add(g),c[C].add(g),c[O].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,C=T.length;L<C;++L){const O=T[L],F=O.start,D=O.count;for(let H=F,G=Math.min(t.count,F+D);H<G;H+=3)y(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const w=new R,A=new R,b=new R,_=new R;function M(L){b.fromBufferAttribute(s,L),_.copy(b);const C=o[L];w.copy(C),w.sub(b.multiplyScalar(b.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),A.crossVectors(_,C);const F=A.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,F)}for(let L=0,C=n.count;L<C;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new sn(d,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class y0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cf,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Wh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Wh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Wh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const mn=new R;class fo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Mo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gl(t,this.data.array)}}const tc=new R,S0=new R,M0=new Yt;class Bi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tc.subVectors(n,e).cross(S0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let b0=0;class ei extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Pr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Wd,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jr extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ns;const fr=new R,Us=new R,Os=new R,ks=new mt,pr=new mt,gf=new fe,da=new R,mr=new R,fa=new R,Xh=new mt,ec=new mt,$h=new mt;class Vl extends Re{constructor(t=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new y0(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new fo(n,3,0,!1)),Ns.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Os.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;pa(da.set(-.5,-.5,0),Os,a,Us,s,r),pa(mr.set(.5,-.5,0),Os,a,Us,s,r),pa(fa.set(.5,.5,0),Os,a,Us,s,r),Xh.set(0,0),ec.set(1,0),$h.set(1,1);let o=t.ray.intersectTriangle(da,mr,fa,!1,fr);if(o===null&&(pa(mr.set(-.5,.5,0),Os,a,Us,s,r),ec.set(0,1),o=t.ray.intersectTriangle(da,fa,mr,!1,fr),o===null))return;const c=t.ray.origin.distanceTo(fr);c<t.near||c>t.far||e.push({distance:c,point:fr.clone(),uv:wi.getInterpolation(fr,da,mr,fa,Xh,ec,$h,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function pa(i,t,e,n,s,r){ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(pr.x=r*ks.x-s*ks.y,pr.y=s*ks.x+r*ks.y):pr.copy(ks),i.copy(t),i.x+=pr.x,i.y+=pr.y,i.applyMatrix4(gf)}const yi=new R,nc=new R,ma=new R,ga=new R;class Wl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(nc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),c=-ga.dot(ma),l=ga.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nc).addScaledVector(ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);const n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,w=Math.abs(c),A=Math.abs(l),b=Math.abs(h);let _,M,L,C,O,F,D,H,G,et,W,nt;if(w>=A&&w>=b?(L=c,F=u,G=p,nt=g,c>=0?(_=l,M=h,C=d,O=f,D=x,H=m,et=y,W=T):(_=h,M=l,C=f,O=d,D=m,H=x,et=T,W=y)):A>=b?(L=l,F=d,G=x,nt=y,l>=0?(_=h,M=c,C=f,O=u,D=m,H=p,et=T,W=g):(_=c,M=h,C=u,O=f,D=p,H=m,et=g,W=T)):(L=h,F=f,G=m,nt=T,h>=0?(_=c,M=l,C=u,O=d,D=p,H=x,et=g,W=y):(_=l,M=c,C=d,O=u,D=x,H=p,et=y,W=g)),L===0)return null;const q=_/L,it=M/L,bt=1/L,Et=C-q*F,ne=O-it*F,Q=D-q*G,yt=H-it*G,At=et-q*nt,Bt=W-it*nt,St=At*yt-Bt*Q,Zt=Et*Bt-ne*At,ke=Q*ne-yt*Et;if(s){if(St<0||Zt<0||ke<0)return null}else if((St<0||Zt<0||ke<0)&&(St>0||Zt>0||ke>0))return null;const Gt=St+Zt+ke;if(Gt===0)return null;const pe=bt*(St*F+Zt*G+ke*nt);return(Gt>0?pe<0:pe>0)?null:this.at(pe/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qh=new fe,rs=new Wl,_a=new vs,Yh=new R,xa=new R,va=new R,ya=new R,Zh=new R,Kh=new R,Jh=new R,Sa=new mt,Ma=new mt,ba=new mt,ic=new be,wa=new be,Qh=new R,Ea=new R;class Z extends Re{constructor(t=new Pe,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){wa.setScalar(0);for(let l=0,h=a.length;l<h;l++){const u=c[l];u!==0&&(ic.fromBufferAttribute(a[l],e),o?wa.addScaledVector(ic,u):wa.addScaledVector(ic.sub(n),u))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(_a.containsPoint(rs.origin)===!1&&(rs.intersectSphere(_a,Yh)===null||rs.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),rs.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,A=T;w<A;w+=3){const b=o.getX(w),_=o.getX(w+1),M=o.getX(w+2);s=Ta(this,g,t,n,l,h,u,b,_,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const y=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=Ta(this,a,t,n,l,h,u,y,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,A=T;w<A;w+=3){const b=w,_=w+1,M=w+2;s=Ta(this,g,t,n,l,h,u,b,_,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const y=m,T=m+1,w=m+2;s=Ta(this,a,t,n,l,h,u,y,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function w0(i,t,e,n,s,r,a,o){let c;if(t.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===fs,o),c===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ea);return l<e.near||l>e.far?null:{distance:l,point:Ea.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,xa),i.getVertexAttribute("position",c,va),i.getVertexAttribute("position",l,ya);const h=w0(i,t,e,n,xa,va,ya,Qh);if(h){const u=new R;wi.getBarycoord(Qh,xa,va,ya,u),s&&(i.getVertexAttribute("uv",o,Sa),i.getVertexAttribute("uv",c,Ma),i.getVertexAttribute("uv",l,ba),h.uv=new mt().addScaledVector(Sa,u.x).addScaledVector(Ma,u.y).addScaledVector(ba,u.z)),r&&(i.getVertexAttribute("uv1",o,Sa),i.getVertexAttribute("uv1",c,Ma),i.getVertexAttribute("uv1",l,ba),h.uv1=new mt().addScaledVector(Sa,u.x).addScaledVector(Ma,u.y).addScaledVector(ba,u.z)),a&&(i.getVertexAttribute("normal",o,Zh),i.getVertexAttribute("normal",c,Kh),i.getVertexAttribute("normal",l,Jh),h.normal=new R().addScaledVector(Zh,u.x).addScaledVector(Kh,u.y).addScaledVector(Jh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new R,materialIndex:0};wi.getNormal(xa,va,ya,d.normal),h.face=d,h.barycoord=u}return h}class _f extends un{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ne,h=Ne,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jh extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fs=new fe,tu=new fe,Aa=[],eu=new xs,E0=new fe,gr=new Z,_r=new vs;class Sn extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),eu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(eu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),_r.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),tu.multiplyMatrices(n,Fs),gr.matrixWorld=tu,gr.raycast(t,Aa);for(let a=0,o=Aa.length;a<o;a++){const c=Aa[a];c.instanceId=r,c.object=this,e.push(c)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _f(new Float32Array(s*this.count),s,this.count,Ul,zn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const as=new vs,T0=new mt(.5,.5),Ca=new R;class Wr{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,g-p,A-y).normalize(),s[1].setComponents(l+a,f+h,g+p,A+y).normalize(),s[2].setComponents(l+o,f+u,g+x,A+T).normalize(),s[3].setComponents(l-o,f-u,g-x,A-T).normalize(),n)s[4].setComponents(c,d,m,w).normalize(),s[5].setComponents(l-c,f-d,g-m,A-w).normalize();else if(s[4].setComponents(l-c,f-d,g-m,A-w).normalize(),e===Kn)s[5].setComponents(l+c,f+d,g+m,A+w).normalize();else if(e===Hr)s[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const e=T0.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const nu=new fe;class Xl{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wr),n[s].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Xl().copy(this)}}class xf extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new R,mo=new R,iu=new fe,xr=new Wl,Ra=new vs,sc=new R,su=new R;class A0 extends Re{constructor(t=new Pe,e=new xf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)po.fromBufferAttribute(e,s-1),mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=po.distanceTo(mo);t.setAttribute("lineDistance",new oe(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,t.ray.intersectsSphere(Ra)===!1)return;iu.copy(s).invert(),xr.copy(t.ray).applyMatrix4(iu);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=l){const g=h.getX(x),y=h.getX(x+1),T=Pa(this,t,xr,c,g,y,x);T&&e.push(T)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(f),g=Pa(this,t,xr,c,x,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=l){const g=Pa(this,t,xr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Pa(this,t,xr,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pa(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(po.fromBufferAttribute(o,s),mo.fromBufferAttribute(o,r),e.distanceSqToSegment(po,mo,sc,su)>n)return;sc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(sc);if(!(l<t.near||l>t.far))return{distance:l,point:su.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ru=new R,au=new R;class C0 extends A0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ru.fromBufferAttribute(e,s),au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ru.distanceTo(au);t.setAttribute("lineDistance",new oe(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $i extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ou=new fe,ll=new Wl,La=new vs,Ia=new R;class bo extends Re{constructor(t=new Pe,e=new $i){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;ou.copy(s).invert(),ll.copy(t.ray).applyMatrix4(ou);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,x=f;p<x;p++){const m=l.getX(p);Ia.fromBufferAttribute(u,m),cu(Ia,m,c,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ia.fromBufferAttribute(u,p),cu(Ia,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function cu(i,t,e,n,s,r,a){const o=ll.distanceSqToPoint(i);if(o<e){const c=new R;ll.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class vf extends un{constructor(t=[],e=Yi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ji extends un{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qs extends un{constructor(t,e,n=fi,s,r,a,o=Ne,c=Ne,l,h=Ci,u=1){if(h!==Ci&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class yf extends Qs{constructor(t,e=fi,n=Yi,s,r,a=Ne,o=Ne,c,l=Ci){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Sf extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $ extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(x,m,g,y,T,w,A,b,_,M,L){const C=w/_,O=A/M,F=w/2,D=A/2,H=b/2,G=_+1,et=M+1;let W=0,nt=0;const q=new R;for(let it=0;it<et;it++){const bt=it*O-D;for(let Et=0;Et<G;Et++){const ne=Et*C-F;q[x]=ne*y,q[m]=bt*T,q[g]=H,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(Et/_),u.push(1-it/M),W+=1}}for(let it=0;it<M;it++)for(let bt=0;bt<_;bt++){const Et=d+bt+G*it,ne=d+bt+G*(it+1),Q=d+(bt+1)+G*(it+1),yt=d+(bt+1)+G*it;c.push(Et,ne,yt),c.push(ne,Q,yt),nt+=6}o.addGroup(f,nt,L),f+=nt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class gs extends Pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,x=s+1,m=new R,g=new R;for(let y=0;y<=p;y++){let T=0,w=0,A=0,b=0;if(y<=n){const L=y/n,C=L*Math.PI/2;w=-h-t*Math.cos(C),A=t*Math.sin(C),b=-t*Math.cos(C),T=L*u}else if(y<=n+r){const L=(y-n)/r;w=-h+L*e,A=t,b=0,T=u+L*d}else{const L=(y-n-r)/n,C=L*Math.PI/2;w=h+t*Math.sin(C),A=t*Math.cos(C),b=t*Math.sin(C),T=u+d+L*u}const _=Math.max(0,Math.min(1,T/f));let M=0;y===0?M=-.5/s:y===p&&(M=.5/s);for(let L=0;L<=s;L++){const C=L/s,O=C*Math.PI*2,F=Math.sin(O),D=Math.cos(O);g.x=-A*D,g.y=w,g.z=A*F,o.push(g.x,g.y,g.z),m.set(-A*D,b,A*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+M,_)}if(y>0){const L=(y-1)*x;for(let C=0;C<s;C++){const O=L+C,F=L+C+1,D=y*x+C,H=y*x+C+1;a.push(O,F,D),a.push(F,H,D)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class wt extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const x=[],m=n/2;let g=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function y(){const w=new R,A=new R;let b=0;const _=(e-t)/n;for(let M=0;M<=r;M++){const L=[],C=M/r,O=C*(e-t)+t;for(let F=0;F<=s;F++){const D=F/s,H=D*c+o,G=Math.sin(H),et=Math.cos(H);A.x=O*G,A.y=-C*n+m,A.z=O*et,u.push(A.x,A.y,A.z),w.set(G,_,et).normalize(),d.push(w.x,w.y,w.z),f.push(D,1-C),L.push(p++)}x.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){const C=x[L][M],O=x[L+1][M],F=x[L+1][M+1],D=x[L][M+1];(t>0||L!==0)&&(h.push(C,O,D),b+=3),(e>0||L!==r-1)&&(h.push(O,F,D),b+=3)}l.addGroup(g,b,0),g+=b}function T(w){const A=p,b=new mt,_=new R;let M=0;const L=w===!0?t:e,C=w===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;const O=p;for(let F=0;F<=s;F++){const H=F/s*c+o,G=Math.cos(H),et=Math.sin(H);_.x=L*et,_.y=m*C,_.z=L*G,u.push(_.x,_.y,_.z),d.push(0,C,0),b.x=G*.5+.5,b.y=et*.5*C+.5,f.push(b.x,b.y),p++}for(let F=0;F<s;F++){const D=A+F,H=O+F;w===!0?h.push(H,H+1,D):h.push(H+1,H,D),M+=3}l.addGroup(g,M,w===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dn extends wt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new mt:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,s=[],r=[],a=[],o=new R,c=new fe;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mf extends Ii{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class R0 extends Mf{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const lu=new R,hu=new R,rc=new $l,ac=new $l,oc=new $l;class Xr extends Ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(hu.subVectors(s[0],s[1]).add(s[0]),l=hu);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),rc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,m),ac.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,m),oc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ac.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),oc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(rc.calc(c),ac.calc(c),oc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function P0(i,t){const e=1-i;return e*e*t}function L0(i,t){return 2*(1-i)*i*t}function I0(i,t){return i*i*t}function Dr(i,t,e,n){return P0(i,t)+L0(i,e)+I0(i,n)}function D0(i,t){const e=1-i;return e*e*e*t}function N0(i,t){const e=1-i;return 3*e*e*i*t}function U0(i,t){return 3*(1-i)*i*i*t}function O0(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return D0(i,t)+N0(i,e)+U0(i,n)+O0(i,s)}class k0 extends Ii{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F0 extends Ii{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class z0 extends Ii{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B0 extends Ii{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G0 extends Ii{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends Ii{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H0 extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(uu(o,c.x,l.x,h.x,u.x),uu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var V0=Object.freeze({__proto__:null,ArcCurve:R0,CatmullRomCurve3:Xr,CubicBezierCurve:k0,CubicBezierCurve3:F0,EllipseCurve:Mf,LineCurve:z0,LineCurve3:B0,QuadraticBezierCurve:G0,QuadraticBezierCurve3:bf,SplineCurve:H0});class ql extends Pe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new R,d=new mt,f=new R,p=new R,x=new R;let m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){const T=n+y*h*s,w=Math.sin(T),A=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*w,u.y=t[b].y,u.z=t[b].x*A,a.push(u.x,u.y,u.z),d.x=y/e,d.y=b/(t.length-1),o.push(d.x,d.y);const _=c[3*b+0]*w,M=c[3*b+1],L=c[3*b+0]*A;l.push(_,M,L)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){const w=T+y*t.length,A=w,b=w+t.length,_=w+t.length+1,M=w+1;r.push(A,b,M),r.push(_,M,b)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.points,t.segments,t.phiStart,t.phiLength)}}class nr extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const y=g*d-a;for(let T=0;T<l;T++){const w=T*u-r;p.push(w,-y,0),x.push(0,0,1),m.push(T/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){const T=y+l*g,w=y+l*(g+1),A=y+1+l*(g+1),b=y+1+l*g;f.push(T,w,b),f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xs extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new R,p=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const y=g+m,T=y,w=y+n+1,A=y+n+2,b=y+1;o.push(T,w,b),o.push(w,A,b)}}this.setIndex(o),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zt extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new R,d=new R,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const y=[],T=g/n,w=a+T*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A);let _=0;g===0&&a===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){const L=M/e,C=s+L*r;u.x=-b*Math.cos(C),u.y=A,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+_,1-T),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const T=h[g][y+1],w=h[g][y],A=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&f.push(T,w,b),(g!==n-1||c<Math.PI)&&f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class de extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],d=new R,f=new R,p=new R;for(let x=0;x<=n;x++){const m=a+x/n*o;for(let g=0;g<=s;g++){const y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,w=(s+1)*x+m;c.push(g,y,w),c.push(y,T,w)}this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Yl extends Pe{constructor(t=new bf(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,c=new R,l=new mt;let h=new R;const u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function x(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){h=t.getPointAt(T/e,h);const w=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){const _=b/s*Math.PI*2,M=Math.sin(_),L=-Math.cos(_);c.x=L*w.x+M*A.x,c.y=L*w.y+M*A.y,c.z=L*w.z+M*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){const A=(s+1)*(T-1)+(w-1),b=(s+1)*T+(w-1),_=(s+1)*T+w,M=(s+1)*(T-1)+w;p.push(A,b,M),p.push(b,_,M)}}function y(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)l.x=T/e,l.y=w/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yl(new V0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function js(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(du(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=js(i[e]);for(const s in n)t[s]=n[s]}return t}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function W0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const X0={clone:js,merge:gn};var $0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Y0 extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hl extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qn extends hl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class go extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Z0 extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class K0 extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zl extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class J0 extends Zl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const cc=new fe,fu=new R,pu=new R;class Ef{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Da=new R,Na=new er,si=new R;class Tf extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,Na,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Da,Na,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ki=new R,mu=new mt,gu=new mt;class kn extends Tf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Q0 extends Ef{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class j0 extends Zl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Q0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Af extends Tf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tg extends Ef{constructor(){super(new Af(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eg extends Zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new tg}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const zs=-90,Bs=1;class Kl extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(zs,Bs,t,e);s.layers=this.layers,this.add(s);const r=new kn(zs,Bs,t,e);r.layers=this.layers,this.add(r);const a=new kn(zs,Bs,t,e);a.layers=this.layers,this.add(a);const o=new kn(zs,Bs,t,e);o.layers=this.layers,this.add(o);const c=new kn(zs,Bs,t,e);c.layers=this.layers,this.add(c);const l=new kn(zs,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ng extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function _u(i,t,e,n){const s=ig(n);switch(e){case nf:return i*t;case Ul:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case sf:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Oc:return Math.max(i,16)*Math.max(t,8)/4;case Dc:case Uc:return Math.max(i,8)*Math.max(t,8)/2;case kc:case Fc:case Bc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zc:case io:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case al:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case so:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(i){switch(i){case Cn:case Qd:return{byteLength:1,components:1};case Gr:case jd:case pi:return{byteLength:2,components:1};case Dl:case Nl:return{byteLength:2,components:4};case fi:case Il:case zn:return{byteLength:4,components:1};case tf:case ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sg(i){const t=new WeakMap;function e(c,l){const h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){const u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){const x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){const m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ANISOTROPY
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,n_=`uniform sampler2D dfgLUT;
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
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
#endif`,v_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,$_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:rg,alphahash_pars_fragment:ag,alphamap_fragment:og,alphamap_pars_fragment:cg,alphatest_fragment:lg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:dg,batching_pars_vertex:fg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:_g,iridescence_fragment:xg,bumpmap_pars_fragment:vg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:bg,color_fragment:wg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:Ag,common:Cg,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Dg,colorspace_fragment:Ng,colorspace_pars_fragment:Ug,envmap_fragment:Og,envmap_common_pars_fragment:kg,envmap_pars_fragment:Fg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:Bg,fog_vertex:Gg,fog_pars_vertex:Hg,fog_fragment:Vg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:$g,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:jg,lights_phong_pars_fragment:t_,lights_physical_fragment:e_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:h_,map_fragment:u_,map_pars_fragment:d_,map_particle_fragment:f_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:g_,morphinstance_vertex:__,morphcolor_vertex:x_,morphnormal_vertex:v_,morphtarget_pars_vertex:y_,morphtarget_vertex:S_,normal_fragment_begin:M_,normal_fragment_maps:b_,normal_pars_fragment:w_,normal_pars_vertex:E_,normal_vertex:T_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:L_,opaque_fragment:I_,packing:D_,premultiplied_alpha_fragment:N_,project_vertex:U_,dithering_fragment:O_,dithering_pars_fragment:k_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:G_,shadowmap_vertex:H_,shadowmask_pars_fragment:V_,skinbase_vertex:W_,skinning_pars_vertex:X_,skinning_vertex:$_,skinnormal_vertex:q_,specularmap_fragment:Y_,specularmap_pars_fragment:Z_,tonemapping_fragment:K_,tonemapping_pars_fragment:J_,transmission_fragment:Q_,transmission_pars_fragment:j_,uv_pars_fragment:tx,uv_pars_vertex:ex,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:rx,backgroundCube_vert:ax,backgroundCube_frag:ox,cube_vert:cx,cube_frag:lx,depth_vert:hx,depth_frag:ux,distance_vert:dx,distance_frag:fx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:_x,meshbasic_vert:xx,meshbasic_frag:vx,meshlambert_vert:yx,meshlambert_frag:Sx,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:wx,meshnormal_frag:Ex,meshphong_vert:Tx,meshphong_frag:Ax,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Ix,points_frag:Dx,shadow_vert:Nx,shadow_frag:Ux,sprite_vert:Ox,sprite_frag:kx};class Jl extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:$s});r.uniforms.tEquirect.value=e;const a=new Z(s,r),o=e.minFilter;return e.minFilter===Ks&&(e.minFilter=yn),new Kl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Rf{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kl(1,10,null),this._boxMesh=new Z(new $(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function _o(i,t,e){return new Jl(i,{minFilter:Ks,generateMipmaps:t,type:pi,colorSpace:ao,depthBuffer:e})}function ir(i,t,e){return new Pi({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:hn,blending:$s,depthTest:!1,depthWrite:!1})}function xu(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Fx=256,yu=256,zx=512;class Bx{constructor(t){this._cubeMapGenerator=new Rf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ho(6/r),16),Fx),o=Math.min(2*a,yu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_o(a,!1,!1),n.texture.minFilter=yn);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Yi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ho(s),yu),zx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_o(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Gx(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const vt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},li={basic:{uniforms:gn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:gn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:gn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:gn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:gn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:gn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:gn([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:gn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:gn([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:gn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:gn([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:gn([vt.common,vt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:gn([vt.lights,vt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};li.physical={uniforms:gn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ua={r:0,b:0,g:0},Hx=new fe,Pf=new Yt;Pf.set(-1,0,0,0,1,0,0,0,1);function Vx(i,t,e,n,s,r){const a=new Dt(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const _=b.mapping;(_===Yi||_===ps||_===Ha||_===Va)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){const b=A.background;let _=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));const M=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==M){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Bx(i)),_.renderTarget=p.fromTexture(b,M,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(A){let b=!1;const _=x(A);_===null?T(a,o):_&&_.isColor&&(T(_,1),b=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){const _=x(b);_&&_.isCubeTexture?(l===void 0&&(l=new Z(new $(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:js(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pf),l.material.toneMapped=ae.getTransfer(_.colorSpace)!==ge,(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Z(new nr(2,2),new Pi({name:"BackgroundMaterial",uniforms:js(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ae.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,b){A.getRGB(Ua,wf(i)),e.buffers.color.setClear(Ua.r,Ua.g,Ua.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:y,dispose:w}}function Wx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(O,F,D,H,G){let et=!1;const W=u(O,H,D,F);r!==W&&(r=W,l(r.object)),et=f(O,H,D,G),et&&p(O,H,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,w(O,F,D,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,F,D,H){const G=H.wireframe===!0;let et=n[F.id];et===void 0&&(et={},n[F.id]=et);const W=O.isInstancedMesh===!0?O.id:0;let nt=et[W];nt===void 0&&(nt={},et[W]=nt);let q=nt[D.id];q===void 0&&(q={},nt[D.id]=q);let it=q[G];return it===void 0&&(it=d(c()),q[G]=it),it}function d(O){const F=[],D=[],H=[];for(let G=0;G<e;G++)F[G]=0,D[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:H,object:O,attributes:{},index:null}}function f(O,F,D,H){const G=r.attributes,et=F.attributes;let W=0;const nt=D.getAttributes();for(const q in nt)if(nt[q].location>=0){const bt=G[q];let Et=et[q];if(Et===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Et=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Et=O.instanceColor)),bt===void 0||bt.attribute!==Et||Et&&bt.data!==Et.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function p(O,F,D,H){const G={},et=F.attributes;let W=0;const nt=D.getAttributes();for(const q in nt)if(nt[q].location>=0){let bt=et[q];bt===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor));const Et={};Et.attribute=bt,bt&&bt.data&&(Et.data=bt.data),G[q]=Et,W++}r.attributes=G,r.attributesNum=W,r.index=H}function x(){const O=r.newAttributes;for(let F=0,D=O.length;F<D;F++)O[F]=0}function m(O){g(O,0)}function g(O,F){const D=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;D[O]=1,H[O]===0&&(i.enableVertexAttribArray(O),H[O]=1),G[O]!==F&&(i.vertexAttribDivisor(O,F),G[O]=F)}function y(){const O=r.newAttributes,F=r.enabledAttributes;for(let D=0,H=F.length;D<H;D++)F[D]!==O[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(O,F,D,H,G,et,W){W===!0?i.vertexAttribIPointer(O,F,D,G,et):i.vertexAttribPointer(O,F,D,H,G,et)}function w(O,F,D,H){x();const G=H.attributes,et=D.getAttributes(),W=F.defaultAttributeValues;for(const nt in et){const q=et[nt];if(q.location>=0){let it=G[nt];if(it===void 0&&(nt==="instanceMatrix"&&O.instanceMatrix&&(it=O.instanceMatrix),nt==="instanceColor"&&O.instanceColor&&(it=O.instanceColor)),it!==void 0){const bt=it.normalized,Et=it.itemSize,ne=t.get(it);if(ne===void 0)continue;const Q=ne.buffer,yt=ne.type,At=ne.bytesPerElement,Bt=yt===i.INT||yt===i.UNSIGNED_INT||it.gpuType===Il;if(it.isInterleavedBufferAttribute){const St=it.data,Zt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ke=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Gt=0;Gt<q.locationSize;Gt++)g(q.location+Gt,St.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Gt=0;Gt<q.locationSize;Gt++)m(q.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Gt=0;Gt<q.locationSize;Gt++)T(q.location+Gt,Et/q.locationSize,yt,bt,Zt*At,(ke+Et/q.locationSize*Gt)*At,Bt)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)g(q.location+St,it.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<q.locationSize;St++)m(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let St=0;St<q.locationSize;St++)T(q.location+St,Et/q.locationSize,yt,bt,Et*At,Et/q.locationSize*St*At,Bt)}}else if(W!==void 0){const bt=W[nt];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(q.location,bt);break;case 3:i.vertexAttrib3fv(q.location,bt);break;case 4:i.vertexAttrib4fv(q.location,bt);break;default:i.vertexAttrib1fv(q.location,bt)}}}}y()}function A(){L();for(const O in n){const F=n[O];for(const D in F){const H=F[D];for(const G in H){const et=H[G];for(const W in et)h(et[W].object),delete et[W];delete H[G]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;const F=n[O.id];for(const D in F){const H=F[D];for(const G in H){const et=H[G];for(const W in et)h(et[W].object),delete et[W];delete H[G]}}delete n[O.id]}function _(O){for(const F in n){const D=n[F];for(const H in D){const G=D[H];if(G[O.id]===void 0)continue;const et=G[O.id];for(const W in et)h(et[W].object),delete et[W];delete G[O.id]}}}function M(O){for(const F in n){const D=n[F],H=O.isInstancedMesh===!0?O.id:0,G=D[H];if(G!==void 0){for(const et in G){const W=G[et];for(const nt in W)h(W[nt].object),delete W[nt];delete G[et]}delete D[H],Object.keys(D).length===0&&delete n[F]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Xx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $x(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==hi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Cn&&_!==zn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function qx(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Bi,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,T=y*4;let w=g.clippingState||null;c.value=w,w=h(p,d,T,f);for(let A=0;A!==T;++A)w[A]=e[A];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=f;T!==x;++T,w+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const Su=256,Yx=3,Zx=20,Lf=256,If=16,Kx=3,Jx=new R,Qx=new Dt;class $r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Jx}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Qx));const m=new Kl(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,ho(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===ps?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=_o(t,!1,!1),n=Math.log2(t)-Yx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_o(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jx(),this._integrationMaterial=t1());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/If);for(let a=0;a<=n;a++){const o=$r.lodToRoughness(a,n);if(a>n-Kx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e1());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function jx(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lf}u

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
	`)}function t1(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function e1(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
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
	`)}function n1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ha||f===Va)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new Jl(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Ha||f===Va,x=f===Yi||f===ps;if(p||x){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new $r(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new $r(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ha?d.mapping=Yi:f===Va&&(d.mapping=ps),d}function c(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function i1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.count:m.count-1,T=m.count>=65535?mf:pf,w=new T(Math.ceil(y/3)*6,1),A=w.array;if(x!==null){const _=x.array;g=x.version;for(let M=0,L=0;M<y;M+=3){const C=_[M+0],O=_[M+1],F=_[M+2];A[L++]=C,A[L++]=O,A[L++]=O,A[L++]=F,A[L++]=F,A[L++]=C}}else{g=m.version;for(let _=0,M=0;_<y;_+=3){const L=_+0,C=_+1,O=_+2;A[M++]=L,A[M++]=C,A[M++]=C,A[M++]=O,A[M++]=O,A[M++]=L}}w.version=g;const b=r.get(p);b&&t.remove(b),r.set(p,w)}function d(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function r1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function a1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){const n=new WeakMap,s=new be;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),x===!0&&(w=2),m===!0&&(w=3);let A=o.attributes.position.count*w,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const _=new Float32Array(A*b*4*u),M=new hf(_,A,b,u);M.type=zn,M.needsUpdate=!0;const L=w*4;for(let O=0;O<u;O++){const F=g[O],D=y[O],H=T[O],G=A*b*4*O;for(let et=0;et<F.count;et++){const W=et*L;p===!0&&(s.fromBufferAttribute(F,et),_[G+W+0]=s.x,_[G+W+1]=s.y,_[G+W+2]=s.z,_[G+W+3]=0),x===!0&&(s.fromBufferAttribute(D,et),_[G+W+4]=s.x,_[G+W+5]=s.y,_[G+W+6]=s.z,_[G+W+7]=0),m===!0&&(s.fromBufferAttribute(H,et),_[G+W+8]=s.x,_[G+W+9]=s.y,_[G+W+10]=s.z,_[G+W+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new mt(A,b)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c1(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const l1={[Xd]:"LINEAR_TONE_MAPPING",[$d]:"REINHARD_TONE_MAPPING",[qd]:"CINEON_TONE_MAPPING",[Ll]:"ACES_FILMIC_TONE_MAPPING",[Zd]:"AGX_TONE_MAPPING",[Kd]:"NEUTRAL_TONE_MAPPING",[Yd]:"CUSTOM_TONE_MAPPING"};function h1(i,t,e,n,s,r){const a=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Pe;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));const u=new Y0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Z(h,u),f=new Af(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,y=null,T=[],w=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),c!==null&&c.setSize(b,_);for(let M=0;M<T.length;M++){const L=T[M];L.setSize&&L.setSize(b,_)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;const _=a.width,M=a.height;T.length>0&&o===null&&(o=new di(_,M,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new di(_,M,{type:pi,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&T.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Qs(_,M),r===!0&&(l.format=bi,l.type=Js)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<T.length;C++){const O=T[C];O.setSize&&O.setSize(_,M),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(b,_){if(m||b.toneMapping===Ti&&T.length===0)return!1;if(y=_,_!==null){const M=_.width,L=_.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return w===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=g,m=!0;const _=performance.now(),M=(_-A)/1e3;A=_;let L=a,C=o;for(let O=0;O<T.length;O++){const F=T[O];F.enabled!==!1&&(F.render(b,C,L,M),F.needsSwap!==!1&&(L=C,C=C===o?c:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},ae.getTransfer(p)===ge&&(u.defines.SRGB_TRANSFER="");const O=l1[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Df=new un,Nf=new Qs(1,1),Uf=new yf(1),Of=new hf,kf=new c0,Ff=new vf,Mu=[],bu=[],wu=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function sr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function f1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function m1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),$e(e,n)}}function g1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),$e(e,n)}}function _1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),$e(e,n)}}function x1(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function S1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function M1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function w1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function E1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Eo(i){return i.version===0&&(i.compareFunction=of,i.needsUpdate=!0),i}function T1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eo(Nf):r=Df,e.setTexture2D(t||r,s)}function A1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function C1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eo(Uf):r=Ff,e.setTextureCube(t||r,s)}function R1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function P1(i){switch(i){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return M1;case 36294:return b1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return R1}}function L1(i,t){i.uniform1fv(this.addr,t)}function I1(i,t){const e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function D1(i,t){const e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function N1(i,t){const e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function U1(i,t){const e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O1(i,t){const e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k1(i,t){const e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F1(i,t){i.uniform1iv(this.addr,t)}function z1(i,t){i.uniform2iv(this.addr,t)}function B1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function H1(i,t){i.uniform1uiv(this.addr,t)}function V1(i,t){i.uniform2uiv(this.addr,t)}function W1(i,t){i.uniform3uiv(this.addr,t)}function X1(i,t){i.uniform4uiv(this.addr,t)}function $1(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eo(Nf):a=Df;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function q1(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kf,r[a])}function Y1(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Eo(Uf):a=Ff;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Z1(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Of,r[a])}function K1(i){switch(i){case 5126:return L1;case 35664:return I1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return O1;case 35676:return k1;case 5124:case 35670:return F1;case 35667:case 35671:return z1;case 35668:case 35672:return B1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return V1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}class J1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}}class Q1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K1(e.type)}}class j1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const lc=/(\w+)(\])?(\[|\.)?/g;function Au(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){const n=i.name,s=n.length;for(lc.lastIndex=0;;){const r=lc.exec(n),a=lc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Au(e,l===void 0?new J1(o,i,t):new Q1(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new j1(o),Au(e,u)),e=u}}}class Ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);tv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Cu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ev=37297;let nv=0;function iv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ru=new Yt;function sv(i){ae._getMatrix(Ru,ae.workingColorSpace,i);const t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(t),o)}else return r}function rv(i,t){const e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const av={[Xd]:"Linear",[$d]:"Reinhard",[qd]:"Cineon",[Ll]:"ACESFilmic",[Zd]:"AgX",[Kd]:"Neutral",[Yd]:"Custom"};function ov(i,t){const e=av[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Oa=new R;function cv(){ae.getLuminanceCoefficients(Oa);const i=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function hv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Tr(i){return i!==""}function Lu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(dv,fv)}function fv(i,t){const e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ul(e)}const pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const gv={[Ga]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function _v(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xv={[ps]:"ENVMAP_MODE_REFRACTION"};function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yv={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[Am]:"ENVMAP_BLENDING_MIX",[Cm]:"ENVMAP_BLENDING_ADD"};function Sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=_v(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vv(e),u=Sv(e),d=lv(e),f=hv(r),p=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Tr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Tr).join(`
`),m.length>0&&(m+=`
`)):(x=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?te.tonemapping_pars_fragment:"",e.toneMapping!==Ti?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),a=ul(a),a=Lu(a,e),a=Iu(a,e),o=ul(o),o=Lu(o,e),o=Iu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+a,T=g+m+o,w=Cu(s,s.VERTEX_SHADER,y),A=Cu(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(A)||"",H=O.trim(),G=F.trim(),et=D.trim();let W=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,A);else{const q=Pu(s,w,"vertex"),it=Pu(s,A,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+q+`
`+it)}else H!==""?Xt("WebGLProgram: Program Info Log:",H):(G===""||et==="")&&(nt=!1);nt&&(C.diagnostics={runnable:W,programLog:H,vertexShader:{log:G,prefix:x},fragmentShader:{log:et,prefix:m}})}s.deleteShader(w),s.deleteShader(A),_=new Ya(s,p),M=uv(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,ev)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=A,this}let bv=0;class wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ev(t),e.set(t,n)),n}}class Ev{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}}function Tv(i){return i===ms||i===io||i===so}function Av(i,t,e,n,s,r){const a=new uf,o=new wv,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,M,L,C,O,F){const D=C.fog,H=O.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,et=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||G,et),nt=d[_.type];let q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));const it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bt=it!==void 0?it.length:0;let Et=0;H.morphAttributes.position!==void 0&&(Et=1),H.morphAttributes.normal!==void 0&&(Et=2),H.morphAttributes.color!==void 0&&(Et=3);let ne,Q,yt,At;if(nt){const xt=li[nt];ne=xt.vertexShader,Q=xt.fragmentShader}else{ne=_.vertexShader,Q=_.fragmentShader;const xt=o.getVertexShaderStage(_),Qt=o.getFragmentShaderStage(_);o.update(_,xt,Qt),yt=xt.id,At=Qt.id}const Bt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Zt=O.isInstancedMesh===!0,ke=O.isBatchedMesh===!0,Gt=!!_.map,pe=!!_.matcap,we=!!W,ie=we&&W.isPMREMTexture===!0,Ke=!!_.aoMap,Le=!!_.lightMap,Rn=!!_.bumpMap&&_.wireframe===!1,Ee=!!_.normalMap,Gn=!!_.displacementMap,Je=!!_.emissiveMap,bn=!!_.metalnessMap,Pn=!!_.roughnessMap,Ln=_.anisotropy>0,U=_.clearcoat>0,In=_.diffuseRoughness>0,Te=_.dispersion>0,Ae=_.retroreflectivity>0,ut=_.iridescence>0,Ve=_.sheen>0,Ht=_.transmission>0,qt=Ln&&!!_.anisotropyMap,E=U&&!!_.clearcoatMap,v=U&&!!_.clearcoatNormalMap,z=U&&!!_.clearcoatRoughnessMap,st=In&&!!_.diffuseRoughnessMap,j=ut&&!!_.iridescenceMap,ct=ut&&!!_.iridescenceThicknessMap,dt=Ve&&!!_.sheenColorMap,K=Ve&&!!_.sheenRoughnessMap,J=!!_.specularMap,lt=!!_.specularColorMap,Tt=!!_.specularIntensityMap,P=Ht&&!!_.transmissionMap,Y=Ht&&!!_.thicknessMap,rt=!!_.gradientMap,ot=!!_.alphaMap,gt=_.alphaTest>0,_t=!!_.alphaHash,Vt=!!_.extensions;let at=Ti;_.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(at=i.toneMapping);const Kt=ie?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Nt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:Q,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:ke,batchingColor:ke&&O._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&O.instanceColor!==null,instancingMorph:Zt&&O.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:pe,envMap:we,envMapMode:we&&W.mapping,envMapPMREM:ie,envMapMaxLod:ie?Kt.length-1:null,envMapSize:ie?Kt[0].width:null,aoMap:Ke,lightMap:Le,bumpMap:Rn,normalMap:Ee,displacementMap:Gn,emissiveMap:Je,normalMapObjectSpace:Ee&&_.normalMapType===Lm,normalMapTangentSpace:Ee&&_.normalMapType===ro,packedNormalMap:Ee&&_.normalMapType===ro&&Tv(_.normalMap.format),metalnessMap:bn,roughnessMap:Pn,anisotropy:Ln,anisotropyMap:qt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:In,diffuseRoughnessMap:st,dispersion:Te,retroreflection:Ae,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Ve,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:J,specularColorMap:lt,specularIntensityMap:Tt,transmission:Ht,transmissionMap:P,thicknessMap:Y,gradientMap:rt,opaque:_.transparent===!1&&_.blending===Pr&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:gt,alphaHash:_t,combine:_.combine,mapUv:Gt&&f(_.map.channel),aoMapUv:Ke&&f(_.aoMap.channel),lightMapUv:Le&&f(_.lightMap.channel),bumpMapUv:Rn&&f(_.bumpMap.channel),normalMapUv:Ee&&f(_.normalMap.channel),displacementMapUv:Gn&&f(_.displacementMap.channel),emissiveMapUv:Je&&f(_.emissiveMap.channel),metalnessMapUv:bn&&f(_.metalnessMap.channel),roughnessMapUv:Pn&&f(_.roughnessMap.channel),anisotropyMapUv:qt&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:lt&&f(_.specularColorMap.channel),specularIntensityMapUv:Tt&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:ot&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ee||Ln),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(Gt||ot),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&Ee===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&ae.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&ae.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)M.push(L),M.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const M=d[_.type];let L;if(M){const C=li[M];L=X0.clone(C.uniforms)}else L=_.uniforms;return L}function T(_,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new Mv(i,M,_,s),l.push(L),h.set(M,L)),L}function w(_){if(--_.usedTimes===0){const M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:b}}function Cv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function c(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);const T=o(d,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function l(d,f,p,x,m,g){const y=o(d,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Rv),n.length>1&&n.sort(f||Uu),s.length>1&&s.sort(f||Uu)}function u(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Pv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Dt};break;case"SpotLight":e={position:new R,direction:new R,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Iv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Dv=0;function Nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uv(i){const t=new Lv,e=Iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new fe,a=new fe;function o(l){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,y=0,T=0,w=0,A=0,b=0,_=0,M=0,L=0;l.sort(Nv);for(let O=0,F=l.length;O<F;O++){const D=l[O],H=D.color,G=D.intensity,et=D.distance;let W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ms?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*G,u+=H.g*G,d+=H.b*G;else if(D.isSunLight){const nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=W;const bt=q.getViewportCount();for(let Et=0;Et<bt;Et++)n.sunShadowMatrix[x+Et]=q.getMatrix(Et),n.sunShadowCascade[x+Et]=q._cascadeData[Et];x+=bt,p++}n.sun[f]=nt,f++}else if(D.isDirectionalLight){const nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=nt,m++}else if(D.isSpotLight){const nt=t.get(D);nt.position.setFromMatrixPosition(D.matrixWorld),nt.color.copy(H).multiplyScalar(G),nt.distance=et,nt.coneCos=Math.cos(D.angle),nt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),nt.decay=D.decay,n.spot[y]=nt;const q=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=q.matrix,D.castShadow){const it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,n.spotShadow[y]=it,n.spotShadowMap[y]=W,_++}y++}else if(D.isRectAreaLight){const nt=t.get(D);nt.color.copy(H).multiplyScalar(G),nt.halfWidth.set(D.width*.5,0,0),nt.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=nt,T++}else if(D.isPointLight){const nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),nt.distance=D.distance,nt.decay=D.decay,D.castShadow){const q=D.shadow,it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,it.shadowCameraNear=q.camera.near,it.shadowCameraFar=q.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=nt,g++}else if(D.isHemisphereLight){const nt=t.get(D);nt.skyColor.copy(D.color).multiplyScalar(G),nt.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[w]=nt,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==w||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=w,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=M,n.version=Dv++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){const w=l[y];if(w.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),u++}else if(w.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(w.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(w.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function ku(i){const t=new Uv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ov(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ku(i),t.set(s,[o])):r>=a.length?(o=new ku(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`,zv=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Bv=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Fu=new fe,vr=new R,hc=new R;function Gv(i,t,e){let n=new Wr;const s=new mt,r=new mt,a=new be,o=new Z0,c=new K0,l={},h=e.maxTextureSize,u={[fs]:hn,[hn]:fs,[en]:en},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:kv,fragmentShader:Fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Pe;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Z(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let g=this.type;this.render=function(b,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Hd&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga);const L=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending($s),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=g!==this.type;D&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=b.length;H<G;H++){const et=b[H],W=et.shadow;if(W===void 0){Xt("WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const nt=W.getFrameExtents();s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Er){if(et.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new di(s.x,s.y,{format:ms,type:pi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),W.map.texture.name=et.name+".shadowMap",W.map.depthTexture=new Qs(s.x,s.y,zn),W.map.depthTexture.name=et.name+".shadowMapDepth",W.map.depthTexture.format=Ci,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ne,W.map.depthTexture.magFilter=Ne}else et.isPointLight?(W.map=new Jl(s.x),W.map.depthTexture=new yf(s.x,fi)):(W.map=new di(s.x,s.y),W.map.depthTexture=new Qs(s.x,s.y,fi)),W.map.depthTexture.name=et.name+".shadowMap",W.map.depthTexture.format=Ci,this.type===Ga?(W.map.depthTexture.compareFunction=q?af:rf,W.map.depthTexture.minFilter=yn,W.map.depthTexture.magFilter=yn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ne,W.map.depthTexture.magFilter=Ne);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const it=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();et.isPointLight!==!0&&W.updateMatrices(et,M);const bt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let Et=0;Et<it;Et++){const ne=W.getCamera(Et);if(et.isPointLight){const Q=W.camera,yt=W.matrix,At=et.distance||Q.far;At!==Q.far&&(Q.far=At,Q.updateProjectionMatrix()),vr.setFromMatrixPosition(et.matrixWorld),Q.position.copy(vr),hc.copy(Q.position),hc.add(zv[Et]),Q.up.copy(Bv[Et]),Q.lookAt(hc),Q.updateMatrixWorld(),yt.makeTranslation(-vr.x,-vr.y,-vr.z),Fu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Fu,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(W.map),i.clear());const Q=W.getViewport(Et);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(a)}n=W.getFrustum(Et),w(_,M,ne,et,bt,this.type)}W.isPointLightShadow!==!0&&this.type===Er&&y(W,M),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,O)};function y(b,_){const M=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new di(s.x,s.y,{format:ms,type:pi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,M,f,x,null)}function T(b,_,M,L){let C=null;const O=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)C=O;else if(C=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=C.uuid,D=_.uuid;let H=l[F];H===void 0&&(H={},l[F]=H);let G=H[D];G===void 0&&(G=C.clone(),H[D]=G,_.addEventListener("dispose",A)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,L===Er?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=i.properties.get(C);F.light=M}return C}function w(b,_,M,L,C,O){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Er)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const H=t.update(b),G=b.material;if(Array.isArray(G)){const et=H.groups;for(let W=0,nt=et.length;W<nt;W++){const q=et[W],it=G[q.materialIndex];if(it&&it.visible){const bt=T(b,it,L,O);b.onBeforeShadow(i,b,_,M,H,bt,q),i.renderBufferDirect(M,null,H,bt,b,q),b.onAfterShadow(i,b,_,M,H,bt,q)}}}else if(G.visible){const et=T(b,G,L,O);b.onBeforeShadow(i,b,_,M,H,et,null),i.renderBufferDirect(M,null,H,et,b,null),b.onAfterShadow(i,b,_,M,H,et,null)}}const D=b.children;for(let H=0,G=D.length;H<G;H++)w(D[H],_,M,L,C,O)}function A(b){b.target.removeEventListener("dispose",A);for(const M in l){const L=l[M],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Hv(i,t){function e(){let P=!1;const Y=new be;let rt=null;const ot=new be(0,0,0,0);return{setMask:function(gt){rt!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),rt=gt)},setLocked:function(gt){P=gt},setClear:function(gt,_t,Vt,at,Kt){Kt===!0&&(gt*=at,_t*=at,Vt*=at),Y.set(gt,_t,Vt,at),ot.equals(Y)===!1&&(i.clearColor(gt,_t,Vt,at),ot.copy(Y))},reset:function(){P=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,Y=!1,rt=null,ot=null,gt=null;return{setReversed:function(_t){if(Y!==_t){const Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Y=_t;const at=gt;gt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(_t){_t?St(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(_t){rt!==_t&&!P&&(i.depthMask(_t),rt=_t)},setFunc:function(_t){if(Y&&(_t=Gm[_t]),ot!==_t){switch(_t){case Ec:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=_t}},setLocked:function(_t){P=_t},setClear:function(_t){gt!==_t&&(gt=_t,Y&&(_t=1-_t),i.clearDepth(_t))},reset:function(){P=!1,rt=null,ot=null,gt=null,Y=!1}}}function s(){let P=!1,Y=null,rt=null,ot=null,gt=null,_t=null,Vt=null,at=null,Kt=null;return{setTest:function(Nt){P||(Nt?St(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Nt){Y!==Nt&&!P&&(i.stencilMask(Nt),Y=Nt)},setFunc:function(Nt,xt,Qt){(rt!==Nt||ot!==xt||gt!==Qt)&&(i.stencilFunc(Nt,xt,Qt),rt=Nt,ot=xt,gt=Qt)},setOp:function(Nt,xt,Qt){(_t!==Nt||Vt!==xt||at!==Qt)&&(i.stencilOp(Nt,xt,Qt),_t=Nt,Vt=xt,at=Qt)},setLocked:function(Nt){P=Nt},setClear:function(Nt){Kt!==Nt&&(i.clearStencil(Nt),Kt=Nt)},reset:function(){P=!1,Y=null,rt=null,ot=null,gt=null,_t=null,Vt=null,at=null,Kt=null}}}const r=new e,a=new n,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,w=null,A=null,b=null,_=null,M=new Dt(0,0,0),L=0,C=!1,O=null,F=null,D=null,H=null,G=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,nt=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=nt>=2);let it=null,bt={};const Et=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),Q=new be().fromArray(Et),yt=new be().fromArray(ne);function At(P,Y,rt,ot){const gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(P,_t),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<rt;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Y+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}const Bt={};Bt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Br),Ee(!1),Gn(Th),St(i.CULL_FACE),Le($s);function St(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Zt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ke(P,Y){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[P]===Y?!1:(i.bindFramebuffer(P,Y),d[P]=Y,!0)}function Gt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function pe(P,Y){let rt=p,ot=!1;if(P){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));const gt=P.textures;if(rt.length!==gt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Vt=gt.length;_t<Vt;_t++)rt[_t]=i.COLOR_ATTACHMENT0+_t;rt.length=gt.length,ot=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(rt)}function we(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const ie={[Vs]:i.FUNC_ADD,[hm]:i.FUNC_SUBTRACT,[um]:i.FUNC_REVERSE_SUBTRACT};ie[dm]=i.MIN,ie[fm]=i.MAX;const Ke={[pm]:i.ZERO,[mm]:i.ONE,[gm]:i.SRC_COLOR,[Vd]:i.SRC_ALPHA,[Mm]:i.SRC_ALPHA_SATURATE,[ym]:i.DST_COLOR,[xm]:i.DST_ALPHA,[_m]:i.ONE_MINUS_SRC_COLOR,[Wd]:i.ONE_MINUS_SRC_ALPHA,[Sm]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[bm]:i.CONSTANT_COLOR,[wm]:i.ONE_MINUS_CONSTANT_COLOR,[Em]:i.CONSTANT_ALPHA,[Tm]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(P,Y,rt,ot,gt,_t,Vt,at,Kt,Nt){if(P===$s){m===!0&&(Zt(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),P!==lm){if(P!==g||Nt!==C){if((y!==Vs||A!==Vs)&&(i.blendEquation(i.FUNC_ADD),y=Vs,A=Vs),Nt)switch(P){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",P);break}else switch(P){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",P);break}T=null,w=null,b=null,_=null,M.set(0,0,0),L=0,g=P,C=Nt}return}gt=gt||Y,_t=_t||rt,Vt=Vt||ot,(Y!==y||gt!==A)&&(i.blendEquationSeparate(ie[Y],ie[gt]),y=Y,A=gt),(rt!==T||ot!==w||_t!==b||Vt!==_)&&(i.blendFuncSeparate(Ke[rt],Ke[ot],Ke[_t],Ke[Vt]),T=rt,w=ot,b=_t,_=Vt),(at.equals(M)===!1||Kt!==L)&&(i.blendColor(at.r,at.g,at.b,Kt),M.copy(at),L=Kt),g=P,C=!1}function Rn(P,Y){P.side===en?Zt(i.CULL_FACE):St(i.CULL_FACE);let rt=P.side===hn;Y&&(rt=!rt),Ee(rt),P.blending===Pr&&P.transparent===!1?Le($s):Le(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),bn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function Gn(P){P!==om?(St(i.CULL_FACE),P!==F&&(P===Th?i.cullFace(i.BACK):P===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),F=P}function Je(P){P!==D&&(W&&i.lineWidth(P),D=P)}function bn(P,Y,rt){P?(St(i.POLYGON_OFFSET_FILL),(H!==Y||G!==rt)&&(H=Y,G=rt,a.getReversed()&&(Y=-Y,rt=-rt),i.polygonOffset(Y,rt))):Zt(i.POLYGON_OFFSET_FILL)}function Pn(P){P?St(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Ln(P){P===void 0&&(P=i.TEXTURE0+et-1),it!==P&&(i.activeTexture(P),it=P)}function U(P,Y,rt){rt===void 0&&(it===null?rt=i.TEXTURE0+et-1:rt=it);let ot=bt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},bt[rt]=ot),(ot.type!==P||ot.texture!==Y)&&(it!==rt&&(i.activeTexture(rt),it=rt),i.bindTexture(P,Y||Bt[P]),ot.type=P,ot.texture=Y)}function In(){const P=bt[it];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){le("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){le("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function j(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ct(P,Y){u[P]!==Y&&(i.pixelStorei(P,Y),u[P]=Y)}function dt(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function K(P){yt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function J(P,Y){let rt=l.get(Y);rt===void 0&&(rt=new WeakMap,l.set(Y,rt));let ot=rt.get(P);ot===void 0&&(ot=i.getUniformBlockIndex(Y,P.name),i.uniformBlockBinding(Y,ot,ot),rt.set(P,ot))}function lt(P,Y,rt){const gt=l.get(Y).get(P);c[gt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,rt),c[gt]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,bt={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,w=null,A=null,b=null,_=null,M=new Dt(0,0,0),L=0,C=!1,O=null,F=null,D=null,H=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Zt,bindFramebuffer:ke,getBoundFramebuffer:Gt,drawBuffers:pe,useProgram:we,setBlending:Le,setMaterial:Rn,setFlipSided:Ee,setCullFace:Gn,setLineWidth:Je,setPolygonOffset:bn,setScissorTest:Pn,activeTexture:Ln,bindTexture:U,unbindTexture:In,compressedTexImage2D:Te,compressedTexImage3D:Ae,texImage2D:z,texImage3D:st,pixelStorei:ct,getParameter:j,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:E,texStorage3D:v,texSubImage2D:ut,texSubImage3D:Ve,compressedTexSubImage2D:Ht,compressedTexSubImage3D:qt,scissor:dt,viewport:K,reset:Tt}}function Vv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):co("canvas")}function y(E,v,z){let st=1;const j=qt(E);if((j.width>z||j.height>z)&&(st=z/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const ct=Math.floor(st*j.width),dt=Math.floor(st*j.height);d===void 0&&(d=g(ct,dt));const K=v?g(ct,dt):d;return K.width=ct,K.height=dt,K.getContext("2d").drawImage(E,0,0,ct,dt),Xt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+dt+")."),K}else return"data"in E&&Xt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,z,st,j,ct=!1){if(E!==null){if(i[E]!==void 0)return i[E];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),z===i.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),v===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),z===i.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),z===i.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){const J=ct?oo:ae.getTransfer(j);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=J===ge?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),z===i.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(E,v){let z;return E?v===null||v===fi||v===Js?z=i.DEPTH24_STENCIL8:v===zn?z=i.DEPTH32F_STENCIL8:v===Gr&&(z=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fi||v===Js?z=i.DEPTH_COMPONENT24:v===zn?z=i.DEPTH_COMPONENT32F:v===Gr&&(z=i.DEPTH_COMPONENT16),z}function M(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ne&&E.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function L(E){const v=new WeakRef(E);n.get(E).__ref=v,p.add(v),x.register(E,v,v)}function C(E){const v=n.get(E).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function O(E){D(E.target)}function F(E){H(E.target)}function D(E){E.removeEventListener("dispose",O),C(E),et(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function H(E){E.removeEventListener("dispose",F),C(E),nt(E)}function G(){for(const E of p){const v=E.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):D(v))}p.clear(),u.clear()}function et(E){const v=n.get(E);if(v.__webglInit===void 0)return;const z=E.source,st=f.get(z);if(st){const j=st[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(E),Object.keys(st).length===0&&f.delete(z)}n.remove(E)}function W(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const z=E.source,st=f.get(z);delete st[v.__cacheKey],a.memory.textures--}function nt(E){const v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();const z=E.depthTexture;if(z&&z.renderTarget===E&&D(z),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ct=0;ct<v.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(v.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const st=E.textures;for(let j=0,ct=st.length;j<ct;j++){const dt=n.get(st[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(st[j])}n.remove(E)}let q=0;function it(){q=0}function bt(){return q}function Et(E){q=E}function ne(){const E=q;return E>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function Q(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function yt(E,v){const z=n.get(E);if(E.isVideoTexture&&Ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){const st=E.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(z,E,v);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function At(E,v){const z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Le(z,E,v);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function Bt(E,v){const z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Le(z,E,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function St(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){Rn(z,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}const Zt={[ti]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Ic]:i.MIRRORED_REPEAT},ke={[Ne]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[Rh]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Rm]:i.LINEAR_MIPMAP_NEAREST,[Ks]:i.LINEAR_MIPMAP_LINEAR},Gt={[Dm]:i.NEVER,[of]:i.ALWAYS,[Nm]:i.LESS,[rf]:i.LEQUAL,[Um]:i.EQUAL,[af]:i.GEQUAL,[Om]:i.GREATER,[km]:i.NOTEQUAL};function pe(E,v){let z=v.magFilter,st=v.minFilter;if(v.type===zn&&v.format!==Ci&&v.format!==bi&&t.has("OES_texture_float_linear")===!1&&((z!==Ne||st!==Ne&&st!==Do)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ne,st=st!==Ne&&st!==yn&&v.mipmaps.length>0?Do:Ne),i.texParameteri(E,i.TEXTURE_WRAP_S,Zt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Zt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Zt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ke[z]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ke[st]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ne||v.minFilter!==Rh&&v.minFilter!==Ks||v.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function we(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",O),L(v));const st=v.source;let j=f.get(st);j===void 0&&(j={},f.set(st,j));const ct=Q(v);if(ct!==E.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ct].usedTimes++;const dt=j[E.__cacheKey];dt!==void 0&&(j[E.__cacheKey].usedTimes--,dt.usedTimes===0&&W(v)),E.__cacheKey=ct,E.__webglTexture=j[ct].texture}return z}function ie(E,v,z){return Math.floor(Math.floor(E/z)/v)}function Ke(E,v,z,st){const ct=E.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,st,v.data);else{ct.sort((Tt,P)=>Tt.start-P.start);let dt=0;for(let Tt=1;Tt<ct.length;Tt++){const P=ct[dt],Y=ct[Tt],rt=P.start+P.count,ot=ie(Y.start,v.width,4),gt=ie(P.start,v.width,4);Y.start<=rt+1&&ot===gt&&ie(Y.start+Y.count-1,v.width,4)===ot?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++dt,ct[dt]=Y)}ct.length=dt+1;const K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Tt=0,P=ct.length;Tt<P;Tt++){const Y=ct[Tt],rt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),gt=rt%v.width,_t=Math.floor(rt/v.width),Vt=ot,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,gt,_t,Vt,at,z,st,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Le(E,v,z){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);const j=we(E,v),ct=v.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+z);const dt=n.get(ct);if(ct.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const at=ae.getPrimaries(ae.workingColorSpace),Kt=v.colorSpace===Gi?null:ae.getPrimaries(v.colorSpace),Nt=v.colorSpace===Gi||at===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=Ht(v,J);const lt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type);let P=b(v.internalFormat,lt,Tt,v.normalized,v.colorSpace,v.isVideoTexture);pe(st,v);let Y;const rt=v.mipmaps,ot=v.isVideoTexture!==!0,gt=dt.__version===void 0||j===!0,_t=ct.dataReady,Vt=M(v,J);if(v.isDepthTexture)P=_(v.format===bi,v.type),gt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,lt,Tt,null));else if(v.isDataTexture)if(rt.length>0){ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,rt[0].width,rt[0].height);for(let at=0,Kt=rt.length;at<Kt;at++)Y=rt[at],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,lt,Tt,Y.data):e.texImage2D(i.TEXTURE_2D,at,P,Y.width,Y.height,0,lt,Tt,Y.data);v.generateMipmaps=!1}else ot?(gt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,J.width,J.height),_t&&Ke(v,J,lt,Tt)):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,lt,Tt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,rt[0].width,rt[0].height,J.depth);for(let at=0,Kt=rt.length;at<Kt;at++)if(Y=rt[at],v.format!==hi)if(lt!==null)if(ot){if(_t)if(v.layerUpdates.size>0){const Nt=_u(Y.width,Y.height,v.format,v.type);for(const xt of v.layerUpdates){const Qt=Y.data.subarray(xt*Nt/Y.data.BYTES_PER_ELEMENT,(xt+1)*Nt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,xt,Y.width,Y.height,1,lt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,lt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,P,Y.width,Y.height,J.depth,0,Y.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,lt,Tt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,P,Y.width,Y.height,J.depth,0,lt,Tt,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,rt[0].width,rt[0].height);for(let at=0,Kt=rt.length;at<Kt;at++)Y=rt[at],v.format!==hi?lt!==null?ot?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,at,P,Y.width,Y.height,0,Y.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,lt,Tt,Y.data):e.texImage2D(i.TEXTURE_2D,at,P,Y.width,Y.height,0,lt,Tt,Y.data)}else if(v.isDataArrayTexture)if(ot){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,J.width,J.height,J.depth),_t)if(v.layerUpdates.size>0){const at=_u(J.width,J.height,v.format,v.type);for(const Kt of v.layerUpdates){const Nt=J.data.subarray(Kt*at/J.data.BYTES_PER_ELEMENT,(Kt+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,lt,Tt,Nt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,Tt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,lt,Tt,J.data);else if(v.isData3DTexture)ot?(gt&&e.texStorage3D(i.TEXTURE_3D,Vt,P,J.width,J.height,J.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,Tt,J.data)):e.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,lt,Tt,J.data);else if(v.isFramebufferTexture){if(gt)if(ot)e.texStorage2D(i.TEXTURE_2D,Vt,P,J.width,J.height);else{let at=J.width,Kt=J.height;for(let Nt=0;Nt<Vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,at,Kt,0,lt,Tt,null),at>>=1,Kt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),u.add(v),at.onpaint=Qt=>{const Fe=Qt.changedElements;for(const Hn of u)Fe.includes(Hn.image)&&(Hn.needsUpdate=!0)},at.requestPaint();return}let Kt;try{Kt=at.getElementImageDefaultSize(J)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;at.requestPaint();return}const Nt=Math.ceil(Kt.width),xt=Math.ceil(Kt.height);if(Nt===0||xt===0)return;(gt||E.__width!==Nt||E.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Nt,E.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Nt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&gt){const at=qt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,P,at.width,at.height)}for(let at=0,Kt=rt.length;at<Kt;at++)Y=rt[at],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,lt,Tt,Y):e.texImage2D(i.TEXTURE_2D,at,P,lt,Tt,Y);v.generateMipmaps=!1}else if(ot){if(gt){const at=qt(J);e.texStorage2D(i.TEXTURE_2D,Vt,P,at.width,at.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Tt,J)}else e.texImage2D(i.TEXTURE_2D,0,P,lt,Tt,J);T(v)&&v.mipmapsAutoUpdate===!0&&w(st),dt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Rn(E,v,z){if(v.image.length!==6)return;const st=we(E,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);const ct=n.get(j);if(j.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+z);const dt=ae.getPrimaries(ae.workingColorSpace),K=v.colorSpace===Gi?null:ae.getPrimaries(v.colorSpace),J=v.colorSpace===Gi||dt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const lt=v.isCompressedTexture||v.image[0].isCompressedTexture,Tt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let xt=0;xt<6;xt++)!lt&&!Tt?P[xt]=y(v.image[xt],!0,s.maxCubemapSize):P[xt]=Tt?v.image[xt].image:v.image[xt],P[xt]=Ht(v,P[xt]);const Y=P[0],rt=r.convert(v.format,v.colorSpace),ot=r.convert(v.type);let gt=b(v.internalFormat,rt,ot,v.normalized,v.colorSpace);const _t=v.isVideoTexture!==!0,Vt=ct.__version===void 0||st===!0,at=j.dataReady;let Kt=M(v,Y);pe(i.TEXTURE_CUBE_MAP,v);let Nt;if(v.isDepthTexture){if(gt=_(v.format===bi,v.type),Vt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,Y.width,Y.height,0,rt,ot,null)}else if(lt){_t&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,gt,Y.width,Y.height);for(let xt=0;xt<6;xt++){Nt=P[xt].mipmaps;for(let Qt=0;Qt<Nt.length;Qt++){const Fe=Nt[Qt];v.format!==hi?rt!==null?_t?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt,0,0,Fe.width,Fe.height,rt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt,gt,Fe.width,Fe.height,0,Fe.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt,0,0,Fe.width,Fe.height,rt,ot,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt,gt,Fe.width,Fe.height,0,rt,ot,Fe.data)}}}else{if(Nt=v.mipmaps,_t&&Vt){Nt.length>0&&Kt++;const xt=qt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,gt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,P[xt].width,P[xt].height,rt,ot,P[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,P[xt].width,P[xt].height,0,rt,ot,P[xt].data);for(let Qt=0;Qt<Nt.length;Qt++){const Hn=Nt[Qt].image[xt].image;_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt+1,0,0,Hn.width,Hn.height,rt,ot,Hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt+1,gt,Hn.width,Hn.height,0,rt,ot,Hn.data)}}else{_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt,ot,P[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,rt,ot,P[xt]);for(let Qt=0;Qt<Nt.length;Qt++){const Fe=Nt[Qt];_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt+1,0,0,rt,ot,Fe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Qt+1,gt,rt,ot,Fe.image[xt])}}}T(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ct.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ee(E,v,z,st,j,ct){const dt=r.convert(z.format,z.colorSpace),K=r.convert(z.type),J=b(z.internalFormat,dt,K,z.normalized,z.colorSpace),lt=n.get(v),Tt=n.get(z);if(Tt.__renderTarget=v,!lt.__hasExternalTextures){const P=Math.max(1,v.width>>ct),Y=Math.max(1,v.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,J,P,Y,v.depth,0,dt,K,null):e.texImage2D(j,ct,J,P,Y,0,dt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,Tt.__webglTexture,0,Ae(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,j,Tt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(E,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const st=v.depthTexture,j=st&&st.isDepthTexture?st.type:null,ct=_(v.stencilBuffer,j),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(v),ct,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,E)}else{const st=v.textures;for(let j=0;j<st.length;j++){const ct=st[j],dt=r.convert(ct.format,ct.colorSpace),K=r.convert(ct.type),J=b(ct.internalFormat,dt,K,ct.normalized,ct.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(v),J,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(E,v,z){const st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(v.depthTexture);j.__renderTarget=v;const ct=st?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),st?St(v.depthTexture,0):yt(v.depthTexture,0);const dt=j.__webglTexture,K=Ae(v),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,lt=v.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ci)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,dt,0);else if(v.depthTexture.format===bi)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(E){const v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const st=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=st}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)Je(v.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?Je(v.__webglFramebuffer[0],E,0):Je(v.__webglFramebuffer,E,0);else if(z){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),Gn(v.__webglDepthbuffer[st],E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Gn(v.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(E,v,z){const st=n.get(E);v!==void 0&&Ee(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&bn(E)}function Ln(E){const v=E.texture,z=n.get(E),st=n.get(v);E.addEventListener("dispose",F),L(E);const j=E.textures,ct=E.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,a.memory.textures++),ct){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[K][J]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(dt)for(let K=0,J=j.length;K<J;K++){const lt=n.get(j[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ut(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const J=j[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);const lt=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),P=b(J.internalFormat,lt,Tt,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),Y=Ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Gn(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),pe(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ee(z.__webglFramebuffer[K][J],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Ee(z.__webglFramebuffer[K],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let K=0,J=j.length;K<J;K++){const lt=j[K],Tt=n.get(lt);let P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Tt.__webglTexture),pe(P,lt),Ee(z.__webglFramebuffer,E,lt,i.COLOR_ATTACHMENT0+K,P,0),T(lt)&&w(P)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),pe(K,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ee(z.__webglFramebuffer[J],E,v,i.COLOR_ATTACHMENT0,K,J);else Ee(z.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,K,0);T(v)?w(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&bn(E)}function U(E){const v=E.textures;for(let z=0,st=v.length;z<st;z++){const j=v[z];if(T(j)&&j.mipmapsAutoUpdate===!0){const ct=A(E),dt=n.get(j).__webglTexture;e.bindTexture(ct,dt),w(ct),e.unbindTexture()}}}const In=[];function Te(E){if(E.samples>0){if(ut(E)===!1){const v=E.textures,z=E.width,st=E.height;let j=i.COLOR_BUFFER_BIT;const ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(E),K=v.length>1;if(K)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);const Tt=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,z,st,0,0,z,st,j,i.NEAREST),c===!0&&(In.length=0,In.push(i.COLOR_ATTACHMENT0+lt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&In.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,In))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);const Tt=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ae(E){return Math.min(s.maxSamples,E.samples)}function ut(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ve(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ht(E,v){const z=E.colorSpace,st=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ao&&z!==Gi&&(ae.getTransfer(z)===ge?(st!==hi||j!==Cn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",z)),v}function qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=it,this.getTextureUnits=bt,this.setTextureUnits=Et,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=Bt,this.setTextureCube=St,this.rebindTextures=Pn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ut,this.dispose=G}function Wv(i,t){function e(n,s=Gi){let r;const a=ae.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qd)return i.BYTE;if(n===jd)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===nf)return i.ALPHA;if(n===sf)return i.RGB;if(n===hi)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===$a||n===qa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Nc||n===Uc||n===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Fc||n===zc||n===Bc||n===Gc||n===io||n===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Fc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bc)return r.COMPRESSED_R11_EAC;if(n===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Wc||n===Xc||n===$c||n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===Qc||n===jc||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ol||n===so||n===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`;class qv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Sf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pi({vertexShader:Xv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yv extends _s{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new qv,g={},y=e.getContextAttributes();let T=null,w=null;const A=[],b=[],_=new mt;let M=null,L=null;const C=new kn;C.viewport=new be;const O=new kn;O.viewport=new be;const F=[C,O],D=new ng;let H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let yt=A[Q];return yt===void 0&&(yt=new Ho,A[Q]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Q){let yt=A[Q];return yt===void 0&&(yt=new Ho,A[Q]=yt),yt.getGripSpace()},this.getHand=function(Q){let yt=A[Q];return yt===void 0&&(yt=new Ho,A[Q]=yt),yt.getHandSpace()};function et(Q){const yt=b.indexOf(Q.inputSource);if(yt===-1)return;const At=A[yt];At!==void 0&&(At.update(Q.inputSource,Q.frame,l||a),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",nt);for(let Q=0;Q<A.length;Q++){const yt=b[Q];yt!==null&&(b[Q]=null,A[Q].disconnect(yt))}H=null,G=null,m.reset();for(const Q in g)delete g[Q];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,w=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",W),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Bt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?bi:Ci,Bt=y.stencil?Js:fi);const Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new di(d.textureWidth,d.textureHeight,{format:hi,type:Cn,depthTexture:new Qs(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new di(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Q){for(let yt=0;yt<Q.removed.length;yt++){const At=Q.removed[yt],Bt=b.indexOf(At);Bt>=0&&(b[Bt]=null,A[Bt].disconnect(At))}for(let yt=0;yt<Q.added.length;yt++){const At=Q.added[yt];let Bt=b.indexOf(At);if(Bt===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=b.length){b.push(At),Bt=Zt;break}else if(b[Zt]===null){b[Zt]=At,Bt=Zt;break}if(Bt===-1)break}const St=A[Bt];St&&St.connect(At)}}function q(Q,yt){yt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(yt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let yt=Q.near,At=Q.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),D.near=O.near=C.near=yt,D.far=O.far=C.far=At,(H!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,G=D.far),D.layers.mask=Q.layers.mask|6,C.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;const Bt=Q.parent,St=D.cameras;q(D,Bt);for(let Zt=0;Zt<St.length;Zt++)q(St[Zt],Bt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,D,Bt)};function it(Q,yt,At){At===null?Q.matrix.copy(yt.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(yt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(yt.projectionMatrix),Q.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Vr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Q){return g[Q]};let bt=null;function Et(Q,yt){if(h=yt.getViewerPose(l||a),p=yt,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Bt=!1;At.length!==D.cameras.length&&(D.cameras.length=0,Bt=!0);for(let Gt=0;Gt<At.length;Gt++){const pe=At[Gt];let we=null;if(f!==null)we=f.getViewport(pe);else{const Ke=u.getViewSubImage(d,pe);we=Ke.viewport,Gt===0&&(t.setRenderTargetTextures(w,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(w))}let ie=F[Gt];ie===void 0&&(ie=new kn,ie.layers.enable(Gt),ie.viewport=new be,F[Gt]=ie),ie.matrix.fromArray(pe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(pe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(we.x,we.y,we.width,we.height),Gt===0&&(D.matrix.copy(ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Bt===!0&&D.cameras.push(ie)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Gt=u.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){const pe=At[Gt].camera;if(pe){let we=g[pe];we||(we=new Sf,g[pe]=we);const ie=u.getCameraImage(pe);we.sourceTexture=ie}}}}for(let At=0;At<A.length;At++){const Bt=b[At],St=A[At];Bt!==null&&St!==void 0&&St.update(Bt,yt,l||a)}bt&&bt(Q,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}const ne=new Cf;ne.setAnimationLoop(Et),this.setAnimationLoop=function(Q){bt=Q},this.dispose=function(){}}}const Zv=new fe,zf=new Yt;zf.set(-1,0,0,0,1,0,0,0,1);function Kv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),T=y.envMap,w=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={};function a(y,T){const w=T.program;n.uniformBlockBinding(y,w,s[y.id])}function o(y,T){let w=s[y.id];w===void 0&&(p(y),w=c(y),s[y.id]=w,y.addEventListener("dispose",m));const A=T.program;n.updateUBOMapping(y,A);const b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function c(y){const T=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(y){const T=s[y.id],w=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,_=w.length;b<_;b++){const M=w[b];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)h(M[L],b,L,A);else h(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,w,A){if(d(y,T,w,A)===!0){const b=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let L=0;L<_.length;L++){const C=_[L],O=x(C,!0);u(C,y.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function d(y,T,w,A){const b=y.value,_=T+"_"+w;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);const M=A[_];let L=!1;for(let C=0;C<b.length;C++)f(b[C],M,C)===!0&&(L=!0);return L}return f(b,A,_)}function f(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{const A=T[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let w=0;const A=16;for(let _=0,M=T.length;_<M;_++){const L=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,O=L.length;C<O;C++){const F=L[C],D=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(T[_])||Array.isArray(F.value);let G=w;for(let W=0,nt=D.length;W<nt;W++){const q=D[W],it=x(q,H),bt=w%A,Et=bt%it.boundary,ne=bt+Et;w+=Et,ne!==0&&A-ne<it.storage&&(w+=A-ne),W===0&&(G=w),w+=it.storage}const et=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new et((w-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}const b=w%A;return b>0&&(w+=A-b),y.__size=w,y.__cache={},this}function x(y,T){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){const T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}const Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ri=null;function jv(){return ri===null&&(ri=new _f(Qv,16,16,ms,pi),ri.name="DFG_LUT",ri.minFilter=yn,ri.magFilter=yn,ri.wrapS=Zn,ri.wrapT=Zn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}class ty{constructor(t={}){const{canvas:e=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=f,m=new Set([Fl,kl,Ol]),g=new Set([Cn,fi,Gr,Js,Dl,Nl]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const _=[],M=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let O=!1,F=null,D=null,H=null,G=null;this._outputColorSpace=Oe;let et=0,W=0,nt=null,q=-1,it=null;const bt=new be,Et=new be;let ne=null;const Q=new Dt(0);let yt=0,At=e.width,Bt=e.height,St=1,Zt=null,ke=null;const Gt=new be(0,0,At,Bt),pe=new be(0,0,At,Bt);let we=!1;const ie=new Wr,Ke=new Xl;let Le=!1,Rn=!1;const Ee=new fe,Gn=new R,Je=new be,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pn=!1;function Ln(){return nt===null?St:1}let U=n;function In(S,I){return e.getContext(S,I)}let Te,Ae,ut,Ve,Ht,qt,E,v,z,st,j,ct,dt,K,J,lt,Tt,P,Y,rt,ot,gt,_t;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){const I="webgl2";if(U=In(I,S),U===null)throw In(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),le("WebGLRenderer: "+S.message),S}function Vt(){Te=new i1(U),Te.init(),ot=new Wv(U,Te),Ae=new $x(U,Te,t,ot),ut=new Hv(U,Te),Ae.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),D=U.createFramebuffer(),H=U.createFramebuffer(),G=U.createFramebuffer(),Ve=new a1(U),Ht=new Cv,qt=new Vv(U,Te,ut,Ht,Ae,ot,Ve),E=new n1(C),v=new sg(U),gt=new Wx(U,v),z=new s1(U,v,Ve,gt),st=new c1(U,z,v,gt,Ve),P=new o1(U,Ae,qt),J=new qx(Ht),j=new Av(C,E,Te,Ae,gt,J),ct=new Kv(C,Ht),dt=new Pv,K=new Ov(Te),Tt=new Vx(C,E,ut,st,p,c),lt=new Gv(C,st,Ae),_t=new Jv(U,Ve,Ae,ut),Y=new Xx(U,Te,Ve),rt=new r1(U,Te,Ve),Ve.programs=j.programs,C.capabilities=Ae,C.extensions=Te,C.properties=Ht,C.renderLists=dt,C.shadowMap=lt,C.state=ut,C.info=Ve}x!==Cn&&(L=new h1(x,e.width,e.height,o,s,r));const at=new Yv(C,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=Te.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Te.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(S){S===void 0||S===St||(St=S,this.setSize(At,Bt,!1))},this.getSize=function(S){return S.set(At,Bt)},this.setSize=function(S,I,X=!0){if(at.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=S,Bt=I,e.width=Math.floor(S*St),e.height=Math.floor(I*St),X===!0&&(e.style.width=S+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(At*St,Bt*St).floor()},this.setDrawingBufferSize=function(S,I,X){At=S,Bt=I,St=X,e.width=Math.floor(S*X),e.height=Math.floor(I*X),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(x===Cn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(bt)},this.getViewport=function(S){return S.copy(Gt)},this.setViewport=function(S,I,X,B){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,I,X,B),ut.viewport(bt.copy(Gt).multiplyScalar(Ln()).round())},this.getScissor=function(S){return S.copy(pe)},this.setScissor=function(S,I,X,B){S.isVector4?pe.set(S.x,S.y,S.z,S.w):pe.set(S,I,X,B),ut.scissor(Et.copy(pe).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(S){ut.setScissorTest(we=S)},this.setOpaqueSort=function(S){Zt=S},this.setTransparentSort=function(S){ke=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,X=!0){let B=0;if(S){let V=!1;if(nt!==null){const ft=nt.texture.format;V=m.has(ft)}if(V){const ft=nt.texture.type,Ct=g.has(ft),pt=Tt.getClearColor(),Mt=Tt.getClearAlpha(),Ft=pt.r,$t=pt.g,se=pt.b;Ct?(y[0]=Ft,y[1]=$t,y[2]=se,y[3]=Mt,U.clearBufferuiv(U.COLOR,0,y)):(T[0]=Ft,T[1]=$t,T[2]=se,T[3]=Mt,U.clearBufferiv(U.COLOR,0,T))}else B|=U.COLOR_BUFFER_BIT}I&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),L!==null&&L.dispose(),Tt.dispose(),dt.dispose(),K.dispose(),qt.dispose(),Ht.dispose(),E.dispose(),st.dispose(),z.dispose(),gt.dispose(),_t.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",ph),at.removeEventListener("sessionend",mh),ji.stop()};function Kt(S){S.preventDefault(),lo("WebGLRenderer: Context Lost."),O=!0}function Nt(){lo("WebGLRenderer: Context Restored."),O=!1;const S=Ve.autoReset,I=lt.enabled,X=lt.autoUpdate,B=lt.needsUpdate,V=lt.type;Vt(),Ve.autoReset=S,lt.enabled=I,lt.autoUpdate=X,lt.needsUpdate=B,lt.type=V}function xt(S){le("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qt(S){const I=S.target;I.removeEventListener("dispose",Qt),Fe(I)}function Fe(S){Hn(S),Ht.remove(S)}function Hn(S){const I=Ht.get(S).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,X,B,V,ft){I===null&&(I=bn);const Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Kp(S,I,X,B,V);ut.setMaterial(B,Ct);let Mt=X.index,Ft=1;if(B.wireframe===!0){if(Mt=z.getWireframeAttribute(X),Mt===void 0)return;Ft=2}const $t=X.drawRange,se=X.attributes.position;let It=$t.start*Ft,ee=($t.start+$t.count)*Ft;ft!==null&&(It=Math.max(It,ft.start*Ft),ee=Math.min(ee,(ft.start+ft.count)*Ft)),Mt!==null?(It=Math.max(It,0),ee=Math.min(ee,Mt.count)):se!=null&&(It=Math.max(It,0),ee=Math.min(ee,se.count));const Ie=ee-It;if(Ie<0||Ie===1/0)return;gt.setup(V,B,pt,X,Mt);let Se,xe=Y;if(Mt!==null&&(Se=v.get(Mt),xe=rt,xe.setIndex(Se)),V.isMesh)B.wireframe===!0?(ut.setLineWidth(B.wireframeLinewidth*Ln()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(V.isLine){let rn=B.linewidth;rn===void 0&&(rn=1),ut.setLineWidth(rn*Ln()),V.isLineSegments?xe.setMode(U.LINES):V.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else V.isPoints?xe.setMode(U.POINTS):V.isSprite&&xe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const rn=V._multiDrawStarts,Rt=V._multiDrawCounts,pn=V._multiDrawCount,he=Mt?v.get(Mt).bytesPerElement:1,ts=Ht.get(B).currentProgram.getUniforms();for(let an=0;an<pn;an++)ts.setValue(U,"_gl_DrawID",an),xe.render(rn[an]/he,Rt[an])}else if(V.isInstancedMesh)xe.renderInstances(It,Ie,V.count);else if(X.isInstancedBufferGeometry){const rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,rn);xe.renderInstances(It,Ie,Rt)}else xe.render(It,Ie)};function fh(S,I,X,B){F!==null&&S.isNodeMaterial&&F.setObject(B,S),Le===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===en&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,ar(S,I,B),S.side=fs,S.needsUpdate=!0,ar(S,I,B),S.side=en):ar(S,I,B)}this.compile=function(S,I,X=null){X===null&&(X=S),F!==null&&F.renderStart(S,I,X),b=K.get(X),b.init(I),M.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Rn=this.localClippingEnabled,Le=J.init(this.clippingPlanes,Rn),Le===!0&&J.setGlobalState(this.clippingPlanes,I),F!==null&&lt.render(b.state.shadowsArray,X,I);const B=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ft=V.material;if(ft)if(Array.isArray(ft))for(let Ct=0;Ct<ft.length;Ct++){const pt=ft[Ct];fh(pt,X,I,V),B.add(pt)}else fh(ft,X,I,V),B.add(ft)}),b=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(S,I,X=null){const B=this.compile(S,I,X);return new Promise(V=>{function ft(){if(B.forEach(function(Ct){const Mt=Ht.get(Ct).currentProgram;(Mt===void 0||Mt.isReady())&&B.delete(Ct)}),B.size===0){V(S);return}setTimeout(ft,10)}Te.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Po=null;function Yp(S){Po&&Po(S)}function ph(){ji.stop()}function mh(){ji.start()}const ji=new Cf;ji.setAnimationLoop(Yp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(S){Po=S,at.setAnimationLoop(S),S===null?ji.stop():ji.start()},at.addEventListener("sessionstart",ph),at.addEventListener("sessionend",mh),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(S,I);const X=at.enabled===!0&&at.isPresenting===!0,B=L!==null&&(nt===null||X)&&L.begin(C,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,I,nt),b=K.get(S,M.length),b.init(I),b.state.textureUnits=qt.getTextureUnits(),M.push(b),Ee.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ke.setFromArrayCamera(I):ie.setFromProjectionMatrix(Ee,Kn,I.reversedDepth),Rn=this.localClippingEnabled,Le=J.init(this.clippingPlanes,Rn),A=dt.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Ct=C.xr.getDepthSensingMesh();Ct!==null&&Lo(Ct,I,-1/0,C.sortObjects)}Lo(S,I,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Zt,ke),Pn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pn&&Tt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Le===!0&&J.beginShadows();const V=b.state.shadowsArray;if(lt.render(V,S,I),Le===!0&&J.endShadows(),(B&&L.hasRenderPass())===!1){const Ct=A.opaque,pt=A.transmissive;if(b.setupLights(),I.isArrayCamera){const Mt=I.cameras;if(pt.length>0)for(let Ft=0,$t=Mt.length;Ft<$t;Ft++){const se=Mt[Ft];_h(Ct,pt,S,se)}Pn&&Tt.render(S);for(let Ft=0,$t=Mt.length;Ft<$t;Ft++){const se=Mt[Ft];gh(A,S,se,se.viewport)}}else pt.length>0&&_h(Ct,pt,S,I),Pn&&Tt.render(S),gh(A,S,I)}nt!==null&&W===0&&(qt.updateMultisampleRenderTarget(nt),qt.updateRenderTargetMipmap(nt)),B&&L.end(C),S.isScene===!0&&S.onAfterRender(C,S,I),gt.resetDefaultState(),q=-1,it=null,M.pop(),M.length>0?(b=M[M.length-1],qt.setTextureUnits(b.state.textureUnits),Le===!0&&J.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function Lo(S,I,X,B){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){const Ct=I.isArrayCamera?Ke:ie;if(!S.frustumCulled||S.intersectsFrustum(Ct)){B&&Je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);const pt=st.update(S),Mt=S.material;Mt.visible&&A.push(S,pt,Mt,X,Je.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){const Ct=I.isArrayCamera?Ke:ie;if(!S.frustumCulled||S.intersectsFrustum(Ct)){const pt=st.update(S),Mt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Je.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Je.copy(pt.boundingSphere.center)),Je.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(Mt)){const Ft=pt.groups;for(let $t=0,se=Ft.length;$t<se;$t++){const It=Ft[$t],ee=Mt[It.materialIndex];ee&&ee.visible&&A.push(S,pt,ee,X,Je.z,It,I)}}else Mt.visible&&A.push(S,pt,Mt,X,Je.z,null,I)}}}const ft=S.children;for(let Ct=0,pt=ft.length;Ct<pt;Ct++)Lo(ft[Ct],I,X,B)}function gh(S,I,X,B){const{opaque:V,transmissive:ft,transparent:Ct}=S;b.setupLightsView(X),Le===!0&&J.setGlobalState(C.clippingPlanes,X),B&&ut.viewport(bt.copy(B)),V.length>0&&ta(V,I,X),ft.length>0&&ta(ft,I,X),Ct.length>0&&ta(Ct,I,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function _h(S,I,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){const It=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new di(1,1,{generateMipmaps:!0,type:It?pi:Cn,minFilter:Ks,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const ft=b.state.transmissionRenderTarget[B.id],Ct=B.viewport||bt;ft.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);const pt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(Q),yt=C.getClearAlpha(),yt<1&&C.setClearColor(16777215,.5),C.clear(),Pn&&Tt.render(X);const $t=C.toneMapping;C.toneMapping=Ti;const se=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),Le===!0&&J.setGlobalState(C.clippingPlanes,B),ta(S,X,B),qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft),Te.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ee=0,Ie=I.length;ee<Ie;ee++){const Se=I[ee],{object:xe,geometry:rn,material:Rt,group:pn}=Se;if(Rt.side===en&&xe.layers.test(B.layers)){const he=Rt.side;Rt.side=hn,Rt.needsUpdate=!0,xh(xe,X,B,rn,Rt,pn),Rt.side=he,Rt.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,Mt,Ft),C.setClearColor(Q,yt),se!==void 0&&(B.viewport=se),C.toneMapping=$t}function ta(S,I,X){const B=I.isScene===!0?I.overrideMaterial:null;for(let V=0,ft=S.length;V<ft;V++){const Ct=S[V],{object:pt,geometry:Mt,group:Ft}=Ct;let $t=Ct.material;$t.allowOverride===!0&&B!==null&&($t=B),pt.layers.test(X.layers)&&xh(pt,I,X,Mt,$t,Ft)}}function xh(S,I,X,B,V,ft){F!==null&&V.isNodeMaterial&&F.setObject(S,V),S.onBeforeRender(C,I,X,B,V,ft),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,I,X,B,S,ft),V.transparent===!0&&V.side===en&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,C.renderBufferDirect(X,I,B,V,S,ft),V.side=fs,V.needsUpdate=!0,C.renderBufferDirect(X,I,B,V,S,ft),V.side=en):C.renderBufferDirect(X,I,B,V,S,ft),S.onAfterRender(C,I,X,B,V,ft)}function vh(S){let I=0;for(const X of S)X.texture!==null&&I++;return I}function ar(S,I,X){I.isScene!==!0&&(I=bn);const B=Ht.get(S),V=b.state.lights,ft=b.state.shadowsArray,Ct=V.state.version,pt=j.getParameters(S,V.state,ft,I,X,b.state.lightProbeGridArray),Mt=j.getProgramCacheKey(pt);let Ft=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;const $t=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=E.get(S.envMap||B.environment,$t),B.envMapRotation=B.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",Qt),Ft=new Map,B.programs=Ft,B.programVariants=new Map);let se=Ft.get(Mt);if(se!==void 0){if(B.currentProgram===se&&B.lightsStateVersion===Ct)return Sh(S,pt),se}else pt.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,X,pt),S.onBeforeCompile(pt,C),se=j.acquireProgram(pt,Mt),Ft.set(Mt,se),B.uniforms=pt.uniforms;const It=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=J.uniform),Sh(S,pt),B.needsLights=Qp(S),B.lightsStateVersion=Ct,B.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.sunLights.value=V.state.sun,It.sunLightShadows.value=V.state.sunShadow,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.sunShadowMatrix.value=V.state.sunShadowMatrix,It.sunShadowCascade.value=V.state.sunShadowCascade,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=vh(b.state.lightProbeGridArray),B.currentProgram=se,B.uniformsList=null,se}function Zp(S,I,X,B,V){const ft=Ht.get(S),Ct=ft.currentProgram.id+","+B+","+V;let pt=ft.programVariants.get(Ct);return pt===void 0?(pt=ar(S,I,X),ft.programVariants.set(Ct,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=V),pt}function yh(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Ya.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Sh(S,I){const X=Ht.get(S);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Kp(S,I,X,B,V){I.isScene!==!0&&(I=bn),qt.resetTextureUnits();const ft=I.fog,Ct=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,pt=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ae.workingColorSpace,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ft=E.get(B.envMap||Ct,Mt),$t=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),It=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,Ie=!!X.morphAttributes.color;let Se=Ti;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Se=C.toneMapping);const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rn=xe!==void 0?xe.length:0,Rt=Ht.get(B),pn=b.state.lights;if(Le===!0&&(Rn===!0||S!==it)){const Me=S===it&&B.id===q;J.setState(B,S,Me)}let he=!1,ts=!1;B.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==pn.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Ft||B.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==J.numPlanes||Rt.numIntersection!==J.numIntersection)||Rt.vertexAlphas!==$t||Rt.vertexTangents!==se||Rt.morphTargets!==It||Rt.morphNormals!==ee||Rt.morphColors!==Ie||Rt.morphTargetsCount!==rn||Rt.numLightProbeGrids!==vh(b.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==Se)&&(ts=!0):(he=!0,Rt.__version=B.version);let an=Rt.currentProgram;(he===!0||ts===!0)&&(an=ts===!0?Zp(B,I,V,pt,Se):ar(B,I,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,an,Rt));let ea=!1,Di=!1,es=!1;const ce=an.getUniforms(),qe=Rt.uniforms;if(ut.useProgram(an.program)&&(ea=!0,Di=!0,es=!0),B.id!==q&&(q=B.id,Di=!0),ea||it!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ce.setValue(U,"projectionMatrix",S.projectionMatrix),ce.setValue(U,"viewMatrix",S.matrixWorldInverse);const We=ce.map.cameraPosition;We!==void 0&&We.setValue(U,Gn.setFromMatrixPosition(S.matrixWorld)),Ae.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ce.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),it!==S&&(it=S,Di=!0,es=!0)}if(Rt.needsLights&&(pn.state.sunShadowMap.length>0&&ce.setValue(U,"sunShadowMap",pn.state.sunShadowMap,qt),pn.state.directionalShadowMap.length>0&&ce.setValue(U,"directionalShadowMap",pn.state.directionalShadowMap,qt),pn.state.spotShadowMap.length>0&&ce.setValue(U,"spotShadowMap",pn.state.spotShadowMap,qt),pn.state.pointShadowMap.length>0&&ce.setValue(U,"pointShadowMap",pn.state.pointShadowMap,qt)),V.isSkinnedMesh){ce.setOptional(U,V,"bindMatrix"),ce.setOptional(U,V,"bindMatrixInverse");const Me=V.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ce.setValue(U,"boneTexture",Me.boneTexture,qt))}V.isBatchedMesh&&(ce.setOptional(U,V,"batchingTexture"),ce.setValue(U,"batchingTexture",V._matricesTexture,qt),ce.setOptional(U,V,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",V._indirectTexture,qt),ce.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",V._colorsTexture,qt));const Vn=X.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&P.update(V,X,an),(Di||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ce.setValue(U,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(qe.envMapIntensity.value=I.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=jv()),Di){if(ce.setValue(U,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&Jp(qe,es),ft&&B.fog===!0&&ct.refreshFogUniforms(qe,ft),ct.refreshMaterialUniforms(qe,B,St,Bt,b.state.transmissionRenderTarget[S.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){const Me=w;let We=0;for(const ni of b.state.lightProbeGridArray)ni.texture!==null&&(Me.textures[We]=ni.texture,Me.min[We]=ni.boundingBox.min,Me.max[We]=ni.boundingBox.max,Me.resolution[We]=ni.resolution,Me.intensity[We]=ni.intensity,We++);for(const ni in Me)Me[ni].length=We;qe.probesSH.value=Me.textures,qe.probesMin.value=Me.min,qe.probesMax.value=Me.max,qe.probesResolution.value=Me.resolution,qe.probesIntensity.value=Me.intensity}Ya.upload(U,yh(Rt),qe,qt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ya.upload(U,yh(Rt),qe,qt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ce.setValue(U,"center",V.center),ce.setValue(U,"modelViewMatrix",V.modelViewMatrix),ce.setValue(U,"normalMatrix",V.normalMatrix),ce.setValue(U,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const Me=B.uniformsGroups;for(let We=0,ni=Me.length;We<ni;We++){const bh=Me[We];_t.update(bh,an),_t.bind(bh,an)}}return an}function Jp(S,I){S.ambientLightColor.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Qp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,I,X){const B=Ht.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ht.get(S.texture).__webglTexture=I,Ht.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const X=Ht.get(S);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,X=0){nt=S,et=I,W=X;let B=null,V=!1,ft=!1;if(S){const pt=Ht.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),bt.copy(S.viewport),Et.copy(S.scissor),ne=S.scissorTest,ut.viewport(bt),ut.scissor(Et),ut.setScissorTest(ne),q=-1;return}else if(pt.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(pt.__hasExternalTextures)qt.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const $t=S.depthTexture;if(pt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}const Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);const Ft=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[I])?B=Ft[I][X]:B=Ft[I],V=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?B=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[X]:B=Ft,bt.copy(S.viewport),Et.copy(S.scissor),ne=S.scissorTest}else bt.copy(Gt).multiplyScalar(St).round(),Et.copy(pe).multiplyScalar(St).round(),ne=we;if(X!==0&&(B=D),ut.bindFramebuffer(U.FRAMEBUFFER,B)&&ut.drawBuffers(S,B),ut.viewport(bt),ut.scissor(Et),ut.setScissorTest(ne),V){const pt=Ht.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,X)}else if(ft){const pt=I;for(let Mt=0;Mt<S.textures.length;Mt++){const Ft=Ht.get(S.textures[Mt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Mt,Ft.__webglTexture,X,pt)}}else if(S!==null&&X!==0){const pt=Ht.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,X)}q=-1};function Mh(S){const I=Ht.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=Ae.textureFormatReadable(S.format),I.__typeReadable=Ae.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,X,B,V,ft,Ct,pt=0){if(!(S&&S.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){const Ft=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Mt);try{const $t=S.textures[pt],se=$t.format,It=$t.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);const ee=Mh($t);if(ee.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-B&&X>=0&&X<=S.height-V&&U.readPixels(I,X,B,V,ot.convert(se),ot.convert(It),ft)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,I,X,B,V,ft,Ct,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(I>=0&&I<=S.width-B&&X>=0&&X<=S.height-V){const Ft=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Mt);const $t=S.textures[pt],se=$t.format,It=$t.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);const ee=Mh($t);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(I,X,B,V,ot.convert(se),ot.convert(It),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);const Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bm(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ie),U.deleteSync(Se),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,X=0){const B=Math.pow(2,-X),V=Math.floor(S.image.width*B),ft=Math.floor(S.image.height*B),Ct=I!==null?I.x:0,pt=I!==null?I.y:0;qt.setTexture2D(S,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ct,pt,V,ft),ut.unbindTexture()},this.copyTextureToTexture=function(S,I,X=null,B=null,V=0,ft=0){let Ct,pt,Mt,Ft,$t,se,It,ee,Ie;const Se=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(X!==null)Ct=X.max.x-X.min.x,pt=X.max.y-X.min.y,Mt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,$t=X.min.y,se=X.isBox3?X.min.z:0;else{const ce=Math.pow(2,-V);Ct=Math.floor(S.width*ce),pt=Math.floor(S.height*ce),S.isDataArrayTexture?Mt=Se.depth:S.isData3DTexture?Mt=Math.floor(Se.depth*ce):Mt=1,Ft=0,$t=0,se=0}B!==null?(It=B.x,ee=B.y,Ie=B.z):(It=0,ee=0,Ie=0);const xe=ot.convert(I.format),rn=ot.convert(I.type);let Rt;I.isData3DTexture?(qt.setTexture3D(I,0),Rt=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(qt.setTexture2DArray(I,0),Rt=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(I,0),Rt=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const pn=ut.getParameter(U.UNPACK_ROW_LENGTH),he=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=ut.getParameter(U.UNPACK_SKIP_PIXELS),an=ut.getParameter(U.UNPACK_SKIP_ROWS),ea=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),ut.pixelStorei(U.UNPACK_SKIP_ROWS,$t),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,se);const Di=S.isDataArrayTexture||S.isData3DTexture,es=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const ce=Ht.get(S),qe=Ht.get(I),Vn=Ht.get(ce.__renderTarget),Me=Ht.get(qe.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let We=0;We<Mt;We++)Di&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(S).__webglTexture,V,se+We),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(I).__webglTexture,ft,Ie+We)),U.blitFramebuffer(Ft,$t,Ft+Ct,$t+pt,It,ee,It+Ct,ee+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ht.has(S)){const ce=Ht.get(S),qe=Ht.get(I);ut.bindFramebuffer(U.READ_FRAMEBUFFER,H),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Vn=0;Vn<Mt;Vn++)Di?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.__webglTexture,V,se+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,V),es?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.__webglTexture,ft,Ie+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qe.__webglTexture,ft),V!==0?U.blitFramebuffer(Ft,$t,Ft+Ct,$t+pt,It,ee,It+Ct,ee+pt,U.COLOR_BUFFER_BIT,U.NEAREST):es?U.copyTexSubImage3D(Rt,ft,It,ee,Ie+Vn,Ft,$t,Ct,pt):U.copyTexSubImage2D(Rt,ft,It,ee,Ft,$t,Ct,pt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else es?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Rt,ft,It,ee,Ie,Ct,pt,Mt,xe,rn,Se.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,ft,It,ee,Ie,Se.width,Se.height,Mt,xe,Se.data):U.texSubImage3D(Rt,ft,It,ee,Ie,Ct,pt,Mt,xe,rn,Se):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,It,ee,Ct,pt,xe,rn,Se.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,It,ee,Se.width,Se.height,xe,Se.data):U.texSubImage2D(U.TEXTURE_2D,ft,It,ee,Ct,pt,xe,rn,Se);ut.pixelStorei(U.UNPACK_ROW_LENGTH,pn),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),ut.pixelStorei(U.UNPACK_SKIP_ROWS,an),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,ea),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),ut.unbindTexture()},this.initRenderTarget=function(S){Ht.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){et=0,W=0,nt=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const yr=new R;function Un(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;yr.copy(t),yr[n]=0,yr.normalize();const l=.5*a/(a+o),h=1-yr.angleTo(i)/c;return Math.sign(yr[e])===1?h*l:o/(a+o)+l+l*(1-h)}class Li extends ${constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new R,l=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new R,m=.5/a;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=Un(x,l,"z","y",r,n),f[y+1]=1-Un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-Un(x,l,"z","y",r,n),f[y+1]=1-Un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-Un(x,l,"x","z",r,t),f[y+1]=Un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Un(x,l,"x","z",r,t),f[y+1]=1-Un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Un(x,l,"x","y",r,t),f[y+1]=1-Un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=Un(x,l,"x","y",r,t),f[y+1]=1-Un(x,l,"y","x",r,e);break}}static fromJSON(t){return new Li(t.width,t.height,t.depth,t.segments,t.radius)}}function Ye(i,t){const e=i.replace("#",""),n=Number.parseInt(e,16),s=Math.max(0,Math.min(255,(n>>16&255)+t)),r=Math.max(0,Math.min(255,(n>>8&255)+t)),a=Math.max(0,Math.min(255,(n&255)+t));return`rgb(${s}, ${r}, ${a})`}function ey(i,t=4){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.fillStyle=i,s.fillRect(0,0,128,128);const r=128/t,a=r*.28;for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=l*r+r/2,u=c*r+r/2;s.beginPath(),s.fillStyle=Ye(i,-28),s.arc(h+1.2,u+1.6,a,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=Ye(i,26),s.arc(h-.6,u-.8,a*.72,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=Ye(i,8),s.arc(h,u,a*.42,0,Math.PI*2),s.fill()}const o=new Ji(n);return o.wrapS=ti,o.wrapT=ti,o.colorSpace=Oe,o.anisotropy=4,o}const zu=new Map,Bu=new Map,Gu=new Map;function To(i){const t=new Ji(i);return t.colorSpace=Oe,t.anisotropy=8,t.wrapS=Zn,t.wrapT=Zn,t}function Tn(i,t,e,n,s){i.fillStyle="#111111",i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fill()}function ny(i="smile"){const t=zu.get(i);if(t)return t;const e=document.createElement("canvas");e.width=1024,e.height=1024;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");switch(n.clearRect(0,0,1024,1024),n.scale(2,2),n.lineCap="round",n.lineJoin="round",i){case"smile":Tn(n,198,196,12,26),Tn(n,314,196,12,26),n.strokeStyle="#111111",n.lineWidth=13,n.beginPath(),n.moveTo(198,292),n.quadraticCurveTo(256,352,314,292),n.stroke();break;case"checkit":n.strokeStyle="#111111",n.lineWidth=14,n.beginPath(),n.moveTo(150,168),n.lineTo(214,186),n.stroke(),Tn(n,186,214,18,34),Tn(n,326,214,18,34),n.lineWidth=16,n.beginPath(),n.arc(268,276,58,.12*Math.PI,.72*Math.PI),n.stroke();break;case"chill":n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(146,176),n.lineTo(214,196),n.moveTo(366,176),n.lineTo(298,196),n.stroke(),Tn(n,180,220,24,34),Tn(n,332,220,24,34),n.lineWidth=18,n.beginPath(),n.arc(256,268,62,.2*Math.PI,.8*Math.PI),n.stroke();break;case"winning":Tn(n,178,200,24,42),Tn(n,334,200,24,42),n.fillStyle="#111111",n.beginPath(),n.moveTo(168,292),n.quadraticCurveTo(256,392,344,292),n.closePath(),n.fill(),n.fillStyle="#ffffff",n.fillRect(188,292,136,22);break;case"superhappy":Tn(n,176,204,28,46),Tn(n,336,204,28,46),n.strokeStyle="#111111",n.lineWidth=22,n.beginPath(),n.arc(256,246,100,.14*Math.PI,.86*Math.PI),n.stroke();break;case"tongue":Tn(n,178,208,26,46),n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(306,214),n.quadraticCurveTo(334,192,362,214),n.stroke(),n.lineWidth=18,n.beginPath(),n.arc(250,262,70,.18*Math.PI,.82*Math.PI),n.stroke(),n.fillStyle="#e53935",n.beginPath(),n.ellipse(292,332,24,38,.15,0,Math.PI*2),n.fill();break;case"shades":n.fillStyle="#111111",n.beginPath(),n.ellipse(176,214,58,34,0,0,Math.PI*2),n.ellipse(336,214,58,34,0,0,Math.PI*2),n.fill(),n.fillRect(230,204,52,14),n.strokeStyle="#111111",n.lineWidth=18,n.beginPath(),n.arc(256,268,68,.2*Math.PI,.8*Math.PI),n.stroke();break;case"angry":case"furious":case"rage":if(n.strokeStyle="#111111",n.lineWidth=i==="angry"?18:24,n.beginPath(),n.moveTo(124,156),n.lineTo(222,206),n.moveTo(388,156),n.lineTo(290,206),n.stroke(),Tn(n,184,232,24,32),Tn(n,328,232,24,32),i==="furious"){n.fillStyle="#111111",n.fillRect(184,318,144,28),n.fillStyle="#ffffff";for(let r=0;r<5;r++)n.fillRect(192+r*28,318,16,28)}else n.strokeStyle="#111111",n.lineWidth=20,n.beginPath(),n.arc(256,372,70,1.18*Math.PI,1.82*Math.PI),n.stroke(),i==="rage"&&(n.fillStyle="#111111",n.beginPath(),n.ellipse(256,338,46,32,0,0,Math.PI*2),n.fill());break;default:{const r=i;throw new Error(`Unhandled face ${r}`)}}const s=To(e);return zu.set(i,s),s}function tn(i){return`#${i.toString(16).padStart(6,"0")}`}function iy(i,t){const e=tn(t);i.fillStyle=e,i.fillRect(0,0,512,512);for(let s=0;s<512;s+=3)for(let r=0;r<512;r+=3){const a=(r*11+s*19)%21-10;i.fillStyle=Ye(e,a),i.fillRect(r,s,3,3)}i.fillStyle="rgba(36, 72, 109, 0.18)";for(let s=0;s<80;s++){const r=s*47%512,a=s*83%512;i.fillRect(r,a,5,3)}const n=i.createLinearGradient(0,0,512,512);n.addColorStop(0,"rgba(255,255,255,0.08)"),n.addColorStop(.55,"rgba(0,0,0,0.05)"),n.addColorStop(1,"rgba(20,40,70,0.12)"),i.fillStyle=n,i.fillRect(0,0,512,512)}function sy(){const i=document.createElement("canvas");i.width=1024,i.height=1024;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.clearRect(0,0,1024,1024),t.scale(2,2),t.save(),t.translate(256,236),t.rotate(-.72),t.scale(1.42,1.42),t.fillStyle="#b56a22",t.beginPath(),t.moveTo(-18,-168),t.quadraticCurveTo(78,-150,92,-78),t.lineTo(18,150),t.quadraticCurveTo(-8,168,-36,142),t.lineTo(-78,-70),t.quadraticCurveTo(-86,-148,-18,-168),t.closePath(),t.fill(),t.fillStyle="#d4922e",t.beginPath(),t.moveTo(-8,-148),t.quadraticCurveTo(62,-132,72,-74),t.lineTo(10,128),t.quadraticCurveTo(-6,140,-24,118),t.lineTo(-58,-62),t.quadraticCurveTo(-64,-130,-8,-148),t.closePath(),t.fill(),t.fillStyle="#f2cc62",t.beginPath(),t.moveTo(-4,-118),t.quadraticCurveTo(48,-104,54,-58),t.lineTo(6,108),t.quadraticCurveTo(-4,116,-16,98),t.lineTo(-42,-48),t.quadraticCurveTo(-46,-104,-4,-118),t.closePath(),t.fill(),t.fillStyle="#c62828";const e=[[8,-62,16],[-18,-18,14],[16,8,15],[-8,42,13],[10,72,12]];t.fillStyle="#6aa84f";for(const[n,s]of[[-6,-36],[12,-8],[-14,22],[4,54]])t.beginPath(),t.ellipse(n,s,3.2,2.2,.4,0,Math.PI*2),t.fill();t.fillStyle="#c62828";for(const[n,s,r]of e)t.beginPath(),t.ellipse(n,s,r,r*.82,.3,0,Math.PI*2),t.fill();return t.restore(),t.fillStyle="#f0c14a",t.beginPath(),t.moveTo(168,318),t.quadraticCurveTo(150,372,176,404),t.quadraticCurveTo(196,368,188,322),t.closePath(),t.fill(),t.beginPath(),t.moveTo(214,338),t.quadraticCurveTo(206,392,232,424),t.quadraticCurveTo(248,384,236,340),t.closePath(),t.fill(),t.beginPath(),t.moveTo(252,328),t.quadraticCurveTo(258,378,244,408),t.quadraticCurveTo(232,372,238,330),t.closePath(),t.fill(),To(i)}function ry(i,t,e,n,s){i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+r*Math.PI/5,o=r%2===0?n:s,c=t+Math.cos(a)*o,l=e+Math.sin(a)*o;r===0?i.moveTo(c,l):i.lineTo(c,l)}i.closePath(),i.fill()}function ay(i,t,e){const n=`${i}:${t}:${e}`,s=Bu.get(n);if(s)return s;const r=document.createElement("canvas");r.width=1024,r.height=1024;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");a.scale(2,2),a.fillStyle=tn(t),a.fillRect(0,0,512,512);const o=tn(e);switch(i){case"tee":a.fillStyle=o,a.fillRect(0,0,512,54),a.beginPath(),a.moveTo(176,54),a.quadraticCurveTo(256,118,336,54),a.lineTo(336,78),a.quadraticCurveTo(256,142,176,78),a.closePath(),a.fill(),a.fillRect(0,468,512,44);break;case"hoodie":a.fillStyle=Ye(tn(t),-18),a.beginPath(),a.moveTo(150,0),a.quadraticCurveTo(256,150,362,0),a.lineTo(362,70),a.quadraticCurveTo(256,188,150,70),a.closePath(),a.fill(),a.strokeStyle=o,a.lineWidth=10,a.beginPath(),a.moveTo(214,78),a.lineTo(206,168),a.moveTo(298,78),a.lineTo(306,168),a.stroke(),a.fillStyle=o,a.beginPath(),a.arc(206,176,10,0,Math.PI*2),a.arc(306,176,10,0,Math.PI*2),a.fill(),a.fillStyle="rgba(0,0,0,0.2)",a.fillRect(118,318,276,118),a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=8,a.strokeRect(118,318,276,118);break;case"denim":case"bacon":{const l=i==="bacon"?"#4a4f57":tn(t);a.fillStyle=l,a.fillRect(0,0,512,512),a.fillStyle=i==="bacon"?"#6d7c88":"#f5f5f5",a.fillRect(188,64,136,372),i==="bacon"&&(a.fillStyle="#d7dee4",a.beginPath(),a.ellipse(256,210,46,28,0,0,Math.PI*2),a.fill(),a.fillRect(214,206,84,10),a.fillStyle="#2f3a42",a.fillRect(236,188,40,8)),a.fillStyle=i==="bacon"?"#3d424a":Ye(tn(t),-24),a.fillRect(0,0,180,512),a.fillRect(332,0,180,512),a.fillStyle=i==="bacon"?"#5c6570":o,a.fillRect(164,0,28,512),a.fillRect(320,0,28,512),a.fillStyle="#cfd8dc";for(let h=108;h<420;h+=62)a.beginPath(),a.arc(178,h,8,0,Math.PI*2),a.arc(334,h,8,0,Math.PI*2),a.fill();a.fillStyle=i==="bacon"?"#2f3338":Ye(tn(t),-36),a.fillRect(0,0,512,42);break}case"varsity":a.fillStyle=o,a.fillRect(0,0,92,512),a.fillRect(420,0,92,512),a.fillRect(0,0,512,62),a.fillStyle="#fffde7",a.font="bold 148px sans-serif",a.textAlign="center",a.fillText("P",256,310),a.fillStyle="rgba(255,255,255,0.2)",a.fillRect(92,468,328,18);break;case"flannel":a.fillStyle=o;for(let l=0;l<512;l+=64)a.fillRect(l,0,22,512);for(let l=0;l<512;l+=64)a.fillRect(0,l,512,22);a.fillStyle="rgba(0,0,0,0.18)";for(let l=32;l<512;l+=64)a.fillRect(l,0,10,512);for(let l=32;l<512;l+=64)a.fillRect(0,l,512,10);a.fillStyle=Ye(tn(t),-30),a.fillRect(0,0,512,50);break;case"graphic":a.fillStyle=o,a.fillRect(0,0,512,50),ry(a,256,236,92,40),a.fillStyle="#fffde7",a.font="bold 54px sans-serif",a.textAlign="center",a.fillText("PARK",256,400),a.fillStyle=o,a.fillRect(0,468,512,44);break;case"pizza":{iy(a,t),a.fillStyle=o,a.fillRect(0,0,512,62),a.fillStyle=Ye(o,18);for(let l=10;l<512;l+=22)a.fillRect(l,8,8,46);a.fillStyle=Ye(tn(t),-28),a.fillRect(0,430,512,82),a.fillStyle=Ye(o,-8),a.fillRect(0,438,512,16),a.fillRect(0,468,512,16),a.fillRect(0,496,512,16);break}case"track":a.fillStyle=tn(t),a.fillRect(0,0,512,512),a.fillStyle=o,a.fillRect(0,0,512,54),a.fillRect(118,0,36,512),a.fillRect(358,0,36,512),a.fillStyle="#ffffff",a.fillRect(236,70,40,360),a.fillStyle=Ye(tn(t),-28),a.fillRect(0,454,512,58);break;default:{const l=i;throw new Error(`Unhandled outfit ${l}`)}}const c=To(r);return Bu.set(n,c),c}function oy(i,t,e=16119285){const n=`${i}:${t}:${e}`,s=Gu.get(n);if(s)return s;const r=document.createElement("canvas");r.width=1024,r.height=1024;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");if(a.scale(2,2),a.fillStyle=tn(t),a.fillRect(0,0,512,512),i==="jeans"){for(let c=0;c<512;c+=3)for(let l=0;l<512;l+=3){const h=(l*13+c*29)%17-8;a.fillStyle=Ye(tn(t),h),a.fillRect(l,c,3,3)}a.strokeStyle="rgba(210,216,222,0.16)",a.lineWidth=1.4;for(let c=6;c<512;c+=7)a.beginPath(),a.moveTo(c,0),a.lineTo(c+8,512),a.stroke();a.fillStyle="rgba(168,176,184,0.28)",a.fillRect(0,168,512,10),a.fillRect(0,312,512,12),a.fillStyle="rgba(18,20,24,0.42)",a.fillRect(0,448,512,64),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,456,512,8)}else a.fillStyle=Ye(tn(t),-28),a.fillRect(0,0,512,58),a.fillStyle="#ffd54f",a.fillRect(236,16,40,26);if(a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=6,i==="khaki"){for(let c=78;c<430;c+=28)a.beginPath(),a.moveTo(0,c),a.lineTo(512,c+16),a.stroke();a.strokeStyle="rgba(0,0,0,0.28)",a.lineWidth=8,a.strokeRect(78,92,110,86),a.strokeRect(324,92,110,86),a.beginPath(),a.moveTo(256,58),a.lineTo(256,430),a.stroke(),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,250,512,18)}else i==="shorts"||i==="cargo"?(a.fillStyle=Ye(tn(t),16),a.fillRect(0,300,512,70),a.strokeStyle="rgba(0,0,0,0.22)",a.lineWidth=8,a.strokeRect(86,96,104,78),a.strokeRect(322,96,104,78),i==="cargo"&&(a.strokeRect(70,210,120,90),a.strokeRect(322,210,120,90))):i==="joggers"&&(a.fillStyle=Ye(tn(t),-18),a.fillRect(0,430,512,40),a.fillStyle="rgba(255,255,255,0.16)",a.fillRect(36,70,18,360),a.fillRect(458,70,18,360));a.fillStyle=Ye(tn(t),-34),a.fillRect(0,468,512,44);const o=To(r);return Gu.set(n,o),o}function cy(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");for(let n=0;n<8;n++)for(let s=0;s<8;s++)t.fillStyle=(s+n)%2===0?"#f7f3ea":"#243040",t.fillRect(s*16,n*16,16,16),t.fillStyle="rgba(255,255,255,0.08)",t.fillRect(s*16+2,n*16+2,12,3);const e=new Ji(i);return e.wrapS=ti,e.wrapT=ti,e.repeat.set(4,4),e.colorSpace=Oe,e.anisotropy=4,e}function Qr(i,t=1,e=1){const n=new Ji(i);return n.wrapS=ti,n.wrapT=ti,n.repeat.set(t,e),n.colorSpace=Oe,n.anisotropy=4,n}function ly(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#43a047",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",e.fillRect(0,n,256,8);for(let n=0;n<900;n++){const s=n*47%256,r=n*91%256;e.fillStyle=n%3===0?"rgba(129, 199, 84, 0.55)":"rgba(27, 94, 32, 0.35)",e.fillRect(s,r,2,3)}return Qr(t,28,28)}function hy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#cbb892",e.fillRect(0,0,256,256);const n=32;for(let s=0;s<256;s+=n)for(let r=0;r<256;r+=n){const a=(r+s)/n%2===0?10:-8;e.fillStyle=Ye("#d7c4a0",a),e.fillRect(r+2,s+2,n-4,n-4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(r+4,s+4,n-10,3)}e.strokeStyle="rgba(120, 96, 64, 0.35)",e.lineWidth=2;for(let s=0;s<=256;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();return Qr(t,1,1)}function qr(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");for(let e=0;e<128;e+=16){t.fillStyle=e%32===0?"#a67c52":"#8d623c",t.fillRect(0,e,256,15),t.fillStyle="rgba(255, 236, 200, 0.18)",t.fillRect(0,e+2,256,2),t.fillStyle="rgba(62, 39, 22, 0.28)",t.fillRect(0,e+14,256,2);for(let n=12;n<256;n+=48)t.fillStyle="rgba(90, 52, 28, 0.18)",t.fillRect(n,e+4,18,6)}return Qr(i,2,2)}function ys(i="#e53935",t="#fff8e1"){const e=document.createElement("canvas");e.width=128,e.height=64;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");for(let s=0;s<128;s+=16)n.fillStyle=s/16%2===0?i:t,n.fillRect(s,0,16,64);return n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,128,8),Qr(e,2,1)}function Bf(i="#f6c445"){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");return e.fillStyle=i,e.fillRect(0,0,128,128),e.strokeStyle="rgba(255,255,255,0.28)",e.lineWidth=6,e.beginPath(),e.arc(64,64,46,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(120, 40, 20, 0.22)",e.lineWidth=3,e.beginPath(),e.arc(64,64,28,0,Math.PI*2),e.stroke(),Qr(t,1,1)}function uy(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.fillStyle="#3a3f46",t.fillRect(0,0,128,64),t.fillStyle="#f2c14e";for(let n=0;n<128;n+=32)t.beginPath(),t.moveTo(n+6,18),t.lineTo(n+22,32),t.lineTo(n+6,46),t.closePath(),t.fill();const e=new Ji(i);return e.wrapS=ti,e.wrapT=ti,e.repeat.set(4,1),e.colorSpace=Oe,e}function dy(i,t){const e=document.createElement("canvas");e.width=512,e.height=160;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");n.clearRect(0,0,512,160),n.font="900 78px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=14,n.strokeStyle="rgba(18, 22, 28, 0.88)",n.strokeText(i,256,84,480),n.fillStyle=t,n.fillText(i,256,84,480);const s=new Ji(e);s.colorSpace=Oe;const r=new Jr({map:s,transparent:!0,depthWrite:!1}),a=new Vl(r);return a.scale.set(4.2,1.3,1),a}function je(i,t,e="rgba(12, 18, 28, 0.72)"){const n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.clearRect(0,0,512,128),s.fillStyle=e,Hi(s,16,24,480,80,28),s.fill(),s.strokeStyle="rgba(255,255,255,0.38)",s.lineWidth=4,Hi(s,16,24,480,80,28),s.stroke(),s.fillStyle=t,s.font="bold 42px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,66,450);const r=new Ji(n);r.colorSpace=Oe;const a=new Jr({map:r,transparent:!0,depthWrite:!1}),o=new Vl(a);return o.scale.set(6.4,1.6,1),o.userData.canvas=n,o.userData.texture=r,o}function fy(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=160;const r=new Ji(s);r.colorSpace=Oe;const a=new Jr({map:r,transparent:!0,depthWrite:!1}),o=new Vl(a);return o.scale.set(n?3.8:3.2,n?1.2:1.02,1),o.userData.canvas=s,o.userData.texture=r,Gf(o,i,t,e,n),o}function Gf(i,t,e,n,s){const r=i.userData.canvas,a=i.userData.texture;if(!r||!a)return;const o=r.getContext("2d");if(!o)return;o.clearRect(0,0,r.width,r.height),o.fillStyle=s?"rgba(40, 8, 16, 0.82)":"rgba(12, 18, 28, 0.78)",Hi(o,18,12,476,136,26),o.fill(),o.strokeStyle=s?"rgba(255, 82, 82, 0.7)":"rgba(255,255,255,0.38)",o.lineWidth=4,Hi(o,18,12,476,136,26),o.stroke(),o.fillStyle=s?"#ffe082":"#ffffff",o.font="bold 40px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(t,256,52,440);const c=Math.max(0,Math.min(1,e/Math.max(1,n)));o.fillStyle="rgba(0,0,0,0.45)",Hi(o,56,88,400,36,16),o.fill(),o.fillStyle=c>.45?"#69f0ae":c>.2?"#ffd54f":"#ff5252",Hi(o,56,88,Math.max(18,400*c),36,16),o.fill(),a.needsUpdate=!0}function uc(i,t,e,n="rgba(12, 18, 28, 0.72)"){const s=i.userData.canvas,r=i.userData.texture;if(!s||!r)return;const a=s.getContext("2d");a&&(a.clearRect(0,0,s.width,s.height),a.fillStyle=n,Hi(a,16,24,480,80,28),a.fill(),a.strokeStyle="rgba(255,255,255,0.38)",a.lineWidth=4,Hi(a,16,24,480,80,28),a.stroke(),a.fillStyle=e,a.font="bold 42px Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,256,66,450),r.needsUpdate=!0)}function Hi(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const Hf="tpt_avatar_v5",Fi={shirt:"pizza",pants:"dark",shoes:"tan",skin:"classic",hair:"none",face:"smile"},Ql=[{id:"pizza",name:"Pizza Sweatshirt",swatch:"#3a6998"},{id:"hoodie",name:"Black Hoodie",swatch:"#212121"},{id:"varsity",name:"Red Varsity Jacket",swatch:"#c62828"},{id:"vip",name:"Park VIP Tee",swatch:"#1b5e20"},{id:"denim",name:"Denim Jacket",swatch:"#1565c0"},{id:"flannel",name:"Green Flannel",swatch:"#2e7d32"},{id:"track",name:"Neon Track Jacket",swatch:"#00c853"},{id:"classic",name:"Classic Roblox Blue Torso",swatch:"#0d69ac"}],jl=[{id:"dark",name:"Dark Jeans",swatch:"#2b3036"},{id:"blue",name:"Blue Denim",swatch:"#1e4d8c"},{id:"joggers",name:"Black Joggers",swatch:"#212121"},{id:"khaki",name:"Khaki Pants",swatch:"#c2b280"},{id:"cargo",name:"Cargo Shorts",swatch:"#6d6a4f"},{id:"classic",name:"Classic Roblox Green Legs",swatch:"#4b974b"}],th=[{id:"tan",name:"Tan Sneakers",swatch:"#8f5d2e"},{id:"red",name:"Red High-Tops",swatch:"#c62828"},{id:"white",name:"White Sneakers",swatch:"#f4f1ea"},{id:"black",name:"Black Kicks",swatch:"#212121"},{id:"blue",name:"Blue Runners",swatch:"#1565c0"}],eh=[{id:"classic",name:"Classic Light",swatch:"#c8ccd0"},{id:"fair",name:"Fair",swatch:"#f3d7c4"},{id:"warm",name:"Warm Tan",swatch:"#e0b089"},{id:"medium",name:"Medium",swatch:"#c68642"},{id:"deep",name:"Deep Brown",swatch:"#6d4c41"},{id:"yellow",name:"Classic Yellow",swatch:"#f5cd30"}],nh=[{id:"none",name:"None (Classic)"},{id:"bacon",name:"Bacon Hair",swatch:"#3b2414"},{id:"spiky",name:"Spiky Hair",swatch:"#1a1a1a"},{id:"ponytail",name:"Ponytail",swatch:"#f6d365"},{id:"curly",name:"Curly Afro",swatch:"#1a1a1a"},{id:"cap",name:"Red Cap",swatch:"#c62828"},{id:"crown",name:"Crown",swatch:"#ffd54f"}],ih=[{id:"smile",name:"Classic Smile"},{id:"checkit",name:"Check It"},{id:"chill",name:"Chill"},{id:"winning",name:"Winning Smile"},{id:"shades",name:"Cool Shades"}],Hu={pizza:{shirt:3828120,outfit:"pizza",accent:2377837,arms:"shirt"},hoodie:{shirt:2171169,outfit:"hoodie",accent:4342338,arms:"shirt"},varsity:{shirt:12986408,outfit:"varsity",accent:16775393,arms:"shirt"},vip:{shirt:1793568,outfit:"graphic",accent:16766287,arms:"shirt"},denim:{shirt:1402304,outfit:"denim",accent:9489145,arms:"shirt"},flannel:{shirt:3046706,outfit:"flannel",accent:1793568,arms:"shirt"},track:{shirt:51283,outfit:"track",accent:16771584,arms:"shirt"},classic:{shirt:879020,outfit:"tee",accent:879020,arms:"skin"}},Vu={dark:{pants:2830390,pantsStyle:"jeans"},blue:{pants:1985932,pantsStyle:"jeans"},joggers:{pants:2171169,pantsStyle:"joggers"},khaki:{pants:12759680,pantsStyle:"khaki"},cargo:{pants:7170639,pantsStyle:"cargo"},classic:{pants:4953931,pantsStyle:"classic"}},Wu={classic:13159632,fair:15980484,warm:14725257,medium:13010498,deep:7162945,yellow:16108848};function py(i){return new Set(i.map(t=>t.id))}function Gs(i,t,e){return typeof i=="string"&&py(t).has(i)?i:e}function ka(i){const t=Hu[i.shirt]??Hu.pizza,e=Vu[i.pants]??Vu.dark,n=i.hair,s=n==="cap"?"cap":n==="crown"?"crown":"none",r=n==="bacon"||n==="spiky"||n==="ponytail"||n==="curly"?n:"none",a=i.face==="checkit"||i.face==="chill"||i.face==="winning"||i.face==="shades"?i.face:"smile",o=i.shoes==="red"||i.shoes==="white"||i.shoes==="black"||i.shoes==="blue"?i.shoes:"tan";return{...t,...e,skin:Wu[i.skin]??Wu.classic,face:!0,faceStyle:a,hair:r,hairColor:n==="ponytail"?16175973:n==="bacon"?3875860:1710618,accessory:s,shoeStyle:o,shoe:o==="tan"?9395502:16119285}}function my(){try{const i=localStorage.getItem(Hf);if(!i)return{...Fi};const t=JSON.parse(i);return{shirt:Gs(t.shirt,Ql,Fi.shirt),pants:Gs(t.pants,jl,Fi.pants),shoes:Gs(t.shoes,th,Fi.shoes),skin:Gs(t.skin,eh,Fi.skin),hair:Gs(t.hair,nh,Fi.hair),face:Gs(t.face,ih,Fi.face)}}catch{return{...Fi}}}function gy(i){try{localStorage.setItem(Hf,JSON.stringify(i))}catch{}}function _y(i){switch(i){case"shirt":return Ql;case"pants":return jl;case"shoes":return th;case"skin":return eh;case"hair":return nh;case"face":return ih;default:{const t=i;throw new Error(`Unhandled outfit part ${t}`)}}}function k(i,t={}){return new Qn({color:i,roughness:.28,metalness:.06,clearcoat:.78,clearcoatRoughness:.16,envMapIntensity:1.2,...t})}function _e(i,t={}){return new Qn({color:i,roughness:.35,metalness:.02,clearcoat:.18,clearcoatRoughness:.42,envMapIntensity:.85,...t})}function Ue(i,t={}){return k(i,{roughness:.2,metalness:.86,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.35,...t})}function Ao(i,t={}){return k(i,{roughness:.9,metalness:.02,clearcoat:.04,clearcoatRoughness:.8,envMapIntensity:.35,...t})}function Fa(i){const t=Array.isArray(i)?i[0]:i;return t instanceof Qn?t:null}const nn=1.18,On=nn*2,Ze=nn*2,Yn=nn,Ot=nn,re=nn*2,xy=nn*.07,Vf=re+Ze+nn*.08+nn*1.14,vn=Vf-re-Ze,jn=vn/2.12,vy=Vf-vn*.5,Xu=-Math.PI/2,yy=32;let Sr=null,$u=null,qu=null,Yu=null,Zu=null,Ku=null;function Ur(i,t=yy){const e=[],n=[],s=[];for(let o=0;o<i.length;o++){const c=i[o],l=o/(i.length-1);for(let h=0;h<=t;h++){const u=h/t,d=u*Math.PI*2,f=Math.cos(d),p=Math.sin(d),x=2/c.power,m=Math.sign(f)*Math.pow(Math.abs(f),x)*c.rx,g=Math.sign(p)*Math.pow(Math.abs(p),x)*c.rz;e.push(m,c.y,g),n.push(u,l)}}const r=t+1;for(let o=0;o<i.length-1;o++)for(let c=0;c<t;c++){const l=o*r+c,h=l+r;s.push(l,h,l+1,h,h+1,l+1)}const a=new Pe;return a.setAttribute("position",new oe(e,3)),a.setAttribute("uv",new oe(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function Sy(){if(Sr)return Sr;const i=jn,t=vn*.5;return Sr=new ql([new mt(.001,-t),new mt(i*.42,-t),new mt(i*.78,-t+vn*.06),new mt(i*.96,-t+vn*.16),new mt(i,-t+vn*.28),new mt(i*1.01,0),new mt(i,t-vn*.26),new mt(i*.94,t-vn*.14),new mt(i*.72,t-vn*.05),new mt(i*.38,t-vn*.012),new mt(.001,t)],32),Sr.computeVertexNormals(),Sr}function My(i){switch(i){case"torso":return $u??($u=Ur([{y:-Ze*.5,rx:On*.4,rz:Yn*.42,power:2.8},{y:-Ze*.36,rx:On*.44,rz:Yn*.48,power:3},{y:-Ze*.08,rx:On*.48,rz:Yn*.52,power:3.1},{y:Ze*.16,rx:On*.52,rz:Yn*.54,power:3},{y:Ze*.34,rx:On*.54,rz:Yn*.52,power:2.8},{y:Ze*.44,rx:On*.46,rz:Yn*.42,power:2.6},{y:Ze*.5,rx:On*.26,rz:Yn*.28,power:2.2}])),$u;case"arm":return qu??(qu=Ur([{y:-re*.5,rx:Ot*.32,rz:Ot*.3,power:2.3},{y:-re*.38,rx:Ot*.36,rz:Ot*.34,power:2.4},{y:-re*.08,rx:Ot*.4,rz:Ot*.38,power:2.4},{y:re*.16,rx:Ot*.44,rz:Ot*.42,power:2.3},{y:re*.34,rx:Ot*.5,rz:Ot*.48,power:2.2},{y:re*.46,rx:Ot*.56,rz:Ot*.52,power:2.1},{y:re*.5,rx:Ot*.4,rz:Ot*.38,power:2}])),qu;case"leg":return Yu??(Yu=Ur([{y:-re*.5,rx:Ot*.4,rz:Ot*.38,power:2.6},{y:-re*.36,rx:Ot*.44,rz:Ot*.42,power:2.7},{y:-re*.08,rx:Ot*.48,rz:Ot*.46,power:2.8},{y:re*.08,rx:Ot*.46,rz:Ot*.44,power:2.8},{y:re*.28,rx:Ot*.52,rz:Ot*.5,power:2.9},{y:re*.46,rx:Ot*.54,rz:Ot*.5,power:2.8},{y:re*.5,rx:Ot*.5,rz:Ot*.46,power:2.6}])),Yu;default:{const t=i;throw new Error(`Unhandled limb ${t}`)}}}function Mr(i,t){const e=new Z(My(i),t);return e.castShadow=!0,e.receiveShadow=!0,e}function Wf(i){return _e(i,{roughness:.4,metalness:.02,clearcoat:.12})}function De(i,t,e,n){Zu??(Zu=new Li(1,1,1,2,.08));const s=new Z(Zu,Wf(n));return s.scale.set(i,t,e),s.castShadow=!0,s}function Si(i,t){Ku??(Ku=new zt(1,10,8));const e=new Z(Ku,Wf(t));return e.scale.setScalar(i),e.castShadow=!0,e}function Xf(i,t,e,n){const s=new nr(1,1,18,10),r=s.getAttribute("position");for(let a=0;a<r.count;a++){const o=r.getX(a),c=r.getY(a),l=o*i,h=n+c*t;r.setXYZ(a,Math.sin(l)*e,h,Math.cos(l)*e)}return r.needsUpdate=!0,s.computeVertexNormals(),s}function by(i,t,e){const n=new kt,s=new Z(Sy(),_e(i,{roughness:.42,clearcoat:.12}));if(s.castShadow=!0,s.receiveShadow=!0,n.add(s),t){const r=new Z(Xf(1.15,vn*.62,jn*1.015,vn*.02),new Ce({map:ny(e),transparent:!0,depthWrite:!1}));n.add(r)}return n}function os(i,t,e=vn*.28){const n=De(jn*1.85,vn*.28,jn*1.7,t);n.position.set(0,e,-jn*.04),i.add(n)}function wy(i,t,e){const n=jn;switch(t){case"none":return;case"bacon":{os(i,e,n*.42);const s=[[.28,.52,.62,.72,.28,.38,.42,.18,-.55],[-.22,.56,.66,.78,.26,.36,.28,-.16,.48],[.04,.68,.48,.62,.24,.34,.55,.04,-.08],[.78,.16,.22,.34,.78,.48,.08,.28,-.22],[-.8,.12,.16,.34,.82,.5,.06,-.26,.24],[.7,.08,-.52,.38,.72,.42,-.16,.42,.1],[-.68,.04,-.56,.4,.76,.44,-.14,-.38,-.08],[.06,.02,-.86,.92,.78,.38,-.32,0,0],[.26,.78,-.08,.62,.28,.58,.62,.2,-.18],[-.3,.74,-.12,.58,.26,.54,.55,-.22,.16],[.48,.38,.34,.4,.42,.34,.18,.32,-.4],[-.46,.34,.3,.38,.44,.34,.14,-.3,.36]];for(const[r,a,o,c,l,h,u,d,f]of s){const p=De(c*n*1.15,l*n*1.15,h*n*1.15,e);p.position.set(r*n*1.15,a*n*1.15,o*n*1.15),p.rotation.set(u,d,f),i.add(p)}return}case"spiky":{os(i,e,n*.4);const s=[[0,1.05,.02,.34,.95,.12,0],[.34,.96,.12,.3,.86,-.38,.2],[-.36,.94,.08,.3,.84,-.34,-.2],[.22,.9,-.26,.28,.8,.46,.16],[-.18,.88,-.3,.28,.78,.44,-.14],[.58,.62,.16,.28,.74,-.12,.58],[-.6,.6,.12,.28,.74,-.1,-.58],[.08,.78,.5,.26,.7,-.78,.06],[-.06,.74,-.56,.26,.68,.64,-.04]];for(const[o,c,l,h,u,d,f]of s){const p=De(h*n*1.2,u*n*1.2,h*n*1.2,e);p.position.set(o*n*1.15,c*n*1.15,l*n*1.15),p.rotation.set(d,0,f),i.add(p)}const r=De(n*.38,n*.72,n*.62,e);r.position.set(-n*.98,n*.12,n*.04);const a=De(n*.38,n*.72,n*.62,e);a.position.set(n*.98,n*.12,n*.04),i.add(r,a);return}case"long":case"wavy":{os(i,e,n*.42);const s=De(n*1.55,n*.32,n*.4,e);s.position.set(.02,n*.4,n*.78),s.rotation.x=.32;const r=t==="long"?n*1.85:n*1.4,a=De(n*.42,r,n*.7,e);a.position.set(-n*1.02,-r*.28,-.02),a.rotation.z=.08;const o=De(n*.42,r,n*.7,e);o.position.set(n*1.02,-r*.28,-.02),o.rotation.z=-.08;const c=De(n*1.45,t==="long"?n*2.05:n*1.5,n*.46,e);if(c.position.set(0,t==="long"?-n*.62:-n*.36,-n*.92),i.add(s,a,o,c),t==="wavy"){const l=Si(n*.36,e);l.position.set(-n*.95,-n*.82,n*.12);const h=Si(n*.36,e);h.position.set(n*.95,-n*.82,n*.12),i.add(l,h)}return}case"ponytail":{os(i,e,n*.4);const s=De(n*1.4,n*.28,n*.36,e);s.position.set(0,n*.38,n*.8);const r=Si(n*.18,16744619);r.position.set(0,n*.4,-n*1.02);const a=De(n*.46,n*1.35,n*.46,e);a.position.set(0,-n*.28,-n*1.18),a.rotation.x=.32;const o=Si(n*.4,e);o.position.set(0,-n*.95,-n*1.32),i.add(s,r,a,o);return}case"pigtails":{os(i,e,n*.4);const s=De(n*1.4,n*.26,n*.34,e);s.position.set(0,n*.4,n*.8);const r=Si(n*.16,4244735);r.position.set(-n*1.02,n*.22,-n*.08);const a=Si(n*.16,4244735);a.position.set(n*1.02,n*.22,-n*.08);const o=De(n*.4,n*1.1,n*.4,e);o.position.set(-n*1.16,-n*.36,-n*.06),o.rotation.z=.22;const c=De(n*.4,n*1.1,n*.4,e);c.position.set(n*1.16,-n*.36,-n*.06),c.rotation.z=-.22;const l=Si(n*.36,e);l.position.set(-n*1.24,-n*.95,-n*.04);const h=Si(n*.36,e);h.position.set(n*1.24,-n*.95,-n*.04),i.add(s,r,a,o,c,l,h);return}case"curly":{const s=[[0,.7,-.04,.56],[.5,.54,.18,.44],[-.5,.54,.18,.44],[.4,.56,-.42,.42],[-.4,.56,-.42,.42],[0,.5,-.72,.44],[.82,.22,.1,.42],[-.82,.22,.1,.42],[.68,.16,-.48,.4],[-.68,.16,-.48,.4],[.18,.86,.14,.34],[-.24,.84,-.1,.34],[.48,.34,.54,.32],[-.48,.34,.54,.32]];for(const[r,a,o,c]of s){const l=Si(c*n,e);l.position.set(r*n,a*n,o*n),i.add(l)}return}case"sidesweep":{os(i,e,n*.42);const s=De(n*1.35,n*.34,n*.46,e);s.position.set(n*.26,n*.38,n*.78),s.rotation.z=-.38;const r=De(n*.46,n*.9,n*.82,e);r.position.set(-n*.98,n*.04,n*.02);const a=De(n*1.2,n*.7,n*.46,e);a.position.set(.04,n*.12,-n*.88);const o=De(n*.58,n*.34,n*.58,e);o.position.set(n*.46,n*.66,n*.16),o.rotation.z=-.4,i.add(s,r,a,o);return}case"bob":{os(i,e,n*.42);const s=De(n*1.48,n*.3,n*.38,e);s.position.set(0,n*.36,n*.82);const r=De(n*.4,n*1.02,n*.82,e);r.position.set(-n*1.02,-n*.16,0);const a=De(n*.4,n*1.02,n*.82,e);a.position.set(n*1.02,-n*.16,0);const o=De(n*1.4,n*1.02,n*.4,e);o.position.set(0,-n*.14,-n*.9),i.add(s,r,a,o);return}default:{const s=t;throw new Error(`Unhandled hair ${s}`)}}}function Ey(i,t,e,n){const s=n==="none"?0:jn*.22,r=jn;switch(t){case"none":return;case"cap":case"capBack":{const a=e===12986408?1710618:e,o=new Z(new wt(r*1.12,r*1.12,r*.1,18),_e(a));o.position.set(0,r*.42+s,t==="capBack"?-r*.38:r*.32),o.scale.z=1.15;const c=new Z(new zt(r*.92,16,10,0,Math.PI*2,0,Math.PI/2),_e(e));c.position.y=r*.48+s;const l=new Z(new zt(r*.1,8,6),_e(16777215));l.position.y=r*1.28+s,i.add(o,c,l);return}case"phones":{const a=new Z(new de(r*1.05,r*.08,8,16,Math.PI),_e(e));a.rotation.z=Math.PI,a.position.y=r*.16+s*.4;const o=new Z(new wt(r*.28,r*.28,r*.18,12),_e(e));o.rotation.z=Math.PI/2,o.position.set(-r*1.05,.02,0);const c=o.clone();c.position.x=r*1.05,i.add(a,o,c);return}case"beanie":{const a=new Z(new zt(r*1.05,14,10,0,Math.PI*2,0,Math.PI/1.7),_e(e));a.position.y=r*.28+s*.3;const o=new Z(new de(r*.92,r*.12,8,16),_e(e));o.rotation.x=Math.PI/2,o.position.y=r*.28,i.add(a,o);return}case"visor":{const a=new Z(new de(r*1.02,r*.07,8,16),_e(e));a.rotation.x=Math.PI/2,a.position.y=r*.22+s*.2;const o=new Z(new Li(r*1.55,r*.08,r*.55,2,.03),_e(e));o.position.set(0,r*.2,r*.72),i.add(a,o);return}case"crown":{const a=new Z(new wt(r*.72,r*.8,r*.2,8),_e(16766287,{metalness:.45,roughness:.28}));a.position.y=r*.82+s,i.add(a);for(let o=0;o<5;o++){const c=new Z(new dn(r*.11,r*.34,5),_e(16769154,{metalness:.4,roughness:.26})),l=o/5*Math.PI*2;c.position.set(Math.cos(l)*r*.56,r*1.05+s,Math.sin(l)*r*.56),i.add(c)}return}default:{const a=t;throw new Error(`Unhandled accessory ${a}`)}}}function Ty(i){switch(i){case"tan":return{upper:9395502,toe:16777215,lace:16777215,sole:15132906};case"red":return{upper:12986408,toe:16250094,lace:16777215,sole:1710618};case"white":return{upper:16052714,toe:16777215,lace:14737632,sole:3355443};case"black":return{upper:2171169,toe:4342338,lace:12434877,sole:1118481};case"blue":return{upper:1402304,toe:16250094,lace:16777215,sole:1710618};default:{const t=i;throw new Error(`Unhandled shoe ${t}`)}}}function Ju(i,t){const e=new kt;e.position.y=-re+.02;const n=new Z(new zt(Ot*.34,24,16),i);n.scale.set(1.02,.7,.78),n.position.set(t*.02,-Ot*.02,.06),n.castShadow=!0;const s=new Z(new gs(Ot*.12,Ot*.26,8,16),i);s.position.set(t*-Ot*.28,-Ot*.04,Ot*.2),s.rotation.set(.95,t*.2,t*1.15),s.castShadow=!0;const r=new kt;for(let a=0;a<4;a++){const o=new Z(new gs(Ot*.08,Ot*.24,6,14),i),c=1.05+a*.06;o.position.set((a-1.5)*Ot*.13,-Ot*.28,Ot*.16),o.rotation.x=c,o.rotation.z=t*-.18,o.castShadow=!0,r.add(o)}return e.add(n,s,r),e}function Qu(i){const t=Ty(i),e=new kt;e.position.y=-re;const n=new Z(Ur([{y:0,rx:Ot*.46,rz:Ot*.62,power:2.8},{y:.08,rx:Ot*.5,rz:Ot*.7,power:2.9},{y:.14,rx:Ot*.46,rz:Ot*.64,power:2.7}],28),_e(t.sole,{roughness:.72}));n.position.z=.12,n.castShadow=!0;const s=new Z(new zt(Ot*.42,24,16),_e(t.upper,{roughness:.48}));s.scale.set(1.05,.62,1.28),s.position.set(0,.28,.04),s.castShadow=!0;const r=new Z(new zt(Ot*.28,20,14),_e(t.toe,{roughness:.36}));r.scale.set(1.15,.62,.9),r.position.set(0,.22,.48),r.castShadow=!0;const a=new Z(new zt(Ot*.16,16,12),_e(t.upper,{roughness:.42}));a.scale.set(.9,.45,1.3),a.position.set(0,.4,.16);const o=new Z(new wt(.028,.028,Ot*.36,10),_e(t.lace,{roughness:.32}));o.rotation.z=Math.PI/2,o.position.set(0,.43,.12);const c=o.clone();c.position.z=.24;const l=o.clone();return l.position.z=.36,e.add(n,s,r,a,o,c,l),e}function ju(i){const t=new Z(new wt(Ot*.4,Ot*.42,nn*.18,24),i);return t.position.y=-re+nn*.22,t.castShadow=!0,t}function Ay(i,t,e,n){switch(t){case"hoodie":{const s=new Z(new zt(jn*.72,12,8,0,Math.PI*2,0,Math.PI/1.55),_e(e));s.position.set(0,re+Ze-.08,-jn*.7),s.rotation.x=.7,i.add(s);return}case"varsity":{const s=new Z(new de(On*.28,nn*.07,10,24),_e(n));s.rotation.x=Math.PI/2,s.position.y=re+Ze-nn*.08,i.add(s);return}case"tee":case"denim":case"flannel":case"graphic":case"bacon":case"pizza":case"track":return;default:{const s=t;throw new Error(`Unhandled outfit ${s}`)}}}function ci(i){const t=i.skin??16108848,e=i.accent??16777215,n=i.outfit??"tee",s=i.hair??"none",r=i.hairColor??5125166,a=i.pantsStyle??"jeans",o=i.shoe??16119285,c=i.shoeStyle??"tan",l=new kt,h=new kt;l.add(h);const u=_e(16777215,{map:oy(a,i.pants,o),roughness:.52,clearcoat:.08}),d=_e(16777215,{map:ay(n,i.shirt,e),roughness:.5,clearcoat:.08}),f=_e(t,{roughness:.46,clearcoat:.1}),p=i.arms==="skin"?f:d,x=Ot*.52,m=new kt;m.position.set(-x,re,0),m.rotation.z=-.148;const g=Mr("leg",u);g.position.y=-re/2,m.add(g,Qu(c));const y=new kt;y.position.set(x,re,0),y.rotation.z=.148;const T=Mr("leg",u);T.position.y=-re/2,y.add(T,Qu(c));const w=Mr("torso",d);if(w.position.y=re+Ze/2,n==="pizza"){const G=new Z(Xf(1.55,Ze*.86,Yn*.56,-.04),new Ce({map:sy(),transparent:!0,depthWrite:!1}));G.position.set(.02,re+Ze*.5,0),h.add(G)}const A=new kt;A.position.set(-1.5104,re+Ze-.08,0),A.rotation.z=-.227;const b=Mr("arm",p);b.position.y=-re/2;const _=new Z(new zt(Ot*.5,24,16),p);_.scale.set(1.05,.82,.95),_.position.y=-Ot*.02,_.castShadow=!0,A.add(b,_,Ju(f,-1)),i.arms!=="skin"&&A.add(ju(_e(e,{roughness:.55})));const M=new kt;M.position.set(On*.5+Ot*.28,re+Ze-.08,0),M.rotation.z=.227;const L=Mr("arm",p);L.position.y=-re/2;const C=new Z(new zt(Ot*.5,24,16),p);if(C.scale.set(1.05,.82,.95),C.position.y=-Ot*.02,C.castShadow=!0,M.add(L,C,Ju(f,1)),i.arms!=="skin"&&M.add(ju(_e(e,{roughness:.55}))),i.arms!=="skin"){const G=new Z(new de(jn*.7,.085,12,28),_e(e,{roughness:.55}));if(G.rotation.x=Math.PI/2,G.position.y=re+Ze-.02,G.castShadow=!0,h.add(G),n==="pizza"){const et=new Z(Ur([{y:-.09,rx:On*.47,rz:Yn*.47,power:3.1},{y:0,rx:On*.49,rz:Yn*.49,power:3.1},{y:.09,rx:On*.47,rz:Yn*.47,power:3.1}],28),_e(e,{roughness:.55}));et.position.y=re+.12,et.castShadow=!0,h.add(et)}}const O=by(t,i.face!==!1,i.faceStyle??"smile");if(O.position.y=vy,wy(O,s,r),Ey(O,i.accessory??"none",e,s),i.backpack){const G=new Z(new Li(nn*.95,nn*1.05,nn*.42,2,xy),_e(e));G.position.set(0,re+Ze*.52,-.8732),G.castShadow=!0,h.add(G)}const F=new kt;F.position.set(.04,-re+nn*.12,nn*.16),M.add(F);const D=new Z(new de(3.15,.18,8,28,Math.PI*1.05),new Ce({color:16777215,transparent:!0,opacity:0,side:en,depthWrite:!1,blending:zr}));D.rotation.x=Math.PI/2,D.position.set(.45,3.7,1.7),D.visible=!1;const H=new Z(new de(2.65,.09,6,22,Math.PI*.72),new Ce({color:16774338,transparent:!0,opacity:0,side:en,depthWrite:!1,blending:zr}));return H.rotation.x=Math.PI/2,H.position.set(.18,3.6,1.4),H.visible=!1,h.add(D,H),h.add(m,y,w,A,M,O),Ay(h,n,i.shirt,e),{root:l,flip:h,head:O,torso:w,leftArm:A,rightArm:M,leftLeg:m,rightLeg:y,swordMount:F,slash:D,slashTrail:H}}function cs(i,t){for(;i.swordMount.children.length;){const l=i.swordMount.children[0];i.swordMount.remove(l)}if(!t)return;const e=new kt,n=new Z(new gs(.12,.5,4,8),k(5913114,{roughness:.55,metalness:.05}));n.position.y=-.24;const s=new Z(new Li(1.05,.16,.3,2,.05),Ue(t.id==="wood"?13214570:15265526));s.position.y=.24,s.castShadow=!0;const r=t.id==="neon"||t.id==="rainbow"||t.id==="crown",a=new Z(new Li(.26,2.9,.56,2,.08),Ue(t.color,r?{emissive:new Dt(t.color),emissiveIntensity:t.id==="crown"?.35:.7}:{}));a.position.y=1.65,a.castShadow=!0,e.add(n,s,a),e.position.set(.14,-.06,.32),e.rotation.set(.35,0,-.55),i.swordMount.add(e);const o=i.slash.material;o instanceof Ce&&o.color.setHex(t.trail);const c=i.slashTrail.material;c instanceof Ce&&c.color.setHex(t.trail)}function Cy(i){i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0,i.slash.visible=!1,i.slashTrail.visible=!1,i.leftArm.rotation.x=0,i.rightArm.rotation.x=0,i.leftArm.rotation.z=0,i.rightArm.rotation.z=0,i.leftLeg.rotation.x=0,i.rightLeg.rotation.x=0,i.leftLeg.rotation.z=0,i.rightLeg.rotation.z=0}function br(i){i.leftLeg.rotation.x=Xu,i.rightLeg.rotation.x=Xu}function dc(i,t){i.leftArm.rotation.x=t,i.rightArm.rotation.x=t,i.leftArm.rotation.z=-.08,i.rightArm.rotation.z=.08}function fc(i,t){i.leftArm.rotation.x=-2.42+t,i.rightArm.rotation.x=-2.42-t,i.leftArm.rotation.z=-.24,i.rightArm.rotation.z=.24}function Ry(i){switch(i){case"horse":return{y:-re+.16,z:.04};case"seat":case"coaster":case"bumper":case"ship":case"drop":case"swing":return{y:-1.77,z:.06};default:{const t=i;throw new Error(`Unhandled ride pose ${t}`)}}}function zi(i,t,e){const n=Math.sin(e*6)*.08;switch(Cy(i),t){case"horse":i.flip.rotation.x=-.08,i.leftLeg.rotation.x=-1.05,i.rightLeg.rotation.x=-1.05,i.leftLeg.rotation.z=.62,i.rightLeg.rotation.z=-.62,dc(i,-1.18);break;case"coaster":i.flip.rotation.x=-.08,br(i),fc(i,n);break;case"bumper":i.flip.rotation.x=-.06,br(i),dc(i,-1.18);break;case"seat":case"ship":i.flip.rotation.x=-.04,br(i),dc(i,-.72);break;case"drop":i.flip.rotation.x=-.08,br(i),fc(i,n*.5);break;case"swing":i.flip.rotation.x=-.06,br(i),fc(i,n);break;default:{const s=t;throw new Error(`Unhandled ride pose ${s}`)}}}function Za(i,t,e,n,s){i.leftArm.rotation.z=-.227,i.rightArm.rotation.z=.227,i.leftLeg.rotation.z=-.148,i.rightLeg.rotation.z=.148,i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0;const r=e&&!n?Math.sin(t)*.95:0;if(e&&!n&&(i.flip.position.y=Math.abs(Math.sin(t))*.08),i.leftLeg.rotation.x=r,i.rightLeg.rotation.x=-r,i.leftArm.rotation.x=-r,s>0){const a=1-s/.28;i.rightArm.rotation.x=-1.4+a*2.4,i.rightArm.rotation.z=-.4+a*.8,i.slash.visible=!0,i.slashTrail.visible=!0,i.slash.rotation.z=-.8+a*1.8,i.slashTrail.rotation.z=-1.15+a*1.8;const o=i.slash.material;o instanceof Ce&&(o.opacity=Math.max(0,.95-a));const c=i.slashTrail.material;c instanceof Ce&&(c.opacity=Math.max(0,.55-a*.7))}else i.rightArm.rotation.x=r,i.rightArm.rotation.z=.227,i.slash.visible=!1,i.slashTrail.visible=!1;n&&(i.flip.position.y=0,i.flip.rotation.x=0,i.flip.rotation.z=0,i.leftLeg.rotation.x=.22,i.rightLeg.rotation.x=-.22,i.leftArm.rotation.x=-2.85,i.leftArm.rotation.z=.12,s<=0&&(i.rightArm.rotation.x=-2.85,i.rightArm.rotation.z=-.12))}const td=["none","bacon","spiky","long","ponytail","pigtails","curly","sidesweep","bob"],ed=[3875860,5125166,1710618,16175973,7162945,12986408],nd=["smile","smile","chill","winning","superhappy","tongue"],id=["tee","hoodie","denim","graphic","bacon","flannel"],sd=["none","none","none","cap","beanie","visor"];function pc(i){if(i%5===0)return{shirt:879020,pants:4953931,skin:16108848,face:!0,faceStyle:"smile",hair:"none",outfit:"tee",pantsStyle:"jeans",accessory:"none",accent:879020,arms:"skin",shoe:16108848,shoeStyle:"white"};if(i%5===1)return{shirt:4869975,pants:1718891,skin:15843965,face:!0,faceStyle:"smile",hair:"bacon",hairColor:3875860,outfit:"bacon",pantsStyle:"jeans",accessory:"none",accent:7175304,shoeStyle:"tan"};const t=[4367861,11225020,16754470,2533018,15684432,8280002];return{shirt:t[i%t.length],pants:i%2===0?3622735:2001125,skin:16108848,face:!0,faceStyle:nd[i%nd.length],accessory:sd[i%sd.length],accent:t[(i+2)%t.length],outfit:id[i%id.length],hair:td[i%td.length],hairColor:ed[i%ed.length],pantsStyle:i%2===0?"jeans":"shorts",backpack:i%4===0,shoeStyle:["tan","red","white","black","blue"][i%5]}}class Py{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return Ly(t).buffer}}function Ly(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function $f(i){return new Iy(i).unpack()}function qf(i){const t=new Dy,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class Iy{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Dy{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const a=e[r];if(t.hasOwnProperty(a)){this.pack(a);const o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Py,this._textEncoder=new TextEncoder}}let Yf=!0,Zf=!0;function Ar(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Ss(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){sh("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);const l=h=>{const u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};const a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function Ny(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Yf=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Uy(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Zf=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function sh(){if(typeof window=="object"){if(Yf)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function rh(i,t){Zf&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Oy(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Ar(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Ar(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Ar(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=Ar(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function rd(i){return Object.prototype.toString.call(i)==="[object Object]"}function Kf(i){return rd(i)?Object.keys(i).reduce(function(t,e){const n=rd(i[e]),s=n?Kf(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function dl(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?dl(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{dl(i,i.get(s),e)})}))}function ad(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&dl(i,o,s)})}),s}const od=sh;function Jf(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;const c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){const l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(p=>p.kind==="videoinput");let f=d.find(p=>u.some(x=>p.label.toLowerCase().includes(x)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=n(o.video),od("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return od("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){const o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Qf(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function jf(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};const o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};const o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Ss(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function tp(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);const c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{const o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function ep(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(o=>ad(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Ss(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>ad(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function np(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const o=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{const c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function ip(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return np(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const p=this._streams[u.id];if(p)p.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],p=l._streams[f.id];u=u.replace(new RegExp(p.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],p=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],u={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[p=>{const x=r(this,p);d[0].apply(null,[x])},p=>{d[1]&&d[1].apply(null,p)},arguments[2]]):h.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[l]=u[l]});const o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function fl(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function sp(i,t){t.version>102||Ss(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const cd=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:sp,shimAddTrackRemoveTrack:ip,shimAddTrackRemoveTrackWithNative:np,shimGetSendersWithDtmf:tp,shimGetUserMedia:Jf,shimMediaStream:Qf,shimOnTrack:jf,shimPeerConnection:fl,shimSenderReceiverGetStats:ep},Symbol.toStringTag,{value:"Module"}));function rp(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){rh("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){const a=n.prototype.getSettings;n.prototype.getSettings=function(){const o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){const a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function ky(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function ap(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function pl(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function op(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function cp(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function lp(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ss(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function hp(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){rh("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function up(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function dp(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=e.apply(this,arguments);if(r){const{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function fp(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function pp(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function mp(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const ld=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:dp,shimCreateAnswer:mp,shimCreateOffer:pp,shimGetDisplayMedia:ky,shimGetParameters:fp,shimGetStats:op,shimGetUserMedia:rp,shimOnTrack:ap,shimPeerConnection:pl,shimRTCDataChannel:up,shimReceiverGetStats:lp,shimRemoveStream:hp,shimSenderGetStats:cp},Symbol.toStringTag,{value:"Module"}));function gp(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function _p(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function xp(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let o=function(c,l,h){const u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(c,l,h){const u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(c,l,h){const u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=o}function vp(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(yp(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}).bind(t))}function yp(i){return i&&i.video!==void 0?Object.assign({},i,{video:Kf(i.video)}):i}function Sp(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(rh("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Mp(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function bp(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function wp(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const hd=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:wp,shimCallbacksAPI:xp,shimConstraints:yp,shimCreateOfferLegacy:bp,shimGetUserMedia:vp,shimLocalStreamsAPI:gp,shimRTCIceServerUrls:Sp,shimRemoteStreamsAPI:_p,shimTrackEventTransceiver:Mp},Symbol.toStringTag,{value:"Module"}));function Fy(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var mc={exports:{}},ud;function zy(){return ud||(ud=1,(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
`).map(n=>n.trim())},t.splitSections=function(e){return e.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},t.getDescription=function(e){const n=t.splitSections(e);return n&&n[0]},t.getMediaSections=function(e){const n=t.splitSections(e);return n.shift(),n},t.matchPrefix=function(e,n){return t.splitLines(e).filter(s=>s.indexOf(n)===0)},t.parseCandidate=function(e){let n;e.indexOf("a=candidate:")===0?n=e.substring(12).split(" "):n=e.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},t.writeCandidate=function(e){const n=[];n.push(e.foundation);const s=e.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(e.protocol.toUpperCase()),n.push(e.priority),n.push(e.address||e.ip),n.push(e.port);const r=e.type;return n.push("typ"),n.push(r),r!=="host"&&e.relatedAddress&&e.relatedPort!==void 0&&(n.push("raddr"),n.push(e.relatedAddress),n.push("rport"),n.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(n.push("ufrag"),n.push(e.usernameFragment||e.ufrag)),"candidate:"+n.join(" ")},t.parseIceOptions=function(e){return e.substring(14).split(" ")},t.parseRtpMap=function(e){let n=e.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},t.writeRtpMap=function(e){let n=e.payloadType;e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType);const s=e.channels||e.numChannels||1;return"a=rtpmap:"+n+" "+e.name+"/"+e.clockRate+(s!==1?"/"+s:"")+`\r
`},t.parseExtmap=function(e){const n=e.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},t.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&e.direction!=="sendrecv"?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+`\r
`},t.parseFmtp=function(e){const n={},s=e.substring(e.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[a,...o]=s[r].trim().split("=");n[a.trim()]=o.length?o.join("="):void 0}return n},t.writeFmtp=function(e){let n="",s=e.payloadType;if(e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){const r=[];Object.keys(e.parameters).forEach(a=>{e.parameters[a]!==void 0?r.push(a+"="+e.parameters[a]):r.push(a)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},t.parseRtcpFb=function(e){const n=e.substring(e.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},t.writeRtcpFb=function(e){let n="",s=e.payloadType;return e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},t.parseSsrcMedia=function(e){const n=e.indexOf(" "),s={ssrc:parseInt(e.substring(7,n),10)},r=e.indexOf(":",n);return r>-1?(s.attribute=e.substring(n+1,r),s.value=e.substring(r+1)):s.attribute=e.substring(n+1),s},t.parseSsrcGroup=function(e){const n=e.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},t.getMid=function(e){const n=t.matchPrefix(e,"a=mid:")[0];if(n)return n.substring(6)},t.parseFingerprint=function(e){const n=e.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},t.getDtlsParameters=function(e,n){return{role:"auto",fingerprints:t.matchPrefix(e+n,"a=fingerprint:").map(t.parseFingerprint)}},t.writeDtlsParameters=function(e,n){let s="a=setup:"+n+`\r
`;return e.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},t.parseCryptoLine=function(e){const n=e.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},t.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+(typeof e.keyParams=="object"?t.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+`\r
`},t.parseCryptoKeyParams=function(e){if(e.indexOf("inline:")!==0)return null;const n=e.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},t.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},t.getCryptoParameters=function(e,n){return t.matchPrefix(e+n,"a=crypto:").map(t.parseCryptoLine)},t.getIceParameters=function(e,n){const s=t.matchPrefix(e+n,"a=ice-ufrag:")[0],r=t.matchPrefix(e+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},t.writeIceParameters=function(e){let n="a=ice-ufrag:"+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(n+=`a=ice-lite\r
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let o=3;o<r.length;o++){const c=r[o],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const h=t.parseRtpMap(l),u=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(h.parameters=u.length?t.parseFmtp(u[0]):{},h.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(o=>{n.headerExtensions.push(t.parseExtmap(o))});const a=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(o=>{a.forEach(c=>{o.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||o.rtcpFeedback.push(c)})}),n},t.writeRtpDescription=function(e,n){let s="";s+="m="+e+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(a=>{s+=t.writeRtpMap(a),s+=t.writeFmtp(a),s+=t.writeRtcpFb(a)});let r=0;return n.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(a=>{s+=t.writeExtmap(a)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,a=s.fecMechanisms.indexOf("ULPFEC")!==-1,o=t.matchPrefix(e,"a=ssrc:").map(d=>t.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),c=o.length>0&&o[0].ssrc;let l;const h=t.matchPrefix(e,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(p=>parseInt(p,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(d.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:a?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let u=t.matchPrefix(e,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,n.forEach(d=>{d.maxBitrate=u})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(o=>t.parseSsrcMedia(o)).filter(o=>o.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const a=t.matchPrefix(e,"a=rtcp-mux");return n.mux=a.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
`),e.mux&&(n+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(n+="a=ssrc:"+e.ssrc+" cname:"+e.cname+`\r
`),n},t.parseMsid=function(e){let n;const s=t.matchPrefix(e,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},t.parseSctpDescription=function(e){const n=t.parseMLine(e),s=t.matchPrefix(e,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const a=t.matchPrefix(e,"a=sctp-port:");if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const o=t.matchPrefix(e,"a=sctpmap:");if(o.length>0){const c=o[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},t.writeSctpDescription=function(e,n){let s=[];return e.protocol!=="DTLS/SCTP"?s=["m="+e.kind+" 9 "+e.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+e.kind+" 9 "+e.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},t.generateSessionId=function(){return Math.random().toString().substr(2,22)},t.writeSessionBoilerplate=function(e,n,s){let r;const a=n!==void 0?n:2;return e?r=e:r=t.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(mc)),mc.exports}var Ep=zy();const Ys=Fy(Ep),By=nm({__proto__:null,default:Ys},[Ep]);function Ka(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=Ys.parseCandidate(n.candidate);for(const a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Ss(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function ml(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ss(i,"icecandidate",t=>{if(t.candidate){const e=Ys.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Ja(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(o){if(!o||!o.sdp)return!1;const c=Ys.splitSections(o.sdp);return c.shift(),c.some(l=>{const h=Ys.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){const c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=Ys.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function Qa(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const a=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Ss(i,"datachannel",s=>(e(s.channel,s.target),s))}function gl(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function _l(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function ja(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function to(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}const Gy=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:_l,shimAddIceCandidateNullOrEmpty:ja,shimConnectionState:gl,shimMaxMessageSize:Ja,shimParameterlessSetLocalDescription:to,shimRTCIceCandidate:Ka,shimRTCIceCandidateRelayProtocol:ml,shimSendThrowTypeError:Qa},Symbol.toStringTag,{value:"Module"}));function Hy({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=sh,n=Oy(i),s={browserDetails:n,commonShim:Gy,extractVersion:Ar,disableLog:Ny,disableWarnings:Uy,sdp:By};switch(n.browser){case"chrome":if(!cd||!fl||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=cd,ja(i,n),to(i),Jf(i,n),Qf(i),fl(i,n),jf(i,n),ip(i,n),tp(i),ep(i,n),sp(i,n),Ka(i),ml(i),gl(i),Ja(i,n),Qa(i,n),_l(i,n);break;case"firefox":if(!ld||!pl||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=ld,ja(i,n),to(i),rp(i,n),pl(i,n),op(i,n),ap(i),hp(i),cp(i),lp(i),up(i),dp(i,n),fp(i,n),pp(i,n),mp(i,n),Ka(i),gl(i),Ja(i,n),Qa(i,n);break;case"safari":if(!hd||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=hd,ja(i,n),to(i),Sp(i),bp(i),xp(i),gp(i),_p(i),Mp(i),vp(i),wp(i),Ka(i),ml(i),Ja(i,n),Qa(i,n),_l(i,n);break;default:e("Unsupported browser!");break}return s}const dd=Hy({window:typeof window>"u"?void 0:window});function Ms(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Tp{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,a=0;for(;a<n;){const o=Math.min(n,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}}function Vy(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const gc=dd.default||dd,wr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return gc.browserDetails.browser}getVersion(){return gc.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=gc.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Wy=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Ap=()=>Math.random().toString(36).slice(2),fd={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class Xy extends Tp{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=fd,this.browser=wr.getBrowser(),this.browserVersion=wr.getVersion(),this.pack=qf,this.unpack=$f,this.supports=(function(){const e={browser:wr.isBrowserSupported(),webRTC:wr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(fd),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!wr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=Wy,this.randomToken=Ap}}const xn=new Xy,$y="PeerJS: ";class qy{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[$y,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Pt=new qy,ah={},Yy=Object.prototype.hasOwnProperty,_n="~";function Yr(){}Object.create&&(Yr.prototype=Object.create(null),new Yr().__proto__||(_n=!1));function Zy(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Cp(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Zy(e,n||i,s),a=_n?_n+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function eo(i,t){--i._eventsCount===0?i._events=new Yr:delete i._events[t]}function fn(){this._events=new Yr,this._eventsCount=0}fn.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)Yy.call(e,n)&&t.push(_n?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};fn.prototype.listeners=function(t){var e=_n?_n+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};fn.prototype.listenerCount=function(t){var e=_n?_n+t:t,n=this._events[e];return n?n.fn?1:n.length:0};fn.prototype.emit=function(t,e,n,s,r,a){var o=_n?_n+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};fn.prototype.on=function(t,e,n){return Cp(this,t,e,n,!1)};fn.prototype.once=function(t,e,n){return Cp(this,t,e,n,!0)};fn.prototype.removeListener=function(t,e,n,s){var r=_n?_n+t:t;if(!this._events[r])return this;if(!e)return eo(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&eo(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:eo(this,r)}return this};fn.prototype.removeAllListeners=function(t){var e;return t?(e=_n?_n+t:t,this._events[e]&&eo(this,e)):(this._events=new Yr,this._eventsCount=0),this};fn.prototype.off=fn.prototype.removeListener;fn.prototype.addListener=fn.prototype.on;fn.prefixed=_n;fn.EventEmitter=fn;ah=fn;var bs={};Ms(bs,"ConnectionType",()=>qi);Ms(bs,"PeerErrorType",()=>Ge);Ms(bs,"BaseConnectionErrorType",()=>xl);Ms(bs,"DataConnectionErrorType",()=>oh);Ms(bs,"SerializationType",()=>Co);Ms(bs,"SocketEventType",()=>Vi);Ms(bs,"ServerMessageType",()=>ln);var qi=(function(i){return i.Data="data",i.Media="media",i})({}),Ge=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),xl=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),oh=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Co=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Vi=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),ln=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const Rp="1.5.5";class Ky extends ah.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const o=t?"wss://":"ws://";this._baseUrl=o+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Rp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Pt.log("Server message received:",r)}catch{Pt.log("Invalid server message",s.data);return}this.emit(Vi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Pt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Vi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Pt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Pt.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:ln.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(Vi.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Pp{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===qi.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Pt.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Pt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Pt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:ln.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Pt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(xl.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Pt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(xl.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Pt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Pt.log("Listening for data channel"),t.ondatachannel=a=>{Pt.log("Received data channel");const o=a.channel;r.getConnection(e,n)._initializeDataChannel(o)},Pt.log("Listening for remote stream"),t.ontrack=a=>{Pt.log("Received remote stream");const o=a.streams[0],c=r.getConnection(e,n);if(c.type===qi.Media){const l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Pt.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);Pt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Pt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===qi.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:ln.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Ge.WebRTC,s),Pt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(Ge.WebRTC,n),Pt.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();Pt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Pt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:ln.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Ge.WebRTC,s),Pt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(Ge.WebRTC,n),Pt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;Pt.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),Pt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Ge.WebRTC,a),Pt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){Pt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Pt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Ge.WebRTC,e),Pt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Pt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Pt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Pt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Lp extends ah.EventEmitter{emitError(t,e){Pt.error("Error:",e),this.emit("error",new Jy(`${t}`,e))}}class Jy extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Ip extends Lp{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}var wl;const Or=class Or extends Ip{get type(){return qi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Or.ID_PREFIX+xn.randomToken(),this._negotiator=new Pp(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Pt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Pt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Pt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case ln.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case ln.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Pt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Pt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};wl=new WeakMap,or(Or,wl,Or.ID_PREFIX="mc_");let xo=Or;class Qy{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Rp),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Pt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==xn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===xn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Pt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}var El,Tl;const ds=class ds extends Ip{get type(){return qi.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||ds.ID_PREFIX+Ap(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Pp(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Pt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Pt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Pt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(oh.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case ln.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case ln.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Pt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};El=new WeakMap,Tl=new WeakMap,or(ds,El,ds.ID_PREFIX="dc_"),or(ds,Tl,ds.MAX_BUFFERED_AMOUNT=8388608);let vo=ds;class ch extends vo{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>vo.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Pt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class _c extends ch{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Tp,this.serialization=Co.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=$f(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=Vy(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=qf(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);Pt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class jy extends ch{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Co.None}}class tS extends ch{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=xn.chunkedMTU){this.emitError(oh.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Co.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var Al;const kr=class kr extends Lp{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:jy,json:tS,binary:_c,"binary-utf8":_c,default:_c},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:xn.CLOUD_HOST,port:xn.CLOUD_PORT,path:"/",key:kr.DEFAULT_KEY,token:xn.randomToken(),config:xn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==xn.CLOUD_HOST?this._options.secure=xn.isSecure():this._options.host==xn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Pt.setLogFunction(this._options.logFunction),Pt.logLevel=this._options.debug||0,this._api=new Qy(e),this._socket=this._createServerConnection(),!xn.supports.audioVideo&&!xn.supports.data){this._delayedAbort(Ge.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!xn.validateId(n)){this._delayedAbort(Ge.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Ge.ServerError,s))}_createServerConnection(){const t=new Ky(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(Vi.Message,e=>{this._handleMessage(e)}),t.on(Vi.Error,e=>{this._abort(Ge.SocketError,e)}),t.on(Vi.Disconnected,()=>{this.disconnected||(this.emitError(Ge.Network,"Lost connection to server."),this.disconnect())}),t.on(Vi.Close,()=>{this.disconnected||this._abort(Ge.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case ln.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ln.Error:this._abort(Ge.ServerError,n.msg);break;case ln.IdTaken:this._abort(Ge.UnavailableID,`ID "${this.id}" is taken`);break;case ln.InvalidKey:this._abort(Ge.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ln.Leave:Pt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case ln.Expire:this.emitError(Ge.PeerUnavailable,`Could not connect to peer ${s}`);break;case ln.Offer:{const r=n.connectionId;let a=this.getConnection(s,r);if(a&&(a.close(),Pt.warn(`Offer received for existing Connection ID:${r}`)),n.type===qi.Media){const c=new xo(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===qi.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{Pt.warn(`Received malformed connection type:${n.type}`);return}const o=this._getMessages(r);for(const c of o)a.handleMessage(c);break}default:{if(!n){Pt.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):Pt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Pt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ge.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Pt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ge.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Pt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new xo(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Pt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Pt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Pt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;Pt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Pt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Pt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Ge.ServerError,e))}};Al=new WeakMap,or(kr,Al,kr.DEFAULT_KEY="peerjs");let vl=kr;var pd=vl;const Dp="tpt_friend_name",Np=["Hi!","Follow me!","Ride with me!","Nice park!"],md={host:"0.peerjs.com",port:443,path:"/",secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}},eS=1/18;function Zr(i){return typeof i=="object"&&i!==null}function Fn(i){return i.replace(/\s+/g," ").trim().slice(0,16)||"Player"}function nS(){try{const t=localStorage.getItem(Dp);if(t&&t.trim())return Fn(t)}catch{}const i=`Player ${1e3+Math.floor(Math.random()*9e3)}`;return Ro(i),i}function Ro(i){try{localStorage.setItem(Dp,Fn(i))}catch{}}function iS(i){const t=new URLSearchParams(i).get("join");return t&&/^\d{4}$/.test(t)?t:null}function Up(i){return`${window.location.origin}${window.location.pathname}?join=${i}`}function gd(){return String(1e3+Math.floor(Math.random()*9e3))}function _d(i){return`tpt-park-${i}`}function sS(i){return i==="seat"||i==="horse"||i==="coaster"||i==="bumper"||i==="ship"||i==="drop"||i==="swing"}function rS(i){if(!Zr(i))return null;const t=i.shirt,e=i.pants,n=i.shoes,s=i.skin,r=i.hair,a=i.face;return typeof t!="string"||typeof e!="string"||typeof n!="string"||typeof s!="string"||typeof r!="string"||typeof a!="string"?null:{shirt:t,pants:e,shoes:n,skin:s,hair:r,face:a}}function xd(i){if(!Zr(i))return null;const t=rS(i.outfit);if(!t||typeof i.x!="number"||typeof i.y!="number"||typeof i.z!="number"||typeof i.facing!="number"||typeof i.step!="number"||typeof i.moving!="boolean"||typeof i.airborne!="boolean"||typeof i.slash!="number")return null;const e=i.riding===null?null:sS(i.riding)?i.riding:null,n=i.sword===null?null:typeof i.sword=="string"&&bc(i.sword)?i.sword:null;return{x:i.x,y:i.y,z:i.z,facing:i.facing,step:i.step,moving:i.moving,airborne:i.airborne,slash:i.slash,riding:e,outfit:t,sword:n}}function vd(i){if(!Zr(i)||typeof i.t!="string")return null;switch(i.t){case"hello":return typeof i.name=="string"?{t:"hello",name:Fn(i.name)}:null;case"park":return Array.isArray(i.owned)?{t:"park",owned:i.owned.filter(t=>typeof t=="string")}:null;case"pose":{const t=xd(i.pose);return t&&typeof i.name=="string"?{t:"pose",pose:t,name:Fn(i.name)}:null}case"emote":return typeof i.id=="string"&&typeof i.name=="string"&&typeof i.text=="string"?{t:"emote",id:i.id,name:Fn(i.name),text:i.text.slice(0,24)}:null;case"state":{if(!Array.isArray(i.players))return null;const t=[];for(const e of i.players){if(!Zr(e)||typeof e.id!="string"||typeof e.name!="string")continue;const n=xd(e);n&&t.push({id:e.id,name:Fn(e.name),...n})}return{t:"state",players:t}}default:return null}}class aS{constructor(t){tt(this,"hooks");tt(this,"peer",null);tt(this,"hostConn",null);tt(this,"guests",new Map);tt(this,"role","idle");tt(this,"status","idle");tt(this,"code",null);tt(this,"sendClock",0);tt(this,"connectTimer",0);tt(this,"hostAttempts",0);tt(this,"lastCount",1);this.hooks=t}getStatus(){return this.status}getCode(){return this.code}getCount(){return this.role==="host"?1+this.guests.size:this.role==="guest"&&this.status==="connected"?Math.max(2,this.lastCount):this.role==="idle"?0:1}host(){this.leave(!1),this.role="host",this.hostAttempts=0,this.openHost(gd())}join(t){if(!/^\d{4}$/.test(t)){this.setStatus("missing","Host offline / Room not found");return}this.leave(!1),this.role="guest",this.code=t,this.setStatus("connecting","Connecting..."),this.connectTimer=window.setTimeout(()=>{this.status==="connecting"&&this.failJoin()},1e4);try{const e=new pd(md);this.peer=e,e.on("open",()=>{if(this.peer!==e||this.role!=="guest")return;const n=e.connect(_d(t),{reliable:!0});this.hostConn=n,this.bindGuest(n)}),e.on("error",()=>{this.peer===e&&this.failJoin()})}catch{this.failJoin()}}leave(t=!0){var n,s;window.clearTimeout(this.connectTimer),this.connectTimer=0;for(const r of this.guests.values())r.conn.close();this.guests.clear(),(n=this.hostConn)==null||n.close(),this.hostConn=null,(s=this.peer)==null||s.destroy(),this.peer=null;const e=this.role==="guest";this.role="idle",this.code=null,this.lastCount=1,this.hooks.onPlayers([]),e&&this.hooks.onVisitEnd(),t&&this.setStatus("idle","Solo park")}sendEmote(t){var a,o;const e=Np.find(c=>c===t);if(!e||this.role==="idle")return;const n=((a=this.peer)==null?void 0:a.id)??"local",s=Fn(this.hooks.getName()),r={t:"emote",id:n,name:s,text:e};this.role==="host"?this.broadcast(r):(o=this.hostConn)==null||o.send(r)}broadcastPark(){this.role==="host"&&this.broadcast({t:"park",owned:this.hooks.getPark()})}update(t){var s;if(this.role==="idle"||(this.sendClock+=t,this.sendClock<eS))return;this.sendClock=0;const e=this.hooks.getPose(),n=Fn(this.hooks.getName());if(this.role==="guest"){(s=this.hostConn)==null||s.send({t:"pose",pose:e,name:n});return}this.publishRoster(e,n)}openHost(t){this.code=t,this.setStatus("hosting","Hosting");try{const e=new pd(_d(t),md);this.peer=e,e.on("open",()=>{this.peer!==e||this.role!=="host"||this.setStatus("hosting","Hosting")}),e.on("connection",n=>{if(this.peer!==e||this.role!=="host"){n.close();return}this.bindHostGuest(n)}),e.on("error",n=>{if(this.peer!==e||this.role!=="host")return;if((Zr(n)&&typeof n.type=="string"?n.type:"")==="unavailable-id"&&this.hostAttempts<8){this.hostAttempts+=1,e.destroy(),this.peer=null,this.openHost(gd());return}this.leave(!1),this.setStatus("missing","Host offline / Room not found")})}catch{this.leave(!1),this.setStatus("missing","Host offline / Room not found")}}bindHostGuest(t){const e={conn:t,name:"Player",pose:null};this.guests.set(t.peer,e),t.on("open",()=>{t.send({t:"park",owned:this.hooks.getPark()}),this.publishRoster(this.hooks.getPose(),Fn(this.hooks.getName())),this.setStatus("hosting","Hosting")}),t.on("data",n=>{const s=vd(n);if(s)switch(s.t){case"hello":e.name=s.name;return;case"pose":e.name=s.name,e.pose=s.pose;return;case"emote":this.hooks.onEmote(t.peer,s.name,s.text),this.broadcast(s,t.peer);return;case"park":case"state":return;default:{const r=s;throw new Error(`Unhandled friend message ${r}`)}}}),t.on("close",()=>{this.guests.delete(t.peer),this.publishRoster(this.hooks.getPose(),Fn(this.hooks.getName())),this.setStatus("hosting","Hosting")}),t.send({t:"hello",name:Fn(this.hooks.getName())})}bindGuest(t){t.on("open",()=>{window.clearTimeout(this.connectTimer),t.send({t:"hello",name:Fn(this.hooks.getName())}),this.setStatus("connected","Connected")}),t.on("data",e=>{var s;const n=vd(e);if(n)switch(n.t){case"park":this.hooks.onPark(n.owned.filter(Fr));return;case"state":{const r=(s=this.peer)==null?void 0:s.id,a=n.players.filter(o=>o.id!==r);this.lastCount=n.players.length,this.hooks.onPlayers(a),this.setStatus("connected","Connected");return}case"emote":this.hooks.onEmote(n.id,n.name,n.text);return;case"hello":case"pose":return;default:{const r=n;throw new Error(`Unhandled friend message ${r}`)}}}),t.on("close",()=>{this.role==="guest"&&this.failJoin()}),t.on("error",()=>{this.role==="guest"&&this.failJoin()})}publishRoster(t,e){var r;const n=((r=this.peer)==null?void 0:r.id)??"host",s=[{id:n,name:e,...t}];for(const[a,o]of this.guests)o.pose&&s.push({id:a,name:o.name,...o.pose});this.lastCount=s.length,this.hooks.onPlayers(s.filter(a=>a.id!==n)),this.broadcast({t:"state",players:s}),this.setStatus("hosting","Hosting")}broadcast(t,e){for(const[n,s]of this.guests)n===e||!s.conn.open||s.conn.send(t)}failJoin(){this.role==="guest"&&(this.leave(!1),this.setStatus("missing","Host offline / Room not found"))}setStatus(t,e){this.status=t,this.hooks.onStatus(t,e,this.getCount(),this.code)}}const Op=new R(28,46,18).normalize();function oS(){const i=new Pi({side:hn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:Op.clone()},night:{value:0},golden:{value:0}},vertexShader:`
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
    `}),t=new Z(new zt(340,28,18),i);return t.frustumCulled=!1,t}function cS(){const t=new Float32Array(540);for(let s=0;s<180;s++){const r=Math.random()*Math.PI*2,a=.18+Math.random()*.78,o=Math.sqrt(Math.max(.05,1-a*a));t[s*3]=Math.cos(r)*o*300,t[s*3+1]=a*300,t[s*3+2]=Math.sin(r)*o*300}const e=new Pe;e.setAttribute("position",new sn(t,3));const n=new bo(e,new $i({color:16054271,size:1.8,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return n.frustumCulled=!1,n}function lS(i,t,e,n){i.traverse(s=>{if(!(s instanceof Z))return;const r=s.material;r instanceof Pi&&r.uniforms.night&&(r.uniforms.night.value=e,r.uniforms.golden.value=n),r instanceof Ce&&s.geometry instanceof zt&&(r.opacity=s.geometry.parameters.radius>10?.28*(1-e):1,r.transparent=!0,r.color.setHex(e>.55?14542591:n>.4?16765066:16774340))}),t&&t.material instanceof $i&&(t.material.opacity=Math.max(0,e*.95))}function hS(){const i=new Z(new zt(7.5,16,12),new Ce({color:16774340,fog:!1}));i.position.copy(Op).multiplyScalar(210);const t=new Z(new zt(13,16,12),new Ce({color:16769154,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));return i.add(t),i}function uS(){const i=[],t=new go({color:16777215,transparent:!0,opacity:.88});for(let e=0;e<12;e++){const n=new kt,s=(r,a,o,c)=>{const l=new Z(new zt(r,12,10),t);l.position.set(a,o,c),l.scale.y=.62,n.add(l)};s(3.1,0,0,0),s(2.2,2.8,.25,.3),s(1.9,-2.5,.1,-.25),s(1.6,.5,.85,.35),s(1.3,1.4,-.15,-1.1),n.position.set(-110+e*20,26+e%4*2.4,-70+e%5*28),n.userData.speed=.45+e%3*.12,i.push(n)}return i}function dS(i){const t=new go({color:6134346}),e=new go({color:7311202}),n=new zt(1,12,8),s=[];for(let p=0;p<18;p++){const x=p/18*Math.PI*2,m=168+p%3*10;s.push([Math.cos(x)*m,Math.sin(x)*m,18+p%4*4,10+p%3*3])}const r=new Sn(n,t,s.length),a=new Re;s.forEach(([p,x,m,g],y)=>{a.position.set(p,g*.15,x),a.scale.set(m,g,m*.85),a.updateMatrix(),r.setMatrixAt(y,a.matrix)}),r.castShadow=!1,r.receiveShadow=!1,i.add(r);const o=[];for(let p=0;p<14;p++){const x=p/14*Math.PI*2+.2;o.push([Math.cos(x)*210,Math.sin(x)*210])}const c=new Sn(n,e,o.length);o.forEach(([p,x],m)=>{a.position.set(p,4,x),a.scale.set(28,16,22),a.updateMatrix(),c.setMatrixAt(m,a.matrix)}),i.add(c);const l=new wt(.4,.55,3.2,5),h=new zt(2.1,7,5),u=[];for(let p=0;p<28;p++){const x=p/28*Math.PI*2,m=148+p%4*3;u.push([Math.cos(x)*m,Math.sin(x)*m])}const d=new Sn(l,k(7162945),u.length),f=new Sn(h,Ao(3046706),u.length);u.forEach(([p,x],m)=>{a.position.set(p,1.6,x),a.scale.setScalar(1),a.updateMatrix(),d.setMatrixAt(m,a.matrix),a.position.set(p,4.1,x),a.scale.setScalar(.9+m%3*.12),a.updateMatrix(),f.setMatrixAt(m,a.matrix)}),d.castShadow=!1,f.castShadow=!1,i.add(d,f)}function fS(i,t){const e=[],n=new Map;for(const[l,h]of t){const u=Math.abs(l)<8?`z:${l.toFixed(1)}`:`x:${h.toFixed(1)}`,d=n.get(u)??[];d.push([l,h]),n.set(u,d)}for(const l of n.values()){l.sort((h,u)=>h[0]-u[0]||h[1]-u[1]);for(let h=0;h<l.length-1;h++){const[u,d]=l[h],[f,p]=l[h+1];if(!(Math.hypot(f-u,p-d)>14))for(let m=1;m<=5;m++){const g=m/6,y=Math.sin(g*Math.PI)*.55,T=new R(u+(f-u)*g,4.15-y,d+(p-d)*g);e.push(T)}}}if(!e.length)return;const s=k(16774064,{emissive:new Dt(16769154),emissiveIntensity:1.15,roughness:.28});s.userData.baseGlow=1.15;const r=new Sn(new zt(.11,6,5),s,e.length),a=new Re;e.forEach((l,h)=>{a.position.copy(l),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!1,i.add(r);const o=[];for(const l of n.values()){l.sort((h,u)=>h[0]-u[0]||h[1]-u[1]);for(let h=0;h<l.length-1;h++){const[u,d]=l[h],[f,p]=l[h+1];if(Math.hypot(f-u,p-d)>14)continue;let x=new R(u,4.2,d);for(let m=1;m<=6;m++){const g=m/6,y=Math.sin(g*Math.PI)*.55,T=new R(u+(f-u)*g,4.2-y,d+(p-d)*g);o.push(x.x,x.y,x.z,T.x,T.y,T.z),x=T}}}const c=new Pe;c.setAttribute("position",new oe(o,3)),i.add(new C0(c,new xf({color:7166528,transparent:!0,opacity:.7})))}function pS(i){const t=[],e=[15022389,16763432,2001125,4431943,11225020,16740419],n=[{x1:-16,z1:18,x2:16,z2:18,y:6.2},{x1:-16,z1:-2,x2:16,z2:-2,y:6.2},{x1:-8,z1:70,x2:8,z2:70,y:7.4}];for(const s of n)for(let a=0;a<9;a++){const o=(a+.5)/9,c=new Z(new dn(.28,.7,3),k(e[a%e.length],{roughness:.48,metalness:.02,clearcoat:.2}));c.position.set(s.x1+(s.x2-s.x1)*o,s.y,s.z1+(s.z2-s.z1)*o),c.rotation.x=Math.PI,c.userData.phase=a*.7+s.z1,i.add(c),t.push(c)}return t}function mS(i,t){const e=[],n=[15753874,16772696,16740419,11225020,16777215,15684432];t.forEach(([o,c],l)=>{for(let h=0;h<6;h++){const u=h/6*Math.PI*2;e.push({x:o+Math.cos(u)*.85,z:c+Math.sin(u)*.85,color:n[(l+h)%n.length]})}});const s=new Sn(new wt(.03,.04,.28,4),Ao(3046706),e.length),r=new Sn(new zt(.12,6,5),k(16777215),e.length),a=new Re;e.forEach((o,c)=>{a.position.set(o.x,.16,o.z),a.updateMatrix(),s.setMatrixAt(c,a.matrix),a.position.set(o.x,.34,o.z),a.updateMatrix(),r.setMatrixAt(c,a.matrix),r.setColorAt(c,new Dt(o.color))}),s.castShadow=!1,r.castShadow=!1,r.instanceColor&&(r.instanceColor.needsUpdate=!0),i.add(s,r)}function gS(i){const t=[{x:-5.5,z:56,yaw:.2,text:"PLAZA & RIDES"},{x:5.5,z:30,yaw:-.4,text:"FOOD COURT"},{x:-18,z:12,yaw:1.2,text:"TYCOON YARD"},{x:14,z:-16,yaw:-.8,text:"CAROUSEL"},{x:64,z:20,yaw:-1.1,text:"THRILL PLAZA"},{x:20,z:-64,yaw:.3,text:"NORTH WING"}];for(const e of t){const n=new kt;n.position.set(e.x,0,e.z),n.rotation.y=e.yaw;const s=new Z(new wt(.08,.1,2.6,6),Ue(9479342));s.position.y=1.3;const r=new Z(new $(2.4,.7,.1),k(1402304));r.position.set(.7,2.15,0);const a=je(e.text,"#fffde7","rgba(13, 71, 161, 0.82)");a.position.set(.7,2.15,.12),a.scale.set(2.6,.7,1),n.add(s,r,a),i.add(n)}}function _S(i){const t=[],e=k(11789820,{emissive:new Dt(5227511),emissiveIntensity:.45,transparent:!0,opacity:.72,roughness:.12,metalness:.05});e.userData.baseGlow=.45;for(let o=0;o<6;o++){const c=o/6*Math.PI*2,l=new Z(new wt(.05,.09,1.6,6),e);l.position.set(Math.cos(c)*1.7,1.7,Math.sin(c)*1.7),l.castShadow=!1,i.add(l),t.push(l)}const n=48,s=new Float32Array(n*3);for(let o=0;o<n;o++)s[o*3]=(Math.random()-.5)*2.4,s[o*3+1]=2.2+Math.random()*2.2,s[o*3+2]=(Math.random()-.5)*2.4;const r=new Pe;r.setAttribute("position",new sn(s,3));const a=new bo(r,new $i({color:14808574,size:.18,transparent:!0,opacity:.7,depthWrite:!1}));return i.add(a),{jets:t,mist:a}}function xS(i,t,e){for(const n of i.clouds)n.position.x+=t*n.userData.speed,n.position.x>130&&(n.position.x=-130);for(const n of i.pennants)n.rotation.z=Math.sin(e*3.2+n.userData.phase)*.28,n.rotation.y=Math.sin(e*2.1+n.userData.phase)*.18;for(let n=0;n<i.jets.length;n++){const s=i.jets[n],r=.85+Math.sin(e*4+n)*.22;s.scale.y=r,s.position.y=1.35+r*.45}if(i.mist){const n=i.mist.geometry.getAttribute("position");if(n instanceof sn){for(let s=0;s<n.count;s++){let r=n.getY(s)+t*(.7+s%5*.08);r>4.6&&(r=2.1),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(e*2+s)*t*.15)}n.needsUpdate=!0}}}class vS extends ff{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new $;t.deleteAttribute("uv");const e=new hl({side:hn}),n=new hl,s=new j0(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Z(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Sn(t,n,6),o=new Re;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Z(t,Hs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Z(t,Hs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new Z(t,Hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new Z(t,Hs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new Z(t,Hs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new Z(t,Hs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Hs(i){return new go({color:0,emissive:16777215,emissiveIntensity:i})}function yS(i){const t=[];return i.traverse(e=>{if(!(e instanceof Z))return;const n=e.material;n instanceof Qn&&(n.userData.baseEmissive=n.emissive.clone(),n.userData.baseIntensity=n.emissiveIntensity,t.push(n))}),t}function xc(i){const t=new kt;for(let n=0;n<3;n++){const s=new Z(new zt(.12+n*.03,8,6),k(16764370,{transparent:!0,opacity:.72,emissive:new Dt(16747136),emissiveIntensity:.55}));s.position.set((n-1)*.2,.72+n*.16,.08),t.add(s)}const e=new Z(new zt(.07,8,6),k(16732754,{emissive:new Dt(16717636),emissiveIntensity:1.2}));return e.position.set(.28,.86,.12),t.add(e),i.head.add(t),t}function yd(i,t){var n;const e=new Z(new zt(1.28,24,16),k(t,{roughness:.35,metalness:.02}));e.scale.set(1.02,.9,.58),e.position.y=3.54,e.castShadow=!0,(n=i.torso.parent)==null||n.add(e)}function SS(i){let t,e=null,n=null;const s=new kt;switch(i){case"scout":{t=ci({shirt:15684432,pants:6111287,skin:16108848,face:!0,faceStyle:"angry",accessory:"none",accent:12986408,outfit:"hoodie",hair:"spiky",hairColor:4073251,pantsStyle:"jeans",shoeStyle:"black"}),e=xc(t),s.scale.setScalar(1);break}case"heavy":{t=ci({shirt:2635155,pants:2171169,skin:15843965,face:!0,faceStyle:"furious",accessory:"none",accent:16766287,outfit:"varsity",hair:"bacon",hairColor:2171169,pantsStyle:"jeans",backpack:!0,shoeStyle:"black"}),yd(t,1713022),e=xc(t),s.scale.setScalar(1.22);break}case"boss":{t=ci({shirt:4854924,pants:3218322,skin:16108848,face:!0,faceStyle:"rage",accessory:"none",accent:16717636,outfit:"varsity",hair:"spiky",hairColor:1710618,pantsStyle:"jeans",shoeStyle:"red"}),yd(t,6953882),e=xc(t),n=new Z(new de(2.45,.11,8,28),k(16717636,{emissive:new Dt(16717636),emissiveIntensity:1.25,transparent:!0,opacity:.85})),n.rotation.x=Math.PI/2,n.position.y=.16,t.root.add(n);const r=new Z(new $(.7,.42,.08),k(16773494,{emissive:new Dt(16771584),emissiveIntensity:.7}));r.position.set(0,3.7,.64),t.root.add(r),s.scale.setScalar(1.58);break}default:{const r=i;throw new Error(`Unhandled customer ${r}`)}}return s.add(t.root),{root:s,kind:i,body:t,leftArm:t.leftArm,rightArm:t.rightArm,leftLeg:t.leftLeg,rightLeg:t.rightLeg,steam:e,aura:n,flashMats:yS(s)}}function MS(i,t,e,n,s){Za(i.body,t,e,n>.12,0);const r=e?Math.abs(Math.sin(t*1.15))*.16:0;i.root.position.y=n+r,i.leftArm.rotation.z=e?.18:.08,i.rightArm.rotation.z=e?-.18:-.08,i.steam&&i.steam.children.forEach((a,o)=>{a.position.y=1.02+o*.2+Math.sin(s*7+o)*.08,a.scale.setScalar(.85+Math.abs(Math.sin(s*5+o))*.35)}),i.aura&&i.aura.material instanceof Qn&&(i.aura.rotation.z=s*1.4,i.aura.material.emissiveIntensity=1.05+Math.sin(s*5)*.4,i.aura.material.userData.baseIntensity=i.aura.material.emissiveIntensity)}function bS(i,t){const e=Math.max(0,Math.min(1,t));if(i.kind==="scout"){i.rightArm.rotation.x=-2.2*e,i.leftArm.rotation.x=-.7*e,i.rightArm.rotation.z=.4*e;return}i.leftLeg.rotation.x=-.85*e,i.rightLeg.rotation.x=.35*e,i.leftArm.rotation.x=-1.4*e,i.rightArm.rotation.x=-1.4*e,i.body.root.position.y=.18*e}function wS(i,t){if(!(t<=.02))for(const e of i.flashMats){const n=typeof e.userData.baseIntensity=="number"?e.userData.baseIntensity:e.emissiveIntensity;n<.45||(e.emissiveIntensity=n+t*1.4)}}function ES(i,t){for(const e of i.flashMats){const n=e.userData.baseEmissive,s=typeof e.userData.baseIntensity=="number"?e.userData.baseIntensity:e.emissiveIntensity;t>.05?(e.emissive.setRGB(t,t*.22,t*.12),e.emissiveIntensity=1.05):n&&(e.emissive.copy(n),e.emissiveIntensity=s)}}function vc(i){switch(i){case"scout":return{name:"Grumpy Guest",hp:3,bounty:12,coins:2,speed:6.4,plateY:8.5};case"heavy":return{name:"Raging VIP",hp:7,bounty:28,coins:3,speed:4.5,plateY:10.1};case"boss":return{name:"Mega Critic Boss",hp:16,bounty:90,coins:5,speed:3.7,plateY:12.4};default:{const t=i;throw new Error(`Unhandled customer ${t}`)}}}const za=["😡","REFUND!","NO STARS!","TOO SLOW!"];function N(i,t,e=0,n=0,s=0){const r=new Z(i,t);return r.position.set(e,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function He(i,t=.7){return k(i,{emissive:new Dt(i),emissiveIntensity:t,roughness:.28})}function rr(i,t,e,n,s,r,a){for(let o=0;o<e;o++){const c=o/e*Math.PI*2,l=N(new zt(.14,6,5),He(o%2?r:a,1.05),Math.cos(c)*n,s,Math.sin(c)*n);l.castShadow=!1,l.userData.chase=o,i.add(l),t.marquees.push(l)}}function Mn(i,t,e,n,s=0){const r=new kt;return r.position.set(t,e,n),r.rotation.y=s,i.add(r),r}function TS(){return{carousel:[],ferris:[],pirate:[],coaster:[],droptower:[],bumpers:[],teacups:[],flume:[],swinger:[],haunted:[],rocket:[]}}function AS(i,t){const e={carousel:null,horses:[],ferris:null,coasterCurve:null,coasterTrain:null,pirate:null,dropCarriage:null,dropBeacon:null,bumpers:[],bumperBounds:null,fountain:null,teacups:null,teacupCups:[],flumeCurve:null,flumeBoats:[],flumeT:0,flumeSplash:null,swinger:null,swings:[],hauntedCurve:null,hauntedCarts:[],hauntedT:0,rocketHub:null,cottonSpinners:[],seats:TS(),benchSeats:[],marquees:[],pennants:[],jets:[],mist:null,nightBoost:0},n=hy(),s=k(11576460,{roughness:.7,metalness:.02,clearcoat:.08}),r=(l,h,u,d)=>{const f=n.clone();f.repeat.set(Math.max(1,l/4),Math.max(1,h/4)),f.needsUpdate=!0;const p=N(new $(l,.16,h),k(16777215,{map:f,roughness:.62,metalness:.04,clearcoat:.18}),u,.09,d);p.castShadow=!1,i.add(p),l>=h?(i.add(N(new $(l,.18,.22),s,u,.12,d+h/2)),i.add(N(new $(l,.18,.22),s,u,.12,d-h/2))):(i.add(N(new $(.22,.18,h),s,u+l/2,.12,d)),i.add(N(new $(.22,.18,h),s,u-l/2,.12,d)))};r(12,196,0,4),r(196,10,0,8),r(8,96,48,-8),r(8,88,-48,0),r(70,8,8,40),r(56,8,-10,-28),r(10,150,78,-8),r(120,9,28,-78),r(9,70,78,48),r(46,8,86,-28),e.fountain=CS();const a=_S(e.fountain);e.jets=a.jets,e.mist=a.mist,i.add(e.fountain),t.addSolid(0,8,7.2,7.2,1.3,!1),i.add(RS()),t.addSolid(-7.2,80,2.2,2.2,11,!1),t.addSolid(7.2,80,2.2,2.2,11,!1),t.addSolid(-12.5,78.5,4.2,3.4,3.2,!1),t.addSolid(12.5,78.5,4.2,3.4,3.2,!1);const o=[];for(let l=-5;l<=5;l++)l!==0&&o.push([-10,l*12],[10,l*12+4],[l*14,52],[l*14,-52]);o.push([-98,20],[98,-10],[-96,-48],[100,56],[-30,78],[34,82],[-88,64],[96,-64],[-40,-96],[18,-100],[88,-96]),PS(i,o);const c=[];for(let l=-96;l<=96;l+=12)c.push([-7.2,l],[7.2,l]);for(let l=-84;l<=84;l+=12)Math.abs(l)<8||c.push([l,14.2],[l,1.8]);for(let l=-84;l<=72;l+=12)c.push([70.8,l],[85.2,l]);for(let l=-36;l<=96;l+=12)c.push([l,-71.8],[l,-84.2]);LS(i,c),fS(i,c),e.pennants=pS(i),gS(i);for(const[l,h]of[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[72,8],[72,-36],[72,-64],[24,-72],[-8,-72],[88,40]]){const u=IS(l,h);i.add(u),e.benchSeats.push({mount:Mn(u,-1.28,.71,.32,0),pose:"seat"},{mount:Mn(u,1.28,.71,.32,0),pose:"seat"}),i.add(DS(l+2.4,h)),i.add(NS(l-2.2,h+1.2))}return mS(i,[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[-13.6,16],[18.4,16],[4.2,10.2],[-4.2,5.8],[20,2],[-22,36],[46,-20],[72,8],[72,-36],[24,-72],[88,40]]),US(i),OS(i,t),e}function CS(){const i=new kt;i.position.set(0,0,8);const t=N(new wt(4.4,4.8,.7,28),k(15527921),0,.35,0),e=N(new wt(3.8,3.8,.18,28),He(5227511,.35),0,.72,0);e.castShadow=!1;const n=N(new wt(.45,.6,2.4,12),k(16119285),0,1.8,0),s=N(new wt(1.5,1.1,.35,16),k(16777215),0,3.05,0),r=N(new zt(.35,10,8),He(11789820,.8),0,3.7,0);r.castShadow=!1,r.userData.spray=!0,i.add(t,e,n,s,r);const a=je("CENTRAL PLAZA","#fff8e1");return a.position.set(0,5.4,0),i.add(a),i}function RS(){const i=new kt,t=N(new $(2.2,11,2.2),k(12986408),-7.2,5.5,80),e=N(new $(2.2,11,2.2),k(12986408),7.2,5.5,80),n=N(new de(7.2,.55,8,24,Math.PI),k(16766287),0,11,80);n.rotation.z=Math.PI;const s=N(new $(12.5,1.6,.3),k(1402304),0,12.6,80),r=je("THEME PARK","#fffde7");r.position.set(0,14.4,80),i.add(t,e,n,s,r);for(const a of[-12.5,12.5]){const o=N(new $(4.2,3.2,3.4),k(16775393),a,1.6,78.5),c=N(new $(4.8,.35,4),k(15022389),a,3.35,78.5),l=N(new $(2.2,1.2,.08),He(8508666,.25),a,1.8,80.25);l.castShadow=!1,i.add(o,c,l)}return i}function PS(i,t){const e=new wt(.28,.38,2.4,6),n=new zt(1.55,8,6),s=new Sn(e,k(7162945),t.length),r=new Sn(n,Ao(4431943),t.length),a=new Re;t.forEach(([o,c],l)=>{a.position.set(o,1.2,c),a.scale.setScalar(.9+l%3*.12),a.updateMatrix(),s.setMatrixAt(l,a.matrix),a.position.set(o,3.1,c),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),s.castShadow=!0,r.castShadow=!1,i.add(s,r)}function LS(i,t){const e=new Sn(new wt(.1,.14,4.2,6),k(3622735),t.length),n=He(16769154,.95);n.userData.baseGlow=.95;const s=new Sn(new zt(.38,8,6),n,t.length),r=new Re;t.forEach(([a,o],c)=>{r.position.set(a,2.1,o),r.scale.setScalar(1),r.updateMatrix(),e.setMatrixAt(c,r.matrix),r.position.set(a,4.35,o),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}),e.castShadow=!1,s.castShadow=!1,i.add(e,s)}function IS(i,t){const e=new kt;e.position.set(i,0,t);const n=k(16777215,{map:qr(),roughness:.58,metalness:.04,clearcoat:.16});return e.add(N(new $(5.8,.18,2.15),n,0,.62,.28)),e.add(N(new $(5.8,1.45,.14),n,0,1.38,-1.92)),e.add(N(new $(.14,.56,1.55),Ue(9479342),-2.45,.3,.18)),e.add(N(new $(.14,.56,1.55),Ue(9479342),2.45,.3,.18)),e}function DS(i,t){const e=new kt;return e.position.set(i,0,t),e.add(N(new wt(.7,.6,.55,10),k(12364452),0,.28,0)),e.add(N(new zt(.55,8,6),k(6732650),0,.85,0)),e.add(N(new zt(.16,6,5),k(15753874),.2,1.15,.1)),e}function NS(i,t){return N(new wt(.32,.28,.9,10),k(4545124),i,.45,t)}function US(i){const t=(e,n,s,r)=>{const a=N(new zt(1,12,8),Ao(3046706),s,.7,r);a.scale.set(e,.85,n),a.castShadow=!1,i.add(a)};for(let e=-88;e<=64;e+=8)e>24&&e<40||t(1.5,2.4,64.5,e);for(let e=-28;e<=92;e+=8)t(2.4,1.5,e,-66);for(let e=44;e<=68;e+=8)t(1.4,2.2,62,e)}function OS(i,t){const e=[];for(let a=-112;a<=112;a+=4)Math.abs(a)<10||e.push([a,114],[a,-114]);for(let a=-110;a<=110;a+=4)a>24&&a<40?e.push([-114,a]):e.push([114,a],[-114,a]);const n=new Sn(new $(.16,1.8,.16),k(4073251),e.length),s=new Re;e.forEach(([a,o],c)=>{s.position.set(a,.9,o),s.updateMatrix(),n.setMatrixAt(c,s.matrix)}),n.castShadow=!1,i.add(n);const r=(a,o,c,l)=>{const h=N(new $(a,.08,o),k(6111287),c,1.45,l);h.castShadow=!1,i.add(h)};r(102,.08,-61,114),r(102,.08,61,114),r(224,.08,0,-114),r(.08,136,114,-46),r(.08,72,114,76),r(.08,224,-114,0),t.addSolid(-61,114,102,.4,1.8,!1),t.addSolid(61,114,102,.4,1.8,!1),t.addSolid(0,-114,224,.4,1.8,!1),t.addSolid(114,-46,.4,136,1.8,!1),t.addSolid(114,76,.4,72,1.8,!1),t.addSolid(-114,0,.4,224,1.8,!1)}function kS(i,t,e){const n=new kt;n.position.set(20,0,-8);const s=N(new wt(9.3,9.5,.85,32),k(16777215,{map:Bf("#f0b429"),roughness:.4,metalness:.12}),0,.5,0),r=N(new de(9.3,.14,8,32),Ue(16766287),0,.95,0);r.rotation.x=Math.PI/2,n.add(s,r),rr(n,t,16,9.05,1.05,16773494,16747136);const a=new kt;for(let l=0;l<12;l++){const h=N(new wt(9.5,9.7,.2,8,1,!1,l/12*Math.PI*2,Math.PI/6),k(16777215,{map:ys(l%2?"#ffffff":"#e53935",l%2?"#ffebee":"#ffffff"),roughness:.46}),0,9.15,0);h.rotation.x=.16,a.add(h);const u=N(new zt(.16,6,5),He(16774557,1),Math.cos(l/12*Math.PI*2)*9.1,8.8,Math.sin(l/12*Math.PI*2)*9.1);u.castShadow=!1,a.add(u)}const o=N(new dn(9.7,2.6,16),k(12986408),0,10.45,0),c=N(new zt(.42,10,8),k(16766287),0,11.95,0);a.add(o,c),n.add(a),t.horses=[],t.seats.carousel=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,u=new kt;u.position.set(Math.cos(h)*6.35,2.42,Math.sin(h)*6.35),u.rotation.y=-h+Math.PI/2;const d=l%2?16777215:16764032,f=N(new gs(.9,2.05,4,8),k(d),0,.22,0);f.rotation.z=Math.PI/2;const p=N(new gs(.3,.85,3,6),k(d),1.28,.95,0);p.rotation.z=-.55;const x=N(new zt(.42,8,6),k(l%2?16448250:16769202),1.82,1.42,0),m=N(new $(1.7,.22,1.95),k(12986408),-.08,1.12,0);u.add(f,p,x,m),u.userData.baseY=2.42,u.userData.phase=l*.8,n.add(u),t.horses.push(u);const g=N(new wt(.09,.09,7.6,8),Ue(16769154),Math.cos(h)*6.35,5.15,Math.sin(h)*6.35);n.add(g),t.seats.carousel.push({mount:Mn(u,-.08,1.23,0,Math.PI/2),pose:"horse"})}i.add(n),t.carousel=n,e.addSolid(20,-8,16,16,.95,!0)}function FS(i,t,e){const o=new kt;o.position.set(50,18,-36);const c=N(new de(14,.26,8,48),Ue(16119802),0,0,.45),l=N(new de(14,.26,8,48),Ue(16119802),0,0,-.45),h=He(4244735,.85),u=He(16744619,.85);h.userData.baseGlow=.85,u.userData.baseGlow=.85;const d=N(new de(14,.08,8,48),h,0,0,.72),f=N(new de(14,.08,8,48),u,0,0,-.72);d.castShadow=!1,f.castShadow=!1,o.add(c,l,d,f),rr(o,t,18,14,0,16773494,8444159),t.seats.ferris=[];for(let m=0;m<12;m++){const g=m/12*Math.PI*2,y=N(new wt(.08,.08,14,6),k(13621468),Math.cos(g)*14*.5,Math.sin(g)*14*.5,0);y.rotation.z=g-Math.PI/2,o.add(y);const T=new kt;T.position.set(Math.cos(g)*14,Math.sin(g)*14,0);const w=N(new wt(.08,.08,3.4,6),k(9479342),0,1.7,0),A=N(new $(4.9,.18,6.3),k(m%2?16772696:16740419),0,-2.72,.15),b=N(new $(3.35,.3,1.75),k(6111287),0,-2.38,-.12),_=N(new $(3.35,1.95,.14),k(5125166),0,-1.38,-2.28),M=N(new $(.1,.95,5.6),k(16775393),-2.35,-2.05,.2),L=N(new $(.1,.95,5.6),k(16775393),2.35,-2.05,.2),C=N(new $(4.5,.18,.12),k(16775393),0,-.92,2.55),O=N(new dn(2.7,.7,4),k(1402304),0,3.85,.1);O.rotation.y=Math.PI/4;const F=N(new $(.1,5.4,.1),k(16775393),-2.3,.05,2.85),D=N(new $(.1,5.4,.1),k(16775393),2.3,.05,2.85),H=N(new $(.1,5.4,.1),k(16775393),-2.3,.05,-2.75),G=N(new $(.1,5.4,.1),k(16775393),2.3,.05,-2.75);T.add(w,A,b,_,M,L,C,O,F,D,H,G),T.userData.cabin=!0,o.add(T),t.seats.ferris.push({mount:Mn(T,0,-2.23,-.06,0),pose:"seat"})}const p=N(new wt(1.35,1.35,1.4,16),k(16766287),0,0,0);p.rotation.x=Math.PI/2,o.add(p);for(let m=0;m<12;m++){const g=m/12*Math.PI*2,y=N(new zt(.18,6,5),He(16773494,1),Math.cos(g)*1.6,Math.sin(g)*1.6,.85);y.castShadow=!1,o.add(y)}i.add(o);const x=m=>{const g=N(new wt(.34,.5,20,8),Ue(11583173),50+m*4.2,9.2,-36);g.rotation.z=m*.26,i.add(g)};x(-1),x(1),i.add(N(new $(10,.55,4),k(5533306),50,.3,-36)),t.ferris=o,e.addSolid(50,-36,10,5,1.2,!1)}function zS(i,t,e){const n=new Xr([new R(-42,2.2,-42),new R(-34,8.5,-52),new R(-22,14.5,-58),new R(-12,7.2,-52),new R(-16,4.4,-40),new R(-28,9.6,-34),new R(-40,3.4,-32),new R(-48,2.4,-38)],!0);t.coasterCurve=n;const s=Ue(15527921);for(const l of[-.38,.38]){const h=n.getSpacedPoints(120).map((f,p,x)=>{const g=x[(p+1)%x.length].clone().sub(f).normalize(),y=new R(-g.z,0,g.x).normalize().multiplyScalar(l);return f.clone().add(y)}),u=new Xr(h,!0),d=new Z(new Yl(u,168,.09,6,!0),s);d.castShadow=!0,i.add(d)}const r=n.getSpacedPoints(18);for(const l of r)l.y<2.6||(i.add(N(new wt(.16,.2,l.y,6),k(7901340),l.x,l.y/2,l.z)),i.add(N(new $(1.1,.12,.12),k(9479342),l.x,l.y-.2,l.z)));const a=N(new $(10,.45,6.2),k(16777215,{map:qr(),roughness:.55}),-42,2.15,-42),o=N(new $(10.6,.28,6.8),k(16777215,{map:ys("#c62828","#fff8e1"),roughness:.48}),-42,7.1,-42);i.add(a,o);for(let l=0;l<8;l++){const h=N(new zt(.12,6,5),He(l%2?16773494:16747136,1.05),-46.2+l*1.2,6.85,-38.7);h.castShadow=!1,h.userData.chase=l,i.add(h),t.marquees.push(h)}for(const l of[-44.6,-39.4])i.add(N(new $(9.2,.12,.12),k(16774557),-42,3.4,l));e.addSolid(-42,-42,10,6.2,2.4,!0);const c=new kt;t.seats.coaster=[];for(let l=0;l<4;l++){const h=new kt;h.userData.offset=l*.058;const u=N(new $(3.55,.7,5.8),k(l===0?16772696:2733814),0,.15,.35),d=N(new $(3.15,.3,1.7),k(3622735),0,.62,-.15),f=N(new $(3.15,1.75,.14),k(2503224),0,1.52,-2.22),p=N(new $(2.95,.12,.12),k(15658734),0,2.16,1.45);h.add(u,d,f,p),c.add(h),t.seats.coaster.push({mount:Mn(h,0,.77,-.08,0),pose:"coaster"})}i.add(c),t.coasterTrain=c}function BS(i,t,e){i.add(N(new $(1.3,14,1.3),k(6111287),54-9.3,7,8)),i.add(N(new $(1.3,14,1.3),k(6111287),54+9.3,7,8)),i.add(N(new $(20.2,.8,1.4),k(5125166),54,14.1,8));const r=new kt;r.position.set(54,13.2,8);const a=N(new $(16.4,2.1,10.2),k(7162945),0,-4.1,0),o=N(new dn(3.1,3.4,4),k(6111287),9,-4,0);o.rotation.z=-Math.PI/2;const c=N(new $(1.5,2.6,9.4),k(5125166),-8.4,-3.8,0),l=N(new $(16,.45,.2),k(9268835),0,-2.75,4.7),h=N(new $(16,.45,.2),k(9268835),0,-2.75,-4.7),u=N(new $(15.4,.24,9.3),k(16777215,{map:qr(),roughness:.56}),0,-2.95,0);r.add(a,o,c,l,h,u),t.seats.pirate=[];for(const m of[-2.55,2.55])for(let g=-2;g<=2;g++)r.add(N(new $(2.85,.32,1.7),k(4073251),g*3.05,-2.48,m)),r.add(N(new $(2.85,1.55,.14),k(5125166),g*3.05,-1.62,m+Math.sign(m)*1.72)),t.seats.pirate.push({mount:Mn(r,g*3.05,-2.32,m,m>0?Math.PI:0),pose:"ship"});const d=N(new wt(.14,.18,7.2,8),k(15723497),.2,.8,0),f=N(new $(.12,4.4,3.8),k(16775393),.4,1,0),p=N(new $(.14,.48,3.8),k(12986408),.44,1.8,0),x=N(new $(.14,.48,3.8),k(1402304),.44,.3,0);r.add(d,f,p,x);for(let m=0;m<8;m++){const g=N(new zt(.1,6,5),He(m%2?16773494:8444159,1.05),-5.2+m*1.45,-2.55,2.35);g.castShadow=!1,g.userData.chase=m,r.add(g),t.marquees.push(g)}i.add(r),t.pirate=r,e.addSolid(54,8,19,10.6,1.2,!1)}function GS(i,t,e){for(const[l,h]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])i.add(N(new $(.48,28,.48),Ue(13621468),8+l,14,-56+h));for(let l=2;l<28;l+=2.2)i.add(N(new $(5.4,.16,.16),k(9479342),8,l,-56-2.6)),i.add(N(new $(5.4,.16,.16),k(9479342),8,l,-56+2.6)),i.add(N(new $(.16,.16,5.4),k(9479342),8-2.6,l,-56)),i.add(N(new $(.16,.16,5.4),k(9479342),8+2.6,l,-56));i.add(N(new wt(3.1,3.1,.7,14),k(15022389),8,28.4,-56)),i.add(N(new wt(3.1,3.1,.45,14),k(16777215),8,29,-56));const r=N(new zt(.5,8,6),He(16717636,1),8,29.7,-56);r.castShadow=!1,i.add(r);const a=new kt;a.position.set(8,2.2,-56);const o=N(new de(7.5,.42,8,28),Ue(16763432),0,.15,0);rr(a,t,12,7.45,.55,16773494,16732754),o.rotation.x=Math.PI/2;const c=N(new wt(7.1,7.1,.32,22),k(16772275),0,-.35,0);a.add(o,c),t.seats.droptower=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,u=Math.atan2(-Math.cos(h),-Math.sin(h)),d=Math.cos(h)*4.55,f=Math.sin(h)*4.55,p=new kt;p.position.set(d,0,f),p.rotation.y=u,p.add(N(new $(2.95,.3,1.75),k(6111287),0,.08,.02)),p.add(N(new $(2.95,1.7,.14),k(5125166),0,.98,-2.12)),a.add(p),t.seats.droptower.push({mount:Mn(p,0,.23,.04,0),pose:"drop"})}i.add(a),t.dropCarriage=a,t.dropBeacon=r,e.addSolid(8,-56,15.2,15.2,1.4,!1)}function HS(i,t,e){const r=N(new $(18,.28,16),k(16777215,{map:cy(),roughness:.38,metalness:.08}),-22,.22,44);r.castShadow=!1,i.add(r),i.add(N(new $(18.6,1.35,.45),k(2171169),-22,.8,36)),i.add(N(new $(18.6,1.35,.45),k(2171169),-22,.8,52)),i.add(N(new $(.45,1.35,16),k(2171169),-31,.8,44)),i.add(N(new $(.45,1.35,16),k(2171169),-13,.8,44));const a=N(new $(19.2,.22,17),k(16777215,{map:ys("#3949ab","#e8eaf6"),roughness:.46}),-22,8.1,44);i.add(a);for(let c=0;c<10;c++){const l=N(new zt(.12,6,5),He(c%2?16773494:8444159,1.05),-30+c*1.7,7.85,52.2);l.castShadow=!1,l.userData.chase=c,i.add(l),t.marquees.push(l)}for(const[c,l]of[[-8.4,-7.4],[8.4,-7.4],[-8.4,7.4],[8.4,7.4]])i.add(N(new wt(.22,.22,7.8,8),k(16774557),-22+c,4,44+l));const o=[16732754,4244735,16772696,6942894,16744619];t.seats.bumpers=[],t.bumpers=o.map((c,l)=>{const h=new kt,u=N(new wt(2.85,3.05,.62,14),k(c),0,.48,0),d=N(new de(2.95,.2,8,16),Ue(3622735),0,.44,0);d.rotation.x=Math.PI/2;const f=N(new $(2.9,.3,1.7),k(2503224),0,.92,-.08),p=N(new $(2.9,1.5,.12),k(2171169),0,1.72,-2.15),x=N(new de(.42,.05,6,12),k(15658734),0,2.52,1.38);h.add(u,d,f,p,x);const m=-27+l%3*4.2,g=41+Math.floor(l/3)*4.2;return h.position.set(m,.2,g),i.add(h),t.seats.bumpers.push({mount:Mn(h,0,1.07,0,0),pose:"bumper"}),{mesh:h,x:m,z:g,vx:2.4+l*.3,vz:l%2?2.1:-1.8}}),t.bumperBounds={minX:-22-7.2,maxX:-22+7.2,minZ:44-6.2,maxZ:44+6.2},e.addSolid(-22,44,18.6,16.4,1.4,!1)}function VS(i,t){i.add(N(new $(7,3.2,5),k(16775393),18,1.6,22)),i.add(N(new $(7.6,.3,5.6),k(15022389),18,3.35,22));const s=N(new $(7.2,.12,1.6),k(16777215,{map:ys("#e53935","#fff8e1"),roughness:.48}),18,2.7,25);i.add(s),i.add(N(new $(2.4,1.1,.2),k(2503224),18,2.1,22+2.55));const r=N(new zt(1.1,12,8),k(16764032),18,4.5,22);r.scale.y=.55;const a=N(new wt(1,1,.28,12),k(7162945),18,4.15,22);i.add(r,a),i.add(N(new wt(1.3,1.3,.12,12),k(16777215),24,.9,26)),i.add(N(new wt(.08,.08,1.6,6),k(9479342),24,.8,26)),t.addSolid(18,22,7,5,3.2,!1)}function WS(i,t){i.add(N(new $(6.4,3,4.6),k(16301008),32,1.5,22)),i.add(N(new $(7,.28,5.2),k(15483002),32,3.15,22)),i.add(N(new $(6.6,.12,1.4),k(16777215,{map:ys("#ec407a","#fff0f5"),roughness:.48}),32,2.55,22+2.7));const s=N(new dn(.7,1.8,10),k(16769202),32,4.3,22);s.rotation.x=Math.PI;const r=N(new zt(.75,10,8),k(16774112),32,5.3,22);i.add(s,r),i.add(N(new $(2.2,1,.16),k(5125166),32,2,22+2.35)),t.addSolid(32,22,6.4,4.6,3,!1),Sd(i,24,16,16744619,"COTTON"),Sd(i,36,16,16773494,"POPCORN")}function Sd(i,t,e,n,s){i.add(N(new $(2.4,1.5,1.6),k(n),t,1.1,e)),i.add(N(new $(2.8,.1,2),k(16777215),t,2.3,e)),i.add(N(new wt(.28,.28,.16,10),k(2171169),t-.8,.35,e+.9)),i.add(N(new wt(.28,.28,.16,10),k(2171169),t+.8,.35,e+.9));const r=je(s,"#fffde7");r.position.set(t,3.2,e),r.scale.set(3.2,.9,1),i.add(r)}function XS(i,t){i.add(N(new $(6,14,6),k(8280002),-62,7,-28)),i.add(N(new $(7,.5,7),k(16766282),-62,14.3,-28)),i.add(N(new zt(1.1,10,8),He(16773494,.6),-62,15.4,-28));for(let s=3;s<13;s+=3)i.add(N(new $(1.4,1.4,.1),He(11789820,.3),-62,s,-28+3.05));t.addSolid(-62,-28,6,6,14,!1)}function $S(i){for(let t=0;t<8;t++){const e=N(new zt(.22,6,5),He(t%2?16773494:16747136,1),-6+t*1.7,11.4,80);e.castShadow=!1,i.add(e)}}function qS(i,t,e){const r=new kt;r.position.set(-28,0,-16);const a=N(new wt(8.3,8.6,.7,28),k(16777215,{map:Bf("#7e57c2"),roughness:.38,metalness:.1}),0,.42,0);a.scale.set(1.32,1,1.32);const o=N(new de(10.7,.12,8,28),Ue(16766287),0,.8,0);o.rotation.x=Math.PI/2,r.add(a,o),rr(r,t,16,10.3,.92,16773494,15368444);const c=N(new wt(1.1,1.3,1.4,16),k(16744619),0,1.15,0);r.add(c);const l=[16732754,4244735,16772696,6942894,16744619,16755520];t.teacupCups=[],t.seats.teacups=[];for(let u=0;u<6;u++){const d=u/6*Math.PI*2,f=new kt;f.position.set(Math.cos(d)*6.95,.85,Math.sin(d)*6.95),f.userData.phase=u*.9;const p=k(l[u]);p.side=en;const x=N(new wt(3.4,2.8,1.55,18,1,!0),p,0,.78,0),m=N(new wt(2.72,2.72,.12,18),k(l[u]),0,.08,0),g=N(new de(3.4,.09,8,16),k(16777215),0,1.55,0);g.rotation.x=Math.PI/2;const y=N(new $(2.9,.22,1.7),k(16775393),0,.42,-.06),T=N(new $(2.9,1.25,.12),k(16775393),0,1.1,-2.15),w=N(new de(.52,.08,8,12),k(l[u]),3.4,.86,0);w.rotation.y=Math.PI/2,f.add(x,m,g,y,T,w),r.add(f),t.teacupCups.push(f),t.seats.teacups.push({mount:Mn(f,0,.53,0),pose:"seat"})}const h=new kt;h.position.y=4.6;for(let u=0;u<10;u++){const d=u/10*Math.PI*2,f=N(new wt(.05,.05,3.6,6),Ue(16119802),Math.cos(d)*8.8,-1.7,Math.sin(d)*8.8),p=N(new zt(.22,8,6),He(u%2?16773494:16744619,1.05),Math.cos(d)*8.8,.15,Math.sin(d)*8.8);p.castShadow=!1,h.add(f,p)}r.add(h),i.add(r),t.teacups=r,e.addSolid(-28,-16,22.2,22.2,.9,!0)}function YS(i,t,e){const r=k(2541274,{roughness:.18,metalness:.08,transparent:!0,opacity:.88,emissive:new Dt(44225),emissiveIntensity:.22}),a=k(9268835,{map:qr(),roughness:.62}),o=new Xr([new R(-62,1.1,-2),new R(-68,1.1,1),new R(-77,1.2,-2),new R(-80,4.8,-9),new R(-76,7.4,-15),new R(-69,3.2,-17),new R(-62,.7,-12),new R(-60,1,-6)],!0,"catmullrom",.35);t.flumeCurve=o;const c=48;for(let p=0;p<c;p++){const x=p/c,m=o.getPointAt(x),g=o.getPointAt((x+1/c)%1),y=Math.atan2(g.x-m.x,g.z-m.z),T=N(new $(5.9,.28,2.3),r,m.x,m.y,m.z);T.rotation.y=y,T.castShadow=!1;const w=N(new $(.28,.7,2.3),a,m.x,m.y+.2,m.z);w.rotation.y=y,w.translateX(2.95);const A=w.clone();A.translateX(-5.9),i.add(T,w,A)}const l=N(new $(1.2,7.2,1.2),Ue(9479342),-70-8.4,3.6,-8-3.2);i.add(l),t.flumeBoats=[],t.seats.flume=[];for(let p=0;p<3;p++){const x=new kt;x.userData.offset=p*.33;const m=k(16777215,{map:qr(),roughness:.55}),g=N(new $(3.55,.16,9.6),m,0,.42,0),y=N(new $(.16,.95,9.6),m,-1.78,.88,0),T=N(new $(.16,.95,9.6),m,1.78,.88,0),w=N(new $(3.55,.95,.16),m,0,.88,4.8),A=N(new $(3.55,.95,.16),m,0,.88,-4.8),b=N(new $(3.05,.18,1.55),k(7162945),0,.62,1.7),_=N(new $(3.05,.18,1.55),k(7162945),0,.62,-2.15),M=N(new $(3.05,1.2,.12),k(6111287),0,1.24,-.48),L=N(new $(3.05,1.2,.12),k(6111287),0,1.24,-4.32);x.add(g,y,T,w,A,b,_,M,L),i.add(x),t.flumeBoats.push(x),t.seats.flume.push({mount:Mn(x,0,.71,1.7),pose:"seat"}),t.seats.flume.push({mount:Mn(x,0,.71,-2.15),pose:"seat"})}const h=36,u=new Float32Array(h*3);for(let p=0;p<h;p++)u[p*3]=-62+(Math.random()-.5)*2.4,u[p*3+1]=.8+Math.random()*1.6,u[p*3+2]=-12+(Math.random()-.5)*2.4;const d=new Pe;d.setAttribute("position",new sn(u,3));const f=new bo(d,new $i({color:16121343,size:.28,transparent:!0,opacity:.85,depthWrite:!1}));f.userData.origin={x:-62,z:-12},i.add(f),t.flumeSplash=f,e.addSolid(-71,-8,20,18,1.1,!1)}function ZS(i,t,e){const r=new kt;r.position.set(32,0,-62);const a=N(new wt(2.2,2.6,1.1,16),k(6111287),0,.55,0),o=N(new wt(.55,.75,13.5,12),Ue(15527921),0,7.2,0);r.add(a,o);const c=new kt;c.position.y=13.2;for(let h=0;h<12;h++){const u=N(new wt(7.4,7.6,.28,8,1,!1,h/12*Math.PI*2,Math.PI/6),k(h%2?16732754:16773494),0,0,0);c.add(u)}const l=N(new dn(1.4,1.6,10),k(16717636),0,1.1,0);c.add(l),rr(c,t,18,7.3,-.2,16773494,4244735),r.add(c),t.swings=[],t.seats.swinger=[];for(let h=0;h<8;h++){const u=h/8*Math.PI*2,d=new kt;d.position.set(Math.cos(u)*1.4,12.6,Math.sin(u)*1.4),d.rotation.y=-u,d.userData.phase=h*.4;const f=N(new wt(.04,.04,5.4,6),Ue(11583173),2.6,-2.6,0);f.rotation.z=.7;const p=N(new $(2.25,.16,2.95),k(h%2?2733814:16740419),4.55,-5.1,0),x=N(new $(.12,1.5,2.95),k(h%2?166097:15092249),2.42,-4.32,0);d.add(f,p,x),c.add(d),t.swings.push(d),t.seats.swinger.push({mount:Mn(d,4.72,-5.02,0,Math.PI/2),pose:"swing"})}i.add(r),t.swinger=r,e.addSolid(32,-62,6,6,13.5,!1)}function KS(i,t,e,n,s){if(i.fountain){const r=i.fountain.children.find(a=>a.userData.spray);r&&(r.position.y=3.7+Math.sin(e*3)*.18)}for(let r=0;r<i.marquees.length;r++){const a=i.marquees[r].material;if(a instanceof Qn){const o=i.marquees[r].userData.chase??r;a.emissiveIntensity=(.28+(Math.floor(e*7+o)%3===0?1.15:.2))*(1+i.nightBoost*.7)}}if(i.carousel){i.carousel.rotation.y+=t*.62;for(const r of i.horses)r.position.y=r.userData.baseY+Math.sin(e*3+r.userData.phase)*.35}if(i.ferris){i.ferris.rotation.z+=t*.24;for(const r of i.ferris.children)r.userData.cabin&&(r.rotation.z=-i.ferris.rotation.z)}if(i.coasterTrain&&i.coasterCurve){const r=i.coasterCurve.getPointAt(n.value).y,a=r>10?.045:r<4?.16:.1;n.value=(n.value+t*a)%1;for(const o of i.coasterTrain.children){const c=(n.value-o.userData.offset+1)%1,l=i.coasterCurve.getPointAt(c),h=i.coasterCurve.getPointAt((c+.008)%1);o.position.copy(l),o.lookAt(h)}}if(i.pirate&&(i.pirate.rotation.x=Math.sin(e*.82)*.92),i.dropCarriage&&(s.phase===0?(s.y+=t*4.2,s.y>=24&&(s.y=24,s.phase=1,s.wait=1.1)):s.phase===1?(s.wait-=t,s.wait<=0&&(s.phase=2)):s.phase===2?(s.y-=t*22,s.y<=2.4&&(s.y=2.2,s.phase=3,s.wait=1.4)):(s.wait-=t,s.y=2.2+Math.max(0,s.wait-1)*.4,s.wait<=0&&(s.phase=0)),i.dropCarriage.position.y=s.y),i.dropBeacon){const r=i.dropBeacon.material;r instanceof Qn&&(r.emissiveIntensity=.45+Math.abs(Math.sin(e*6))*1.05)}if(i.bumperBounds){const r=i.bumperBounds;for(const a of i.bumpers)a.x+=a.vx*t,a.z+=a.vz*t,(a.x<r.minX||a.x>r.maxX)&&(a.vx*=-1),(a.z<r.minZ||a.z>r.maxZ)&&(a.vz*=-1),a.x=us.clamp(a.x,r.minX,r.maxX),a.z=us.clamp(a.z,r.minZ,r.maxZ),a.mesh.position.set(a.x,.2,a.z),a.mesh.rotation.y=Math.atan2(a.vx,a.vz);for(let a=0;a<i.bumpers.length;a++)for(let o=a+1;o<i.bumpers.length;o++){const c=i.bumpers[a],l=i.bumpers[o],h=l.x-c.x,u=l.z-c.z,d=Math.hypot(h,u);if(d>.01&&d<6.3){const f=h/d,p=u/d;c.vx-=f*1.4,c.vz-=p*1.4,l.vx+=f*1.4,l.vz+=p*1.4}}}if(i.teacups){i.teacups.rotation.y+=t*.85;for(const r of i.teacupCups)r.rotation.y+=t*(1.6+r.userData.phase%1*.4)}if(i.flumeCurve){i.flumeT=(i.flumeT+t*.08)%1;for(const r of i.flumeBoats){const a=(i.flumeT+r.userData.offset)%1,o=i.flumeCurve.getPointAt(a),c=i.flumeCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.flumeSplash){const r=i.flumeSplash.geometry.getAttribute("position"),a=i.flumeSplash.userData.origin;if(r instanceof sn){for(let o=0;o<r.count;o++){let c=r.getY(o)+t*(1.4+o%4*.25);c>3.2&&(c=.7,r.setX(o,a.x+(Math.random()-.5)*2.2),r.setZ(o,a.z+(Math.random()-.5)*2.2)),r.setY(o,c)}r.needsUpdate=!0}}if(i.swinger){const r=i.swinger.children.find(a=>a instanceof kt&&a.position.y>10);r&&(r.rotation.y+=t*.72);for(const a of i.swings)a.rotation.z=.55+Math.sin(e*1.4+a.userData.phase)*.08}if(i.hauntedCurve){i.hauntedT=(i.hauntedT+t*.07)%1;for(const r of i.hauntedCarts){const a=(i.hauntedT+r.userData.offset)%1,o=i.hauntedCurve.getPointAt(a),c=i.hauntedCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.rocketHub){i.rocketHub.rotation.y+=t*.85;for(const r of i.rocketHub.children){if(!r.userData.rocket)continue;const a=r.userData.phase;r.position.y=3.4+Math.sin(e*1.5+a)*2.4,r.rotation.z=Math.sin(e*1.5+a)*.18}}for(const r of i.cottonSpinners)r.rotation.y+=t*2.4}function JS(i,t,e){i.add(N(new $(6.2,3.1,4.4),k(16773366),72,1.55,58)),i.add(N(new $(6.8,.22,5),k(16301008),72,3.2,58));const r=N(new $(6.6,.12,1.7),k(16777215,{map:ys("#f48fb1","#e1f5fe"),roughness:.46}),72,2.65,58+2.6);i.add(r);for(const[o,c]of[[-1.3,16301008],[1.3,8508666]]){const l=N(new wt(.05,.05,1.3,8),k(16775393),72+o,4.15,58),h=N(new zt(.72,16,12),k(c,{roughness:.7}),72+o,4.85,58);h.scale.y=.82,i.add(l,h),t.cottonSpinners.push(h)}const a=je("COTTON CANDY","#fff0f6","rgba(173, 20, 87, 0.82)");a.position.set(72,5.8,58),i.add(a),e.addSolid(72,58,6.2,4.4,3.2,!1)}function QS(i,t){const s=N(new dn(5.4,3.2,4),k(16777215,{map:ys("#e53935","#fff8e1"),roughness:.48}),96,5.3,12);s.rotation.y=Math.PI/4,i.add(s),i.add(N(new $(8.4,3.2,7.2),k(16775393),96,1.6,12));for(let a=0;a<3;a++){const o=N(new $(1.5,2.2,1.1),k(2171169),93.8+a*2.2,1.3,13.4),c=N(new $(1.1,.8,.08),He(a===1?6942894:4244735,1.1),96-2.2+a*2.2,1.7,12+1.98);c.castShadow=!1,i.add(o,c)}const r=je("PRIZE ARCADE","#fffde7","rgba(183, 28, 28, 0.84)");r.position.set(96,7.2,12),i.add(r),t.addSolid(96,12,8.4,7.2,3.2,!1)}function jS(i,t,e){i.add(N(new $(14,8.4,10),k(3622735),86,4.2,-48)),i.add(N(new dn(8.2,4.2,4),k(2503224),86,10.2,-48));for(const a of[-5.4,5.4])i.add(N(new $(3.2,11,3.2),k(4545124),86+a,5.5,-48-2.4)),i.add(N(new dn(2.4,3.2,4),k(2171169),86+a,12.4,-48-2.4));for(const[a,o]of[[-3.2,3.2],[0,3.2],[3.2,3.2],[-3.2,6.1],[3.2,6.1]]){const c=N(new $(1.3,1.6,.08),He(16774557,.85),86+a,o,-42.95);c.castShadow=!1,i.add(c)}i.add(N(new $(4.2,3.4,.3),k(4073251),86,1.8,-48+5.1));for(let a=0;a<8;a++)i.add(N(new $(.12,2.2,.12),Ue(2171169),79+a*2,1.1,-48+7.2));i.add(N(new $(15,.08,.08),Ue(2171169),86,1.8,-48+7.2));const r=new Xr([new R(86,1.15,-48+5.4),new R(80,1.15,-48+8.5),new R(78,1.15,-46),new R(82,1.15,-54),new R(91,1.15,-48-6.5),new R(94,1.15,-47),new R(90,1.15,-40)],!0,"catmullrom",.4);t.hauntedCurve=r,t.hauntedCarts=[],t.seats.haunted=[];for(let a=0;a<4;a++){const o=new kt;o.userData.offset=a*.25,o.add(N(new $(2.4,.7,3.2),k(5125166),0,.45,0)),o.add(N(new $(2.2,.9,.12),k(4073251),0,1.15,-1.35));const c=N(new zt(.16,8,6),He(16747109,1),0,1.35,1.2);c.castShadow=!1,o.add(c),i.add(o),t.hauntedCarts.push(o),t.seats.haunted.push({mount:Mn(o,0,.82,.1,0),pose:"coaster"})}e.addSolid(86,-48,16,12,8,!1)}function tM(i,t,e){i.add(N(new wt(1.5,2.1,16,24),k(15527921),58,8,-96)),i.add(N(new dn(1.7,3.4,20),k(15022389),58,17.6,-96));const r=N(new $(.18,3.2,2.2),k(1402304),58+1.7,2.2,-96);i.add(r);const a=r.clone();a.position.x=58-1.7,i.add(a);const o=new kt;o.position.set(58,8.2,-96),t.seats.rocket=[];const c=[16732754,4244735,16772696,6942894,16744619,16755520];for(let l=0;l<6;l++){const h=l/6*Math.PI*2,u=N(new wt(.12,.12,8.4,10),Ue(13621468),Math.cos(h)*4.2,0,Math.sin(h)*4.2);u.rotation.z=Math.PI/2,u.rotation.y=-h,o.add(u);const d=new kt;d.userData.rocket=!0,d.userData.phase=l*.9,d.position.set(Math.cos(h)*8.2,3.4,Math.sin(h)*8.2),d.rotation.y=-h+Math.PI/2;const f=N(new wt(.7,.85,2.6,16),k(c[l]),0,.2,0);f.rotation.x=Math.PI/2;const p=N(new dn(.7,1.1,14),k(16777215),0,.2,1.7);p.rotation.x=Math.PI/2;const x=N(new $(1.3,.18,1.1),k(2503224),0,.15,-.15);d.add(f,p,x),o.add(d),t.seats.rocket.push({mount:Mn(d,0,.28,-.1,0),pose:"swing"})}i.add(o),t.rocketHub=o,rr(o,t,12,2.2,1.2,16773494,8444159),e.addSolid(58,-96,4.4,4.4,16,!1)}const me=120,Md=162,yc={x:0,z:62},Wt={beltX:-54,beltZ:6,beltLength:16,collectorX:-44,collectorZ:6,cashX:-44,cashZ:14,dropper1:{x:-64,z:6},dropper2:{x:-64,z:1},upgraderX:-54},ht={minX:-72,maxX:-37,minZ:-2,maxZ:26,doorZ:12.5,doorHalf:3.1,wallH:8.8},ai={x:30,z:50},Ba={x:0,z:8},eM=80,An=10,Be=64,Cr={minX:65.5+Be,maxX:93.5+Be,minZ:-33,maxZ:42},Sc={x:70+Be,y:1.35,z:34},bd={x:112,z:32};function Zi(i,t,e,n){const s=new Z(new Li(i,t,e,2,Math.min(.14,i*.16,t*.16,e*.16)),k(n));return s.castShadow=!0,s.receiveShadow=!0,s}function ue(i,t,e,n,s,r,a,o,c){const h=Zi(r,.55,a,o);h.position.set(e,n,s);const u=new Z(new de(Math.min(r,a)*.42,.06,8,18),t.glow(c,.85));u.rotation.x=Math.PI/2,u.position.set(e,n+.3,s),i.group.add(h,u);const d={minX:e-r/2,maxX:e+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0};return t.addSolid(d),d}function ls(i,t,e,n,s,r,a,o,c,l,h,u){const f=Zi(r,.55,a,o);f.position.set(e,n,s);const p=new Z(new de(Math.min(r,a)*.42,.06,8,18),t.glow(15368444,1));p.rotation.x=Math.PI/2,p.position.set(e,n+.3,s),i.group.add(f,p);const x={minX:e-r/2,maxX:e+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0},m={mesh:f,rim:p,solid:x,x:e,y:n,z:s,w:r,d:a,h:.55,axis:c,amp:l,speed:h,phase:u};x.mover=m,t.addSolid(x),i.movers.push(m)}function oi(i,t,e,n,s,r){const a=new Z(new wt(1.55,1.55,.22,22),t.glow(4244735,.9));a.position.set(n,s+.12,r);const o=t.label(`LEVEL ${e}`,"#e3f2fd","rgba(13, 71, 161, 0.82)");o.position.set(n,s+2.4,r),i.group.add(a,o),i.checkpoints.push({level:e,x:n,y:s,z:r,mesh:a,label:o,lit:!1})}function wd(i,t,e,n,s,r,a){const o=Zi(r,.18,a,16717636);o.material=t.glow(16717636,1.15),o.position.set(e,n,s),i.group.add(o),i.hazards.push({kind:"lava",x:e,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function nM(i,t,e,n,s,r,a){const o=Zi(r,.12,a,1638399);o.material=t.glow(1638399,1.25),o.position.set(e,n,s),i.group.add(o),i.hazards.push({kind:"laser",x:e,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function Ed(i,t,e,n,s,r){const a=new kt;a.position.set(e,n,s);const o=Zi(6.8,.18,.26,16748800);o.material=t.glow(16748800,1.05);const c=new Z(new zt(.22,10,8),t.glow(16771584,1.1));a.add(o,c),i.group.add(a),i.hazards.push({kind:"spinner",x:e,y:n,z:s,w:6.8,d:.34,mesh:a,spin:r})}function hs(i,t,e,n,s,r,a,o){const c=new Z(new wt(1.7,1.85,.38,20),t.glow(6942894,1.05));c.position.set(e,n,s);const l=new Z(new de(1.8,.08,8,20),t.glow(12187338,1));l.rotation.x=Math.PI/2,l.position.set(e,n+.22,s),i.group.add(c,l);const h={minX:e-1.75,maxX:e+1.75,minZ:s-1.75,maxZ:s+1.75,top:n+.2,bottom:n-.2,walkable:!0};t.addSolid(h),i.bounces.push({x:e,y:n+.2,z:s,radius:1.8,power:r,pushX:a,pushZ:o,mesh:c})}function Td(i,t,e,n,s){const r=new Z(new de(1.7,.1,8,22),t.glow(4244735,1.1));r.position.set(e,n,s),i.group.add(r)}function iM(i,t,e,n,s,r){const a=new Z(new de(3.15,.16,10,28),t.glow(r,1.15));a.rotation.x=Math.PI/2,a.position.set(e,n+.08,s),i.group.add(a)}function Ad(i,t,e,n,s){const r=Zi(2.2,n,2.2,s);r.position.set(t,n/2,e),i.group.add(r)}function sM(i){const t=new kt,e={group:t,movers:[],checkpoints:[],hazards:[],bounces:[],summit:{x:82,y:77.45,z:28},backPad:{x:82,y:77.55,z:31,mesh:new Z}},n=Zi(.55,8.2,.55,2503224);n.position.set(67.2,4.1,36.4);const s=n.clone();s.position.x=72.8;const r=Zi(6.4,.5,.55,2503224);r.position.set(70,8.3,36.4);const a=new Z(new $(6.2,.14,.14),i.glow(16744619,1.2));a.position.set(70,8.3,36.7);const o=new Z(new $(.12,7.9,.12),i.glow(4244735,1.15));o.position.set(67.2,4.1,36.7);const c=o.clone();c.position.x=72.8;const l=i.label("PARKOUR OBBY","#fffde7","rgba(136, 14, 79, 0.86)");l.position.set(70,9.6,36.4),l.scale.set(8.2,1.8,1),t.add(n,s,r,a,o,c,l);const h=[[70,1.15,34,16744619],[73.8,2.05,31.4,16773494],[77.6,2.95,28.8,4244735],[74,3.85,26.2,6942894],[78,4.75,23.6,16747109],[74.4,5.65,21,15368444],[78.2,6.55,18.4,5227511],[75.2,7.45,15.8,16766282]];for(const[T,w,A,b]of h)ue(e,i,T,w,A,5.6,5.6,b,16777215);oi(e,i,1,70,1.45,34),oi(e,i,2,75.2,7.75,15.8),ls(e,i,79.6,8.6,13,5,5,8146431,"x",2.4,.83,0),ue(e,i,83.4,9.6,10.2,5,5,5467646,8565247),ls(e,i,79.6,10.6,7.4,4.9,4.9,6627327,"y",1.15,.97,.6),ue(e,i,76,12.2,4.6,5,5,3166206,9215743),ls(e,i,79.8,13.2,1.8,4.9,4.9,8146431,"z",1.9,.76,1.2),ue(e,i,76.4,14.2,-1,5.1,5.1,4020990,11766015),oi(e,i,3,76.4,14.5,-1),ue(e,i,76.6,15.5,-5.2,5,5,16747109,16764092),ue(e,i,80.6,16.6,-8.6,4.8,4.8,16740419,16755601),wd(e,i,78.2,16.5,-11.5,4.8,.82),ue(e,i,75.4,17.7,-14.4,4.8,4.8,16733986,16747109),Ed(e,i,79.3,19.85,-16.4,.94),ue(e,i,82.6,18.8,-16.4,4.7,4.7,16011550,16764032),wd(e,i,79,18.7,-19.4,5,.82),ue(e,i,75.8,19.9,-22.4,4.8,4.8,15092249,16755601),Ed(e,i,79.6,22.05,-24.2,-1.08),ue(e,i,83.2,21,-24.2,4.7,4.7,16739904,16764032),oi(e,i,4,83.2,21.3,-24.2),hs(e,i,79.4,21.3,-27.2,25.6,-22.8,-13.2),ue(e,i,75.6,26.4,-29.4,4.5,4.5,2533018,11010027),Td(e,i,77.4,28.2,-28.4),hs(e,i,79.6,26.6,-26.6,24.8,24.6,14.4),ue(e,i,83.6,31.5,-24.2,4.5,4.5,35195,6619098),Td(e,i,81.6,33.4,-25.2),ue(e,i,79.2,33,-21.4,4.4,4.4,2541274,8716287),hs(e,i,76,33.2,-18.6,24.2,27,-18),ue(e,i,80.4,37.4,-21.6,4.5,4.5,44225,14743546),oi(e,i,5,80.4,37.7,-21.6),ls(e,i,84.2,38.5,-24.4,3.3,3.3,16766282,"x",1.8,.9,.3),ue(e,i,87.4,39.4,-27.2,2.45,6.2,16763432,16774557),ue(e,i,83.6,40.3,-29.6,6.2,2.35,16761095,16769154),ls(e,i,79.4,41.2,-27.4,3.3,3.3,16757504,"y",.95,1,.8),hs(e,i,81.6,41.4,-25,22.8,14.4,-18),ue(e,i,84,43.1,-28,9.4,9.4,16766282,16773494),oi(e,i,6,84,43.4,-28);const u=[[80,44.15,-25,16744619],[84.4,45.05,-22.2,16773494],[80.2,45.95,-19.4,4244735],[84.6,46.85,-16.6,6942894],[80.4,47.75,-13.8,16747109],[84.4,48.65,-11,15368444],[80.6,49.55,-8.2,16744619]];for(const[T,w,A,b]of u)ue(e,i,T,w,A,5.4,5.4,b,16777215);oi(e,i,7,80.6,49.85,-8.2);const d=[[84.4,50.5,-5.4,4244735],[80.4,51.45,-2.6,6942894],[84.2,52.4,.2,16773494],[80.2,53.35,3,15368444],[84,54.3,5.8,4244735]];for(const[T,w,A,b]of d)ue(e,i,T,w,A,5.2,5.2,b,16777215),iM(e,i,T,w,A,b);oi(e,i,8,84,54.6,5.8),Ad(e,75.6,12.4,54.2,8146431),Ad(e,86.2,18.6,66.8,48340),ue(e,i,79.4,55.25,8.4,5.2,5.2,11766015,15368444),hs(e,i,75.8,55.45,10.8,23.6,62.4,16.8),ue(e,i,86,59.55,13.4,5.2,5.2,8445674,8716287),hs(e,i,86.2,59.75,16,23.4,-62,15.6),ue(e,i,75.8,63.75,18.4,5.2,5.2,11766015,15368444),hs(e,i,75.6,63.95,21,23.2,63,16.2),ue(e,i,86,67.95,23.6,5.4,5.4,8445674,8716287),oi(e,i,9,86,68.25,23.6),ue(e,i,81.6,68.9,26.2,6.8,4.6,1638399,14743546),ls(e,i,77.4,69.75,28.8,4.8,4.8,58879,"x",1.3,.7,.2),ue(e,i,81.8,70.6,31,6.8,4.2,58879,8716287),nM(e,i,81.7,70.5,33.55,5.4,.68),ue(e,i,81.6,71.45,36.1,6.8,4.2,1638399,14743546),ls(e,i,85.4,72.3,38.4,4.8,4.8,48340,"y",.75,.78,.6),ue(e,i,81.4,73.15,39.6,6.6,4.2,58879,8716287),oi(e,i,10,81.4,73.45,39.6),ue(e,i,77.6,74.15,36.8,5.4,5.4,16773494,16774557),ue(e,i,81.8,75.1,34,5.4,5.4,16769154,16773494),ue(e,i,78,76.05,31.2,5.4,5.4,16766282,16769154),ue(e,i,82,77.15,28,10.2,10.2,16766282,16773494),e.summit={x:82,y:77.45,z:28};const f=new Z(new wt(.55,.7,1.5,12),i.glow(16769154,1.2));f.position.set(82,78.35,26.4);const p=new Z(new zt(.72,14,10),i.glow(16766282,1.15));p.position.set(82,79.35,26.4);const x=new Z(new de(1.15,.1,8,20),i.glow(16773494,1.2));x.rotation.x=Math.PI/2,x.position.set(82,80.15,26.4);const m=i.label("GOLDEN TROPHY DECK","#fff8e1","rgba(245, 127, 23, 0.88)");m.position.set(82,81.5,26.4),m.scale.set(8.4,1.7,1),t.add(f,p,x,m);const g=new Z(new wt(1.7,1.7,.24,22),i.glow(6942894,1));g.position.set(82,77.55,31);const y=i.label("BACK TO PARK","#e8f5e9","rgba(27, 94, 32, 0.84)");return y.position.set(82,79.65,31),t.add(g,y),e.backPad={x:82,y:77.55,z:31,mesh:g},rM(e,Be),e}function rM(i,t){for(const e of i.group.children)e.position.x+=t;for(const e of i.movers)e.x+=t;for(const e of i.checkpoints)e.x+=t;for(const e of i.hazards)e.x+=t;for(const e of i.bounces)e.x+=t;i.summit.x+=t,i.backPad.x+=t}function aM(i,t){for(const e of i.movers){const n=Math.sin(t*e.speed+e.phase)*e.amp,s=e.axis==="x"?e.x+n:e.x,r=e.axis==="y"?e.y+n:e.y,a=e.axis==="z"?e.z+n:e.z;e.mesh.position.set(s,r,a),e.rim.position.set(s,r+.3,a),e.solid.minX=s-e.w/2,e.solid.maxX=s+e.w/2,e.solid.minZ=a-e.d/2,e.solid.maxZ=a+e.d/2,e.solid.top=r+e.h/2,e.solid.bottom=r-e.h/2}for(const e of i.hazards)e.kind==="spinner"&&(e.mesh.rotation.y=t*e.spin)}function Cd(i,t){return i>=Cr.minX&&i<=Cr.maxX&&t>=Cr.minZ&&t<=Cr.maxZ}const oM=52,Rd=18.5,Pd=16;class cM{constructor(t,e){tt(this,"canvas");tt(this,"hud");tt(this,"renderer");tt(this,"scene",new ff);tt(this,"camera",new kn(60,1,.1,420));tt(this,"player");tt(this,"avatarOutfit",my());tt(this,"solids",[]);tt(this,"pads",[]);tt(this,"drops",[]);tt(this,"floaters",[]);tt(this,"guests",[]);tt(this,"rideGuests",[]);tt(this,"benchGuests",[]);tt(this,"boardPads",[]);tt(this,"enemies",[]);tt(this,"sparks",[]);tt(this,"coins",[]);tt(this,"popIns",[]);tt(this,"structures",new Map);tt(this,"keys",new Set);tt(this,"lastTime",performance.now());tt(this,"beltMap",null);tt(this,"cash",im);tt(this,"bank",0);tt(this,"owned",new Set);tt(this,"swords",new Set);tt(this,"equipped",null);tt(this,"muted",!1);tt(this,"px",0);tt(this,"py",0);tt(this,"pz",yc.z);tt(this,"vy",0);tt(this,"facing",Math.PI);tt(this,"step",0);tt(this,"grounded",!0);tt(this,"jumpsLeft",2);tt(this,"airRings",[]);tt(this,"slashTime",0);tt(this,"slashCool",0);tt(this,"camYaw",0);tt(this,"camPitch",.42);tt(this,"cameraReady",!1);tt(this,"stickX",0);tt(this,"stickY",0);tt(this,"dropClock",.4);tt(this,"guestClock",1);tt(this,"targetClock",2);tt(this,"lastSaveAt",0);tt(this,"incomeClock",0);tt(this,"orbiting",!1);tt(this,"lastOrbitX",0);tt(this,"lastOrbitY",0);tt(this,"running",!0);tt(this,"rig",null);tt(this,"coasterT",{value:0});tt(this,"dropMotion",{phase:0,y:2.2,wait:0});tt(this,"atmosphere",{clouds:[],pennants:[],mist:null,jets:[]});tt(this,"skyRig",new kt);tt(this,"hemi",null);tt(this,"sun",null);tt(this,"starsField",null);tt(this,"nightLights",[]);tt(this,"fireworks",[]);tt(this,"completedGoals",new Set);tt(this,"stars",1);tt(this,"robotsDefeated",0);tt(this,"bossDefeated",!1);tt(this,"peaceAnnounced",!1);tt(this,"parkour",null);tt(this,"onObby",!1);tt(this,"obbyCheckpoint",1);tt(this,"obbyBest",0);tt(this,"obbyCleared",!1);tt(this,"obbyRewarded",new Set);tt(this,"summitCool",0);tt(this,"standingMover",null);tt(this,"hazardCool",0);tt(this,"coyote",0);tt(this,"bounceAir",0);tt(this,"collectedCash",!1);tt(this,"rodeAttraction",!1);tt(this,"timeOfDay",.18);tt(this,"nightFireworkClock",8);tt(this,"goalsReady",!1);tt(this,"riding",null);tt(this,"nearbyRide",null);tt(this,"maxHp",100);tt(this,"hp",100);tt(this,"iFrames",0);tt(this,"hitFlash",0);tt(this,"outOfCombat",8);tt(this,"koTimer",0);tt(this,"menusOpen",!1);tt(this,"kx",0);tt(this,"kz",0);tt(this,"attackFx",[]);tt(this,"guidedUnlock",null);tt(this,"worldPos",new R);tt(this,"beacon",null);tt(this,"guideArrow",null);tt(this,"buildSignature","");tt(this,"friendsBridge",null);tt(this,"parkListener",null);tt(this,"visiting",!1);tt(this,"localOwned",null);tt(this,"friendViews",new Map);this.canvas=t,this.hud=e,this.renderer=new ty({canvas:t,antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Hd,this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=Ll,this.renderer.toneMappingExposure=1.12,this.player=ci(ka(this.avatarOutfit)),this.scene.add(this.player.root),this.buildWorld(),this.load(),this.lightObbyCheckpoints(),this.save(),this.syncOwnedWorld(!1),this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1),this.checkGoals(!1),this.goalsReady=!0,this.applyDayNight(),this.bindInput(),this.resize(),this.hud.setMuted(this.muted),wh(this.muted),this.refreshHud(),this.exposeDebug(),this.renderer.setAnimationLoop(()=>this.frame())}dispose(){this.running=!1,this.renderer.setAnimationLoop(null),this.renderer.dispose()}setStick(t,e){this.stickX=t,this.stickY=e}setMenusOpen(t){this.menusOpen=t}jump(){if(ve(),!(this.koTimer>0)){if(this.riding){this.exitRide();return}if(this.grounded||this.onObby&&this.coyote>0){this.vy=Rd,this.grounded=!1,this.coyote=0,this.jumpsLeft=1,jt.jump();return}this.jumpsLeft<=0||(this.jumpsLeft=0,this.vy=Rd*1.05,this.spawnAirRing(),this.spawnDust(),jt.doubleJump())}}slash(){if(ve(),!(this.riding||this.koTimer>0)&&!(this.slashCool>0)){if(!this.equipped){this.hud.toast("Buy a sword first"),jt.deny();return}this.slashCool=.38,this.slashTime=.28,jt.slash(),this.resolveSlash()}}buySword(t){this.trySword(t)}equipSword(t){this.swords.has(t)&&(this.equipped=t,cs(this.player,Dn(t)),this.refreshHud(),this.save(),jt.click())}toggleMute(){this.muted=!this.muted,wh(this.muted),this.hud.setMuted(this.muted),this.save()}toggleDayNight(){this.timeOfDay=this.nightAmount()>.45?.18:.84,this.applyDayNight(),this.refreshHud(),this.save()}getAvatarOutfit(){return{...this.avatarOutfit}}setAvatarPart(t,e){_y(t).some(n=>n.id===e)&&(this.avatarOutfit={...this.avatarOutfit,[t]:e},gy(this.avatarOutfit),this.rebuildPlayer())}setFriendsBridge(t){this.friendsBridge=t}setParkListener(t){this.parkListener=t}getOwnedIds(){return[...this.owned]}getFriendPose(){var t;return{x:this.px,y:this.py,z:this.pz,facing:this.facing,step:this.step,moving:this.isMoving(),airborne:!this.grounded,slash:this.slashTime,riding:((t=this.riding)==null?void 0:t.pose)??null,outfit:{...this.avatarOutfit},sword:this.equipped}}applyVisitedPark(t){const e=!this.visiting;e&&(this.localOwned=new Set(this.owned),this.visiting=!0),this.riding&&!t.includes(this.riding.ride)&&this.exitRide(),this.owned=new Set(t),this.refreshVisitedWorld(!0),e&&this.hud.toast("Joined the host park")}leaveVisitedPark(){!this.visiting||!this.localOwned||(this.riding&&this.exitRide(),this.owned=this.localOwned,this.localOwned=null,this.visiting=!1,this.refreshVisitedWorld(!1),this.clearFriends(),this.save())}syncFriends(t){const e=new Set;for(const n of t){e.add(n.id);const s=this.friendViews.get(n.id)??this.spawnFriend(n);s.target=n,s.name!==n.name&&(s.name=n.name,uc(s.tag,n.name,"#ffffff"));const r=JSON.stringify(n.outfit);s.outfitKey!==r&&(this.scene.remove(s.avatar.root),s.avatar=ci(ka(n.outfit)),s.outfitKey=r,s.sword=null,this.scene.add(s.avatar.root)),s.sword!==n.sword&&(s.sword=n.sword,cs(s.avatar,n.sword?Dn(n.sword):null))}for(const[n,s]of this.friendViews)e.has(n)||(this.scene.remove(s.avatar.root),this.scene.remove(s.tag),s.bubble&&this.scene.remove(s.bubble),this.friendViews.delete(n))}showFriendEmote(t,e){const n=this.friendViews.get(t);if(!n)return;n.bubble&&this.scene.remove(n.bubble);const s=je(e,"#fff8dc","rgba(20, 48, 86, 0.86)");s.scale.set(3.4,.9,1),n.bubble=s,n.bubbleLife=2.4,this.scene.add(s)}clearFriends(){this.syncFriends([])}refreshVisitedWorld(t){for(const e of Mi){this.owned.has(e.id)&&this.ensureStructure(e.id,t);const n=this.structures.get(e.id);n&&(n.visible=this.owned.has(e.id))}this.owned.has("obby")&&this.ensureCoins();for(const e of this.boardPads){const n=this.owned.has(e.ride);e.mesh.visible=n,e.label.visible=n}for(const e of this.rideGuests)this.owned.has(e.ride)?!e.avatar.root.visible&&e.seat!==0&&(e.avatar.root.visible=!0):e.avatar.root.visible=!1;for(const e of this.coins)e.obby&&(e.mesh.visible=this.owned.has("obby")&&!e.taken);this.updatePadVisibility(),this.refreshHud()}spawnFriend(t){const e=ci(ka(t.outfit));e.root.position.set(t.x,t.y,t.z),e.root.rotation.y=t.facing,this.scene.add(e.root),t.sword&&cs(e,Dn(t.sword));const n=je(t.name,"#ffffff");n.scale.set(3.6,.9,1),this.scene.add(n);const s={avatar:e,outfitKey:JSON.stringify(t.outfit),sword:t.sword,name:t.name,tag:n,bubble:null,bubbleLife:0,target:t,x:t.x,y:t.y,z:t.z,facing:t.facing};return this.friendViews.set(t.id,s),s}updateFriends(t){const e=1-Math.exp(-t*12);for(const n of this.friendViews.values()){const s=n.target;n.x+=(s.x-n.x)*e,n.y+=(s.y-n.y)*e,n.z+=(s.z-n.z)*e;let r=s.facing-n.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;n.facing+=r*e,n.avatar.root.position.set(n.x,n.y,n.z),n.avatar.root.rotation.y=n.facing,s.riding?zi(n.avatar,s.riding,performance.now()/1e3):Za(n.avatar,s.step,s.moving,s.airborne,s.slash),n.tag.position.set(n.x,n.y+7.15,n.z),n.bubble&&(n.bubbleLife-=t,n.bubble.position.set(n.x,n.y+8.05,n.z),n.bubbleLife<=0&&(this.scene.remove(n.bubble),n.bubble=null))}}rebuildPlayer(){const t=this.player.root.parent,e=this.player.root.position.clone(),n=this.player.root.rotation.clone(),s=!this.riding;t==null||t.remove(this.player.root),this.player=ci(ka(this.avatarOutfit)),this.player.root.position.copy(e),this.player.root.rotation.copy(n),t==null||t.add(this.player.root),this.player.root.traverse(r=>{r instanceof Z&&(r.castShadow=s)}),this.equipped&&cs(this.player,Dn(this.equipped)),this.riding&&zi(this.player,this.riding.pose,performance.now()/1e3)}tapGoal(){const t=this.currentGoal();if(!t){this.hud.toast("All park goals complete!");return}if(t.id==="firstRide"||t.id==="attractions"||t.id==="stars"){this.tapNextGoal();return}this.hud.toast(t.hint)}resetPark(){localStorage.removeItem(na),window.location.reload()}buyUnlock(t){if(this.visiting){this.hud.toast("Only the host can build this park"),jt.deny();return}if(this.owned.has(t)){this.hud.toast(`${Qe(t).shortName} is already built`);return}if(!this.unlocked(t)){this.hud.toast("Build the earlier unlock first"),jt.deny();return}this.tryBuy(t)}guideTo(t){if(this.owned.has(t)){this.hud.toast(`${Qe(t).shortName} is already built`);return}this.guidedUnlock=t;const e=Qe(t);this.hud.toast(`Follow the green beacon to ${e.shortName}`),jt.click()}tapNextGoal(){const t=this.nextGoal();if(t){if(this.cash>=t.price&&this.unlocked(t.id)){this.tryBuy(t.id);return}this.guideTo(t.id)}}rideOrExit(){if(ve(),this.riding){this.exitRide();return}this.nearbyRide&&this.boardRide(this.nearbyRide)}startObby(){var e;if(ve(),!this.owned.has("obby")){this.hud.toast("Buy the Parkour Obby first"),this.guideTo("obby"),jt.deny();return}this.riding&&this.exitRide(),(this.obbyCleared||this.obbyRewarded.has(An)&&this.obbyCheckpoint>=An)&&this.resetObbyRun();const t=((e=this.parkour)==null?void 0:e.checkpoints.find(n=>n.level===this.obbyCheckpoint))??null;this.px=(t==null?void 0:t.x)??Sc.x,this.pz=(t==null?void 0:t.z)??Sc.z,this.py=((t==null?void 0:t.y)??Sc.y)+.05,this.vy=0,this.coyote=0,this.bounceAir=0,this.onObby=!0,this.cameraReady=!1,this.hud.toast(`Parkour Obby · Level ${this.obbyCheckpoint}`),jt.ride()}leaveObby(){ve(),(this.obbyCleared||this.obbyRewarded.has(An)&&this.obbyCheckpoint>=An)&&this.resetObbyRun(),this.onObby=!1,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.px=bd.x,this.pz=bd.z,this.py=0,this.vy=0,this.cameraReady=!1,this.hud.toast("Back at the park"),jt.click(),this.save()}restartObby(){if(ve(),!this.owned.has("obby")||!this.parkour){this.hud.toast("Buy the Parkour Obby first"),jt.deny();return}this.riding&&this.exitRide(),this.resetObbyRun(),this.onObby=!0,this.respawnObby("Obby restarted at Level 1"),jt.click()}brick(t,e=!0){const n=`#${t.toString(16).padStart(6,"0")}`;return e?k(16777215,{map:ey(n,2)}):k(t)}glow(t,e=.55){return k(t,{emissive:new Dt(t),emissiveIntensity:e,roughness:.26})}box(t,e,n,s,r,a,o,c=!0){const l=Math.min(.16,t*.18,e*.18,n*.18),h=new Z(new Li(t,e,n,2,l),this.brick(s,c));return h.position.set(r,a,o),h.castShadow=!0,h.receiveShadow=!0,h}addSolid(t,e,n,s,r,a,o=0){this.solids.push({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,top:r,bottom:o,walkable:a})}buildWorld(){this.scene.background=new Dt(9425151),this.scene.fog=new uo(12969718,120,300),this.starsField=cS(),this.skyRig.add(oS(),hS(),this.starsField),this.scene.add(this.skyRig);const t=new $r(this.renderer),e=new vS;this.scene.environment=t.fromScene(e,.04).texture,this.scene.environmentIntensity=.9,t.dispose();const n=new J0(15202047,6989903,.82);this.hemi=n,this.scene.add(n);const s=new eg(16773583,1.55);this.sun=s,s.position.set(28,46,18),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=4,s.shadow.camera.far=280,s.shadow.camera.left=-150,s.shadow.camera.right=170,s.shadow.camera.top=150,s.shadow.camera.bottom=-150,s.shadow.bias=-6e-4,s.shadow.normalBias=.02,this.scene.add(s);const r=ly(),a=new Z(new $(Md*2+10,2,me*2.7),k(16777215,{map:r,roughness:.86,metalness:.02,clearcoat:.04}));a.position.y=-1,a.receiveShadow=!0,this.scene.add(a),dS(this.scene),this.rig=AS(this.scene,this),this.spawnBenchGuests();const o=uS();for(const h of o)this.scene.add(h);this.atmosphere={clouds:o,pennants:this.rig.pennants,mist:this.rig.mist,jets:this.rig.jets},this.buildFactory(),this.buildShop(),this.spawnPads();const c=6056896;this.scene.add(this.box(me*2,1.1,1.2,c,0,.55,me-.4,!1)),this.scene.add(this.box(me*2,1.1,1.2,c,0,.55,-me+.4,!1)),this.scene.add(this.box(1.2,1.1,144,c,me-.4,.55,-48,!1)),this.scene.add(this.box(1.2,1.1,80,c,me-.4,.55,80,!1)),this.scene.add(this.box(1.2,1.1,me*2,c,-me+.4,.55,0,!1));const l=(h,u,d,f)=>{const p=new Z(new $(h,.12,u),this.glow(4244735,.9));p.position.set(d,1.16,f),this.scene.add(p)};l(me*2,.18,0,me-.4),l(me*2,.18,0,-me+.4),l(.18,144,me-.4,-48),l(.18,80,me-.4,80),l(.18,me*2,-me+.4,0),this.addSolid(0,me-.4,me*2,1.2,1.1,!1),this.addSolid(0,-me+.4,me*2,1.2,1.1,!1),this.addSolid(me-.4,-48,1.2,144,1.1,!1),this.addSolid(me-.4,80,1.2,80,1.1,!1),this.addSolid(-me+.4,0,1.2,me*2,1.1,!1),this.buildGuideFx()}buildGuideFx(){const t=new kt,e=new Z(new wt(.55,.85,28,12,1,!0),new Ce({color:6942894,transparent:!0,opacity:.38,side:en}));e.position.y=14;const n=new Z(new de(2.4,.12,8,24),this.glow(6942894,.95));n.rotation.x=Math.PI/2,n.position.y=.35,t.add(e,n),t.visible=!1,this.scene.add(t),this.beacon=t;const s=new kt,r=new Z(new dn(.28,1.1,8),this.glow(7798531,.9));r.rotation.x=Math.PI/2,r.position.z=.55;const a=new Z(new dn(.48,.8,8),this.glow(11730777,1));a.rotation.x=Math.PI/2,a.position.z=1.35,s.add(r,a),s.visible=!1,this.scene.add(s),this.guideArrow=s}buildFactory(){const t=this.box(Wt.beltLength,.5,2.4,4870232,Wt.beltX,1.05,Wt.beltZ,!1);this.beltMap=uy(),t.material=k(16777215,{map:this.beltMap}),this.scene.add(t),this.scene.add(this.box(Wt.beltLength+.4,.7,.28,2503224,Wt.beltX,1.15,Wt.beltZ-1.3,!1)),this.scene.add(this.box(Wt.beltLength+.4,.7,.28,2503224,Wt.beltX,1.15,Wt.beltZ+1.3,!1));const e=new Z(new $(Wt.beltLength,.08,.08),this.glow(6942894,.8));e.position.set(Wt.beltX,1.55,Wt.beltZ-1.3);const n=e.clone();n.position.z=Wt.beltZ+1.3,this.scene.add(e,n);const s=new kt;s.add(this.box(3.2,2.6,3.2,51283,Wt.collectorX,1.3,Wt.collectorZ,!1)),s.add(this.box(2.2,.4,1.4,1793568,Wt.collectorX,2.5,Wt.collectorZ+1.2,!1));const r=new Z(new de(1.15,.08,8,20),this.glow(6942894,.95));r.rotation.x=Math.PI/2,r.position.set(Wt.collectorX,2.7,Wt.collectorZ),s.add(r);const a=je("COLLECTOR","#d8ffe4");a.position.set(Wt.collectorX,4.2,Wt.collectorZ),s.add(a),this.scene.add(s),this.addSolid(Wt.collectorX,Wt.collectorZ,3.2,3.2,2.6,!1);const o=new Z(new wt(2.1,2.1,.28,24),this.glow(58998,.7));o.position.set(Wt.cashX,.16,Wt.cashZ),o.receiveShadow=!0;const c=je("CASH COLLECTOR","#eafff0","rgba(10, 70, 28, 0.78)");c.position.set(Wt.cashX,2.5,Wt.cashZ),this.scene.add(o,c),this.pads.push({id:"collect",kind:"collect",x:Wt.cashX,z:Wt.cashZ,mesh:o,label:c,cooldown:0})}buildShop(){const t=new kt;t.add(this.box(8,3.2,4,6111287,ai.x,1.6,ai.z,!1)),t.add(this.box(8.6,.4,4.6,16717636,ai.x,3.4,ai.z,!1));const e=new Z(new $(8.2,.1,.1),this.glow(16771584,.9));e.position.set(ai.x,3.15,ai.z+2.05),t.add(e);const n=je("SWORD SHOP","#fff4c8");n.position.set(ai.x,5,ai.z),t.add(n),this.scene.add(t),this.addSolid(ai.x,ai.z,8,4,3.2,!1)}spawnPads(){for(const t of Mi){const e=new Z(new wt(1.7,1.7,.26,22),this.glow(58998,.62));e.position.set(t.x,.15,t.z);const n=je(`STEP TO BUILD: ${t.shortName.toUpperCase()} ($${t.price})`,"#ffffff");n.position.set(t.x,3.8,t.z),n.scale.set(8.4,1.7,1),this.scene.add(e,n),this.pads.push({id:t.id,kind:"buy",unlock:t.id,x:t.x,z:t.z,mesh:e,label:n,cooldown:0})}for(const t of sm){const e=Dn(t.id),n=new Z(new wt(1.45,1.45,.24,20),this.glow(16766282,.5));n.position.set(t.x,.14,t.z);const s=je(`${e.name.replace("Classic ","").replace(" Blade","")} $${e.price}`,"#fff8dc");s.position.set(t.x,2.4,t.z),s.scale.set(5.4,1.4,1),this.scene.add(n,s),this.pads.push({id:`sword-${t.id}`,kind:"sword",sword:t.id,x:t.x,z:t.z,mesh:n,label:s,cooldown:0})}}unlocked(t){return Qe(t).requires.every(e=>this.owned.has(e))}syncOwnedWorld(t){for(const e of Mi)this.owned.has(e.id)&&this.ensureStructure(e.id,t);this.owned.has("obby")&&this.ensureCoins(),this.updatePadVisibility(),this.equipped&&cs(this.player,Dn(this.equipped))}updatePadVisibility(){for(const t of this.pads){if(t.kind==="buy"&&t.unlock){const e=!this.visiting&&!this.owned.has(t.unlock)&&this.unlocked(t.unlock);t.mesh.visible=e,t.label.visible=e;const n=Qe(t.unlock),s=this.cash>=n.price,r=Fa(t.mesh.material);r&&(r.color.setHex(s?58998:16732754),r.emissive.setHex(s?51283:13959168)),uc(t.label,`STEP TO BUILD: ${n.shortName.toUpperCase()} ($${n.price})`,s?"#eafff0":"#ffe3e3")}if(t.kind==="sword"&&t.sword){const e=Dn(t.sword),n=this.swords.has(t.sword),s=n||this.cash>=e.price,r=Fa(t.mesh.material);r&&(r.color.setHex(n?4244735:s?16766282:16732754),r.emissive.setHex(n?37354:s?16761095:13959168));const a=e.name.replace("Classic ","").replace(" Blade",""),o=n?this.equipped===t.sword?`${a} EQUIPPED`:`${a} EQUIP`:`${a} $${e.price}`;uc(t.label,o,"#fff8dc")}}}ensureStructure(t,e){if(this.structures.has(t))return;const n=new kt,s=this.rig;if(!s)throw new Error("Park scenery missing");switch(t){case"dropper1":this.makeDropper(n,Wt.dropper1.x,Wt.dropper1.z,16740419);break;case"dropper2":this.makeDropper(n,Wt.dropper2.x,Wt.dropper2.z,4367861);break;case"hqfloor":this.buildHqFloor(n);break;case"hqwalls":this.buildHqWalls(n);break;case"hqarch":this.buildHqArch(n);break;case"hqroof":this.buildHqRoof(n);break;case"upgrader":n.add(this.box(1.1,3.6,1.1,16773494,Wt.upgraderX-1.3,1.8,Wt.beltZ,!1)),n.add(this.box(1.1,3.6,1.1,16773494,Wt.upgraderX+1.3,1.8,Wt.beltZ,!1));const a=new Z(new $(2.4,2.2,.08),k(16774557,{transparent:!0,opacity:.42,emissive:new Dt(16771584),emissiveIntensity:.85}));a.position.set(Wt.upgraderX,2.1,Wt.beltZ),n.add(a);const o=new Z(new $(3.8,.12,.12),this.glow(16771584,1));o.position.set(Wt.upgraderX,3.7,Wt.beltZ),n.add(o),this.addSolid(Wt.upgraderX,Wt.beltZ,3.2,1.4,3.6,!1);break;case"burger":VS(n,this);break;case"icecream":WS(n,this);break;case"carousel":kS(n,s,this);break;case"gate":$S(n);break;case"bumpers":HS(n,s,this);break;case"ferris":FS(n,s,this);break;case"pirate":BS(n,s,this);break;case"coaster":zS(n,s,this);break;case"droptower":GS(n,s,this);break;case"teacups":qS(n,s,this);break;case"flume":YS(n,s,this);break;case"swinger":ZS(n,s,this);break;case"vip":XS(n,this);break;case"obby":this.buildObby(n);break;case"cotton":this.rig&&JS(n,this.rig,this);break;case"arcade":QS(n,this);break;case"haunted":this.rig&&jS(n,this.rig,this);break;case"rocket":this.rig&&tM(n,this.rig,this);break;default:{const c=t;throw new Error(`Unhandled unlock ${c}`)}}const r=je(Qe(t).label.replace("Buy ",""),"#ffffff");r.position.set(Qe(t).x,6.5,Qe(t).z-3),t!=="obby"&&t!=="gate"&&t!=="hqfloor"&&t!=="hqwalls"&&t!=="hqarch"&&t!=="hqroof"&&(r.position.set(Qe(t).x,7.2,Qe(t).z-4),n.add(r)),this.scene.add(n),this.structures.set(t,n),Eh(t)&&(this.ensureBoardPad(t),this.spawnRideGuests(t)),e&&(n.scale.setScalar(.05),this.popIns.push({object:n,t:0}))}insideHq(){return(this.owned.has("hqwalls")||this.owned.has("hqroof"))&&this.px>ht.minX&&this.px<ht.maxX&&this.pz>ht.minZ&&this.pz<ht.maxZ}buildHqFloor(t){const e=(ht.minX+ht.maxX)/2,n=(ht.minZ+ht.maxZ)/2,s=ht.maxX-ht.minX,r=ht.maxZ-ht.minZ,a=this.box(s,.16,r,14142664,e,.08,n,!0);t.add(a),this.addSolid(e,n,s,r,.16,!0);const o=[[ht.minX+.7,ht.minZ+.7],[ht.maxX-.7,ht.minZ+.7],[ht.minX+.7,ht.maxZ-.7],[ht.maxX-.7,ht.maxZ-.7]];for(const[l,h]of o)t.add(this.box(.7,ht.wallH,.7,6056896,l,ht.wallH/2,h,!1)),this.addSolid(l,h,.7,.7,ht.wallH,!1);const c=new Z(new $(s,.12,r),this.glow(8444159,.45));c.position.set(e,.2,n),t.add(c)}buildHqWalls(t){const n=k(11789820,{transparent:!0,opacity:.28,roughness:.08,metalness:.05,emissive:new Dt(8508666),emissiveIntensity:.18}),s=(d,f,p,x)=>{t.add(this.box(d,ht.wallH,f,4367861,p,ht.wallH/2,x,!1)),this.addSolid(p,x,d,f,ht.wallH,!1)},r=(ht.minX+ht.maxX)/2,a=(ht.minZ+ht.maxZ)/2,o=ht.maxX-ht.minX,c=ht.maxZ-ht.minZ;s(.45,c,ht.minX,a),s(o,.45,r,ht.minZ),s(o,.45,r,ht.maxZ);const l=ht.doorZ-ht.doorHalf-ht.minZ,h=ht.maxZ-(ht.doorZ+ht.doorHalf);s(.45,l,ht.maxX,ht.minZ+l/2),s(.45,h,ht.maxX,ht.maxZ-h/2);const u=(d,f,p,x,m,g)=>{const y=new Z(new $(x,m,g),n);y.position.set(d,f,p),t.add(y)};u(ht.minX+.28,4.4,a,.08,3.4,8),u(r-6,4.4,ht.minZ+.28,8,3.4,.08),u(r+4,4.4,ht.maxZ-.28,8,3.4,.08),u(ht.maxX-.28,4.4,ht.minZ+4.2,.08,3.4,4.2),u(ht.maxX-.28,4.4,ht.maxZ-4.2,.08,3.4,4.2)}buildHqArch(t){const e=ht.maxX+.15,n=ht.doorZ;t.add(this.box(.55,8.2,.55,2503224,e,4.1,n-ht.doorHalf,!1)),t.add(this.box(.55,8.2,.55,2503224,e,4.1,n+ht.doorHalf,!1)),t.add(this.box(.55,.55,ht.doorHalf*2+.55,2503224,e,8.3,n,!1));const s=new Z(new $(.12,7.9,.12),this.glow(4244735,1.2));s.position.set(e+.28,4.1,n-ht.doorHalf);const r=s.clone();r.position.z=n+ht.doorHalf;const a=new Z(new $(.12,.12,ht.doorHalf*2),this.glow(16744619,1.25));a.position.set(e+.28,8.3,n);const o=new Z(new nr(ht.doorHalf*2-.3,7.5),k(8444159,{transparent:!0,opacity:.16,emissive:new Dt(4244735),emissiveIntensity:.7,side:en}));o.position.set(e+.05,4,n),o.rotation.y=Math.PI/2,t.add(s,r,a,o)}buildHqRoof(t){const e=(ht.minX+ht.maxX)/2,n=(ht.minZ+ht.maxZ)/2,s=ht.maxX-ht.minX+1.4,r=ht.maxZ-ht.minZ+1.4,a=this.box(s,.38,r,15684432,e,ht.wallH+.35,n,!1);t.add(a);const o=this.box(s*.42,1.5,r,15022389,e,ht.wallH+1.15,n,!1);t.add(o);for(const[h,u]of[[e-8,n-6],[e+6,n-6],[e-8,n+6],[e+6,n+6]]){const d=new Z(new zt(.28,8,6),this.glow(16774064,1.05));d.position.set(h,ht.wallH-.35,u),t.add(d)}const c=je("PARK HQ","#fffde7","rgba(183, 28, 28, 0.88)");c.position.set(e,ht.wallH+2.5,n),c.scale.set(8.5,2.1,1);const l=new Z(new $(7.2,1.5,.18),this.glow(16773494,1.15));l.position.set(e,ht.wallH+2.5,n),t.add(c,l)}makeDropper(t,e,n,s){const r=new Z(new wt(1.35,1.5,3.1,20),k(s));r.position.set(e,1.55,n),r.castShadow=!0;const a=new Z(new wt(.28,.38,1.5,16),this.glow(7798531,.85));a.rotation.z=Math.PI/2,a.position.set(e+1.5,2.35,n);const o=new Z(new zt(.28,12,10),this.glow(8191851,1));o.position.set(e,3.35,n),t.add(r,a,o),this.addSolid(e,n,3,3,3.2,!1)}buildObby(t){const e=sM({addSolid:n=>this.solids.push({...n,minX:n.minX+Be,maxX:n.maxX+Be}),label:(n,s="#ffffff",r)=>je(n,s,r),glow:(n,s=.9)=>this.glow(n,s)});t.add(e.group),this.parkour=e,this.lightObbyCheckpoints()}ensureCoins(){if(this.coins.length)return;const t=[{x:73.8+Be,y:2.4,z:31.4},{x:78+Be,y:5.1,z:23.6},{x:79.6+Be,y:8.95,z:13},{x:76+Be,y:12.55,z:4.6},{x:75.4+Be,y:18.05,z:-14.4},{x:83.2+Be,y:21.35,z:-24.2},{x:83.6+Be,y:31.85,z:-24.2},{x:80.4+Be,y:37.75,z:-21.6},{x:84+Be,y:43.45,z:-28},{x:80.2+Be,y:46.3,z:-19.4},{x:84.2+Be,y:52.75,z:.2},{x:86+Be,y:59.9,z:13.4},{x:81.8+Be,y:70.95,z:31},{x:82+Be,y:77.5,z:28}];for(const e of t){const n=new Z(new wt(.45,.45,.12,16),this.glow(16769126,.55));n.rotation.x=Math.PI/2,n.position.set(e.x,e.y,e.z),n.castShadow=!0,this.scene.add(n),this.coins.push({mesh:n,x:e.x,y:e.y,z:e.z,taken:!1,value:8,obby:!0})}}bindInput(){window.addEventListener("keydown",e=>{this.keys.add(e.code),e.code==="Space"&&(e.preventDefault(),e.repeat||this.jump()),e.code==="KeyF"&&this.slash(),e.code==="KeyE"&&!e.repeat&&this.rideOrExit()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("resize",()=>this.resize()),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("pointerdown",e=>{if(ve(),e.button===2||e.pointerType==="touch"&&e.clientX>window.innerWidth*.42){this.orbiting=!0,this.lastOrbitX=e.clientX,this.lastOrbitY=e.clientY;try{this.canvas.setPointerCapture(e.pointerId)}catch{}return}e.button===0&&e.pointerType!=="touch"&&this.slash()}),this.canvas.addEventListener("pointermove",e=>{if(!this.orbiting)return;const n=e.clientX-this.lastOrbitX,s=e.clientY-this.lastOrbitY;this.lastOrbitX=e.clientX,this.lastOrbitY=e.clientY,this.camYaw-=n*.005,this.camPitch=us.clamp(this.camPitch+s*.004,.12,1.15)});const t=()=>{this.orbiting=!1};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",t),window.addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}frame(){if(!this.running)return;const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this.update(e),this.renderer.render(this.scene,this.camera)}update(t){var e;this.keys.has("KeyQ")&&(this.camYaw+=t*1.8),this.keys.has("KeyR")&&(this.camYaw-=t*1.8),this.updateRides(t),this.updateParkour(t),this.riding?this.updateRiding(t):this.movePlayer(t),this.syncPlayerWorld(),this.updateCamera(t),this.updateTycoon(t),this.updatePads(t),this.updateBoardPads(),this.updateGuide(t),this.updateGuests(t),this.updateRideGuests(),this.updateEnemies(t),this.updateCombat(t),this.updateAttackFx(t),this.updateCoins(t),this.updateSparks(t),this.updateFloaters(t),this.updatePopIns(t),this.updateFriends(t),(e=this.friendsBridge)==null||e.update(t),this.updateAirRings(t),this.updateDayNight(t),this.updateFireworks(t),this.checkGoals(!0),this.slashTime=Math.max(0,this.slashTime-t),this.slashCool=Math.max(0,this.slashCool-t),this.riding?zi(this.player,this.riding.pose,performance.now()/1e3):(Za(this.player,this.step,this.isMoving(),!this.grounded,this.slashTime),this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.y=this.facing),xS(this.atmosphere,t,performance.now()/1e3),this.beltMap&&(this.beltMap.offset.x-=t*.8),performance.now()-this.lastSaveAt>=3e3&&this.save(),this.updatePadVisibility(),this.refreshHud()}isMoving(){return Math.hypot(this.moveAxis().x,this.moveAxis().z)>.08}moveAxis(){let t=this.stickX,e=this.stickY;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const s=Math.sin(this.camYaw),r=Math.cos(this.camYaw);return{x:t*r+e*s,z:-t*s+e*r}}movePlayer(t){if(this.koTimer>0){this.kx=0,this.kz=0;return}const e=this.moveAxis();Math.hypot(e.x,e.z)>.08&&(this.facing=Math.atan2(e.x,e.z),this.step+=t*10);const s=this.bounceAir>0&&!this.grounded?.22:1;this.px+=e.x*Pd*s*t+this.kx*t,this.pz+=e.z*Pd*s*t+this.kz*t,this.kx*=Math.max(0,1-t*6),this.kz*=Math.max(0,1-t*6),this.resolveWalls();const r=me-1.6;this.px=us.clamp(this.px,-r,Md),this.pz=us.clamp(this.pz,-r,r),this.vy-=oM*t,this.py+=this.vy*t;const a=this.vy<=0,o=this.floorHit(this.px,this.pz,a&&this.onObby?.42:0),c=o.top;this.standingMover=null,this.py<=c&&this.vy<=0?(!this.grounded&&this.vy<-8&&(jt.land(),this.spawnDust()),this.py=c,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.coyote=this.onObby?.14:0,this.bounceAir=0,this.standingMover=o.mover,this.tryBouncePad()):(this.grounded=!1,this.coyote=Math.max(0,this.coyote-t),this.bounceAir=Math.max(0,this.bounceAir-t)),this.updateObbyState(t)}floorHit(t,e,n=0){let s=0,r=null;for(const a of this.solids)a.walkable&&(t<a.minX-n||t>a.maxX+n||e<a.minZ-n||e>a.maxZ+n||this.py+.35>=a.top&&a.top>s&&(s=a.top,r=a.mover??null));return{top:s,mover:r}}updateParkour(t){if(!this.parkour)return;this.summitCool=Math.max(0,this.summitCool-t),this.hazardCool=Math.max(0,this.hazardCool-t);const e=this.standingMover?{x:this.standingMover.mesh.position.x,y:this.standingMover.mesh.position.y,z:this.standingMover.mesh.position.z}:null;aM(this.parkour,performance.now()/1e3),this.standingMover&&e&&this.grounded&&(this.px+=this.standingMover.mesh.position.x-e.x,this.py+=this.standingMover.mesh.position.y-e.y,this.pz+=this.standingMover.mesh.position.z-e.z)}updateObbyState(t){if(!this.parkour||this.riding||(Cd(this.px,this.pz)&&(this.py>.8||this.onObby)&&(this.onObby=!0),this.onObby&&this.py<.7&&this.px<Cr.minX&&(this.onObby=!1,(this.obbyCleared||this.obbyRewarded.has(An)&&this.obbyCheckpoint>=An)&&this.resetObbyRun()),!this.onObby))return;this.touchObbyCheckpoints(),this.touchObbyHazards(),this.touchSummit();const e=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint);e&&this.py<e.y-6.5&&this.respawnObby("Fell! Back to checkpoint")}touchObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){if(Math.hypot(this.px-t.x,this.pz-t.z)>2.3||Math.abs(this.py-t.y)>1.6||t.level<=this.obbyCheckpoint&&t.lit)continue;this.obbyCheckpoint=Math.max(this.obbyCheckpoint,t.level),this.obbyBest=Math.max(this.obbyBest,t.level),t.lit=!0;const n=t.mesh.material;n instanceof Qn&&(n.color.setHex(6942894),n.emissive.setHex(6942894)),this.hud.toast(`Checkpoint: Level ${t.level}!`),jt.checkpoint(),t.level>1&&this.awardObbyLevel(t.level-1),this.save()}}awardObbyLevel(t){if(this.obbyRewarded.has(t))return;this.obbyRewarded.add(t);const e=t===1?18:t===2?28:t===3?40:t===4?55:t===5?80:t===6?92:t===7?108:t===8?124:t===9?142:170;this.cash+=e,this.spawnFloater(`+$${e}`,this.px,this.py+4.2,this.pz,"#ffe066"),this.hud.toast(`Level ${t} clear! +$${e}`),this.burstCelebrate(this.px,this.py+2.2,this.pz)}touchObbyHazards(){if(!(!this.parkour||this.hazardCool>0)){for(const t of this.parkour.hazards)if(!this.grounded&&this.obbyHazardHit(t)){this.respawnObby("Zapped! Back to checkpoint"),jt.zap();return}}}obbyHazardHit(t){switch(t.kind){case"lava":case"laser":return Math.abs(this.px-t.x)>t.w/2+.22||Math.abs(this.pz-t.z)>t.d/2+.22?!1:this.py<=t.y+1.15;case"spinner":{const e=t.mesh.rotation.y,n=this.px-t.x,s=this.pz-t.z,r=n*Math.cos(e)+s*Math.sin(e),a=-n*Math.sin(e)+s*Math.cos(e);return Math.abs(r)>3.3||Math.abs(a)>.36?!1:this.py<=t.y+.62}default:{const e=t.kind;throw new Error(`Unhandled obby hazard ${e}`)}}}tryBouncePad(){if(!(!this.parkour||!this.onObby)){for(const t of this.parkour.bounces)if(!(Math.hypot(this.px-t.x,this.pz-t.z)>t.radius)&&!(Math.abs(this.py-t.y)>.45)){this.vy=t.power,this.kx=t.pushX,this.kz=t.pushZ,this.grounded=!1,this.coyote=0,this.bounceAir=.95,this.jumpsLeft=1,jt.bounce(),this.spawnAirRing();return}}}touchSummit(){if(!this.parkour)return;const t=this.parkour.summit;if(Math.hypot(this.px-t.x,this.pz-t.z)>3.6||Math.abs(this.py-t.y)>1.4)return;this.awardObbyLevel(An),this.obbyBest=Math.max(this.obbyBest,An),this.obbyCleared||(this.obbyCleared=!0,this.obbyCheckpoint=1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()),this.summitCool<=0&&(this.summitCool=18,this.cash+=20,this.launchFireworks(8),this.burstCelebrate(this.px,this.py+2.4,this.pz),this.hud.toast("Summit clear! Next run starts at Level 1"),jt.goal(),this.save());const e=this.parkour.backPad;Math.hypot(this.px-e.x,this.pz-e.z)<1.8&&this.leaveObby()}respawnObby(t){if(!this.parkour)return;const e=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint)??this.parkour.checkpoints[0];this.px=e.x,this.pz=e.z,this.py=e.y+.08,this.vy=0,this.kx=0,this.kz=0,this.grounded=!0,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.hazardCool=.7,this.cameraReady=!1,this.hud.toast(t)}resetObbyRun(){this.obbyCheckpoint=1,this.obbyCleared=!1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()}dimObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){t.lit=!1;const e=t.mesh.material;e instanceof Qn&&(e.color.setHex(4244735),e.emissive.setHex(4244735))}}lightObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){if(t.level>this.obbyCheckpoint)continue;t.lit=!0;const e=t.mesh.material;e instanceof Qn&&(e.color.setHex(6942894),e.emissive.setHex(6942894))}}resolveWalls(){for(const e of this.solids){if(e.walkable&&this.py>=e.top-.2||this.py>e.top-.05||this.py+6.5<e.bottom)continue;const n=us.clamp(this.px,e.minX,e.maxX),s=us.clamp(this.pz,e.minZ,e.maxZ),r=this.px-n,a=this.pz-s,o=Math.hypot(r,a);if(!(o>=1.08))if(o<1e-4){const c=Math.abs(this.px-e.minX),l=Math.abs(e.maxX-this.px),h=Math.abs(this.pz-e.minZ),u=Math.abs(e.maxZ-this.pz),d=Math.min(c,l,h,u);d===c?this.px=e.minX-1.08:d===l?this.px=e.maxX+1.08:d===h?this.pz=e.minZ-1.08:this.pz=e.maxZ+1.08}else{const c=(1.08-o)/o;this.px+=r*c,this.pz+=a*c}}}updateCamera(t){var c,l,h,u,d;const e=((c=this.riding)==null?void 0:c.ride)==="pirate"||((l=this.riding)==null?void 0:l.ride)==="swinger"||((h=this.riding)==null?void 0:h.ride)==="rocket"?26:((u=this.riding)==null?void 0:u.ride)==="flume"?24:((d=this.riding)==null?void 0:d.ride)==="bumpers"?14:this.riding?20:18,n=this.riding?Math.min(this.camPitch,.32):this.camPitch,s=this.insideHq(),r=s?10.4:e+1.6,a=s?7.2:(this.riding?5.6:9.4)+n*6,o=new R(this.px+Math.sin(this.camYaw)*r,this.py+a,this.pz+Math.cos(this.camYaw)*r);this.cameraReady?this.camera.position.lerp(o,1-Math.pow(this.riding?1e-5:.001,t)):(this.camera.position.copy(o),this.cameraReady=!0),this.camera.lookAt(this.px,this.py+(this.riding?3.5:4.5),this.pz),this.skyRig.position.copy(this.camera.position)}updateTycoon(t){const e=[],n=this.owned.has("hqroof")?1.15:1;if(this.owned.has("dropper1")&&e.push({x:Wt.dropper1.x+1.8,z:Wt.dropper1.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?3:2)*n))}),this.owned.has("dropper2")&&e.push({x:Wt.dropper2.x+1.8,z:Wt.dropper2.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?5:3)*n))}),this.dropClock-=t,e.length&&this.dropClock<=0){const s=e[Math.floor(Math.random()*e.length)];this.spawnDrop(s.x,s.z,s.value),this.dropClock=this.owned.has("dropper2")?.95:1.15}for(const s of this.drops)s.onBelt?(s.x+=7.4*t,s.z+=(Wt.beltZ-s.z)*Math.min(1,t*4),s.x>=Wt.collectorX-1.2&&(this.bank+=s.value,this.spawnFloater(`+$${s.value}`,s.x,3.4,s.z,"#ffe066"),jt.drop(),this.scene.remove(s.mesh),s.value=0)):(s.vy-=40*t,s.y+=s.vy*t,s.y<=1.55&&(s.y=1.55,s.onBelt=!0,s.vy=0)),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y+=t*2;if(this.drops.splice(0,this.drops.length,...this.drops.filter(s=>s.value>0)),this.incomeClock-=t,this.incomeClock<=0){const s=this.visitorRate();if(s>0){const r=Math.max(1,Math.round(s));this.bank+=r,this.spawnFloater(`+$${r}`,Ba.x,4,Ba.z,"#b9f6ca")}this.incomeClock=1}}visitorRate(){const t=this.happyCount();if(t<=0)return 0;let e=.32;for(const n of this.owned){const s=Qe(n).kind;switch(s){case"ride":e+=.035;break;case"food":e+=n==="arcade"?.08:.045;break;case"income":case"park":e+=.008;break;default:{const r=s;throw new Error(`Unhandled unlock kind ${r}`)}}}return this.owned.has("hqroof")&&(e*=1.15),e*=.92+this.stars*.05,t*e}spawnDrop(t,e,n){if(this.drops.length>18)return;const s=this.owned.has("upgrader")?16766282:6732650,r=this.box(.9,.45,.7,s,t,3.3,e,!1);this.scene.add(r),this.drops.push({mesh:r,value:n,x:t,y:3.3,z:e,vy:1,onBelt:!1})}updatePads(t){for(const n of this.pads){if(n.cooldown=Math.max(0,n.cooldown-t),!n.mesh.visible||n.cooldown>0||!this.grounded||this.visiting&&n.kind==="buy"||this.riding)continue;const s=this.px-n.x,r=this.pz-n.z;s*s+r*r>2.3*2.3||(n.cooldown=.8,n.kind==="collect"?this.collectBank():n.kind==="buy"&&n.unlock?this.tryBuy(n.unlock):n.kind==="sword"&&n.sword&&this.trySword(n.sword))}const e=this.pads.find(n=>n.kind==="collect");if(e){const n=Fa(e.mesh.material);n&&(n.emissiveIntensity=.45+Math.sin(performance.now()/220)*.28)}}spawnDust(){const t=new Z(new Xs(.35,1.05,18),new Ce({color:15259568,transparent:!0,opacity:.72,side:en,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(this.px,this.py+.06,this.pz),this.scene.add(t),this.airRings.push({mesh:t,life:.48})}spawnAirRing(){const t=new Z(new de(1.05,.12,10,32),new Ce({color:14155775,transparent:!0,opacity:.98}));t.rotation.x=Math.PI/2,t.position.set(this.px,this.py+.15,this.pz),this.scene.add(t),this.airRings.push({mesh:t,life:.62})}updateAirRings(t){for(const e of this.airRings){e.life-=t;const n=1-Math.max(0,e.life)/.62;e.mesh.scale.setScalar(1+n*3.4);const s=e.mesh.material;s instanceof Ce&&(s.opacity=Math.max(0,.95*(1-n)))}for(let e=this.airRings.length-1;e>=0;e--)this.airRings[e].life>0||(this.scene.remove(this.airRings[e].mesh),this.airRings.splice(e,1))}collectBank(){if(this.bank<=0){this.hud.toast("Collector is empty");return}const t=this.bank;this.cash+=t,this.bank=0,this.collectedCash=!0,this.spawnFloater(`+$${t}`,this.px,this.py+5,this.pz,"#ffe066"),this.hud.toast(`Collected $${t}`),jt.cash(),this.save()}tryBuy(t){var n;if(this.visiting){this.hud.toast("Only the host can build this park"),jt.deny();return}if(this.owned.has(t)||!this.unlocked(t))return;const e=Qe(t);if(this.cash<e.price){this.hud.toast(`Need $${e.price} for ${e.label.replace("Buy ","")}`),jt.deny();return}this.cash-=e.price,this.owned.add(t),this.ensureStructure(t,!0),this.guidedUnlock===t&&(this.guidedUnlock=null),this.hud.toast(`${e.shortName} built!`),this.spawnFloater(`Built ${e.shortName}`,e.x,5.4,e.z,"#fff4b0"),this.burstCelebrate(e.x,2.2,e.z),jt.build(),this.collectNightLights(),t==="obby"&&this.ensureCoins(),this.refreshStars(!0),this.checkGoals(!0),this.save(),(n=this.parkListener)==null||n.call(this)}trySword(t){const e=Dn(t);if(this.swords.has(t)){this.equipSword(t);return}if(this.cash<e.price){this.hud.toast(`Need $${e.price} for ${e.name}`),jt.deny();return}this.cash-=e.price,this.swords.add(t),this.equipped=t,cs(this.player,e),this.hud.toast(`${e.name} equipped`),jt.build(),this.checkGoals(!0),this.save()}updateRides(t){var e;if(this.rig){if(this.rig.nightBoost=this.nightAmount(),((e=this.riding)==null?void 0:e.ride)==="bumpers"&&this.rig.bumpers[0]){const n=this.rig.bumpers[0],s=this.moveAxis();n.vx+=s.x*26*t,n.vz+=s.z*26*t,n.vx*=Math.max(0,1-t*1.8),n.vz*=Math.max(0,1-t*1.8);const r=Math.hypot(n.vx,n.vz);r>11&&(n.vx=n.vx/r*11,n.vz=n.vz/r*11)}KS(this.rig,t,performance.now()/1e3,this.coasterT,this.dropMotion)}}attachAvatar(t,e){const n=Ry(e.pose);e.mount.add(t.root),t.root.position.set(0,n.y,n.z),t.root.rotation.set(0,0,0),t.root.traverse(s=>{s instanceof Z&&(s.castShadow=!1)})}ensureBoardPad(t){if(this.boardPads.some(r=>r.ride===t))return;const e=Qe(t),n=new Z(new wt(1.85,1.85,.26,22),this.glow(4244735,.75));n.position.set(e.x,.16,e.z);const s=je(`BOARD: ${Io[t].toUpperCase()}`,"#e1f5fe","rgba(8, 40, 70, 0.8)");s.position.set(e.x,4.8,e.z),s.scale.set(6.6,1.5,1),this.scene.add(n,s),this.boardPads.push({ride:t,x:e.x,z:e.z,exitX:e.x,exitZ:e.z+4.2,mesh:n,label:s})}spawnBenchGuests(){if(this.rig)for(let t=0;t<this.rig.benchSeats.length;t++){if(t%2===1)continue;const e=this.rig.benchSeats[t],n=ci({...pc(t),backpack:!1});this.attachAvatar(n,e),zi(n,e.pose,t),this.benchGuests.push({avatar:n,seat:t})}}spawnRideGuests(t){if(!this.rig)return;const e=this.rig.seats[t];for(let n=1;n<e.length;n++){if(t==="ferris"&&n%2===0||t==="pirate"&&n>6||t==="droptower"&&n>5)continue;const s=ci(pc(n));this.attachAvatar(s,e[n]),zi(s,e[n].pose,n),this.rideGuests.push({ride:t,seat:n,avatar:s})}}boardRide(t){if(!this.rig||this.riding)return;const n=this.rig.seats[t][0];if(!n)return;const s=this.rideGuests.find(r=>r.ride===t&&r.seat===0);s&&(s.avatar.root.visible=!1),this.attachAvatar(this.player,n),zi(this.player,n.pose,performance.now()/1e3),this.riding={ride:t,seat:0,pose:n.pose},this.nearbyRide=null,this.grounded=!1,this.camPitch=t==="carousel"||t==="teacups"?.16:t==="swinger"?.2:.24,t==="pirate"&&(this.camYaw=Math.PI),t==="ferris"&&(this.camYaw=.9),t==="droptower"&&(this.camYaw=.7),t==="bumpers"&&(this.camYaw=.55),t==="teacups"&&(this.camYaw=.4),t==="flume"&&(this.camYaw=1.1),t==="swinger"&&(this.camYaw=.85),t==="haunted"&&(this.camYaw=.4),t==="rocket"&&(this.camYaw=.7),this.rodeAttraction=!0,this.hud.toast(`Riding ${Io[t]}`),jt.ride(),this.save()}exitRide(){if(!this.riding)return;const t=this.boardPads.find(e=>{var n;return e.ride===((n=this.riding)==null?void 0:n.ride)});this.scene.add(this.player.root),this.player.root.traverse(e=>{e instanceof Z&&(e.castShadow=!0)}),this.px=(t==null?void 0:t.exitX)??this.px,this.pz=(t==null?void 0:t.exitZ)??this.pz,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.riding=null,this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.set(0,this.facing,0),this.hud.toast("Back on the midway"),jt.land()}updateRiding(t){this.vy=0,this.grounded=!1}syncPlayerWorld(){this.riding&&(this.player.root.getWorldPosition(this.worldPos),this.px=this.worldPos.x,this.py=this.worldPos.y,this.pz=this.worldPos.z)}updateBoardPads(){if(this.nearbyRide=null,this.riding)return;let t=3.4;for(const e of this.boardPads){if(!this.owned.has(e.ride))continue;const n=Fa(e.mesh.material);n&&(n.emissiveIntensity=.5+Math.sin(performance.now()/220)*.28);const s=Math.hypot(this.px-e.x,this.pz-e.z);s<t&&(t=s,this.nearbyRide=e.ride)}}updateRideGuests(){var e,n;const t=performance.now()/1e3;for(const s of this.rideGuests){if(!s.avatar.root.visible)continue;const r=(e=this.rig)==null?void 0:e.seats[s.ride][s.seat];r&&zi(s.avatar,r.pose,t+s.seat)}for(const s of this.benchGuests){const r=(n=this.rig)==null?void 0:n.benchSeats[s.seat];r&&zi(s.avatar,r.pose,t+s.seat)}}nextGoal(){if(this.guidedUnlock&&!this.owned.has(this.guidedUnlock)&&this.unlocked(this.guidedUnlock))return Qe(this.guidedUnlock);const t=Mi.filter(n=>!this.owned.has(n.id)&&this.unlocked(n.id));if(!t.length)return null;const e=t.filter(n=>this.cash>=n.price).sort((n,s)=>n.price-s.price);return e.length?e.find(s=>s.kind==="ride")??e[0]:[...t].sort((n,s)=>n.price-s.price)[0]}buildItems(){return Mi.map(t=>{if(this.owned.has(t.id))return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:"built",affordable:!1};if(!this.unlocked(t.id))return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:"locked",affordable:!1};const e=this.cash>=t.price;return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:e?"buy":"need",affordable:e}})}updateGuide(t){const e=this.nextGoal(),n=!!e&&!this.riding;if(this.beacon&&(this.beacon.visible=n,e)){this.beacon.position.set(e.x,0,e.z),this.beacon.rotation.y+=t*.8;const s=this.beacon.children[0];s instanceof Z&&s.material instanceof Ce&&(s.material.opacity=.28+Math.sin(performance.now()/240)*.12)}if(this.guideArrow){const s=e?Math.hypot(e.x-this.px,e.z-this.pz):0;if(this.guideArrow.visible=n&&s>5,e&&s>5){const r=(e.x-this.px)/s,a=(e.z-this.pz)/s;this.guideArrow.position.set(this.px+r*3.4,this.py+4.6,this.pz+a*3.4),this.guideArrow.lookAt(e.x,this.py+4.6,e.z)}}}happyTarget(){let t=0,e=0,n=0;for(const r of this.owned){const a=Qe(r).kind;switch(a){case"ride":t+=1;break;case"food":e+=1;break;case"income":case"park":n+=1;break;default:{const o=a;throw new Error(`Unhandled unlock kind ${o}`)}}}let s=3+this.owned.size;return t>0&&(s+=t),e>0&&(s+=e),t>=2&&e>=1&&n>=2&&(s+=6),t>=6&&e>=3&&n>=6&&(s+=4),Math.min(54,s)}happyCount(){return this.guests.length}peacefulPark(){return this.stars>=ia}nextStarTier(){return Rr.find(t=>t.star===this.stars+1)??null}starHintText(){if(this.stars>=ia)return null;const t=this.nextStarTier();return t?`Next ${t.star}★: ${t.builds} builds + ${t.happy} happy · Reach 10★ for Peaceful Park`:"Reach 10★ for Peaceful Park"}fillHappyGuests(){const t=this.happyTarget();for(;this.guests.length<t;)this.spawnGuest(!0)}updateGuests(t){const e=this.happyTarget();this.guestClock-=t,this.guests.length<e&&this.guestClock<=0&&(this.spawnGuest(),this.guestClock=this.guests.length<36?.7:1.05),this.refreshStars(!0);for(const n of this.guests){const s=n.tx-n.x,r=n.tz-n.z,a=Math.hypot(s,r);if(a<.5){const o=n.path.shift();o?(n.tx=o.x,n.tz=o.z):(n.wait-=t,n.wait<=0&&this.retargetGuest(n))}else n.x+=s/a*5.1*t,n.z+=r/a*5.1*t,n.step+=t*9,n.avatar.root.rotation.y=Math.atan2(s,r);n.cheer=Math.max(0,n.cheer-t),n.hop=Math.max(0,n.hop-t*2.4),n.wait>0&&n.cheer<=0&&Math.random()<t*.35&&(n.cheer=.7,n.hop=1),n.avatar.root.position.set(n.x,n.hop*.55,n.z),Za(n.avatar,n.step,a>=.4,n.hop>.15,0),n.cheer>0&&(n.avatar.leftArm.rotation.x=-2.2,n.avatar.rightArm.rotation.x=-2.2)}}spawnGuest(t=!1){const e=pc(Math.floor(Math.random()*24)),n=ci(e),s={avatar:n,x:t?(Math.random()-.5)*36:(Math.random()-.5)*6,z:t?4+Math.random()*40:eM-2,tx:0,tz:60,step:0,wait:0,shirt:e.shirt,path:[],cheer:0,hop:0};this.retargetGuest(s),this.scene.add(n.root),this.guests.push(s),t||(this.bank+=1,this.spawnFloater("+$1 ticket",s.x,3.4,s.z,"#b9f6ca"))}retargetGuest(t){const e=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-18,z:8},{x:18,z:8}];this.owned.has("burger")&&e.push({x:18,z:16}),this.owned.has("icecream")&&e.push({x:32,z:16}),this.owned.has("carousel")&&e.push({x:20,z:2}),this.owned.has("bumpers")&&e.push({x:-22,z:32}),this.owned.has("ferris")&&e.push({x:46,z:-24}),this.owned.has("pirate")&&e.push({x:48,z:16}),this.owned.has("coaster")&&e.push({x:-28,z:-28}),this.owned.has("droptower")&&e.push({x:8,z:-40}),this.owned.has("teacups")&&e.push({x:-28,z:-4}),this.owned.has("flume")&&e.push({x:-54,z:2}),this.owned.has("swinger")&&e.push({x:32,z:-50}),this.owned.has("obby")&&e.push({x:108,z:28}),this.owned.has("cotton")&&e.push({x:72,z:52}),this.owned.has("arcade")&&e.push({x:90,z:18}),this.owned.has("haunted")&&e.push({x:78,z:-58}),this.owned.has("rocket")&&e.push({x:58,z:-88});const n=e[Math.floor(Math.random()*e.length)],s={x:n.x+(Math.random()-.5)*2.4,z:n.z+(Math.random()-.5)*2.4},r=Math.abs(n.x)>16||n.z<0,a=this.owned.has("burger")&&n.x===18&&n.z===16||this.owned.has("icecream")&&n.x===32&&n.z===16||this.owned.has("cotton")&&n.x===72&&n.z===52||this.owned.has("arcade")&&n.x===90&&n.z===18;if((r||a)&&Math.random()<.4){const c=a?2:1;this.bank+=c,this.spawnFloater(a?`+$${c} snack`:`+$${c} ride`,s.x,3.6,s.z,"#b9f6ca")}t.path=[{x:0,z:t.z>20?36:8},{x:s.x>8?12:s.x<-8?-12:0,z:s.z>20?20:s.z<-8?-8:8},s];const o=t.path.shift();t.tx=(o==null?void 0:o.x)??s.x,t.tz=(o==null?void 0:o.z)??s.z,t.wait=.8+Math.random()*1.6}updateEnemies(t){if(this.targetClock-=t,this.peacefulPark()){this.peaceAnnounced||(this.peaceAnnounced=!0,this.hud.toast("10★ Peaceful Park! Angry customers stopped coming!"),this.checkGoals(!0));for(const r of this.enemies)r.leaving||(r.leaving=!0,r.aggro=!1,r.phase="leave",this.clearEnemyAttack(r),this.spawnFloater("OK FINE",r.x,6.4,r.z,"#ffe082"))}else{this.peaceAnnounced=!1;const r=this.owned.has("gate")?5:3,a=this.enemies.some(o=>o.kind==="boss");if(this.enemies.length<r&&this.targetClock<=0){const o=Math.random(),c=!a&&this.owned.size>=3&&o>.86?"boss":o>.62?"heavy":"scout";this.spawnEnemy(c),this.targetClock=3.2+Math.random()*2.4}}const n=performance.now()/1e3,s=this.playerSafe();for(const r of this.enemies){const a=vc(r.kind);r.attackCool=Math.max(0,r.attackCool-t),r.complain=Math.max(0,r.complain-t);const o=this.px-r.x,c=this.pz-r.z,l=Math.hypot(o,c),h=r.kind==="boss"?22:r.kind==="heavy"?16:18;!r.leaving&&!s&&this.koTimer<=0&&(r.aggro||l<h)&&this.pz<56&&(r.aggro=!0),!r.leaving&&(s||this.pz>=56||l>h+10)&&(r.aggro=!1,(r.phase==="chase"||r.phase==="windup")&&this.clearEnemyAttack(r),r.phase!=="recover"&&(r.phase="wander"));let u=!1;if(r.leaving){r.phase="leave";const d=0-r.x,f=74-r.z,p=Math.hypot(d,f);p>.8&&(r.x+=d/p*a.speed*t,r.z+=f/p*a.speed*t,r.step+=t*9,r.root.rotation.y=Math.atan2(d,f),u=!0)}else if(r.phase==="windup"||r.phase==="strike"||r.phase==="recover"){if(r.phaseTime-=t,r.root.rotation.y=Math.atan2(o,c),r.ring){r.ring.position.set(r.x,.08,r.z);const d=.55+Math.sin(performance.now()/90)*.25,f=r.ring.material;f instanceof Ce&&(f.opacity=d)}if(r.phase==="windup"&&r.phaseTime<=0)this.beginEnemyStrike(r);else if(r.phase==="strike"){if(r.attackKind==="swipe"){const d=Math.min(1,t*14);r.x+=o*d,r.z+=c*d,u=!0}r.phaseTime<=0&&(this.resolveEnemyStrike(r),r.phase="recover",r.phaseTime=r.kind==="boss"?1.05:r.kind==="heavy"?.85:.42,this.clearEnemyRing(r))}else r.phase==="recover"&&r.phaseTime<=0&&(r.phase=r.aggro?"chase":"wander",r.attackCool=r.kind==="scout"?.7:r.kind==="heavy"?1.15:1.35)}else if(r.aggro){r.phase="chase",r.root.rotation.y=Math.atan2(o,c);const d=this.attackReach(r);if(l>d*.72){const f=a.speed*(r.kind==="scout"?1.28:1.12);r.x+=o/Math.max(l,.001)*f*t,r.z+=c/Math.max(l,.001)*f*t,r.step+=t*10,u=!0}l<=d&&r.attackCool<=0&&this.beginEnemyWindup(r)}else{r.phase="wander";const d=r.tx-r.x,f=r.tz-r.z,p=Math.hypot(d,f);p<.6?this.retargetEnemy(r):(r.x+=d/p*a.speed*t,r.z+=f/p*a.speed*t,r.step+=t*9,r.root.rotation.y=Math.atan2(d,f),u=!0)}if(this.clampCustomer(r),r.hopVy-=38*t,r.hop+=r.hopVy*t,r.hop<=0&&(r.hop=0,r.hopVy=0),r.flash=Math.max(0,r.flash-t*3.2),ES(r.customer,r.flash),r.flash<=.05&&this.boostCustomerNight(r.customer),r.root.position.set(r.x,0,r.z),MS(r.customer,r.step,u,r.hop,n),r.phase==="windup"||r.phase==="strike"){const d=r.phase==="strike"?1:1-Math.max(0,r.phaseTime)/this.windupTime(r);bS(r.customer,d),wS(r.customer,.45+d*.8)}if(!r.leaving&&r.complain<=0&&(r.aggro||Math.random()<t*.18)){const d=za[Math.floor(Math.random()*za.length)];this.spawnFloater(d,r.x,a.plateY-.4,r.z,"#ff8a80"),r.aggro&&jt.grumble(),r.complain=2.4+Math.random()*1.8}r.plate.position.set(r.x,a.plateY+r.hop,r.z)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(r=>!r.leaving||r.z<70?!0:(this.clearEnemyAttack(r),this.scene.remove(r.root,r.plate),!1)))}spawnEnemy(t){const e=vc(t),n=SS(t),s=fy(e.name,e.hp,e.hp,t==="boss"),r={kind:t,customer:n,root:n.root,plate:s,x:(Math.random()-.5)*8,y:0,z:18+Math.random()*20,tx:0,tz:8,hp:e.hp,maxHp:e.hp,step:0,hop:0,hopVy:0,flash:0,name:e.name,aggro:!1,phase:"wander",phaseTime:0,attackCool:.8+Math.random()*.6,attackKind:t==="boss"?"slam":t==="heavy"?"smash":"swipe",ring:null,complain:.6+Math.random(),leaving:!1};this.retargetEnemy(r),this.scene.add(n.root,s),this.enemies.push(r),this.spawnFloater(za[Math.floor(Math.random()*za.length)],r.x,e.plateY-.2,r.z,"#ff8a80")}retargetEnemy(t){const e=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-16,z:8},{x:16,z:8},{x:0,z:-8},{x:18,z:28},{x:-18,z:28}],n=e[Math.floor(Math.random()*e.length)];t.tx=n.x+(Math.random()-.5)*3,t.tz=n.z+(Math.random()-.5)*3}resolveSlash(){const t=this.equipped?Dn(this.equipped):null;if(!t)return;const e=t.reach+(this.grounded?0:1.2),n=Math.sin(this.facing),s=Math.cos(this.facing);let r=!1;for(const a of this.enemies){const o=a.x-this.px,c=a.z-this.pz,l=Math.hypot(o,c);if(l>e||(l<.001?1:(o*n+c*s)/l)<.15)continue;a.hp-=t.damage,a.flash=1,a.aggro=!0,a.hopVy=9.5,this.outOfCombat=0;const u=(l<.001,1);a.x+=o/Math.max(l,.001)*1.6*u,a.z+=c/Math.max(l,.001)*1.6*u,this.spawnFloater(`-${t.damage}`,a.x,6.2,a.z,"#ff8a80"),Gf(a.plate,a.name,a.hp,a.maxHp,a.kind==="boss"),r=!0,a.hp<=0&&this.defeatEnemy(a,t.damage)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(a=>a.hp>0)),r&&(jt.bonk(),jt.grumble())}defeatEnemy(t,e){const n=vc(t.kind),s=n.bounty+e*3;this.cash+=s,this.spawnFloater(`+$${s}`,t.x,6.6,t.z,"#ffe066"),this.burstSparks(t.x,2.4,t.z,t.kind==="boss"?18:10),this.burstCelebrate(t.x,2.6,t.z,!1);for(let r=0;r<n.coins;r++)this.spawnLootCoin(t.x+(Math.random()-.5)*3.2,t.z+(Math.random()-.5)*3.2,4+e);this.clearEnemyAttack(t),this.scene.remove(t.root,t.plate),t.hp=0,this.robotsDefeated+=1,t.kind==="boss"&&(this.bossDefeated=!0),jt.burst(),this.checkGoals(!0),this.save()}spawnLootCoin(t,e,n){const s=new Z(new wt(.45,.45,.12,16),this.glow(16769126,.7));s.rotation.x=Math.PI/2,s.position.set(t,1.1,e),s.castShadow=!0,this.scene.add(s),this.coins.push({mesh:s,x:t,y:1.1,z:e,taken:!1,value:n})}burstCelebrate(t,e,n,s=!0){const r=[16773494,16747136,8444159,6942894,16766282,15368444],a=s?22:8;for(let o=0;o<a;o++){const c=new Z(s?new $(.16,.06,.22):new zt(.1,6,5),new Ce({color:r[o%r.length]}));c.position.set(t,e,n),this.scene.add(c),this.sparks.push({mesh:c,vx:(Math.random()-.5)*9,vy:5+Math.random()*6,vz:(Math.random()-.5)*9,life:.7+Math.random()*.35,spin:(Math.random()-.5)*10})}}burstSparks(t,e,n,s){for(let r=0;r<s;r++){const a=new Z(new zt(.12,6,5),new Ce({color:r%3===0?16773494:r%3===1?8444159:16769154}));a.position.set(t,e,n),this.scene.add(a),this.sparks.push({mesh:a,vx:(Math.random()-.5)*10,vy:4+Math.random()*6,vz:(Math.random()-.5)*10,life:.55+Math.random()*.25,spin:(Math.random()-.5)*8})}}updateSparks(t){for(const e of this.sparks)e.life-=t,e.vy-=18*t,e.mesh.position.x+=e.vx*t,e.mesh.position.y+=e.vy*t,e.mesh.position.z+=e.vz*t,e.mesh.rotation.z+=e.spin*t;for(let e=this.sparks.length-1;e>=0;e--)this.sparks[e].life>0||(this.scene.remove(this.sparks[e].mesh),this.sparks.splice(e,1))}updateCoins(t){for(const e of this.coins){if(e.taken||!e.mesh.visible)continue;e.mesh.rotation.z+=t*3,e.mesh.position.y=e.y+Math.sin(performance.now()/240+e.x)*.15;const n=this.px-e.x,s=this.py+2.4-e.mesh.position.y,r=this.pz-e.z;if(n*n+s*s+r*r<2.2*2.2){e.taken=!0,e.mesh.visible=!1;const a=e.value+(this.equipped?Dn(this.equipped).damage*4:0);this.cash+=a,this.spawnFloater(`+$${a}`,e.x,e.y+1,e.z,"#ffe066"),jt.coin()}}}spawnFloater(t,e,n,s,r){const a=dy(t,r);a.position.set(e,n,s),a.scale.set(2.4,.75,1),this.scene.add(a),this.floaters.push({sprite:a,life:1.05,maxLife:1.05,vy:2.1})}updateFloaters(t){for(const e of this.floaters){e.life-=t,e.sprite.position.y+=e.vy*t;const n=1-Math.max(0,e.life)/e.maxLife,s=n<.18?.7+n*2.4:1.12-(n-.18)*.12;e.sprite.scale.set(4.2*s,1.3*s,1);const r=e.sprite.material;r instanceof Jr&&(r.opacity=Math.max(0,e.life/e.maxLife))}for(let e=this.floaters.length-1;e>=0;e--)this.floaters[e].life>0||(this.scene.remove(this.floaters[e].sprite),this.floaters.splice(e,1))}updatePopIns(t){for(const e of this.popIns){e.t=Math.min(1,e.t+t*2.4);const n=e.t,s=1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2);e.object.scale.setScalar(Math.max(.05,s))}this.popIns.splice(0,this.popIns.length,...this.popIns.filter(e=>e.t<1))}refreshHud(){var r;this.hud.setCash(this.cash),this.hud.setBank(this.bank),this.hud.setProgress(this.owned.size,Mi.length),this.hud.setSword(this.equipped?Dn(this.equipped).name:"No sword"),this.hud.renderShop([...this.swords],this.equipped,this.cash);const t=this.buildItems(),e=t.map(a=>`${a.id}:${a.status}:${a.price}`).join("|");e!==this.buildSignature&&(this.buildSignature=e,this.hud.renderBuildMenu(t)),this.hud.setBuildBadge(t.filter(a=>a.status==="buy").length),this.hud.setStars(this.stars);const n=((r=this.nextStarTier())==null?void 0:r.happy)??rm(ia).happy;this.hud.setHappy(this.happyCount(),n,this.visitorRate()),this.hud.setStarHint(this.starHintText()),this.hud.setPeaceful(this.peacefulPark()),this.hud.setDayNight(this.nightAmount()>.45),this.hud.setHp(this.hp,this.maxHp),this.hud.setHitFlash(this.hitFlash),this.hud.setKo(this.koTimer>0);const s=this.currentGoal();s?this.hud.setNextGoal(`Goal: ${s.label}`,!1,!this.riding):this.hud.setNextGoal("Park goals complete!",!0,!this.riding),this.riding?this.hud.setRidePrompt("Exit Ride"):this.nearbyRide?this.hud.setRidePrompt(`Ride ${Io[this.nearbyRide]}`):this.hud.setRidePrompt(null),this.hud.setObbyHud(this.onObby,this.obbyCheckpoint)}playerSafe(){return!!this.riding||this.menusOpen||this.koTimer>0||this.pz>=56||this.onObby}windupTime(t){return t.kind==="boss"?1.2:t.kind==="heavy"?.88:t.attackKind==="zap"?.34:.26}attackReach(t){return t.kind==="boss"?8.6:t.kind==="heavy"?5.4:3.8}beginEnemyWindup(t){if(t.kind==="scout"?t.attackKind="swipe":t.kind==="heavy"?t.attackKind="smash":t.attackKind="slam",t.phase="windup",t.phaseTime=this.windupTime(t),t.attackKind==="smash"||t.attackKind==="slam"){this.clearEnemyRing(t);const e=t.attackKind==="slam"?7.2:4.6,n=new Z(new Xs(e*.72,e,28),new Ce({color:16717636,transparent:!0,opacity:.72,side:en,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(t.x,.08,t.z),this.scene.add(n),t.ring=n}}beginEnemyStrike(t){t.phase="strike",t.phaseTime=t.attackKind==="swipe"?.16:t.attackKind==="zap"?.12:.18,t.attackKind==="slam"&&this.spawnAttackBeam(t),t.attackKind==="swipe"&&jt.shove(),t.attackKind==="smash"&&jt.stomp(),t.attackKind==="slam"&&jt.tantrum()}resolveEnemyStrike(t){if(this.playerSafe()||this.iFrames>0)return;const e=Math.hypot(this.px-t.x,this.pz-t.z);if(t.attackKind==="swipe"){e<=3.6&&this.py<1.7&&this.hurtPlayer(12,t,11,7.2);return}if(t.attackKind==="zap"){e<=10.5&&this.py<2.1&&this.hurtPlayer(9,t,8,5.4);return}if(t.attackKind==="smash"){e<=4.6&&this.py<1.55&&this.hurtPlayer(22,t,18,10.5);return}e<=7.2&&this.py<2.45&&this.hurtPlayer(30,t,16,11.5)}hurtPlayer(t,e,n,s){if(this.playerSafe()||this.iFrames>0||this.koTimer>0)return;this.hp=Math.max(0,this.hp-t),this.iFrames=.95,this.hitFlash=.38,this.outOfCombat=0;const r=this.px-e.x,a=this.pz-e.z,o=Math.max(.001,Math.hypot(r,a));this.kx=r/o*n,this.kz=a/o*n,this.vy=Math.max(this.vy,s),this.grounded=!1,this.spawnFloater(`-${t}`,this.px,this.py+5.2,this.pz,"#ff8a80"),jt.hurt(),this.hp<=0&&this.beginKo()}beginKo(){this.koTimer=1.5,this.hp=0,this.kx=0,this.kz=0,this.hud.toast("KO! Respawning..."),jt.ko();for(const t of this.enemies)t.aggro=!1,this.clearEnemyAttack(t),t.phase="wander"}updateCombat(t){if(this.iFrames=Math.max(0,this.iFrames-t),this.hitFlash=Math.max(0,this.hitFlash-t),this.outOfCombat+=t,this.koTimer>0){this.koTimer-=t,this.koTimer<=0&&(this.koTimer=0,this.hp=this.maxHp,this.px=yc.x,this.pz=yc.z,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.iFrames=1.4,this.hud.toast("Back at the park entrance!"));return}this.outOfCombat>4&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+9*t))}spawnAttackBeam(t){const e=t.kind==="boss"?16717636:4244735,n=new Z(new wt(t.kind==="boss"?.16:.08,t.kind==="boss"?.22:.1,1,8),new Ce({color:e,transparent:!0,opacity:.9})),s=this.px-t.x,r=this.pz-t.z,a=Math.max(.4,Math.hypot(s,r));if(n.scale.y=a,n.position.set(t.x+s*.5,t.kind==="boss"?3.4:3.1,t.z+r*.5),n.quaternion.setFromUnitVectors(new R(0,1,0),new R(s/a,0,r/a)),this.scene.add(n),this.attackFx.push({mesh:n,life:.16}),t.kind==="boss"){const o=new Z(new Xs(1.2,2.1,28),new Ce({color:16747136,transparent:!0,opacity:.8,side:en,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(t.x,.1,t.z),this.scene.add(o),this.attackFx.push({mesh:o,life:.34})}}updateAttackFx(t){for(const e of this.attackFx){e.life-=t,e.mesh instanceof Z&&e.mesh.geometry instanceof Xs&&e.mesh.scale.addScalar(t*10);const n=e.mesh instanceof Z?e.mesh.material:null;n instanceof Ce&&(n.opacity=Math.max(0,e.life*4))}for(let e=this.attackFx.length-1;e>=0;e--){if(this.attackFx[e].life>0)continue;const n=this.attackFx[e];if(this.scene.remove(n.mesh),n.mesh instanceof Z){n.mesh.geometry.dispose();const s=n.mesh.material;s instanceof ei&&s.dispose()}this.attackFx.splice(e,1)}}clampCustomer(t){if(t.leaving){t.z=Math.min(t.z,78);return}t.z=Math.min(t.z,me-16),t.x=Math.min(t.x,me-8),Cd(t.x,t.z)&&(t.x=me-10);const e=[{x:20,z:4,r:10.5},{x:46,z:-24,r:16},{x:52,z:16,r:12},{x:-28,z:-36,r:15},{x:8,z:-40,r:10},{x:-22,z:32,r:12},{x:-28,z:-16,r:10},{x:-70,z:-8,r:14},{x:32,z:-62,r:11}];(this.owned.has("hqarch")||this.owned.has("hqwalls"))&&t.x>ht.minX&&t.x<ht.maxX&&t.z>ht.minZ&&t.z<ht.maxZ&&(t.x=ht.maxX+2.2,t.z=ht.doorZ);for(const n of e){const s=t.x-n.x,r=t.z-n.z,a=Math.hypot(s,r);a>=n.r||a<.001||(t.x=n.x+s/a*n.r,t.z=n.z+r/a*n.r)}t.z=Math.min(t.z,52)}clearEnemyRing(t){if(!t.ring)return;this.scene.remove(t.ring),t.ring.geometry.dispose();const e=t.ring.material;e instanceof ei&&e.dispose(),t.ring=null}clearEnemyAttack(t){this.clearEnemyRing(t),t.phaseTime=0}currentGoal(){return wc.find(t=>!this.completedGoals.has(t.id))??null}goalDone(t){switch(t){case"collect":return this.collectedCash;case"firstRide":return[...this.owned].some(e=>Qe(e).kind==="ride");case"robots":return this.robotsDefeated>=3||this.peacefulPark();case"ride":return this.rodeAttraction;case"sword":return this.swords.size>=1;case"attractions":return[...this.owned].filter(e=>Qe(e).kind==="ride").length>=4;case"boss":return this.bossDefeated||this.peacefulPark();case"stars":return this.stars>=ia;default:{const e=t;throw new Error(`Unhandled goal ${e}`)}}}checkGoals(t){if(!this.visiting){for(const e of wc)if(!this.completedGoals.has(e.id)){if(!this.goalDone(e.id))break;this.completedGoals.add(e.id),t&&this.goalsReady&&(this.cash+=e.reward,this.burstCelebrate(this.px,this.py+2.4,this.pz),this.spawnFloater(`+$${e.reward}`,this.px,this.py+5.2,this.pz,"#fff59d"),this.hud.toast(`Goal complete: ${e.label}  +$${e.reward}`),jt.goal(),this.save())}}}parkStars(){const t=this.owned.size,e=this.happyCount();let n=1;for(const s of Rr)t>=s.builds&&e>=s.happy&&(n=s.star);return n}refreshStars(t){if(this.visiting)return;const e=this.parkStars();if(e!==this.stars){if(e<this.stars){this.stars=e;return}if(this.stars=e,t){const n=18*this.stars;this.cash+=n,this.launchFireworks(4+this.stars),this.hud.toast(`${this.stars}/10 Star Park! +$${n}`),this.spawnFloater(`+$${n}`,this.px,this.py+5.2,this.pz,"#fff59d"),jt.goal(),this.save()}}}nightAmount(){return this.cycleMood().night}cycleMood(){const t=this.timeOfDay;if(t<.42)return{night:0,golden:0};if(t<.58){const n=(t-.42)/.16;return{night:n*.28,golden:n}}if(t<.86){const n=(t-.58)/.28;return{night:.28+n*.72,golden:Math.max(0,1-n*1.35)}}const e=(t-.86)/.14;return{night:1-e,golden:Math.sin(e*Math.PI)*.55}}applyDayNight(){const{night:t,golden:e}=this.cycleMood();lS(this.skyRig,this.starsField,t,e),this.hemi&&(this.hemi.intensity=.82*(1-t*.42),this.hemi.color.setHex(t>.45?10204927:e>.35?16769200:15202047),this.hemi.groundColor.setHex(t>.45?1779768:6989903)),this.sun&&(this.sun.intensity=1.55*(1-t*.72)+e*.12,this.sun.color.setHex(t>.5?12965119:e>.35?16761466:16773583)),this.scene.environmentIntensity=.9*(1-t*.38),this.renderer.toneMappingExposure=1.12-t*.1;const n=this.scene.fog;n instanceof uo&&n.color.setHex(t>.45?1713216:e>.35?16761994:12969718),this.scene.background instanceof Dt&&this.scene.background.setHex(t>.45?1185836:e>.35?16757611:9425151);for(const s of this.nightLights){const r=typeof s.userData.baseGlow=="number"?s.userData.baseGlow:s.emissiveIntensity;s.emissiveIntensity=r*(1+t*1.35+e*.25)}}updateDayNight(t){this.timeOfDay=(this.timeOfDay+t/240)%1,this.applyDayNight(),this.nightAmount()>.55&&(this.nightFireworkClock-=t,this.nightFireworkClock<=0&&(this.launchFireworks(2),this.nightFireworkClock=11+Math.random()*6))}collectNightLights(){var e;this.nightLights.length=0;const t=new Set(((e=this.rig)==null?void 0:e.marquees)??[]);for(const n of this.pads)t.add(n.mesh);for(const n of this.boardPads)t.add(n.mesh);this.scene.traverse(n=>{if(t.has(n)||!(n instanceof Z)&&!(n instanceof Sn))return;const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r instanceof Qn&&(typeof r.userData.baseGlow!="number"&&r.emissiveIntensity<.4||(typeof r.userData.baseGlow!="number"&&(r.userData.baseGlow=r.emissiveIntensity),this.nightLights.includes(r)||this.nightLights.push(r)))})}boostCustomerNight(t){const e=this.nightAmount();if(!(e<.08))for(const n of t.flashMats){const s=typeof n.userData.baseIntensity=="number"?n.userData.baseIntensity:n.emissiveIntensity;s<.45||(n.emissiveIntensity=s*(1+e*.9))}}launchFireworks(t){const e=[16732754,16771899,4244735,6942894,15368444,16748800];for(let n=0;n<t;n++){const r=new Float32Array(108),a=new Float32Array(108),o=new Float32Array(108),c=Ba.x+(Math.random()-.5)*12,l=22+Math.random()*10,h=Ba.z+(Math.random()-.5)*10,u=new Dt(e[n%e.length]);for(let p=0;p<36;p++){r[p*3]=c,r[p*3+1]=l,r[p*3+2]=h;const x=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),g=6+Math.random()*8;o[p*3]=Math.sin(m)*Math.cos(x)*g,o[p*3+1]=Math.cos(m)*g*.85+2,o[p*3+2]=Math.sin(m)*Math.sin(x)*g,a[p*3]=u.r,a[p*3+1]=u.g,a[p*3+2]=u.b}const d=new Pe;d.setAttribute("position",new sn(r,3)),d.setAttribute("color",new sn(a,3));const f=new bo(d,new $i({size:.58,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:zr}));this.scene.add(f),this.fireworks.push({points:f,velocities:o,life:1.35})}jt.firework()}updateFireworks(t){for(const e of this.fireworks){e.life-=t;const n=e.points.geometry.getAttribute("position");if(n instanceof sn){for(let r=0;r<n.count;r++)e.velocities[r*3+1]-=9*t,n.setXYZ(r,n.getX(r)+e.velocities[r*3]*t,n.getY(r)+e.velocities[r*3+1]*t,n.getZ(r)+e.velocities[r*3+2]*t);n.needsUpdate=!0}const s=e.points.material;s instanceof $i&&(s.opacity=Math.max(0,e.life/1.35))}for(let e=this.fireworks.length-1;e>=0;e--){if(this.fireworks[e].life>0)continue;const n=this.fireworks[e];this.scene.remove(n.points),n.points.geometry.dispose();const s=n.points.material;s instanceof $i&&s.dispose(),this.fireworks.splice(e,1)}}save(){const t={cash:this.cash,bank:this.bank,owned:[...this.localOwned??this.owned],swords:[...this.swords],equipped:this.equipped,muted:this.muted,goals:[...this.completedGoals],stars:this.stars,robotsDefeated:this.robotsDefeated,bossDefeated:this.bossDefeated,collectedCash:this.collectedCash,rodeAttraction:this.rodeAttraction,timeOfDay:this.timeOfDay,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest,obbyCleared:this.obbyCleared,obbyRewarded:[...this.obbyRewarded]};localStorage.setItem(na,JSON.stringify(t)),this.lastSaveAt=performance.now()}load(){const t=localStorage.getItem(na);if(t)try{const e=JSON.parse(t);if(typeof e.cash=="number"&&(this.cash=e.cash),typeof e.bank=="number"&&(this.bank=e.bank),Array.isArray(e.owned))for(const n of e.owned)typeof n=="string"&&Fr(n)&&this.owned.add(n);if(Array.isArray(e.swords))for(const n of e.swords)typeof n=="string"&&bc(n)&&this.swords.add(n);if(e.equipped&&bc(e.equipped)&&this.swords.has(e.equipped)&&(this.equipped=e.equipped),this.muted=!!e.muted,Array.isArray(e.goals))for(const n of e.goals)typeof n=="string"&&am(n)&&this.completedGoals.add(n);if(typeof e.stars=="number"&&(this.stars=Math.max(1,Math.min(10,Math.floor(e.stars)))),typeof e.robotsDefeated=="number"&&(this.robotsDefeated=Math.max(0,Math.floor(e.robotsDefeated))),this.bossDefeated=!!e.bossDefeated,this.collectedCash=!!e.collectedCash,this.rodeAttraction=!!e.rodeAttraction,typeof e.timeOfDay=="number"&&(this.timeOfDay=(e.timeOfDay%1+1)%1),typeof e.obbyCheckpoint=="number"&&(this.obbyCheckpoint=Math.max(1,Math.min(An,Math.floor(e.obbyCheckpoint)))),typeof e.obbyBest=="number"&&(this.obbyBest=Math.max(0,Math.min(An,Math.floor(e.obbyBest)))),this.obbyCleared=!!e.obbyCleared,Array.isArray(e.obbyRewarded))for(const n of e.obbyRewarded)typeof n=="number"&&this.obbyRewarded.add(Math.max(1,Math.min(An,Math.floor(n))));(this.obbyCleared||this.obbyRewarded.has(An)&&this.obbyCheckpoint>=An)&&(this.obbyCheckpoint=1,this.obbyCleared=!1)}catch{localStorage.removeItem(na)}}exposeDebug(){const t={snapshot:()=>{var e,n,s;return{cash:this.cash,bank:this.bank,x:this.px,y:this.py,z:this.pz,facing:this.facing,grounded:this.grounded,jumpsLeft:this.jumpsLeft,flipX:this.player.flip.rotation.x,flipZ:this.player.flip.rotation.z,airRings:this.airRings.length,owned:[...this.owned],equipped:this.equipped,drops:this.drops.length,riding:((e=this.riding)==null?void 0:e.ride)??null,nearbyRide:this.nearbyRide,playerParent:((n=this.player.root.parent)==null?void 0:n.type)??null,enemies:this.enemies.map(r=>({x:r.x,z:r.z,hp:r.hp,kind:r.kind,name:r.name})),rideGuests:this.rideGuests.length,stars:this.stars,goal:((s=this.currentGoal())==null?void 0:s.id)??null,night:this.nightAmount(),hp:this.hp,ko:this.koTimer>0,onObby:this.onObby,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest}},teleport:(e,n,s=0)=>{this.riding&&this.exitRide(),this.px=e,this.pz=n,this.py=s,this.vy=0,this.cameraReady=!1},face:e=>{this.facing=e},setCam:e=>{this.camYaw=e},giveCash:e=>{this.cash+=e},giveBank:e=>{this.bank+=e},buy:e=>{Fr(e)&&this.tryBuy(e)},unlockAll:()=>{this.cash+=2e4;for(const e of Mi)this.owned.has(e.id)||(this.owned.add(e.id),this.ensureStructure(e.id,!1));this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1)},board:e=>{Eh(e)&&this.boardRide(e)},exitRide:()=>{this.exitRide()},spawnEnemy:e=>{(e==="scout"||e==="heavy"||e==="boss")&&this.spawnEnemy(e)},giveSword:()=>{this.swords.add("wood"),this.equipped="wood",cs(this.player,Dn("wood"))},hitNearest:()=>{const e=this.enemies[0];e&&(this.px=e.x,this.pz=e.z+2.4,this.py=0,this.facing=Math.PI,this.slashCool=0,this.slash())},startObby:()=>this.startObby(),leaveObby:()=>this.leaveObby()};window.__parkTycoon=t}}function lM(i,t){return new cM(i,t)}function Ut(i){const t=document.querySelector(i);if(!t)throw new Error(`Missing ${i}`);return t}const hM=Ut("#park"),uM=Ut("#cash-label"),dM=Ut("#bank-label"),fM=Ut("#progress-label"),pM=Ut("#sword-label"),mM=Ut("#stars-label"),gM=Ut("#happy-label"),_M=Ut("#peace-chip"),Ld=Ut("#star-hint"),xM=Ut("#hp-fill"),vM=Ut("#hp-label"),Id=Ut("#hit-flash"),yM=Ut("#ko-pop"),yl=Ut("#mute-btn"),Sl=Ut("#day-btn"),Ml=Ut("#reset-btn"),kp=Ut("#reset-confirm"),SM=Ut("#reset-yes"),MM=Ut("#reset-no"),bM=Ut("#shop-btn"),Wi=Ut("#shop"),wM=Ut("#shop-close"),Dd=Ut("#shop-cards"),EM=Ut("#build-btn"),Nd=Ut("#build-badge"),Ei=Ut("#build-menu"),TM=Ut("#build-close"),Ud=Ut("#build-cards"),no=Ut("#next-goal"),bl=Ut("#ride-btn"),AM=Ut("#toasts"),Od=Ut("#hint"),tr=Ut("#stick"),CM=Ut("#stick-knob"),RM=Ut("#jump-btn"),PM=Ut("#slash-btn"),LM=Ut("#obby-btn"),IM=Ut("#obby-pill"),DM=Ut("#obby-level"),NM=Ut("#obby-leave"),UM=Ut("#obby-restart"),OM=Ut("#avatar-btn"),Xi=Ut("#customize"),kM=Ut("#customize-close"),kd=Ut("#customize-sections"),Fp=Ut("#friends-btn"),ui=Ut("#friends"),FM=Ut("#friends-close"),Zs=Ut("#friends-name"),zp=Ut("#friends-host"),Bp=Ut("#friends-leave"),zM=Ut("#friends-status"),BM=Ut("#friends-room"),GM=Ut("#friends-code"),HM=Ut("#friends-copy"),Ws=Ut("#friends-link"),Gp=Ut("#friends-code-input"),VM=Ut("#friends-join"),Hp=Ut("#friends-emotes");let WM=0,Fd="",zd="";const Kr={setCash(i){uM.textContent=`$${Math.floor(i)}`},setBank(i){dM.textContent=`$${Math.floor(i)}`},setProgress(i,t){fM.textContent=`${i}/${t}`},setSword(i){pM.textContent=i},setMuted(i){yl.textContent=i?"🔇":"♪",yl.setAttribute("aria-label",i?"Sound off":"Sound on")},setStars(i){const t=Math.max(1,Math.min(10,Math.floor(i)));mM.textContent=`${t}/10 ★`},setHappy(i,t,e){gM.textContent=`😊 ${i}/${t}  +$${e.toFixed(1)}/s`},setStarHint(i){Ld.hidden=!i,i&&(Ld.textContent=i)},setPeaceful(i){_M.hidden=!i},setDayNight(i){Sl.textContent=i?"☾":"☀",Sl.setAttribute("aria-label",i?"Switch to day":"Switch to night")},setHp(i,t){const e=Math.max(0,Math.min(1,i/Math.max(1,t)));xM.style.width=`${Math.round(e*100)}%`,vM.textContent=String(Math.ceil(i))},setHitFlash(i){Id.hidden=i<=.02,Id.style.opacity=String(Math.max(0,Math.min(1,i*2.2)))},setKo(i){yM.hidden=!i},toast(i){const t=document.createElement("div");t.className="toast",t.textContent=i;const e=++WM;t.dataset.id=String(e),AM.append(t),window.setTimeout(()=>t.remove(),1800)},renderShop(i,t,e){const n=`${i.join(",")}|${t}|${Math.floor(e)}`;if(n!==Fd){Fd=n,Dd.replaceChildren();for(const s of Cl){const r=document.createElement("div");r.className="shop-card";const a=document.createElement("strong");a.textContent=s.name;const o=document.createElement("span");o.textContent=s.blurb;const c=document.createElement("button");c.type="button";const l=i.includes(s.id);c.textContent=l?t===s.id?"Equipped":"Equip":`Buy $${s.price}`,c.disabled=l&&t===s.id,c.addEventListener("click",()=>{ve(),l?ye.equipSword(s.id):ye.buySword(s.id)}),r.append(a,o,c),Dd.append(r)}}},setBuildBadge(i){Nd.hidden=i<=0,Nd.textContent=String(i)},setNextGoal(i,t,e){no.hidden=!e,no.textContent=i,no.classList.toggle("ready",t)},setRidePrompt(i){bl.hidden=!i,i&&(bl.textContent=i)},setObbyHud(i,t){IM.hidden=!i,DM.textContent=`Obby: Level ${t} / 10`},renderBuildMenu(i){const t=i.map(e=>`${e.id}:${e.status}`).join("|");if(t!==zd){zd=t,Ud.replaceChildren();for(const e of i){const n=document.createElement("div");n.className=`shop-card ${e.status}`;const s=document.createElement("strong");s.textContent=e.name;const r=document.createElement("span");r.textContent=e.status==="built"?"Built":e.status==="locked"?"Locked":e.status==="buy"?`Buy $${e.price}`:`Need $${e.price}`;const a=document.createElement("div");a.className="build-card-actions";const o=document.createElement("button");o.type="button",o.textContent=e.status==="built"?"Built":e.status==="locked"?"Locked":e.status==="buy"?`Buy $${e.price}`:`Need $${e.price}`,o.disabled=e.status!=="buy",o.addEventListener("click",()=>{ve(),Fr(e.id)&&ye.buyUnlock(e.id)});const c=document.createElement("button");c.type="button",c.className="show-me",c.textContent="Show Me",c.disabled=e.status==="built",c.addEventListener("click",()=>{ve(),Fr(e.id)&&(ye.guideTo(e.id),Ei.hidden=!0,mi())}),a.append(o,c),n.append(s,r,a),Ud.append(n)}}}},ye=lM(hM,Kr);let Bn=nS();Zs.value=Bn;function Vp(i,t,e,n){zM.textContent=t;const s=i==="hosting"||i==="connecting"||i==="connected";Bp.hidden=!s&&i!=="missing",zp.hidden=s,BM.hidden=!(i==="hosting"&&n),n&&(GM.textContent=n,Ws.value=Up(n));const r=i==="hosting"||i==="connecting"||i==="connected";Fp.textContent=r?`Friends (${Math.max(e,1)})`:"Friends",Hp.hidden=!(i==="hosting"||i==="connected")}const Qi=new aS({getPose:()=>ye.getFriendPose(),getName:()=>Bn,getPark:()=>ye.getOwnedIds(),onPlayers:i=>ye.syncFriends(i),onPark:i=>ye.applyVisitedPark(i),onVisitEnd:()=>ye.leaveVisitedPark(),onEmote:(i,t,e)=>{ye.showFriendEmote(i,e),Kr.toast(`${t}: ${e}`)},onStatus:(i,t,e,n)=>Vp(i,t,e,n)});ye.setFriendsBridge(Qi);ye.setParkListener(()=>Qi.broadcastPark());Vp("idle","Solo park",0,null);Zs.addEventListener("change",()=>{Bn=Zs.value.trim()||Bn,Zs.value=Bn,Ro(Bn)});zp.addEventListener("click",()=>{ve(),Bn=Zs.value.trim()||Bn,Ro(Bn),Qi.host()});VM.addEventListener("click",()=>{ve(),Bn=Zs.value.trim()||Bn,Ro(Bn),Qi.join(Gp.value.trim())});Bp.addEventListener("click",()=>{ve(),Qi.leave()});HM.addEventListener("click",async()=>{const i=Qi.getCode();if(!i)return;const t=Up(i);Ws.value=t;try{await navigator.clipboard.writeText(t),Ws.hidden=!0,Kr.toast("Join link copied")}catch{Ws.hidden=!1,Ws.focus(),Ws.select(),Kr.toast("Copy the join link below")}});Hp.addEventListener("click",i=>{const t=i.target instanceof HTMLElement?i.target.closest("button"):null,e=t==null?void 0:t.dataset.emote;!e||!Np.some(n=>n===e)||(ve(),Qi.sendEmote(e),Kr.toast(e))});const Mc=iS(window.location.search);Mc&&(ui.hidden=!1,Gp.value=Mc,jr(ui),mi(),Qi.join(Mc));yl.addEventListener("click",()=>{ve(),ye.toggleMute()});Sl.addEventListener("click",()=>{ve(),ye.toggleDayNight()});Ml.addEventListener("click",()=>{ve(),kp.hidden=!1,Ml.hidden=!0});SM.addEventListener("click",()=>{ye.resetPark()});MM.addEventListener("click",()=>{kp.hidden=!0,Ml.hidden=!1});function mi(){ye.setMenusOpen(!Ei.hidden||!Wi.hidden||!Xi.hidden||!ui.hidden)}function jr(i){i!==Wi&&(Wi.hidden=!0),i!==Ei&&(Ei.hidden=!0),i!==Xi&&(Xi.hidden=!0),i!==ui&&(ui.hidden=!0)}const XM=[{part:"shirt",title:"Shirts",options:Ql},{part:"pants",title:"Pants",options:jl},{part:"shoes",title:"Shoes",options:th},{part:"skin",title:"Skin Tone",options:eh},{part:"hair",title:"Hair / Hat",options:nh},{part:"face",title:"Face",options:ih}];function Wp(){const i=ye.getAvatarOutfit();kd.replaceChildren();for(const t of XM){const e=document.createElement("section");e.className="customize-section";const n=document.createElement("h3");n.textContent=t.title;const s=document.createElement("div");s.className="customize-options";for(const r of t.options){const a=document.createElement("button");if(a.type="button",a.className=i[t.part]===r.id?"active":"",r.swatch){const o=document.createElement("i");o.className="customize-swatch",o.style.background=r.swatch,a.append(o)}a.append(r.name),a.addEventListener("click",()=>{ve(),ye.setAvatarPart(t.part,r.id),Wp()}),s.append(a)}e.append(n,s),kd.append(e)}}bM.addEventListener("click",()=>{ve(),Wi.hidden=!Wi.hidden,Wi.hidden||jr(Wi),mi()});EM.addEventListener("click",()=>{ve(),Ei.hidden=!Ei.hidden,Ei.hidden||jr(Ei),mi()});TM.addEventListener("click",()=>{Ei.hidden=!0,mi()});no.addEventListener("click",()=>{ve(),ye.tapGoal()});bl.addEventListener("pointerdown",i=>{i.preventDefault(),ye.rideOrExit()});LM.addEventListener("click",()=>{ve(),ye.startObby()});OM.addEventListener("click",()=>{ve(),Xi.hidden=!Xi.hidden,Xi.hidden||(jr(Xi),Wp()),mi()});kM.addEventListener("click",()=>{Xi.hidden=!0,mi()});Fp.addEventListener("click",()=>{ve(),ui.hidden=!ui.hidden,ui.hidden||jr(ui),mi()});FM.addEventListener("click",()=>{ui.hidden=!0,mi()});NM.addEventListener("click",()=>{ve(),ye.leaveObby()});UM.addEventListener("click",()=>{ve(),ye.restartObby()});wM.addEventListener("click",()=>{Wi.hidden=!0,mi()});RM.addEventListener("pointerdown",i=>{i.preventDefault(),ye.jump()});PM.addEventListener("pointerdown",i=>{i.preventDefault(),ye.slash()});let yo=null;function Xp(i,t){CM.style.transform=`translate(${i}px, ${t}px)`}tr.addEventListener("pointerdown",i=>{yo=i.pointerId;try{tr.setPointerCapture(i.pointerId)}catch{}qp(i)});tr.addEventListener("pointermove",i=>{yo===i.pointerId&&qp(i)});function $p(i){yo===i.pointerId&&(yo=null,ye.setStick(0,0),Xp(0,0))}tr.addEventListener("pointerup",$p);tr.addEventListener("pointercancel",$p);function qp(i){const t=tr.getBoundingClientRect(),e=t.left+t.width/2,n=t.top+t.height/2;let s=i.clientX-e,r=i.clientY-n;const a=36,o=Math.hypot(s,r);o>a&&(s=s/o*a,r=r/o*a),Xp(s,r),ye.setStick(s/a,r/a)}window.setTimeout(()=>{Od.style.opacity="0",Od.style.transition="opacity 0.6s ease"},7e3);window.addEventListener("pointerdown",()=>ve(),{once:!0});
