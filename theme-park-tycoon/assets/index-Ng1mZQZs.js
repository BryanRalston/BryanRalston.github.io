var Dd=Object.defineProperty;var Nd=(i,t,e)=>t in i?Dd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var it=(i,t,e)=>Nd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();let Gs=null,_u=!1;function vu(){if(_u)return null;if(!Gs){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Gs=new i}return Gs.state==="suspended"&&Gs.resume(),Gs}function mc(i){_u=i}function Ie(){vu()}function Pt(i,t,e,n,s=0){const r=vu();if(!r)return;const a=r.createOscillator(),o=r.createGain();a.type=e,a.frequency.setValueAtTime(i,r.currentTime),s&&a.frequency.exponentialRampToValueAtTime(Math.max(40,i+s),r.currentTime+t),o.gain.setValueAtTime(n,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),a.connect(o),o.connect(r.destination),a.start(),a.stop(r.currentTime+t)}const te={click(){Pt(520,.06,"triangle",.04)},jump(){Pt(280,.1,"square",.035,240),Pt(540,.12,"triangle",.025,90)},doubleJump(){Pt(420,.09,"square",.032,280),Pt(760,.14,"triangle",.028,160),Pt(1040,.1,"sine",.02,80)},land(){Pt(150,.08,"triangle",.03,-40)},slash(){Pt(240,.12,"sawtooth",.028,460),Pt(720,.08,"triangle",.02,-220)},hit(){Pt(880,.07,"square",.03),Pt(1320,.1,"triangle",.022,-380)},cash(){Pt(880,.07,"sine",.04),Pt(1174,.1,"triangle",.03),Pt(1568,.14,"sine",.025)},drop(){Pt(640,.05,"square",.018)},build(){Pt(320,.08,"square",.03),Pt(520,.12,"triangle",.03),Pt(760,.16,"sine",.025)},deny(){Pt(180,.14,"sawtooth",.03,-40)},coin(){Pt(980,.08,"sine",.035),Pt(1480,.12,"triangle",.025)},ride(){Pt(360,.1,"triangle",.03,180),Pt(620,.14,"sine",.024,90)},clang(){Pt(180,.08,"square",.03,-40),Pt(920,.1,"triangle",.028,-280),Pt(1480,.07,"sawtooth",.016,-400)},zap(){Pt(740,.08,"sawtooth",.026,420),Pt(1240,.1,"square",.018,-360)},burst(){Pt(220,.12,"square",.03,-80),Pt(540,.16,"triangle",.024,180),Pt(980,.12,"sine",.02,-120)},goal(){Pt(523,.1,"triangle",.035),Pt(659,.12,"sine",.03),Pt(784,.16,"triangle",.028),Pt(1046,.22,"sine",.024)},firework(){Pt(180,.08,"sawtooth",.028,520),Pt(640,.16,"triangle",.022,-280),Pt(1200,.2,"sine",.016,-500)},hurt(){Pt(160,.1,"sawtooth",.034,-50),Pt(90,.16,"square",.022,-20)},smash(){Pt(70,.18,"square",.04,-20),Pt(140,.12,"sawtooth",.026,-40)},laser(){Pt(980,.16,"sawtooth",.028,-420),Pt(420,.2,"triangle",.02,-80)},ko(){Pt(320,.16,"triangle",.03,-80),Pt(180,.28,"sine",.026,-60)},grumble(){Pt(140,.12,"sawtooth",.028,-30),Pt(210,.16,"triangle",.02,-50)},bonk(){Pt(190,.08,"square",.032,-40),Pt(320,.1,"triangle",.022,-80)},shove(){Pt(240,.08,"triangle",.026,80),Pt(160,.1,"square",.02,-40)},stomp(){Pt(80,.16,"square",.038,-18),Pt(150,.12,"triangle",.024,-30)},tantrum(){Pt(90,.2,"sawtooth",.034,-24),Pt(180,.18,"square",.022,40),Pt(260,.14,"triangle",.018,-60)},checkpoint(){Pt(660,.08,"triangle",.03),Pt(880,.12,"sine",.026),Pt(1174,.16,"triangle",.022)},bounce(){Pt(220,.08,"square",.03,180),Pt(520,.12,"triangle",.024,140)}},Tr="roblox-park-tycoon-v1",Ud=22,Ai=[{id:"dropper1",label:"Buy Dropper 1",shortName:"Dropper 1",price:46,requires:[],x:-44,z:22,kind:"income"},{id:"carousel",label:"Buy Carousel",shortName:"Carousel",price:165,requires:[],x:20,z:4,kind:"ride"},{id:"obby",label:"Buy Parkour Obby",shortName:"Parkour Obby",price:90,requires:[],x:108,z:32,kind:"park"},{id:"ferris",label:"Buy Ferris Wheel",shortName:"Ferris Wheel",price:480,requires:["carousel"],x:46,z:-24,kind:"ride"},{id:"burger",label:"Buy Burger Diner",shortName:"Burger Diner",price:155,requires:["dropper1"],x:18,z:28,kind:"food"},{id:"bumpers",label:"Buy Bumper Cars",shortName:"Bumper Cars",price:340,requires:["carousel"],x:-22,z:32,kind:"ride"},{id:"upgrader",label:"Buy Upgrader",shortName:"Upgrader",price:230,requires:["dropper1"],x:-54,z:22,kind:"income"},{id:"dropper2",label:"Buy Dropper 2",shortName:"Dropper 2",price:360,requires:["dropper1"],x:-64,z:22,kind:"income"},{id:"hqfloor",label:"Buy Collector House Floor",shortName:"House Floor",price:150,requires:["dropper1"],x:-34,z:18,kind:"income"},{id:"hqwalls",label:"Buy House Walls & Windows",shortName:"House Walls",price:270,requires:["hqfloor"],x:-34,z:13,kind:"income"},{id:"hqarch",label:"Buy Laser Entrance Arch",shortName:"Laser Arch",price:390,requires:["hqwalls"],x:-34,z:8,kind:"income"},{id:"hqroof",label:"Buy Roof & PARK HQ Sign",shortName:"PARK HQ Roof",price:540,requires:["hqarch"],x:-34,z:3,kind:"income"},{id:"icecream",label:"Buy Ice Cream Parlor",shortName:"Ice Cream Parlor",price:310,requires:["burger"],x:30,z:28,kind:"food"},{id:"gate",label:"Buy Entrance Lights",shortName:"Entrance Lights",price:280,requires:["carousel"],x:0,z:70,kind:"park"},{id:"pirate",label:"Buy Pirate Ship",shortName:"Pirate Ship",price:740,requires:["ferris"],x:52,z:16,kind:"ride"},{id:"coaster",label:"Buy Roller Coaster",shortName:"Roller Coaster",price:1450,requires:["ferris"],x:-28,z:-36,kind:"ride"},{id:"droptower",label:"Buy Sky Drop",shortName:"Sky Drop",price:1980,requires:["coaster"],x:8,z:-40,kind:"ride"},{id:"teacups",label:"Buy Spinning Teacups",shortName:"Spinning Teacups",price:290,requires:["carousel"],x:-28,z:-4,kind:"ride"},{id:"flume",label:"Buy Log Flume",shortName:"Log Flume",price:880,requires:["teacups"],x:-54,z:2,kind:"ride"},{id:"swinger",label:"Buy Wave Swinger",shortName:"Wave Swinger",price:1020,requires:["flume"],x:32,z:-50,kind:"ride"},{id:"vip",label:"Buy VIP Tower",shortName:"VIP Tower",price:2650,requires:["droptower"],x:-62,z:-28,kind:"park"},{id:"cotton",label:"Buy Cotton Candy Stand",shortName:"Cotton Candy",price:240,requires:["burger"],x:72,z:52,kind:"food"},{id:"arcade",label:"Buy Prize Arcade Tent",shortName:"Prize Arcade",price:430,requires:["icecream"],x:90,z:18,kind:"food"},{id:"haunted",label:"Buy Haunted Manor",shortName:"Haunted Manor",price:1280,requires:["pirate"],x:78,z:-58,kind:"ride"},{id:"rocket",label:"Buy Space Rocket Spinner",shortName:"Rocket Spinner",price:1760,requires:["swinger"],x:58,z:-88,kind:"ride"}],Va={carousel:"Carousel",ferris:"Ferris Wheel",pirate:"Pirate Ship",coaster:"Roller Coaster",droptower:"Sky Drop",bumpers:"Bumper Cars",teacups:"Spinning Teacups",flume:"Log Flume",swinger:"Wave Swinger",haunted:"Haunted Manor",rocket:"Space Rocket Spinner"},bl=[{id:"wood",name:"Wooden Sword",price:55,damage:1,reach:6.2,color:12880442,trail:16769187,blurb:"A starter blade for balloons, crates, and troublemakers."},{id:"linked",name:"Classic Linked Sword",price:280,damage:2,reach:6.8,color:12107980,trail:15265528,blurb:"The classic linked blade with a wider slash."},{id:"neon",name:"Neon Laser Blade",price:920,damage:3,reach:7.4,color:3798015,trail:8058879,blurb:"A glowing cyan edge that cuts clean through bonus targets."},{id:"crown",name:"Golden Crown Blade",price:2280,damage:4,reach:8,color:16765514,trail:16773544,blurb:"A royal gold sword with a heavy, rewarding swing."},{id:"rainbow",name:"Rainbow Hyperblade",price:5400,damage:6,reach:8.8,color:16732120,trail:16777215,blurb:"The top blade. Huge reach, huge payouts."}],Fd=[{id:"wood",x:24,z:44},{id:"linked",x:30,z:44},{id:"neon",x:36,z:44},{id:"crown",x:24,z:38},{id:"rainbow",x:36,z:38}];function qe(i){const t=Ai.find(e=>e.id===i);if(!t)throw new Error(`Missing unlock ${i}`);return t}function Yn(i){const t=bl.find(e=>e.id===i);if(!t)throw new Error(`Missing sword ${i}`);return t}function _a(i){return Ai.some(t=>t.id===i)}function gc(i){return bl.some(t=>t.id===i)}function xc(i){return i==="carousel"||i==="ferris"||i==="pirate"||i==="coaster"||i==="droptower"||i==="bumpers"||i==="teacups"||i==="flume"||i==="swinger"||i==="haunted"||i==="rocket"}const Po=[{id:"collect",label:"Collect Cash",hint:"Walk onto the green collector pad.",reward:16},{id:"firstRide",label:"Build First Ride",hint:"Build the Carousel from the Build menu.",reward:24},{id:"robots",label:"Defeat 3 Angry Customers",hint:"Buy a sword and send grumpy guests packing, or grow a 4★ park.",reward:32},{id:"ride",label:"Ride an Attraction",hint:"Walk to a blue Board pad and tap Ride.",reward:26},{id:"sword",label:"Unlock a Sword Upgrade",hint:"Buy a stronger blade from the Sword Shop.",reward:34},{id:"attractions",label:"Build 4 Attractions",hint:"Keep building rides from the Build menu.",reward:55},{id:"boss",label:"Defeat the Mega Critic Boss",hint:"A Mega Critic Boss shows up while the park is under 4 stars.",reward:85},{id:"stars",label:"Reach 5-Star Park",hint:"Build rides, food, and HQ, and keep 20 happy guests.",reward:120}];function Od(i){return Po.some(t=>t.id===i)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="188",zd=0,_c=1,Bd=2,ca=1,Mu=2,sr=3,Qi=0,rn=1,Qe=2,Rs=0,or=1,fr=2,vc=3,Mc=4,kd=5,Ts=100,Gd=101,Hd=102,Vd=103,Wd=104,Xd=200,qd=201,Yd=202,$d=203,Su=204,yu=205,Zd=206,Kd=207,Jd=208,Qd=209,jd=210,tf=211,ef=212,nf=213,sf=214,Lo=0,Io=1,Do=2,pr=3,No=4,Uo=5,Fo=6,Oo=7,El=0,rf=1,af=2,pi=0,bu=1,wu=2,Eu=3,Tl=4,Tu=5,Au=6,Ru=7,Cu=300,Ui=301,ji=302,ha=303,ua=304,Wn=1e3,Bn=1001,zo=1002,Le=1003,Wa=1004,Sc=1005,fn=1006,of=1007,Ps=1008,yn=1009,Pu=1010,Lu=1011,mr=1012,Al=1013,ii=1014,Ln=1015,si=1016,Rl=1017,Cl=1018,Ls=1020,Iu=35902,Du=35899,Nu=1021,Uu=1022,ei=1023,gi=1026,ui=1027,Pl=1028,Ll=1029,ts=1030,Il=1031,Dl=1033,da=33776,fa=33777,pa=33778,ma=33779,Bo=35840,ko=35841,Go=35842,Ho=35843,Vo=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,va=37490,$o=37491,Zo=37808,Ko=37809,Jo=37810,Qo=37811,jo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,Ma=36285,pl=36286,lf=3200,Sa=0,cf=1,Ci="",Ne="srgb",ya="srgb-linear",ba="linear",me="srgb",Xa=7680,hf=519,uf=512,df=513,ff=514,Fu=515,pf=516,mf=517,Ou=518,zu=519,Bu=35044,yc="300 es",kn=2e3,gr=2001;function gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){const i=wa("canvas");return i.style.display="block",i}const bc={};function Ea(...i){const t="THREE."+i.shift();console.log(t,...i)}function ku(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=ku(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=ku(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){const t=i.join(" ");t in bc||(bc[t]=!0,Vt(...i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vf={[Lo]:Lo,[Do]:Fo,[No]:No,[pr]:Uo,[Io]:Io,[Fo]:Do,[Oo]:Oo,[Uo]:pr};class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wc=1234567;const lr=Math.PI/180,xr=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Nl(i,t){return(i%t+t)%t}function Mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sf(i,t,e){return i!==t?(e-i)/(t-i):0}function cr(i,t,e){return(1-e)*i+e*t}function yf(i,t,e,n){return cr(i,t,1-Math.exp(-e*n))}function bf(i,t=1){return t-Math.abs(Nl(i,t*2)-t)}function wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Af(i,t){return i+Math.random()*(t-i)}function Rf(i){return i*(.5-Math.random())}function Cf(i){i!==void 0&&(wc=i);let t=wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pf(i){return i*lr}function Lf(i){return i*xr}function If(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Df(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ua(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ul(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Ua(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Ua(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Ji={DEG2RAD:lr,RAD2DEG:xr,generateUUID:Oi,clamp:Kt,euclideanModulo:Nl,mapLinear:Mf,inverseLerp:Sf,lerp:cr,damp:yf,pingpong:bf,smoothstep:wf,smootherstep:Ef,randInt:Tf,randFloat:Af,randFloatSpread:Rf,seededRandom:Cf,degToRad:Pf,radToDeg:Lf,isPowerOfTwo:If,ceilPowerOfTwo:Df,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:Nf,normalize:Fl,denormalize:Ul},tc=class tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tc.prototype.isVector2=!0;let mt=tc;class Us{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==g){let p=c*u+l*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){const M=Math.acos(p),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,c=c*m+u*o,l=l*m+f*o,h=h*m+g*o,d=d*m+_*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+g*o,d=d*m+_*o;const M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-o*f,t[e+2]=l*g+h*f+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ec=class ec{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ec.prototype.isVector3=!0;let C=ec;const qa=new C,Ec=new Us,nc=class nc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],T=s[4],w=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*M+c*A,r[3]=a*p+o*T+c*b,r[6]=a*m+o*w+c*x,r[1]=l*_+h*M+d*A,r[4]=l*p+h*T+d*b,r[7]=l*m+h*w+d*x,r[2]=u*_+f*M+g*A,r[5]=u*p+f*T+g*b,r[8]=u*m+f*w+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;let qt=nc;const Ya=new qt,Tc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){const i={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ya]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}const re=Uf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class Ff{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=wa("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Of=0;class Ol{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let zf=0;const Za=new C;class an extends ns{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Bn,s=Bn,r=fn,a=Ps,o=ei,c=yn,l=an.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Oi(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Cu;an.DEFAULT_ANISOTROPY=1;const ic=class ic{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Kt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,w=(f+1)/2,A=(m+1)/2,b=(h+u)/4,x=(d+_)/4,y=(g+p)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;let Me=ic;class Bf extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ol(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Bf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gu extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kf extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Na=class Na{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,p)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Na().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Hf)}lookAt(t,e,n){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yi.crossVectors(n,xn),yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yi.crossVectors(n,xn)),yi.normalize(),Ar.crossVectors(xn,yi),s[0]=yi.x,s[4]=Ar.x,s[8]=xn.x,s[1]=yi.y,s[5]=Ar.y,s[9]=xn.y,s[2]=yi.z,s[6]=Ar.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],T=n[7],w=n[11],A=n[15],b=s[0],x=s[4],y=s[8],L=s[12],R=s[1],F=s[5],z=s[9],D=s[13],H=s[2],G=s[6],tt=s[10],W=s[14],et=s[3],Y=s[7],nt=s[11],bt=s[15];return r[0]=a*b+o*R+c*H+l*et,r[4]=a*x+o*F+c*G+l*Y,r[8]=a*y+o*z+c*tt+l*nt,r[12]=a*L+o*D+c*W+l*bt,r[1]=h*b+d*R+u*H+f*et,r[5]=h*x+d*F+u*G+f*Y,r[9]=h*y+d*z+u*tt+f*nt,r[13]=h*L+d*D+u*W+f*bt,r[2]=g*b+_*R+p*H+m*et,r[6]=g*x+_*F+p*G+m*Y,r[10]=g*y+_*z+p*tt+m*nt,r[14]=g*L+_*D+p*W+m*bt,r[3]=M*b+T*R+w*H+A*et,r[7]=M*x+T*F+w*G+A*Y,r[11]=M*y+T*z+w*tt+A*nt,r[15]=M*L+T*D+w*W+A*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],M=c*f-l*u,T=o*f-l*d,w=o*u-c*d,A=a*f-l*h,b=a*u-c*h,x=a*d-o*h;return e*(_*M-p*T+m*w)-n*(g*M-p*A+m*b)+s*(g*T-_*A+m*x)-r*(g*w-_*b+p*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=e*o-n*a,T=e*c-s*a,w=e*l-r*a,A=n*c-s*o,b=n*l-r*o,x=s*l-r*c,y=h*_-d*g,L=h*p-u*g,R=h*m-f*g,F=d*p-u*_,z=d*m-f*_,D=u*m-f*p,H=M*D-T*z+w*F+A*R-b*L+x*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return t[0]=(o*D-c*z+l*F)*G,t[1]=(s*z-n*D-r*F)*G,t[2]=(_*x-p*b+m*A)*G,t[3]=(u*b-d*x-f*A)*G,t[4]=(c*R-a*D-l*L)*G,t[5]=(e*D-s*R+r*L)*G,t[6]=(p*w-g*x-m*T)*G,t[7]=(h*x-u*w+f*T)*G,t[8]=(a*z-o*R+l*y)*G,t[9]=(n*R-e*z-r*y)*G,t[10]=(g*b-_*w+m*M)*G,t[11]=(d*w-h*b-f*M)*G,t[12]=(o*L-a*F-c*y)*G,t[13]=(e*F-n*L+s*y)*G,t[14]=(_*T-g*A-p*M)*G,t[15]=(h*A-d*T+u*M)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,M=c*l,T=c*h,w=c*d,A=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+w)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(p-M)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);const l=1/a,h=1/o,d=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=kn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===kn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===gr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===kn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===gr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Na.prototype.isMatrix4=!0;let de=Na;const ls=new C,Un=new de,Gf=new C(0,0,0),Hf=new C(1,1,1),yi=new C,Ar=new C,xn=new C,Rc=new de,Cc=new Us;class xi{constructor(t=0,e=0,n=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vf=0;const Pc=new C,cs=new Us,ri=new de,Rr=new C,Hs=new C,Wf=new C,Xf=new Us,Lc=new C(1,0,0),Ic=new C(0,1,0),Dc=new C(0,0,1),Nc={type:"added"},qf={type:"removed"},hs={type:"childadded",child:null},Ka={type:"childremoved",child:null};let Ja=!0,Qa=!0;class Te extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new C,e=new xi,n=new Us,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ja,this.matrixWorldAutoUpdate=Qa,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Dc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Hs,Rr,this.up):ri.lookAt(Rr,Hs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ri),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),hs.child=t,this.dispatchEvent(hs),hs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ja}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ja=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qa=t}}Te.DEFAULT_UP=new C(0,1,0);class Ut extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yf={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function to(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Nl(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=to(a,r,t+1/3),this.g=to(a,r,t),this.b=to(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return re.workingToColorSpace(sn.copy(this),t),Math.round(Kt(sn.r*255,0,255))*65536+Math.round(Kt(sn.g*255,0,255))*256+Math.round(Kt(sn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ne){re.workingToColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Hi),Fn.s===0&&(Fn.h=Hi.h),Hi.s===0&&(Hi.h=Fn.h);const n=cr(Fn.h,Hi.h,e),s=cr(Fn.s,Hi.s,e),r=cr(Fn.l,Hi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new It;It.NAMES=Vu;class Aa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new Aa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wu extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const On=new C,ai=new C,eo=new C,oi=new C,us=new C,ds=new C,Uc=new C,no=new C,io=new C,so=new C,ro=new Me,ao=new Me,oo=new Me;class di{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ai.subVectors(n,e),eo.subVectors(t,e);const a=On.dot(On),o=On.dot(ai),c=On.dot(eo),l=ai.dot(ai),h=ai.dot(eo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,n),oo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ro,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ai.subVectors(t,e),On.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return di.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;us.subVectors(s,n),ds.subVectors(r,n),no.subVectors(t,n);const c=us.dot(no),l=ds.dot(no);if(c<=0&&l<=0)return e.copy(n);io.subVectors(t,s);const h=us.dot(io),d=ds.dot(io);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(us,a);so.subVectors(t,r);const f=us.dot(so),g=ds.dot(so);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ds,o);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Uc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Uc,o);const m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class is{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vs),Pr.subVectors(this.max,Vs),fs.subVectors(t.a,Vs),ps.subVectors(t.b,Vs),ms.subVectors(t.c,Vs),!lo($f,fs,ps,ms,Pr)))return!1;bi.subVectors(ps,fs),wi.subVectors(ms,ps),Vi.subVectors(fs,ms);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return lo(e,fs,ps,ms,Pr)?(Lr.crossVectors(bi,wi),e=[Lr.x,Lr.y,Lr.z],lo(e,fs,ps,ms,Pr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new C,new C,new C,new C,new C,new C,new C,new C],zn=new C,Cr=new is,fs=new C,ps=new C,ms=new C,bi=new C,wi=new C,Vi=new C,Vs=new C,Pr=new C,Lr=new C,Wi=new C,$f=[1,0,0,0,1,0,0,0,1];function lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=t.dot(Wi),l=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Oe=new C,Ir=new mt;let Zf=0;class je extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?Ua(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ul(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fl(t,this.array)}}class Xu extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qu extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Kf=new is,Ws=new C,co=new C;class ss{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(co)),this.expandByPoint(Ws.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Jf=0;const An=new de,ho=new Te,gs=new C,_n=new is,Xs=new is,$n=new C,Dr=new C,Nr=new C;class Ae extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?qu:Xu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return ho.lookAt(t),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,_n.min),Nr.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dr.addVectors(_n.min,Xs.min),Nr.addVectors(_n.max,Xs.max),_n.expandByPoint(Dr),_n.expandByPoint(Nr)):(_n.expandByPoint(Xs.min),_n.expandByPoint(Xs.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$n.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(t,l),$n.add(gs)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new C,c[L]=new C;const h=new C,d=new C,u=new C,f=new mt,g=new mt,_=new mt,p=new C,m=new C;function M(L,R,F){l[L]=l[R]=l[F]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,F),d.sub(h),u.sub(h),g.sub(f),_.sub(f);const z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(z),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(z),o[L].add(p),o[R].add(p),o[F].add(p),c[L].add(m),c[R].add(m),c[F].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,R=T.length;L<R;++L){const F=T[L],z=F.start,D=F.count;for(let H=z,G=Math.min(t.count,z+D);H<G;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const w=new C,A=new C,b=new C,x=new C;function y(L){b.fromBufferAttribute(s,L),x.copy(b);const R=o[L];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,R);const z=A.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,z)}for(let L=0,R=n.count;L<R;++L)l[L]&&y(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new je(u,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Fc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const cn=new C;class Ra{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ua(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ra(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ul(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fl(t,this.data.array)}}const uo=new C,jf=new C,tp=new qt;class Ri{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=uo.subVectors(n,e).cross(jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(uo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tp.getNormalMatrix(t),s=this.coplanarPoint(uo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ep=0;class Xn extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=or,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=yu,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yr extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xs;const qs=new C,_s=new C,vs=new C,Ms=new mt,Ys=new mt,Yu=new de,Ur=new C,$s=new C,Fr=new C,Oc=new mt,fo=new mt,zc=new mt;class zl extends Te{constructor(t=new yr){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qf(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Ra(n,3,0,!1)),xs.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-vs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Or(Ur.set(-.5,-.5,0),vs,a,_s,s,r),Or($s.set(.5,-.5,0),vs,a,_s,s,r),Or(Fr.set(.5,.5,0),vs,a,_s,s,r),Oc.set(0,0),fo.set(1,0),zc.set(1,1);let o=t.ray.intersectTriangle(Ur,$s,Fr,!1,qs);if(o===null&&(Or($s.set(-.5,.5,0),vs,a,_s,s,r),fo.set(0,1),o=t.ray.intersectTriangle(Ur,Fr,$s,!1,qs),o===null))return;const c=t.ray.origin.distanceTo(qs);c<t.near||c>t.far||e.push({distance:c,point:qs.clone(),uv:di.getInterpolation(qs,Ur,$s,Fr,Oc,fo,zc,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Or(i,t,e,n,s,r){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*Ms.x-s*Ms.y,Ys.y=s*Ms.x+r*Ms.y):Ys.copy(Ms),i.copy(t),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(Yu)}const ci=new C,po=new C,zr=new C,Br=new C;class Bl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(po);const r=t.distanceTo(e)*.5,a=-this.direction.dot(zr),o=Br.dot(this.direction),c=-Br.dot(zr),l=Br.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(po).addScaledVector(zr,u),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,w=Math.abs(c),A=Math.abs(l),b=Math.abs(h);let x,y,L,R,F,z,D,H,G,tt,W,et;if(w>=A&&w>=b?(L=c,z=d,G=g,et=m,c>=0?(x=l,y=h,R=u,F=f,D=_,H=p,tt=M,W=T):(x=h,y=l,R=f,F=u,D=p,H=_,tt=T,W=M)):A>=b?(L=l,z=u,G=_,et=M,l>=0?(x=h,y=c,R=f,F=d,D=p,H=g,tt=T,W=m):(x=c,y=h,R=d,F=f,D=g,H=p,tt=m,W=T)):(L=h,z=f,G=p,et=T,h>=0?(x=c,y=l,R=d,F=u,D=g,H=_,tt=m,W=M):(x=l,y=c,R=u,F=d,D=_,H=g,tt=M,W=m)),L===0)return null;const Y=x/L,nt=y/L,bt=1/L,Et=R-Y*z,ee=F-nt*z,Q=D-Y*G,Mt=H-nt*G,At=tt-Y*et,zt=W-nt*et,St=At*Mt-zt*Q,$t=Et*zt-ee*At,Ue=Q*ee-Mt*Et;if(s){if(St<0||$t<0||Ue<0)return null}else if((St<0||$t<0||Ue<0)&&(St>0||$t>0||Ue>0))return null;const Bt=St+$t+Ue;if(Bt===0)return null;const fe=bt*(St*z+$t*G+Ue*et);return(Bt>0?fe<0:fe>0)?null:this.at(fe/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Bc=new de,Xi=new Bl,kr=new ss,kc=new C,Gr=new C,Hr=new C,Vr=new C,Gc=new C,Hc=new C,Vc=new C,Wr=new mt,Xr=new mt,qr=new mt,mo=new Me,Yr=new Me,Wc=new C,$r=new C;class Z extends Te{constructor(t=new Ae,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){Yr.setScalar(0);for(let l=0,h=a.length;l<h;l++){const d=c[l];d!==0&&(mo.fromBufferAttribute(a[l],e),o?Yr.addScaledVector(mo,d):Yr.addScaledVector(mo.sub(n),d))}n.add(Yr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(kr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(kr,kc)===null||Xi.origin.distanceToSquared(kc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=M,A=T;w<A;w+=3){const b=o.getX(w),x=o.getX(w+1),y=o.getX(w+2);s=Zr(this,m,t,n,l,h,d,b,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);s=Zr(this,a,t,n,l,h,d,M,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let w=M,A=T;w<A;w+=3){const b=w,x=w+1,y=w+2;s=Zr(this,m,t,n,l,h,d,b,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,T=p+1,w=p+2;s=Zr(this,a,t,n,l,h,d,M,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function np(i,t,e,n,s,r,a,o){let c;if(t.side===rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Qi,o),c===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:i}}function Zr(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Gr),i.getVertexAttribute("position",c,Hr),i.getVertexAttribute("position",l,Vr);const h=np(i,t,e,n,Gr,Hr,Vr,Wc);if(h){const d=new C;di.getBarycoord(Wc,Gr,Hr,Vr,d),s&&(i.getVertexAttribute("uv",o,Wr),i.getVertexAttribute("uv",c,Xr),i.getVertexAttribute("uv",l,qr),h.uv=new mt().addScaledVector(Wr,d.x).addScaledVector(Xr,d.y).addScaledVector(qr,d.z)),r&&(i.getVertexAttribute("uv1",o,Wr),i.getVertexAttribute("uv1",c,Xr),i.getVertexAttribute("uv1",l,qr),h.uv1=new mt().addScaledVector(Wr,d.x).addScaledVector(Xr,d.y).addScaledVector(qr,d.z)),a&&(i.getVertexAttribute("normal",o,Gc),i.getVertexAttribute("normal",c,Hc),i.getVertexAttribute("normal",l,Vc),h.normal=new C().addScaledVector(Gc,d.x).addScaledVector(Hc,d.y).addScaledVector(Vc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new C,materialIndex:0};di.getNormal(Gr,Hr,Vr,u.normal),h.face=u,h.barycoord=d}return h}class $u extends an{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Le,h=Le,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xc extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new de,qc=new de,Kr=[],Yc=new is,ip=new de,Zs=new Z,Ks=new ss;class pn extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ip)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Yc.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Yc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Ks.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),qc.multiplyMatrices(n,Ss),Zs.matrixWorld=qc,Zs.raycast(t,Kr);for(let a=0,o=Kr.length;a<o;a++){const c=Kr[a];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $u(new Float32Array(s*this.count),s,this.count,Pl,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const qi=new ss,sp=new mt(.5,.5),Jr=new C;class _r{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-g,A-M).normalize(),s[1].setComponents(l+a,f+h,m+g,A+M).normalize(),s[2].setComponents(l+o,f+d,m+_,A+T).normalize(),s[3].setComponents(l-o,f-d,m-_,A-T).normalize(),n)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(l-c,f-u,m-p,A-w).normalize();else if(s[4].setComponents(l-c,f-u,m-p,A-w).normalize(),e===kn)s[5].setComponents(l+c,f+u,m+p,A+w).normalize();else if(e===gr)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=sp.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $c=new de;class kl{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _r),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _r),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new kl().copy(this)}}class Zu extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ca=new C,Pa=new C,Zc=new de,Js=new Bl,Qr=new ss,go=new C,Kc=new C;class rp extends Te{constructor(t=new Ae,e=new Zu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ca.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(Pa);t.setAttribute("lineDistance",new ae(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Zc.copy(s).invert(),Js.copy(t.ray).applyMatrix4(Zc);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=l){const m=h.getX(_),M=h.getX(_+1),T=jr(this,t,Js,c,m,M,_);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=jr(this,t,Js,c,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=l){const m=jr(this,t,Js,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=jr(this,t,Js,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ca.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ca,Pa,go,Kc)>n)return;go.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(go);if(!(l<t.near||l>t.far))return{distance:l,point:Kc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Jc=new C,Qc=new C;class ap extends rp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Jc.fromBufferAttribute(e,s),Qc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jc.distanceTo(Qc);t.setAttribute("lineDistance",new ae(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ni extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jc=new de,ml=new Bl,ta=new ss,ea=new C;class Fa extends Te{constructor(t=new Ae,e=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;jc.copy(s).invert(),ml.copy(t.ray).applyMatrix4(jc);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,_=f;g<_;g++){const p=l.getX(g);ea.fromBufferAttribute(d,p),th(ea,p,c,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)ea.fromBufferAttribute(d,g),th(ea,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function th(i,t,e,n,s,r,a){const o=ml.distanceSqToPoint(i);if(o<e){const c=new C;ml.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ku extends an{constructor(t=[],e=Ui,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zi extends an{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Is extends an{constructor(t,e,n=ii,s,r,a,o=Le,c=Le,l,h=gi,d=1){if(h!==gi&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ju extends Is{constructor(t,e=ii,n=Ui,s,r,a=Le,o=Le,c,l=gi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Qu extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class q extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(_,p,m,M,T,w,A,b,x,y,L){const R=w/x,F=A/y,z=w/2,D=A/2,H=b/2,G=x+1,tt=y+1;let W=0,et=0;const Y=new C;for(let nt=0;nt<tt;nt++){const bt=nt*F-D;for(let Et=0;Et<G;Et++){const ee=Et*R-z;Y[_]=ee*M,Y[p]=bt*T,Y[m]=H,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Et/x),d.push(1-nt/y),W+=1}}for(let nt=0;nt<y;nt++)for(let bt=0;bt<x;bt++){const Et=u+bt+G*nt,ee=u+bt+G*(nt+1),Q=u+(bt+1)+G*(nt+1),Mt=u+(bt+1)+G*nt;c.push(Et,ee,Mt),c.push(ee,Q,Mt),et+=6}o.addGroup(f,et,L),f+=et,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new q(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class es extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,_=s+1,p=new C,m=new C;for(let M=0;M<=g;M++){let T=0,w=0,A=0,b=0;if(M<=n){const L=M/n,R=L*Math.PI/2;w=-h-t*Math.cos(R),A=t*Math.sin(R),b=-t*Math.cos(R),T=L*d}else if(M<=n+r){const L=(M-n)/r;w=-h+L*e,A=t,b=0,T=d+L*u}else{const L=(M-n-r)/n,R=L*Math.PI/2;w=h+t*Math.sin(R),A=t*Math.cos(R),b=t*Math.sin(R),T=d+u+L*d}const x=Math.max(0,Math.min(1,T/f));let y=0;M===0?y=-.5/s:M===g&&(y=.5/s);for(let L=0;L<=s;L++){const R=L/s,F=R*Math.PI*2,z=Math.sin(F),D=Math.cos(F);m.x=-A*D,m.y=w,m.z=A*z,o.push(m.x,m.y,m.z),p.set(-A*D,b,A*z),p.normalize(),c.push(p.x,p.y,p.z),l.push(R+y,x)}if(M>0){const L=(M-1)*_;for(let R=0;R<s;R++){const F=L+R,z=L+R+1,D=M*_+R,H=M*_+R+1;a.push(F,z,D),a.push(z,H,D)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class wt extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],p=n/2;let m=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function M(){const w=new C,A=new C;let b=0;const x=(e-t)/n;for(let y=0;y<=r;y++){const L=[],R=y/r,F=R*(e-t)+t;for(let z=0;z<=s;z++){const D=z/s,H=D*c+o,G=Math.sin(H),tt=Math.cos(H);A.x=F*G,A.y=-R*n+p,A.z=F*tt,d.push(A.x,A.y,A.z),w.set(G,x,tt).normalize(),u.push(w.x,w.y,w.z),f.push(D,1-R),L.push(g++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){const R=_[L][y],F=_[L+1][y],z=_[L+1][y+1],D=_[L][y+1];(t>0||L!==0)&&(h.push(R,F,D),b+=3),(e>0||L!==r-1)&&(h.push(F,z,D),b+=3)}l.addGroup(m,b,0),m+=b}function T(w){const A=g,b=new mt,x=new C;let y=0;const L=w===!0?t:e,R=w===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;const F=g;for(let z=0;z<=s;z++){const H=z/s*c+o,G=Math.cos(H),tt=Math.sin(H);x.x=L*tt,x.y=p*R,x.z=L*G,d.push(x.x,x.y,x.z),u.push(0,R,0),b.x=G*.5+.5,b.y=tt*.5*R+.5,f.push(b.x,b.y),g++}for(let z=0;z<s;z++){const D=A+z,H=F+z;w===!0?h.push(H,H+1,D):h.push(H+1,H,D),y+=3}l.addGroup(m,y,w===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class on extends wt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new on(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new mt:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],a=[],o=new C,c=new de;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ju extends Mi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class op extends ju{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const eh=new C,nh=new C,xo=new Gl,_o=new Gl,vo=new Gl;class vr extends Mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(nh.subVectors(s[0],s[1]).add(s[0]),l=nh);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),xo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),_o.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),vo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),_o.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),vo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(xo.calc(c),_o.calc(c),vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ih(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function lp(i,t){const e=1-i;return e*e*t}function cp(i,t){return 2*(1-i)*i*t}function hp(i,t){return i*i*t}function hr(i,t,e,n){return lp(i,t)+cp(i,e)+hp(i,n)}function up(i,t){const e=1-i;return e*e*e*t}function dp(i,t){const e=1-i;return 3*e*e*i*t}function fp(i,t){return 3*(1-i)*i*i*t}function pp(i,t){return i*i*i*t}function ur(i,t,e,n,s){return up(i,t)+dp(i,e)+fp(i,n)+pp(i,s)}class mp extends Mi{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gp extends Mi{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y),ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xp extends Mi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _p extends Mi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vp extends Mi{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(t,s.x,r.x,a.x),hr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends Mi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(t,s.x,r.x,a.x),hr(t,s.y,r.y,a.y),hr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mp extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ih(o,c.x,l.x,h.x,d.x),ih(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var Sp=Object.freeze({__proto__:null,ArcCurve:op,CatmullRomCurve3:vr,CubicBezierCurve:mp,CubicBezierCurve3:gp,EllipseCurve:ju,LineCurve:xp,LineCurve3:_p,QuadraticBezierCurve:vp,QuadraticBezierCurve3:td,SplineCurve:Mp});class Hl extends Ae{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,d=new C,u=new mt,f=new C,g=new C,_=new C;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const T=n+M*h*s,w=Math.sin(T),A=Math.cos(T);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*w,d.y=t[b].y,d.z=t[b].x*A,a.push(d.x,d.y,d.z),u.x=M/e,u.y=b/(t.length-1),o.push(u.x,u.y);const x=c[3*b+0]*w,y=c[3*b+1],L=c[3*b+0]*A;l.push(x,y,L)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){const w=T+M*t.length,A=w,b=w+t.length,x=w+t.length+1,y=w+1;r.push(A,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.points,t.segments,t.phiStart,t.phiLength)}}class Fs extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*u-a;for(let T=0;T<l;T++){const w=T*d-r;g.push(w,-M,0),_.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const T=M+l*m,w=M+l*(m+1),A=M+1+l*(m+1),b=M+1+l*m;f.push(T,w,b),f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.widthSegments,t.heightSegments)}}class As extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new C,g=new mt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const M=m+p,T=M,w=M+n+1,A=M+n+2,b=M+1;o.push(T,w,b),o.push(w,A,b)}}this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ot extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new C,u=new C,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const M=[],T=m/n,w=a+T*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A);let x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){const L=y/e,R=s+L*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(L+x,1-T),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const T=h[m][M+1],w=h[m][M],A=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&f.push(T,w,b),(m!==n-1||c<Math.PI)&&f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ue extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],d=[],u=new C,f=new C,g=new C;for(let _=0;_<=n;_++){const p=a+_/n*o;for(let m=0;m<=s;m++){const M=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,w=(s+1)*_+p;c.push(m,M,w),c.push(M,T,w)}this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Vl extends Ae{constructor(t=new td(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,c=new C,l=new mt;let h=new C;const d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function _(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),M(),m()}function p(T){h=t.getPointAt(T/e,h);const w=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){const x=b/s*Math.PI*2,y=Math.sin(x),L=-Math.cos(x);c.x=L*w.x+y*A.x,c.y=L*w.y+y*A.y,c.z=L*w.z+y*A.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){const A=(s+1)*(T-1)+(w-1),b=(s+1)*T+(w-1),x=(s+1)*T+w,y=(s+1)*(T-1)+w;g.push(A,b,y),g.push(b,x,y)}}function M(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)l.x=T/e,l.y=w/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vl(new Sp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(sh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const s in n)t[s]=n[s]}return t}function sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ed(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const bp={clone:Ds,merge:hn};var wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Tp extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gl extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hn extends gl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class La extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=El,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ap extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rp extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Wl extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Cp extends Wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Mo=new de,rh=new C,ah=new C;class nd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const na=new C,ia=new Us,Zn=new C;class id extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(na,ia,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ei=new C,oh=new mt,lh=new mt;class Pn extends id{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,oh,lh),e.subVectors(lh,oh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Pp extends nd{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}}class Lp extends Wl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class sd extends id{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ip extends nd{constructor(){super(new sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dp extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Ip}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ys=-90,bs=1;class Xl extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(ys,bs,t,e);s.layers=this.layers,this.add(s);const r=new Pn(ys,bs,t,e);r.layers=this.layers,this.add(r);const a=new Pn(ys,bs,t,e);a.layers=this.layers,this.add(a);const o=new Pn(ys,bs,t,e);o.layers=this.layers,this.add(o);const c=new Pn(ys,bs,t,e);c.layers=this.layers,this.add(c);const l=new Pn(ys,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Np extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function ch(i,t,e,n){const s=Up(n);switch(e){case Nu:return i*t;case Pl:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Ho:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case va:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case yn:case Pu:return{byteLength:1,components:1};case mr:case Lu:case si:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case ii:case Al:case Ln:return{byteLength:4,components:1};case Iu:case Du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){const t=new WeakMap;function e(c,l){const h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){const d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){const _=u[f],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,_=u.length;g<_;g++){const p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ANISOTROPY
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,N0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Op,alphahash_pars_fragment:zp,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Gp,alphatest_pars_fragment:Hp,aomap_fragment:Vp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:$p,bsdfs:Zp,iridescence_fragment:Kp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:y0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:w0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:I0,lights_physical_fragment:D0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:O0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:H0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:Z0,morphcolor_vertex:K0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:j0,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:bm,skinning_vertex:wm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Im,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:zm,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Gm,depth_vert:Hm,depth_frag:Vm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:$m,linedashed_frag:Zm,meshbasic_vert:Km,meshbasic_frag:Jm,meshlambert_vert:Qm,meshlambert_frag:jm,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg};class ql extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ku(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new q(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Rs});r.uniforms.tEquirect.value=e;const a=new Z(s,r),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=fn),new Xl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ad{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new Z(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ia(i,t,e){return new ql(i,{minFilter:Ps,generateMipmaps:t,type:si,colorSpace:ya,depthBuffer:e})}function Os(i,t,e){return new _i({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:rn,blending:Rs,depthTest:!1,depthWrite:!1})}function hh(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uh(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const gg=256,dh=256,xg=512;class _g{constructor(t){this._cubeMapGenerator=new ad(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ta(6/r),16),gg),o=Math.min(2*a,dh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ia(a,!1,!1),n.texture.minFilter=fn);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vg());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Ui||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ta(s),dh),xg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ia(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function vg(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const vt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},jn={basic:{uniforms:hn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:hn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:hn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:hn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:hn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new It(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:hn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:hn([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:hn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:hn([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:hn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:hn([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:hn([vt.common,vt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:hn([vt.lights,vt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};jn.physical={uniforms:hn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const sa={r:0,b:0,g:0},Mg=new de,od=new qt;od.set(-1,0,0,0,1,0,0,0,1);function Sg(i,t,e,n,s,r){const a=new It(0);let o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,g=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const x=b.mapping;(x===Ui||x===ji||x===ha||x===ua)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){const b=A.background;let x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));const y=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new _g(i)),x.renderTarget=g.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(A){let b=!1;const x=_(A);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,b){const x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new Z(new q(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ds(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(od),l.material.toneMapped=re.getTransfer(x.colorSpace)!==me,(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Z(new Fs(2,2),new _i({name:"BackgroundMaterial",uniforms:Ds(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=re.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,b){A.getRGB(sa,ed(i)),e.buffers.color.setClear(sa.r,sa.g,sa.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:M,dispose:w}}function yg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(F,z,D,H,G){let tt=!1;const W=d(F,H,D,z);r!==W&&(r=W,l(r.object)),tt=f(F,H,D,G),tt&&g(F,H,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,w(F,z,D,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,z,D,H){const G=H.wireframe===!0;let tt=n[z.id];tt===void 0&&(tt={},n[z.id]=tt);const W=F.isInstancedMesh===!0?F.id:0;let et=tt[W];et===void 0&&(et={},tt[W]=et);let Y=et[D.id];Y===void 0&&(Y={},et[D.id]=Y);let nt=Y[G];return nt===void 0&&(nt=u(c()),Y[G]=nt),nt}function u(F){const z=[],D=[],H=[];for(let G=0;G<e;G++)z[G]=0,D[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:H,object:F,attributes:{},index:null}}function f(F,z,D,H){const G=r.attributes,tt=z.attributes;let W=0;const et=D.getAttributes();for(const Y in et)if(et[Y].location>=0){const bt=G[Y];let Et=tt[Y];if(Et===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Et=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Et=F.instanceColor)),bt===void 0||bt.attribute!==Et||Et&&bt.data!==Et.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function g(F,z,D,H){const G={},tt=z.attributes;let W=0;const et=D.getAttributes();for(const Y in et)if(et[Y].location>=0){let bt=tt[Y];bt===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor));const Et={};Et.attribute=bt,bt&&bt.data&&(Et.data=bt.data),G[Y]=Et,W++}r.attributes=G,r.attributesNum=W,r.index=H}function _(){const F=r.newAttributes;for(let z=0,D=F.length;z<D;z++)F[z]=0}function p(F){m(F,0)}function m(F,z){const D=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;D[F]=1,H[F]===0&&(i.enableVertexAttribArray(F),H[F]=1),G[F]!==z&&(i.vertexAttribDivisor(F,z),G[F]=z)}function M(){const F=r.newAttributes,z=r.enabledAttributes;for(let D=0,H=z.length;D<H;D++)z[D]!==F[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function T(F,z,D,H,G,tt,W){W===!0?i.vertexAttribIPointer(F,z,D,G,tt):i.vertexAttribPointer(F,z,D,H,G,tt)}function w(F,z,D,H){_();const G=H.attributes,tt=D.getAttributes(),W=z.defaultAttributeValues;for(const et in tt){const Y=tt[et];if(Y.location>=0){let nt=G[et];if(nt===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor)),nt!==void 0){const bt=nt.normalized,Et=nt.itemSize,ee=t.get(nt);if(ee===void 0)continue;const Q=ee.buffer,Mt=ee.type,At=ee.bytesPerElement,zt=Mt===i.INT||Mt===i.UNSIGNED_INT||nt.gpuType===Al;if(nt.isInterleavedBufferAttribute){const St=nt.data,$t=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ue=nt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt,St.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)p(Y.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Bt=0;Bt<Y.locationSize;Bt++)T(Y.location+Bt,Et/Y.locationSize,Mt,bt,$t*At,(Ue+Et/Y.locationSize*Bt)*At,zt)}else{if(nt.isInstancedBufferAttribute){for(let St=0;St<Y.locationSize;St++)m(Y.location+St,nt.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<Y.locationSize;St++)p(Y.location+St);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let St=0;St<Y.locationSize;St++)T(Y.location+St,Et/Y.locationSize,Mt,bt,Et*At,Et/Y.locationSize*St*At,zt)}}else if(W!==void 0){const bt=W[et];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(Y.location,bt);break;case 3:i.vertexAttrib3fv(Y.location,bt);break;case 4:i.vertexAttrib4fv(Y.location,bt);break;default:i.vertexAttrib1fv(Y.location,bt)}}}}M()}function A(){L();for(const F in n){const z=n[F];for(const D in z){const H=z[D];for(const G in H){const tt=H[G];for(const W in tt)h(tt[W].object),delete tt[W];delete H[G]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;const z=n[F.id];for(const D in z){const H=z[D];for(const G in H){const tt=H[G];for(const W in tt)h(tt[W].object),delete tt[W];delete H[G]}}delete n[F.id]}function x(F){for(const z in n){const D=n[z];for(const H in D){const G=D[H];if(G[F.id]===void 0)continue;const tt=G[F.id];for(const W in tt)h(tt[W].object),delete tt[W];delete G[F.id]}}}function y(F){for(const z in n){const D=n[z],H=F.isInstancedMesh===!0?F.id:0,G=D[H];if(G!==void 0){for(const tt in G){const W=G[tt];for(const et in W)h(W[et].object),delete W[et];delete G[tt]}delete D[H],Object.keys(D).length===0&&delete n[z]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function bg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Ln&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function Eg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ri,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,T=M*4;let w=m.clippingState||null;c.value=w,w=h(g,u,T,f);for(let A=0;A!==T;++A)w[A]=e[A];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,w=f;T!==_;++T,w+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const fh=256,Tg=3,Ag=20,ld=256,cd=16,Rg=3,Cg=new C,Pg=new It;class Mr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ad(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Cg}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Pg));const p=new Xl(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fh,Ta(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===ji?this._setSize(t.image.length===0?fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ia(t,!1,!1),n=Math.log2(t)-Tg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ia(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Ig());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){const o=Mr.lodToRoughness(a,n);if(a>n-Rg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Lg(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function Ig(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function Dg(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function Ng(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===ha||f===ua)if(t.has(u)){const g=t.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new ql(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===ha||f===ua,_=f===Ui||f===ji;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Mr(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const M=u.image;return g&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new Mr(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===ha?u.mapping=Ui:f===ua&&(u.mapping=ji),u}function c(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ug(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){const _=g.attributes;for(const p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(g){const _=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const M=_!==null?_.count:p.count-1,T=p.count>=65535?qu:Xu,w=new T(Math.ceil(M/3)*6,1),A=w.array;if(_!==null){const x=_.array;m=_.version;for(let y=0,L=0;y<M;y+=3){const R=x[y+0],F=x[y+1],z=x[y+2];A[L++]=R,A[L++]=F,A[L++]=F,A[L++]=z,A[L++]=z,A[L++]=R}}else{m=p.version;for(let x=0,y=0;x<M;x+=3){const L=x+0,R=x+1,F=x+2;A[y++]=L,A[y++]=R,A[y++]=R,A[y++]=F,A[y++]=F,A[y++]=L}}w.version=m;const b=r.get(g);b&&t.remove(b),r.set(g,w)}function u(g){const _=r.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Og(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,t,e){const n=new WeakMap,s=new Me;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let w=0;g===!0&&(w=1),_===!0&&(w=2),p===!0&&(w=3);let A=o.attributes.position.count*w,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const x=new Float32Array(A*b*4*d),y=new Gu(x,A,b,d);y.type=Ln,y.needsUpdate=!0;const L=w*4;for(let F=0;F<d;F++){const z=m[F],D=M[F],H=T[F],G=A*b*4*F;for(let tt=0;tt<z.count;tt++){const W=tt*L;g===!0&&(s.fromBufferAttribute(z,tt),x[G+W+0]=s.x,x[G+W+1]=s.y,x[G+W+2]=s.z,x[G+W+3]=0),_===!0&&(s.fromBufferAttribute(D,tt),x[G+W+4]=s.x,x[G+W+5]=s.y,x[G+W+6]=s.z,x[G+W+7]=0),p===!0&&(s.fromBufferAttribute(H,tt),x[G+W+8]=s.x,x[G+W+9]=s.y,x[G+W+10]=s.z,x[G+W+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new mt(A,b)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function kg(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Gg={[bu]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Eu]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Au]:"AGX_TONE_MAPPING",[Ru]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function Hg(i,t,e,n,s,r){const a=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Ae;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));const d=new Tp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Z(h,d),f=new sd(-1,1,1,-1,0,1);let g=null,_=null,p=!1,m,M=null,T=[],w=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let y=0;y<T.length;y++){const L=T[y];L.setSize&&L.setSize(b,x)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;const x=a.width,y=a.height;T.length>0&&o===null&&(o=new ni(x,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new ni(x,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Is(x,y),r===!0&&(l.format=ui,l.type=Ls)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){const F=T[R];F.setSize&&F.setSize(x,y),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(b,x){if(p||b.toneMapping===pi&&T.length===0)return!1;if(M=x,x!==null){const y=x.width,L=x.height;(a.width!==y||a.height!==L)&&this.setSize(y,L)}return w===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=pi,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=m,p=!0;const x=performance.now(),y=(x-A)/1e3;A=x;let L=a,R=o;for(let F=0;F<T.length;F++){const z=T[F];z.enabled!==!1&&(z.render(b,R,L,y),z.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,d.defines={},re.getTransfer(g)===me&&(d.defines.SRGB_TRANSFER="");const F=Gg[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const hd=new an,ud=new Is(1,1),dd=new Ju(1),fd=new Gu,pd=new kf,md=new Ku,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),_h=new Float32Array(4);function zs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),We(e,n)}}function $g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),We(e,n)}}function Zg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),We(e,n)}}function Kg(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function t1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function za(i){return i.version===0&&(i.compareFunction=zu,i.needsUpdate=!0),i}function s1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=za(ud):r=hd,e.setTexture2D(t||r,s)}function r1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function a1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=za(dd):r=md,e.setTextureCube(t||r,s)}function o1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function l1(i){switch(i){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return Qg;case 35669:case 35673:return jg;case 5125:return t1;case 36294:return e1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(i,t){i.uniform1fv(this.addr,t)}function h1(i,t){const e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function u1(i,t){const e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function d1(i,t){const e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function f1(i,t){const e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p1(i,t){const e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m1(i,t){const e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g1(i,t){i.uniform1iv(this.addr,t)}function x1(i,t){i.uniform2iv(this.addr,t)}function _1(i,t){i.uniform3iv(this.addr,t)}function v1(i,t){i.uniform4iv(this.addr,t)}function M1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function y1(i,t){i.uniform3uiv(this.addr,t)}function b1(i,t){i.uniform4uiv(this.addr,t)}function w1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=za(ud):a=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function E1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function T1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=za(dd):a=md;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function A1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function R1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return M1;case 36294:return S1;case 36295:return y1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}class C1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l1(e.type)}}class P1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R1(e.type)}}class L1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function vh(i,t){i.seq.push(t),i.map[t.id]=t}function I1(i,t,e){const n=i.name,s=n.length;for(So.lastIndex=0;;){const r=So.exec(n),a=So.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vh(e,l===void 0?new C1(o,i,t):new P1(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new L1(o),vh(e,d)),e=d}}}class ga{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);I1(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const D1=37297;let N1=0;function U1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Sh=new qt;function F1(i){re._getMatrix(Sh,re.workingColorSpace,i);const t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+U1(i.getShaderSource(t),o)}else return r}function O1(i,t){const e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const z1={[bu]:"Linear",[wu]:"Reinhard",[Eu]:"Cineon",[Tl]:"ACESFilmic",[Au]:"AgX",[Ru]:"Neutral",[Tu]:"Custom"};function B1(i,t){const e=z1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new C;function k1(){re.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function H1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rr(i){return i!==""}function bh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(W1,X1)}function X1(i,t){const e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xl(e)}const q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(q1,Y1)}function Y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const $1={[ca]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Z1(i){return $1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const K1={[ji]:"ENVMAP_MODE_REFRACTION"};function J1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Q1={[El]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function tx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Z1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J1(e),d=j1(e),u=G1(e),f=H1(r),g=s.createProgram();let _,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(_=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==pi?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,O1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=xl(a),a=bh(a,e),a=wh(a,e),o=xl(o),o=bh(o,e),o=wh(o,e),a=Eh(a),o=Eh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=m+_+a,T=m+p+o,w=Mh(s,s.VERTEX_SHADER,M),A=Mh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,w),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(A)||"",H=F.trim(),G=z.trim(),tt=D.trim();let W=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,A);else{const Y=yh(s,w,"vertex"),nt=yh(s,A,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+Y+`
`+nt)}else H!==""?Vt("WebGLProgram: Program Info Log:",H):(G===""||tt==="")&&(et=!1);et&&(R.diagnostics={runnable:W,programLog:H,vertexShader:{log:G,prefix:_},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(w),s.deleteShader(A),x=new ga(s,g),y=V1(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,D1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}let ex=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ix(t),e.set(t,n)),n}}class ix{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}}function sx(i){return i===ts||i===va||i===Ma}function rx(i,t,e,n,s,r){const a=new Hu,o=new nx,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,L,R,F,z){const D=R.fog,H=F.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||G,tt),et=u[x.type];let Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bt=nt!==void 0?nt.length:0;let Et=0;H.morphAttributes.position!==void 0&&(Et=1),H.morphAttributes.normal!==void 0&&(Et=2),H.morphAttributes.color!==void 0&&(Et=3);let ee,Q,Mt,At;if(et){const _t=jn[et];ee=_t.vertexShader,Q=_t.fragmentShader}else{ee=x.vertexShader,Q=x.fragmentShader;const _t=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,_t,Jt),Mt=_t.id,At=Jt.id}const zt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),$t=F.isInstancedMesh===!0,Ue=F.isBatchedMesh===!0,Bt=!!x.map,fe=!!x.matcap,Se=!!W,ne=Se&&W.isPMREMTexture===!0,Ze=!!x.aoMap,Re=!!x.lightMap,bn=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,In=!!x.displacementMap,Ke=!!x.emissiveMap,gn=!!x.metalnessMap,wn=!!x.roughnessMap,En=x.anisotropy>0,U=x.clearcoat>0,Tn=x.diffuseRoughness>0,be=x.dispersion>0,we=x.retroreflectivity>0,ut=x.iridescence>0,ke=x.sheen>0,kt=x.transmission>0,Xt=En&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,st=Tn&&!!x.diffuseRoughnessMap,j=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,dt=ke&&!!x.sheenColorMap,K=ke&&!!x.sheenRoughnessMap,J=!!x.specularMap,ct=!!x.specularColorMap,Tt=!!x.specularIntensityMap,P=kt&&!!x.transmissionMap,$=kt&&!!x.thicknessMap,rt=!!x.gradientMap,ot=!!x.alphaMap,gt=x.alphaTest>0,xt=!!x.alphaHash,Gt=!!x.extensions;let at=pi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(at=i.toneMapping);const Zt=ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Dt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:Q,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Ue,batchingColor:Ue&&F._colorsTexture!==null,instancing:$t,instancingColor:$t&&F.instanceColor!==null,instancingMorph:$t&&F.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:fe,envMap:Se,envMapMode:Se&&W.mapping,envMapPMREM:ne,envMapMaxLod:ne?Zt.length-1:null,envMapSize:ne?Zt[0].width:null,aoMap:Ze,lightMap:Re,bumpMap:bn,normalMap:ye,displacementMap:In,emissiveMap:Ke,normalMapObjectSpace:ye&&x.normalMapType===cf,normalMapTangentSpace:ye&&x.normalMapType===Sa,packedNormalMap:ye&&x.normalMapType===Sa&&sx(x.normalMap.format),metalnessMap:gn,roughnessMap:wn,anisotropy:En,anisotropyMap:Xt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Tn,diffuseRoughnessMap:st,dispersion:be,retroreflection:we,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:ke,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:J,specularColorMap:ct,specularIntensityMap:Tt,transmission:kt,transmissionMap:P,thicknessMap:$,gradientMap:rt,opaque:x.transparent===!1&&x.blending===or&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:gt,alphaHash:xt,combine:x.combine,mapUv:Bt&&f(x.map.channel),aoMapUv:Ze&&f(x.aoMap.channel),lightMapUv:Re&&f(x.lightMap.channel),bumpMapUv:bn&&f(x.bumpMap.channel),normalMapUv:ye&&f(x.normalMap.channel),displacementMapUv:In&&f(x.displacementMap.channel),emissiveMapUv:Ke&&f(x.emissiveMap.channel),metalnessMapUv:gn&&f(x.metalnessMap.channel),roughnessMapUv:wn&&f(x.roughnessMap.channel),anisotropyMapUv:Xt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:Tt&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ye||En),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Bt||ot),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Et,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:Ke&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function _(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){const y=u[x.type];let L;if(y){const R=jn[y];L=bp.clone(R.uniforms)}else L=x.uniforms;return L}function T(x,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new tx(i,y,x,s),l.push(L),h.set(y,L)),L}function w(x){if(--x.usedTimes===0){const y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:b}}function ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=p,M.group=m),t++,M}function c(u,f,g,_,p,m,M){M.reversedDepth===!0&&(p=-p);const T=o(u,f,g,_,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(u,f,g,_,p,m){const M=o(u,f,g,_,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||ox),n.length>1&&n.sort(f||Ah),s.length>1&&s.sort(f||Ah)}function d(){for(let u=t,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function lx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Rh,i.set(n,[a])):s>=r.length?(a=new Rh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new It};break;case"SpotLight":e={position:new C,direction:new C,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ux=0;function dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fx(i){const t=new cx,e=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new de,a=new de;function o(l){let h=0,d=0,u=0,f=0,g=0,_=0,p=0,m=0,M=0,T=0,w=0,A=0,b=0,x=0,y=0,L=0;l.sort(dx);for(let F=0,z=l.length;F<z;F++){const D=l[F],H=D.color,G=D.intensity,tt=D.distance;let W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ts?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*G,d+=H.g*G,u+=H.b*G;else if(D.isSunLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=W;const bt=Y.getViewportCount();for(let Et=0;Et<bt;Et++)n.sunShadowMatrix[_+Et]=Y.getMatrix(Et),n.sunShadowCascade[_+Et]=Y._cascadeData[Et];_+=bt,g++}n.sun[f]=et,f++}else if(D.isDirectionalLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=et,p++}else if(D.isSpotLight){const et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(H).multiplyScalar(G),et.distance=tt,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[M]=et;const Y=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,Y.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[M]=Y.matrix,D.castShadow){const nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,n.spotShadow[M]=nt,n.spotShadowMap[M]=W,x++}M++}else if(D.isRectAreaLight){const et=t.get(D);et.color.copy(H).multiplyScalar(G),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=et,T++}else if(D.isPointLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){const Y=D.shadow,nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=et,m++}else if(D.isHemisphereLight){const et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(G),et.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[w]=et,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=y,n.version=ux++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0,p=0;const m=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){const w=l[M];if(w.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),d++}else if(w.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(w.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(w.isRectAreaLight){const A=n.rectArea[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Ch(i){const t=new fx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function px(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ch(i),t.set(s,[o])):r>=a.length?(o=new Ch(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`,xx=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],_x=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Ph=new de,Qs=new C,yo=new C;function vx(i,t,e){let n=new _r;const s=new mt,r=new mt,a=new Me,o=new Ap,c=new Rp,l={},h=e.maxTextureSize,d={[Qi]:rn,[rn]:Qi,[Qe]:Qe},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Z(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let m=this.type;this.render=function(b,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Mu&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Rs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=m!==this.type;D&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=b.length;H<G;H++){const tt=b[H],W=tt.shadow;if(W===void 0){Vt("WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const et=W.getFrameExtents();s.multiply(et),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,W.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sr){if(tt.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ni(s.x,s.y,{format:ts,type:si,minFilter:fn,magFilter:fn,generateMipmaps:!1}),W.map.texture.name=tt.name+".shadowMap",W.map.depthTexture=new Is(s.x,s.y,Ln),W.map.depthTexture.name=tt.name+".shadowMapDepth",W.map.depthTexture.format=gi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Le,W.map.depthTexture.magFilter=Le}else tt.isPointLight?(W.map=new ql(s.x),W.map.depthTexture=new Ju(s.x,ii)):(W.map=new ni(s.x,s.y),W.map.depthTexture=new Is(s.x,s.y,ii)),W.map.depthTexture.name=tt.name+".shadowMap",W.map.depthTexture.format=gi,this.type===ca?(W.map.depthTexture.compareFunction=Y?Ou:Fu,W.map.depthTexture.minFilter=fn,W.map.depthTexture.magFilter=fn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Le,W.map.depthTexture.magFilter=Le);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();tt.isPointLight!==!0&&W.updateMatrices(tt,y);const bt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:y.layers;for(let Et=0;Et<nt;Et++){const ee=W.getCamera(Et);if(tt.isPointLight){const Q=W.camera,Mt=W.matrix,At=tt.distance||Q.far;At!==Q.far&&(Q.far=At,Q.updateProjectionMatrix()),Qs.setFromMatrixPosition(tt.matrixWorld),Q.position.copy(Qs),yo.copy(Q.position),yo.add(xx[Et]),Q.up.copy(_x[Et]),Q.lookAt(yo),Q.updateMatrixWorld(),Mt.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Ph.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ph,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(W.map),i.clear());const Q=W.getViewport(Et);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),z.viewport(a)}n=W.getFrustum(Et),w(x,y,ee,tt,bt,this.type)}W.isPointLightShadow!==!0&&this.type===sr&&M(W,y),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,F)};function M(b,x){const y=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ni(s.x,s.y,{format:ts,type:si}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(b,x,y,L){let R=null;const F=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)R=F;else if(R=y.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const z=R.uuid,D=x.uuid;let H=l[z];H===void 0&&(H={},l[z]=H);let G=H[D];G===void 0&&(G=R.clone(),H[D]=G,x.addEventListener("dispose",A)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,L===sr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const z=i.properties.get(R);z.light=y}return R}function w(b,x,y,L,R,F){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const H=t.update(b),G=b.material;if(Array.isArray(G)){const tt=H.groups;for(let W=0,et=tt.length;W<et;W++){const Y=tt[W],nt=G[Y.materialIndex];if(nt&&nt.visible){const bt=T(b,nt,L,F);b.onBeforeShadow(i,b,x,y,H,bt,Y),i.renderBufferDirect(y,null,H,bt,b,Y),b.onAfterShadow(i,b,x,y,H,bt,Y)}}}else if(G.visible){const tt=T(b,G,L,F);b.onBeforeShadow(i,b,x,y,H,tt,null),i.renderBufferDirect(y,null,H,tt,b,null),b.onAfterShadow(i,b,x,y,H,tt,null)}}const D=b.children;for(let H=0,G=D.length;H<G;H++)w(D[H],x,y,L,R,F)}function A(b){b.target.removeEventListener("dispose",A);for(const y in l){const L=l[y],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Mx(i,t){function e(){let P=!1;const $=new Me;let rt=null;const ot=new Me(0,0,0,0);return{setMask:function(gt){rt!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),rt=gt)},setLocked:function(gt){P=gt},setClear:function(gt,xt,Gt,at,Zt){Zt===!0&&(gt*=at,xt*=at,Gt*=at),$.set(gt,xt,Gt,at),ot.equals($)===!1&&(i.clearColor(gt,xt,Gt,at),ot.copy($))},reset:function(){P=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,rt=null,ot=null,gt=null;return{setReversed:function(xt){if($!==xt){const Gt=t.get("EXT_clip_control");xt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),$=xt;const at=gt;gt=null,this.setClear(at)}},getReversed:function(){return $},setTest:function(xt){xt?St(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(xt){rt!==xt&&!P&&(i.depthMask(xt),rt=xt)},setFunc:function(xt){if($&&(xt=vf[xt]),ot!==xt){switch(xt){case Lo:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=xt}},setLocked:function(xt){P=xt},setClear:function(xt){gt!==xt&&(gt=xt,$&&(xt=1-xt),i.clearDepth(xt))},reset:function(){P=!1,rt=null,ot=null,gt=null,$=!1}}}function s(){let P=!1,$=null,rt=null,ot=null,gt=null,xt=null,Gt=null,at=null,Zt=null;return{setTest:function(Dt){P||(Dt?St(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Dt){$!==Dt&&!P&&(i.stencilMask(Dt),$=Dt)},setFunc:function(Dt,_t,Jt){(rt!==Dt||ot!==_t||gt!==Jt)&&(i.stencilFunc(Dt,_t,Jt),rt=Dt,ot=_t,gt=Jt)},setOp:function(Dt,_t,Jt){(xt!==Dt||Gt!==_t||at!==Jt)&&(i.stencilOp(Dt,_t,Jt),xt=Dt,Gt=_t,at=Jt)},setLocked:function(Dt){P=Dt},setClear:function(Dt){Zt!==Dt&&(i.clearStencil(Dt),Zt=Dt)},reset:function(){P=!1,$=null,rt=null,ot=null,gt=null,xt=null,Gt=null,at=null,Zt=null}}}const r=new e,a=new n,o=new s;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,T=null,w=null,A=null,b=null,x=null,y=new It(0,0,0),L=0,R=!1,F=null,z=null,D=null,H=null,G=null;const tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,et=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=et>=2);let nt=null,bt={};const Et=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Q=new Me().fromArray(Et),Mt=new Me().fromArray(ee);function At(P,$,rt,ot){const gt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(P,xt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<rt;Gt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D($+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return xt}const zt={};zt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(pr),ye(!1),In(_c),St(i.CULL_FACE),Re(Rs);function St(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function $t(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ue(P,$){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[P]===$?!1:(i.bindFramebuffer(P,$),u[P]=$,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function fe(P,$){let rt=g,ot=!1;if(P){rt=f.get($),rt===void 0&&(rt=[],f.set($,rt));const gt=P.textures;if(rt.length!==gt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Gt=gt.length;xt<Gt;xt++)rt[xt]=i.COLOR_ATTACHMENT0+xt;rt.length=gt.length,ot=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(rt)}function Se(P){return _!==P?(i.useProgram(P),_=P,!0):!1}const ne={[Ts]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};ne[Vd]=i.MIN,ne[Wd]=i.MAX;const Ze={[Xd]:i.ZERO,[qd]:i.ONE,[Yd]:i.SRC_COLOR,[Su]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[$d]:i.ONE_MINUS_SRC_COLOR,[yu]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(P,$,rt,ot,gt,xt,Gt,at,Zt,Dt){if(P===Rs){p===!0&&($t(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),P!==kd){if(P!==m||Dt!==R){if((M!==Ts||A!==Ts)&&(i.blendEquation(i.FUNC_ADD),M=Ts,A=Ts),Dt)switch(P){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",P);break}else switch(P){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",P);break}T=null,w=null,b=null,x=null,y.set(0,0,0),L=0,m=P,R=Dt}return}gt=gt||$,xt=xt||rt,Gt=Gt||ot,($!==M||gt!==A)&&(i.blendEquationSeparate(ne[$],ne[gt]),M=$,A=gt),(rt!==T||ot!==w||xt!==b||Gt!==x)&&(i.blendFuncSeparate(Ze[rt],Ze[ot],Ze[xt],Ze[Gt]),T=rt,w=ot,b=xt,x=Gt),(at.equals(y)===!1||Zt!==L)&&(i.blendColor(at.r,at.g,at.b,Zt),y.copy(at),L=Zt),m=P,R=!1}function bn(P,$){P.side===Qe?$t(i.CULL_FACE):St(i.CULL_FACE);let rt=P.side===rn;$&&(rt=!rt),ye(rt),P.blending===or&&P.transparent===!1?Re(Rs):Re(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),gn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function In(P){P!==zd?(St(i.CULL_FACE),P!==z&&(P===_c?i.cullFace(i.BACK):P===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),z=P}function Ke(P){P!==D&&(W&&i.lineWidth(P),D=P)}function gn(P,$,rt){P?(St(i.POLYGON_OFFSET_FILL),(H!==$||G!==rt)&&(H=$,G=rt,a.getReversed()&&($=-$,rt=-rt),i.polygonOffset($,rt))):$t(i.POLYGON_OFFSET_FILL)}function wn(P){P?St(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function En(P){P===void 0&&(P=i.TEXTURE0+tt-1),nt!==P&&(i.activeTexture(P),nt=P)}function U(P,$,rt){rt===void 0&&(nt===null?rt=i.TEXTURE0+tt-1:rt=nt);let ot=bt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},bt[rt]=ot),(ot.type!==P||ot.texture!==$)&&(nt!==rt&&(i.activeTexture(rt),nt=rt),i.bindTexture(P,$||zt[P]),ot.type=P,ot.texture=$)}function Tn(){const P=bt[nt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function ke(){try{i.texSubImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){le("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){le("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){le("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){le("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function lt(P,$){d[P]!==$&&(i.pixelStorei(P,$),d[P]=$)}function dt(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function K(P){Mt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Mt.copy(P))}function J(P,$){let rt=l.get($);rt===void 0&&(rt=new WeakMap,l.set($,rt));let ot=rt.get(P);ot===void 0&&(ot=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,ot,ot),rt.set(P,ot))}function ct(P,$,rt){const gt=l.get($).get(P);c[gt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,rt),c[gt]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,bt={},u={},c={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,T=null,w=null,A=null,b=null,x=null,y=new It(0,0,0),L=0,R=!1,F=null,z=null,D=null,H=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:$t,bindFramebuffer:Ue,getBoundFramebuffer:Bt,drawBuffers:fe,useProgram:Se,setBlending:Re,setMaterial:bn,setFlipSided:ye,setCullFace:In,setLineWidth:Ke,setPolygonOffset:gn,setScissorTest:wn,activeTexture:En,bindTexture:U,unbindTexture:Tn,compressedTexImage2D:be,compressedTexImage3D:we,texImage2D:B,texImage3D:st,pixelStorei:lt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:E,texStorage3D:v,texSubImage2D:ut,texSubImage3D:ke,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:dt,viewport:K,reset:Tt}}function Sx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return p?new OffscreenCanvas(E,v):wa("canvas")}function M(E,v,B){let st=1;const j=Xt(E);if((j.width>B||j.height>B)&&(st=B/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const lt=Math.floor(st*j.width),dt=Math.floor(st*j.height);u===void 0&&(u=m(lt,dt));const K=v?m(lt,dt):u;return K.width=lt,K.height=dt,K.getContext("2d").drawImage(E,0,0,lt,dt),Vt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+dt+")."),K}else return"data"in E&&Vt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,B,st,j,lt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8),B===i.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),B===i.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),v===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8),B===i.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),B===i.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),B===i.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){const J=lt?ba:re.getTransfer(j);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=J===me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),B===i.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(E,v){let B;return E?v===null||v===ii||v===Ls?B=i.DEPTH24_STENCIL8:v===Ln?B=i.DEPTH32F_STENCIL8:v===mr&&(B=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===Ls?B=i.DEPTH_COMPONENT24:v===Ln?B=i.DEPTH_COMPONENT32F:v===mr&&(B=i.DEPTH_COMPONENT16),B}function y(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Le&&E.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function L(E){const v=new WeakRef(E);n.get(E).__ref=v,g.add(v),_.register(E,v,v)}function R(E){const v=n.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function F(E){D(E.target)}function z(E){H(E.target)}function D(E){E.removeEventListener("dispose",F),R(E),tt(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function H(E){E.removeEventListener("dispose",z),R(E),et(E)}function G(){for(const E of g){const v=E.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):D(v))}g.clear(),d.clear()}function tt(E){const v=n.get(E);if(v.__webglInit===void 0)return;const B=E.source,st=f.get(B);if(st){const j=st[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(E),Object.keys(st).length===0&&f.delete(B)}n.remove(E)}function W(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const B=E.source,st=f.get(B);delete st[v.__cacheKey],a.memory.textures--}function et(E){const v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();const B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let lt=0;lt<v.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const st=E.textures;for(let j=0,lt=st.length;j<lt;j++){const dt=n.get(st[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(st[j])}n.remove(E)}let Y=0;function nt(){Y=0}function bt(){return Y}function Et(E){Y=E}function ee(){const E=Y;return E>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function Q(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Mt(E,v){const B=n.get(E);if(E.isVideoTexture&&ke(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){const st=E.image;if(st===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function At(E,v){const B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Re(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function zt(E,v){const B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Re(B,E,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function St(E,v){const B=n.get(E);if(E.version>0&&B.__version!==E.version){bn(B,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}const $t={[Wn]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Ue={[Le]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[of]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},Bt={[uf]:i.NEVER,[zu]:i.ALWAYS,[df]:i.LESS,[Fu]:i.LEQUAL,[ff]:i.EQUAL,[Ou]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function fe(E,v){let B=v.magFilter,st=v.minFilter;if(v.type===Ln&&v.format!==gi&&v.format!==ui&&t.has("OES_texture_float_linear")===!1&&((B!==Le||st!==Le&&st!==Wa)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Le,st=st!==Le&&st!==fn&&v.mipmaps.length>0?Wa:Le),i.texParameteri(E,i.TEXTURE_WRAP_S,$t[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,$t[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,$t[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ue[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ue[st]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Le||v.minFilter!==Sc&&v.minFilter!==Ps||v.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Se(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F),L(v));const st=v.source;let j=f.get(st);j===void 0&&(j={},f.set(st,j));const lt=Q(v);if(lt!==E.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[lt].usedTimes++;const dt=j[E.__cacheKey];dt!==void 0&&(j[E.__cacheKey].usedTimes--,dt.usedTimes===0&&W(v)),E.__cacheKey=lt,E.__webglTexture=j[lt].texture}return B}function ne(E,v,B){return Math.floor(Math.floor(E/B)/v)}function Ze(E,v,B,st){const lt=E.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,st,v.data);else{lt.sort((Tt,P)=>Tt.start-P.start);let dt=0;for(let Tt=1;Tt<lt.length;Tt++){const P=lt[dt],$=lt[Tt],rt=P.start+P.count,ot=ne($.start,v.width,4),gt=ne(P.start,v.width,4);$.start<=rt+1&&ot===gt&&ne($.start+$.count-1,v.width,4)===ot?P.count=Math.max(P.count,$.start+$.count-P.start):(++dt,lt[dt]=$)}lt.length=dt+1;const K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Tt=0,P=lt.length;Tt<P;Tt++){const $=lt[Tt],rt=Math.floor($.start/4),ot=Math.ceil($.count/4),gt=rt%v.width,xt=Math.floor(rt/v.width),Gt=ot,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,gt,xt,Gt,at,B,st,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Re(E,v,B){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);const j=Se(E,v),lt=v.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+B);const dt=n.get(lt);if(lt.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const at=re.getPrimaries(re.workingColorSpace),Zt=v.colorSpace===Ci?null:re.getPrimaries(v.colorSpace),Dt=v.colorSpace===Ci||at===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,s.maxTextureSize);J=kt(v,J);const ct=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type);let P=b(v.internalFormat,ct,Tt,v.normalized,v.colorSpace,v.isVideoTexture);fe(st,v);let $;const rt=v.mipmaps,ot=v.isVideoTexture!==!0,gt=dt.__version===void 0||j===!0,xt=lt.dataReady,Gt=y(v,J);if(v.isDepthTexture)P=x(v.format===ui,v.type),gt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ct,Tt,null));else if(v.isDataTexture)if(rt.length>0){ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,rt[0].width,rt[0].height);for(let at=0,Zt=rt.length;at<Zt;at++)$=rt[at],ot?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,ct,Tt,$.data):e.texImage2D(i.TEXTURE_2D,at,P,$.width,$.height,0,ct,Tt,$.data);v.generateMipmaps=!1}else ot?(gt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,J.width,J.height),xt&&Ze(v,J,ct,Tt)):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ct,Tt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,rt[0].width,rt[0].height,J.depth);for(let at=0,Zt=rt.length;at<Zt;at++)if($=rt[at],v.format!==ei)if(ct!==null)if(ot){if(xt)if(v.layerUpdates.size>0){const Dt=ch($.width,$.height,v.format,v.type);for(const _t of v.layerUpdates){const Jt=$.data.subarray(_t*Dt/$.data.BYTES_PER_ELEMENT,(_t+1)*Dt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,_t,$.width,$.height,1,ct,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,J.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,P,$.width,$.height,J.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,J.depth,ct,Tt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,P,$.width,$.height,J.depth,0,ct,Tt,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,rt[0].width,rt[0].height);for(let at=0,Zt=rt.length;at<Zt;at++)$=rt[at],v.format!==ei?ct!==null?ot?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,at,P,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,ct,Tt,$.data):e.texImage2D(i.TEXTURE_2D,at,P,$.width,$.height,0,ct,Tt,$.data)}else if(v.isDataArrayTexture)if(ot){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,J.width,J.height,J.depth),xt)if(v.layerUpdates.size>0){const at=ch(J.width,J.height,v.format,v.type);for(const Zt of v.layerUpdates){const Dt=J.data.subarray(Zt*at/J.data.BYTES_PER_ELEMENT,(Zt+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,J.width,J.height,1,ct,Tt,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,Tt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ct,Tt,J.data);else if(v.isData3DTexture)ot?(gt&&e.texStorage3D(i.TEXTURE_3D,Gt,P,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,Tt,J.data)):e.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ct,Tt,J.data);else if(v.isFramebufferTexture){if(gt)if(ot)e.texStorage2D(i.TEXTURE_2D,Gt,P,J.width,J.height);else{let at=J.width,Zt=J.height;for(let Dt=0;Dt<Gt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,P,at,Zt,0,ct,Tt,null),at>>=1,Zt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),d.add(v),at.onpaint=Jt=>{const Fe=Jt.changedElements;for(const Dn of d)Fe.includes(Dn.image)&&(Dn.needsUpdate=!0)},at.requestPaint();return}let Zt;try{Zt=at.getElementImageDefaultSize(J)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;at.requestPaint();return}const Dt=Math.ceil(Zt.width),_t=Math.ceil(Zt.height);if(Dt===0||_t===0)return;(gt||E.__width!==Dt||E.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Dt,E.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Dt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&gt){const at=Xt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,P,at.width,at.height)}for(let at=0,Zt=rt.length;at<Zt;at++)$=rt[at],ot?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ct,Tt,$):e.texImage2D(i.TEXTURE_2D,at,P,ct,Tt,$);v.generateMipmaps=!1}else if(ot){if(gt){const at=Xt(J);e.texStorage2D(i.TEXTURE_2D,Gt,P,at.width,at.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Tt,J)}else e.texImage2D(i.TEXTURE_2D,0,P,ct,Tt,J);T(v)&&v.mipmapsAutoUpdate===!0&&w(st),dt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function bn(E,v,B){if(v.image.length!==6)return;const st=Se(E,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);const lt=n.get(j);if(j.version!==lt.__version||st===!0){e.activeTexture(i.TEXTURE0+B);const dt=re.getPrimaries(re.workingColorSpace),K=v.colorSpace===Ci?null:re.getPrimaries(v.colorSpace),J=v.colorSpace===Ci||dt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ct=v.isCompressedTexture||v.image[0].isCompressedTexture,Tt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let _t=0;_t<6;_t++)!ct&&!Tt?P[_t]=M(v.image[_t],!0,s.maxCubemapSize):P[_t]=Tt?v.image[_t].image:v.image[_t],P[_t]=kt(v,P[_t]);const $=P[0],rt=r.convert(v.format,v.colorSpace),ot=r.convert(v.type);let gt=b(v.internalFormat,rt,ot,v.normalized,v.colorSpace);const xt=v.isVideoTexture!==!0,Gt=lt.__version===void 0||st===!0,at=j.dataReady;let Zt=y(v,$);fe(i.TEXTURE_CUBE_MAP,v);let Dt;if(v.isDepthTexture){if(gt=x(v.format===ui,v.type),Gt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,$.width,$.height,0,rt,ot,null)}else if(ct){xt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,gt,$.width,$.height);for(let _t=0;_t<6;_t++){Dt=P[_t].mipmaps;for(let Jt=0;Jt<Dt.length;Jt++){const Fe=Dt[Jt];v.format!==ei?rt!==null?xt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Fe.width,Fe.height,rt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,gt,Fe.width,Fe.height,0,Fe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Fe.width,Fe.height,rt,ot,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,gt,Fe.width,Fe.height,0,rt,ot,Fe.data)}}}else{if(Dt=v.mipmaps,xt&&Gt){Dt.length>0&&Zt++;const _t=Xt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Tt){xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,P[_t].width,P[_t].height,rt,ot,P[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,P[_t].width,P[_t].height,0,rt,ot,P[_t].data);for(let Jt=0;Jt<Dt.length;Jt++){const Dn=Dt[Jt].image[_t].image;xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,Dn.width,Dn.height,rt,ot,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,gt,Dn.width,Dn.height,0,rt,ot,Dn.data)}}else{xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,rt,ot,P[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,rt,ot,P[_t]);for(let Jt=0;Jt<Dt.length;Jt++){const Fe=Dt[Jt];xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,rt,ot,Fe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,gt,rt,ot,Fe.image[_t])}}}T(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),lt.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ye(E,v,B,st,j,lt){const dt=r.convert(B.format,B.colorSpace),K=r.convert(B.type),J=b(B.internalFormat,dt,K,B.normalized,B.colorSpace),ct=n.get(v),Tt=n.get(B);if(Tt.__renderTarget=v,!ct.__hasExternalTextures){const P=Math.max(1,v.width>>lt),$=Math.max(1,v.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,J,P,$,v.depth,0,dt,K,null):e.texImage2D(j,lt,J,P,$,0,dt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,Tt.__webglTexture,0,we(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,j,Tt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const st=v.depthTexture,j=st&&st.isDepthTexture?st.type:null,lt=x(v.stencilBuffer,j),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),lt,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,E)}else{const st=v.textures;for(let j=0;j<st.length;j++){const lt=st[j],dt=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),J=b(lt.internalFormat,dt,K,lt.normalized,lt.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),J,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(E,v,B){const st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(v.depthTexture);j.__renderTarget=v;const lt=st?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),st?St(v.depthTexture,0):Mt(v.depthTexture,0);const dt=j.__webglTexture,K=we(v),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ct=v.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===gi)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(v.depthTexture.format===ui)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(E){const v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const st=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=st}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)Ke(v.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?Ke(v.__webglFramebuffer[0],E,0):Ke(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),In(v.__webglDepthbuffer[st],E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),In(v.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(E,v,B){const st=n.get(E);v!==void 0&&ye(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gn(E)}function En(E){const v=E.texture,B=n.get(E),st=n.get(v);E.addEventListener("dispose",z),L(E);const j=E.textures,lt=E.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[K][J]=i.createFramebuffer()}else B.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)B.__webglFramebuffer[K]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(dt)for(let K=0,J=j.length;K<J;K++){const ct=n.get(j[K]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ut(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const J=j[K];B.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const ct=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),P=b(J.internalFormat,ct,Tt,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),$=we(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,B.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),In(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),fe(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ye(B.__webglFramebuffer[K][J],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ye(B.__webglFramebuffer[K],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let K=0,J=j.length;K<J;K++){const ct=j[K],Tt=n.get(ct);let P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Tt.__webglTexture),fe(P,ct),ye(B.__webglFramebuffer,E,ct,i.COLOR_ATTACHMENT0+K,P,0),T(ct)&&w(P)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),fe(K,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ye(B.__webglFramebuffer[J],E,v,i.COLOR_ATTACHMENT0,K,J);else ye(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,K,0);T(v)?w(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&gn(E)}function U(E){const v=E.textures;for(let B=0,st=v.length;B<st;B++){const j=v[B];if(T(j)&&j.mipmapsAutoUpdate===!0){const lt=A(E),dt=n.get(j).__webglTexture;e.bindTexture(lt,dt),w(lt),e.unbindTexture()}}}const Tn=[];function be(E){if(E.samples>0){if(ut(E)===!1){const v=E.textures,B=E.width,st=E.height;let j=i.COLOR_BUFFER_BIT;const lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(E),K=v.length>1;if(K)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);const Tt=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,B,st,0,0,B,st,j,i.NEAREST),c===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Tn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);const Tt=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function we(E){return Math.min(s.maxSamples,E.samples)}function ut(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ke(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function kt(E,v){const B=E.colorSpace,st=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==ya&&B!==Ci&&(re.getTransfer(B)===me?(st!==ei||j!==yn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",B)),v}function Xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=nt,this.getTextureUnits=bt,this.setTextureUnits=Et,this.setTexture2D=Mt,this.setTexture2DArray=At,this.setTexture3D=zt,this.setTextureCube=St,this.rebindTextures=wn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ut,this.dispose=G}function yx(i,t){function e(n,s=Ci){let r;const a=re.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return i.BYTE;if(n===Lu)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Uu)return i.RGB;if(n===ei)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===Go||n===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===va||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Wo)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zo||n===Ko||n===Jo||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===fl||n===Ma||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`;class Ex{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Qu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:bx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tx extends ns{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new Ex,m={},M=e.getContextAttributes();let T=null,w=null;const A=[],b=[],x=new mt;let y=null,L=null;const R=new Pn;R.viewport=new Me;const F=new Pn;F.viewport=new Me;const z=[R,F],D=new Np;let H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Mt=A[Q];return Mt===void 0&&(Mt=new ja,A[Q]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Mt=A[Q];return Mt===void 0&&(Mt=new ja,A[Q]=Mt),Mt.getGripSpace()},this.getHand=function(Q){let Mt=A[Q];return Mt===void 0&&(Mt=new ja,A[Q]=Mt),Mt.getHandSpace()};function tt(Q){const Mt=b.indexOf(Q.inputSource);if(Mt===-1)return;const At=A[Mt];At!==void 0&&(At.update(Q.inputSource,Q.frame,l||a),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let Q=0;Q<A.length;Q++){const Mt=b[Q];Mt!==null&&(b[Q]=null,A[Q].disconnect(Mt))}H=null,G=null,p.reset();for(const Q in m)delete m[Q];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,w=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,zt=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?ui:gi,zt=M.stencil?Ls:ii);const $t={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new ni(u.textureWidth,u.textureHeight,{format:ei,type:yn,depthTexture:new Is(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ni(f.framebufferWidth,f.framebufferHeight,{format:ei,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(Q){for(let Mt=0;Mt<Q.removed.length;Mt++){const At=Q.removed[Mt],zt=b.indexOf(At);zt>=0&&(b[zt]=null,A[zt].disconnect(At))}for(let Mt=0;Mt<Q.added.length;Mt++){const At=Q.added[Mt];let zt=b.indexOf(At);if(zt===-1){for(let $t=0;$t<A.length;$t++)if($t>=b.length){b.push(At),zt=$t;break}else if(b[$t]===null){b[$t]=At,zt=$t;break}if(zt===-1)break}const St=A[zt];St&&St.connect(At)}}function Y(Q,Mt){Mt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Mt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Mt=Q.near,At=Q.far;p.texture!==null&&(p.depthNear>0&&(Mt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),D.near=F.near=R.near=Mt,D.far=F.far=R.far=At,(H!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,G=D.far),D.layers.mask=Q.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;const zt=Q.parent,St=D.cameras;Y(D,zt);for(let $t=0;$t<St.length;$t++)Y(St[$t],zt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),nt(Q,D,zt)};function nt(Q,Mt,At){At===null?Q.matrix.copy(Mt.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Mt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Mt.projectionMatrix),Q.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=xr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Q){return m[Q]};let bt=null;function Et(Q,Mt){if(h=Mt.getViewerPose(l||a),g=Mt,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let zt=!1;At.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let Bt=0;Bt<At.length;Bt++){const fe=At[Bt];let Se=null;if(f!==null)Se=f.getViewport(fe);else{const Ze=d.getViewSubImage(u,fe);Se=Ze.viewport,Bt===0&&(t.setRenderTargetTextures(w,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(w))}let ne=z[Bt];ne===void 0&&(ne=new Pn,ne.layers.enable(Bt),ne.viewport=new Me,z[Bt]=ne),ne.matrix.fromArray(fe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(fe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Se.x,Se.y,Se.width,Se.height),Bt===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(ne)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Bt=d.getDepthInformation(At[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<At.length;Bt++){const fe=At[Bt].camera;if(fe){let Se=m[fe];Se||(Se=new Qu,m[fe]=Se);const ne=d.getCameraImage(fe);Se.sourceTexture=ne}}}}for(let At=0;At<A.length;At++){const zt=b[At],St=A[At];zt!==null&&St!==void 0&&St.update(zt,Mt,l||a)}bt&&bt(Q,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}const ee=new rd;ee.setAnimationLoop(Et),this.setAnimationLoop=function(Q){bt=Q},this.dispose=function(){}}}const Ax=new de,gd=new qt;gd.set(-1,0,0,0,1,0,0,0,1);function Rx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ed(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,T,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,M,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),T=M.envMap,w=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,t,e,n){let s={},r={};function a(M,T){const w=T.program;n.uniformBlockBinding(M,w,s[M.id])}function o(M,T){let w=s[M.id];w===void 0&&(g(M),w=c(M),s[M.id]=w,M.addEventListener("dispose",p));const A=T.program;n.updateUBOMapping(M,A);const b=t.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){const T=i.createBuffer(),w=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){const T=s[M.id],w=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=w.length;b<x;b++){const y=w[b];if(Array.isArray(y))for(let L=0,R=y.length;L<R;L++)h(y[L],b,L,A);else h(y,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,w,A){if(u(M,T,w,A)===!0){const b=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let L=0;L<x.length;L++){const R=x[L],F=_(R,!0);d(R,M.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,T,w){typeof M=="number"||typeof M=="boolean"?T[w]=M:M.isMatrix3?(T[w]=M.elements[0],T[w+1]=M.elements[1],T[w+2]=M.elements[2],T[w+3]=0,T[w+4]=M.elements[3],T[w+5]=M.elements[4],T[w+6]=M.elements[5],T[w+7]=0,T[w+8]=M.elements[6],T[w+9]=M.elements[7],T[w+10]=M.elements[8],T[w+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-w),w):M.toArray(T,w)}function u(M,T,w,A){const b=M.value,x=T+"_"+w;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);const y=A[x];let L=!1;for(let R=0;R<b.length;R++)f(b[R],y,R)===!0&&(L=!0);return L}return f(b,A,x)}function f(M,T,w){if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{const A=T[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function g(M){const T=M.uniforms;let w=0;const A=16;for(let x=0,y=T.length;x<y;x++){const L=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,F=L.length;R<F;R++){const z=L[R],D=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(T[x])||Array.isArray(z.value);let G=w;for(let W=0,et=D.length;W<et;W++){const Y=D[W],nt=_(Y,H),bt=w%A,Et=bt%nt.boundary,ee=bt+Et;w+=Et,ee!==0&&A-ee<nt.storage&&(w+=A-ee),W===0&&(G=w),w+=nt.storage}const tt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new tt((w-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}const b=w%A;return b>0&&(w+=A-b),M.__size=w,M.__cache={},this}function _(M,T){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(M){const T=M.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}const Px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Kn=null;function Lx(){return Kn===null&&(Kn=new $u(Px,16,16,ts,si),Kn.name="DFG_LUT",Kn.minFilter=fn,Kn.magFilter=fn,Kn.wrapS=Bn,Kn.wrapT=Bn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}class Ix{constructor(t={}){const{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,p=new Set([Dl,Il,Ll]),m=new Set([yn,ii,mr,Ls,Rl,Cl]),M=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const x=[],y=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1,z=null,D=null,H=null,G=null;this._outputColorSpace=Ne;let tt=0,W=0,et=null,Y=-1,nt=null;const bt=new Me,Et=new Me;let ee=null;const Q=new It(0);let Mt=0,At=e.width,zt=e.height,St=1,$t=null,Ue=null;const Bt=new Me(0,0,At,zt),fe=new Me(0,0,At,zt);let Se=!1;const ne=new _r,Ze=new kl;let Re=!1,bn=!1;const ye=new de,In=new C,Ke=new Me,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wn=!1;function En(){return et===null?St:1}let U=n;function Tn(S,I){return e.getContext(S,I)}let be,we,ut,ke,kt,Xt,E,v,B,st,j,lt,dt,K,J,ct,Tt,P,$,rt,ot,gt,xt;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){const I="webgl2";if(U=Tn(I,S),U===null)throw Tn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(S){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),le("WebGLRenderer: "+S.message),S}function Gt(){be=new Ug(U),be.init(),ot=new yx(U,be),we=new wg(U,be,t,ot),ut=new Mx(U,be),we.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),D=U.createFramebuffer(),H=U.createFramebuffer(),G=U.createFramebuffer(),ke=new zg(U),kt=new ax,Xt=new Sx(U,be,ut,kt,we,ot,ke),E=new Ng(R),v=new Fp(U),gt=new yg(U,v),B=new Fg(U,v,ke,gt),st=new kg(U,B,v,gt,ke),P=new Bg(U,we,Xt),J=new Eg(kt),j=new rx(R,E,be,we,gt,J),lt=new Rx(R,kt),dt=new lx,K=new px(be),Tt=new Sg(R,E,ut,st,g,c),ct=new vx(R,st,we),xt=new Cx(U,ke,we,ut),$=new bg(U,be,ke),rt=new Og(U,be,ke),ke.programs=j.programs,R.capabilities=we,R.extensions=be,R.properties=kt,R.renderLists=dt,R.shadowMap=ct,R.state=ut,R.info=ke}_!==yn&&(L=new Hg(_,e.width,e.height,o,s,r));const at=new Tx(R,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(S){S===void 0||S===St||(St=S,this.setSize(At,zt,!1))},this.getSize=function(S){return S.set(At,zt)},this.setSize=function(S,I,X=!0){if(at.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=S,zt=I,e.width=Math.floor(S*St),e.height=Math.floor(I*St),X===!0&&(e.style.width=S+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(At*St,zt*St).floor()},this.setDrawingBufferSize=function(S,I,X){At=S,zt=I,St=X,e.width=Math.floor(S*X),e.height=Math.floor(I*X),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(_===yn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(bt)},this.getViewport=function(S){return S.copy(Bt)},this.setViewport=function(S,I,X,k){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,I,X,k),ut.viewport(bt.copy(Bt).multiplyScalar(En()).round())},this.getScissor=function(S){return S.copy(fe)},this.setScissor=function(S,I,X,k){S.isVector4?fe.set(S.x,S.y,S.z,S.w):fe.set(S,I,X,k),ut.scissor(Et.copy(fe).multiplyScalar(En()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(S){ut.setScissorTest(Se=S)},this.setOpaqueSort=function(S){$t=S},this.setTransparentSort=function(S){Ue=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,X=!0){let k=0;if(S){let V=!1;if(et!==null){const ft=et.texture.format;V=p.has(ft)}if(V){const ft=et.texture.type,Rt=m.has(ft),pt=Tt.getClearColor(),yt=Tt.getClearAlpha(),Ft=pt.r,Wt=pt.g,ie=pt.b;Rt?(M[0]=Ft,M[1]=Wt,M[2]=ie,M[3]=yt,U.clearBufferuiv(U.COLOR,0,M)):(T[0]=Ft,T[1]=Wt,T[2]=ie,T[3]=yt,U.clearBufferiv(U.COLOR,0,T))}else k|=U.COLOR_BUFFER_BIT}I&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L!==null&&L.dispose(),Tt.dispose(),dt.dispose(),K.dispose(),Xt.dispose(),kt.dispose(),E.dispose(),st.dispose(),B.dispose(),gt.dispose(),xt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",rc),at.removeEventListener("sessionend",ac),Bi.stop()};function Zt(S){S.preventDefault(),Ea("WebGLRenderer: Context Lost."),F=!0}function Dt(){Ea("WebGLRenderer: Context Restored."),F=!1;const S=ke.autoReset,I=ct.enabled,X=ct.autoUpdate,k=ct.needsUpdate,V=ct.type;Gt(),ke.autoReset=S,ct.enabled=I,ct.autoUpdate=X,ct.needsUpdate=k,ct.type=V}function _t(S){le("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){const I=S.target;I.removeEventListener("dispose",Jt),Fe(I)}function Fe(S){Dn(S),kt.remove(S)}function Dn(S){const I=kt.get(S).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,X,k,V,ft){I===null&&(I=gn);const Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Pd(S,I,X,k,V);ut.setMaterial(k,Rt);let yt=X.index,Ft=1;if(k.wireframe===!0){if(yt=B.getWireframeAttribute(X),yt===void 0)return;Ft=2}const Wt=X.drawRange,ie=X.attributes.position;let Lt=Wt.start*Ft,jt=(Wt.start+Wt.count)*Ft;ft!==null&&(Lt=Math.max(Lt,ft.start*Ft),jt=Math.min(jt,(ft.start+ft.count)*Ft)),yt!==null?(Lt=Math.max(Lt,0),jt=Math.min(jt,yt.count)):ie!=null&&(Lt=Math.max(Lt,0),jt=Math.min(jt,ie.count));const Ce=jt-Lt;if(Ce<0||Ce===1/0)return;gt.setup(V,k,pt,X,yt);let _e,xe=$;if(yt!==null&&(_e=v.get(yt),xe=rt,xe.setIndex(_e)),V.isMesh)k.wireframe===!0?(ut.setLineWidth(k.wireframeLinewidth*En()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(V.isLine){let tn=k.linewidth;tn===void 0&&(tn=1),ut.setLineWidth(tn*En()),V.isLineSegments?xe.setMode(U.LINES):V.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else V.isPoints?xe.setMode(U.POINTS):V.isSprite&&xe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(be.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const tn=V._multiDrawStarts,Ct=V._multiDrawCounts,ln=V._multiDrawCount,ce=yt?v.get(yt).bytesPerElement:1,ki=kt.get(k).currentProgram.getUniforms();for(let en=0;en<ln;en++)ki.setValue(U,"_gl_DrawID",en),xe.render(tn[en]/ce,Ct[en])}else if(V.isInstancedMesh)xe.renderInstances(Lt,Ce,V.count);else if(X.isInstancedBufferGeometry){const tn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,tn);xe.renderInstances(Lt,Ce,Ct)}else xe.render(Lt,Ce)};function sc(S,I,X,k){z!==null&&S.isNodeMaterial&&z.setObject(k,S),Re===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===Qe&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,ks(S,I,k),S.side=Qi,S.needsUpdate=!0,ks(S,I,k),S.side=Qe):ks(S,I,k)}this.compile=function(S,I,X=null){X===null&&(X=S),z!==null&&z.renderStart(S,I,X),b=K.get(X),b.init(I),y.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),bn=this.localClippingEnabled,Re=J.init(this.clippingPlanes,bn),Re===!0&&J.setGlobalState(this.clippingPlanes,I),z!==null&&ct.render(b.state.shadowsArray,X,I);const k=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ft=V.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){const pt=ft[Rt];sc(pt,X,I,V),k.add(pt)}else sc(ft,X,I,V),k.add(ft)}),b=y.pop(),z!==null&&z.renderEnd(),k},this.compileAsync=function(S,I,X=null){const k=this.compile(S,I,X);return new Promise(V=>{function ft(){if(k.forEach(function(Rt){const yt=kt.get(Rt).currentProgram;(yt===void 0||yt.isReady())&&k.delete(Rt)}),k.size===0){V(S);return}setTimeout(ft,10)}be.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ga=null;function Rd(S){Ga&&Ga(S)}function rc(){Bi.stop()}function ac(){Bi.start()}const Bi=new rd;Bi.setAnimationLoop(Rd),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(S){Ga=S,at.setAnimationLoop(S),S===null?Bi.stop():Bi.start()},at.addEventListener("sessionstart",rc),at.addEventListener("sessionend",ac),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(S,I);const X=at.enabled===!0&&at.isPresenting===!0,k=L!==null&&(et===null||X)&&L.begin(R,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,I,et),b=K.get(S,y.length),b.init(I),b.state.textureUnits=Xt.getTextureUnits(),y.push(b),ye.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ze.setFromArrayCamera(I):ne.setFromProjectionMatrix(ye,kn,I.reversedDepth),bn=this.localClippingEnabled,Re=J.init(this.clippingPlanes,bn),A=dt.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Rt=R.xr.getDepthSensingMesh();Rt!==null&&Ha(Rt,I,-1/0,R.sortObjects)}Ha(S,I,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort($t,Ue),wn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,wn&&Tt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Re===!0&&J.beginShadows();const V=b.state.shadowsArray;if(ct.render(V,S,I),Re===!0&&J.endShadows(),(k&&L.hasRenderPass())===!1){const Rt=A.opaque,pt=A.transmissive;if(b.setupLights(),I.isArrayCamera){const yt=I.cameras;if(pt.length>0)for(let Ft=0,Wt=yt.length;Ft<Wt;Ft++){const ie=yt[Ft];lc(Rt,pt,S,ie)}wn&&Tt.render(S);for(let Ft=0,Wt=yt.length;Ft<Wt;Ft++){const ie=yt[Ft];oc(A,S,ie,ie.viewport)}}else pt.length>0&&lc(Rt,pt,S,I),wn&&Tt.render(S),oc(A,S,I)}et!==null&&W===0&&(Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et)),k&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,I),gt.resetDefaultState(),Y=-1,nt=null,y.pop(),y.length>0?(b=y[y.length-1],Xt.setTextureUnits(b.state.textureUnits),Re===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,z!==null&&z.renderEnd()};function Ha(S,I,X,k){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){const Rt=I.isArrayCamera?Ze:ne;if(!S.frustumCulled||S.intersectsFrustum(Rt)){k&&Ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);const pt=st.update(S),yt=S.material;yt.visible&&A.push(S,pt,yt,X,Ke.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){const Rt=I.isArrayCamera?Ze:ne;if(!S.frustumCulled||S.intersectsFrustum(Rt)){const pt=st.update(S),yt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ke.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ke.copy(pt.boundingSphere.center)),Ke.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(yt)){const Ft=pt.groups;for(let Wt=0,ie=Ft.length;Wt<ie;Wt++){const Lt=Ft[Wt],jt=yt[Lt.materialIndex];jt&&jt.visible&&A.push(S,pt,jt,X,Ke.z,Lt,I)}}else yt.visible&&A.push(S,pt,yt,X,Ke.z,null,I)}}}const ft=S.children;for(let Rt=0,pt=ft.length;Rt<pt;Rt++)Ha(ft[Rt],I,X,k)}function oc(S,I,X,k){const{opaque:V,transmissive:ft,transparent:Rt}=S;b.setupLightsView(X),Re===!0&&J.setGlobalState(R.clippingPlanes,X),k&&ut.viewport(bt.copy(k)),V.length>0&&wr(V,I,X),ft.length>0&&wr(ft,I,X),Rt.length>0&&wr(Rt,I,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function lc(S,I,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){const Lt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new ni(1,1,{generateMipmaps:!0,type:Lt?si:yn,minFilter:Ps,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}const ft=b.state.transmissionRenderTarget[k.id],Rt=k.viewport||bt;ft.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);const pt=R.getRenderTarget(),yt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(Q),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),wn&&Tt.render(X);const Wt=R.toneMapping;R.toneMapping=pi;const ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),Re===!0&&J.setGlobalState(R.clippingPlanes,k),wr(S,X,k),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),be.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let jt=0,Ce=I.length;jt<Ce;jt++){const _e=I[jt],{object:xe,geometry:tn,material:Ct,group:ln}=_e;if(Ct.side===Qe&&xe.layers.test(k.layers)){const ce=Ct.side;Ct.side=rn,Ct.needsUpdate=!0,cc(xe,X,k,tn,Ct,ln),Ct.side=ce,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,yt,Ft),R.setClearColor(Q,Mt),ie!==void 0&&(k.viewport=ie),R.toneMapping=Wt}function wr(S,I,X){const k=I.isScene===!0?I.overrideMaterial:null;for(let V=0,ft=S.length;V<ft;V++){const Rt=S[V],{object:pt,geometry:yt,group:Ft}=Rt;let Wt=Rt.material;Wt.allowOverride===!0&&k!==null&&(Wt=k),pt.layers.test(X.layers)&&cc(pt,I,X,yt,Wt,Ft)}}function cc(S,I,X,k,V,ft){z!==null&&V.isNodeMaterial&&z.setObject(S,V),S.onBeforeRender(R,I,X,k,V,ft),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,I,X,k,S,ft),V.transparent===!0&&V.side===Qe&&V.forceSinglePass===!1?(V.side=rn,V.needsUpdate=!0,R.renderBufferDirect(X,I,k,V,S,ft),V.side=Qi,V.needsUpdate=!0,R.renderBufferDirect(X,I,k,V,S,ft),V.side=Qe):R.renderBufferDirect(X,I,k,V,S,ft),S.onAfterRender(R,I,X,k,V,ft)}function hc(S){let I=0;for(const X of S)X.texture!==null&&I++;return I}function ks(S,I,X){I.isScene!==!0&&(I=gn);const k=kt.get(S),V=b.state.lights,ft=b.state.shadowsArray,Rt=V.state.version,pt=j.getParameters(S,V.state,ft,I,X,b.state.lightProbeGridArray),yt=j.getProgramCacheKey(pt);let Ft=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;const Wt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=E.get(S.envMap||k.environment,Wt),k.envMapRotation=k.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",Jt),Ft=new Map,k.programs=Ft,k.programVariants=new Map);let ie=Ft.get(yt);if(ie!==void 0){if(k.currentProgram===ie&&k.lightsStateVersion===Rt)return dc(S,pt),ie}else pt.uniforms=j.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,X,pt),S.onBeforeCompile(pt,R),ie=j.acquireProgram(pt,yt),Ft.set(yt,ie),k.uniforms=pt.uniforms;const Lt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=J.uniform),dc(S,pt),k.needsLights=Id(S),k.lightsStateVersion=Rt,k.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=hc(b.state.lightProbeGridArray),k.currentProgram=ie,k.uniformsList=null,ie}function Cd(S,I,X,k,V){const ft=kt.get(S),Rt=ft.currentProgram.id+","+k+","+V;let pt=ft.programVariants.get(Rt);return pt===void 0?(pt=ks(S,I,X),ft.programVariants.set(Rt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=k,ft.toneMapping=V),pt}function uc(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=ga.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function dc(S,I){const X=kt.get(S);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Pd(S,I,X,k,V){I.isScene!==!0&&(I=gn),Xt.resetTextureUnits();const ft=I.fog,Rt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,pt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:re.workingColorSpace,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ft=E.get(k.envMap||Rt,yt),Wt=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,Ce=!!X.morphAttributes.color;let _e=pi;k.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_e=R.toneMapping);const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,tn=xe!==void 0?xe.length:0,Ct=kt.get(k),ln=b.state.lights;if(Re===!0&&(bn===!0||S!==nt)){const ve=S===nt&&k.id===Y;J.setState(k,S,ve)}let ce=!1,ki=!1;k.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ln.state.version||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==Ft||k.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==ie||Ct.morphTargets!==Lt||Ct.morphNormals!==jt||Ct.morphColors!==Ce||Ct.morphTargetsCount!==tn||Ct.numLightProbeGrids!==hc(b.state.lightProbeGridArray)?ce=!0:(Ct.outputColorSpace!==pt||Ct.toneMapping!==_e)&&(ki=!0):(ce=!0,Ct.__version=k.version);let en=Ct.currentProgram;(ce===!0||ki===!0)&&(en=ki===!0?Cd(k,I,V,pt,_e):ks(k,I,V),z&&k.isNodeMaterial&&z.onUpdateProgram(k,en,Ct));let Er=!1,Si=!1,Gi=!1;const oe=en.getUniforms(),Xe=Ct.uniforms;if(ut.useProgram(en.program)&&(Er=!0,Si=!0,Gi=!0),k.id!==Y&&(Y=k.id,Si=!0),Er||nt!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),oe.setValue(U,"projectionMatrix",S.projectionMatrix),oe.setValue(U,"viewMatrix",S.matrixWorldInverse);const Ge=oe.map.cameraPosition;Ge!==void 0&&Ge.setValue(U,In.setFromMatrixPosition(S.matrixWorld)),we.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&oe.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),nt!==S&&(nt=S,Si=!0,Gi=!0)}if(Ct.needsLights&&(ln.state.sunShadowMap.length>0&&oe.setValue(U,"sunShadowMap",ln.state.sunShadowMap,Xt),ln.state.directionalShadowMap.length>0&&oe.setValue(U,"directionalShadowMap",ln.state.directionalShadowMap,Xt),ln.state.spotShadowMap.length>0&&oe.setValue(U,"spotShadowMap",ln.state.spotShadowMap,Xt),ln.state.pointShadowMap.length>0&&oe.setValue(U,"pointShadowMap",ln.state.pointShadowMap,Xt)),V.isSkinnedMesh){oe.setOptional(U,V,"bindMatrix"),oe.setOptional(U,V,"bindMatrixInverse");const ve=V.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),oe.setValue(U,"boneTexture",ve.boneTexture,Xt))}V.isBatchedMesh&&(oe.setOptional(U,V,"batchingTexture"),oe.setValue(U,"batchingTexture",V._matricesTexture,Xt),oe.setOptional(U,V,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",V._indirectTexture,Xt),oe.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",V._colorsTexture,Xt));const Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&P.update(V,X,en),(Si||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,oe.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(Xe.envMapIntensity.value=I.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Lx()),Si){if(oe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&Ld(Xe,Gi),ft&&k.fog===!0&&lt.refreshFogUniforms(Xe,ft),lt.refreshMaterialUniforms(Xe,k,St,zt,b.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){const ve=w;let Ge=0;for(const qn of b.state.lightProbeGridArray)qn.texture!==null&&(ve.textures[Ge]=qn.texture,ve.min[Ge]=qn.boundingBox.min,ve.max[Ge]=qn.boundingBox.max,ve.resolution[Ge]=qn.resolution,ve.intensity[Ge]=qn.intensity,Ge++);for(const qn in ve)ve[qn].length=Ge;Xe.probesSH.value=ve.textures,Xe.probesMin.value=ve.min,Xe.probesMax.value=ve.max,Xe.probesResolution.value=ve.resolution,Xe.probesIntensity.value=ve.intensity}ga.upload(U,uc(Ct),Xe,Xt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ga.upload(U,uc(Ct),Xe,Xt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&oe.setValue(U,"center",V.center),oe.setValue(U,"modelViewMatrix",V.modelViewMatrix),oe.setValue(U,"normalMatrix",V.normalMatrix),oe.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){const ve=k.uniformsGroups;for(let Ge=0,qn=ve.length;Ge<qn;Ge++){const pc=ve[Ge];xt.update(pc,en),xt.bind(pc,en)}}return en}function Ld(S,I){S.ambientLightColor.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Id(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,I,X){const k=kt.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),kt.get(S.texture).__webglTexture=I,kt.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const X=kt.get(S);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,X=0){et=S,tt=I,W=X;let k=null,V=!1,ft=!1;if(S){const pt=kt.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),bt.copy(S.viewport),Et.copy(S.scissor),ee=S.scissorTest,ut.viewport(bt),ut.scissor(Et),ut.setScissorTest(ee),Y=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Xt.rebindTextures(S,kt.get(S.texture).__webglTexture,kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Wt=S.depthTexture;if(pt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(S.width!==Wt.image.width||S.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}const yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);const Ft=kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[I])?k=Ft[I][X]:k=Ft[I],V=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?k=kt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[X]:k=Ft,bt.copy(S.viewport),Et.copy(S.scissor),ee=S.scissorTest}else bt.copy(Bt).multiplyScalar(St).round(),Et.copy(fe).multiplyScalar(St).round(),ee=Se;if(X!==0&&(k=D),ut.bindFramebuffer(U.FRAMEBUFFER,k)&&ut.drawBuffers(S,k),ut.viewport(bt),ut.scissor(Et),ut.setScissorTest(ee),V){const pt=kt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,X)}else if(ft){const pt=I;for(let yt=0;yt<S.textures.length;yt++){const Ft=kt.get(S.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,Ft.__webglTexture,X,pt)}}else if(S!==null&&X!==0){const pt=kt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,X)}Y=-1};function fc(S){const I=kt.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=we.textureFormatReadable(S.format),I.__typeReadable=we.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,X,k,V,ft,Rt,pt=0){if(!(S&&S.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(yt=yt[Rt]),Array.isArray(yt)&&(yt=yt[0]),yt){const Ft=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,yt);try{const Wt=S.textures[pt],ie=Wt.format,Lt=Wt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);const jt=fc(Wt);if(jt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-k&&X>=0&&X<=S.height-V&&U.readPixels(I,X,k,V,ot.convert(ie),ot.convert(Lt),ft)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,I,X,k,V,ft,Rt,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(yt=yt[Rt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(I>=0&&I<=S.width-k&&X>=0&&X<=S.height-V){const Ft=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,yt);const Wt=S.textures[pt],ie=Wt.format,Lt=Wt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);const jt=fc(Wt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(I,X,k,V,ot.convert(ie),ot.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);const _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _f(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ce),U.deleteSync(_e),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,X=0){const k=Math.pow(2,-X),V=Math.floor(S.image.width*k),ft=Math.floor(S.image.height*k),Rt=I!==null?I.x:0,pt=I!==null?I.y:0;Xt.setTexture2D(S,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Rt,pt,V,ft),ut.unbindTexture()},this.copyTextureToTexture=function(S,I,X=null,k=null,V=0,ft=0){let Rt,pt,yt,Ft,Wt,ie,Lt,jt,Ce;const _e=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(X!==null)Rt=X.max.x-X.min.x,pt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Wt=X.min.y,ie=X.isBox3?X.min.z:0;else{const oe=Math.pow(2,-V);Rt=Math.floor(S.width*oe),pt=Math.floor(S.height*oe),S.isDataArrayTexture?yt=_e.depth:S.isData3DTexture?yt=Math.floor(_e.depth*oe):yt=1,Ft=0,Wt=0,ie=0}k!==null?(Lt=k.x,jt=k.y,Ce=k.z):(Lt=0,jt=0,Ce=0);const xe=ot.convert(I.format),tn=ot.convert(I.type);let Ct;I.isData3DTexture?(Xt.setTexture3D(I,0),Ct=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Xt.setTexture2DArray(I,0),Ct=U.TEXTURE_2D_ARRAY):(Xt.setTexture2D(I,0),Ct=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const ln=ut.getParameter(U.UNPACK_ROW_LENGTH),ce=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),ki=ut.getParameter(U.UNPACK_SKIP_PIXELS),en=ut.getParameter(U.UNPACK_SKIP_ROWS),Er=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);const Si=S.isDataArrayTexture||S.isData3DTexture,Gi=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const oe=kt.get(S),Xe=kt.get(I),Nn=kt.get(oe.__renderTarget),ve=kt.get(Xe.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ge=0;Ge<yt;Ge++)Si&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(S).__webglTexture,V,ie+Ge),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(I).__webglTexture,ft,Ce+Ge)),U.blitFramebuffer(Ft,Wt,Ft+Rt,Wt+pt,Lt,jt,Lt+Rt,jt+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||kt.has(S)){const oe=kt.get(S),Xe=kt.get(I);ut.bindFramebuffer(U.READ_FRAMEBUFFER,H),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Nn=0;Nn<yt;Nn++)Si?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.__webglTexture,V,ie+Nn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oe.__webglTexture,V),Gi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,ft,Ce+Nn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,ft),V!==0?U.blitFramebuffer(Ft,Wt,Ft+Rt,Wt+pt,Lt,jt,Lt+Rt,jt+pt,U.COLOR_BUFFER_BIT,U.NEAREST):Gi?U.copyTexSubImage3D(Ct,ft,Lt,jt,Ce+Nn,Ft,Wt,Rt,pt):U.copyTexSubImage2D(Ct,ft,Lt,jt,Ft,Wt,Rt,pt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ct,ft,Lt,jt,Ce,Rt,pt,yt,xe,tn,_e.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,ft,Lt,jt,Ce,_e.width,_e.height,yt,xe,_e.data):U.texSubImage3D(Ct,ft,Lt,jt,Ce,Rt,pt,yt,xe,tn,_e):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,Lt,jt,Rt,pt,xe,tn,_e.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,Lt,jt,_e.width,_e.height,xe,_e.data):U.texSubImage2D(U.TEXTURE_2D,ft,Lt,jt,Rt,pt,xe,tn,_e);ut.pixelStorei(U.UNPACK_ROW_LENGTH,ln),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,ki),ut.pixelStorei(U.UNPACK_SKIP_ROWS,en),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,Er),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Ct),ut.unbindTexture()},this.initRenderTarget=function(S){kt.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){tt=0,W=0,et=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const js=new C;function Rn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;js.copy(t),js[n]=0,js.normalize();const l=.5*a/(a+o),h=1-js.angleTo(i)/c;return Math.sign(js[e])===1?h*l:o/(a+o)+l+l*(1-h)}class vi extends q{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new C,l=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new C,p=.5/a;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[M+0]=Rn(_,l,"z","y",r,n),f[M+1]=1-Rn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-Rn(_,l,"z","y",r,n),f[M+1]=1-Rn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-Rn(_,l,"x","z",r,t),f[M+1]=Rn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-Rn(_,l,"x","z",r,t),f[M+1]=1-Rn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-Rn(_,l,"x","y",r,t),f[M+1]=1-Rn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=Rn(_,l,"x","y",r,t),f[M+1]=1-Rn(_,l,"y","x",r,e);break}}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.segments,t.radius)}}function Ye(i,t){const e=i.replace("#",""),n=Number.parseInt(e,16),s=Math.max(0,Math.min(255,(n>>16&255)+t)),r=Math.max(0,Math.min(255,(n>>8&255)+t)),a=Math.max(0,Math.min(255,(n&255)+t));return`rgb(${s}, ${r}, ${a})`}function Dx(i,t=4){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.fillStyle=i,s.fillRect(0,0,128,128);const r=128/t,a=r*.28;for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=l*r+r/2,d=c*r+r/2;s.beginPath(),s.fillStyle=Ye(i,-28),s.arc(h+1.2,d+1.6,a,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=Ye(i,26),s.arc(h-.6,d-.8,a*.72,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=Ye(i,8),s.arc(h,d,a*.42,0,Math.PI*2),s.fill()}const o=new zi(n);return o.wrapS=Wn,o.wrapT=Wn,o.colorSpace=Ne,o.anisotropy=4,o}const Lh=new Map,Ih=new Map,Dh=new Map;function Ba(i){const t=new zi(i);return t.colorSpace=Ne,t.anisotropy=8,t.wrapS=Bn,t.wrapT=Bn,t}function vn(i,t,e,n,s){i.fillStyle="#111111",i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fill()}function Nx(i="smile"){const t=Lh.get(i);if(t)return t;const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");switch(n.clearRect(0,0,512,512),n.lineCap="round",n.lineJoin="round",i){case"smile":vn(n,198,188,13,28),vn(n,314,188,13,28),n.strokeStyle="#111111",n.lineWidth=14,n.beginPath(),n.moveTo(196,268),n.quadraticCurveTo(256,332,316,268),n.stroke();break;case"checkit":n.strokeStyle="#111111",n.lineWidth=14,n.beginPath(),n.moveTo(150,168),n.lineTo(214,186),n.stroke(),vn(n,186,214,18,34),vn(n,326,214,18,34),n.lineWidth=16,n.beginPath(),n.arc(268,276,58,.12*Math.PI,.72*Math.PI),n.stroke();break;case"chill":n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(146,176),n.lineTo(214,196),n.moveTo(366,176),n.lineTo(298,196),n.stroke(),vn(n,180,220,24,34),vn(n,332,220,24,34),n.lineWidth=18,n.beginPath(),n.arc(256,268,62,.2*Math.PI,.8*Math.PI),n.stroke();break;case"winning":vn(n,178,200,24,42),vn(n,334,200,24,42),n.fillStyle="#111111",n.beginPath(),n.moveTo(168,292),n.quadraticCurveTo(256,392,344,292),n.closePath(),n.fill(),n.fillStyle="#ffffff",n.fillRect(188,292,136,22);break;case"superhappy":vn(n,176,204,28,46),vn(n,336,204,28,46),n.strokeStyle="#111111",n.lineWidth=22,n.beginPath(),n.arc(256,246,100,.14*Math.PI,.86*Math.PI),n.stroke();break;case"tongue":vn(n,178,208,26,46),n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(306,214),n.quadraticCurveTo(334,192,362,214),n.stroke(),n.lineWidth=18,n.beginPath(),n.arc(250,262,70,.18*Math.PI,.82*Math.PI),n.stroke(),n.fillStyle="#e53935",n.beginPath(),n.ellipse(292,332,24,38,.15,0,Math.PI*2),n.fill();break;case"shades":n.fillStyle="#111111",n.beginPath(),n.ellipse(176,214,58,34,0,0,Math.PI*2),n.ellipse(336,214,58,34,0,0,Math.PI*2),n.fill(),n.fillRect(230,204,52,14),n.strokeStyle="#111111",n.lineWidth=18,n.beginPath(),n.arc(256,268,68,.2*Math.PI,.8*Math.PI),n.stroke();break;case"angry":case"furious":case"rage":if(n.strokeStyle="#111111",n.lineWidth=i==="angry"?18:24,n.beginPath(),n.moveTo(124,156),n.lineTo(222,206),n.moveTo(388,156),n.lineTo(290,206),n.stroke(),vn(n,184,232,24,32),vn(n,328,232,24,32),i==="furious"){n.fillStyle="#111111",n.fillRect(184,318,144,28),n.fillStyle="#ffffff";for(let r=0;r<5;r++)n.fillRect(192+r*28,318,16,28)}else n.strokeStyle="#111111",n.lineWidth=20,n.beginPath(),n.arc(256,372,70,1.18*Math.PI,1.82*Math.PI),n.stroke(),i==="rage"&&(n.fillStyle="#111111",n.beginPath(),n.ellipse(256,338,46,32,0,0,Math.PI*2),n.fill());break;default:{const r=i;throw new Error(`Unhandled face ${r}`)}}const s=Ba(e);return Lh.set(i,s),s}function Je(i){return`#${i.toString(16).padStart(6,"0")}`}function Ux(i,t){const e=Je(t);i.fillStyle=e,i.fillRect(0,0,512,512);for(let s=0;s<512;s+=4)for(let r=0;r<512;r+=4){const a=(r*11+s*19)%15-7;i.fillStyle=Ye(e,a),i.fillRect(r,s,4,4)}const n=i.createLinearGradient(0,0,512,512);n.addColorStop(0,"rgba(255,255,255,0.08)"),n.addColorStop(.55,"rgba(0,0,0,0.05)"),n.addColorStop(1,"rgba(20,40,70,0.12)"),i.fillStyle=n,i.fillRect(0,0,512,512)}function Fx(){const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.clearRect(0,0,512,512),t.save(),t.translate(250,230),t.rotate(-.62),t.scale(1.18,1.18),t.fillStyle="#b56a22",t.beginPath(),t.moveTo(-18,-168),t.quadraticCurveTo(78,-150,92,-78),t.lineTo(18,150),t.quadraticCurveTo(-8,168,-36,142),t.lineTo(-78,-70),t.quadraticCurveTo(-86,-148,-18,-168),t.closePath(),t.fill(),t.fillStyle="#d4922e",t.beginPath(),t.moveTo(-8,-148),t.quadraticCurveTo(62,-132,72,-74),t.lineTo(10,128),t.quadraticCurveTo(-6,140,-24,118),t.lineTo(-58,-62),t.quadraticCurveTo(-64,-130,-8,-148),t.closePath(),t.fill(),t.fillStyle="#f2cc62",t.beginPath(),t.moveTo(-4,-118),t.quadraticCurveTo(48,-104,54,-58),t.lineTo(6,108),t.quadraticCurveTo(-4,116,-16,98),t.lineTo(-42,-48),t.quadraticCurveTo(-46,-104,-4,-118),t.closePath(),t.fill(),t.fillStyle="#c62828";const e=[[8,-62,16],[-18,-18,14],[16,8,15],[-8,42,13],[10,72,12]];for(const[n,s,r]of e)t.beginPath(),t.ellipse(n,s,r,r*.82,.3,0,Math.PI*2),t.fill();return t.restore(),t.fillStyle="#f0c14a",t.beginPath(),t.moveTo(168,318),t.quadraticCurveTo(150,372,176,404),t.quadraticCurveTo(196,368,188,322),t.closePath(),t.fill(),t.beginPath(),t.moveTo(214,338),t.quadraticCurveTo(206,392,232,424),t.quadraticCurveTo(248,384,236,340),t.closePath(),t.fill(),t.beginPath(),t.moveTo(252,328),t.quadraticCurveTo(258,378,244,408),t.quadraticCurveTo(232,372,238,330),t.closePath(),t.fill(),Ba(i)}function Ox(i,t,e,n,s){i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+r*Math.PI/5,o=r%2===0?n:s,c=t+Math.cos(a)*o,l=e+Math.sin(a)*o;r===0?i.moveTo(c,l):i.lineTo(c,l)}i.closePath(),i.fill()}function zx(i,t,e){const n=`${i}:${t}:${e}`,s=Ih.get(n);if(s)return s;const r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");a.fillStyle=Je(t),a.fillRect(0,0,512,512);const o=Je(e);switch(i){case"tee":a.fillStyle=o,a.fillRect(0,0,512,54),a.beginPath(),a.moveTo(176,54),a.quadraticCurveTo(256,118,336,54),a.lineTo(336,78),a.quadraticCurveTo(256,142,176,78),a.closePath(),a.fill(),a.fillRect(0,468,512,44);break;case"hoodie":a.fillStyle=Ye(Je(t),-18),a.beginPath(),a.moveTo(150,0),a.quadraticCurveTo(256,150,362,0),a.lineTo(362,70),a.quadraticCurveTo(256,188,150,70),a.closePath(),a.fill(),a.strokeStyle=o,a.lineWidth=10,a.beginPath(),a.moveTo(214,78),a.lineTo(206,168),a.moveTo(298,78),a.lineTo(306,168),a.stroke(),a.fillStyle=o,a.beginPath(),a.arc(206,176,10,0,Math.PI*2),a.arc(306,176,10,0,Math.PI*2),a.fill(),a.fillStyle="rgba(0,0,0,0.2)",a.fillRect(118,318,276,118),a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=8,a.strokeRect(118,318,276,118);break;case"denim":case"bacon":{const l=i==="bacon"?"#4a4f57":Je(t);a.fillStyle=l,a.fillRect(0,0,512,512),a.fillStyle=i==="bacon"?"#6d7c88":"#f5f5f5",a.fillRect(188,64,136,372),i==="bacon"&&(a.fillStyle="#d7dee4",a.beginPath(),a.ellipse(256,210,46,28,0,0,Math.PI*2),a.fill(),a.fillRect(214,206,84,10),a.fillStyle="#2f3a42",a.fillRect(236,188,40,8)),a.fillStyle=i==="bacon"?"#3d424a":Ye(Je(t),-24),a.fillRect(0,0,180,512),a.fillRect(332,0,180,512),a.fillStyle=i==="bacon"?"#5c6570":o,a.fillRect(164,0,28,512),a.fillRect(320,0,28,512),a.fillStyle="#cfd8dc";for(let h=108;h<420;h+=62)a.beginPath(),a.arc(178,h,8,0,Math.PI*2),a.arc(334,h,8,0,Math.PI*2),a.fill();a.fillStyle=i==="bacon"?"#2f3338":Ye(Je(t),-36),a.fillRect(0,0,512,42);break}case"varsity":a.fillStyle=o,a.fillRect(0,0,92,512),a.fillRect(420,0,92,512),a.fillRect(0,0,512,62),a.fillStyle="#fffde7",a.font="bold 148px sans-serif",a.textAlign="center",a.fillText("P",256,310),a.fillStyle="rgba(255,255,255,0.2)",a.fillRect(92,468,328,18);break;case"flannel":a.fillStyle=o;for(let l=0;l<512;l+=64)a.fillRect(l,0,22,512);for(let l=0;l<512;l+=64)a.fillRect(0,l,512,22);a.fillStyle="rgba(0,0,0,0.18)";for(let l=32;l<512;l+=64)a.fillRect(l,0,10,512);for(let l=32;l<512;l+=64)a.fillRect(0,l,512,10);a.fillStyle=Ye(Je(t),-30),a.fillRect(0,0,512,50);break;case"graphic":a.fillStyle=o,a.fillRect(0,0,512,50),Ox(a,256,236,92,40),a.fillStyle="#fffde7",a.font="bold 54px sans-serif",a.textAlign="center",a.fillText("PARK",256,400),a.fillStyle=o,a.fillRect(0,468,512,44);break;case"pizza":{Ux(a,t),a.fillStyle=o,a.fillRect(0,0,512,62),a.fillStyle=Ye(o,18);for(let l=10;l<512;l+=22)a.fillRect(l,8,8,46);a.fillStyle=Ye(Je(t),-28),a.fillRect(0,430,512,82),a.fillStyle=Ye(o,-8),a.fillRect(0,438,512,16),a.fillRect(0,468,512,16),a.fillRect(0,496,512,16);break}case"track":a.fillStyle=Je(t),a.fillRect(0,0,512,512),a.fillStyle=o,a.fillRect(0,0,512,54),a.fillRect(118,0,36,512),a.fillRect(358,0,36,512),a.fillStyle="#ffffff",a.fillRect(236,70,40,360),a.fillStyle=Ye(Je(t),-28),a.fillRect(0,454,512,58);break;default:{const l=i;throw new Error(`Unhandled outfit ${l}`)}}const c=Ba(r);return Ih.set(n,c),c}function Bx(i,t,e=16119285){const n=`${i}:${t}:${e}`,s=Dh.get(n);if(s)return s;const r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");if(a.fillStyle=Je(t),a.fillRect(0,0,512,512),i==="jeans"){for(let c=0;c<512;c+=4)for(let l=0;l<512;l+=4){const h=(l*13+c*29)%17-8;a.fillStyle=Ye(Je(t),h),a.fillRect(l,c,4,4)}a.fillStyle="rgba(168,176,184,0.22)",a.fillRect(0,150,512,18),a.fillRect(0,300,512,20),a.fillStyle="rgba(0,0,0,0.32)",a.fillRect(0,456,512,56)}else a.fillStyle=Ye(Je(t),-28),a.fillRect(0,0,512,58),a.fillStyle="#ffd54f",a.fillRect(236,16,40,26);if(a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=6,i==="khaki"){for(let c=78;c<430;c+=28)a.beginPath(),a.moveTo(0,c),a.lineTo(512,c+16),a.stroke();a.strokeStyle="rgba(0,0,0,0.28)",a.lineWidth=8,a.strokeRect(78,92,110,86),a.strokeRect(324,92,110,86),a.beginPath(),a.moveTo(256,58),a.lineTo(256,430),a.stroke(),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,250,512,18)}else i==="shorts"||i==="cargo"?(a.fillStyle=Ye(Je(t),16),a.fillRect(0,300,512,70),a.strokeStyle="rgba(0,0,0,0.22)",a.lineWidth=8,a.strokeRect(86,96,104,78),a.strokeRect(322,96,104,78),i==="cargo"&&(a.strokeRect(70,210,120,90),a.strokeRect(322,210,120,90))):i==="joggers"&&(a.fillStyle=Ye(Je(t),-18),a.fillRect(0,430,512,40),a.fillStyle="rgba(255,255,255,0.16)",a.fillRect(36,70,18,360),a.fillRect(458,70,18,360));a.fillStyle=Ye(Je(t),-34),a.fillRect(0,468,512,44);const o=Ba(r);return Dh.set(n,o),o}function kx(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");for(let n=0;n<8;n++)for(let s=0;s<8;s++)t.fillStyle=(s+n)%2===0?"#f7f3ea":"#243040",t.fillRect(s*16,n*16,16,16),t.fillStyle="rgba(255,255,255,0.08)",t.fillRect(s*16+2,n*16+2,12,3);const e=new zi(i);return e.wrapS=Wn,e.wrapT=Wn,e.repeat.set(4,4),e.colorSpace=Ne,e.anisotropy=4,e}function br(i,t=1,e=1){const n=new zi(i);return n.wrapS=Wn,n.wrapT=Wn,n.repeat.set(t,e),n.colorSpace=Ne,n.anisotropy=4,n}function Gx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#43a047",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",e.fillRect(0,n,256,8);for(let n=0;n<900;n++){const s=n*47%256,r=n*91%256;e.fillStyle=n%3===0?"rgba(129, 199, 84, 0.55)":"rgba(27, 94, 32, 0.35)",e.fillRect(s,r,2,3)}return br(t,28,28)}function Hx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#cbb892",e.fillRect(0,0,256,256);const n=32;for(let s=0;s<256;s+=n)for(let r=0;r<256;r+=n){const a=(r+s)/n%2===0?10:-8;e.fillStyle=Ye("#d7c4a0",a),e.fillRect(r+2,s+2,n-4,n-4),e.fillStyle="rgba(255,255,255,0.16)",e.fillRect(r+4,s+4,n-10,3)}e.strokeStyle="rgba(120, 96, 64, 0.35)",e.lineWidth=2;for(let s=0;s<=256;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();return br(t,1,1)}function Sr(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");for(let e=0;e<128;e+=16){t.fillStyle=e%32===0?"#a67c52":"#8d623c",t.fillRect(0,e,256,15),t.fillStyle="rgba(255, 236, 200, 0.18)",t.fillRect(0,e+2,256,2),t.fillStyle="rgba(62, 39, 22, 0.28)",t.fillRect(0,e+14,256,2);for(let n=12;n<256;n+=48)t.fillStyle="rgba(90, 52, 28, 0.18)",t.fillRect(n,e+4,18,6)}return br(i,2,2)}function rs(i="#e53935",t="#fff8e1"){const e=document.createElement("canvas");e.width=128,e.height=64;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");for(let s=0;s<128;s+=16)n.fillStyle=s/16%2===0?i:t,n.fillRect(s,0,16,64);return n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,128,8),br(e,2,1)}function xd(i="#f6c445"){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Canvas unsupported");return e.fillStyle=i,e.fillRect(0,0,128,128),e.strokeStyle="rgba(255,255,255,0.28)",e.lineWidth=6,e.beginPath(),e.arc(64,64,46,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(120, 40, 20, 0.22)",e.lineWidth=3,e.beginPath(),e.arc(64,64,28,0,Math.PI*2),e.stroke(),br(t,1,1)}function Vx(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.fillStyle="#3a3f46",t.fillRect(0,0,128,64),t.fillStyle="#f2c14e";for(let n=0;n<128;n+=32)t.beginPath(),t.moveTo(n+6,18),t.lineTo(n+22,32),t.lineTo(n+6,46),t.closePath(),t.fill();const e=new zi(i);return e.wrapS=Wn,e.wrapT=Wn,e.repeat.set(4,1),e.colorSpace=Ne,e}function Wx(i,t){const e=document.createElement("canvas");e.width=512,e.height=160;const n=e.getContext("2d");if(!n)throw new Error("Canvas unsupported");n.clearRect(0,0,512,160),n.font="900 78px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=14,n.strokeStyle="rgba(18, 22, 28, 0.88)",n.strokeText(i,256,84,480),n.fillStyle=t,n.fillText(i,256,84,480);const s=new zi(e);s.colorSpace=Ne;const r=new yr({map:s,transparent:!0,depthWrite:!1}),a=new zl(r);return a.scale.set(4.2,1.3,1),a}function un(i,t,e="rgba(12, 18, 28, 0.72)"){const n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.clearRect(0,0,512,128),s.fillStyle=e,Li(s,16,24,480,80,28),s.fill(),s.strokeStyle="rgba(255,255,255,0.38)",s.lineWidth=4,Li(s,16,24,480,80,28),s.stroke(),s.fillStyle=t,s.font="bold 42px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,66,450);const r=new zi(n);r.colorSpace=Ne;const a=new yr({map:r,transparent:!0,depthWrite:!1}),o=new zl(a);return o.scale.set(6.4,1.6,1),o.userData.canvas=n,o.userData.texture=r,o}function Xx(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=160;const r=new zi(s);r.colorSpace=Ne;const a=new yr({map:r,transparent:!0,depthWrite:!1}),o=new zl(a);return o.scale.set(n?3.8:3.2,n?1.2:1.02,1),o.userData.canvas=s,o.userData.texture=r,_d(o,i,t,e,n),o}function _d(i,t,e,n,s){const r=i.userData.canvas,a=i.userData.texture;if(!r||!a)return;const o=r.getContext("2d");if(!o)return;o.clearRect(0,0,r.width,r.height),o.fillStyle=s?"rgba(40, 8, 16, 0.82)":"rgba(12, 18, 28, 0.78)",Li(o,18,12,476,136,26),o.fill(),o.strokeStyle=s?"rgba(255, 82, 82, 0.7)":"rgba(255,255,255,0.38)",o.lineWidth=4,Li(o,18,12,476,136,26),o.stroke(),o.fillStyle=s?"#ffe082":"#ffffff",o.font="bold 40px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(t,256,52,440);const c=Math.max(0,Math.min(1,e/Math.max(1,n)));o.fillStyle="rgba(0,0,0,0.45)",Li(o,56,88,400,36,16),o.fill(),o.fillStyle=c>.45?"#69f0ae":c>.2?"#ffd54f":"#ff5252",Li(o,56,88,Math.max(18,400*c),36,16),o.fill(),a.needsUpdate=!0}function Nh(i,t,e,n="rgba(12, 18, 28, 0.72)"){const s=i.userData.canvas,r=i.userData.texture;if(!s||!r)return;const a=s.getContext("2d");a&&(a.clearRect(0,0,s.width,s.height),a.fillStyle=n,Li(a,16,24,480,80,28),a.fill(),a.strokeStyle="rgba(255,255,255,0.38)",a.lineWidth=4,Li(a,16,24,480,80,28),a.stroke(),a.fillStyle=e,a.font="bold 42px Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,256,66,450),r.needsUpdate=!0)}function Li(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const vd="tpt_avatar_v4",Ti={shirt:"pizza",pants:"dark",shoes:"tan",skin:"classic",hair:"none",face:"smile"},Yl=[{id:"pizza",name:"Pizza Sweatshirt",swatch:"#6d8eae"},{id:"hoodie",name:"Black Hoodie",swatch:"#212121"},{id:"varsity",name:"Red Varsity Jacket",swatch:"#c62828"},{id:"vip",name:"Park VIP Tee",swatch:"#1b5e20"},{id:"denim",name:"Denim Jacket",swatch:"#1565c0"},{id:"flannel",name:"Green Flannel",swatch:"#2e7d32"},{id:"track",name:"Neon Track Jacket",swatch:"#00c853"},{id:"classic",name:"Classic Roblox Blue Torso",swatch:"#0d69ac"}],$l=[{id:"dark",name:"Dark Jeans",swatch:"#2a2d33"},{id:"blue",name:"Blue Denim",swatch:"#1e4d8c"},{id:"joggers",name:"Black Joggers",swatch:"#212121"},{id:"khaki",name:"Khaki Pants",swatch:"#c2b280"},{id:"cargo",name:"Cargo Shorts",swatch:"#6d6a4f"},{id:"classic",name:"Classic Roblox Green Legs",swatch:"#4b974b"}],Zl=[{id:"tan",name:"Tan Sneakers",swatch:"#9b6326"},{id:"red",name:"Red High-Tops",swatch:"#c62828"},{id:"white",name:"White Sneakers",swatch:"#f4f1ea"},{id:"black",name:"Black Kicks",swatch:"#212121"},{id:"blue",name:"Blue Runners",swatch:"#1565c0"}],Kl=[{id:"classic",name:"Classic Light",swatch:"#cfd2d6"},{id:"fair",name:"Fair",swatch:"#f3d7c4"},{id:"warm",name:"Warm Tan",swatch:"#e0b089"},{id:"medium",name:"Medium",swatch:"#c68642"},{id:"deep",name:"Deep Brown",swatch:"#6d4c41"},{id:"yellow",name:"Classic Yellow",swatch:"#f5cd30"}],Jl=[{id:"none",name:"None (Classic)"},{id:"bacon",name:"Bacon Hair",swatch:"#3b2414"},{id:"spiky",name:"Spiky Hair",swatch:"#1a1a1a"},{id:"ponytail",name:"Ponytail",swatch:"#f6d365"},{id:"curly",name:"Curly Afro",swatch:"#1a1a1a"},{id:"cap",name:"Red Cap",swatch:"#c62828"},{id:"crown",name:"Crown",swatch:"#ffd54f"}],Ql=[{id:"smile",name:"Classic Smile"},{id:"checkit",name:"Check It"},{id:"chill",name:"Chill"},{id:"winning",name:"Winning Smile"},{id:"shades",name:"Cool Shades"}],Uh={pizza:{shirt:2312818,outfit:"pizza",accent:1717584,arms:"shirt"},hoodie:{shirt:2171169,outfit:"hoodie",accent:4342338,arms:"shirt"},varsity:{shirt:12986408,outfit:"varsity",accent:16775393,arms:"shirt"},vip:{shirt:1793568,outfit:"graphic",accent:16766287,arms:"shirt"},denim:{shirt:1402304,outfit:"denim",accent:9489145,arms:"shirt"},flannel:{shirt:3046706,outfit:"flannel",accent:1793568,arms:"shirt"},track:{shirt:51283,outfit:"track",accent:16771584,arms:"shirt"},classic:{shirt:879020,outfit:"tee",accent:879020,arms:"skin"}},Fh={dark:{pants:2435374,pantsStyle:"jeans"},blue:{pants:1985932,pantsStyle:"jeans"},joggers:{pants:2171169,pantsStyle:"joggers"},khaki:{pants:12759680,pantsStyle:"khaki"},cargo:{pants:7170639,pantsStyle:"cargo"},classic:{pants:4953931,pantsStyle:"classic"}},Oh={classic:13619926,fair:15980484,warm:14725257,medium:13010498,deep:7162945,yellow:16108848};function qx(i){return new Set(i.map(t=>t.id))}function ws(i,t,e){return typeof i=="string"&&qx(t).has(i)?i:e}function zh(i){const t=Uh[i.shirt]??Uh.pizza,e=Fh[i.pants]??Fh.dark,n=i.hair,s=n==="cap"?"cap":n==="crown"?"crown":"none",r=n==="bacon"||n==="spiky"||n==="ponytail"||n==="curly"?n:"none",a=i.face==="checkit"||i.face==="chill"||i.face==="winning"||i.face==="shades"?i.face:"smile",o=i.shoes==="red"||i.shoes==="white"||i.shoes==="black"||i.shoes==="blue"?i.shoes:"tan";return{...t,...e,skin:Oh[i.skin]??Oh.classic,face:!0,faceStyle:a,hair:r,hairColor:n==="ponytail"?16175973:n==="bacon"?3875860:1710618,accessory:s,shoeStyle:o,shoe:o==="tan"?10183462:16119285}}function Yx(){try{const i=localStorage.getItem(vd);if(!i)return{...Ti};const t=JSON.parse(i);return{shirt:ws(t.shirt,Yl,Ti.shirt),pants:ws(t.pants,$l,Ti.pants),shoes:ws(t.shoes,Zl,Ti.shoes),skin:ws(t.skin,Kl,Ti.skin),hair:ws(t.hair,Jl,Ti.hair),face:ws(t.face,Ql,Ti.face)}}catch{return{...Ti}}}function $x(i){try{localStorage.setItem(vd,JSON.stringify(i))}catch{}}function Zx(i){switch(i){case"shirt":return Yl;case"pants":return $l;case"shoes":return Zl;case"skin":return Kl;case"hair":return Jl;case"face":return Ql;default:{const t=i;throw new Error(`Unhandled outfit part ${t}`)}}}function O(i,t={}){return new Hn({color:i,roughness:.28,metalness:.06,clearcoat:.78,clearcoatRoughness:.16,envMapIntensity:1.2,...t})}function ge(i,t={}){return new Hn({color:i,roughness:.35,metalness:.02,clearcoat:.18,clearcoatRoughness:.42,envMapIntensity:.85,...t})}function De(i,t={}){return O(i,{roughness:.2,metalness:.86,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.35,...t})}function ka(i,t={}){return O(i,{roughness:.9,metalness:.02,clearcoat:.04,clearcoatRoughness:.8,envMapIntensity:.35,...t})}function aa(i){const t=Array.isArray(i)?i[0]:i;return t instanceof Hn?t:null}const ti=1.18,dn=2.48,$e=2.28,Cn=1.32,Nt=1.04,se=2.36,Kx=ti*.07,Sn=1.64,Vn=dn*.3,Jx=se+$e+Sn*.5-.06,Bh=-Math.PI/2,Qx=32;let tr=null,kh=null,Gh=null,Hh=null,Vh=null,Wh=null;function dr(i,t=Qx){const e=[],n=[],s=[];for(let o=0;o<i.length;o++){const c=i[o],l=o/(i.length-1);for(let h=0;h<=t;h++){const d=h/t,u=d*Math.PI*2,f=Math.cos(u),g=Math.sin(u),_=2/c.power,p=Math.sign(f)*Math.pow(Math.abs(f),_)*c.rx,m=Math.sign(g)*Math.pow(Math.abs(g),_)*c.rz;e.push(p,c.y,m),n.push(d,l)}}const r=t+1;for(let o=0;o<i.length-1;o++)for(let c=0;c<t;c++){const l=o*r+c,h=l+r;s.push(l,h,l+1,h,h+1,l+1)}const a=new Ae;return a.setAttribute("position",new ae(e,3)),a.setAttribute("uv",new ae(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function jx(){if(tr)return tr;const i=Vn,t=Sn*.5;return tr=new Hl([new mt(.001,-t),new mt(i*.42,-t),new mt(i*.78,-t+Sn*.06),new mt(i*.96,-t+Sn*.16),new mt(i,-t+Sn*.28),new mt(i*1.01,0),new mt(i,t-Sn*.26),new mt(i*.94,t-Sn*.14),new mt(i*.72,t-Sn*.05),new mt(i*.38,t-Sn*.012),new mt(.001,t)],32),tr.computeVertexNormals(),tr}function t_(i){switch(i){case"torso":return kh??(kh=dr([{y:-$e*.5,rx:dn*.42,rz:Cn*.4,power:3.1},{y:-$e*.42,rx:dn*.46,rz:Cn*.44,power:3.2},{y:-$e*.18,rx:dn*.47,rz:Cn*.46,power:3.3},{y:$e*.08,rx:dn*.5,rz:Cn*.5,power:3.2},{y:$e*.28,rx:dn*.52,rz:Cn*.5,power:3.1},{y:$e*.4,rx:dn*.48,rz:Cn*.46,power:3},{y:$e*.48,rx:dn*.34,rz:Cn*.34,power:2.6},{y:$e*.5,rx:dn*.22,rz:Cn*.24,power:2.2}])),kh;case"arm":return Gh??(Gh=dr([{y:-se*.5,rx:Nt*.34,rz:Nt*.32,power:2.4},{y:-se*.42,rx:Nt*.38,rz:Nt*.36,power:2.5},{y:-se*.12,rx:Nt*.4,rz:Nt*.38,power:2.5},{y:se*.12,rx:Nt*.44,rz:Nt*.42,power:2.4},{y:se*.32,rx:Nt*.5,rz:Nt*.48,power:2.3},{y:se*.44,rx:Nt*.56,rz:Nt*.52,power:2.2},{y:se*.5,rx:Nt*.42,rz:Nt*.4,power:2.1}])),Gh;case"leg":return Hh??(Hh=dr([{y:-se*.5,rx:Nt*.4,rz:Nt*.38,power:2.6},{y:-se*.36,rx:Nt*.44,rz:Nt*.42,power:2.7},{y:-se*.08,rx:Nt*.48,rz:Nt*.46,power:2.8},{y:se*.08,rx:Nt*.46,rz:Nt*.44,power:2.8},{y:se*.28,rx:Nt*.52,rz:Nt*.5,power:2.9},{y:se*.46,rx:Nt*.54,rz:Nt*.5,power:2.8},{y:se*.5,rx:Nt*.5,rz:Nt*.46,power:2.6}])),Hh;default:{const t=i;throw new Error(`Unhandled limb ${t}`)}}}function er(i,t){const e=new Z(t_(i),t);return e.castShadow=!0,e.receiveShadow=!0,e}function Md(i){return ge(i,{roughness:.4,metalness:.02,clearcoat:.12})}function Pe(i,t,e,n){Vh??(Vh=new vi(1,1,1,2,.08));const s=new Z(Vh,Md(n));return s.scale.set(i,t,e),s.castShadow=!0,s}function hi(i,t){Wh??(Wh=new Ot(1,10,8));const e=new Z(Wh,Md(t));return e.scale.setScalar(i),e.castShadow=!0,e}function Sd(i,t,e,n){const s=new Fs(1,1,18,10),r=s.getAttribute("position");for(let a=0;a<r.count;a++){const o=r.getX(a),c=r.getY(a),l=o*i,h=n+c*t;r.setXYZ(a,Math.sin(l)*e,h,Math.cos(l)*e)}return r.needsUpdate=!0,s.computeVertexNormals(),s}function e_(i,t,e){const n=new Ut,s=new Z(jx(),ge(i,{roughness:.42,clearcoat:.12}));if(s.castShadow=!0,s.receiveShadow=!0,n.add(s),t){const r=new Z(Sd(1.15,Sn*.62,Vn*1.015,Sn*.02),new Ee({map:Nx(e),transparent:!0,depthWrite:!1}));n.add(r)}return n}function Yi(i,t,e=Sn*.28){const n=Pe(Vn*1.85,Sn*.28,Vn*1.7,t);n.position.set(0,e,-Vn*.04),i.add(n)}function n_(i,t,e){const n=Vn;switch(t){case"none":return;case"bacon":{Yi(i,e,n*.42);const s=[[.28,.52,.62,.72,.28,.38,.42,.18,-.55],[-.22,.56,.66,.78,.26,.36,.28,-.16,.48],[.04,.68,.48,.62,.24,.34,.55,.04,-.08],[.78,.16,.22,.34,.78,.48,.08,.28,-.22],[-.8,.12,.16,.34,.82,.5,.06,-.26,.24],[.7,.08,-.52,.38,.72,.42,-.16,.42,.1],[-.68,.04,-.56,.4,.76,.44,-.14,-.38,-.08],[.06,.02,-.86,.92,.78,.38,-.32,0,0],[.26,.78,-.08,.62,.28,.58,.62,.2,-.18],[-.3,.74,-.12,.58,.26,.54,.55,-.22,.16],[.48,.38,.34,.4,.42,.34,.18,.32,-.4],[-.46,.34,.3,.38,.44,.34,.14,-.3,.36]];for(const[r,a,o,c,l,h,d,u,f]of s){const g=Pe(c*n*1.15,l*n*1.15,h*n*1.15,e);g.position.set(r*n*1.15,a*n*1.15,o*n*1.15),g.rotation.set(d,u,f),i.add(g)}return}case"spiky":{Yi(i,e,n*.4);const s=[[0,1.05,.02,.34,.95,.12,0],[.34,.96,.12,.3,.86,-.38,.2],[-.36,.94,.08,.3,.84,-.34,-.2],[.22,.9,-.26,.28,.8,.46,.16],[-.18,.88,-.3,.28,.78,.44,-.14],[.58,.62,.16,.28,.74,-.12,.58],[-.6,.6,.12,.28,.74,-.1,-.58],[.08,.78,.5,.26,.7,-.78,.06],[-.06,.74,-.56,.26,.68,.64,-.04]];for(const[o,c,l,h,d,u,f]of s){const g=Pe(h*n*1.2,d*n*1.2,h*n*1.2,e);g.position.set(o*n*1.15,c*n*1.15,l*n*1.15),g.rotation.set(u,0,f),i.add(g)}const r=Pe(n*.38,n*.72,n*.62,e);r.position.set(-n*.98,n*.12,n*.04);const a=Pe(n*.38,n*.72,n*.62,e);a.position.set(n*.98,n*.12,n*.04),i.add(r,a);return}case"long":case"wavy":{Yi(i,e,n*.42);const s=Pe(n*1.55,n*.32,n*.4,e);s.position.set(.02,n*.4,n*.78),s.rotation.x=.32;const r=t==="long"?n*1.85:n*1.4,a=Pe(n*.42,r,n*.7,e);a.position.set(-n*1.02,-r*.28,-.02),a.rotation.z=.08;const o=Pe(n*.42,r,n*.7,e);o.position.set(n*1.02,-r*.28,-.02),o.rotation.z=-.08;const c=Pe(n*1.45,t==="long"?n*2.05:n*1.5,n*.46,e);if(c.position.set(0,t==="long"?-n*.62:-n*.36,-n*.92),i.add(s,a,o,c),t==="wavy"){const l=hi(n*.36,e);l.position.set(-n*.95,-n*.82,n*.12);const h=hi(n*.36,e);h.position.set(n*.95,-n*.82,n*.12),i.add(l,h)}return}case"ponytail":{Yi(i,e,n*.4);const s=Pe(n*1.4,n*.28,n*.36,e);s.position.set(0,n*.38,n*.8);const r=hi(n*.18,16744619);r.position.set(0,n*.4,-n*1.02);const a=Pe(n*.46,n*1.35,n*.46,e);a.position.set(0,-n*.28,-n*1.18),a.rotation.x=.32;const o=hi(n*.4,e);o.position.set(0,-n*.95,-n*1.32),i.add(s,r,a,o);return}case"pigtails":{Yi(i,e,n*.4);const s=Pe(n*1.4,n*.26,n*.34,e);s.position.set(0,n*.4,n*.8);const r=hi(n*.16,4244735);r.position.set(-n*1.02,n*.22,-n*.08);const a=hi(n*.16,4244735);a.position.set(n*1.02,n*.22,-n*.08);const o=Pe(n*.4,n*1.1,n*.4,e);o.position.set(-n*1.16,-n*.36,-n*.06),o.rotation.z=.22;const c=Pe(n*.4,n*1.1,n*.4,e);c.position.set(n*1.16,-n*.36,-n*.06),c.rotation.z=-.22;const l=hi(n*.36,e);l.position.set(-n*1.24,-n*.95,-n*.04);const h=hi(n*.36,e);h.position.set(n*1.24,-n*.95,-n*.04),i.add(s,r,a,o,c,l,h);return}case"curly":{const s=[[0,.7,-.04,.56],[.5,.54,.18,.44],[-.5,.54,.18,.44],[.4,.56,-.42,.42],[-.4,.56,-.42,.42],[0,.5,-.72,.44],[.82,.22,.1,.42],[-.82,.22,.1,.42],[.68,.16,-.48,.4],[-.68,.16,-.48,.4],[.18,.86,.14,.34],[-.24,.84,-.1,.34],[.48,.34,.54,.32],[-.48,.34,.54,.32]];for(const[r,a,o,c]of s){const l=hi(c*n,e);l.position.set(r*n,a*n,o*n),i.add(l)}return}case"sidesweep":{Yi(i,e,n*.42);const s=Pe(n*1.35,n*.34,n*.46,e);s.position.set(n*.26,n*.38,n*.78),s.rotation.z=-.38;const r=Pe(n*.46,n*.9,n*.82,e);r.position.set(-n*.98,n*.04,n*.02);const a=Pe(n*1.2,n*.7,n*.46,e);a.position.set(.04,n*.12,-n*.88);const o=Pe(n*.58,n*.34,n*.58,e);o.position.set(n*.46,n*.66,n*.16),o.rotation.z=-.4,i.add(s,r,a,o);return}case"bob":{Yi(i,e,n*.42);const s=Pe(n*1.48,n*.3,n*.38,e);s.position.set(0,n*.36,n*.82);const r=Pe(n*.4,n*1.02,n*.82,e);r.position.set(-n*1.02,-n*.16,0);const a=Pe(n*.4,n*1.02,n*.82,e);a.position.set(n*1.02,-n*.16,0);const o=Pe(n*1.4,n*1.02,n*.4,e);o.position.set(0,-n*.14,-n*.9),i.add(s,r,a,o);return}default:{const s=t;throw new Error(`Unhandled hair ${s}`)}}}function i_(i,t,e,n){const s=n==="none"?0:Vn*.22,r=Vn;switch(t){case"none":return;case"cap":case"capBack":{const a=e===12986408?1710618:e,o=new Z(new wt(r*1.12,r*1.12,r*.1,18),ge(a));o.position.set(0,r*.42+s,t==="capBack"?-r*.38:r*.32),o.scale.z=1.15;const c=new Z(new Ot(r*.92,16,10,0,Math.PI*2,0,Math.PI/2),ge(e));c.position.y=r*.48+s;const l=new Z(new Ot(r*.1,8,6),ge(16777215));l.position.y=r*1.28+s,i.add(o,c,l);return}case"phones":{const a=new Z(new ue(r*1.05,r*.08,8,16,Math.PI),ge(e));a.rotation.z=Math.PI,a.position.y=r*.16+s*.4;const o=new Z(new wt(r*.28,r*.28,r*.18,12),ge(e));o.rotation.z=Math.PI/2,o.position.set(-r*1.05,.02,0);const c=o.clone();c.position.x=r*1.05,i.add(a,o,c);return}case"beanie":{const a=new Z(new Ot(r*1.05,14,10,0,Math.PI*2,0,Math.PI/1.7),ge(e));a.position.y=r*.28+s*.3;const o=new Z(new ue(r*.92,r*.12,8,16),ge(e));o.rotation.x=Math.PI/2,o.position.y=r*.28,i.add(a,o);return}case"visor":{const a=new Z(new ue(r*1.02,r*.07,8,16),ge(e));a.rotation.x=Math.PI/2,a.position.y=r*.22+s*.2;const o=new Z(new vi(r*1.55,r*.08,r*.55,2,.03),ge(e));o.position.set(0,r*.2,r*.72),i.add(a,o);return}case"crown":{const a=new Z(new wt(r*.72,r*.8,r*.2,8),ge(16766287,{metalness:.45,roughness:.28}));a.position.y=r*.82+s,i.add(a);for(let o=0;o<5;o++){const c=new Z(new on(r*.11,r*.34,5),ge(16769154,{metalness:.4,roughness:.26})),l=o/5*Math.PI*2;c.position.set(Math.cos(l)*r*.56,r*1.05+s,Math.sin(l)*r*.56),i.add(c)}return}default:{const a=t;throw new Error(`Unhandled accessory ${a}`)}}}function s_(i){switch(i){case"tan":return{upper:10183462,toe:16777215,lace:16777215,sole:3817285};case"red":return{upper:12986408,toe:16250094,lace:16777215,sole:1710618};case"white":return{upper:16052714,toe:16777215,lace:14737632,sole:3355443};case"black":return{upper:2171169,toe:4342338,lace:12434877,sole:1118481};case"blue":return{upper:1402304,toe:16250094,lace:16777215,sole:1710618};default:{const t=i;throw new Error(`Unhandled shoe ${t}`)}}}function Xh(i,t){const e=new Ut;e.position.y=-se+.02;const n=new Z(new Ot(Nt*.36,24,16),i);n.scale.set(1.08,.78,.72),n.position.set(0,-Nt*.04,.04),n.castShadow=!0;const s=new Z(new es(Nt*.13,Nt*.28,8,16),i);s.position.set(t*-Nt*.32,-Nt*.02,Nt*.18),s.rotation.set(.85,t*.15,t*1.05),s.castShadow=!0;const r=new Ut;for(let a=0;a<4;a++){const o=new Z(new es(Nt*.085,Nt*.22,6,14),i);o.position.set((a-1.5)*Nt*.14,-Nt*.3,Nt*.1),o.rotation.x=1.22,o.rotation.z=t*-.12,o.castShadow=!0,r.add(o)}return e.add(n,s,r),e}function qh(i){const t=s_(i),e=new Ut;e.position.y=-se;const n=new Z(dr([{y:0,rx:Nt*.46,rz:Nt*.62,power:2.8},{y:.08,rx:Nt*.5,rz:Nt*.7,power:2.9},{y:.14,rx:Nt*.46,rz:Nt*.64,power:2.7}],28),ge(t.sole,{roughness:.72}));n.position.z=.12,n.castShadow=!0;const s=new Z(new Ot(Nt*.42,24,16),ge(t.upper,{roughness:.48}));s.scale.set(1.05,.62,1.28),s.position.set(0,.28,.04),s.castShadow=!0;const r=new Z(new Ot(Nt*.28,20,14),ge(t.toe,{roughness:.36}));r.scale.set(1.15,.62,.9),r.position.set(0,.22,.48),r.castShadow=!0;const a=new Z(new Ot(Nt*.16,16,12),ge(t.upper,{roughness:.42}));a.scale.set(.9,.45,1.3),a.position.set(0,.4,.16);const o=new Z(new wt(.025,.025,Nt*.34,10),ge(t.lace,{roughness:.32}));o.rotation.z=Math.PI/2,o.position.set(0,.42,.18);const c=o.clone();return c.position.z=.3,e.add(n,s,r,a,o,c),e}function Yh(i){const t=new Z(new wt(Nt*.4,Nt*.42,ti*.18,24),i);return t.position.y=-se+ti*.22,t.castShadow=!0,t}function r_(i,t,e,n){switch(t){case"hoodie":{const s=new Z(new Ot(Vn*.72,12,8,0,Math.PI*2,0,Math.PI/1.55),ge(e));s.position.set(0,se+$e-.08,-Vn*.7),s.rotation.x=.7,i.add(s);return}case"varsity":{const s=new Z(new ue(dn*.28,ti*.07,10,24),ge(n));s.rotation.x=Math.PI/2,s.position.y=se+$e-ti*.08,i.add(s);return}case"tee":case"denim":case"flannel":case"graphic":case"bacon":case"pizza":case"track":return;default:{const s=t;throw new Error(`Unhandled outfit ${s}`)}}}function Pi(i){const t=i.skin??16108848,e=i.accent??16777215,n=i.outfit??"tee",s=i.hair??"none",r=i.hairColor??5125166,a=i.pantsStyle??"jeans",o=i.shoe??16119285,c=i.shoeStyle??"tan",l=new Ut,h=new Ut;l.add(h);const d=ge(16777215,{map:Bx(a,i.pants,o),roughness:.52,clearcoat:.08}),u=ge(16777215,{map:zx(n,i.shirt,e),roughness:.5,clearcoat:.08}),f=ge(t,{roughness:.46,clearcoat:.1}),g=i.arms==="skin"?f:u,_=Nt*.52,p=new Ut;p.position.set(-_,se,0),p.rotation.z=-.122;const m=er("leg",d);m.position.y=-se/2,p.add(m,qh(c));const M=new Ut;M.position.set(_,se,0),M.rotation.z=.122;const T=er("leg",d);T.position.y=-se/2,M.add(T,qh(c));const w=er("torso",u);if(w.position.y=se+$e/2,n==="pizza"){const G=new Z(Sd(1.28,$e*.7,Cn*.54,0),new Ee({map:Fx(),transparent:!0,depthWrite:!1}));G.position.set(.02,se+$e*.5,0),h.add(G)}const A=new Ut;A.position.set(-1.5312000000000001,se+$e-.08,0),A.rotation.z=-.227;const b=er("arm",g);b.position.y=-se/2;const x=new Z(new Ot(Nt*.5,24,16),g);x.scale.set(1.05,.82,.95),x.position.y=-Nt*.02,x.castShadow=!0,A.add(b,x,Xh(f,-1)),i.arms!=="skin"&&A.add(Yh(ge(e,{roughness:.55})));const y=new Ut;y.position.set(dn*.5+Nt*.28,se+$e-.08,0),y.rotation.z=.227;const L=er("arm",g);L.position.y=-se/2;const R=new Z(new Ot(Nt*.5,24,16),g);if(R.scale.set(1.05,.82,.95),R.position.y=-Nt*.02,R.castShadow=!0,y.add(L,R,Xh(f,1)),i.arms!=="skin"&&y.add(Yh(ge(e,{roughness:.55}))),i.arms!=="skin"){const G=new Z(new ue(Vn*.7,.085,12,28),ge(e,{roughness:.55}));if(G.rotation.x=Math.PI/2,G.position.y=se+$e-.02,G.castShadow=!0,h.add(G),n==="pizza"){const tt=new Z(dr([{y:-.09,rx:dn*.47,rz:Cn*.47,power:3.1},{y:0,rx:dn*.49,rz:Cn*.49,power:3.1},{y:.09,rx:dn*.47,rz:Cn*.47,power:3.1}],28),ge(e,{roughness:.55}));tt.position.y=se+.12,tt.castShadow=!0,h.add(tt)}}const F=e_(t,i.face!==!1,i.faceStyle??"smile");if(F.position.y=Jx,n_(F,s,r),i_(F,i.accessory??"none",e,s),i.backpack){const G=new Z(new vi(ti*.95,ti*1.05,ti*.42,2,Kx),ge(e));G.position.set(0,se+$e*.52,-.9432),G.castShadow=!0,h.add(G)}const z=new Ut;z.position.set(.04,-se+ti*.12,ti*.16),y.add(z);const D=new Z(new ue(3.15,.18,8,28,Math.PI*1.05),new Ee({color:16777215,transparent:!0,opacity:0,side:Qe,depthWrite:!1,blending:fr}));D.rotation.x=Math.PI/2,D.position.set(.45,3.7,1.7),D.visible=!1;const H=new Z(new ue(2.65,.09,6,22,Math.PI*.72),new Ee({color:16774338,transparent:!0,opacity:0,side:Qe,depthWrite:!1,blending:fr}));return H.rotation.x=Math.PI/2,H.position.set(.18,3.6,1.4),H.visible=!1,h.add(D,H),h.add(p,M,w,A,y,F),r_(h,n,i.shirt,e),{root:l,flip:h,head:F,torso:w,leftArm:A,rightArm:y,leftLeg:p,rightLeg:M,swordMount:z,slash:D,slashTrail:H}}function nr(i,t){for(;i.swordMount.children.length;){const l=i.swordMount.children[0];i.swordMount.remove(l)}if(!t)return;const e=new Ut,n=new Z(new es(.12,.5,4,8),O(5913114,{roughness:.55,metalness:.05}));n.position.y=-.24;const s=new Z(new vi(1.05,.16,.3,2,.05),De(t.id==="wood"?13214570:15265526));s.position.y=.24,s.castShadow=!0;const r=t.id==="neon"||t.id==="rainbow"||t.id==="crown",a=new Z(new vi(.26,2.9,.56,2,.08),De(t.color,r?{emissive:new It(t.color),emissiveIntensity:t.id==="crown"?.35:.7}:{}));a.position.y=1.65,a.castShadow=!0,e.add(n,s,a),e.position.set(.14,-.06,.32),e.rotation.set(.35,0,-.55),i.swordMount.add(e);const o=i.slash.material;o instanceof Ee&&o.color.setHex(t.trail);const c=i.slashTrail.material;c instanceof Ee&&c.color.setHex(t.trail)}function a_(i){i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0,i.slash.visible=!1,i.slashTrail.visible=!1,i.leftArm.rotation.x=0,i.rightArm.rotation.x=0,i.leftArm.rotation.z=0,i.rightArm.rotation.z=0,i.leftLeg.rotation.x=0,i.rightLeg.rotation.x=0,i.leftLeg.rotation.z=0,i.rightLeg.rotation.z=0}function ir(i){i.leftLeg.rotation.x=Bh,i.rightLeg.rotation.x=Bh}function bo(i,t){i.leftArm.rotation.x=t,i.rightArm.rotation.x=t,i.leftArm.rotation.z=-.08,i.rightArm.rotation.z=.08}function wo(i,t){i.leftArm.rotation.x=-2.42+t,i.rightArm.rotation.x=-2.42-t,i.leftArm.rotation.z=-.24,i.rightArm.rotation.z=.24}function o_(i){switch(i){case"horse":return{y:-se+.16,z:.04};case"seat":case"coaster":case"bumper":case"ship":case"drop":case"swing":return{y:-1.8399999999999999,z:.06};default:{const t=i;throw new Error(`Unhandled ride pose ${t}`)}}}function $i(i,t,e){const n=Math.sin(e*6)*.08;switch(a_(i),t){case"horse":i.flip.rotation.x=-.08,i.leftLeg.rotation.x=-1.05,i.rightLeg.rotation.x=-1.05,i.leftLeg.rotation.z=.62,i.rightLeg.rotation.z=-.62,bo(i,-1.18);break;case"coaster":i.flip.rotation.x=-.08,ir(i),wo(i,n);break;case"bumper":i.flip.rotation.x=-.06,ir(i),bo(i,-1.18);break;case"seat":case"ship":i.flip.rotation.x=-.04,ir(i),bo(i,-.72);break;case"drop":i.flip.rotation.x=-.08,ir(i),wo(i,n*.5);break;case"swing":i.flip.rotation.x=-.06,ir(i),wo(i,n);break;default:{const s=t;throw new Error(`Unhandled ride pose ${s}`)}}}function _l(i,t,e,n,s){i.leftArm.rotation.z=-.227,i.rightArm.rotation.z=.227,i.leftLeg.rotation.z=-.122,i.rightLeg.rotation.z=.122,i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0;const r=e&&!n?Math.sin(t)*.95:0;if(e&&!n&&(i.flip.position.y=Math.abs(Math.sin(t))*.08),i.leftLeg.rotation.x=r,i.rightLeg.rotation.x=-r,i.leftArm.rotation.x=-r,s>0){const a=1-s/.28;i.rightArm.rotation.x=-1.4+a*2.4,i.rightArm.rotation.z=-.4+a*.8,i.slash.visible=!0,i.slashTrail.visible=!0,i.slash.rotation.z=-.8+a*1.8,i.slashTrail.rotation.z=-1.15+a*1.8;const o=i.slash.material;o instanceof Ee&&(o.opacity=Math.max(0,.95-a));const c=i.slashTrail.material;c instanceof Ee&&(c.opacity=Math.max(0,.55-a*.7))}else i.rightArm.rotation.x=r,i.rightArm.rotation.z=.227,i.slash.visible=!1,i.slashTrail.visible=!1;n&&(i.flip.position.y=0,i.flip.rotation.x=0,i.flip.rotation.z=0,i.leftLeg.rotation.x=.22,i.rightLeg.rotation.x=-.22,i.leftArm.rotation.x=-2.85,i.leftArm.rotation.z=.12,s<=0&&(i.rightArm.rotation.x=-2.85,i.rightArm.rotation.z=-.12))}const $h=["none","bacon","spiky","long","ponytail","pigtails","curly","sidesweep","bob"],Zh=[3875860,5125166,1710618,16175973,7162945,12986408],Kh=["smile","smile","chill","winning","superhappy","tongue"],Jh=["tee","hoodie","denim","graphic","bacon","flannel"],Qh=["none","none","none","cap","beanie","visor"];function Eo(i){if(i%5===0)return{shirt:879020,pants:4953931,skin:16108848,face:!0,faceStyle:"smile",hair:"none",outfit:"tee",pantsStyle:"jeans",accessory:"none",accent:879020,arms:"skin",shoe:16108848,shoeStyle:"white"};if(i%5===1)return{shirt:4869975,pants:1718891,skin:15843965,face:!0,faceStyle:"smile",hair:"bacon",hairColor:3875860,outfit:"bacon",pantsStyle:"jeans",accessory:"none",accent:7175304,shoeStyle:"tan"};const t=[4367861,11225020,16754470,2533018,15684432,8280002];return{shirt:t[i%t.length],pants:i%2===0?3622735:2001125,skin:16108848,face:!0,faceStyle:Kh[i%Kh.length],accessory:Qh[i%Qh.length],accent:t[(i+2)%t.length],outfit:Jh[i%Jh.length],hair:$h[i%$h.length],hairColor:Zh[i%Zh.length],pantsStyle:i%2===0?"jeans":"shorts",backpack:i%4===0,shoeStyle:["tan","red","white","black","blue"][i%5]}}const yd=new C(28,46,18).normalize();function l_(){const i=new _i({side:rn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:yd.clone()},night:{value:0},golden:{value:0}},vertexShader:`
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
    `}),t=new Z(new Ot(340,28,18),i);return t.frustumCulled=!1,t}function c_(){const t=new Float32Array(540);for(let s=0;s<180;s++){const r=Math.random()*Math.PI*2,a=.18+Math.random()*.78,o=Math.sqrt(Math.max(.05,1-a*a));t[s*3]=Math.cos(r)*o*300,t[s*3+1]=a*300,t[s*3+2]=Math.sin(r)*o*300}const e=new Ae;e.setAttribute("position",new je(t,3));const n=new Fa(e,new Ni({color:16054271,size:1.8,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return n.frustumCulled=!1,n}function h_(i,t,e,n){i.traverse(s=>{if(!(s instanceof Z))return;const r=s.material;r instanceof _i&&r.uniforms.night&&(r.uniforms.night.value=e,r.uniforms.golden.value=n),r instanceof Ee&&s.geometry instanceof Ot&&(r.opacity=s.geometry.parameters.radius>10?.28*(1-e):1,r.transparent=!0,r.color.setHex(e>.55?14542591:n>.4?16765066:16774340))}),t&&t.material instanceof Ni&&(t.material.opacity=Math.max(0,e*.95))}function u_(){const i=new Z(new Ot(7.5,16,12),new Ee({color:16774340,fog:!1}));i.position.copy(yd).multiplyScalar(210);const t=new Z(new Ot(13,16,12),new Ee({color:16769154,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));return i.add(t),i}function d_(){const i=[],t=new La({color:16777215,transparent:!0,opacity:.88});for(let e=0;e<12;e++){const n=new Ut,s=(r,a,o,c)=>{const l=new Z(new Ot(r,12,10),t);l.position.set(a,o,c),l.scale.y=.62,n.add(l)};s(3.1,0,0,0),s(2.2,2.8,.25,.3),s(1.9,-2.5,.1,-.25),s(1.6,.5,.85,.35),s(1.3,1.4,-.15,-1.1),n.position.set(-110+e*20,26+e%4*2.4,-70+e%5*28),n.userData.speed=.45+e%3*.12,i.push(n)}return i}function f_(i){const t=new La({color:6134346}),e=new La({color:7311202}),n=new Ot(1,12,8),s=[];for(let g=0;g<18;g++){const _=g/18*Math.PI*2,p=168+g%3*10;s.push([Math.cos(_)*p,Math.sin(_)*p,18+g%4*4,10+g%3*3])}const r=new pn(n,t,s.length),a=new Te;s.forEach(([g,_,p,m],M)=>{a.position.set(g,m*.15,_),a.scale.set(p,m,p*.85),a.updateMatrix(),r.setMatrixAt(M,a.matrix)}),r.castShadow=!1,r.receiveShadow=!1,i.add(r);const o=[];for(let g=0;g<14;g++){const _=g/14*Math.PI*2+.2;o.push([Math.cos(_)*210,Math.sin(_)*210])}const c=new pn(n,e,o.length);o.forEach(([g,_],p)=>{a.position.set(g,4,_),a.scale.set(28,16,22),a.updateMatrix(),c.setMatrixAt(p,a.matrix)}),i.add(c);const l=new wt(.4,.55,3.2,5),h=new Ot(2.1,7,5),d=[];for(let g=0;g<28;g++){const _=g/28*Math.PI*2,p=148+g%4*3;d.push([Math.cos(_)*p,Math.sin(_)*p])}const u=new pn(l,O(7162945),d.length),f=new pn(h,ka(3046706),d.length);d.forEach(([g,_],p)=>{a.position.set(g,1.6,_),a.scale.setScalar(1),a.updateMatrix(),u.setMatrixAt(p,a.matrix),a.position.set(g,4.1,_),a.scale.setScalar(.9+p%3*.12),a.updateMatrix(),f.setMatrixAt(p,a.matrix)}),u.castShadow=!1,f.castShadow=!1,i.add(u,f)}function p_(i,t){const e=[],n=new Map;for(const[l,h]of t){const d=Math.abs(l)<8?`z:${l.toFixed(1)}`:`x:${h.toFixed(1)}`,u=n.get(d)??[];u.push([l,h]),n.set(d,u)}for(const l of n.values()){l.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);for(let h=0;h<l.length-1;h++){const[d,u]=l[h],[f,g]=l[h+1];if(!(Math.hypot(f-d,g-u)>14))for(let p=1;p<=5;p++){const m=p/6,M=Math.sin(m*Math.PI)*.55,T=new C(d+(f-d)*m,4.15-M,u+(g-u)*m);e.push(T)}}}if(!e.length)return;const s=O(16774064,{emissive:new It(16769154),emissiveIntensity:1.15,roughness:.28});s.userData.baseGlow=1.15;const r=new pn(new Ot(.11,6,5),s,e.length),a=new Te;e.forEach((l,h)=>{a.position.copy(l),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!1,i.add(r);const o=[];for(const l of n.values()){l.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);for(let h=0;h<l.length-1;h++){const[d,u]=l[h],[f,g]=l[h+1];if(Math.hypot(f-d,g-u)>14)continue;let _=new C(d,4.2,u);for(let p=1;p<=6;p++){const m=p/6,M=Math.sin(m*Math.PI)*.55,T=new C(d+(f-d)*m,4.2-M,u+(g-u)*m);o.push(_.x,_.y,_.z,T.x,T.y,T.z),_=T}}}const c=new Ae;c.setAttribute("position",new ae(o,3)),i.add(new ap(c,new Zu({color:7166528,transparent:!0,opacity:.7})))}function m_(i){const t=[],e=[15022389,16763432,2001125,4431943,11225020,16740419],n=[{x1:-16,z1:18,x2:16,z2:18,y:6.2},{x1:-16,z1:-2,x2:16,z2:-2,y:6.2},{x1:-8,z1:70,x2:8,z2:70,y:7.4}];for(const s of n)for(let a=0;a<9;a++){const o=(a+.5)/9,c=new Z(new on(.28,.7,3),O(e[a%e.length],{roughness:.48,metalness:.02,clearcoat:.2}));c.position.set(s.x1+(s.x2-s.x1)*o,s.y,s.z1+(s.z2-s.z1)*o),c.rotation.x=Math.PI,c.userData.phase=a*.7+s.z1,i.add(c),t.push(c)}return t}function g_(i,t){const e=[],n=[15753874,16772696,16740419,11225020,16777215,15684432];t.forEach(([o,c],l)=>{for(let h=0;h<6;h++){const d=h/6*Math.PI*2;e.push({x:o+Math.cos(d)*.85,z:c+Math.sin(d)*.85,color:n[(l+h)%n.length]})}});const s=new pn(new wt(.03,.04,.28,4),ka(3046706),e.length),r=new pn(new Ot(.12,6,5),O(16777215),e.length),a=new Te;e.forEach((o,c)=>{a.position.set(o.x,.16,o.z),a.updateMatrix(),s.setMatrixAt(c,a.matrix),a.position.set(o.x,.34,o.z),a.updateMatrix(),r.setMatrixAt(c,a.matrix),r.setColorAt(c,new It(o.color))}),s.castShadow=!1,r.castShadow=!1,r.instanceColor&&(r.instanceColor.needsUpdate=!0),i.add(s,r)}function x_(i){const t=[{x:-5.5,z:56,yaw:.2,text:"PLAZA & RIDES"},{x:5.5,z:30,yaw:-.4,text:"FOOD COURT"},{x:-18,z:12,yaw:1.2,text:"TYCOON YARD"},{x:14,z:-16,yaw:-.8,text:"CAROUSEL"},{x:64,z:20,yaw:-1.1,text:"THRILL PLAZA"},{x:20,z:-64,yaw:.3,text:"NORTH WING"}];for(const e of t){const n=new Ut;n.position.set(e.x,0,e.z),n.rotation.y=e.yaw;const s=new Z(new wt(.08,.1,2.6,6),De(9479342));s.position.y=1.3;const r=new Z(new q(2.4,.7,.1),O(1402304));r.position.set(.7,2.15,0);const a=un(e.text,"#fffde7","rgba(13, 71, 161, 0.82)");a.position.set(.7,2.15,.12),a.scale.set(2.6,.7,1),n.add(s,r,a),i.add(n)}}function __(i){const t=[],e=O(11789820,{emissive:new It(5227511),emissiveIntensity:.45,transparent:!0,opacity:.72,roughness:.12,metalness:.05});e.userData.baseGlow=.45;for(let o=0;o<6;o++){const c=o/6*Math.PI*2,l=new Z(new wt(.05,.09,1.6,6),e);l.position.set(Math.cos(c)*1.7,1.7,Math.sin(c)*1.7),l.castShadow=!1,i.add(l),t.push(l)}const n=48,s=new Float32Array(n*3);for(let o=0;o<n;o++)s[o*3]=(Math.random()-.5)*2.4,s[o*3+1]=2.2+Math.random()*2.2,s[o*3+2]=(Math.random()-.5)*2.4;const r=new Ae;r.setAttribute("position",new je(s,3));const a=new Fa(r,new Ni({color:14808574,size:.18,transparent:!0,opacity:.7,depthWrite:!1}));return i.add(a),{jets:t,mist:a}}function v_(i,t,e){for(const n of i.clouds)n.position.x+=t*n.userData.speed,n.position.x>130&&(n.position.x=-130);for(const n of i.pennants)n.rotation.z=Math.sin(e*3.2+n.userData.phase)*.28,n.rotation.y=Math.sin(e*2.1+n.userData.phase)*.18;for(let n=0;n<i.jets.length;n++){const s=i.jets[n],r=.85+Math.sin(e*4+n)*.22;s.scale.y=r,s.position.y=1.35+r*.45}if(i.mist){const n=i.mist.geometry.getAttribute("position");if(n instanceof je){for(let s=0;s<n.count;s++){let r=n.getY(s)+t*(.7+s%5*.08);r>4.6&&(r=2.1),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(e*2+s)*t*.15)}n.needsUpdate=!0}}}class M_ extends Wu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new q;t.deleteAttribute("uv");const e=new gl({side:rn}),n=new gl,s=new Lp(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Z(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new pn(t,n,6),o=new Te;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Z(t,Es(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Z(t,Es(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new Z(t,Es(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new Z(t,Es(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new Z(t,Es(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new Z(t,Es(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Es(i){return new La({color:0,emissive:16777215,emissiveIntensity:i})}function S_(i){const t=[];return i.traverse(e=>{if(!(e instanceof Z))return;const n=e.material;n instanceof Hn&&(n.userData.baseEmissive=n.emissive.clone(),n.userData.baseIntensity=n.emissiveIntensity,t.push(n))}),t}function To(i){const t=new Ut;for(let n=0;n<3;n++){const s=new Z(new Ot(.12+n*.03,8,6),O(16764370,{transparent:!0,opacity:.72,emissive:new It(16747136),emissiveIntensity:.55}));s.position.set((n-1)*.2,.72+n*.16,.08),t.add(s)}const e=new Z(new Ot(.07,8,6),O(16732754,{emissive:new It(16717636),emissiveIntensity:1.2}));return e.position.set(.28,.86,.12),t.add(e),i.head.add(t),t}function jh(i,t){var n;const e=new Z(new Ot(1.28,24,16),O(t,{roughness:.35,metalness:.02}));e.scale.set(1.05,.92,.62),e.position.y=3.5,e.castShadow=!0,(n=i.torso.parent)==null||n.add(e)}function y_(i){let t,e=null,n=null;const s=new Ut;switch(i){case"scout":{t=Pi({shirt:15684432,pants:6111287,skin:16108848,face:!0,faceStyle:"angry",accessory:"none",accent:12986408,outfit:"hoodie",hair:"spiky",hairColor:4073251,pantsStyle:"jeans",shoeStyle:"black"}),e=To(t),s.scale.setScalar(1);break}case"heavy":{t=Pi({shirt:2635155,pants:2171169,skin:15843965,face:!0,faceStyle:"furious",accessory:"none",accent:16766287,outfit:"varsity",hair:"bacon",hairColor:2171169,pantsStyle:"jeans",backpack:!0,shoeStyle:"black"}),jh(t,1713022),e=To(t),s.scale.setScalar(1.22);break}case"boss":{t=Pi({shirt:4854924,pants:3218322,skin:16108848,face:!0,faceStyle:"rage",accessory:"none",accent:16717636,outfit:"varsity",hair:"spiky",hairColor:1710618,pantsStyle:"jeans",shoeStyle:"red"}),jh(t,6953882),e=To(t),n=new Z(new ue(2.45,.11,8,28),O(16717636,{emissive:new It(16717636),emissiveIntensity:1.25,transparent:!0,opacity:.85})),n.rotation.x=Math.PI/2,n.position.y=.16,t.root.add(n);const r=new Z(new q(.7,.42,.08),O(16773494,{emissive:new It(16771584),emissiveIntensity:.7}));r.position.set(0,3.7,.64),t.root.add(r),s.scale.setScalar(1.58);break}default:{const r=i;throw new Error(`Unhandled customer ${r}`)}}return s.add(t.root),{root:s,kind:i,body:t,leftArm:t.leftArm,rightArm:t.rightArm,leftLeg:t.leftLeg,rightLeg:t.rightLeg,steam:e,aura:n,flashMats:S_(s)}}function b_(i,t,e,n,s){_l(i.body,t,e,n>.12,0);const r=e?Math.abs(Math.sin(t*1.15))*.16:0;i.root.position.y=n+r,i.leftArm.rotation.z=e?.18:.08,i.rightArm.rotation.z=e?-.18:-.08,i.steam&&i.steam.children.forEach((a,o)=>{a.position.y=1.02+o*.2+Math.sin(s*7+o)*.08,a.scale.setScalar(.85+Math.abs(Math.sin(s*5+o))*.35)}),i.aura&&i.aura.material instanceof Hn&&(i.aura.rotation.z=s*1.4,i.aura.material.emissiveIntensity=1.05+Math.sin(s*5)*.4,i.aura.material.userData.baseIntensity=i.aura.material.emissiveIntensity)}function w_(i,t){const e=Math.max(0,Math.min(1,t));if(i.kind==="scout"){i.rightArm.rotation.x=-2.2*e,i.leftArm.rotation.x=-.7*e,i.rightArm.rotation.z=.4*e;return}i.leftLeg.rotation.x=-.85*e,i.rightLeg.rotation.x=.35*e,i.leftArm.rotation.x=-1.4*e,i.rightArm.rotation.x=-1.4*e,i.body.root.position.y=.18*e}function E_(i,t){if(!(t<=.02))for(const e of i.flashMats){const n=typeof e.userData.baseIntensity=="number"?e.userData.baseIntensity:e.emissiveIntensity;n<.45||(e.emissiveIntensity=n+t*1.4)}}function T_(i,t){for(const e of i.flashMats){const n=e.userData.baseEmissive,s=typeof e.userData.baseIntensity=="number"?e.userData.baseIntensity:e.emissiveIntensity;t>.05?(e.emissive.setRGB(t,t*.22,t*.12),e.emissiveIntensity=1.05):n&&(e.emissive.copy(n),e.emissiveIntensity=s)}}function Ao(i){switch(i){case"scout":return{name:"Grumpy Guest",hp:3,bounty:12,coins:2,speed:6.4,plateY:8.5};case"heavy":return{name:"Raging VIP",hp:7,bounty:28,coins:3,speed:4.5,plateY:10.1};case"boss":return{name:"Mega Critic Boss",hp:16,bounty:90,coins:5,speed:3.7,plateY:12.4};default:{const t=i;throw new Error(`Unhandled customer ${t}`)}}}const oa=["😡","REFUND!","NO STARS!","TOO SLOW!"];function N(i,t,e=0,n=0,s=0){const r=new Z(i,t);return r.position.set(e,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function Be(i,t=.7){return O(i,{emissive:new It(i),emissiveIntensity:t,roughness:.28})}function Bs(i,t,e,n,s,r,a){for(let o=0;o<e;o++){const c=o/e*Math.PI*2,l=N(new Ot(.14,6,5),Be(o%2?r:a,1.05),Math.cos(c)*n,s,Math.sin(c)*n);l.castShadow=!1,l.userData.chase=o,i.add(l),t.marquees.push(l)}}function mn(i,t,e,n,s=0){const r=new Ut;return r.position.set(t,e,n),r.rotation.y=s,i.add(r),r}function A_(){return{carousel:[],ferris:[],pirate:[],coaster:[],droptower:[],bumpers:[],teacups:[],flume:[],swinger:[],haunted:[],rocket:[]}}function R_(i,t){const e={carousel:null,horses:[],ferris:null,coasterCurve:null,coasterTrain:null,pirate:null,dropCarriage:null,dropBeacon:null,bumpers:[],bumperBounds:null,fountain:null,teacups:null,teacupCups:[],flumeCurve:null,flumeBoats:[],flumeT:0,flumeSplash:null,swinger:null,swings:[],hauntedCurve:null,hauntedCarts:[],hauntedT:0,rocketHub:null,cottonSpinners:[],seats:A_(),benchSeats:[],marquees:[],pennants:[],jets:[],mist:null,nightBoost:0},n=Hx(),s=O(11576460,{roughness:.7,metalness:.02,clearcoat:.08}),r=(l,h,d,u)=>{const f=n.clone();f.repeat.set(Math.max(1,l/4),Math.max(1,h/4)),f.needsUpdate=!0;const g=N(new q(l,.16,h),O(16777215,{map:f,roughness:.62,metalness:.04,clearcoat:.18}),d,.09,u);g.castShadow=!1,i.add(g),l>=h?(i.add(N(new q(l,.18,.22),s,d,.12,u+h/2)),i.add(N(new q(l,.18,.22),s,d,.12,u-h/2))):(i.add(N(new q(.22,.18,h),s,d+l/2,.12,u)),i.add(N(new q(.22,.18,h),s,d-l/2,.12,u)))};r(12,196,0,4),r(196,10,0,8),r(8,96,48,-8),r(8,88,-48,0),r(70,8,8,40),r(56,8,-10,-28),r(10,150,78,-8),r(120,9,28,-78),r(9,70,78,48),r(46,8,86,-28),e.fountain=C_();const a=__(e.fountain);e.jets=a.jets,e.mist=a.mist,i.add(e.fountain),t.addSolid(0,8,7.2,7.2,1.3,!1),i.add(P_()),t.addSolid(-7.2,80,2.2,2.2,11,!1),t.addSolid(7.2,80,2.2,2.2,11,!1),t.addSolid(-12.5,78.5,4.2,3.4,3.2,!1),t.addSolid(12.5,78.5,4.2,3.4,3.2,!1);const o=[];for(let l=-5;l<=5;l++)l!==0&&o.push([-10,l*12],[10,l*12+4],[l*14,52],[l*14,-52]);o.push([-98,20],[98,-10],[-96,-48],[100,56],[-30,78],[34,82],[-88,64],[96,-64],[-40,-96],[18,-100],[88,-96]),L_(i,o);const c=[];for(let l=-96;l<=96;l+=12)c.push([-7.2,l],[7.2,l]);for(let l=-84;l<=84;l+=12)Math.abs(l)<8||c.push([l,14.2],[l,1.8]);for(let l=-84;l<=72;l+=12)c.push([70.8,l],[85.2,l]);for(let l=-36;l<=96;l+=12)c.push([l,-71.8],[l,-84.2]);I_(i,c),p_(i,c),e.pennants=m_(i),x_(i);for(const[l,h]of[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[72,8],[72,-36],[72,-64],[24,-72],[-8,-72],[88,40]]){const d=D_(l,h);i.add(d),e.benchSeats.push({mount:mn(d,-1.28,.71,.32,0),pose:"seat"},{mount:mn(d,1.28,.71,.32,0),pose:"seat"}),i.add(N_(l+2.4,h)),i.add(U_(l-2.2,h+1.2))}return g_(i,[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[-13.6,16],[18.4,16],[4.2,10.2],[-4.2,5.8],[20,2],[-22,36],[46,-20],[72,8],[72,-36],[24,-72],[88,40]]),F_(i),O_(i,t),e}function C_(){const i=new Ut;i.position.set(0,0,8);const t=N(new wt(4.4,4.8,.7,28),O(15527921),0,.35,0),e=N(new wt(3.8,3.8,.18,28),Be(5227511,.35),0,.72,0);e.castShadow=!1;const n=N(new wt(.45,.6,2.4,12),O(16119285),0,1.8,0),s=N(new wt(1.5,1.1,.35,16),O(16777215),0,3.05,0),r=N(new Ot(.35,10,8),Be(11789820,.8),0,3.7,0);r.castShadow=!1,r.userData.spray=!0,i.add(t,e,n,s,r);const a=un("CENTRAL PLAZA","#fff8e1");return a.position.set(0,5.4,0),i.add(a),i}function P_(){const i=new Ut,t=N(new q(2.2,11,2.2),O(12986408),-7.2,5.5,80),e=N(new q(2.2,11,2.2),O(12986408),7.2,5.5,80),n=N(new ue(7.2,.55,8,24,Math.PI),O(16766287),0,11,80);n.rotation.z=Math.PI;const s=N(new q(12.5,1.6,.3),O(1402304),0,12.6,80),r=un("THEME PARK","#fffde7");r.position.set(0,14.4,80),i.add(t,e,n,s,r);for(const a of[-12.5,12.5]){const o=N(new q(4.2,3.2,3.4),O(16775393),a,1.6,78.5),c=N(new q(4.8,.35,4),O(15022389),a,3.35,78.5),l=N(new q(2.2,1.2,.08),Be(8508666,.25),a,1.8,80.25);l.castShadow=!1,i.add(o,c,l)}return i}function L_(i,t){const e=new wt(.28,.38,2.4,6),n=new Ot(1.55,8,6),s=new pn(e,O(7162945),t.length),r=new pn(n,ka(4431943),t.length),a=new Te;t.forEach(([o,c],l)=>{a.position.set(o,1.2,c),a.scale.setScalar(.9+l%3*.12),a.updateMatrix(),s.setMatrixAt(l,a.matrix),a.position.set(o,3.1,c),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),s.castShadow=!0,r.castShadow=!1,i.add(s,r)}function I_(i,t){const e=new pn(new wt(.1,.14,4.2,6),O(3622735),t.length),n=Be(16769154,.95);n.userData.baseGlow=.95;const s=new pn(new Ot(.38,8,6),n,t.length),r=new Te;t.forEach(([a,o],c)=>{r.position.set(a,2.1,o),r.scale.setScalar(1),r.updateMatrix(),e.setMatrixAt(c,r.matrix),r.position.set(a,4.35,o),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}),e.castShadow=!1,s.castShadow=!1,i.add(e,s)}function D_(i,t){const e=new Ut;e.position.set(i,0,t);const n=O(16777215,{map:Sr(),roughness:.58,metalness:.04,clearcoat:.16});return e.add(N(new q(5.8,.18,2.15),n,0,.62,.28)),e.add(N(new q(5.8,1.45,.14),n,0,1.38,-1.92)),e.add(N(new q(.14,.56,1.55),De(9479342),-2.45,.3,.18)),e.add(N(new q(.14,.56,1.55),De(9479342),2.45,.3,.18)),e}function N_(i,t){const e=new Ut;return e.position.set(i,0,t),e.add(N(new wt(.7,.6,.55,10),O(12364452),0,.28,0)),e.add(N(new Ot(.55,8,6),O(6732650),0,.85,0)),e.add(N(new Ot(.16,6,5),O(15753874),.2,1.15,.1)),e}function U_(i,t){return N(new wt(.32,.28,.9,10),O(4545124),i,.45,t)}function F_(i){const t=(e,n,s,r)=>{const a=N(new Ot(1,12,8),ka(3046706),s,.7,r);a.scale.set(e,.85,n),a.castShadow=!1,i.add(a)};for(let e=-88;e<=64;e+=8)e>24&&e<40||t(1.5,2.4,64.5,e);for(let e=-28;e<=92;e+=8)t(2.4,1.5,e,-66);for(let e=44;e<=68;e+=8)t(1.4,2.2,62,e)}function O_(i,t){const e=[];for(let a=-112;a<=112;a+=4)Math.abs(a)<10||e.push([a,114],[a,-114]);for(let a=-110;a<=110;a+=4)a>24&&a<40?e.push([-114,a]):e.push([114,a],[-114,a]);const n=new pn(new q(.16,1.8,.16),O(4073251),e.length),s=new Te;e.forEach(([a,o],c)=>{s.position.set(a,.9,o),s.updateMatrix(),n.setMatrixAt(c,s.matrix)}),n.castShadow=!1,i.add(n);const r=(a,o,c,l)=>{const h=N(new q(a,.08,o),O(6111287),c,1.45,l);h.castShadow=!1,i.add(h)};r(102,.08,-61,114),r(102,.08,61,114),r(224,.08,0,-114),r(.08,136,114,-46),r(.08,72,114,76),r(.08,224,-114,0),t.addSolid(-61,114,102,.4,1.8,!1),t.addSolid(61,114,102,.4,1.8,!1),t.addSolid(0,-114,224,.4,1.8,!1),t.addSolid(114,-46,.4,136,1.8,!1),t.addSolid(114,76,.4,72,1.8,!1),t.addSolid(-114,0,.4,224,1.8,!1)}function z_(i,t,e){const n=new Ut;n.position.set(20,0,-8);const s=N(new wt(9.3,9.5,.85,32),O(16777215,{map:xd("#f0b429"),roughness:.4,metalness:.12}),0,.5,0),r=N(new ue(9.3,.14,8,32),De(16766287),0,.95,0);r.rotation.x=Math.PI/2,n.add(s,r),Bs(n,t,16,9.05,1.05,16773494,16747136);const a=new Ut;for(let l=0;l<12;l++){const h=N(new wt(9.5,9.7,.2,8,1,!1,l/12*Math.PI*2,Math.PI/6),O(16777215,{map:rs(l%2?"#ffffff":"#e53935",l%2?"#ffebee":"#ffffff"),roughness:.46}),0,9.15,0);h.rotation.x=.16,a.add(h);const d=N(new Ot(.16,6,5),Be(16774557,1),Math.cos(l/12*Math.PI*2)*9.1,8.8,Math.sin(l/12*Math.PI*2)*9.1);d.castShadow=!1,a.add(d)}const o=N(new on(9.7,2.6,16),O(12986408),0,10.45,0),c=N(new Ot(.42,10,8),O(16766287),0,11.95,0);a.add(o,c),n.add(a),t.horses=[],t.seats.carousel=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,d=new Ut;d.position.set(Math.cos(h)*6.35,2.42,Math.sin(h)*6.35),d.rotation.y=-h+Math.PI/2;const u=l%2?16777215:16764032,f=N(new es(.9,2.05,4,8),O(u),0,.22,0);f.rotation.z=Math.PI/2;const g=N(new es(.3,.85,3,6),O(u),1.28,.95,0);g.rotation.z=-.55;const _=N(new Ot(.42,8,6),O(l%2?16448250:16769202),1.82,1.42,0),p=N(new q(1.7,.22,1.95),O(12986408),-.08,1.12,0);d.add(f,g,_,p),d.userData.baseY=2.42,d.userData.phase=l*.8,n.add(d),t.horses.push(d);const m=N(new wt(.09,.09,7.6,8),De(16769154),Math.cos(h)*6.35,5.15,Math.sin(h)*6.35);n.add(m),t.seats.carousel.push({mount:mn(d,-.08,1.23,0,Math.PI/2),pose:"horse"})}i.add(n),t.carousel=n,e.addSolid(20,-8,16,16,.95,!0)}function B_(i,t,e){const o=new Ut;o.position.set(50,18,-36);const c=N(new ue(14,.26,8,48),De(16119802),0,0,.45),l=N(new ue(14,.26,8,48),De(16119802),0,0,-.45),h=Be(4244735,.85),d=Be(16744619,.85);h.userData.baseGlow=.85,d.userData.baseGlow=.85;const u=N(new ue(14,.08,8,48),h,0,0,.72),f=N(new ue(14,.08,8,48),d,0,0,-.72);u.castShadow=!1,f.castShadow=!1,o.add(c,l,u,f),Bs(o,t,18,14,0,16773494,8444159),t.seats.ferris=[];for(let p=0;p<12;p++){const m=p/12*Math.PI*2,M=N(new wt(.08,.08,14,6),O(13621468),Math.cos(m)*14*.5,Math.sin(m)*14*.5,0);M.rotation.z=m-Math.PI/2,o.add(M);const T=new Ut;T.position.set(Math.cos(m)*14,Math.sin(m)*14,0);const w=N(new wt(.08,.08,3.4,6),O(9479342),0,1.7,0),A=N(new q(4.9,.18,6.3),O(p%2?16772696:16740419),0,-2.72,.15),b=N(new q(3.35,.3,1.75),O(6111287),0,-2.38,-.12),x=N(new q(3.35,1.95,.14),O(5125166),0,-1.38,-2.28),y=N(new q(.1,.95,5.6),O(16775393),-2.35,-2.05,.2),L=N(new q(.1,.95,5.6),O(16775393),2.35,-2.05,.2),R=N(new q(4.5,.18,.12),O(16775393),0,-.92,2.55),F=N(new on(2.7,.7,4),O(1402304),0,3.85,.1);F.rotation.y=Math.PI/4;const z=N(new q(.1,5.4,.1),O(16775393),-2.3,.05,2.85),D=N(new q(.1,5.4,.1),O(16775393),2.3,.05,2.85),H=N(new q(.1,5.4,.1),O(16775393),-2.3,.05,-2.75),G=N(new q(.1,5.4,.1),O(16775393),2.3,.05,-2.75);T.add(w,A,b,x,y,L,R,F,z,D,H,G),T.userData.cabin=!0,o.add(T),t.seats.ferris.push({mount:mn(T,0,-2.23,-.06,0),pose:"seat"})}const g=N(new wt(1.35,1.35,1.4,16),O(16766287),0,0,0);g.rotation.x=Math.PI/2,o.add(g);for(let p=0;p<12;p++){const m=p/12*Math.PI*2,M=N(new Ot(.18,6,5),Be(16773494,1),Math.cos(m)*1.6,Math.sin(m)*1.6,.85);M.castShadow=!1,o.add(M)}i.add(o);const _=p=>{const m=N(new wt(.34,.5,20,8),De(11583173),50+p*4.2,9.2,-36);m.rotation.z=p*.26,i.add(m)};_(-1),_(1),i.add(N(new q(10,.55,4),O(5533306),50,.3,-36)),t.ferris=o,e.addSolid(50,-36,10,5,1.2,!1)}function k_(i,t,e){const n=new vr([new C(-42,2.2,-42),new C(-34,8.5,-52),new C(-22,14.5,-58),new C(-12,7.2,-52),new C(-16,4.4,-40),new C(-28,9.6,-34),new C(-40,3.4,-32),new C(-48,2.4,-38)],!0);t.coasterCurve=n;const s=De(15527921);for(const l of[-.38,.38]){const h=n.getSpacedPoints(120).map((f,g,_)=>{const m=_[(g+1)%_.length].clone().sub(f).normalize(),M=new C(-m.z,0,m.x).normalize().multiplyScalar(l);return f.clone().add(M)}),d=new vr(h,!0),u=new Z(new Vl(d,168,.09,6,!0),s);u.castShadow=!0,i.add(u)}const r=n.getSpacedPoints(18);for(const l of r)l.y<2.6||(i.add(N(new wt(.16,.2,l.y,6),O(7901340),l.x,l.y/2,l.z)),i.add(N(new q(1.1,.12,.12),O(9479342),l.x,l.y-.2,l.z)));const a=N(new q(10,.45,6.2),O(16777215,{map:Sr(),roughness:.55}),-42,2.15,-42),o=N(new q(10.6,.28,6.8),O(16777215,{map:rs("#c62828","#fff8e1"),roughness:.48}),-42,7.1,-42);i.add(a,o);for(let l=0;l<8;l++){const h=N(new Ot(.12,6,5),Be(l%2?16773494:16747136,1.05),-46.2+l*1.2,6.85,-38.7);h.castShadow=!1,h.userData.chase=l,i.add(h),t.marquees.push(h)}for(const l of[-44.6,-39.4])i.add(N(new q(9.2,.12,.12),O(16774557),-42,3.4,l));e.addSolid(-42,-42,10,6.2,2.4,!0);const c=new Ut;t.seats.coaster=[];for(let l=0;l<4;l++){const h=new Ut;h.userData.offset=l*.058;const d=N(new q(3.55,.7,5.8),O(l===0?16772696:2733814),0,.15,.35),u=N(new q(3.15,.3,1.7),O(3622735),0,.62,-.15),f=N(new q(3.15,1.75,.14),O(2503224),0,1.52,-2.22),g=N(new q(2.95,.12,.12),O(15658734),0,2.16,1.45);h.add(d,u,f,g),c.add(h),t.seats.coaster.push({mount:mn(h,0,.77,-.08,0),pose:"coaster"})}i.add(c),t.coasterTrain=c}function G_(i,t,e){i.add(N(new q(1.3,14,1.3),O(6111287),54-9.3,7,8)),i.add(N(new q(1.3,14,1.3),O(6111287),54+9.3,7,8)),i.add(N(new q(20.2,.8,1.4),O(5125166),54,14.1,8));const r=new Ut;r.position.set(54,13.2,8);const a=N(new q(16.4,2.1,10.2),O(7162945),0,-4.1,0),o=N(new on(3.1,3.4,4),O(6111287),9,-4,0);o.rotation.z=-Math.PI/2;const c=N(new q(1.5,2.6,9.4),O(5125166),-8.4,-3.8,0),l=N(new q(16,.45,.2),O(9268835),0,-2.75,4.7),h=N(new q(16,.45,.2),O(9268835),0,-2.75,-4.7),d=N(new q(15.4,.24,9.3),O(16777215,{map:Sr(),roughness:.56}),0,-2.95,0);r.add(a,o,c,l,h,d),t.seats.pirate=[];for(const p of[-2.55,2.55])for(let m=-2;m<=2;m++)r.add(N(new q(2.85,.32,1.7),O(4073251),m*3.05,-2.48,p)),r.add(N(new q(2.85,1.55,.14),O(5125166),m*3.05,-1.62,p+Math.sign(p)*1.72)),t.seats.pirate.push({mount:mn(r,m*3.05,-2.32,p,p>0?Math.PI:0),pose:"ship"});const u=N(new wt(.14,.18,7.2,8),O(15723497),.2,.8,0),f=N(new q(.12,4.4,3.8),O(16775393),.4,1,0),g=N(new q(.14,.48,3.8),O(12986408),.44,1.8,0),_=N(new q(.14,.48,3.8),O(1402304),.44,.3,0);r.add(u,f,g,_);for(let p=0;p<8;p++){const m=N(new Ot(.1,6,5),Be(p%2?16773494:8444159,1.05),-5.2+p*1.45,-2.55,2.35);m.castShadow=!1,m.userData.chase=p,r.add(m),t.marquees.push(m)}i.add(r),t.pirate=r,e.addSolid(54,8,19,10.6,1.2,!1)}function H_(i,t,e){for(const[l,h]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])i.add(N(new q(.48,28,.48),De(13621468),8+l,14,-56+h));for(let l=2;l<28;l+=2.2)i.add(N(new q(5.4,.16,.16),O(9479342),8,l,-56-2.6)),i.add(N(new q(5.4,.16,.16),O(9479342),8,l,-56+2.6)),i.add(N(new q(.16,.16,5.4),O(9479342),8-2.6,l,-56)),i.add(N(new q(.16,.16,5.4),O(9479342),8+2.6,l,-56));i.add(N(new wt(3.1,3.1,.7,14),O(15022389),8,28.4,-56)),i.add(N(new wt(3.1,3.1,.45,14),O(16777215),8,29,-56));const r=N(new Ot(.5,8,6),Be(16717636,1),8,29.7,-56);r.castShadow=!1,i.add(r);const a=new Ut;a.position.set(8,2.2,-56);const o=N(new ue(7.5,.42,8,28),De(16763432),0,.15,0);Bs(a,t,12,7.45,.55,16773494,16732754),o.rotation.x=Math.PI/2;const c=N(new wt(7.1,7.1,.32,22),O(16772275),0,-.35,0);a.add(o,c),t.seats.droptower=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,d=Math.atan2(-Math.cos(h),-Math.sin(h)),u=Math.cos(h)*4.55,f=Math.sin(h)*4.55,g=new Ut;g.position.set(u,0,f),g.rotation.y=d,g.add(N(new q(2.95,.3,1.75),O(6111287),0,.08,.02)),g.add(N(new q(2.95,1.7,.14),O(5125166),0,.98,-2.12)),a.add(g),t.seats.droptower.push({mount:mn(g,0,.23,.04,0),pose:"drop"})}i.add(a),t.dropCarriage=a,t.dropBeacon=r,e.addSolid(8,-56,15.2,15.2,1.4,!1)}function V_(i,t,e){const r=N(new q(18,.28,16),O(16777215,{map:kx(),roughness:.38,metalness:.08}),-22,.22,44);r.castShadow=!1,i.add(r),i.add(N(new q(18.6,1.35,.45),O(2171169),-22,.8,36)),i.add(N(new q(18.6,1.35,.45),O(2171169),-22,.8,52)),i.add(N(new q(.45,1.35,16),O(2171169),-31,.8,44)),i.add(N(new q(.45,1.35,16),O(2171169),-13,.8,44));const a=N(new q(19.2,.22,17),O(16777215,{map:rs("#3949ab","#e8eaf6"),roughness:.46}),-22,8.1,44);i.add(a);for(let c=0;c<10;c++){const l=N(new Ot(.12,6,5),Be(c%2?16773494:8444159,1.05),-30+c*1.7,7.85,52.2);l.castShadow=!1,l.userData.chase=c,i.add(l),t.marquees.push(l)}for(const[c,l]of[[-8.4,-7.4],[8.4,-7.4],[-8.4,7.4],[8.4,7.4]])i.add(N(new wt(.22,.22,7.8,8),O(16774557),-22+c,4,44+l));const o=[16732754,4244735,16772696,6942894,16744619];t.seats.bumpers=[],t.bumpers=o.map((c,l)=>{const h=new Ut,d=N(new wt(2.85,3.05,.62,14),O(c),0,.48,0),u=N(new ue(2.95,.2,8,16),De(3622735),0,.44,0);u.rotation.x=Math.PI/2;const f=N(new q(2.9,.3,1.7),O(2503224),0,.92,-.08),g=N(new q(2.9,1.5,.12),O(2171169),0,1.72,-2.15),_=N(new ue(.42,.05,6,12),O(15658734),0,2.52,1.38);h.add(d,u,f,g,_);const p=-27+l%3*4.2,m=41+Math.floor(l/3)*4.2;return h.position.set(p,.2,m),i.add(h),t.seats.bumpers.push({mount:mn(h,0,1.07,0,0),pose:"bumper"}),{mesh:h,x:p,z:m,vx:2.4+l*.3,vz:l%2?2.1:-1.8}}),t.bumperBounds={minX:-22-7.2,maxX:-22+7.2,minZ:44-6.2,maxZ:44+6.2},e.addSolid(-22,44,18.6,16.4,1.4,!1)}function W_(i,t){i.add(N(new q(7,3.2,5),O(16775393),18,1.6,22)),i.add(N(new q(7.6,.3,5.6),O(15022389),18,3.35,22));const s=N(new q(7.2,.12,1.6),O(16777215,{map:rs("#e53935","#fff8e1"),roughness:.48}),18,2.7,25);i.add(s),i.add(N(new q(2.4,1.1,.2),O(2503224),18,2.1,22+2.55));const r=N(new Ot(1.1,12,8),O(16764032),18,4.5,22);r.scale.y=.55;const a=N(new wt(1,1,.28,12),O(7162945),18,4.15,22);i.add(r,a),i.add(N(new wt(1.3,1.3,.12,12),O(16777215),24,.9,26)),i.add(N(new wt(.08,.08,1.6,6),O(9479342),24,.8,26)),t.addSolid(18,22,7,5,3.2,!1)}function X_(i,t){i.add(N(new q(6.4,3,4.6),O(16301008),32,1.5,22)),i.add(N(new q(7,.28,5.2),O(15483002),32,3.15,22)),i.add(N(new q(6.6,.12,1.4),O(16777215,{map:rs("#ec407a","#fff0f5"),roughness:.48}),32,2.55,22+2.7));const s=N(new on(.7,1.8,10),O(16769202),32,4.3,22);s.rotation.x=Math.PI;const r=N(new Ot(.75,10,8),O(16774112),32,5.3,22);i.add(s,r),i.add(N(new q(2.2,1,.16),O(5125166),32,2,22+2.35)),t.addSolid(32,22,6.4,4.6,3,!1),tu(i,24,16,16744619,"COTTON"),tu(i,36,16,16773494,"POPCORN")}function tu(i,t,e,n,s){i.add(N(new q(2.4,1.5,1.6),O(n),t,1.1,e)),i.add(N(new q(2.8,.1,2),O(16777215),t,2.3,e)),i.add(N(new wt(.28,.28,.16,10),O(2171169),t-.8,.35,e+.9)),i.add(N(new wt(.28,.28,.16,10),O(2171169),t+.8,.35,e+.9));const r=un(s,"#fffde7");r.position.set(t,3.2,e),r.scale.set(3.2,.9,1),i.add(r)}function q_(i,t){i.add(N(new q(6,14,6),O(8280002),-62,7,-28)),i.add(N(new q(7,.5,7),O(16766282),-62,14.3,-28)),i.add(N(new Ot(1.1,10,8),Be(16773494,.6),-62,15.4,-28));for(let s=3;s<13;s+=3)i.add(N(new q(1.4,1.4,.1),Be(11789820,.3),-62,s,-28+3.05));t.addSolid(-62,-28,6,6,14,!1)}function Y_(i){for(let t=0;t<8;t++){const e=N(new Ot(.22,6,5),Be(t%2?16773494:16747136,1),-6+t*1.7,11.4,80);e.castShadow=!1,i.add(e)}}function $_(i,t,e){const r=new Ut;r.position.set(-28,0,-16);const a=N(new wt(8.3,8.6,.7,28),O(16777215,{map:xd("#7e57c2"),roughness:.38,metalness:.1}),0,.42,0);a.scale.set(1.32,1,1.32);const o=N(new ue(10.7,.12,8,28),De(16766287),0,.8,0);o.rotation.x=Math.PI/2,r.add(a,o),Bs(r,t,16,10.3,.92,16773494,15368444);const c=N(new wt(1.1,1.3,1.4,16),O(16744619),0,1.15,0);r.add(c);const l=[16732754,4244735,16772696,6942894,16744619,16755520];t.teacupCups=[],t.seats.teacups=[];for(let d=0;d<6;d++){const u=d/6*Math.PI*2,f=new Ut;f.position.set(Math.cos(u)*6.95,.85,Math.sin(u)*6.95),f.userData.phase=d*.9;const g=O(l[d]);g.side=Qe;const _=N(new wt(3.4,2.8,1.55,18,1,!0),g,0,.78,0),p=N(new wt(2.72,2.72,.12,18),O(l[d]),0,.08,0),m=N(new ue(3.4,.09,8,16),O(16777215),0,1.55,0);m.rotation.x=Math.PI/2;const M=N(new q(2.9,.22,1.7),O(16775393),0,.42,-.06),T=N(new q(2.9,1.25,.12),O(16775393),0,1.1,-2.15),w=N(new ue(.52,.08,8,12),O(l[d]),3.4,.86,0);w.rotation.y=Math.PI/2,f.add(_,p,m,M,T,w),r.add(f),t.teacupCups.push(f),t.seats.teacups.push({mount:mn(f,0,.53,0),pose:"seat"})}const h=new Ut;h.position.y=4.6;for(let d=0;d<10;d++){const u=d/10*Math.PI*2,f=N(new wt(.05,.05,3.6,6),De(16119802),Math.cos(u)*8.8,-1.7,Math.sin(u)*8.8),g=N(new Ot(.22,8,6),Be(d%2?16773494:16744619,1.05),Math.cos(u)*8.8,.15,Math.sin(u)*8.8);g.castShadow=!1,h.add(f,g)}r.add(h),i.add(r),t.teacups=r,e.addSolid(-28,-16,22.2,22.2,.9,!0)}function Z_(i,t,e){const r=O(2541274,{roughness:.18,metalness:.08,transparent:!0,opacity:.88,emissive:new It(44225),emissiveIntensity:.22}),a=O(9268835,{map:Sr(),roughness:.62}),o=new vr([new C(-62,1.1,-2),new C(-68,1.1,1),new C(-77,1.2,-2),new C(-80,4.8,-9),new C(-76,7.4,-15),new C(-69,3.2,-17),new C(-62,.7,-12),new C(-60,1,-6)],!0,"catmullrom",.35);t.flumeCurve=o;const c=48;for(let g=0;g<c;g++){const _=g/c,p=o.getPointAt(_),m=o.getPointAt((_+1/c)%1),M=Math.atan2(m.x-p.x,m.z-p.z),T=N(new q(5.9,.28,2.3),r,p.x,p.y,p.z);T.rotation.y=M,T.castShadow=!1;const w=N(new q(.28,.7,2.3),a,p.x,p.y+.2,p.z);w.rotation.y=M,w.translateX(2.95);const A=w.clone();A.translateX(-5.9),i.add(T,w,A)}const l=N(new q(1.2,7.2,1.2),De(9479342),-70-8.4,3.6,-8-3.2);i.add(l),t.flumeBoats=[],t.seats.flume=[];for(let g=0;g<3;g++){const _=new Ut;_.userData.offset=g*.33;const p=O(16777215,{map:Sr(),roughness:.55}),m=N(new q(3.55,.16,9.6),p,0,.42,0),M=N(new q(.16,.95,9.6),p,-1.78,.88,0),T=N(new q(.16,.95,9.6),p,1.78,.88,0),w=N(new q(3.55,.95,.16),p,0,.88,4.8),A=N(new q(3.55,.95,.16),p,0,.88,-4.8),b=N(new q(3.05,.18,1.55),O(7162945),0,.62,1.7),x=N(new q(3.05,.18,1.55),O(7162945),0,.62,-2.15),y=N(new q(3.05,1.2,.12),O(6111287),0,1.24,-.48),L=N(new q(3.05,1.2,.12),O(6111287),0,1.24,-4.32);_.add(m,M,T,w,A,b,x,y,L),i.add(_),t.flumeBoats.push(_),t.seats.flume.push({mount:mn(_,0,.71,1.7),pose:"seat"}),t.seats.flume.push({mount:mn(_,0,.71,-2.15),pose:"seat"})}const h=36,d=new Float32Array(h*3);for(let g=0;g<h;g++)d[g*3]=-62+(Math.random()-.5)*2.4,d[g*3+1]=.8+Math.random()*1.6,d[g*3+2]=-12+(Math.random()-.5)*2.4;const u=new Ae;u.setAttribute("position",new je(d,3));const f=new Fa(u,new Ni({color:16121343,size:.28,transparent:!0,opacity:.85,depthWrite:!1}));f.userData.origin={x:-62,z:-12},i.add(f),t.flumeSplash=f,e.addSolid(-71,-8,20,18,1.1,!1)}function K_(i,t,e){const r=new Ut;r.position.set(32,0,-62);const a=N(new wt(2.2,2.6,1.1,16),O(6111287),0,.55,0),o=N(new wt(.55,.75,13.5,12),De(15527921),0,7.2,0);r.add(a,o);const c=new Ut;c.position.y=13.2;for(let h=0;h<12;h++){const d=N(new wt(7.4,7.6,.28,8,1,!1,h/12*Math.PI*2,Math.PI/6),O(h%2?16732754:16773494),0,0,0);c.add(d)}const l=N(new on(1.4,1.6,10),O(16717636),0,1.1,0);c.add(l),Bs(c,t,18,7.3,-.2,16773494,4244735),r.add(c),t.swings=[],t.seats.swinger=[];for(let h=0;h<8;h++){const d=h/8*Math.PI*2,u=new Ut;u.position.set(Math.cos(d)*1.4,12.6,Math.sin(d)*1.4),u.rotation.y=-d,u.userData.phase=h*.4;const f=N(new wt(.04,.04,5.4,6),De(11583173),2.6,-2.6,0);f.rotation.z=.7;const g=N(new q(2.25,.16,2.95),O(h%2?2733814:16740419),4.55,-5.1,0),_=N(new q(.12,1.5,2.95),O(h%2?166097:15092249),2.42,-4.32,0);u.add(f,g,_),c.add(u),t.swings.push(u),t.seats.swinger.push({mount:mn(u,4.72,-5.02,0,Math.PI/2),pose:"swing"})}i.add(r),t.swinger=r,e.addSolid(32,-62,6,6,13.5,!1)}function J_(i,t,e,n,s){if(i.fountain){const r=i.fountain.children.find(a=>a.userData.spray);r&&(r.position.y=3.7+Math.sin(e*3)*.18)}for(let r=0;r<i.marquees.length;r++){const a=i.marquees[r].material;if(a instanceof Hn){const o=i.marquees[r].userData.chase??r;a.emissiveIntensity=(.28+(Math.floor(e*7+o)%3===0?1.15:.2))*(1+i.nightBoost*.7)}}if(i.carousel){i.carousel.rotation.y+=t*.62;for(const r of i.horses)r.position.y=r.userData.baseY+Math.sin(e*3+r.userData.phase)*.35}if(i.ferris){i.ferris.rotation.z+=t*.24;for(const r of i.ferris.children)r.userData.cabin&&(r.rotation.z=-i.ferris.rotation.z)}if(i.coasterTrain&&i.coasterCurve){const r=i.coasterCurve.getPointAt(n.value).y,a=r>10?.045:r<4?.16:.1;n.value=(n.value+t*a)%1;for(const o of i.coasterTrain.children){const c=(n.value-o.userData.offset+1)%1,l=i.coasterCurve.getPointAt(c),h=i.coasterCurve.getPointAt((c+.008)%1);o.position.copy(l),o.lookAt(h)}}if(i.pirate&&(i.pirate.rotation.x=Math.sin(e*.82)*.92),i.dropCarriage&&(s.phase===0?(s.y+=t*4.2,s.y>=24&&(s.y=24,s.phase=1,s.wait=1.1)):s.phase===1?(s.wait-=t,s.wait<=0&&(s.phase=2)):s.phase===2?(s.y-=t*22,s.y<=2.4&&(s.y=2.2,s.phase=3,s.wait=1.4)):(s.wait-=t,s.y=2.2+Math.max(0,s.wait-1)*.4,s.wait<=0&&(s.phase=0)),i.dropCarriage.position.y=s.y),i.dropBeacon){const r=i.dropBeacon.material;r instanceof Hn&&(r.emissiveIntensity=.45+Math.abs(Math.sin(e*6))*1.05)}if(i.bumperBounds){const r=i.bumperBounds;for(const a of i.bumpers)a.x+=a.vx*t,a.z+=a.vz*t,(a.x<r.minX||a.x>r.maxX)&&(a.vx*=-1),(a.z<r.minZ||a.z>r.maxZ)&&(a.vz*=-1),a.x=Ji.clamp(a.x,r.minX,r.maxX),a.z=Ji.clamp(a.z,r.minZ,r.maxZ),a.mesh.position.set(a.x,.2,a.z),a.mesh.rotation.y=Math.atan2(a.vx,a.vz);for(let a=0;a<i.bumpers.length;a++)for(let o=a+1;o<i.bumpers.length;o++){const c=i.bumpers[a],l=i.bumpers[o],h=l.x-c.x,d=l.z-c.z,u=Math.hypot(h,d);if(u>.01&&u<6.3){const f=h/u,g=d/u;c.vx-=f*1.4,c.vz-=g*1.4,l.vx+=f*1.4,l.vz+=g*1.4}}}if(i.teacups){i.teacups.rotation.y+=t*.85;for(const r of i.teacupCups)r.rotation.y+=t*(1.6+r.userData.phase%1*.4)}if(i.flumeCurve){i.flumeT=(i.flumeT+t*.08)%1;for(const r of i.flumeBoats){const a=(i.flumeT+r.userData.offset)%1,o=i.flumeCurve.getPointAt(a),c=i.flumeCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.flumeSplash){const r=i.flumeSplash.geometry.getAttribute("position"),a=i.flumeSplash.userData.origin;if(r instanceof je){for(let o=0;o<r.count;o++){let c=r.getY(o)+t*(1.4+o%4*.25);c>3.2&&(c=.7,r.setX(o,a.x+(Math.random()-.5)*2.2),r.setZ(o,a.z+(Math.random()-.5)*2.2)),r.setY(o,c)}r.needsUpdate=!0}}if(i.swinger){const r=i.swinger.children.find(a=>a instanceof Ut&&a.position.y>10);r&&(r.rotation.y+=t*.72);for(const a of i.swings)a.rotation.z=.55+Math.sin(e*1.4+a.userData.phase)*.08}if(i.hauntedCurve){i.hauntedT=(i.hauntedT+t*.07)%1;for(const r of i.hauntedCarts){const a=(i.hauntedT+r.userData.offset)%1,o=i.hauntedCurve.getPointAt(a),c=i.hauntedCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.rocketHub){i.rocketHub.rotation.y+=t*.85;for(const r of i.rocketHub.children){if(!r.userData.rocket)continue;const a=r.userData.phase;r.position.y=3.4+Math.sin(e*1.5+a)*2.4,r.rotation.z=Math.sin(e*1.5+a)*.18}}for(const r of i.cottonSpinners)r.rotation.y+=t*2.4}function Q_(i,t,e){i.add(N(new q(6.2,3.1,4.4),O(16773366),72,1.55,58)),i.add(N(new q(6.8,.22,5),O(16301008),72,3.2,58));const r=N(new q(6.6,.12,1.7),O(16777215,{map:rs("#f48fb1","#e1f5fe"),roughness:.46}),72,2.65,58+2.6);i.add(r);for(const[o,c]of[[-1.3,16301008],[1.3,8508666]]){const l=N(new wt(.05,.05,1.3,8),O(16775393),72+o,4.15,58),h=N(new Ot(.72,16,12),O(c,{roughness:.7}),72+o,4.85,58);h.scale.y=.82,i.add(l,h),t.cottonSpinners.push(h)}const a=un("COTTON CANDY","#fff0f6","rgba(173, 20, 87, 0.82)");a.position.set(72,5.8,58),i.add(a),e.addSolid(72,58,6.2,4.4,3.2,!1)}function j_(i,t){const s=N(new on(5.4,3.2,4),O(16777215,{map:rs("#e53935","#fff8e1"),roughness:.48}),96,5.3,12);s.rotation.y=Math.PI/4,i.add(s),i.add(N(new q(8.4,3.2,7.2),O(16775393),96,1.6,12));for(let a=0;a<3;a++){const o=N(new q(1.5,2.2,1.1),O(2171169),93.8+a*2.2,1.3,13.4),c=N(new q(1.1,.8,.08),Be(a===1?6942894:4244735,1.1),96-2.2+a*2.2,1.7,12+1.98);c.castShadow=!1,i.add(o,c)}const r=un("PRIZE ARCADE","#fffde7","rgba(183, 28, 28, 0.84)");r.position.set(96,7.2,12),i.add(r),t.addSolid(96,12,8.4,7.2,3.2,!1)}function tv(i,t,e){i.add(N(new q(14,8.4,10),O(3622735),86,4.2,-48)),i.add(N(new on(8.2,4.2,4),O(2503224),86,10.2,-48));for(const a of[-5.4,5.4])i.add(N(new q(3.2,11,3.2),O(4545124),86+a,5.5,-48-2.4)),i.add(N(new on(2.4,3.2,4),O(2171169),86+a,12.4,-48-2.4));for(const[a,o]of[[-3.2,3.2],[0,3.2],[3.2,3.2],[-3.2,6.1],[3.2,6.1]]){const c=N(new q(1.3,1.6,.08),Be(16774557,.85),86+a,o,-42.95);c.castShadow=!1,i.add(c)}i.add(N(new q(4.2,3.4,.3),O(4073251),86,1.8,-48+5.1));for(let a=0;a<8;a++)i.add(N(new q(.12,2.2,.12),De(2171169),79+a*2,1.1,-48+7.2));i.add(N(new q(15,.08,.08),De(2171169),86,1.8,-48+7.2));const r=new vr([new C(86,1.15,-48+5.4),new C(80,1.15,-48+8.5),new C(78,1.15,-46),new C(82,1.15,-54),new C(91,1.15,-48-6.5),new C(94,1.15,-47),new C(90,1.15,-40)],!0,"catmullrom",.4);t.hauntedCurve=r,t.hauntedCarts=[],t.seats.haunted=[];for(let a=0;a<4;a++){const o=new Ut;o.userData.offset=a*.25,o.add(N(new q(2.4,.7,3.2),O(5125166),0,.45,0)),o.add(N(new q(2.2,.9,.12),O(4073251),0,1.15,-1.35));const c=N(new Ot(.16,8,6),Be(16747109,1),0,1.35,1.2);c.castShadow=!1,o.add(c),i.add(o),t.hauntedCarts.push(o),t.seats.haunted.push({mount:mn(o,0,.82,.1,0),pose:"coaster"})}e.addSolid(86,-48,16,12,8,!1)}function ev(i,t,e){i.add(N(new wt(1.5,2.1,16,24),O(15527921),58,8,-96)),i.add(N(new on(1.7,3.4,20),O(15022389),58,17.6,-96));const r=N(new q(.18,3.2,2.2),O(1402304),58+1.7,2.2,-96);i.add(r);const a=r.clone();a.position.x=58-1.7,i.add(a);const o=new Ut;o.position.set(58,8.2,-96),t.seats.rocket=[];const c=[16732754,4244735,16772696,6942894,16744619,16755520];for(let l=0;l<6;l++){const h=l/6*Math.PI*2,d=N(new wt(.12,.12,8.4,10),De(13621468),Math.cos(h)*4.2,0,Math.sin(h)*4.2);d.rotation.z=Math.PI/2,d.rotation.y=-h,o.add(d);const u=new Ut;u.userData.rocket=!0,u.userData.phase=l*.9,u.position.set(Math.cos(h)*8.2,3.4,Math.sin(h)*8.2),u.rotation.y=-h+Math.PI/2;const f=N(new wt(.7,.85,2.6,16),O(c[l]),0,.2,0);f.rotation.x=Math.PI/2;const g=N(new on(.7,1.1,14),O(16777215),0,.2,1.7);g.rotation.x=Math.PI/2;const _=N(new q(1.3,.18,1.1),O(2503224),0,.15,-.15);u.add(f,g,_),o.add(u),t.seats.rocket.push({mount:mn(u,0,.28,-.1,0),pose:"swing"})}i.add(o),t.rocketHub=o,Bs(o,t,12,2.2,1.2,16773494,8444159),e.addSolid(58,-96,4.4,4.4,16,!1)}const pe=120,eu=162,Ro={x:0,z:62},Ht={beltX:-54,beltZ:6,beltLength:16,collectorX:-44,collectorZ:6,cashX:-44,cashZ:14,dropper1:{x:-64,z:6},dropper2:{x:-64,z:1},upgraderX:-54},ht={minX:-72,maxX:-37,minZ:-2,maxZ:26,doorZ:12.5,doorHalf:3.1,wallH:8.8},Jn={x:30,z:50},la={x:0,z:8},nv=80,Mn=10,ze=64,ar={minX:65.5+ze,maxX:93.5+ze,minZ:-33,maxZ:42},Co={x:70+ze,y:1.35,z:34},nu={x:112,z:32};function Fi(i,t,e,n){const s=new Z(new vi(i,t,e,2,Math.min(.14,i*.16,t*.16,e*.16)),O(n));return s.castShadow=!0,s.receiveShadow=!0,s}function he(i,t,e,n,s,r,a,o,c){const h=Fi(r,.55,a,o);h.position.set(e,n,s);const d=new Z(new ue(Math.min(r,a)*.42,.06,8,18),t.glow(c,.85));d.rotation.x=Math.PI/2,d.position.set(e,n+.3,s),i.group.add(h,d);const u={minX:e-r/2,maxX:e+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0};return t.addSolid(u),u}function Zi(i,t,e,n,s,r,a,o,c,l,h,d){const f=Fi(r,.55,a,o);f.position.set(e,n,s);const g=new Z(new ue(Math.min(r,a)*.42,.06,8,18),t.glow(15368444,1));g.rotation.x=Math.PI/2,g.position.set(e,n+.3,s),i.group.add(f,g);const _={minX:e-r/2,maxX:e+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0},p={mesh:f,rim:g,solid:_,x:e,y:n,z:s,w:r,d:a,h:.55,axis:c,amp:l,speed:h,phase:d};_.mover=p,t.addSolid(_),i.movers.push(p)}function Qn(i,t,e,n,s,r){const a=new Z(new wt(1.55,1.55,.22,22),t.glow(4244735,.9));a.position.set(n,s+.12,r);const o=t.label(`LEVEL ${e}`,"#e3f2fd","rgba(13, 71, 161, 0.82)");o.position.set(n,s+2.4,r),i.group.add(a,o),i.checkpoints.push({level:e,x:n,y:s,z:r,mesh:a,label:o,lit:!1})}function iu(i,t,e,n,s,r,a){const o=Fi(r,.18,a,16717636);o.material=t.glow(16717636,1.15),o.position.set(e,n,s),i.group.add(o),i.hazards.push({kind:"lava",x:e,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function iv(i,t,e,n,s,r,a){const o=Fi(r,.12,a,1638399);o.material=t.glow(1638399,1.25),o.position.set(e,n,s),i.group.add(o),i.hazards.push({kind:"laser",x:e,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function su(i,t,e,n,s,r){const a=new Ut;a.position.set(e,n,s);const o=Fi(6.8,.18,.26,16748800);o.material=t.glow(16748800,1.05);const c=new Z(new Ot(.22,10,8),t.glow(16771584,1.1));a.add(o,c),i.group.add(a),i.hazards.push({kind:"spinner",x:e,y:n,z:s,w:6.8,d:.34,mesh:a,spin:r})}function Ki(i,t,e,n,s,r,a,o){const c=new Z(new wt(1.7,1.85,.38,20),t.glow(6942894,1.05));c.position.set(e,n,s);const l=new Z(new ue(1.8,.08,8,20),t.glow(12187338,1));l.rotation.x=Math.PI/2,l.position.set(e,n+.22,s),i.group.add(c,l);const h={minX:e-1.75,maxX:e+1.75,minZ:s-1.75,maxZ:s+1.75,top:n+.2,bottom:n-.2,walkable:!0};t.addSolid(h),i.bounces.push({x:e,y:n+.2,z:s,radius:1.8,power:r,pushX:a,pushZ:o,mesh:c})}function ru(i,t,e,n,s){const r=new Z(new ue(1.7,.1,8,22),t.glow(4244735,1.1));r.position.set(e,n,s),i.group.add(r)}function sv(i,t,e,n,s,r){const a=new Z(new ue(3.15,.16,10,28),t.glow(r,1.15));a.rotation.x=Math.PI/2,a.position.set(e,n+.08,s),i.group.add(a)}function au(i,t,e,n,s){const r=Fi(2.2,n,2.2,s);r.position.set(t,n/2,e),i.group.add(r)}function rv(i){const t=new Ut,e={group:t,movers:[],checkpoints:[],hazards:[],bounces:[],summit:{x:82,y:77.45,z:28},backPad:{x:82,y:77.55,z:31,mesh:new Z}},n=Fi(.55,8.2,.55,2503224);n.position.set(67.2,4.1,36.4);const s=n.clone();s.position.x=72.8;const r=Fi(6.4,.5,.55,2503224);r.position.set(70,8.3,36.4);const a=new Z(new q(6.2,.14,.14),i.glow(16744619,1.2));a.position.set(70,8.3,36.7);const o=new Z(new q(.12,7.9,.12),i.glow(4244735,1.15));o.position.set(67.2,4.1,36.7);const c=o.clone();c.position.x=72.8;const l=i.label("PARKOUR OBBY","#fffde7","rgba(136, 14, 79, 0.86)");l.position.set(70,9.6,36.4),l.scale.set(8.2,1.8,1),t.add(n,s,r,a,o,c,l);const h=[[70,1.15,34,16744619],[73.8,2.05,31.4,16773494],[77.6,2.95,28.8,4244735],[74,3.85,26.2,6942894],[78,4.75,23.6,16747109],[74.4,5.65,21,15368444],[78.2,6.55,18.4,5227511],[75.2,7.45,15.8,16766282]];for(const[T,w,A,b]of h)he(e,i,T,w,A,5.6,5.6,b,16777215);Qn(e,i,1,70,1.45,34),Qn(e,i,2,75.2,7.75,15.8),Zi(e,i,79.6,8.6,13,5,5,8146431,"x",2.4,.83,0),he(e,i,83.4,9.6,10.2,5,5,5467646,8565247),Zi(e,i,79.6,10.6,7.4,4.9,4.9,6627327,"y",1.15,.97,.6),he(e,i,76,12.2,4.6,5,5,3166206,9215743),Zi(e,i,79.8,13.2,1.8,4.9,4.9,8146431,"z",1.9,.76,1.2),he(e,i,76.4,14.2,-1,5.1,5.1,4020990,11766015),Qn(e,i,3,76.4,14.5,-1),he(e,i,76.6,15.5,-5.2,5,5,16747109,16764092),he(e,i,80.6,16.6,-8.6,4.8,4.8,16740419,16755601),iu(e,i,78.2,16.5,-11.5,4.8,.82),he(e,i,75.4,17.7,-14.4,4.8,4.8,16733986,16747109),su(e,i,79.3,19.85,-16.4,.94),he(e,i,82.6,18.8,-16.4,4.7,4.7,16011550,16764032),iu(e,i,79,18.7,-19.4,5,.82),he(e,i,75.8,19.9,-22.4,4.8,4.8,15092249,16755601),su(e,i,79.6,22.05,-24.2,-1.08),he(e,i,83.2,21,-24.2,4.7,4.7,16739904,16764032),Qn(e,i,4,83.2,21.3,-24.2),Ki(e,i,79.4,21.3,-27.2,25.6,-22.8,-13.2),he(e,i,75.6,26.4,-29.4,4.5,4.5,2533018,11010027),ru(e,i,77.4,28.2,-28.4),Ki(e,i,79.6,26.6,-26.6,24.8,24.6,14.4),he(e,i,83.6,31.5,-24.2,4.5,4.5,35195,6619098),ru(e,i,81.6,33.4,-25.2),he(e,i,79.2,33,-21.4,4.4,4.4,2541274,8716287),Ki(e,i,76,33.2,-18.6,24.2,27,-18),he(e,i,80.4,37.4,-21.6,4.5,4.5,44225,14743546),Qn(e,i,5,80.4,37.7,-21.6),Zi(e,i,84.2,38.5,-24.4,3.3,3.3,16766282,"x",1.8,.9,.3),he(e,i,87.4,39.4,-27.2,2.45,6.2,16763432,16774557),he(e,i,83.6,40.3,-29.6,6.2,2.35,16761095,16769154),Zi(e,i,79.4,41.2,-27.4,3.3,3.3,16757504,"y",.95,1,.8),Ki(e,i,81.6,41.4,-25,22.8,14.4,-18),he(e,i,84,43.1,-28,9.4,9.4,16766282,16773494),Qn(e,i,6,84,43.4,-28);const d=[[80,44.15,-25,16744619],[84.4,45.05,-22.2,16773494],[80.2,45.95,-19.4,4244735],[84.6,46.85,-16.6,6942894],[80.4,47.75,-13.8,16747109],[84.4,48.65,-11,15368444],[80.6,49.55,-8.2,16744619]];for(const[T,w,A,b]of d)he(e,i,T,w,A,5.4,5.4,b,16777215);Qn(e,i,7,80.6,49.85,-8.2);const u=[[84.4,50.5,-5.4,4244735],[80.4,51.45,-2.6,6942894],[84.2,52.4,.2,16773494],[80.2,53.35,3,15368444],[84,54.3,5.8,4244735]];for(const[T,w,A,b]of u)he(e,i,T,w,A,5.2,5.2,b,16777215),sv(e,i,T,w,A,b);Qn(e,i,8,84,54.6,5.8),au(e,75.6,12.4,54.2,8146431),au(e,86.2,18.6,66.8,48340),he(e,i,79.4,55.25,8.4,5.2,5.2,11766015,15368444),Ki(e,i,75.8,55.45,10.8,23.6,62.4,16.8),he(e,i,86,59.55,13.4,5.2,5.2,8445674,8716287),Ki(e,i,86.2,59.75,16,23.4,-62,15.6),he(e,i,75.8,63.75,18.4,5.2,5.2,11766015,15368444),Ki(e,i,75.6,63.95,21,23.2,63,16.2),he(e,i,86,67.95,23.6,5.4,5.4,8445674,8716287),Qn(e,i,9,86,68.25,23.6),he(e,i,81.6,68.9,26.2,6.8,4.6,1638399,14743546),Zi(e,i,77.4,69.75,28.8,4.8,4.8,58879,"x",1.3,.7,.2),he(e,i,81.8,70.6,31,6.8,4.2,58879,8716287),iv(e,i,81.7,70.5,33.55,5.4,.68),he(e,i,81.6,71.45,36.1,6.8,4.2,1638399,14743546),Zi(e,i,85.4,72.3,38.4,4.8,4.8,48340,"y",.75,.78,.6),he(e,i,81.4,73.15,39.6,6.6,4.2,58879,8716287),Qn(e,i,10,81.4,73.45,39.6),he(e,i,77.6,74.15,36.8,5.4,5.4,16773494,16774557),he(e,i,81.8,75.1,34,5.4,5.4,16769154,16773494),he(e,i,78,76.05,31.2,5.4,5.4,16766282,16769154),he(e,i,82,77.15,28,10.2,10.2,16766282,16773494),e.summit={x:82,y:77.45,z:28};const f=new Z(new wt(.55,.7,1.5,12),i.glow(16769154,1.2));f.position.set(82,78.35,26.4);const g=new Z(new Ot(.72,14,10),i.glow(16766282,1.15));g.position.set(82,79.35,26.4);const _=new Z(new ue(1.15,.1,8,20),i.glow(16773494,1.2));_.rotation.x=Math.PI/2,_.position.set(82,80.15,26.4);const p=i.label("GOLDEN TROPHY DECK","#fff8e1","rgba(245, 127, 23, 0.88)");p.position.set(82,81.5,26.4),p.scale.set(8.4,1.7,1),t.add(f,g,_,p);const m=new Z(new wt(1.7,1.7,.24,22),i.glow(6942894,1));m.position.set(82,77.55,31);const M=i.label("BACK TO PARK","#e8f5e9","rgba(27, 94, 32, 0.84)");return M.position.set(82,79.65,31),t.add(m,M),e.backPad={x:82,y:77.55,z:31,mesh:m},av(e,ze),e}function av(i,t){for(const e of i.group.children)e.position.x+=t;for(const e of i.movers)e.x+=t;for(const e of i.checkpoints)e.x+=t;for(const e of i.hazards)e.x+=t;for(const e of i.bounces)e.x+=t;i.summit.x+=t,i.backPad.x+=t}function ov(i,t){for(const e of i.movers){const n=Math.sin(t*e.speed+e.phase)*e.amp,s=e.axis==="x"?e.x+n:e.x,r=e.axis==="y"?e.y+n:e.y,a=e.axis==="z"?e.z+n:e.z;e.mesh.position.set(s,r,a),e.rim.position.set(s,r+.3,a),e.solid.minX=s-e.w/2,e.solid.maxX=s+e.w/2,e.solid.minZ=a-e.d/2,e.solid.maxZ=a+e.d/2,e.solid.top=r+e.h/2,e.solid.bottom=r-e.h/2}for(const e of i.hazards)e.kind==="spinner"&&(e.mesh.rotation.y=t*e.spin)}function ou(i,t){return i>=ar.minX&&i<=ar.maxX&&t>=ar.minZ&&t<=ar.maxZ}const lv=52,lu=18.5,cu=16;class cv{constructor(t,e){it(this,"canvas");it(this,"hud");it(this,"renderer");it(this,"scene",new Wu);it(this,"camera",new Pn(60,1,.1,420));it(this,"player");it(this,"avatarOutfit",Yx());it(this,"solids",[]);it(this,"pads",[]);it(this,"drops",[]);it(this,"floaters",[]);it(this,"guests",[]);it(this,"rideGuests",[]);it(this,"benchGuests",[]);it(this,"boardPads",[]);it(this,"enemies",[]);it(this,"sparks",[]);it(this,"coins",[]);it(this,"popIns",[]);it(this,"structures",new Map);it(this,"keys",new Set);it(this,"lastTime",performance.now());it(this,"beltMap",null);it(this,"cash",Ud);it(this,"bank",0);it(this,"owned",new Set);it(this,"swords",new Set);it(this,"equipped",null);it(this,"muted",!1);it(this,"px",0);it(this,"py",0);it(this,"pz",Ro.z);it(this,"vy",0);it(this,"facing",Math.PI);it(this,"step",0);it(this,"grounded",!0);it(this,"jumpsLeft",2);it(this,"airRings",[]);it(this,"slashTime",0);it(this,"slashCool",0);it(this,"camYaw",0);it(this,"camPitch",.42);it(this,"cameraReady",!1);it(this,"stickX",0);it(this,"stickY",0);it(this,"dropClock",.4);it(this,"guestClock",1);it(this,"targetClock",2);it(this,"lastSaveAt",0);it(this,"incomeClock",0);it(this,"orbiting",!1);it(this,"lastOrbitX",0);it(this,"lastOrbitY",0);it(this,"running",!0);it(this,"rig",null);it(this,"coasterT",{value:0});it(this,"dropMotion",{phase:0,y:2.2,wait:0});it(this,"atmosphere",{clouds:[],pennants:[],mist:null,jets:[]});it(this,"skyRig",new Ut);it(this,"hemi",null);it(this,"sun",null);it(this,"starsField",null);it(this,"nightLights",[]);it(this,"fireworks",[]);it(this,"completedGoals",new Set);it(this,"stars",1);it(this,"robotsDefeated",0);it(this,"bossDefeated",!1);it(this,"peaceAnnounced",!1);it(this,"parkour",null);it(this,"onObby",!1);it(this,"obbyCheckpoint",1);it(this,"obbyBest",0);it(this,"obbyCleared",!1);it(this,"obbyRewarded",new Set);it(this,"summitCool",0);it(this,"standingMover",null);it(this,"hazardCool",0);it(this,"coyote",0);it(this,"bounceAir",0);it(this,"collectedCash",!1);it(this,"rodeAttraction",!1);it(this,"timeOfDay",.18);it(this,"nightFireworkClock",8);it(this,"goalsReady",!1);it(this,"riding",null);it(this,"nearbyRide",null);it(this,"maxHp",100);it(this,"hp",100);it(this,"iFrames",0);it(this,"hitFlash",0);it(this,"outOfCombat",8);it(this,"koTimer",0);it(this,"menusOpen",!1);it(this,"kx",0);it(this,"kz",0);it(this,"attackFx",[]);it(this,"guidedUnlock",null);it(this,"worldPos",new C);it(this,"beacon",null);it(this,"guideArrow",null);it(this,"buildSignature","");this.canvas=t,this.hud=e,this.renderer=new Ix({canvas:t,antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mu,this.renderer.outputColorSpace=Ne,this.renderer.toneMapping=Tl,this.renderer.toneMappingExposure=1.12,this.player=Pi(zh(this.avatarOutfit)),this.scene.add(this.player.root),this.buildWorld(),this.load(),this.lightObbyCheckpoints(),this.save(),this.syncOwnedWorld(!1),this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1),this.checkGoals(!1),this.goalsReady=!0,this.applyDayNight(),this.bindInput(),this.resize(),this.hud.setMuted(this.muted),mc(this.muted),this.refreshHud(),this.exposeDebug(),this.renderer.setAnimationLoop(()=>this.frame())}dispose(){this.running=!1,this.renderer.setAnimationLoop(null),this.renderer.dispose()}setStick(t,e){this.stickX=t,this.stickY=e}setMenusOpen(t){this.menusOpen=t}jump(){if(Ie(),!(this.koTimer>0)){if(this.riding){this.exitRide();return}if(this.grounded||this.onObby&&this.coyote>0){this.vy=lu,this.grounded=!1,this.coyote=0,this.jumpsLeft=1,te.jump();return}this.jumpsLeft<=0||(this.jumpsLeft=0,this.vy=lu*1.05,this.spawnAirRing(),this.spawnDust(),te.doubleJump())}}slash(){if(Ie(),!(this.riding||this.koTimer>0)&&!(this.slashCool>0)){if(!this.equipped){this.hud.toast("Buy a sword first"),te.deny();return}this.slashCool=.38,this.slashTime=.28,te.slash(),this.resolveSlash()}}buySword(t){this.trySword(t)}equipSword(t){this.swords.has(t)&&(this.equipped=t,nr(this.player,Yn(t)),this.refreshHud(),this.save(),te.click())}toggleMute(){this.muted=!this.muted,mc(this.muted),this.hud.setMuted(this.muted),this.save()}toggleDayNight(){this.timeOfDay=this.nightAmount()>.45?.18:.84,this.applyDayNight(),this.refreshHud(),this.save()}getAvatarOutfit(){return{...this.avatarOutfit}}setAvatarPart(t,e){Zx(t).some(n=>n.id===e)&&(this.avatarOutfit={...this.avatarOutfit,[t]:e},$x(this.avatarOutfit),this.rebuildPlayer())}rebuildPlayer(){const t=this.player.root.parent,e=this.player.root.position.clone(),n=this.player.root.rotation.clone(),s=!this.riding;t==null||t.remove(this.player.root),this.player=Pi(zh(this.avatarOutfit)),this.player.root.position.copy(e),this.player.root.rotation.copy(n),t==null||t.add(this.player.root),this.player.root.traverse(r=>{r instanceof Z&&(r.castShadow=s)}),this.equipped&&nr(this.player,Yn(this.equipped)),this.riding&&$i(this.player,this.riding.pose,performance.now()/1e3)}tapGoal(){const t=this.currentGoal();if(!t){this.hud.toast("All park goals complete!");return}if(t.id==="firstRide"||t.id==="attractions"||t.id==="stars"){this.tapNextGoal();return}this.hud.toast(t.hint)}resetPark(){localStorage.removeItem(Tr),window.location.reload()}buyUnlock(t){if(this.owned.has(t)){this.hud.toast(`${qe(t).shortName} is already built`);return}if(!this.unlocked(t)){this.hud.toast("Build the earlier unlock first"),te.deny();return}this.tryBuy(t)}guideTo(t){if(this.owned.has(t)){this.hud.toast(`${qe(t).shortName} is already built`);return}this.guidedUnlock=t;const e=qe(t);this.hud.toast(`Follow the green beacon to ${e.shortName}`),te.click()}tapNextGoal(){const t=this.nextGoal();if(t){if(this.cash>=t.price&&this.unlocked(t.id)){this.tryBuy(t.id);return}this.guideTo(t.id)}}rideOrExit(){if(Ie(),this.riding){this.exitRide();return}this.nearbyRide&&this.boardRide(this.nearbyRide)}startObby(){var e;if(Ie(),!this.owned.has("obby")){this.hud.toast("Buy the Parkour Obby first"),this.guideTo("obby"),te.deny();return}this.riding&&this.exitRide(),(this.obbyCleared||this.obbyRewarded.has(Mn)&&this.obbyCheckpoint>=Mn)&&this.resetObbyRun();const t=((e=this.parkour)==null?void 0:e.checkpoints.find(n=>n.level===this.obbyCheckpoint))??null;this.px=(t==null?void 0:t.x)??Co.x,this.pz=(t==null?void 0:t.z)??Co.z,this.py=((t==null?void 0:t.y)??Co.y)+.05,this.vy=0,this.coyote=0,this.bounceAir=0,this.onObby=!0,this.cameraReady=!1,this.hud.toast(`Parkour Obby · Level ${this.obbyCheckpoint}`),te.ride()}leaveObby(){Ie(),(this.obbyCleared||this.obbyRewarded.has(Mn)&&this.obbyCheckpoint>=Mn)&&this.resetObbyRun(),this.onObby=!1,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.px=nu.x,this.pz=nu.z,this.py=0,this.vy=0,this.cameraReady=!1,this.hud.toast("Back at the park"),te.click(),this.save()}restartObby(){if(Ie(),!this.owned.has("obby")||!this.parkour){this.hud.toast("Buy the Parkour Obby first"),te.deny();return}this.riding&&this.exitRide(),this.resetObbyRun(),this.onObby=!0,this.respawnObby("Obby restarted at Level 1"),te.click()}brick(t,e=!0){const n=`#${t.toString(16).padStart(6,"0")}`;return e?O(16777215,{map:Dx(n,2)}):O(t)}glow(t,e=.55){return O(t,{emissive:new It(t),emissiveIntensity:e,roughness:.26})}box(t,e,n,s,r,a,o,c=!0){const l=Math.min(.16,t*.18,e*.18,n*.18),h=new Z(new vi(t,e,n,2,l),this.brick(s,c));return h.position.set(r,a,o),h.castShadow=!0,h.receiveShadow=!0,h}addSolid(t,e,n,s,r,a,o=0){this.solids.push({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,top:r,bottom:o,walkable:a})}buildWorld(){this.scene.background=new It(9425151),this.scene.fog=new Aa(12969718,120,300),this.starsField=c_(),this.skyRig.add(l_(),u_(),this.starsField),this.scene.add(this.skyRig);const t=new Mr(this.renderer),e=new M_;this.scene.environment=t.fromScene(e,.04).texture,this.scene.environmentIntensity=.9,t.dispose();const n=new Cp(15202047,6989903,.82);this.hemi=n,this.scene.add(n);const s=new Dp(16773583,1.55);this.sun=s,s.position.set(28,46,18),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=4,s.shadow.camera.far=280,s.shadow.camera.left=-150,s.shadow.camera.right=170,s.shadow.camera.top=150,s.shadow.camera.bottom=-150,s.shadow.bias=-6e-4,s.shadow.normalBias=.02,this.scene.add(s);const r=Gx(),a=new Z(new q(eu*2+10,2,pe*2.7),O(16777215,{map:r,roughness:.86,metalness:.02,clearcoat:.04}));a.position.y=-1,a.receiveShadow=!0,this.scene.add(a),f_(this.scene),this.rig=R_(this.scene,this),this.spawnBenchGuests();const o=d_();for(const h of o)this.scene.add(h);this.atmosphere={clouds:o,pennants:this.rig.pennants,mist:this.rig.mist,jets:this.rig.jets},this.buildFactory(),this.buildShop(),this.spawnPads();const c=6056896;this.scene.add(this.box(pe*2,1.1,1.2,c,0,.55,pe-.4,!1)),this.scene.add(this.box(pe*2,1.1,1.2,c,0,.55,-pe+.4,!1)),this.scene.add(this.box(1.2,1.1,144,c,pe-.4,.55,-48,!1)),this.scene.add(this.box(1.2,1.1,80,c,pe-.4,.55,80,!1)),this.scene.add(this.box(1.2,1.1,pe*2,c,-pe+.4,.55,0,!1));const l=(h,d,u,f)=>{const g=new Z(new q(h,.12,d),this.glow(4244735,.9));g.position.set(u,1.16,f),this.scene.add(g)};l(pe*2,.18,0,pe-.4),l(pe*2,.18,0,-pe+.4),l(.18,144,pe-.4,-48),l(.18,80,pe-.4,80),l(.18,pe*2,-pe+.4,0),this.addSolid(0,pe-.4,pe*2,1.2,1.1,!1),this.addSolid(0,-pe+.4,pe*2,1.2,1.1,!1),this.addSolid(pe-.4,-48,1.2,144,1.1,!1),this.addSolid(pe-.4,80,1.2,80,1.1,!1),this.addSolid(-pe+.4,0,1.2,pe*2,1.1,!1),this.buildGuideFx()}buildGuideFx(){const t=new Ut,e=new Z(new wt(.55,.85,28,12,1,!0),new Ee({color:6942894,transparent:!0,opacity:.38,side:Qe}));e.position.y=14;const n=new Z(new ue(2.4,.12,8,24),this.glow(6942894,.95));n.rotation.x=Math.PI/2,n.position.y=.35,t.add(e,n),t.visible=!1,this.scene.add(t),this.beacon=t;const s=new Ut,r=new Z(new on(.28,1.1,8),this.glow(7798531,.9));r.rotation.x=Math.PI/2,r.position.z=.55;const a=new Z(new on(.48,.8,8),this.glow(11730777,1));a.rotation.x=Math.PI/2,a.position.z=1.35,s.add(r,a),s.visible=!1,this.scene.add(s),this.guideArrow=s}buildFactory(){const t=this.box(Ht.beltLength,.5,2.4,4870232,Ht.beltX,1.05,Ht.beltZ,!1);this.beltMap=Vx(),t.material=O(16777215,{map:this.beltMap}),this.scene.add(t),this.scene.add(this.box(Ht.beltLength+.4,.7,.28,2503224,Ht.beltX,1.15,Ht.beltZ-1.3,!1)),this.scene.add(this.box(Ht.beltLength+.4,.7,.28,2503224,Ht.beltX,1.15,Ht.beltZ+1.3,!1));const e=new Z(new q(Ht.beltLength,.08,.08),this.glow(6942894,.8));e.position.set(Ht.beltX,1.55,Ht.beltZ-1.3);const n=e.clone();n.position.z=Ht.beltZ+1.3,this.scene.add(e,n);const s=new Ut;s.add(this.box(3.2,2.6,3.2,51283,Ht.collectorX,1.3,Ht.collectorZ,!1)),s.add(this.box(2.2,.4,1.4,1793568,Ht.collectorX,2.5,Ht.collectorZ+1.2,!1));const r=new Z(new ue(1.15,.08,8,20),this.glow(6942894,.95));r.rotation.x=Math.PI/2,r.position.set(Ht.collectorX,2.7,Ht.collectorZ),s.add(r);const a=un("COLLECTOR","#d8ffe4");a.position.set(Ht.collectorX,4.2,Ht.collectorZ),s.add(a),this.scene.add(s),this.addSolid(Ht.collectorX,Ht.collectorZ,3.2,3.2,2.6,!1);const o=new Z(new wt(2.1,2.1,.28,24),this.glow(58998,.7));o.position.set(Ht.cashX,.16,Ht.cashZ),o.receiveShadow=!0;const c=un("CASH COLLECTOR","#eafff0","rgba(10, 70, 28, 0.78)");c.position.set(Ht.cashX,2.5,Ht.cashZ),this.scene.add(o,c),this.pads.push({id:"collect",kind:"collect",x:Ht.cashX,z:Ht.cashZ,mesh:o,label:c,cooldown:0})}buildShop(){const t=new Ut;t.add(this.box(8,3.2,4,6111287,Jn.x,1.6,Jn.z,!1)),t.add(this.box(8.6,.4,4.6,16717636,Jn.x,3.4,Jn.z,!1));const e=new Z(new q(8.2,.1,.1),this.glow(16771584,.9));e.position.set(Jn.x,3.15,Jn.z+2.05),t.add(e);const n=un("SWORD SHOP","#fff4c8");n.position.set(Jn.x,5,Jn.z),t.add(n),this.scene.add(t),this.addSolid(Jn.x,Jn.z,8,4,3.2,!1)}spawnPads(){for(const t of Ai){const e=new Z(new wt(1.7,1.7,.26,22),this.glow(58998,.62));e.position.set(t.x,.15,t.z);const n=un(`STEP TO BUILD: ${t.shortName.toUpperCase()} ($${t.price})`,"#ffffff");n.position.set(t.x,3.8,t.z),n.scale.set(8.4,1.7,1),this.scene.add(e,n),this.pads.push({id:t.id,kind:"buy",unlock:t.id,x:t.x,z:t.z,mesh:e,label:n,cooldown:0})}for(const t of Fd){const e=Yn(t.id),n=new Z(new wt(1.45,1.45,.24,20),this.glow(16766282,.5));n.position.set(t.x,.14,t.z);const s=un(`${e.name.replace("Classic ","").replace(" Blade","")} $${e.price}`,"#fff8dc");s.position.set(t.x,2.4,t.z),s.scale.set(5.4,1.4,1),this.scene.add(n,s),this.pads.push({id:`sword-${t.id}`,kind:"sword",sword:t.id,x:t.x,z:t.z,mesh:n,label:s,cooldown:0})}}unlocked(t){return qe(t).requires.every(e=>this.owned.has(e))}syncOwnedWorld(t){for(const e of Ai)this.owned.has(e.id)&&this.ensureStructure(e.id,t);this.owned.has("obby")&&this.ensureCoins(),this.updatePadVisibility(),this.equipped&&nr(this.player,Yn(this.equipped))}updatePadVisibility(){for(const t of this.pads){if(t.kind==="buy"&&t.unlock){const e=!this.owned.has(t.unlock)&&this.unlocked(t.unlock);t.mesh.visible=e,t.label.visible=e;const n=qe(t.unlock),s=this.cash>=n.price,r=aa(t.mesh.material);r&&(r.color.setHex(s?58998:16732754),r.emissive.setHex(s?51283:13959168)),Nh(t.label,`STEP TO BUILD: ${n.shortName.toUpperCase()} ($${n.price})`,s?"#eafff0":"#ffe3e3")}if(t.kind==="sword"&&t.sword){const e=Yn(t.sword),n=this.swords.has(t.sword),s=n||this.cash>=e.price,r=aa(t.mesh.material);r&&(r.color.setHex(n?4244735:s?16766282:16732754),r.emissive.setHex(n?37354:s?16761095:13959168));const a=e.name.replace("Classic ","").replace(" Blade",""),o=n?this.equipped===t.sword?`${a} EQUIPPED`:`${a} EQUIP`:`${a} $${e.price}`;Nh(t.label,o,"#fff8dc")}}}ensureStructure(t,e){if(this.structures.has(t))return;const n=new Ut,s=this.rig;if(!s)throw new Error("Park scenery missing");switch(t){case"dropper1":this.makeDropper(n,Ht.dropper1.x,Ht.dropper1.z,16740419);break;case"dropper2":this.makeDropper(n,Ht.dropper2.x,Ht.dropper2.z,4367861);break;case"hqfloor":this.buildHqFloor(n);break;case"hqwalls":this.buildHqWalls(n);break;case"hqarch":this.buildHqArch(n);break;case"hqroof":this.buildHqRoof(n);break;case"upgrader":n.add(this.box(1.1,3.6,1.1,16773494,Ht.upgraderX-1.3,1.8,Ht.beltZ,!1)),n.add(this.box(1.1,3.6,1.1,16773494,Ht.upgraderX+1.3,1.8,Ht.beltZ,!1));const a=new Z(new q(2.4,2.2,.08),O(16774557,{transparent:!0,opacity:.42,emissive:new It(16771584),emissiveIntensity:.85}));a.position.set(Ht.upgraderX,2.1,Ht.beltZ),n.add(a);const o=new Z(new q(3.8,.12,.12),this.glow(16771584,1));o.position.set(Ht.upgraderX,3.7,Ht.beltZ),n.add(o),this.addSolid(Ht.upgraderX,Ht.beltZ,3.2,1.4,3.6,!1);break;case"burger":W_(n,this);break;case"icecream":X_(n,this);break;case"carousel":z_(n,s,this);break;case"gate":Y_(n);break;case"bumpers":V_(n,s,this);break;case"ferris":B_(n,s,this);break;case"pirate":G_(n,s,this);break;case"coaster":k_(n,s,this);break;case"droptower":H_(n,s,this);break;case"teacups":$_(n,s,this);break;case"flume":Z_(n,s,this);break;case"swinger":K_(n,s,this);break;case"vip":q_(n,this);break;case"obby":this.buildObby(n);break;case"cotton":this.rig&&Q_(n,this.rig,this);break;case"arcade":j_(n,this);break;case"haunted":this.rig&&tv(n,this.rig,this);break;case"rocket":this.rig&&ev(n,this.rig,this);break;default:{const c=t;throw new Error(`Unhandled unlock ${c}`)}}const r=un(qe(t).label.replace("Buy ",""),"#ffffff");r.position.set(qe(t).x,6.5,qe(t).z-3),t!=="obby"&&t!=="gate"&&t!=="hqfloor"&&t!=="hqwalls"&&t!=="hqarch"&&t!=="hqroof"&&(r.position.set(qe(t).x,7.2,qe(t).z-4),n.add(r)),this.scene.add(n),this.structures.set(t,n),xc(t)&&(this.ensureBoardPad(t),this.spawnRideGuests(t)),e&&(n.scale.setScalar(.05),this.popIns.push({object:n,t:0}))}insideHq(){return(this.owned.has("hqwalls")||this.owned.has("hqroof"))&&this.px>ht.minX&&this.px<ht.maxX&&this.pz>ht.minZ&&this.pz<ht.maxZ}buildHqFloor(t){const e=(ht.minX+ht.maxX)/2,n=(ht.minZ+ht.maxZ)/2,s=ht.maxX-ht.minX,r=ht.maxZ-ht.minZ,a=this.box(s,.16,r,14142664,e,.08,n,!0);t.add(a),this.addSolid(e,n,s,r,.16,!0);const o=[[ht.minX+.7,ht.minZ+.7],[ht.maxX-.7,ht.minZ+.7],[ht.minX+.7,ht.maxZ-.7],[ht.maxX-.7,ht.maxZ-.7]];for(const[l,h]of o)t.add(this.box(.7,ht.wallH,.7,6056896,l,ht.wallH/2,h,!1)),this.addSolid(l,h,.7,.7,ht.wallH,!1);const c=new Z(new q(s,.12,r),this.glow(8444159,.45));c.position.set(e,.2,n),t.add(c)}buildHqWalls(t){const n=O(11789820,{transparent:!0,opacity:.28,roughness:.08,metalness:.05,emissive:new It(8508666),emissiveIntensity:.18}),s=(u,f,g,_)=>{t.add(this.box(u,ht.wallH,f,4367861,g,ht.wallH/2,_,!1)),this.addSolid(g,_,u,f,ht.wallH,!1)},r=(ht.minX+ht.maxX)/2,a=(ht.minZ+ht.maxZ)/2,o=ht.maxX-ht.minX,c=ht.maxZ-ht.minZ;s(.45,c,ht.minX,a),s(o,.45,r,ht.minZ),s(o,.45,r,ht.maxZ);const l=ht.doorZ-ht.doorHalf-ht.minZ,h=ht.maxZ-(ht.doorZ+ht.doorHalf);s(.45,l,ht.maxX,ht.minZ+l/2),s(.45,h,ht.maxX,ht.maxZ-h/2);const d=(u,f,g,_,p,m)=>{const M=new Z(new q(_,p,m),n);M.position.set(u,f,g),t.add(M)};d(ht.minX+.28,4.4,a,.08,3.4,8),d(r-6,4.4,ht.minZ+.28,8,3.4,.08),d(r+4,4.4,ht.maxZ-.28,8,3.4,.08),d(ht.maxX-.28,4.4,ht.minZ+4.2,.08,3.4,4.2),d(ht.maxX-.28,4.4,ht.maxZ-4.2,.08,3.4,4.2)}buildHqArch(t){const e=ht.maxX+.15,n=ht.doorZ;t.add(this.box(.55,8.2,.55,2503224,e,4.1,n-ht.doorHalf,!1)),t.add(this.box(.55,8.2,.55,2503224,e,4.1,n+ht.doorHalf,!1)),t.add(this.box(.55,.55,ht.doorHalf*2+.55,2503224,e,8.3,n,!1));const s=new Z(new q(.12,7.9,.12),this.glow(4244735,1.2));s.position.set(e+.28,4.1,n-ht.doorHalf);const r=s.clone();r.position.z=n+ht.doorHalf;const a=new Z(new q(.12,.12,ht.doorHalf*2),this.glow(16744619,1.25));a.position.set(e+.28,8.3,n);const o=new Z(new Fs(ht.doorHalf*2-.3,7.5),O(8444159,{transparent:!0,opacity:.16,emissive:new It(4244735),emissiveIntensity:.7,side:Qe}));o.position.set(e+.05,4,n),o.rotation.y=Math.PI/2,t.add(s,r,a,o)}buildHqRoof(t){const e=(ht.minX+ht.maxX)/2,n=(ht.minZ+ht.maxZ)/2,s=ht.maxX-ht.minX+1.4,r=ht.maxZ-ht.minZ+1.4,a=this.box(s,.38,r,15684432,e,ht.wallH+.35,n,!1);t.add(a);const o=this.box(s*.42,1.5,r,15022389,e,ht.wallH+1.15,n,!1);t.add(o);for(const[h,d]of[[e-8,n-6],[e+6,n-6],[e-8,n+6],[e+6,n+6]]){const u=new Z(new Ot(.28,8,6),this.glow(16774064,1.05));u.position.set(h,ht.wallH-.35,d),t.add(u)}const c=un("PARK HQ","#fffde7","rgba(183, 28, 28, 0.88)");c.position.set(e,ht.wallH+2.5,n),c.scale.set(8.5,2.1,1);const l=new Z(new q(7.2,1.5,.18),this.glow(16773494,1.15));l.position.set(e,ht.wallH+2.5,n),t.add(c,l)}makeDropper(t,e,n,s){const r=new Z(new wt(1.35,1.5,3.1,20),O(s));r.position.set(e,1.55,n),r.castShadow=!0;const a=new Z(new wt(.28,.38,1.5,16),this.glow(7798531,.85));a.rotation.z=Math.PI/2,a.position.set(e+1.5,2.35,n);const o=new Z(new Ot(.28,12,10),this.glow(8191851,1));o.position.set(e,3.35,n),t.add(r,a,o),this.addSolid(e,n,3,3,3.2,!1)}buildObby(t){const e=rv({addSolid:n=>this.solids.push({...n,minX:n.minX+ze,maxX:n.maxX+ze}),label:(n,s="#ffffff",r)=>un(n,s,r),glow:(n,s=.9)=>this.glow(n,s)});t.add(e.group),this.parkour=e,this.lightObbyCheckpoints()}ensureCoins(){if(this.coins.length)return;const t=[{x:73.8+ze,y:2.4,z:31.4},{x:78+ze,y:5.1,z:23.6},{x:79.6+ze,y:8.95,z:13},{x:76+ze,y:12.55,z:4.6},{x:75.4+ze,y:18.05,z:-14.4},{x:83.2+ze,y:21.35,z:-24.2},{x:83.6+ze,y:31.85,z:-24.2},{x:80.4+ze,y:37.75,z:-21.6},{x:84+ze,y:43.45,z:-28},{x:80.2+ze,y:46.3,z:-19.4},{x:84.2+ze,y:52.75,z:.2},{x:86+ze,y:59.9,z:13.4},{x:81.8+ze,y:70.95,z:31},{x:82+ze,y:77.5,z:28}];for(const e of t){const n=new Z(new wt(.45,.45,.12,16),this.glow(16769126,.55));n.rotation.x=Math.PI/2,n.position.set(e.x,e.y,e.z),n.castShadow=!0,this.scene.add(n),this.coins.push({mesh:n,x:e.x,y:e.y,z:e.z,taken:!1,value:8})}}bindInput(){window.addEventListener("keydown",e=>{this.keys.add(e.code),e.code==="Space"&&(e.preventDefault(),e.repeat||this.jump()),e.code==="KeyF"&&this.slash(),e.code==="KeyE"&&!e.repeat&&this.rideOrExit()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("resize",()=>this.resize()),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("pointerdown",e=>{if(Ie(),e.button===2||e.pointerType==="touch"&&e.clientX>window.innerWidth*.42){this.orbiting=!0,this.lastOrbitX=e.clientX,this.lastOrbitY=e.clientY;try{this.canvas.setPointerCapture(e.pointerId)}catch{}return}e.button===0&&e.pointerType!=="touch"&&this.slash()}),this.canvas.addEventListener("pointermove",e=>{if(!this.orbiting)return;const n=e.clientX-this.lastOrbitX,s=e.clientY-this.lastOrbitY;this.lastOrbitX=e.clientX,this.lastOrbitY=e.clientY,this.camYaw-=n*.005,this.camPitch=Ji.clamp(this.camPitch+s*.004,.12,1.15)});const t=()=>{this.orbiting=!1};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",t),window.addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}frame(){if(!this.running)return;const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this.update(e),this.renderer.render(this.scene,this.camera)}update(t){this.keys.has("KeyQ")&&(this.camYaw+=t*1.8),this.keys.has("KeyR")&&(this.camYaw-=t*1.8),this.updateRides(t),this.updateParkour(t),this.riding?this.updateRiding(t):this.movePlayer(t),this.syncPlayerWorld(),this.updateCamera(t),this.updateTycoon(t),this.updatePads(t),this.updateBoardPads(),this.updateGuide(t),this.updateGuests(t),this.updateRideGuests(),this.updateEnemies(t),this.updateCombat(t),this.updateAttackFx(t),this.updateCoins(t),this.updateSparks(t),this.updateFloaters(t),this.updatePopIns(t),this.updateAirRings(t),this.updateDayNight(t),this.updateFireworks(t),this.checkGoals(!0),this.slashTime=Math.max(0,this.slashTime-t),this.slashCool=Math.max(0,this.slashCool-t),this.riding?$i(this.player,this.riding.pose,performance.now()/1e3):(_l(this.player,this.step,this.isMoving(),!this.grounded,this.slashTime),this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.y=this.facing),v_(this.atmosphere,t,performance.now()/1e3),this.beltMap&&(this.beltMap.offset.x-=t*.8),performance.now()-this.lastSaveAt>=3e3&&this.save(),this.updatePadVisibility(),this.refreshHud()}isMoving(){return Math.hypot(this.moveAxis().x,this.moveAxis().z)>.08}moveAxis(){let t=this.stickX,e=this.stickY;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const s=Math.sin(this.camYaw),r=Math.cos(this.camYaw);return{x:t*r+e*s,z:-t*s+e*r}}movePlayer(t){if(this.koTimer>0){this.kx=0,this.kz=0;return}const e=this.moveAxis();Math.hypot(e.x,e.z)>.08&&(this.facing=Math.atan2(e.x,e.z),this.step+=t*10);const s=this.bounceAir>0&&!this.grounded?.22:1;this.px+=e.x*cu*s*t+this.kx*t,this.pz+=e.z*cu*s*t+this.kz*t,this.kx*=Math.max(0,1-t*6),this.kz*=Math.max(0,1-t*6),this.resolveWalls();const r=pe-1.6;this.px=Ji.clamp(this.px,-r,eu),this.pz=Ji.clamp(this.pz,-r,r),this.vy-=lv*t,this.py+=this.vy*t;const a=this.vy<=0,o=this.floorHit(this.px,this.pz,a&&this.onObby?.42:0),c=o.top;this.standingMover=null,this.py<=c&&this.vy<=0?(!this.grounded&&this.vy<-8&&(te.land(),this.spawnDust()),this.py=c,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.coyote=this.onObby?.14:0,this.bounceAir=0,this.standingMover=o.mover,this.tryBouncePad()):(this.grounded=!1,this.coyote=Math.max(0,this.coyote-t),this.bounceAir=Math.max(0,this.bounceAir-t)),this.updateObbyState(t)}floorHit(t,e,n=0){let s=0,r=null;for(const a of this.solids)a.walkable&&(t<a.minX-n||t>a.maxX+n||e<a.minZ-n||e>a.maxZ+n||this.py+.35>=a.top&&a.top>s&&(s=a.top,r=a.mover??null));return{top:s,mover:r}}updateParkour(t){if(!this.parkour)return;this.summitCool=Math.max(0,this.summitCool-t),this.hazardCool=Math.max(0,this.hazardCool-t);const e=this.standingMover?{x:this.standingMover.mesh.position.x,y:this.standingMover.mesh.position.y,z:this.standingMover.mesh.position.z}:null;ov(this.parkour,performance.now()/1e3),this.standingMover&&e&&this.grounded&&(this.px+=this.standingMover.mesh.position.x-e.x,this.py+=this.standingMover.mesh.position.y-e.y,this.pz+=this.standingMover.mesh.position.z-e.z)}updateObbyState(t){if(!this.parkour||this.riding||(ou(this.px,this.pz)&&(this.py>.8||this.onObby)&&(this.onObby=!0),this.onObby&&this.py<.7&&this.px<ar.minX&&(this.onObby=!1,(this.obbyCleared||this.obbyRewarded.has(Mn)&&this.obbyCheckpoint>=Mn)&&this.resetObbyRun()),!this.onObby))return;this.touchObbyCheckpoints(),this.touchObbyHazards(),this.touchSummit();const e=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint);e&&this.py<e.y-6.5&&this.respawnObby("Fell! Back to checkpoint")}touchObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){if(Math.hypot(this.px-t.x,this.pz-t.z)>2.3||Math.abs(this.py-t.y)>1.6||t.level<=this.obbyCheckpoint&&t.lit)continue;this.obbyCheckpoint=Math.max(this.obbyCheckpoint,t.level),this.obbyBest=Math.max(this.obbyBest,t.level),t.lit=!0;const n=t.mesh.material;n instanceof Hn&&(n.color.setHex(6942894),n.emissive.setHex(6942894)),this.hud.toast(`Checkpoint: Level ${t.level}!`),te.checkpoint(),t.level>1&&this.awardObbyLevel(t.level-1),this.save()}}awardObbyLevel(t){if(this.obbyRewarded.has(t))return;this.obbyRewarded.add(t);const e=t===1?18:t===2?28:t===3?40:t===4?55:t===5?80:t===6?92:t===7?108:t===8?124:t===9?142:170;this.cash+=e,this.spawnFloater(`+$${e}`,this.px,this.py+4.2,this.pz,"#ffe066"),this.hud.toast(`Level ${t} clear! +$${e}`),this.burstCelebrate(this.px,this.py+2.2,this.pz)}touchObbyHazards(){if(!(!this.parkour||this.hazardCool>0)){for(const t of this.parkour.hazards)if(!this.grounded&&this.obbyHazardHit(t)){this.respawnObby("Zapped! Back to checkpoint"),te.zap();return}}}obbyHazardHit(t){switch(t.kind){case"lava":case"laser":return Math.abs(this.px-t.x)>t.w/2+.22||Math.abs(this.pz-t.z)>t.d/2+.22?!1:this.py<=t.y+1.15;case"spinner":{const e=t.mesh.rotation.y,n=this.px-t.x,s=this.pz-t.z,r=n*Math.cos(e)+s*Math.sin(e),a=-n*Math.sin(e)+s*Math.cos(e);return Math.abs(r)>3.3||Math.abs(a)>.36?!1:this.py<=t.y+.62}default:{const e=t.kind;throw new Error(`Unhandled obby hazard ${e}`)}}}tryBouncePad(){if(!(!this.parkour||!this.onObby)){for(const t of this.parkour.bounces)if(!(Math.hypot(this.px-t.x,this.pz-t.z)>t.radius)&&!(Math.abs(this.py-t.y)>.45)){this.vy=t.power,this.kx=t.pushX,this.kz=t.pushZ,this.grounded=!1,this.coyote=0,this.bounceAir=.95,this.jumpsLeft=1,te.bounce(),this.spawnAirRing();return}}}touchSummit(){if(!this.parkour)return;const t=this.parkour.summit;if(Math.hypot(this.px-t.x,this.pz-t.z)>3.6||Math.abs(this.py-t.y)>1.4)return;this.awardObbyLevel(Mn),this.obbyBest=Math.max(this.obbyBest,Mn),this.obbyCleared||(this.obbyCleared=!0,this.obbyCheckpoint=1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()),this.summitCool<=0&&(this.summitCool=18,this.cash+=20,this.launchFireworks(8),this.burstCelebrate(this.px,this.py+2.4,this.pz),this.hud.toast("Summit clear! Next run starts at Level 1"),te.goal(),this.save());const e=this.parkour.backPad;Math.hypot(this.px-e.x,this.pz-e.z)<1.8&&this.leaveObby()}respawnObby(t){if(!this.parkour)return;const e=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint)??this.parkour.checkpoints[0];this.px=e.x,this.pz=e.z,this.py=e.y+.08,this.vy=0,this.kx=0,this.kz=0,this.grounded=!0,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.hazardCool=.7,this.cameraReady=!1,this.hud.toast(t)}resetObbyRun(){this.obbyCheckpoint=1,this.obbyCleared=!1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()}dimObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){t.lit=!1;const e=t.mesh.material;e instanceof Hn&&(e.color.setHex(4244735),e.emissive.setHex(4244735))}}lightObbyCheckpoints(){if(this.parkour)for(const t of this.parkour.checkpoints){if(t.level>this.obbyCheckpoint)continue;t.lit=!0;const e=t.mesh.material;e instanceof Hn&&(e.color.setHex(6942894),e.emissive.setHex(6942894))}}resolveWalls(){for(const e of this.solids){if(e.walkable&&this.py>=e.top-.2||this.py>e.top-.05||this.py+6.5<e.bottom)continue;const n=Ji.clamp(this.px,e.minX,e.maxX),s=Ji.clamp(this.pz,e.minZ,e.maxZ),r=this.px-n,a=this.pz-s,o=Math.hypot(r,a);if(!(o>=1.08))if(o<1e-4){const c=Math.abs(this.px-e.minX),l=Math.abs(e.maxX-this.px),h=Math.abs(this.pz-e.minZ),d=Math.abs(e.maxZ-this.pz),u=Math.min(c,l,h,d);u===c?this.px=e.minX-1.08:u===l?this.px=e.maxX+1.08:u===h?this.pz=e.minZ-1.08:this.pz=e.maxZ+1.08}else{const c=(1.08-o)/o;this.px+=r*c,this.pz+=a*c}}}updateCamera(t){var c,l,h,d,u;const e=((c=this.riding)==null?void 0:c.ride)==="pirate"||((l=this.riding)==null?void 0:l.ride)==="swinger"||((h=this.riding)==null?void 0:h.ride)==="rocket"?26:((d=this.riding)==null?void 0:d.ride)==="flume"?24:((u=this.riding)==null?void 0:u.ride)==="bumpers"?14:this.riding?20:18,n=this.riding?Math.min(this.camPitch,.32):this.camPitch,s=this.insideHq(),r=s?10.4:e+1.6,a=s?7.2:(this.riding?5.6:9.4)+n*6,o=new C(this.px+Math.sin(this.camYaw)*r,this.py+a,this.pz+Math.cos(this.camYaw)*r);this.cameraReady?this.camera.position.lerp(o,1-Math.pow(this.riding?1e-5:.001,t)):(this.camera.position.copy(o),this.cameraReady=!0),this.camera.lookAt(this.px,this.py+(this.riding?3.5:4.5),this.pz),this.skyRig.position.copy(this.camera.position)}updateTycoon(t){const e=[],n=this.owned.has("hqroof")?1.15:1;if(this.owned.has("dropper1")&&e.push({x:Ht.dropper1.x+1.8,z:Ht.dropper1.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?3:2)*n))}),this.owned.has("dropper2")&&e.push({x:Ht.dropper2.x+1.8,z:Ht.dropper2.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?5:3)*n))}),this.dropClock-=t,e.length&&this.dropClock<=0){const s=e[Math.floor(Math.random()*e.length)];this.spawnDrop(s.x,s.z,s.value),this.dropClock=this.owned.has("dropper2")?.95:1.15}for(const s of this.drops)s.onBelt?(s.x+=7.4*t,s.z+=(Ht.beltZ-s.z)*Math.min(1,t*4),s.x>=Ht.collectorX-1.2&&(this.bank+=s.value,this.spawnFloater(`+$${s.value}`,s.x,3.4,s.z,"#ffe066"),te.drop(),this.scene.remove(s.mesh),s.value=0)):(s.vy-=40*t,s.y+=s.vy*t,s.y<=1.55&&(s.y=1.55,s.onBelt=!0,s.vy=0)),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y+=t*2;if(this.drops.splice(0,this.drops.length,...this.drops.filter(s=>s.value>0)),this.incomeClock-=t,this.incomeClock<=0){const s=this.visitorRate();if(s>0){const r=Math.max(1,Math.round(s));this.bank+=r,this.spawnFloater(`+$${r}`,la.x,4,la.z,"#b9f6ca")}this.incomeClock=1}}visitorRate(){const t=this.happyCount();if(t<=0)return 0;let e=.32;for(const n of this.owned){const s=qe(n).kind;switch(s){case"ride":e+=.035;break;case"food":e+=n==="arcade"?.08:.045;break;case"income":case"park":e+=.008;break;default:{const r=s;throw new Error(`Unhandled unlock kind ${r}`)}}}return this.owned.has("hqroof")&&(e*=1.15),e*=.92+this.stars*.05,t*e}spawnDrop(t,e,n){if(this.drops.length>18)return;const s=this.owned.has("upgrader")?16766282:6732650,r=this.box(.9,.45,.7,s,t,3.3,e,!1);this.scene.add(r),this.drops.push({mesh:r,value:n,x:t,y:3.3,z:e,vy:1,onBelt:!1})}updatePads(t){for(const n of this.pads){if(n.cooldown=Math.max(0,n.cooldown-t),!n.mesh.visible||n.cooldown>0||!this.grounded||this.riding)continue;const s=this.px-n.x,r=this.pz-n.z;s*s+r*r>2.3*2.3||(n.cooldown=.8,n.kind==="collect"?this.collectBank():n.kind==="buy"&&n.unlock?this.tryBuy(n.unlock):n.kind==="sword"&&n.sword&&this.trySword(n.sword))}const e=this.pads.find(n=>n.kind==="collect");if(e){const n=aa(e.mesh.material);n&&(n.emissiveIntensity=.45+Math.sin(performance.now()/220)*.28)}}spawnDust(){const t=new Z(new As(.35,1.05,18),new Ee({color:15259568,transparent:!0,opacity:.72,side:Qe,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(this.px,this.py+.06,this.pz),this.scene.add(t),this.airRings.push({mesh:t,life:.48})}spawnAirRing(){const t=new Z(new ue(1.05,.12,10,32),new Ee({color:14155775,transparent:!0,opacity:.98}));t.rotation.x=Math.PI/2,t.position.set(this.px,this.py+.15,this.pz),this.scene.add(t),this.airRings.push({mesh:t,life:.62})}updateAirRings(t){for(const e of this.airRings){e.life-=t;const n=1-Math.max(0,e.life)/.62;e.mesh.scale.setScalar(1+n*3.4);const s=e.mesh.material;s instanceof Ee&&(s.opacity=Math.max(0,.95*(1-n)))}for(let e=this.airRings.length-1;e>=0;e--)this.airRings[e].life>0||(this.scene.remove(this.airRings[e].mesh),this.airRings.splice(e,1))}collectBank(){if(this.bank<=0){this.hud.toast("Collector is empty");return}const t=this.bank;this.cash+=t,this.bank=0,this.collectedCash=!0,this.spawnFloater(`+$${t}`,this.px,this.py+5,this.pz,"#ffe066"),this.hud.toast(`Collected $${t}`),te.cash(),this.save()}tryBuy(t){if(this.owned.has(t)||!this.unlocked(t))return;const e=qe(t);if(this.cash<e.price){this.hud.toast(`Need $${e.price} for ${e.label.replace("Buy ","")}`),te.deny();return}this.cash-=e.price,this.owned.add(t),this.ensureStructure(t,!0),this.guidedUnlock===t&&(this.guidedUnlock=null),this.hud.toast(`${e.shortName} built!`),this.spawnFloater(`Built ${e.shortName}`,e.x,5.4,e.z,"#fff4b0"),this.burstCelebrate(e.x,2.2,e.z),te.build(),this.collectNightLights(),t==="obby"&&this.ensureCoins(),this.refreshStars(!0),this.checkGoals(!0),this.save()}trySword(t){const e=Yn(t);if(this.swords.has(t)){this.equipSword(t);return}if(this.cash<e.price){this.hud.toast(`Need $${e.price} for ${e.name}`),te.deny();return}this.cash-=e.price,this.swords.add(t),this.equipped=t,nr(this.player,e),this.hud.toast(`${e.name} equipped`),te.build(),this.checkGoals(!0),this.save()}updateRides(t){var e;if(this.rig){if(this.rig.nightBoost=this.nightAmount(),((e=this.riding)==null?void 0:e.ride)==="bumpers"&&this.rig.bumpers[0]){const n=this.rig.bumpers[0],s=this.moveAxis();n.vx+=s.x*26*t,n.vz+=s.z*26*t,n.vx*=Math.max(0,1-t*1.8),n.vz*=Math.max(0,1-t*1.8);const r=Math.hypot(n.vx,n.vz);r>11&&(n.vx=n.vx/r*11,n.vz=n.vz/r*11)}J_(this.rig,t,performance.now()/1e3,this.coasterT,this.dropMotion)}}attachAvatar(t,e){const n=o_(e.pose);e.mount.add(t.root),t.root.position.set(0,n.y,n.z),t.root.rotation.set(0,0,0),t.root.traverse(s=>{s instanceof Z&&(s.castShadow=!1)})}ensureBoardPad(t){if(this.boardPads.some(r=>r.ride===t))return;const e=qe(t),n=new Z(new wt(1.85,1.85,.26,22),this.glow(4244735,.75));n.position.set(e.x,.16,e.z);const s=un(`BOARD: ${Va[t].toUpperCase()}`,"#e1f5fe","rgba(8, 40, 70, 0.8)");s.position.set(e.x,4.8,e.z),s.scale.set(6.6,1.5,1),this.scene.add(n,s),this.boardPads.push({ride:t,x:e.x,z:e.z,exitX:e.x,exitZ:e.z+4.2,mesh:n,label:s})}spawnBenchGuests(){if(this.rig)for(let t=0;t<this.rig.benchSeats.length;t++){if(t%2===1)continue;const e=this.rig.benchSeats[t],n=Pi({...Eo(t),backpack:!1});this.attachAvatar(n,e),$i(n,e.pose,t),this.benchGuests.push({avatar:n,seat:t})}}spawnRideGuests(t){if(!this.rig)return;const e=this.rig.seats[t];for(let n=1;n<e.length;n++){if(t==="ferris"&&n%2===0||t==="pirate"&&n>6||t==="droptower"&&n>5)continue;const s=Pi(Eo(n));this.attachAvatar(s,e[n]),$i(s,e[n].pose,n),this.rideGuests.push({ride:t,seat:n,avatar:s})}}boardRide(t){if(!this.rig||this.riding)return;const n=this.rig.seats[t][0];if(!n)return;const s=this.rideGuests.find(r=>r.ride===t&&r.seat===0);s&&(s.avatar.root.visible=!1),this.attachAvatar(this.player,n),$i(this.player,n.pose,performance.now()/1e3),this.riding={ride:t,seat:0,pose:n.pose},this.nearbyRide=null,this.grounded=!1,this.camPitch=t==="carousel"||t==="teacups"?.16:t==="swinger"?.2:.24,t==="pirate"&&(this.camYaw=Math.PI),t==="ferris"&&(this.camYaw=.9),t==="droptower"&&(this.camYaw=.7),t==="bumpers"&&(this.camYaw=.55),t==="teacups"&&(this.camYaw=.4),t==="flume"&&(this.camYaw=1.1),t==="swinger"&&(this.camYaw=.85),t==="haunted"&&(this.camYaw=.4),t==="rocket"&&(this.camYaw=.7),this.rodeAttraction=!0,this.hud.toast(`Riding ${Va[t]}`),te.ride(),this.save()}exitRide(){if(!this.riding)return;const t=this.boardPads.find(e=>{var n;return e.ride===((n=this.riding)==null?void 0:n.ride)});this.scene.add(this.player.root),this.player.root.traverse(e=>{e instanceof Z&&(e.castShadow=!0)}),this.px=(t==null?void 0:t.exitX)??this.px,this.pz=(t==null?void 0:t.exitZ)??this.pz,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.riding=null,this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.set(0,this.facing,0),this.hud.toast("Back on the midway"),te.land()}updateRiding(t){this.vy=0,this.grounded=!1}syncPlayerWorld(){this.riding&&(this.player.root.getWorldPosition(this.worldPos),this.px=this.worldPos.x,this.py=this.worldPos.y,this.pz=this.worldPos.z)}updateBoardPads(){if(this.nearbyRide=null,this.riding)return;let t=3.4;for(const e of this.boardPads){const n=aa(e.mesh.material);n&&(n.emissiveIntensity=.5+Math.sin(performance.now()/220)*.28);const s=Math.hypot(this.px-e.x,this.pz-e.z);s<t&&(t=s,this.nearbyRide=e.ride)}}updateRideGuests(){var e,n;const t=performance.now()/1e3;for(const s of this.rideGuests){if(!s.avatar.root.visible)continue;const r=(e=this.rig)==null?void 0:e.seats[s.ride][s.seat];r&&$i(s.avatar,r.pose,t+s.seat)}for(const s of this.benchGuests){const r=(n=this.rig)==null?void 0:n.benchSeats[s.seat];r&&$i(s.avatar,r.pose,t+s.seat)}}nextGoal(){if(this.guidedUnlock&&!this.owned.has(this.guidedUnlock)&&this.unlocked(this.guidedUnlock))return qe(this.guidedUnlock);const t=Ai.filter(n=>!this.owned.has(n.id)&&this.unlocked(n.id));if(!t.length)return null;const e=t.filter(n=>this.cash>=n.price).sort((n,s)=>n.price-s.price);return e.length?e.find(s=>s.kind==="ride")??e[0]:[...t].sort((n,s)=>n.price-s.price)[0]}buildItems(){return Ai.map(t=>{if(this.owned.has(t.id))return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:"built",affordable:!1};if(!this.unlocked(t.id))return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:"locked",affordable:!1};const e=this.cash>=t.price;return{id:t.id,name:t.shortName,price:t.price,kind:t.kind,status:e?"buy":"need",affordable:e}})}updateGuide(t){const e=this.nextGoal(),n=!!e&&!this.riding;if(this.beacon&&(this.beacon.visible=n,e)){this.beacon.position.set(e.x,0,e.z),this.beacon.rotation.y+=t*.8;const s=this.beacon.children[0];s instanceof Z&&s.material instanceof Ee&&(s.material.opacity=.28+Math.sin(performance.now()/240)*.12)}if(this.guideArrow){const s=e?Math.hypot(e.x-this.px,e.z-this.pz):0;if(this.guideArrow.visible=n&&s>5,e&&s>5){const r=(e.x-this.px)/s,a=(e.z-this.pz)/s;this.guideArrow.position.set(this.px+r*3.4,this.py+4.6,this.pz+a*3.4),this.guideArrow.lookAt(e.x,this.py+4.6,e.z)}}}happyTarget(){let t=4;for(const e of this.owned){const n=qe(e).kind;switch(n){case"ride":t+=2;break;case"food":t+=e==="cotton"?3:2;break;case"income":case"park":t+=1;break;default:{const s=n;throw new Error(`Unhandled unlock kind ${s}`)}}}return Math.min(28,t)}happyCount(){return this.guests.length}peacefulPark(){return this.stars>=4&&this.happyCount()>=20}fillHappyGuests(){const t=this.happyTarget();for(;this.guests.length<t;)this.spawnGuest(!0)}updateGuests(t){const e=this.happyTarget();this.guestClock-=t,this.guests.length<e&&this.guestClock<=0&&(this.spawnGuest(),this.guestClock=this.guests.length<20?.55:.9),this.refreshStars(!0);for(const n of this.guests){const s=n.tx-n.x,r=n.tz-n.z,a=Math.hypot(s,r);if(a<.5){const o=n.path.shift();o?(n.tx=o.x,n.tz=o.z):(n.wait-=t,n.wait<=0&&this.retargetGuest(n))}else n.x+=s/a*5.1*t,n.z+=r/a*5.1*t,n.step+=t*9,n.avatar.root.rotation.y=Math.atan2(s,r);n.cheer=Math.max(0,n.cheer-t),n.hop=Math.max(0,n.hop-t*2.4),n.wait>0&&n.cheer<=0&&Math.random()<t*.35&&(n.cheer=.7,n.hop=1),n.avatar.root.position.set(n.x,n.hop*.55,n.z),_l(n.avatar,n.step,a>=.4,n.hop>.15,0),n.cheer>0&&(n.avatar.leftArm.rotation.x=-2.2,n.avatar.rightArm.rotation.x=-2.2)}}spawnGuest(t=!1){const e=Eo(Math.floor(Math.random()*24)),n=Pi(e),s={avatar:n,x:t?(Math.random()-.5)*36:(Math.random()-.5)*6,z:t?4+Math.random()*40:nv-2,tx:0,tz:60,step:0,wait:0,shirt:e.shirt,path:[],cheer:0,hop:0};this.retargetGuest(s),this.scene.add(n.root),this.guests.push(s),t||(this.bank+=1,this.spawnFloater("+$1 ticket",s.x,3.4,s.z,"#b9f6ca"))}retargetGuest(t){const e=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-18,z:8},{x:18,z:8}];this.owned.has("burger")&&e.push({x:18,z:16}),this.owned.has("icecream")&&e.push({x:32,z:16}),this.owned.has("carousel")&&e.push({x:20,z:2}),this.owned.has("bumpers")&&e.push({x:-22,z:32}),this.owned.has("ferris")&&e.push({x:46,z:-24}),this.owned.has("pirate")&&e.push({x:48,z:16}),this.owned.has("coaster")&&e.push({x:-28,z:-28}),this.owned.has("droptower")&&e.push({x:8,z:-40}),this.owned.has("teacups")&&e.push({x:-28,z:-4}),this.owned.has("flume")&&e.push({x:-54,z:2}),this.owned.has("swinger")&&e.push({x:32,z:-50}),this.owned.has("obby")&&e.push({x:108,z:28}),this.owned.has("cotton")&&e.push({x:72,z:52}),this.owned.has("arcade")&&e.push({x:90,z:18}),this.owned.has("haunted")&&e.push({x:78,z:-58}),this.owned.has("rocket")&&e.push({x:58,z:-88});const n=e[Math.floor(Math.random()*e.length)],s={x:n.x+(Math.random()-.5)*2.4,z:n.z+(Math.random()-.5)*2.4},r=Math.abs(n.x)>16||n.z<0,a=this.owned.has("burger")&&n.x===18&&n.z===16||this.owned.has("icecream")&&n.x===32&&n.z===16||this.owned.has("cotton")&&n.x===72&&n.z===52||this.owned.has("arcade")&&n.x===90&&n.z===18;if((r||a)&&Math.random()<.4){const c=a?2:1;this.bank+=c,this.spawnFloater(a?`+$${c} snack`:`+$${c} ride`,s.x,3.6,s.z,"#b9f6ca")}t.path=[{x:0,z:t.z>20?36:8},{x:s.x>8?12:s.x<-8?-12:0,z:s.z>20?20:s.z<-8?-8:8},s];const o=t.path.shift();t.tx=(o==null?void 0:o.x)??s.x,t.tz=(o==null?void 0:o.z)??s.z,t.wait=.8+Math.random()*1.6}updateEnemies(t){if(this.targetClock-=t,this.peacefulPark()){this.peaceAnnounced||(this.peaceAnnounced=!0,this.hud.toast("4★ Peaceful Park! Angry customers stopped coming!"),this.checkGoals(!0));for(const r of this.enemies)r.leaving||(r.leaving=!0,r.aggro=!1,r.phase="leave",this.clearEnemyAttack(r),this.spawnFloater("OK FINE",r.x,6.4,r.z,"#ffe082"))}else{this.peaceAnnounced=!1;const r=this.owned.has("gate")?5:3,a=this.enemies.some(o=>o.kind==="boss");if(this.enemies.length<r&&this.targetClock<=0){const o=Math.random(),c=!a&&this.owned.size>=3&&o>.86?"boss":o>.62?"heavy":"scout";this.spawnEnemy(c),this.targetClock=3.2+Math.random()*2.4}}const n=performance.now()/1e3,s=this.playerSafe();for(const r of this.enemies){const a=Ao(r.kind);r.attackCool=Math.max(0,r.attackCool-t),r.complain=Math.max(0,r.complain-t);const o=this.px-r.x,c=this.pz-r.z,l=Math.hypot(o,c),h=r.kind==="boss"?22:r.kind==="heavy"?16:18;!r.leaving&&!s&&this.koTimer<=0&&(r.aggro||l<h)&&this.pz<56&&(r.aggro=!0),!r.leaving&&(s||this.pz>=56||l>h+10)&&(r.aggro=!1,(r.phase==="chase"||r.phase==="windup")&&this.clearEnemyAttack(r),r.phase!=="recover"&&(r.phase="wander"));let d=!1;if(r.leaving){r.phase="leave";const u=0-r.x,f=74-r.z,g=Math.hypot(u,f);g>.8&&(r.x+=u/g*a.speed*t,r.z+=f/g*a.speed*t,r.step+=t*9,r.root.rotation.y=Math.atan2(u,f),d=!0)}else if(r.phase==="windup"||r.phase==="strike"||r.phase==="recover"){if(r.phaseTime-=t,r.root.rotation.y=Math.atan2(o,c),r.ring){r.ring.position.set(r.x,.08,r.z);const u=.55+Math.sin(performance.now()/90)*.25,f=r.ring.material;f instanceof Ee&&(f.opacity=u)}if(r.phase==="windup"&&r.phaseTime<=0)this.beginEnemyStrike(r);else if(r.phase==="strike"){if(r.attackKind==="swipe"){const u=Math.min(1,t*14);r.x+=o*u,r.z+=c*u,d=!0}r.phaseTime<=0&&(this.resolveEnemyStrike(r),r.phase="recover",r.phaseTime=r.kind==="boss"?1.05:r.kind==="heavy"?.85:.42,this.clearEnemyRing(r))}else r.phase==="recover"&&r.phaseTime<=0&&(r.phase=r.aggro?"chase":"wander",r.attackCool=r.kind==="scout"?.7:r.kind==="heavy"?1.15:1.35)}else if(r.aggro){r.phase="chase",r.root.rotation.y=Math.atan2(o,c);const u=this.attackReach(r);if(l>u*.72){const f=a.speed*(r.kind==="scout"?1.28:1.12);r.x+=o/Math.max(l,.001)*f*t,r.z+=c/Math.max(l,.001)*f*t,r.step+=t*10,d=!0}l<=u&&r.attackCool<=0&&this.beginEnemyWindup(r)}else{r.phase="wander";const u=r.tx-r.x,f=r.tz-r.z,g=Math.hypot(u,f);g<.6?this.retargetEnemy(r):(r.x+=u/g*a.speed*t,r.z+=f/g*a.speed*t,r.step+=t*9,r.root.rotation.y=Math.atan2(u,f),d=!0)}if(this.clampCustomer(r),r.hopVy-=38*t,r.hop+=r.hopVy*t,r.hop<=0&&(r.hop=0,r.hopVy=0),r.flash=Math.max(0,r.flash-t*3.2),T_(r.customer,r.flash),r.flash<=.05&&this.boostCustomerNight(r.customer),r.root.position.set(r.x,0,r.z),b_(r.customer,r.step,d,r.hop,n),r.phase==="windup"||r.phase==="strike"){const u=r.phase==="strike"?1:1-Math.max(0,r.phaseTime)/this.windupTime(r);w_(r.customer,u),E_(r.customer,.45+u*.8)}if(!r.leaving&&r.complain<=0&&(r.aggro||Math.random()<t*.18)){const u=oa[Math.floor(Math.random()*oa.length)];this.spawnFloater(u,r.x,a.plateY-.4,r.z,"#ff8a80"),r.aggro&&te.grumble(),r.complain=2.4+Math.random()*1.8}r.plate.position.set(r.x,a.plateY+r.hop,r.z)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(r=>!r.leaving||r.z<70?!0:(this.clearEnemyAttack(r),this.scene.remove(r.root,r.plate),!1)))}spawnEnemy(t){const e=Ao(t),n=y_(t),s=Xx(e.name,e.hp,e.hp,t==="boss"),r={kind:t,customer:n,root:n.root,plate:s,x:(Math.random()-.5)*8,y:0,z:18+Math.random()*20,tx:0,tz:8,hp:e.hp,maxHp:e.hp,step:0,hop:0,hopVy:0,flash:0,name:e.name,aggro:!1,phase:"wander",phaseTime:0,attackCool:.8+Math.random()*.6,attackKind:t==="boss"?"slam":t==="heavy"?"smash":"swipe",ring:null,complain:.6+Math.random(),leaving:!1};this.retargetEnemy(r),this.scene.add(n.root,s),this.enemies.push(r),this.spawnFloater(oa[Math.floor(Math.random()*oa.length)],r.x,e.plateY-.2,r.z,"#ff8a80")}retargetEnemy(t){const e=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-16,z:8},{x:16,z:8},{x:0,z:-8},{x:18,z:28},{x:-18,z:28}],n=e[Math.floor(Math.random()*e.length)];t.tx=n.x+(Math.random()-.5)*3,t.tz=n.z+(Math.random()-.5)*3}resolveSlash(){const t=this.equipped?Yn(this.equipped):null;if(!t)return;const e=t.reach+(this.grounded?0:1.2),n=Math.sin(this.facing),s=Math.cos(this.facing);let r=!1;for(const a of this.enemies){const o=a.x-this.px,c=a.z-this.pz,l=Math.hypot(o,c);if(l>e||(l<.001?1:(o*n+c*s)/l)<.15)continue;a.hp-=t.damage,a.flash=1,a.aggro=!0,a.hopVy=9.5,this.outOfCombat=0;const d=(l<.001,1);a.x+=o/Math.max(l,.001)*1.6*d,a.z+=c/Math.max(l,.001)*1.6*d,this.spawnFloater(`-${t.damage}`,a.x,6.2,a.z,"#ff8a80"),_d(a.plate,a.name,a.hp,a.maxHp,a.kind==="boss"),r=!0,a.hp<=0&&this.defeatEnemy(a,t.damage)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(a=>a.hp>0)),r&&(te.bonk(),te.grumble())}defeatEnemy(t,e){const n=Ao(t.kind),s=n.bounty+e*3;this.cash+=s,this.spawnFloater(`+$${s}`,t.x,6.6,t.z,"#ffe066"),this.burstSparks(t.x,2.4,t.z,t.kind==="boss"?18:10),this.burstCelebrate(t.x,2.6,t.z,!1);for(let r=0;r<n.coins;r++)this.spawnLootCoin(t.x+(Math.random()-.5)*3.2,t.z+(Math.random()-.5)*3.2,4+e);this.clearEnemyAttack(t),this.scene.remove(t.root,t.plate),t.hp=0,this.robotsDefeated+=1,t.kind==="boss"&&(this.bossDefeated=!0),te.burst(),this.checkGoals(!0),this.save()}spawnLootCoin(t,e,n){const s=new Z(new wt(.45,.45,.12,16),this.glow(16769126,.7));s.rotation.x=Math.PI/2,s.position.set(t,1.1,e),s.castShadow=!0,this.scene.add(s),this.coins.push({mesh:s,x:t,y:1.1,z:e,taken:!1,value:n})}burstCelebrate(t,e,n,s=!0){const r=[16773494,16747136,8444159,6942894,16766282,15368444],a=s?22:8;for(let o=0;o<a;o++){const c=new Z(s?new q(.16,.06,.22):new Ot(.1,6,5),new Ee({color:r[o%r.length]}));c.position.set(t,e,n),this.scene.add(c),this.sparks.push({mesh:c,vx:(Math.random()-.5)*9,vy:5+Math.random()*6,vz:(Math.random()-.5)*9,life:.7+Math.random()*.35,spin:(Math.random()-.5)*10})}}burstSparks(t,e,n,s){for(let r=0;r<s;r++){const a=new Z(new Ot(.12,6,5),new Ee({color:r%3===0?16773494:r%3===1?8444159:16769154}));a.position.set(t,e,n),this.scene.add(a),this.sparks.push({mesh:a,vx:(Math.random()-.5)*10,vy:4+Math.random()*6,vz:(Math.random()-.5)*10,life:.55+Math.random()*.25,spin:(Math.random()-.5)*8})}}updateSparks(t){for(const e of this.sparks)e.life-=t,e.vy-=18*t,e.mesh.position.x+=e.vx*t,e.mesh.position.y+=e.vy*t,e.mesh.position.z+=e.vz*t,e.mesh.rotation.z+=e.spin*t;for(let e=this.sparks.length-1;e>=0;e--)this.sparks[e].life>0||(this.scene.remove(this.sparks[e].mesh),this.sparks.splice(e,1))}updateCoins(t){for(const e of this.coins){if(e.taken)continue;e.mesh.rotation.z+=t*3,e.mesh.position.y=e.y+Math.sin(performance.now()/240+e.x)*.15;const n=this.px-e.x,s=this.py+2.4-e.mesh.position.y,r=this.pz-e.z;if(n*n+s*s+r*r<2.2*2.2){e.taken=!0,e.mesh.visible=!1;const a=e.value+(this.equipped?Yn(this.equipped).damage*4:0);this.cash+=a,this.spawnFloater(`+$${a}`,e.x,e.y+1,e.z,"#ffe066"),te.coin()}}}spawnFloater(t,e,n,s,r){const a=Wx(t,r);a.position.set(e,n,s),a.scale.set(2.4,.75,1),this.scene.add(a),this.floaters.push({sprite:a,life:1.05,maxLife:1.05,vy:2.1})}updateFloaters(t){for(const e of this.floaters){e.life-=t,e.sprite.position.y+=e.vy*t;const n=1-Math.max(0,e.life)/e.maxLife,s=n<.18?.7+n*2.4:1.12-(n-.18)*.12;e.sprite.scale.set(4.2*s,1.3*s,1);const r=e.sprite.material;r instanceof yr&&(r.opacity=Math.max(0,e.life/e.maxLife))}for(let e=this.floaters.length-1;e>=0;e--)this.floaters[e].life>0||(this.scene.remove(this.floaters[e].sprite),this.floaters.splice(e,1))}updatePopIns(t){for(const e of this.popIns){e.t=Math.min(1,e.t+t*2.4);const n=e.t,s=1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2);e.object.scale.setScalar(Math.max(.05,s))}this.popIns.splice(0,this.popIns.length,...this.popIns.filter(e=>e.t<1))}refreshHud(){this.hud.setCash(this.cash),this.hud.setBank(this.bank),this.hud.setProgress(this.owned.size,Ai.length),this.hud.setSword(this.equipped?Yn(this.equipped).name:"No sword"),this.hud.renderShop([...this.swords],this.equipped,this.cash);const t=this.buildItems(),e=t.map(s=>`${s.id}:${s.status}:${s.price}`).join("|");e!==this.buildSignature&&(this.buildSignature=e,this.hud.renderBuildMenu(t)),this.hud.setBuildBadge(t.filter(s=>s.status==="buy").length),this.hud.setStars(this.stars),this.hud.setHappy(this.happyCount(),20,this.visitorRate()),this.hud.setStarHint(this.happyCount()<20),this.hud.setPeaceful(this.peacefulPark()),this.hud.setDayNight(this.nightAmount()>.45),this.hud.setHp(this.hp,this.maxHp),this.hud.setHitFlash(this.hitFlash),this.hud.setKo(this.koTimer>0);const n=this.currentGoal();n?this.hud.setNextGoal(`Goal: ${n.label}`,!1,!this.riding):this.hud.setNextGoal("Park goals complete!",!0,!this.riding),this.riding?this.hud.setRidePrompt("Exit Ride"):this.nearbyRide?this.hud.setRidePrompt(`Ride ${Va[this.nearbyRide]}`):this.hud.setRidePrompt(null),this.hud.setObbyHud(this.onObby,this.obbyCheckpoint)}playerSafe(){return!!this.riding||this.menusOpen||this.koTimer>0||this.pz>=56||this.onObby}windupTime(t){return t.kind==="boss"?1.2:t.kind==="heavy"?.88:t.attackKind==="zap"?.34:.26}attackReach(t){return t.kind==="boss"?8.6:t.kind==="heavy"?5.4:3.8}beginEnemyWindup(t){if(t.kind==="scout"?t.attackKind="swipe":t.kind==="heavy"?t.attackKind="smash":t.attackKind="slam",t.phase="windup",t.phaseTime=this.windupTime(t),t.attackKind==="smash"||t.attackKind==="slam"){this.clearEnemyRing(t);const e=t.attackKind==="slam"?7.2:4.6,n=new Z(new As(e*.72,e,28),new Ee({color:16717636,transparent:!0,opacity:.72,side:Qe,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(t.x,.08,t.z),this.scene.add(n),t.ring=n}}beginEnemyStrike(t){t.phase="strike",t.phaseTime=t.attackKind==="swipe"?.16:t.attackKind==="zap"?.12:.18,t.attackKind==="slam"&&this.spawnAttackBeam(t),t.attackKind==="swipe"&&te.shove(),t.attackKind==="smash"&&te.stomp(),t.attackKind==="slam"&&te.tantrum()}resolveEnemyStrike(t){if(this.playerSafe()||this.iFrames>0)return;const e=Math.hypot(this.px-t.x,this.pz-t.z);if(t.attackKind==="swipe"){e<=3.6&&this.py<1.7&&this.hurtPlayer(12,t,11,7.2);return}if(t.attackKind==="zap"){e<=10.5&&this.py<2.1&&this.hurtPlayer(9,t,8,5.4);return}if(t.attackKind==="smash"){e<=4.6&&this.py<1.55&&this.hurtPlayer(22,t,18,10.5);return}e<=7.2&&this.py<2.45&&this.hurtPlayer(30,t,16,11.5)}hurtPlayer(t,e,n,s){if(this.playerSafe()||this.iFrames>0||this.koTimer>0)return;this.hp=Math.max(0,this.hp-t),this.iFrames=.95,this.hitFlash=.38,this.outOfCombat=0;const r=this.px-e.x,a=this.pz-e.z,o=Math.max(.001,Math.hypot(r,a));this.kx=r/o*n,this.kz=a/o*n,this.vy=Math.max(this.vy,s),this.grounded=!1,this.spawnFloater(`-${t}`,this.px,this.py+5.2,this.pz,"#ff8a80"),te.hurt(),this.hp<=0&&this.beginKo()}beginKo(){this.koTimer=1.5,this.hp=0,this.kx=0,this.kz=0,this.hud.toast("KO! Respawning..."),te.ko();for(const t of this.enemies)t.aggro=!1,this.clearEnemyAttack(t),t.phase="wander"}updateCombat(t){if(this.iFrames=Math.max(0,this.iFrames-t),this.hitFlash=Math.max(0,this.hitFlash-t),this.outOfCombat+=t,this.koTimer>0){this.koTimer-=t,this.koTimer<=0&&(this.koTimer=0,this.hp=this.maxHp,this.px=Ro.x,this.pz=Ro.z,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.iFrames=1.4,this.hud.toast("Back at the park entrance!"));return}this.outOfCombat>4&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+9*t))}spawnAttackBeam(t){const e=t.kind==="boss"?16717636:4244735,n=new Z(new wt(t.kind==="boss"?.16:.08,t.kind==="boss"?.22:.1,1,8),new Ee({color:e,transparent:!0,opacity:.9})),s=this.px-t.x,r=this.pz-t.z,a=Math.max(.4,Math.hypot(s,r));if(n.scale.y=a,n.position.set(t.x+s*.5,t.kind==="boss"?3.4:3.1,t.z+r*.5),n.quaternion.setFromUnitVectors(new C(0,1,0),new C(s/a,0,r/a)),this.scene.add(n),this.attackFx.push({mesh:n,life:.16}),t.kind==="boss"){const o=new Z(new As(1.2,2.1,28),new Ee({color:16747136,transparent:!0,opacity:.8,side:Qe,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(t.x,.1,t.z),this.scene.add(o),this.attackFx.push({mesh:o,life:.34})}}updateAttackFx(t){for(const e of this.attackFx){e.life-=t,e.mesh instanceof Z&&e.mesh.geometry instanceof As&&e.mesh.scale.addScalar(t*10);const n=e.mesh instanceof Z?e.mesh.material:null;n instanceof Ee&&(n.opacity=Math.max(0,e.life*4))}for(let e=this.attackFx.length-1;e>=0;e--){if(this.attackFx[e].life>0)continue;const n=this.attackFx[e];if(this.scene.remove(n.mesh),n.mesh instanceof Z){n.mesh.geometry.dispose();const s=n.mesh.material;s instanceof Xn&&s.dispose()}this.attackFx.splice(e,1)}}clampCustomer(t){if(t.leaving){t.z=Math.min(t.z,78);return}t.z=Math.min(t.z,pe-16),t.x=Math.min(t.x,pe-8),ou(t.x,t.z)&&(t.x=pe-10);const e=[{x:20,z:4,r:10.5},{x:46,z:-24,r:16},{x:52,z:16,r:12},{x:-28,z:-36,r:15},{x:8,z:-40,r:10},{x:-22,z:32,r:12},{x:-28,z:-16,r:10},{x:-70,z:-8,r:14},{x:32,z:-62,r:11}];(this.owned.has("hqarch")||this.owned.has("hqwalls"))&&t.x>ht.minX&&t.x<ht.maxX&&t.z>ht.minZ&&t.z<ht.maxZ&&(t.x=ht.maxX+2.2,t.z=ht.doorZ);for(const n of e){const s=t.x-n.x,r=t.z-n.z,a=Math.hypot(s,r);a>=n.r||a<.001||(t.x=n.x+s/a*n.r,t.z=n.z+r/a*n.r)}t.z=Math.min(t.z,52)}clearEnemyRing(t){if(!t.ring)return;this.scene.remove(t.ring),t.ring.geometry.dispose();const e=t.ring.material;e instanceof Xn&&e.dispose(),t.ring=null}clearEnemyAttack(t){this.clearEnemyRing(t),t.phaseTime=0}currentGoal(){return Po.find(t=>!this.completedGoals.has(t.id))??null}goalDone(t){switch(t){case"collect":return this.collectedCash;case"firstRide":return[...this.owned].some(e=>qe(e).kind==="ride");case"robots":return this.robotsDefeated>=3||this.peacefulPark();case"ride":return this.rodeAttraction;case"sword":return this.swords.size>=1;case"attractions":return[...this.owned].filter(e=>qe(e).kind==="ride").length>=4;case"boss":return this.bossDefeated||this.peacefulPark();case"stars":return this.stars>=5;default:{const e=t;throw new Error(`Unhandled goal ${e}`)}}}checkGoals(t){for(const e of Po)if(!this.completedGoals.has(e.id)){if(!this.goalDone(e.id))break;this.completedGoals.add(e.id),t&&this.goalsReady&&(this.cash+=e.reward,this.burstCelebrate(this.px,this.py+2.4,this.pz),this.spawnFloater(`+$${e.reward}`,this.px,this.py+5.2,this.pz,"#fff59d"),this.hud.toast(`Goal complete: ${e.label}  +$${e.reward}`),te.goal(),this.save())}}parkStars(){let t=0;for(const n of this.owned){const s=qe(n).kind;switch(s){case"ride":t+=2;break;case"food":case"income":case"park":t+=1;break;default:{const r=s;throw new Error(`Unhandled unlock kind ${r}`)}}}const e=Math.max(1,Math.min(5,1+Math.floor(t/4)));return this.happyCount()<20?Math.min(3,e):e}refreshStars(t){const e=this.parkStars();if(e!==this.stars){if(e<this.stars){this.stars=e;return}this.stars=e,t&&(this.launchFireworks(4),this.hud.toast(`${this.stars}-Star Park!`),te.goal())}}nightAmount(){return this.cycleMood().night}cycleMood(){const t=this.timeOfDay;if(t<.42)return{night:0,golden:0};if(t<.58){const n=(t-.42)/.16;return{night:n*.28,golden:n}}if(t<.86){const n=(t-.58)/.28;return{night:.28+n*.72,golden:Math.max(0,1-n*1.35)}}const e=(t-.86)/.14;return{night:1-e,golden:Math.sin(e*Math.PI)*.55}}applyDayNight(){const{night:t,golden:e}=this.cycleMood();h_(this.skyRig,this.starsField,t,e),this.hemi&&(this.hemi.intensity=.82*(1-t*.42),this.hemi.color.setHex(t>.45?10204927:e>.35?16769200:15202047),this.hemi.groundColor.setHex(t>.45?1779768:6989903)),this.sun&&(this.sun.intensity=1.55*(1-t*.72)+e*.12,this.sun.color.setHex(t>.5?12965119:e>.35?16761466:16773583)),this.scene.environmentIntensity=.9*(1-t*.38),this.renderer.toneMappingExposure=1.12-t*.1;const n=this.scene.fog;n instanceof Aa&&n.color.setHex(t>.45?1713216:e>.35?16761994:12969718),this.scene.background instanceof It&&this.scene.background.setHex(t>.45?1185836:e>.35?16757611:9425151);for(const s of this.nightLights){const r=typeof s.userData.baseGlow=="number"?s.userData.baseGlow:s.emissiveIntensity;s.emissiveIntensity=r*(1+t*1.35+e*.25)}}updateDayNight(t){this.timeOfDay=(this.timeOfDay+t/240)%1,this.applyDayNight(),this.nightAmount()>.55&&(this.nightFireworkClock-=t,this.nightFireworkClock<=0&&(this.launchFireworks(2),this.nightFireworkClock=11+Math.random()*6))}collectNightLights(){var e;this.nightLights.length=0;const t=new Set(((e=this.rig)==null?void 0:e.marquees)??[]);for(const n of this.pads)t.add(n.mesh);for(const n of this.boardPads)t.add(n.mesh);this.scene.traverse(n=>{if(t.has(n)||!(n instanceof Z)&&!(n instanceof pn))return;const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r instanceof Hn&&(typeof r.userData.baseGlow!="number"&&r.emissiveIntensity<.4||(typeof r.userData.baseGlow!="number"&&(r.userData.baseGlow=r.emissiveIntensity),this.nightLights.includes(r)||this.nightLights.push(r)))})}boostCustomerNight(t){const e=this.nightAmount();if(!(e<.08))for(const n of t.flashMats){const s=typeof n.userData.baseIntensity=="number"?n.userData.baseIntensity:n.emissiveIntensity;s<.45||(n.emissiveIntensity=s*(1+e*.9))}}launchFireworks(t){const e=[16732754,16771899,4244735,6942894,15368444,16748800];for(let n=0;n<t;n++){const r=new Float32Array(108),a=new Float32Array(108),o=new Float32Array(108),c=la.x+(Math.random()-.5)*12,l=22+Math.random()*10,h=la.z+(Math.random()-.5)*10,d=new It(e[n%e.length]);for(let g=0;g<36;g++){r[g*3]=c,r[g*3+1]=l,r[g*3+2]=h;const _=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),m=6+Math.random()*8;o[g*3]=Math.sin(p)*Math.cos(_)*m,o[g*3+1]=Math.cos(p)*m*.85+2,o[g*3+2]=Math.sin(p)*Math.sin(_)*m,a[g*3]=d.r,a[g*3+1]=d.g,a[g*3+2]=d.b}const u=new Ae;u.setAttribute("position",new je(r,3)),u.setAttribute("color",new je(a,3));const f=new Fa(u,new Ni({size:.58,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:fr}));this.scene.add(f),this.fireworks.push({points:f,velocities:o,life:1.35})}te.firework()}updateFireworks(t){for(const e of this.fireworks){e.life-=t;const n=e.points.geometry.getAttribute("position");if(n instanceof je){for(let r=0;r<n.count;r++)e.velocities[r*3+1]-=9*t,n.setXYZ(r,n.getX(r)+e.velocities[r*3]*t,n.getY(r)+e.velocities[r*3+1]*t,n.getZ(r)+e.velocities[r*3+2]*t);n.needsUpdate=!0}const s=e.points.material;s instanceof Ni&&(s.opacity=Math.max(0,e.life/1.35))}for(let e=this.fireworks.length-1;e>=0;e--){if(this.fireworks[e].life>0)continue;const n=this.fireworks[e];this.scene.remove(n.points),n.points.geometry.dispose();const s=n.points.material;s instanceof Ni&&s.dispose(),this.fireworks.splice(e,1)}}save(){const t={cash:this.cash,bank:this.bank,owned:[...this.owned],swords:[...this.swords],equipped:this.equipped,muted:this.muted,goals:[...this.completedGoals],stars:this.stars,robotsDefeated:this.robotsDefeated,bossDefeated:this.bossDefeated,collectedCash:this.collectedCash,rodeAttraction:this.rodeAttraction,timeOfDay:this.timeOfDay,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest,obbyCleared:this.obbyCleared,obbyRewarded:[...this.obbyRewarded]};localStorage.setItem(Tr,JSON.stringify(t)),this.lastSaveAt=performance.now()}load(){const t=localStorage.getItem(Tr);if(t)try{const e=JSON.parse(t);if(typeof e.cash=="number"&&(this.cash=e.cash),typeof e.bank=="number"&&(this.bank=e.bank),Array.isArray(e.owned))for(const n of e.owned)typeof n=="string"&&_a(n)&&this.owned.add(n);if(Array.isArray(e.swords))for(const n of e.swords)typeof n=="string"&&gc(n)&&this.swords.add(n);if(e.equipped&&gc(e.equipped)&&this.swords.has(e.equipped)&&(this.equipped=e.equipped),this.muted=!!e.muted,Array.isArray(e.goals))for(const n of e.goals)typeof n=="string"&&Od(n)&&this.completedGoals.add(n);if(typeof e.stars=="number"&&(this.stars=Math.max(1,Math.min(5,Math.floor(e.stars)))),typeof e.robotsDefeated=="number"&&(this.robotsDefeated=Math.max(0,Math.floor(e.robotsDefeated))),this.bossDefeated=!!e.bossDefeated,this.collectedCash=!!e.collectedCash,this.rodeAttraction=!!e.rodeAttraction,typeof e.timeOfDay=="number"&&(this.timeOfDay=(e.timeOfDay%1+1)%1),typeof e.obbyCheckpoint=="number"&&(this.obbyCheckpoint=Math.max(1,Math.min(Mn,Math.floor(e.obbyCheckpoint)))),typeof e.obbyBest=="number"&&(this.obbyBest=Math.max(0,Math.min(Mn,Math.floor(e.obbyBest)))),this.obbyCleared=!!e.obbyCleared,Array.isArray(e.obbyRewarded))for(const n of e.obbyRewarded)typeof n=="number"&&this.obbyRewarded.add(Math.max(1,Math.min(Mn,Math.floor(n))));(this.obbyCleared||this.obbyRewarded.has(Mn)&&this.obbyCheckpoint>=Mn)&&(this.obbyCheckpoint=1,this.obbyCleared=!1)}catch{localStorage.removeItem(Tr)}}exposeDebug(){const t={snapshot:()=>{var e,n,s;return{cash:this.cash,bank:this.bank,x:this.px,y:this.py,z:this.pz,facing:this.facing,grounded:this.grounded,jumpsLeft:this.jumpsLeft,flipX:this.player.flip.rotation.x,flipZ:this.player.flip.rotation.z,airRings:this.airRings.length,owned:[...this.owned],equipped:this.equipped,drops:this.drops.length,riding:((e=this.riding)==null?void 0:e.ride)??null,nearbyRide:this.nearbyRide,playerParent:((n=this.player.root.parent)==null?void 0:n.type)??null,enemies:this.enemies.map(r=>({x:r.x,z:r.z,hp:r.hp,kind:r.kind,name:r.name})),rideGuests:this.rideGuests.length,stars:this.stars,goal:((s=this.currentGoal())==null?void 0:s.id)??null,night:this.nightAmount(),hp:this.hp,ko:this.koTimer>0,onObby:this.onObby,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest}},teleport:(e,n,s=0)=>{this.riding&&this.exitRide(),this.px=e,this.pz=n,this.py=s,this.vy=0,this.cameraReady=!1},face:e=>{this.facing=e},setCam:e=>{this.camYaw=e},giveCash:e=>{this.cash+=e},giveBank:e=>{this.bank+=e},buy:e=>{_a(e)&&this.tryBuy(e)},unlockAll:()=>{this.cash+=2e4;for(const e of Ai)this.owned.has(e.id)||(this.owned.add(e.id),this.ensureStructure(e.id,!1));this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1)},board:e=>{xc(e)&&this.boardRide(e)},exitRide:()=>{this.exitRide()},spawnEnemy:e=>{(e==="scout"||e==="heavy"||e==="boss")&&this.spawnEnemy(e)},giveSword:()=>{this.swords.add("wood"),this.equipped="wood",nr(this.player,Yn("wood"))},hitNearest:()=>{const e=this.enemies[0];e&&(this.px=e.x,this.pz=e.z+2.4,this.py=0,this.facing=Math.PI,this.slashCool=0,this.slash())},startObby:()=>this.startObby(),leaveObby:()=>this.leaveObby()};window.__parkTycoon=t}}function hv(i,t){return new cv(i,t)}function Yt(i){const t=document.querySelector(i);if(!t)throw new Error(`Missing ${i}`);return t}const uv=Yt("#park"),dv=Yt("#cash-label"),fv=Yt("#bank-label"),pv=Yt("#progress-label"),mv=Yt("#sword-label"),gv=Yt("#stars-label"),xv=Yt("#happy-label"),_v=Yt("#peace-chip"),vv=Yt("#star-hint"),Mv=Yt("#hp-fill"),Sv=Yt("#hp-label"),hu=Yt("#hit-flash"),yv=Yt("#ko-pop"),vl=Yt("#mute-btn"),Ml=Yt("#day-btn"),Sl=Yt("#reset-btn"),bd=Yt("#reset-confirm"),bv=Yt("#reset-yes"),wv=Yt("#reset-no"),Ev=Yt("#shop-btn"),Ii=Yt("#shop"),Tv=Yt("#shop-close"),uu=Yt("#shop-cards"),Av=Yt("#build-btn"),du=Yt("#build-badge"),fi=Yt("#build-menu"),Rv=Yt("#build-close"),fu=Yt("#build-cards"),xa=Yt("#next-goal"),yl=Yt("#ride-btn"),Cv=Yt("#toasts"),pu=Yt("#hint"),Ns=Yt("#stick"),Pv=Yt("#stick-knob"),Lv=Yt("#jump-btn"),Iv=Yt("#slash-btn"),Dv=Yt("#obby-btn"),Nv=Yt("#obby-pill"),Uv=Yt("#obby-level"),Fv=Yt("#obby-leave"),Ov=Yt("#obby-restart"),zv=Yt("#avatar-btn"),Di=Yt("#customize"),Bv=Yt("#customize-close"),mu=Yt("#customize-sections");let kv=0,gu="",xu="";const Gv={setCash(i){dv.textContent=`$${Math.floor(i)}`},setBank(i){fv.textContent=`$${Math.floor(i)}`},setProgress(i,t){pv.textContent=`${i}/${t}`},setSword(i){mv.textContent=i},setMuted(i){vl.textContent=i?"🔇":"♪",vl.setAttribute("aria-label",i?"Sound off":"Sound on")},setStars(i){const t=Math.max(1,Math.min(5,Math.floor(i)));gv.textContent=`${"★".repeat(t)}${"☆".repeat(5-t)}`},setHappy(i,t,e){xv.textContent=`😊 ${i}/${t}  +$${e.toFixed(1)}/s`},setStarHint(i){vv.hidden=!i},setPeaceful(i){_v.hidden=!i},setDayNight(i){Ml.textContent=i?"☾":"☀",Ml.setAttribute("aria-label",i?"Switch to day":"Switch to night")},setHp(i,t){const e=Math.max(0,Math.min(1,i/Math.max(1,t)));Mv.style.width=`${Math.round(e*100)}%`,Sv.textContent=String(Math.ceil(i))},setHitFlash(i){hu.hidden=i<=.02,hu.style.opacity=String(Math.max(0,Math.min(1,i*2.2)))},setKo(i){yv.hidden=!i},toast(i){const t=document.createElement("div");t.className="toast",t.textContent=i;const e=++kv;t.dataset.id=String(e),Cv.append(t),window.setTimeout(()=>t.remove(),1800)},renderShop(i,t,e){const n=`${i.join(",")}|${t}|${Math.floor(e)}`;if(n!==gu){gu=n,uu.replaceChildren();for(const s of bl){const r=document.createElement("div");r.className="shop-card";const a=document.createElement("strong");a.textContent=s.name;const o=document.createElement("span");o.textContent=s.blurb;const c=document.createElement("button");c.type="button";const l=i.includes(s.id);c.textContent=l?t===s.id?"Equipped":"Equip":`Buy $${s.price}`,c.disabled=l&&t===s.id,c.addEventListener("click",()=>{Ie(),l?He.equipSword(s.id):He.buySword(s.id)}),r.append(a,o,c),uu.append(r)}}},setBuildBadge(i){du.hidden=i<=0,du.textContent=String(i)},setNextGoal(i,t,e){xa.hidden=!e,xa.textContent=i,xa.classList.toggle("ready",t)},setRidePrompt(i){yl.hidden=!i,i&&(yl.textContent=i)},setObbyHud(i,t){Nv.hidden=!i,Uv.textContent=`Obby: Level ${t} / 10`},renderBuildMenu(i){const t=i.map(e=>`${e.id}:${e.status}`).join("|");if(t!==xu){xu=t,fu.replaceChildren();for(const e of i){const n=document.createElement("div");n.className=`shop-card ${e.status}`;const s=document.createElement("strong");s.textContent=e.name;const r=document.createElement("span");r.textContent=e.status==="built"?"Built":e.status==="locked"?"Locked":e.status==="buy"?`Buy $${e.price}`:`Need $${e.price}`;const a=document.createElement("div");a.className="build-card-actions";const o=document.createElement("button");o.type="button",o.textContent=e.status==="built"?"Built":e.status==="locked"?"Locked":e.status==="buy"?`Buy $${e.price}`:`Need $${e.price}`,o.disabled=e.status!=="buy",o.addEventListener("click",()=>{Ie(),_a(e.id)&&He.buyUnlock(e.id)});const c=document.createElement("button");c.type="button",c.className="show-me",c.textContent="Show Me",c.disabled=e.status==="built",c.addEventListener("click",()=>{Ie(),_a(e.id)&&(He.guideTo(e.id),fi.hidden=!0,as())}),a.append(o,c),n.append(s,r,a),fu.append(n)}}}},He=hv(uv,Gv);vl.addEventListener("click",()=>{Ie(),He.toggleMute()});Ml.addEventListener("click",()=>{Ie(),He.toggleDayNight()});Sl.addEventListener("click",()=>{Ie(),bd.hidden=!1,Sl.hidden=!0});bv.addEventListener("click",()=>{He.resetPark()});wv.addEventListener("click",()=>{bd.hidden=!0,Sl.hidden=!1});function as(){He.setMenusOpen(!fi.hidden||!Ii.hidden||!Di.hidden)}function jl(i){i!==Ii&&(Ii.hidden=!0),i!==fi&&(fi.hidden=!0),i!==Di&&(Di.hidden=!0)}const Hv=[{part:"shirt",title:"Shirts",options:Yl},{part:"pants",title:"Pants",options:$l},{part:"shoes",title:"Shoes",options:Zl},{part:"skin",title:"Skin Tone",options:Kl},{part:"hair",title:"Hair / Hat",options:Jl},{part:"face",title:"Face",options:Ql}];function wd(){const i=He.getAvatarOutfit();mu.replaceChildren();for(const t of Hv){const e=document.createElement("section");e.className="customize-section";const n=document.createElement("h3");n.textContent=t.title;const s=document.createElement("div");s.className="customize-options";for(const r of t.options){const a=document.createElement("button");if(a.type="button",a.className=i[t.part]===r.id?"active":"",r.swatch){const o=document.createElement("i");o.className="customize-swatch",o.style.background=r.swatch,a.append(o)}a.append(r.name),a.addEventListener("click",()=>{Ie(),He.setAvatarPart(t.part,r.id),wd()}),s.append(a)}e.append(n,s),mu.append(e)}}Ev.addEventListener("click",()=>{Ie(),Ii.hidden=!Ii.hidden,Ii.hidden||jl(Ii),as()});Av.addEventListener("click",()=>{Ie(),fi.hidden=!fi.hidden,fi.hidden||jl(fi),as()});Rv.addEventListener("click",()=>{fi.hidden=!0,as()});xa.addEventListener("click",()=>{Ie(),He.tapGoal()});yl.addEventListener("pointerdown",i=>{i.preventDefault(),He.rideOrExit()});Dv.addEventListener("click",()=>{Ie(),He.startObby()});zv.addEventListener("click",()=>{Ie(),Di.hidden=!Di.hidden,Di.hidden||(jl(Di),wd()),as()});Bv.addEventListener("click",()=>{Di.hidden=!0,as()});Fv.addEventListener("click",()=>{Ie(),He.leaveObby()});Ov.addEventListener("click",()=>{Ie(),He.restartObby()});Tv.addEventListener("click",()=>{Ii.hidden=!0,as()});Lv.addEventListener("pointerdown",i=>{i.preventDefault(),He.jump()});Iv.addEventListener("pointerdown",i=>{i.preventDefault(),He.slash()});let Da=null;function Ed(i,t){Pv.style.transform=`translate(${i}px, ${t}px)`}Ns.addEventListener("pointerdown",i=>{Da=i.pointerId;try{Ns.setPointerCapture(i.pointerId)}catch{}Ad(i)});Ns.addEventListener("pointermove",i=>{Da===i.pointerId&&Ad(i)});function Td(i){Da===i.pointerId&&(Da=null,He.setStick(0,0),Ed(0,0))}Ns.addEventListener("pointerup",Td);Ns.addEventListener("pointercancel",Td);function Ad(i){const t=Ns.getBoundingClientRect(),e=t.left+t.width/2,n=t.top+t.height/2;let s=i.clientX-e,r=i.clientY-n;const a=36,o=Math.hypot(s,r);o>a&&(s=s/o*a,r=r/o*a),Ed(s,r),He.setStick(s/a,r/a)}window.setTimeout(()=>{pu.style.opacity="0",pu.style.transition="opacity 0.6s ease"},7e3);window.addEventListener("pointerdown",()=>Ie(),{once:!0});
