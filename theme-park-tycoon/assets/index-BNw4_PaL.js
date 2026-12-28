var V0=Object.defineProperty;var W0=i=>{throw TypeError(i)};var X0=(i,e,t)=>e in i?V0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Q=(i,e,t)=>X0(i,typeof e!="symbol"?e+"":e,t);var Er=(i,e,t)=>e.has(i)?W0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);function q0(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();let Tr=null,yf=!1;function Sf(){if(yf)return null;if(!Tr){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Tr=new i}return Tr.state==="suspended"&&Tr.resume(),Tr}function Jh(i){yf=i}function ut(){Sf()}function ke(i,e,t,n,s=0){const r=Sf();if(!r)return;const a=r.createOscillator(),o=r.createGain();a.type=t,a.frequency.setValueAtTime(i,r.currentTime),s&&a.frequency.exponentialRampToValueAtTime(Math.max(40,i+s),r.currentTime+e),o.gain.setValueAtTime(n,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+e),a.connect(o),o.connect(r.destination),a.start(),a.stop(r.currentTime+e)}const Je={click(){ke(520,.06,"triangle",.04)},jump(){ke(280,.1,"square",.035,240),ke(540,.12,"triangle",.025,90)},doubleJump(){ke(420,.09,"square",.032,280),ke(760,.14,"triangle",.028,160),ke(1040,.1,"sine",.02,80)},land(){ke(150,.08,"triangle",.03,-40)},slash(){ke(240,.12,"sawtooth",.028,460),ke(720,.08,"triangle",.02,-220)},hit(){ke(880,.07,"square",.03),ke(1320,.1,"triangle",.022,-380)},cash(){ke(880,.07,"sine",.04),ke(1174,.1,"triangle",.03),ke(1568,.14,"sine",.025)},drop(){ke(640,.05,"square",.018)},build(){ke(320,.08,"square",.03),ke(520,.12,"triangle",.03),ke(760,.16,"sine",.025)},deny(){ke(180,.14,"sawtooth",.03,-40)},coin(){ke(980,.08,"sine",.035),ke(1480,.12,"triangle",.025)},ride(){ke(360,.1,"triangle",.03,180),ke(620,.14,"sine",.024,90)},clang(){ke(180,.08,"square",.03,-40),ke(920,.1,"triangle",.028,-280),ke(1480,.07,"sawtooth",.016,-400)},zap(){ke(740,.08,"sawtooth",.026,420),ke(1240,.1,"square",.018,-360)},burst(){ke(220,.12,"square",.03,-80),ke(540,.16,"triangle",.024,180),ke(980,.12,"sine",.02,-120)},goal(){ke(523,.1,"triangle",.035),ke(659,.12,"sine",.03),ke(784,.16,"triangle",.028),ke(1046,.22,"sine",.024)},firework(){ke(180,.08,"sawtooth",.028,520),ke(640,.16,"triangle",.022,-280),ke(1200,.2,"sine",.016,-500)},hurt(){ke(160,.1,"sawtooth",.034,-50),ke(90,.16,"square",.022,-20)},smash(){ke(70,.18,"square",.04,-20),ke(140,.12,"sawtooth",.026,-40)},laser(){ke(980,.16,"sawtooth",.028,-420),ke(420,.2,"triangle",.02,-80)},ko(){ke(320,.16,"triangle",.03,-80),ke(180,.28,"sine",.026,-60)},grumble(){ke(140,.12,"sawtooth",.028,-30),ke(210,.16,"triangle",.02,-50)},bonk(){ke(190,.08,"square",.032,-40),ke(320,.1,"triangle",.022,-80)},shove(){ke(240,.08,"triangle",.026,80),ke(160,.1,"square",.02,-40)},stomp(){ke(80,.16,"square",.038,-18),ke(150,.12,"triangle",.024,-30)},tantrum(){ke(90,.2,"sawtooth",.034,-24),ke(180,.18,"square",.022,40),ke(260,.14,"triangle",.018,-60)},checkpoint(){ke(660,.08,"triangle",.03),ke(880,.12,"sine",.026),ke(1174,.16,"triangle",.022)},bounce(){ke(220,.08,"square",.03,180),ke(520,.12,"triangle",.024,140)}},va="roblox-park-tycoon-v1",$0=22,fi=[{id:"dropper1",label:"Buy Dropper 1",shortName:"Dropper 1",price:46,requires:[],x:-44,z:22,kind:"income"},{id:"carousel",label:"Buy Carousel",shortName:"Carousel",price:165,requires:[],x:20,z:4,kind:"ride"},{id:"obby",label:"Buy Parkour Obby",shortName:"Parkour Obby",price:90,requires:[],x:1184,z:32,kind:"park"},{id:"ferris",label:"Buy Ferris Wheel",shortName:"Ferris Wheel",price:480,requires:["carousel"],x:46,z:-24,kind:"ride"},{id:"burger",label:"Buy Burger Diner",shortName:"Burger Diner",price:155,requires:["dropper1"],x:18,z:28,kind:"food"},{id:"bumpers",label:"Buy Bumper Cars",shortName:"Bumper Cars",price:340,requires:["carousel"],x:-22,z:32,kind:"ride"},{id:"upgrader",label:"Buy Upgrader",shortName:"Upgrader",price:230,requires:["dropper1"],x:-54,z:22,kind:"income"},{id:"dropper2",label:"Buy Dropper 2",shortName:"Dropper 2",price:360,requires:["dropper1"],x:-64,z:22,kind:"income"},{id:"hqfloor",label:"Buy Collector House Floor",shortName:"House Floor",price:150,requires:["dropper1"],x:-34,z:18,kind:"income"},{id:"hqwalls",label:"Buy House Walls & Windows",shortName:"House Walls",price:270,requires:["hqfloor"],x:-34,z:13,kind:"income"},{id:"hqarch",label:"Buy Laser Entrance Arch",shortName:"Laser Arch",price:390,requires:["hqwalls"],x:-34,z:8,kind:"income"},{id:"hqroof",label:"Buy Roof & PARK HQ Sign",shortName:"PARK HQ Roof",price:540,requires:["hqarch"],x:-34,z:3,kind:"income"},{id:"icecream",label:"Buy Ice Cream Parlor",shortName:"Ice Cream Parlor",price:310,requires:["burger"],x:30,z:28,kind:"food"},{id:"gate",label:"Buy Entrance Lights",shortName:"Entrance Lights",price:280,requires:["carousel"],x:0,z:70,kind:"park"},{id:"pirate",label:"Buy Pirate Ship",shortName:"Pirate Ship",price:740,requires:["ferris"],x:52,z:16,kind:"ride"},{id:"coaster",label:"Buy Roller Coaster",shortName:"Roller Coaster",price:1450,requires:["ferris"],x:-28,z:-36,kind:"ride"},{id:"droptower",label:"Buy Sky Drop",shortName:"Sky Drop",price:1980,requires:["coaster"],x:8,z:-40,kind:"ride"},{id:"teacups",label:"Buy Spinning Teacups",shortName:"Spinning Teacups",price:290,requires:["carousel"],x:-28,z:-4,kind:"ride"},{id:"flume",label:"Buy Log Flume",shortName:"Log Flume",price:880,requires:["teacups"],x:-54,z:2,kind:"ride"},{id:"swinger",label:"Buy Wave Swinger",shortName:"Wave Swinger",price:1020,requires:["flume"],x:32,z:-50,kind:"ride"},{id:"vip",label:"Buy VIP Tower",shortName:"VIP Tower",price:2650,requires:["droptower"],x:-62,z:-28,kind:"park"},{id:"cotton",label:"Buy Cotton Candy Stand",shortName:"Cotton Candy",price:240,requires:["burger"],x:72,z:52,kind:"food"},{id:"arcade",label:"Buy Prize Arcade Tent",shortName:"Prize Arcade",price:430,requires:["icecream"],x:90,z:18,kind:"food"},{id:"haunted",label:"Buy Haunted Manor",shortName:"Haunted Manor",price:1280,requires:["pirate"],x:78,z:-58,kind:"ride"},{id:"rocket",label:"Buy Space Rocket Spinner",shortName:"Rocket Spinner",price:1760,requires:["swinger"],x:58,z:-88,kind:"ride"},{id:"pizza",label:"Buy Pizza Stand",shortName:"Pizza Stand",price:260,requires:["burger"],x:8,z:36,kind:"food"},{id:"churro",label:"Buy Churro Cart",shortName:"Churro Cart",price:280,requires:["pizza"],x:-8,z:36,kind:"food"},{id:"lemonade",label:"Buy Lemonade Stand",shortName:"Lemonade Stand",price:220,requires:["icecream"],x:42,z:36,kind:"food"},{id:"toyshop",label:"Buy Toy Shop",shortName:"Toy Shop",price:360,requires:["arcade"],x:96,z:36,kind:"food"},{id:"fireworks",label:"Buy Fireworks Launchpad",shortName:"Fireworks Pad",price:520,requires:["gate"],x:-18,z:88,kind:"park"},{id:"scrambler",label:"Buy Tilt-a-Whirl Scrambler",shortName:"Scrambler",price:640,requires:["teacups"],x:-48,z:-18,kind:"ride"},{id:"castlecarousel",label:"Buy Castle Carousel",shortName:"Castle Carousel",price:980,requires:["carousel"],x:-620,z:-8,kind:"ride"},{id:"dragon",label:"Buy Dragon Coaster",shortName:"Dragon Coaster",price:2100,requires:["coaster"],x:-640,z:-78,kind:"ride"},{id:"minigolf",label:"Buy Mini Golf",shortName:"Mini Golf",price:740,requires:["gate"],x:-560,z:28,kind:"ride"},{id:"viking",label:"Buy Viking Boat Swing",shortName:"Viking Boat",price:1180,requires:["pirate"],x:520,z:168,kind:"ride"},{id:"bumperboats",label:"Buy Bumper Boats",shortName:"Bumper Boats",price:860,requires:["bumpers"],x:548,z:214,kind:"ride"},{id:"gondola",label:"Buy Sky Gondola",shortName:"Sky Gondola",price:1540,requires:["ferris"],x:492,z:132,kind:"ride"},{id:"river",label:"Buy Lazy River",shortName:"Lazy River",price:1320,requires:["flume"],x:-28,z:620,kind:"ride"},{id:"waterslide",label:"Buy Water Slide Tower",shortName:"Water Slide",price:1680,requires:["river"],x:-78,z:648,kind:"ride"},{id:"megacoaster",label:"Buy Mega Looping Coaster",shortName:"Mega Loop Coaster",price:2480,requires:["coaster"],x:18,z:-600,kind:"ride"},{id:"gigacoaster",label:"Buy Giga Hyper Coaster",shortName:"Giga Hyper Coaster",price:3200,requires:["megacoaster"],x:78,z:-668,kind:"ride"},{id:"ufo",label:"Buy UFO Abduction Ride",shortName:"UFO Ride",price:1880,requires:["rocket"],x:-8,z:-648,kind:"ride"},{id:"zerog",label:"Buy Zero-G Centrifuge",shortName:"Zero-G Centrifuge",price:2260,requires:["ufo"],x:96,z:-612,kind:"ride"},{id:"zipline",label:"Buy Zip Line Tower",shortName:"Zip Line Tower",price:1420,requires:["droptower"],x:64,z:-560,kind:"ride"},{id:"observatory",label:"Buy Observation Tower",shortName:"Observation Tower",price:1760,requires:["vip"],x:-24,z:-572,kind:"ride"},{id:"ghosttrain",label:"Buy Ghost Train",shortName:"Ghost Train",price:1640,requires:["haunted"],x:528,z:-508,kind:"ride"},{id:"funhouse",label:"Buy Funhouse Mirror Maze",shortName:"Funhouse Maze",price:1120,requires:["haunted"],x:572,z:-548,kind:"ride"},{id:"pendulum",label:"Buy Giant Pendulum",shortName:"Giant Pendulum",price:1980,requires:["swinger"],x:500,z:-560,kind:"ride"},{id:"lasertag",label:"Buy Laser Tag Arena",shortName:"Laser Tag",price:1240,requires:["arcade"],x:568,z:-476,kind:"ride"},{id:"monstertruck",label:"Buy Monster Truck Arena",shortName:"Monster Trucks",price:2360,requires:["bumpers"],x:-612,z:36,kind:"ride"}],lo={carousel:"Carousel",ferris:"Ferris Wheel",pirate:"Pirate Ship",coaster:"Roller Coaster",droptower:"Sky Drop",bumpers:"Bumper Cars",teacups:"Spinning Teacups",flume:"Log Flume",swinger:"Wave Swinger",haunted:"Haunted Manor",rocket:"Space Rocket Spinner",megacoaster:"Mega Looping Coaster",gigacoaster:"Giga Hyper Coaster",scrambler:"Tilt-a-Whirl Scrambler",zipline:"Zip Line Tower",gondola:"Sky Gondola",viking:"Viking Boat Swing",bumperboats:"Bumper Boats",river:"Lazy River",waterslide:"Water Slide Tower",lasertag:"Laser Tag Arena",ufo:"UFO Abduction Ride",zerog:"Zero-G Centrifuge",dragon:"Dragon Coaster",castlecarousel:"Castle Carousel",ghosttrain:"Ghost Train",pendulum:"Giant Pendulum",observatory:"Observation Tower",monstertruck:"Monster Truck Arena",minigolf:"Mini Golf",funhouse:"Funhouse Mirror Maze"},eh=[{id:"wood",name:"Wooden Sword",price:55,damage:1,reach:6.2,color:12880442,trail:16769187,blurb:"A starter blade for balloons, crates, and troublemakers."},{id:"linked",name:"Classic Linked Sword",price:280,damage:2,reach:6.8,color:12107980,trail:15265528,blurb:"The classic linked blade with a wider slash."},{id:"neon",name:"Neon Laser Blade",price:920,damage:3,reach:7.4,color:3798015,trail:8058879,blurb:"A glowing cyan edge that cuts clean through bonus targets."},{id:"crown",name:"Golden Crown Blade",price:2280,damage:4,reach:8,color:16765514,trail:16773544,blurb:"A royal gold sword with a heavy, rewarding swing."},{id:"rainbow",name:"Rainbow Hyperblade",price:5400,damage:6,reach:8.8,color:16732120,trail:16777215,blurb:"The top blade. Huge reach, huge payouts."}],Y0=[{id:"wood",x:24,z:44},{id:"linked",x:30,z:44},{id:"neon",x:36,z:44},{id:"crown",x:24,z:38},{id:"rainbow",x:36,z:38}];function Et(i){const e=fi.find(t=>t.id===i);if(!e)throw new Error(`Missing unlock ${i}`);return e}function zn(i){const e=eh.find(t=>t.id===i);if(!e)throw new Error(`Missing sword ${i}`);return e}function ia(i){return fi.some(e=>e.id===i)}function Yc(i){return eh.some(e=>e.id===i)}function Qh(i){return Object.prototype.hasOwnProperty.call(lo,i)}const Yr=[{star:1,builds:0,happy:0},{star:2,builds:5,happy:8},{star:3,builds:10,happy:14},{star:4,builds:16,happy:20},{star:5,builds:22,happy:26},{star:6,builds:28,happy:32},{star:7,builds:34,happy:40},{star:8,builds:40,happy:46},{star:9,builds:46,happy:54},{star:10,builds:50,happy:60}],ya=10;function Z0(i){return Yr[Math.max(0,Math.min(Yr.length-1,Math.floor(i)-1))]??Yr[0]}const Zc=[{id:"collect",label:"Collect Cash",hint:"Walk onto the green collector pad.",reward:16},{id:"firstRide",label:"Build First Ride",hint:"Build the Carousel from the Build menu.",reward:24},{id:"robots",label:"Defeat 3 Angry Customers",hint:"Buy a sword and send grumpy guests packing, or reach a peaceful 10★ park.",reward:32},{id:"ride",label:"Ride an Attraction",hint:"Walk to a blue Board pad and tap Ride.",reward:26},{id:"sword",label:"Unlock a Sword Upgrade",hint:"Buy a stronger blade from the Sword Shop.",reward:34},{id:"attractions",label:"Build 4 Attractions",hint:"Keep building rides from the Build menu.",reward:55},{id:"boss",label:"Defeat the Mega Critic Boss",hint:"A Mega Critic Boss shows up while the park is under 10 stars.",reward:85},{id:"stars",label:"Reach 10-Star Park",hint:"Build all 50 upgrades and keep 60 happy guests. Angry customers stay through 9★.",reward:320}];function K0(i){return Zc.some(e=>e.id===i)}const it=1200,jh=1340,ic={x:0,z:62},We={beltX:-54,beltZ:6,beltLength:16,collectorX:-44,collectorZ:6,cashX:-44,cashZ:14,dropper1:{x:-64,z:6},dropper2:{x:-64,z:1},upgraderX:-54},fe={minX:-72,maxX:-37,minZ:-2,maxZ:26,doorZ:12.5,doorHalf:3.1,wallH:8.8},ci={x:30,z:50},Sa={x:0,z:8},J0=80,qo=[{id:"midway",name:"Main Midway",x:0,z:18},{id:"pirate",name:"Pirate Cove",x:520,z:180},{id:"space",name:"Space Frontier",x:40,z:-620},{id:"spooky",name:"Spooky Woods",x:540,z:-520},{id:"fantasy",name:"Fantasy Kingdom",x:-620,z:-40},{id:"splash",name:"Splash Zone",x:-40,z:620},{id:"obby",name:"Parkour Obby",x:1224,z:32}],Mf="tpt_holiday_v1",bf=[{id:"auto",name:"Auto (Current Date)"},{id:"none",name:"None"},{id:"christmas",name:"Christmas"},{id:"newyear",name:"New Year's"},{id:"valentine",name:"Valentine's Day"},{id:"patrick",name:"St. Patrick's Day"},{id:"easter",name:"Easter"},{id:"july4",name:"4th of July"},{id:"halloween",name:"Halloween"},{id:"thanksgiving",name:"Thanksgiving"}];function wf(i){return i==="christmas"||i==="newyear"||i==="valentine"||i==="patrick"||i==="easter"||i==="july4"||i==="halloween"||i==="thanksgiving"}function Ef(i){return i==="auto"||i==="none"||wf(i)}function or(i){if(!i)return"None";const e=bf.find(t=>t.id===i);return(e==null?void 0:e.name)??"None"}function Q0(i=new Date){const e=i.getMonth()+1,t=i.getDate();return e===12&&t===31||e===1&&t<=2?"newyear":e===12&&t>=3?"christmas":e===2&&t>=7&&t<=21?"valentine":e===3&&t>=10&&t<=20?"patrick":e===3&&t>=21||e===4&&t<=25?"easter":e===6&&t>=28||e===7&&t<=7?"july4":e===10&&t>=15||e===11&&t<=2?"halloween":e===11&&t>=15&&t<=30?"thanksgiving":null}function Vr(i,e=new Date){switch(i){case"auto":return Q0(e);case"none":return null;case"christmas":case"newyear":case"valentine":case"patrick":case"easter":case"july4":case"halloween":case"thanksgiving":return i;default:{const t=i;throw new Error(`Unhandled holiday mode ${t}`)}}}function j0(){const i=localStorage.getItem(Mf);return i&&Ef(i)?i:"auto"}function em(i){localStorage.setItem(Mf,i)}function tm(i=new Date){return i.getMonth()===11?i.getFullYear()+1:i.getFullYear()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="188",nm=0,ed=1,im=2,ho=1,Tf=2,Wr=3,Ts=0,gn=1,ln=2,lr=0,Zr=1,sa=2,td=3,nd=4,sm=5,rr=100,rm=101,am=102,om=103,cm=104,lm=200,hm=201,dm=202,um=203,Cf=204,Af=205,fm=206,pm=207,mm=208,gm=209,_m=210,xm=211,vm=212,ym=213,Sm=214,Kc=0,Jc=1,Qc=2,ra=3,jc=4,el=5,tl=6,nl=7,nh=0,Mm=1,bm=2,Ni=0,Rf=1,Pf=2,Lf=3,ih=4,If=5,Df=6,Nf=7,kf=300,ss=301,Cs=302,uo=303,fo=304,ri=1e3,ei=1001,il=1002,Gt=1003,sc=1004,id=1005,Tn=1006,wm=1007,fr=1008,Dn=1009,Uf=1010,Of=1011,aa=1012,sh=1013,Mi=1014,Wn=1015,bi=1016,rh=1017,ah=1018,pr=1020,zf=35902,Ff=35899,Bf=1021,Gf=1022,gi=1023,Oi=1026,Pi=1027,oh=1028,ch=1029,As=1030,lh=1031,hh=1033,po=33776,mo=33777,go=33778,_o=33779,sl=35840,rl=35841,al=35842,ol=35843,cl=36196,ll=37492,hl=37496,dl=37488,ul=37489,Co=37490,fl=37491,pl=37808,ml=37809,gl=37810,_l=37811,xl=37812,vl=37813,yl=37814,Sl=37815,Ml=37816,bl=37817,wl=37818,El=37819,Tl=37820,Cl=37821,Al=36492,Rl=36494,Pl=36495,Ll=36283,Il=36284,Ao=36285,Dl=36286,Em=3200,Ro=0,Tm=1,Ji="",Ht="srgb",Po="srgb-linear",Lo="linear",Mt="srgb",rc=7680,Cm=519,Am=512,Rm=513,Pm=514,Hf=515,Lm=516,Im=517,Vf=518,Wf=519,Xf=35044,sd="300 es",ti=2e3,oa=2001;function Dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){const i=Io("canvas");return i.style.display="block",i}const rd={};function Do(...i){const e="THREE."+i.shift();console.log(e,...i)}function qf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=qf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=qf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){const e=i.join(" ");e in rd||(rd[e]=!0,Xe(...i))}function km(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Um={[Kc]:Kc,[Qc]:tl,[jc]:jc,[ra]:el,[Jc]:Jc,[tl]:Qc,[nl]:nl,[el]:ra};class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ad=1234567;const Kr=Math.PI/180,ca=180/Math.PI;function os(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zm(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function Fm(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function Bm(i,e=1){return e-Math.abs(dh(i,e*2)-e)}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wm(i,e){return i+Math.random()*(e-i)}function Xm(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $m(i){return i*Kr}function Ym(i){return i*ca}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Km(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ws={DEG2RAD:Kr,RAD2DEG:ca,generateUUID:os,clamp:je,euclideanModulo:dh,mapLinear:Om,inverseLerp:zm,lerp:Jr,damp:Fm,pingpong:Bm,smoothstep:Gm,smootherstep:Hm,randInt:Vm,randFloat:Wm,randFloatSpread:Xm,seededRandom:qm,degToRad:$m,radToDeg:Ym,isPowerOfTwo:Zm,ceilPowerOfTwo:Km,floorPowerOfTwo:No,setQuaternionFromProperEuler:Jm,normalize:fh,denormalize:uh},Uh=class Uh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;let de=Uh;class xr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==f||h!==m){let p=c*u+l*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),E=Math.sin(v);g=Math.sin(g*v)/E,o=Math.sin(o*v)/E,c=c*g+u*o,l=l*g+f*o,h=h*g+m*o,d=d*g+x*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+m*o,d=d*g+x*o;const v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-o*f,e[t+2]=l*m+h*f+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Oh=class Oh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;let R=Oh;const ac=new R,od=new xr,zh=class zh{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],E=s[4],b=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*x+o*v+c*T,r[3]=a*p+o*E+c*w,r[6]=a*g+o*b+c*_,r[1]=l*x+h*v+d*T,r[4]=l*p+h*E+d*w,r[7]=l*g+h*b+d*_,r[2]=u*x+f*v+m*T,r[5]=u*p+f*E+m*w,r[8]=u*g+f*b+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;let Ze=zh;const oc=new Ze,cd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){const i={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Po]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const lt=Qm();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zs;class jm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=Io("canvas")),zs.width=e.width,zs.height=e.height;const s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Io("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eg=0;class ph{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let tg=0;const lc=new R;class _n extends Rs{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=ei,s=ei,r=Tn,a=fr,o=gi,c=Dn,l=_n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=os(),this.name="",this.source=new ph(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=kf;_n.DEFAULT_ANISOTROPY=1;const Fh=class Fh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=je(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,b=(f+1)/2,T=(g+1)/2,w=(h+u)/4,_=(d+x)/4,M=(m+p)/4;return E>b&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;let Rt=Fh;class ng extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ph(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends ng{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $f extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ig extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xo=class Xo{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,m,x,p)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,m=l*h,x=l*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,m=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){const s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Wi.crossVectors(n,Rn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Wi.crossVectors(n,Rn)),Wi.normalize(),Ma.crossVectors(Rn,Wi),s[0]=Wi.x,s[4]=Ma.x,s[8]=Rn.x,s[1]=Wi.y,s[5]=Ma.y,s[9]=Rn.y,s[2]=Wi.z,s[6]=Ma.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],E=n[7],b=n[11],T=n[15],w=s[0],_=s[4],M=s[8],I=s[12],A=s[1],k=s[5],z=s[9],N=s[13],V=s[2],H=s[6],te=s[10],X=s[14],ne=s[3],Y=s[7],ie=s[11],Ee=s[15];return r[0]=a*w+o*A+c*V+l*ne,r[4]=a*_+o*k+c*H+l*Y,r[8]=a*M+o*z+c*te+l*ie,r[12]=a*I+o*N+c*X+l*Ee,r[1]=h*w+d*A+u*V+f*ne,r[5]=h*_+d*k+u*H+f*Y,r[9]=h*M+d*z+u*te+f*ie,r[13]=h*I+d*N+u*X+f*Ee,r[2]=m*w+x*A+p*V+g*ne,r[6]=m*_+x*k+p*H+g*Y,r[10]=m*M+x*z+p*te+g*ie,r[14]=m*I+x*N+p*X+g*Ee,r[3]=v*w+E*A+b*V+T*ne,r[7]=v*_+E*k+b*H+T*Y,r[11]=v*M+E*z+b*te+T*ie,r[15]=v*I+E*N+b*X+T*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=c*f-l*u,E=o*f-l*d,b=o*u-c*d,T=a*f-l*h,w=a*u-c*h,_=a*d-o*h;return t*(x*v-p*E+g*b)-n*(m*v-p*T+g*w)+s*(m*E-x*T+g*_)-r*(m*b-x*w+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*o-n*a,E=t*c-s*a,b=t*l-r*a,T=n*c-s*o,w=n*l-r*o,_=s*l-r*c,M=h*x-d*m,I=h*p-u*m,A=h*g-f*m,k=d*p-u*x,z=d*g-f*x,N=u*g-f*p,V=v*N-E*z+b*k+T*A-w*I+_*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/V;return e[0]=(o*N-c*z+l*k)*H,e[1]=(s*z-n*N-r*k)*H,e[2]=(x*_-p*w+g*T)*H,e[3]=(u*w-d*_-f*T)*H,e[4]=(c*A-a*N-l*I)*H,e[5]=(t*N-s*A+r*I)*H,e[6]=(p*b-m*_-g*E)*H,e[7]=(h*_-u*b+f*E)*H,e[8]=(a*z-o*A+l*M)*H,e[9]=(n*A-t*z-r*M)*H,e[10]=(m*w-x*b+g*v)*H,e[11]=(d*b-h*w-f*v)*H,e[12]=(o*I-a*k-c*M)*H,e[13]=(t*k-n*I+s*M)*H,e[14]=(x*E-m*T-p*v)*H,e[15]=(h*T-d*E+u*v)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,x=a*h,p=a*d,g=o*d,v=c*l,E=c*h,b=c*d,T=n.x,w=n.y,_=n.z;return s[0]=(1-(x+g))*T,s[1]=(f+b)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+g))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(m+E)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length();const o=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);const l=1/a,h=1/o,d=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===oa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){const l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ti)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===oa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xo.prototype.isMatrix4=!0;let yt=Xo;const Fs=new R,Zn=new yt,sg=new R(0,0,0),rg=new R(1,1,1),Wi=new R,Ma=new R,Rn=new R,hd=new yt,dd=new xr;class zi{constructor(e=0,t=0,n=0,s=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Yf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ag=0;const ud=new R,Bs=new xr,wi=new yt,ba=new R,Cr=new R,og=new R,cg=new xr,fd=new R(1,0,0),pd=new R(0,1,0),md=new R(0,0,1),gd={type:"added"},lg={type:"removed"},Gs={type:"childadded",child:null},hc={type:"childremoved",child:null};let dc=!0,uc=!0;class Ot extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new R,t=new zi,n=new xr,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ze}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(fd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return ud.copy(e).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Cr,ba,this.up):wi.lookAt(ba,Cr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(wi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=e}}Ot.DEFAULT_UP=new R(0,1,0);class Te extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hg={type:"move"};class fc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=dh(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=Zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return lt.workingToColorSpace(pn.copy(this),e),Math.round(je(pn.r*255,0,255))*65536+Math.round(je(pn.g*255,0,255))*256+Math.round(je(pn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ht){lt.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(ps),Kn.s===0&&(Kn.h=ps.h),ps.s===0&&(ps.h=Kn.h);const n=Jr(Kn.h,ps.h,t),s=Jr(Kn.s,ps.s,t),r=Jr(Kn.l,ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Ne;Ne.NAMES=Zf;class ko{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new ko(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kf extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jn=new R,Ei=new R,mc=new R,Ti=new R,Hs=new R,Vs=new R,_d=new R,gc=new R,_c=new R,xc=new R,vc=new Rt,yc=new Rt,Sc=new Rt;class Li{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ei.subVectors(n,t),mc.subVectors(e,t);const a=Jn.dot(Jn),o=Jn.dot(Ei),c=Jn.dot(mc),l=Ei.dot(Ei),h=Ei.dot(mc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(a,Ti.y),c.addScaledVector(o,Ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),yc.setScalar(0),Sc.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ei.subVectors(e,t),Jn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Li.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Hs.subVectors(s,n),Vs.subVectors(r,n),gc.subVectors(e,n);const c=Hs.dot(gc),l=Vs.dot(gc);if(c<=0&&l<=0)return t.copy(n);_c.subVectors(e,s);const h=Hs.dot(_c),d=Vs.dot(_c);if(h>=0&&d<=h)return t.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Hs,a);xc.subVectors(e,r);const f=Hs.dot(xc),m=Vs.dot(xc);if(m>=0&&f<=m)return t.copy(r);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Vs,o);const p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return _d.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(_d,o);const g=1/(p+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ar),Ea.subVectors(this.max,Ar),Ws.subVectors(e.a,Ar),Xs.subVectors(e.b,Ar),qs.subVectors(e.c,Ar),!Mc(dg,Ws,Xs,qs,Ea)))return!1;Xi.subVectors(Xs,Ws),qi.subVectors(qs,Xs),ms.subVectors(Ws,qs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return Mc(t,Ws,Xs,qs,Ea)?(Ta.crossVectors(Xi,qi),t=[Ta.x,Ta.y,Ta.z],Mc(t,Ws,Xs,qs,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new R,new R,new R,new R,new R,new R,new R,new R],Qn=new R,wa=new Ps,Ws=new R,Xs=new R,qs=new R,Xi=new R,qi=new R,ms=new R,Ar=new R,Ea=new R,Ta=new R,gs=new R,dg=[1,0,0,0,1,0,0,0,1];function Mc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);const o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Xt=new R,Ca=new de;let ug=0;class jt extends Rs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):fh(e,this.array)}}class Jf extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qf extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fg=new Ps,Rr=new R,bc=new R;class Ls{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);const t=Rr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(bc)),this.expandByPoint(Rr.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pg=0;const Fn=new yt,wc=new Ot,$s=new R,Pn=new Ps,Pr=new Ps,li=new R,Aa=new R,Ra=new R;class Pt extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dm(e)?Qf:Jf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,Pn.min),Ra.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Aa.addVectors(Pn.min,Pr.min),Ra.addVectors(Pn.max,Pr.max),Pn.expandByPoint(Aa),Pn.expandByPoint(Ra)):(Pn.expandByPoint(Pr.min),Pn.expandByPoint(Pr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(li));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)li.fromBufferAttribute(o,l),c&&($s.fromBufferAttribute(e,l),li.add($s)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new R,c[I]=new R;const h=new R,d=new R,u=new R,f=new de,m=new de,x=new de,p=new R,g=new R;function v(I,A,k){l[I]=l[A]=l[k]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,k),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,k),d.sub(h),u.sub(h),m.sub(f),x.sub(f);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(z),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(z),o[I].add(p),o[A].add(p),o[k].add(p),c[I].add(g),c[A].add(g),c[k].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,A=E.length;I<A;++I){const k=E[I],z=k.start,N=k.count;for(let V=z,H=Math.min(e.count,z+N);V<H;V+=3)v(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const b=new R,T=new R,w=new R,_=new R;function M(I){w.fromBufferAttribute(s,I),_.copy(w);const A=o[I];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),T.crossVectors(_,A);const z=T.dot(c[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,z)}for(let I=0,A=n.count;I<A;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)u[m++]=l[f++]}return new jt(u,h,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xf,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const yn=new R;class Uo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$o(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Uo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):fh(e,this.data.array)}}const Ec=new R,gg=new R,_g=new Ze;class Ki{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ec.subVectors(n,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_g.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let xg=0;class ai extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Zr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Af,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ki().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ma extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ys;const Lr=new R,Zs=new R,Ks=new R,Js=new de,Ir=new de,jf=new yt,Pa=new R,Dr=new R,La=new R,vd=new de,Tc=new de,yd=new de;class mh extends Ot{constructor(e=new ma){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mg(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Uo(n,3,0,!1)),Ys.setAttribute("uv",new Uo(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ia(Pa.set(-.5,-.5,0),Ks,a,Zs,s,r),Ia(Dr.set(.5,-.5,0),Ks,a,Zs,s,r),Ia(La.set(.5,.5,0),Ks,a,Zs,s,r),vd.set(0,0),Tc.set(1,0),yd.set(1,1);let o=e.ray.intersectTriangle(Pa,Dr,La,!1,Lr);if(o===null&&(Ia(Dr.set(-.5,.5,0),Ks,a,Zs,s,r),Tc.set(0,1),o=e.ray.intersectTriangle(Pa,La,Dr,!1,Lr),o===null))return;const c=e.ray.origin.distanceTo(Lr);c<e.near||c>e.far||t.push({distance:c,point:Lr.clone(),uv:Li.getInterpolation(Lr,Pa,Dr,La,vd,Tc,yd,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ia(i,e,t,n,s,r){Js.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Js.x-s*Js.y,Ir.y=s*Js.x+r*Js.y):Ir.copy(Js),i.copy(e),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(jf)}const Ai=new R,Cc=new R,Da=new R,Na=new R;class gh{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cc.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(Cc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=Na.dot(this.direction),c=-Na.dot(Da),l=Na.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cc).addScaledVector(Da,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);const n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=n.x-a.x,v=n.y-a.y,E=n.z-a.z,b=Math.abs(c),T=Math.abs(l),w=Math.abs(h);let _,M,I,A,k,z,N,V,H,te,X,ne;if(b>=T&&b>=w?(I=c,z=d,H=m,ne=g,c>=0?(_=l,M=h,A=u,k=f,N=x,V=p,te=v,X=E):(_=h,M=l,A=f,k=u,N=p,V=x,te=E,X=v)):T>=w?(I=l,z=u,H=x,ne=v,l>=0?(_=h,M=c,A=f,k=d,N=p,V=m,te=E,X=g):(_=c,M=h,A=d,k=f,N=m,V=p,te=g,X=E)):(I=h,z=f,H=p,ne=E,h>=0?(_=c,M=l,A=d,k=u,N=m,V=x,te=g,X=v):(_=l,M=c,A=u,k=d,N=x,V=m,te=v,X=g)),I===0)return null;const Y=_/I,ie=M/I,Ee=1/I,Ae=A-Y*z,rt=k-ie*z,j=N-Y*H,Me=V-ie*H,Pe=te-Y*ne,Be=X-ie*ne,be=Pe*Me-Be*j,Ke=Ae*Be-rt*Pe,Vt=j*rt-Me*Ae;if(s){if(be<0||Ke<0||Vt<0)return null}else if((be<0||Ke<0||Vt<0)&&(be>0||Ke>0||Vt>0))return null;const Ge=be+Ke+Vt;if(Ge===0)return null;const St=Ee*(be*z+Ke*H+Vt*ne);return(Ge>0?St<0:St>0)?null:this.at(St/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sd=new yt,_s=new gh,ka=new Ls,Md=new R,Ua=new R,Oa=new R,za=new R,bd=new R,wd=new R,Ed=new R,Fa=new de,Ba=new de,Ga=new de,Ac=new Rt,Ha=new Rt,Td=new R,Va=new R;class $ extends Ot{constructor(e=new Pt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const c=this.morphTargetInfluences;if(a&&c){Ha.setScalar(0);for(let l=0,h=a.length;l<h;l++){const d=c[l];d!==0&&(Ac.fromBufferAttribute(a[l],t),o?Ha.addScaledVector(Ac,d):Ha.addScaledVector(Ac.sub(n),d))}n.add(Ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(ka.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ka,Md)===null||_s.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(Sd.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Sd),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=v,T=E;b<T;b+=3){const w=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);s=Wa(this,g,e,n,l,h,d,w,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const v=o.getX(p),E=o.getX(p+1),b=o.getX(p+2);s=Wa(this,a,e,n,l,h,d,v,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=v,T=E;b<T;b+=3){const w=b,_=b+1,M=b+2;s=Wa(this,g,e,n,l,h,d,w,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const v=p,E=p+1,b=p+2;s=Wa(this,a,e,n,l,h,d,v,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function vg(i,e,t,n,s,r,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ts,o),c===null)return null;Va.copy(o),Va.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:i}}function Wa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ua),i.getVertexAttribute("position",c,Oa),i.getVertexAttribute("position",l,za);const h=vg(i,e,t,n,Ua,Oa,za,Td);if(h){const d=new R;Li.getBarycoord(Td,Ua,Oa,za,d),s&&(i.getVertexAttribute("uv",o,Fa),i.getVertexAttribute("uv",c,Ba),i.getVertexAttribute("uv",l,Ga),h.uv=new de().addScaledVector(Fa,d.x).addScaledVector(Ba,d.y).addScaledVector(Ga,d.z)),r&&(i.getVertexAttribute("uv1",o,Fa),i.getVertexAttribute("uv1",c,Ba),i.getVertexAttribute("uv1",l,Ga),h.uv1=new de().addScaledVector(Fa,d.x).addScaledVector(Ba,d.y).addScaledVector(Ga,d.z)),a&&(i.getVertexAttribute("normal",o,bd),i.getVertexAttribute("normal",c,wd),i.getVertexAttribute("normal",l,Ed),h.normal=new R().addScaledVector(bd,d.x).addScaledVector(wd,d.y).addScaledVector(Ed,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new R,materialIndex:0};Li.getNormal(Ua,Oa,za,u.normal),h.face=u,h.barycoord=d}return h}class ep extends _n{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Gt,h=Gt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cd extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qs=new yt,Ad=new yt,Xa=[],Rd=new Ps,yg=new yt,Nr=new $,kr=new Ls;class Zt extends ${constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Rd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Rd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),kr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Ad.multiplyMatrices(n,Qs),Nr.matrixWorld=Ad,Nr.raycast(e,Xa);for(let a=0,o=Xa.length;a<o;a++){const c=Xa[a];c.instanceId=r,c.object=this,t.push(c)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ep(new Float32Array(s*this.count),s,this.count,oh,Wn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const xs=new Ls,Sg=new de(.5,.5),qa=new R;class la{constructor(e=new Ki,t=new Ki,n=new Ki,s=new Ki,r=new Ki,a=new Ki){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],E=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,g-m,T-v).normalize(),s[1].setComponents(l+a,f+h,g+m,T+v).normalize(),s[2].setComponents(l+o,f+d,g+x,T+E).normalize(),s[3].setComponents(l-o,f-d,g-x,T-E).normalize(),n)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,f-u,g-p,T-b).normalize();else if(s[4].setComponents(l-c,f-u,g-p,T-b).normalize(),t===ti)s[5].setComponents(l+c,f+u,g+p,T+b).normalize();else if(t===oa)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=Sg.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pd=new yt;class _h{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new la),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new la),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new _h().copy(this)}}class tp extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oo=new R,zo=new R,Ld=new yt,Ur=new gh,$a=new Ls,Rc=new R,Id=new R;class Mg extends Ot{constructor(e=new Pt,t=new tp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Oo.fromBufferAttribute(t,s-1),zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(zo);e.setAttribute("lineDistance",new st(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;Ld.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Ld);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=l){const g=h.getX(x),v=h.getX(x+1),E=Ya(this,e,Ur,c,g,v,x);E&&t.push(E)}if(this.isLineLoop){const x=h.getX(m-1),p=h.getX(f),g=Ya(this,e,Ur,c,x,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=l){const g=Ya(this,e,Ur,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=Ya(this,e,Ur,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ya(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Oo.fromBufferAttribute(o,s),zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Oo,zo,Rc,Id)>n)return;Rc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:Id.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Dd=new R,Nd=new R;class bg extends Mg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dd.fromBufferAttribute(t,s),Nd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dd.distanceTo(Nd);e.setAttribute("lineDistance",new st(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ui extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kd=new yt,Nl=new gh,Za=new Ls,Ka=new R;class vr extends Ot{constructor(e=new Pt,t=new Ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;kd.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(kd);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,x=f;m<x;m++){const p=l.getX(m);Ka.fromBufferAttribute(d,p),Ud(Ka,p,c,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,x=f;m<x;m++)Ka.fromBufferAttribute(d,m),Ud(Ka,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ud(i,e,t,n,s,r,a){const o=Nl.distanceSqToPoint(i);if(o<t){const c=new R;Nl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class np extends _n{constructor(e=[],t=ss,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cs extends _n{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mr extends _n{constructor(e,t,n=Mi,s,r,a,o=Gt,c=Gt,l,h=Oi,d=1){if(h!==Oi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ph(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ip extends mr{constructor(e,t=Mi,n=ss,s,r,a=Gt,o=Gt,c,l=Oi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sp extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class F extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function m(x,p,g,v,E,b,T,w,_,M,I){const A=b/_,k=T/M,z=b/2,N=T/2,V=w/2,H=_+1,te=M+1;let X=0,ne=0;const Y=new R;for(let ie=0;ie<te;ie++){const Ee=ie*k-N;for(let Ae=0;Ae<H;Ae++){const rt=Ae*A-z;Y[x]=rt*v,Y[p]=Ee*E,Y[g]=V,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[g]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Ae/_),d.push(1-ie/M),X+=1}}for(let ie=0;ie<M;ie++)for(let Ee=0;Ee<_;Ee++){const Ae=u+Ee+H*ie,rt=u+Ee+H*(ie+1),j=u+(Ee+1)+H*(ie+1),Me=u+(Ee+1)+H*ie;c.push(Ae,rt,Me),c.push(rt,j,Me),ne+=6}o.addGroup(f,ne,I),f+=ne,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new F(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fi extends Pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,m=n*2+r,x=s+1,p=new R,g=new R;for(let v=0;v<=m;v++){let E=0,b=0,T=0,w=0;if(v<=n){const I=v/n,A=I*Math.PI/2;b=-h-e*Math.cos(A),T=e*Math.sin(A),w=-e*Math.cos(A),E=I*d}else if(v<=n+r){const I=(v-n)/r;b=-h+I*t,T=e,w=0,E=d+I*u}else{const I=(v-n-r)/n,A=I*Math.PI/2;b=h+e*Math.sin(A),T=e*Math.cos(A),w=e*Math.sin(A),E=d+u+I*d}const _=Math.max(0,Math.min(1,E/f));let M=0;v===0?M=-.5/s:v===m&&(M=.5/s);for(let I=0;I<=s;I++){const A=I/s,k=A*Math.PI*2,z=Math.sin(k),N=Math.cos(k);g.x=-T*N,g.y=b,g.z=T*z,o.push(g.x,g.y,g.z),p.set(-T*N,w,T*z),p.normalize(),c.push(p.x,p.y,p.z),l.push(A+M,_)}if(v>0){const I=(v-1)*x;for(let A=0;A<s;A++){const k=I+A,z=I+A+1,N=v*x+A,V=v*x+A+1;a.push(k,z,N),a.push(z,V,N)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class oe extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const x=[],p=n/2;let g=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function v(){const b=new R,T=new R;let w=0;const _=(t-e)/n;for(let M=0;M<=r;M++){const I=[],A=M/r,k=A*(t-e)+e;for(let z=0;z<=s;z++){const N=z/s,V=N*c+o,H=Math.sin(V),te=Math.cos(V);T.x=k*H,T.y=-A*n+p,T.z=k*te,d.push(T.x,T.y,T.z),b.set(H,_,te).normalize(),u.push(b.x,b.y,b.z),f.push(N,1-A),I.push(m++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){const A=x[I][M],k=x[I+1][M],z=x[I+1][M+1],N=x[I][M+1];(e>0||I!==0)&&(h.push(A,k,N),w+=3),(t>0||I!==r-1)&&(h.push(k,z,N),w+=3)}l.addGroup(g,w,0),g+=w}function E(b){const T=m,w=new de,_=new R;let M=0;const I=b===!0?e:t,A=b===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),m++;const k=m;for(let z=0;z<=s;z++){const V=z/s*c+o,H=Math.cos(V),te=Math.sin(V);_.x=I*te,_.y=p*A,_.z=I*H,d.push(_.x,_.y,_.z),u.push(0,A,0),w.x=H*.5+.5,w.y=te*.5*A+.5,f.push(w.x,w.y),m++}for(let z=0;z<s;z++){const N=T+z,V=k+z;b===!0?h.push(V,V+1,N):h.push(V+1,V,N),M+=3}l.addGroup(g,M,b===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ut extends oe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ut(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xh extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new R,b=new R,T=new R;for(let w=0;w<t.length;w+=3)f(t[w+0],E),f(t[w+1],b),f(t[w+2],T),c(E,b,T,v)}function c(v,E,b,T){const w=T+1,_=[];for(let M=0;M<=w;M++){_[M]=[];const I=v.clone().lerp(b,M/w),A=E.clone().lerp(b,M/w),k=w-M;for(let z=0;z<=k;z++)z===0&&M===w?_[M][z]=I:_[M][z]=I.clone().lerp(A,z/k)}for(let M=0;M<w;M++)for(let I=0;I<2*(w-M)-1;I++){const A=Math.floor(I/2);I%2===0?(u(_[M][A+1]),u(_[M+1][A]),u(_[M][A])):(u(_[M][A+1]),u(_[M+1][A+1]),u(_[M+1][A]))}}function l(v){const E=new R;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(v),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function h(){const v=new R;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const b=p(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(b,1-T)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const E=a[v+0],b=a[v+2],T=a[v+4],w=Math.max(E,b,T),_=Math.min(E,b,T);w>.9&&_<.1&&(E<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,E){const b=v*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function m(){const v=new R,E=new R,b=new R,T=new R,w=new de,_=new de,M=new de;for(let I=0,A=0;I<r.length;I+=9,A+=6){v.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),T.copy(v).add(E).add(b).divideScalar(3);const k=p(T);x(w,A+0,v,k),x(_,A+2,E,k),x(M,A+4,b,k)}}function x(v,E,b,T){T<0&&v.x===1&&(a[E]=v.x-1),b.x===0&&b.z===0&&(a[E]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xh(e.vertices,e.indices,e.radius,e.detail)}}class Hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new R,s=[],r=[],a=[],o=new R,c=new yt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class rp extends Hi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wg extends rp{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function vh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Od=new R,zd=new R,Pc=new vh,Lc=new vh,Ic=new vh;class rs extends Hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(zd.subVectors(s[0],s[1]).add(s[0]),l=zd);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Pc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,p),Lc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,p),Ic.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Lc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ic.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Pc.calc(c),Lc.calc(c),Ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fd(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Eg(i,e){const t=1-i;return t*t*e}function Tg(i,e){return 2*(1-i)*i*e}function Cg(i,e){return i*i*e}function Qr(i,e,t,n){return Eg(i,e)+Tg(i,t)+Cg(i,n)}function Ag(i,e){const t=1-i;return t*t*t*e}function Rg(i,e){const t=1-i;return 3*t*t*i*e}function Pg(i,e){return 3*(1-i)*i*i*e}function Lg(i,e){return i*i*i*e}function jr(i,e,t,n,s){return Ag(i,e)+Rg(i,t)+Pg(i,n)+Lg(i,s)}class Ig extends Hi{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,s.x,r.x,a.x,o.x),jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dg extends Hi{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,s.x,r.x,a.x,o.x),jr(e,s.y,r.y,a.y,o.y),jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ng extends Hi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kg extends Hi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ug extends Hi{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends Hi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Og extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Fd(o,c.x,l.x,h.x,d.x),Fd(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var zg=Object.freeze({__proto__:null,ArcCurve:wg,CatmullRomCurve3:rs,CubicBezierCurve:Ig,CubicBezierCurve3:Dg,EllipseCurve:rp,LineCurve:Ng,LineCurve3:kg,QuadraticBezierCurve:Ug,QuadraticBezierCurve3:ap,SplineCurve:Og});class yh extends Pt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,d=new R,u=new de,f=new R,m=new R,x=new R;let p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=t;v++){const E=n+v*h*s,b=Math.sin(E),T=Math.cos(E);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*b,d.y=e[w].y,d.z=e[w].x*T,a.push(d.x,d.y,d.z),u.x=v/t,u.y=w/(e.length-1),o.push(u.x,u.y);const _=c[3*w+0]*b,M=c[3*w+1],I=c[3*w+0]*T;l.push(_,M,I)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){const b=E+v*e.length,T=b,w=b+e.length,_=b+e.length+1,M=b+1;r.push(T,w,M),r.push(_,M,w)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.points,e.segments,e.phiStart,e.phiLength)}}class Sh extends xh{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sh(e.radius,e.detail)}}class yr extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const v=g*u-a;for(let E=0;E<l;E++){const b=E*d-r;m.push(b,-v,0),x.push(0,0,1),p.push(E/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){const E=v+l*g,b=v+l*(g+1),T=v+1+l*(g+1),w=v+1+l*g;f.push(E,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.widthSegments,e.heightSegments)}}class cr extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=e;const u=(t-e)/s,f=new R,m=new de;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){const p=x*(n+1);for(let g=0;g<n;g++){const v=g+p,E=v,b=v+n+1,T=v+n+2,w=v+1;o.push(E,b,w),o.push(b,T,w)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class le extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new R,u=new R,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const v=[],E=g/n,b=a+E*o,T=e*Math.cos(b),w=Math.sqrt(e*e-T*T);let _=0;g===0&&a===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const I=M/t,A=s+I*r;d.x=-w*Math.cos(A),d.y=T,d.z=w*Math.sin(A),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(I+_,1-E),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const E=h[g][v+1],b=h[g][v],T=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&f.push(E,b,w),(g!==n-1||c<Math.PI)&&f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new le(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ht extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],d=[],u=new R,f=new R,m=new R;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let g=0;g<=s;g++){const v=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){const g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,E=(s+1)*(x-1)+p,b=(s+1)*x+p;c.push(g,v,b),c.push(v,E,b)}this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Yo extends Pt{constructor(e=new ap(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,c=new R,l=new de;let h=new R;const d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function x(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),v(),g()}function p(E){h=e.getPointAt(E/t,h);const b=a.normals[E],T=a.binormals[E];for(let w=0;w<=s;w++){const _=w/s*Math.PI*2,M=Math.sin(_),I=-Math.cos(_);c.x=I*b.x+M*T.x,c.y=I*b.y+M*T.y,c.z=I*b.z+M*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function g(){for(let E=1;E<=t;E++)for(let b=1;b<=s;b++){const T=(s+1)*(E-1)+(b-1),w=(s+1)*E+(b-1),_=(s+1)*E+b,M=(s+1)*(E-1)+b;m.push(T,w,M),m.push(w,_,M)}}function v(){for(let E=0;E<=t;E++)for(let b=0;b<=s;b++)l.x=E/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yo(new zg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function gr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Bd(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){const e={};for(let t=0;t<i.length;t++){const n=gr(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function op(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Bg={clone:gr,merge:Sn};var Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vg extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kl extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ii extends kl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Fo extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wg extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xg extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mh extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class qg extends Mh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Dc=new yt,Gd=new R,Hd=new R;class cp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ja=new R,Qa=new xr,hi=new R;class lp extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Qa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ja,Qa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const $i=new R,Vd=new de,Wd=new de;class Hn extends lp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Wd),t.subVectors(Wd,Vd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $g extends cp{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}}class Yg extends Mh{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $g}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hp extends lp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zg extends cp{constructor(){super(new hp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kg extends Mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Zg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const js=-90,er=1;class bh extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(js,er,e,t);s.layers=this.layers,this.add(s);const r=new Hn(js,er,e,t);r.layers=this.layers,this.add(r);const a=new Hn(js,er,e,t);a.layers=this.layers,this.add(a);const o=new Hn(js,er,e,t);o.layers=this.layers,this.add(o);const c=new Hn(js,er,e,t);c.layers=this.layers,this.add(c);const l=new Hn(js,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Jg extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Xd(i,e,t,n){const s=Qg(n);switch(t){case Bf:return i*e;case oh:return i*e/s.components*s.byteLength;case ch:return i*e/s.components*s.byteLength;case As:return i*e*2/s.components*s.byteLength;case lh:return i*e*2/s.components*s.byteLength;case Gf:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case hh:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(e,8)/4;case sl:case al:return Math.max(i,8)*Math.max(e,8)/2;case cl:case ll:case dl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:case Co:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qg(i){switch(i){case Dn:case Uf:return{byteLength:1,components:1};case aa:case Of:case bi:return{byteLength:2,components:1};case rh:case ah:return{byteLength:2,components:4};case Mi:case sh:case Wn:return{byteLength:4,components:1};case zf:case Ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jg(i){const e=new WeakMap;function t(c,l){const h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){const d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){const x=u[f],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){const p=u[m];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c1=`#ifdef USE_BATCHING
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
#endif`,l1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,p1=`#ifdef USE_BUMPMAP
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,w1=`vec3 transformedNormal = objectNormal;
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
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",P1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B1=`#ifdef USE_GRADIENTMAP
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
}`,G1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X1=`#ifdef USE_ANISOTROPY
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K1=`PhysicalMaterial material;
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
#endif`,J1=`uniform sampler2D dfgLUT;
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
}`,Q1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:e1,alphahash_pars_fragment:t1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:r1,aomap_fragment:a1,aomap_pars_fragment:o1,batching_pars_vertex:c1,batching_vertex:l1,begin_vertex:h1,beginnormal_vertex:d1,bsdfs:u1,iridescence_fragment:f1,bumpmap_pars_fragment:p1,clipping_planes_fragment:m1,clipping_planes_pars_fragment:g1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:x1,color_fragment:v1,color_pars_fragment:y1,color_pars_vertex:S1,color_vertex:M1,common:b1,defaultnormal_vertex:w1,displacementmap_pars_vertex:E1,displacementmap_vertex:T1,emissivemap_fragment:C1,emissivemap_pars_fragment:A1,colorspace_fragment:R1,colorspace_pars_fragment:P1,envmap_fragment:L1,envmap_common_pars_fragment:I1,envmap_pars_fragment:D1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:X1,envmap_vertex:k1,fog_vertex:U1,fog_pars_vertex:O1,fog_fragment:z1,fog_pars_fragment:F1,gradientmap_pars_fragment:B1,lightmap_pars_fragment:G1,lights_lambert_fragment:H1,lights_lambert_pars_fragment:V1,lights_pars_begin:W1,lights_toon_fragment:q1,lights_toon_pars_fragment:$1,lights_phong_fragment:Y1,lights_phong_pars_fragment:Z1,lights_physical_fragment:K1,lights_physical_pars_fragment:J1,lights_fragment_begin:Q1,lights_fragment_maps:j1,lights_fragment_end:e_,lightprobes_pars_fragment:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:c_,map_particle_pars_fragment:l_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:d_,morphinstance_vertex:u_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:__,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:y_,normal_vertex:S_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:E_,iridescence_pars_fragment:T_,opaque_fragment:C_,packing:A_,premultiplied_alpha_fragment:R_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:I_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:U_,shadowmap_vertex:O_,shadowmask_pars_fragment:z_,skinbase_vertex:F_,skinning_pars_vertex:B_,skinning_vertex:G_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:$_,transmission_pars_fragment:Y_,uv_pars_fragment:Z_,uv_pars_vertex:K_,uv_vertex:J_,worldpos_vertex:Q_,background_vert:j_,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:cx,equirect_vert:lx,equirect_frag:hx,linedashed_vert:dx,linedashed_frag:ux,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:_x,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Sx,meshphong_frag:Mx,meshphysical_vert:bx,meshphysical_frag:wx,meshtoon_vert:Ex,meshtoon_frag:Tx,points_vert:Cx,points_frag:Ax,shadow_vert:Rx,shadow_frag:Px,sprite_vert:Lx,sprite_frag:Ix};class wh extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new np(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new F(5,5,5),r=new Bi({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:lr});r.uniforms.tEquirect.value=t;const a=new $(s,r),o=t.minFilter;return t.minFilter===fr&&(t.minFilter=Tn),new bh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class up{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bh(1,10,null),this._boxMesh=new $(new F(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bo(i,e,t){return new wh(i,{minFilter:fr,generateMipmaps:e,type:bi,colorSpace:Po,depthBuffer:t})}function Sr(i,e,t){return new Bi({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:gn,blending:lr,depthTest:!1,depthWrite:!1})}function qd(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $d(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Dx=256,Yd=256,Nx=512;class kx{constructor(e){this._cubeMapGenerator=new up(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(No(6/r),16),Dx),o=Math.min(2*a,Yd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=Tn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ux());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ss||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(No(s),Yd),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ux(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Se={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},mi={basic:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Sn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Sn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Sn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Sn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Sn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Sn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Sn([Se.common,Se.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Sn([Se.lights,Se.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};mi.physical={uniforms:Sn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const ja={r:0,b:0,g:0},Ox=new yt,fp=new Ze;fp.set(-1,0,0,0,1,0,0,0,1);function zx(i,e,t,n,s,r){const a=new Ne(0);let o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,m=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const _=w.mapping;(_===ss||_===Cs||_===uo||_===fo)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(T):w=e.get(w)}return w}function p(T){const w=T.background;let _=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));const M=T.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==M){const I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new kx(i)),_.renderTarget=m.fromTexture(w,M,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(T){let w=!1;const _=x(T);_===null?E(a,o):_&&_.isColor&&(E(_,1),w=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){const _=x(w);_&&_.isCubeTexture?(l===void 0&&(l=new $(new F(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:gr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fp),l.material.toneMapped=lt.getTransfer(_.colorSpace)!==Mt,(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $(new yr(2,2),new Bi({name:"BackgroundMaterial",uniforms:gr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=lt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,w){T.getRGB(ja,op(i)),t.buffers.color.setClear(ja.r,ja.g,ja.b,w,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:v,dispose:b}}function Fx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(k,z,N,V,H){let te=!1;const X=d(k,V,N,z);r!==X&&(r=X,l(r.object)),te=f(k,V,N,H),te&&m(k,V,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,b(k,z,N,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function d(k,z,N,V){const H=V.wireframe===!0;let te=n[z.id];te===void 0&&(te={},n[z.id]=te);const X=k.isInstancedMesh===!0?k.id:0;let ne=te[X];ne===void 0&&(ne={},te[X]=ne);let Y=ne[N.id];Y===void 0&&(Y={},ne[N.id]=Y);let ie=Y[H];return ie===void 0&&(ie=u(c()),Y[H]=ie),ie}function u(k){const z=[],N=[],V=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:V,object:k,attributes:{},index:null}}function f(k,z,N,V){const H=r.attributes,te=z.attributes;let X=0;const ne=N.getAttributes();for(const Y in ne)if(ne[Y].location>=0){const Ee=H[Y];let Ae=te[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Ae=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Ae=k.instanceColor)),Ee===void 0||Ee.attribute!==Ae||Ae&&Ee.data!==Ae.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function m(k,z,N,V){const H={},te=z.attributes;let X=0;const ne=N.getAttributes();for(const Y in ne)if(ne[Y].location>=0){let Ee=te[Y];Ee===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Ee=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Ee=k.instanceColor));const Ae={};Ae.attribute=Ee,Ee&&Ee.data&&(Ae.data=Ee.data),H[Y]=Ae,X++}r.attributes=H,r.attributesNum=X,r.index=V}function x(){const k=r.newAttributes;for(let z=0,N=k.length;z<N;z++)k[z]=0}function p(k){g(k,0)}function g(k,z){const N=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;N[k]=1,V[k]===0&&(i.enableVertexAttribArray(k),V[k]=1),H[k]!==z&&(i.vertexAttribDivisor(k,z),H[k]=z)}function v(){const k=r.newAttributes,z=r.enabledAttributes;for(let N=0,V=z.length;N<V;N++)z[N]!==k[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function E(k,z,N,V,H,te,X){X===!0?i.vertexAttribIPointer(k,z,N,H,te):i.vertexAttribPointer(k,z,N,V,H,te)}function b(k,z,N,V){x();const H=V.attributes,te=N.getAttributes(),X=z.defaultAttributeValues;for(const ne in te){const Y=te[ne];if(Y.location>=0){let ie=H[ne];if(ie===void 0&&(ne==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),ne==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){const Ee=ie.normalized,Ae=ie.itemSize,rt=e.get(ie);if(rt===void 0)continue;const j=rt.buffer,Me=rt.type,Pe=rt.bytesPerElement,Be=Me===i.INT||Me===i.UNSIGNED_INT||ie.gpuType===sh;if(ie.isInterleavedBufferAttribute){const be=ie.data,Ke=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Vt=ie.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ge=0;Ge<Y.locationSize;Ge++)g(Y.location+Ge,be.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ge=0;Ge<Y.locationSize;Ge++)p(Y.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ge=0;Ge<Y.locationSize;Ge++)E(Y.location+Ge,Ae/Y.locationSize,Me,Ee,Ke*Pe,(Vt+Ae/Y.locationSize*Ge)*Pe,Be)}else{if(ie.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)g(Y.location+be,ie.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let be=0;be<Y.locationSize;be++)p(Y.location+be);i.bindBuffer(i.ARRAY_BUFFER,j);for(let be=0;be<Y.locationSize;be++)E(Y.location+be,Ae/Y.locationSize,Me,Ee,Ae*Pe,Ae/Y.locationSize*be*Pe,Be)}}else if(X!==void 0){const Ee=X[ne];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(Y.location,Ee);break;case 3:i.vertexAttrib3fv(Y.location,Ee);break;case 4:i.vertexAttrib4fv(Y.location,Ee);break;default:i.vertexAttrib1fv(Y.location,Ee)}}}}v()}function T(){I();for(const k in n){const z=n[k];for(const N in z){const V=z[N];for(const H in V){const te=V[H];for(const X in te)h(te[X].object),delete te[X];delete V[H]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;const z=n[k.id];for(const N in z){const V=z[N];for(const H in V){const te=V[H];for(const X in te)h(te[X].object),delete te[X];delete V[H]}}delete n[k.id]}function _(k){for(const z in n){const N=n[z];for(const V in N){const H=N[V];if(H[k.id]===void 0)continue;const te=H[k.id];for(const X in te)h(te[X].object),delete te[X];delete H[k.id]}}}function M(k){for(const z in n){const N=n[z],V=k.isInstancedMesh===!0?k.id:0,H=N[V];if(H!==void 0){for(const te in H){const X=H[te];for(const ne in X)h(X[ne].object),delete X[ne];delete H[te]}delete N[V],Object.keys(N).length===0&&delete n[z]}}}function I(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Bx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Dn&&_!==Wn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Xe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:w}}function Hx(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ki,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{const v=r?0:n,E=v*4;let b=g.clippingState||null;c.value=b,b=h(m,u,E,f);for(let T=0;T!==E;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=c.value,m!==!0||p===null){const g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,b=f;E!==x;++E,b+=4)a.copy(d[E]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const Zd=256,Vx=3,Wx=20,pp=256,mp=16,Xx=3,qx=new R,$x=new Ne;class ha{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new up(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=qx}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor($x));const p=new bh(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zd,No(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Cs?this._setSize(e.image.length===0?Zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-Vx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mp);for(let a=0;a<=n;a++){const o=ha.lodToRoughness(a,n);if(a>n-Xx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Yx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function Zx(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function Kx(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function Jx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===uo||f===fo)if(e.has(u)){const m=e.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const x=new wh(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,m=f===uo||f===fo,x=f===ss||f===Cs;if(m||x){let p=t.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ha(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return m&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new ha(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===uo?u.mapping=ss:f===fo&&(u.mapping=Cs),u}function c(u){let f=0;const m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function l(u){const f=u.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Qx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)e.update(x[p],i.ARRAY_BUFFER)}function d(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const v=x!==null?x.count:p.count-1,E=p.count>=65535?Qf:Jf,b=new E(Math.ceil(v/3)*6,1),T=b.array;if(x!==null){const _=x.array;g=x.version;for(let M=0,I=0;M<v;M+=3){const A=_[M+0],k=_[M+1],z=_[M+2];T[I++]=A,T[I++]=k,T[I++]=k,T[I++]=z,T[I++]=z,T[I++]=A}}else{g=p.version;for(let _=0,M=0;_<v;_+=3){const I=_+0,A=_+1,k=_+2;T[M++]=I,T[M++]=A,T[M++]=A,T[M++]=k,T[M++]=k,T[M++]=I}}b.version=g;const w=r.get(m);w&&e.remove(w),r.set(m,b)}function u(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(const m in s){const x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function ev(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function tv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nv(i,e,t){const n=new WeakMap,s=new Rt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let A=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var f=A;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),x===!0&&(b=2),p===!0&&(b=3);let T=o.attributes.position.count*b,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const _=new Float32Array(T*w*4*d),M=new $f(_,T,w,d);M.type=Wn,M.needsUpdate=!0;const I=b*4;for(let k=0;k<d;k++){const z=g[k],N=v[k],V=E[k],H=T*w*4*k;for(let te=0;te<z.count;te++){const X=te*I;m===!0&&(s.fromBufferAttribute(z,te),_[H+X+0]=s.x,_[H+X+1]=s.y,_[H+X+2]=s.z,_[H+X+3]=0),x===!0&&(s.fromBufferAttribute(N,te),_[H+X+4]=s.x,_[H+X+5]=s.y,_[H+X+6]=s.z,_[H+X+7]=0),p===!0&&(s.fromBufferAttribute(V,te),_[H+X+8]=s.x,_[H+X+9]=s.y,_[H+X+10]=s.z,_[H+X+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new de(T,w)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function iv(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const sv={[Rf]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[Df]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function rv(i,e,t,n,s,r){const a=new vi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Pt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));const d=new Vg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $(h,d),f=new hp(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,v=null,E=[],b=!1,T=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),c!==null&&c.setSize(w,_);for(let M=0;M<E.length;M++){const I=E[M];I.setSize&&I.setSize(w,_)}},this.setEffects=function(w){E=w,b=E.length>0&&E[0].isRenderPass===!0;const _=a.width,M=a.height;E.length>0&&o===null&&(o=new vi(_,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}),c=new vi(_,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new mr(_,M),r===!0&&(l.format=Pi,l.type=pr)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){const k=E[A];k.setSize&&k.setSize(_,M),I&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(w,_){if(p||w.toneMapping===Ni&&E.length===0)return!1;if(v=_,_!==null){const M=_.width,I=_.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return b===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,p=!0;const _=performance.now(),M=(_-T)/1e3;T=_;let I=a,A=o;for(let k=0;k<E.length;k++){const z=E[k];z.enabled!==!1&&(z.render(w,A,I,M),z.needsSwap!==!1&&(I=A,A=A===o?c:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,d.defines={},lt.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");const k=sv[x];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const gp=new _n,_p=new mr(1,1),xp=new ip(1),vp=new $f,yp=new ig,Sp=new np,Kd=[],Jd=[],Qd=new Float32Array(16),jd=new Float32Array(9),eu=new Float32Array(4);function Mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zo(i,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function av(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function lv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function hv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),tn(t,n)}}function dv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),tn(t,n)}}function uv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),tn(t,n)}}function fv(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function mv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function gv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function _v(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Ko(i){return i.version===0&&(i.compareFunction=Wf,i.needsUpdate=!0),i}function Sv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(_p):r=gp,t.setTexture2D(e||r,s)}function Mv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yp,s)}function bv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(xp):r=Sp,t.setTextureCube(e||r,s)}function wv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vp,s)}function Ev(i){switch(i){case 5126:return av;case 35664:return ov;case 35665:return cv;case 35666:return lv;case 35674:return hv;case 35675:return dv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return _v;case 36294:return xv;case 36295:return vv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return wv}}function Tv(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){const t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Av(i,e){const t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Rv(i,e){const t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Pv(i,e){const t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lv(i,e){const t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Iv(i,e){const t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dv(i,e){i.uniform1iv(this.addr,e)}function Nv(i,e){i.uniform2iv(this.addr,e)}function kv(i,e){i.uniform3iv(this.addr,e)}function Uv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function zv(i,e){i.uniform2uiv(this.addr,e)}function Fv(i,e){i.uniform3uiv(this.addr,e)}function Bv(i,e){i.uniform4uiv(this.addr,e)}function Gv(i,e,t){const n=this.cache,s=e.length,r=Zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(_p):a=gp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hv(i,e,t){const n=this.cache,s=e.length,r=Zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yp,r[a])}function Vv(i,e,t){const n=this.cache,s=e.length,r=Zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(xp):a=Sp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wv(i,e,t){const n=this.cache,s=e.length,r=Zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vp,r[a])}function Xv(i){switch(i){case 5126:return Tv;case 35664:return Cv;case 35665:return Av;case 35666:return Rv;case 35674:return Pv;case 35675:return Lv;case 35676:return Iv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return kv;case 35669:case 35673:return Uv;case 5125:return Ov;case 36294:return zv;case 36295:return Fv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}class qv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}}class $v{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}}class Yv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Nc=/(\w+)(\])?(\[|\.)?/g;function tu(i,e){i.seq.push(e),i.map[e.id]=e}function Zv(i,e,t){const n=i.name,s=n.length;for(Nc.lastIndex=0;;){const r=Nc.exec(n),a=Nc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){tu(t,l===void 0?new qv(o,i,e):new $v(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Yv(o),tu(t,d)),t=d}}}class xo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Zv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function nu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Kv=37297;let Jv=0;function Qv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const iu=new Ze;function jv(i){lt._getMatrix(iu,lt.workingColorSpace,i);const e=`mat3( ${iu.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function su(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qv(i.getShaderSource(e),o)}else return r}function ey(i,e){const t=jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ty={[Rf]:"Linear",[Pf]:"Reinhard",[Lf]:"Cineon",[ih]:"ACESFilmic",[Df]:"AgX",[Nf]:"Neutral",[If]:"Custom"};function ny(i,e){const t=ty[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new R;function iy(){lt.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function ry(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ay(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xr(i){return i!==""}function ru(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function au(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(oy,cy)}function cy(i,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ul(t)}const ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(ly,hy)}function hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const dy={[ho]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function uy(i){return dy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const fy={[Cs]:"ENVMAP_MODE_REFRACTION"};function py(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const my={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Mm]:"ENVMAP_BLENDING_MIX",[bm]:"ENVMAP_BLENDING_ADD"};function gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":my[i.combine]||"ENVMAP_BLENDING_NONE"}function _y(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=uy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=py(t),d=gy(t),u=sy(t),f=ry(r),m=s.createProgram();let x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(x=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,ey("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Ul(a),a=ru(a,t),a=au(a,t),o=Ul(o),o=ru(o,t),o=au(o,t),a=ou(a),o=ou(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+x+a,E=g+p+o,b=nu(s,s.VERTEX_SHADER,v),T=nu(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(T)||"",V=k.trim(),H=z.trim(),te=N.trim();let X=!0,ne=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{const Y=su(s,b,"vertex"),ie=su(s,T,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+Y+`
`+ie)}else V!==""?Xe("WebGLProgram: Program Info Log:",V):(H===""||te==="")&&(ne=!1);ne&&(A.diagnostics={runnable:X,programLog:V,vertexShader:{log:H,prefix:x},fragmentShader:{log:te,prefix:p}})}s.deleteShader(b),s.deleteShader(T),_=new xo(s,m),M=ay(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Kv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}let xy=0;class vy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yy(e),t.set(e,n)),n}}class yy{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}}function Sy(i){return i===As||i===Co||i===Ao}function My(i,e,t,n,s,r){const a=new Yf,o=new vy,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,I,A,k,z){const N=A.fog,V=k.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||H,te),ne=u[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ee=ie!==void 0?ie.length:0;let Ae=0;V.morphAttributes.position!==void 0&&(Ae=1),V.morphAttributes.normal!==void 0&&(Ae=2),V.morphAttributes.color!==void 0&&(Ae=3);let rt,j,Me,Pe;if(ne){const ye=mi[ne];rt=ye.vertexShader,j=ye.fragmentShader}else{rt=_.vertexShader,j=_.fragmentShader;const ye=o.getVertexShaderStage(_),et=o.getFragmentShaderStage(_);o.update(_,ye,et),Me=ye.id,Pe=et.id}const Be=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ke=k.isInstancedMesh===!0,Vt=k.isBatchedMesh===!0,Ge=!!_.map,St=!!_.matcap,Lt=!!X,at=Lt&&X.isPMREMTexture===!0,an=!!_.aoMap,zt=!!_.lightMap,Nn=!!_.bumpMap&&_.wireframe===!1,It=!!_.normalMap,qn=!!_.displacementMap,on=!!_.emissiveMap,An=!!_.metalnessMap,kn=!!_.roughnessMap,Un=_.anisotropy>0,U=_.clearcoat>0,On=_.diffuseRoughness>0,Dt=_.dispersion>0,Nt=_.retroreflectivity>0,pe=_.iridescence>0,Jt=_.sheen>0,He=_.transmission>0,Ye=Un&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,y=U&&!!_.clearcoatNormalMap,B=U&&!!_.clearcoatRoughnessMap,se=On&&!!_.diffuseRoughnessMap,ee=pe&&!!_.iridescenceMap,he=pe&&!!_.iridescenceThicknessMap,me=Jt&&!!_.sheenColorMap,K=Jt&&!!_.sheenRoughnessMap,J=!!_.specularMap,ue=!!_.specularColorMap,Re=!!_.specularIntensityMap,L=He&&!!_.transmissionMap,Z=He&&!!_.thicknessMap,re=!!_.gradientMap,ce=!!_.alphaMap,xe=_.alphaTest>0,ve=!!_.alphaHash,Ve=!!_.extensions;let ae=Ni;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ae=i.toneMapping);const Qe=at?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Oe={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:j,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Vt,batchingColor:Vt&&k._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&k.instanceColor!==null,instancingMorph:Ke&&k.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:St,envMap:Lt,envMapMode:Lt&&X.mapping,envMapPMREM:at,envMapMaxLod:at?Qe.length-1:null,envMapSize:at?Qe[0].width:null,aoMap:an,lightMap:zt,bumpMap:Nn,normalMap:It,displacementMap:qn,emissiveMap:on,normalMapObjectSpace:It&&_.normalMapType===Tm,normalMapTangentSpace:It&&_.normalMapType===Ro,packedNormalMap:It&&_.normalMapType===Ro&&Sy(_.normalMap.format),metalnessMap:An,roughnessMap:kn,anisotropy:Un,anisotropyMap:Ye,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:On,diffuseRoughnessMap:se,dispersion:Dt,retroreflection:Nt,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Jt,sheenColorMap:me,sheenRoughnessMap:K,specularMap:J,specularColorMap:ue,specularIntensityMap:Re,transmission:He,transmissionMap:L,thicknessMap:Z,gradientMap:re,opaque:_.transparent===!1&&_.blending===Zr&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:ve,combine:_.combine,mapUv:Ge&&f(_.map.channel),aoMapUv:an&&f(_.aoMap.channel),lightMapUv:zt&&f(_.lightMap.channel),bumpMapUv:Nn&&f(_.bumpMap.channel),normalMapUv:It&&f(_.normalMap.channel),displacementMapUv:qn&&f(_.displacementMap.channel),emissiveMapUv:on&&f(_.emissiveMap.channel),metalnessMapUv:An&&f(_.metalnessMap.channel),roughnessMapUv:kn&&f(_.roughnessMap.channel),anisotropyMapUv:Ye&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ue&&f(_.specularColorMap.channel),specularIntensityMapUv:Re&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:ce&&f(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(It||Un),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(Ge||ce),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&It===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:on&&_.emissiveMap.isVideoTexture===!0&&lt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const M=u[_.type];let I;if(M){const A=mi[M];I=Bg.clone(A.uniforms)}else I=_.uniforms;return I}function E(_,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new _y(i,M,_,s),l.push(I),h.set(M,I)),I}function b(_){if(--_.usedTimes===0){const M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:w}}function by(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,p,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function c(u,f,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);const E=o(u,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function l(u,f,m,x,p,g){const v=o(u,f,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||wy),n.length>1&&n.sort(f||lu),s.length>1&&s.sort(f||lu)}function d(){for(let u=e,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Ey(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new hu,i.set(n,[a])):s>=r.length?(a=new hu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ty(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ne};break;case"SpotLight":t={position:new R,direction:new R,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Cy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ay=0;function Ry(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Py(i){const e=new Ty,t=Cy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new yt,a=new yt;function o(l){let h=0,d=0,u=0,f=0,m=0,x=0,p=0,g=0,v=0,E=0,b=0,T=0,w=0,_=0,M=0,I=0;l.sort(Ry);for(let k=0,z=l.length;k<z;k++){const N=l[k],V=N.color,H=N.intensity,te=N.distance;let X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===As?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*H,d+=V.g*H,u+=V.b*H;else if(N.isSunLight){const ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,ie=t.get(N);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=X;const Ee=Y.getViewportCount();for(let Ae=0;Ae<Ee;Ae++)n.sunShadowMatrix[x+Ae]=Y.getMatrix(Ae),n.sunShadowCascade[x+Ae]=Y._cascadeData[Ae];x+=Ee,m++}n.sun[f]=ne,f++}else if(N.isDirectionalLight){const ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,ie=t.get(N);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=N.shadow.matrix,T++}n.directional[p]=ne,p++}else if(N.isSpotLight){const ne=e.get(N);ne.position.setFromMatrixPosition(N.matrixWorld),ne.color.copy(V).multiplyScalar(H),ne.distance=te,ne.coneCos=Math.cos(N.angle),ne.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ne.decay=N.decay,n.spot[v]=ne;const Y=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,Y.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=Y.matrix,N.castShadow){const ie=t.get(N);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=X,_++}v++}else if(N.isRectAreaLight){const ne=e.get(N);ne.color.copy(V).multiplyScalar(H),ne.halfWidth.set(N.width*.5,0,0),ne.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=ne,E++}else if(N.isPointLight){const ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),ne.distance=N.distance,ne.decay=N.decay,N.castShadow){const Y=N.shadow,ie=t.get(N);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=ne,g++}else if(N.isHemisphereLight){const ne=e.get(N);ne.skyColor.copy(N.color).multiplyScalar(H),ne.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[b]=ne,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==b||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=b,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=M,n.version=Ay++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){const b=l[v];if(b.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),d++}else if(b.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(b.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const T=n.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function du(i){const e=new Py(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ly(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new du(i),e.set(s,[o])):r>=a.length?(o=new du(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`,Ny=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],ky=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],uu=new yt,Or=new R,kc=new R;function Uy(i,e,t){let n=new la;const s=new de,r=new de,a=new Rt,o=new Wg,c=new Xg,l={},h=t.maxTextureSize,d={[Ts]:gn,[gn]:Ts,[ln]:ln},u=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Iy,fragmentShader:Dy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Pt;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new $(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let g=this.type;this.render=function(w,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Tf&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);const I=i.getRenderTarget(),A=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),z=i.state;z.setBlending(lr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=g!==this.type;N&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=w.length;V<H;V++){const te=w[V],X=te.shadow;if(X===void 0){Xe("WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ne=X.getFrameExtents();s.multiply(ne),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wr){if(te.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new vi(s.x,s.y,{format:As,type:bi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),X.map.texture.name=te.name+".shadowMap",X.map.depthTexture=new mr(s.x,s.y,Wn),X.map.depthTexture.name=te.name+".shadowMapDepth",X.map.depthTexture.format=Oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt}else te.isPointLight?(X.map=new wh(s.x),X.map.depthTexture=new ip(s.x,Mi)):(X.map=new vi(s.x,s.y),X.map.depthTexture=new mr(s.x,s.y,Mi)),X.map.depthTexture.name=te.name+".shadowMap",X.map.depthTexture.format=Oi,this.type===ho?(X.map.depthTexture.compareFunction=Y?Vf:Hf,X.map.depthTexture.minFilter=Tn,X.map.depthTexture.magFilter=Tn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();te.isPointLight!==!0&&X.updateMatrices(te,M);const Ee=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Ae=0;Ae<ie;Ae++){const rt=X.getCamera(Ae);if(te.isPointLight){const j=X.camera,Me=X.matrix,Pe=te.distance||j.far;Pe!==j.far&&(j.far=Pe,j.updateProjectionMatrix()),Or.setFromMatrixPosition(te.matrixWorld),j.position.copy(Or),kc.copy(j.position),kc.add(Ny[Ae]),j.up.copy(ky[Ae]),j.lookAt(kc),j.updateMatrixWorld(),Me.makeTranslation(-Or.x,-Or.y,-Or.z),uu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(uu,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(X.map),i.clear());const j=X.getViewport(Ae);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(a)}n=X.getFrustum(Ae),b(_,M,rt,te,Ee,this.type)}X.isPointLightShadow!==!0&&this.type===Wr&&v(X,M),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,A,k)};function v(w,_){const M=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new vi(s.x,s.y,{format:As,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,M,f,x,null)}function E(w,_,M,I){let A=null;const k=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)A=k;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const z=A.uuid,N=_.uuid;let V=l[z];V===void 0&&(V={},l[z]=V);let H=V[N];H===void 0&&(H=A.clone(),V[N]=H,_.addEventListener("dispose",T)),A=H}if(A.visible=_.visible,A.wireframe=_.wireframe,I===Wr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const z=i.properties.get(A);z.light=M}return A}function b(w,_,M,I,A,k){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===Wr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const V=e.update(w),H=w.material;if(Array.isArray(H)){const te=V.groups;for(let X=0,ne=te.length;X<ne;X++){const Y=te[X],ie=H[Y.materialIndex];if(ie&&ie.visible){const Ee=E(w,ie,I,k);w.onBeforeShadow(i,w,_,M,V,Ee,Y),i.renderBufferDirect(M,null,V,Ee,w,Y),w.onAfterShadow(i,w,_,M,V,Ee,Y)}}}else if(H.visible){const te=E(w,H,I,k);w.onBeforeShadow(i,w,_,M,V,te,null),i.renderBufferDirect(M,null,V,te,w,null),w.onAfterShadow(i,w,_,M,V,te,null)}}const N=w.children;for(let V=0,H=N.length;V<H;V++)b(N[V],_,M,I,A,k)}function T(w){w.target.removeEventListener("dispose",T);for(const M in l){const I=l[M],A=w.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Oy(i,e){function t(){let L=!1;const Z=new Rt;let re=null;const ce=new Rt(0,0,0,0);return{setMask:function(xe){re!==xe&&!L&&(i.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){L=xe},setClear:function(xe,ve,Ve,ae,Qe){Qe===!0&&(xe*=ae,ve*=ae,Ve*=ae),Z.set(xe,ve,Ve,ae),ce.equals(Z)===!1&&(i.clearColor(xe,ve,Ve,ae),ce.copy(Z))},reset:function(){L=!1,re=null,ce.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,re=null,ce=null,xe=null;return{setReversed:function(ve){if(Z!==ve){const Ve=e.get("EXT_clip_control");ve?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Z=ve;const ae=xe;xe=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(ve){ve?be(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(ve){re!==ve&&!L&&(i.depthMask(ve),re=ve)},setFunc:function(ve){if(Z&&(ve=Um[ve]),ce!==ve){switch(ve){case Kc:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ve}},setLocked:function(ve){L=ve},setClear:function(ve){xe!==ve&&(xe=ve,Z&&(ve=1-ve),i.clearDepth(ve))},reset:function(){L=!1,re=null,ce=null,xe=null,Z=!1}}}function s(){let L=!1,Z=null,re=null,ce=null,xe=null,ve=null,Ve=null,ae=null,Qe=null;return{setTest:function(Oe){L||(Oe?be(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!L&&(i.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,ye,et){(re!==Oe||ce!==ye||xe!==et)&&(i.stencilFunc(Oe,ye,et),re=Oe,ce=ye,xe=et)},setOp:function(Oe,ye,et){(ve!==Oe||Ve!==ye||ae!==et)&&(i.stencilOp(Oe,ye,et),ve=Oe,Ve=ye,ae=et)},setLocked:function(Oe){L=Oe},setClear:function(Oe){Qe!==Oe&&(i.clearStencil(Oe),Qe=Oe)},reset:function(){L=!1,Z=null,re=null,ce=null,xe=null,ve=null,Ve=null,ae=null,Qe=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,E=null,b=null,T=null,w=null,_=null,M=new Ne(0,0,0),I=0,A=!1,k=null,z=null,N=null,V=null,H=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ne=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ne>=2);let ie=null,Ee={};const Ae=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),j=new Rt().fromArray(Ae),Me=new Rt().fromArray(rt);function Pe(L,Z,re,ce){const xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(L,ve),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<re;Ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Z+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}const Be={};Be[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(ra),It(!1),qn(ed),be(i.CULL_FACE),zt(lr);function be(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ke(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Vt(L,Z){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[L]===Z?!1:(i.bindFramebuffer(L,Z),u[L]=Z,!0)}function Ge(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function St(L,Z){let re=m,ce=!1;if(L){re=f.get(Z),re===void 0&&(re=[],f.set(Z,re));const xe=L.textures;if(re.length!==xe.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ve=xe.length;ve<Ve;ve++)re[ve]=i.COLOR_ATTACHMENT0+ve;re.length=xe.length,ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ce=!0);ce&&i.drawBuffers(re)}function Lt(L){return x!==L?(i.useProgram(L),x=L,!0):!1}const at={[rr]:i.FUNC_ADD,[rm]:i.FUNC_SUBTRACT,[am]:i.FUNC_REVERSE_SUBTRACT};at[om]=i.MIN,at[cm]=i.MAX;const an={[lm]:i.ZERO,[hm]:i.ONE,[dm]:i.SRC_COLOR,[Cf]:i.SRC_ALPHA,[_m]:i.SRC_ALPHA_SATURATE,[mm]:i.DST_COLOR,[fm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[Af]:i.ONE_MINUS_SRC_ALPHA,[gm]:i.ONE_MINUS_DST_COLOR,[pm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[ym]:i.CONSTANT_ALPHA,[Sm]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(L,Z,re,ce,xe,ve,Ve,ae,Qe,Oe){if(L===lr){p===!0&&(Ke(i.BLEND),p=!1);return}if(p===!1&&(be(i.BLEND),p=!0),L!==sm){if(L!==g||Oe!==A){if((v!==rr||T!==rr)&&(i.blendEquation(i.FUNC_ADD),v=rr,T=rr),Oe)switch(L){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",L);break}else switch(L){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case td:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nd:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",L);break}E=null,b=null,w=null,_=null,M.set(0,0,0),I=0,g=L,A=Oe}return}xe=xe||Z,ve=ve||re,Ve=Ve||ce,(Z!==v||xe!==T)&&(i.blendEquationSeparate(at[Z],at[xe]),v=Z,T=xe),(re!==E||ce!==b||ve!==w||Ve!==_)&&(i.blendFuncSeparate(an[re],an[ce],an[ve],an[Ve]),E=re,b=ce,w=ve,_=Ve),(ae.equals(M)===!1||Qe!==I)&&(i.blendColor(ae.r,ae.g,ae.b,Qe),M.copy(ae),I=Qe),g=L,A=!1}function Nn(L,Z){L.side===ln?Ke(i.CULL_FACE):be(i.CULL_FACE);let re=L.side===gn;Z&&(re=!re),It(re),L.blending===Zr&&L.transparent===!1?zt(lr):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const ce=L.stencilWrite;o.setTest(ce),ce&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),An(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function qn(L){L!==nm?(be(i.CULL_FACE),L!==z&&(L===ed?i.cullFace(i.BACK):L===im?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),z=L}function on(L){L!==N&&(X&&i.lineWidth(L),N=L)}function An(L,Z,re){L?(be(i.POLYGON_OFFSET_FILL),(V!==Z||H!==re)&&(V=Z,H=re,a.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Ke(i.POLYGON_OFFSET_FILL)}function kn(L){L?be(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function Un(L){L===void 0&&(L=i.TEXTURE0+te-1),ie!==L&&(i.activeTexture(L),ie=L)}function U(L,Z,re){re===void 0&&(ie===null?re=i.TEXTURE0+te-1:re=ie);let ce=Ee[re];ce===void 0&&(ce={type:void 0,texture:void 0},Ee[re]=ce),(ce.type!==L||ce.texture!==Z)&&(ie!==re&&(i.activeTexture(re),ie=re),i.bindTexture(L,Z||Be[L]),ce.type=L,ce.texture=Z)}function On(){const L=Ee[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(L){ft("WebGLState:",L)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(L){ft("WebGLState:",L)}}function pe(){try{i.texSubImage2D(...arguments)}catch(L){ft("WebGLState:",L)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(L){ft("WebGLState:",L)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ft("WebGLState:",L)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ft("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){ft("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){ft("WebGLState:",L)}}function B(){try{i.texImage2D(...arguments)}catch(L){ft("WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){ft("WebGLState:",L)}}function ee(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function he(L,Z){d[L]!==Z&&(i.pixelStorei(L,Z),d[L]=Z)}function me(L){j.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function K(L){Me.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Me.copy(L))}function J(L,Z){let re=l.get(Z);re===void 0&&(re=new WeakMap,l.set(Z,re));let ce=re.get(L);ce===void 0&&(ce=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,ce,ce),re.set(L,ce))}function ue(L,Z,re){const xe=l.get(Z).get(L);c[xe]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,re),c[xe]=re)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,Ee={},u={},c={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,E=null,b=null,T=null,w=null,_=null,M=new Ne(0,0,0),I=0,A=!1,k=null,z=null,N=null,V=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ke,bindFramebuffer:Vt,getBoundFramebuffer:Ge,drawBuffers:St,useProgram:Lt,setBlending:zt,setMaterial:Nn,setFlipSided:It,setCullFace:qn,setLineWidth:on,setPolygonOffset:An,setScissorTest:kn,activeTexture:Un,bindTexture:U,unbindTexture:On,compressedTexImage2D:Dt,compressedTexImage3D:Nt,texImage2D:B,texImage3D:se,pixelStorei:he,getParameter:ee,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:y,texSubImage2D:pe,texSubImage3D:Jt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ye,scissor:me,viewport:K,reset:Re}}function zy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,d=new Set;let u;const f=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return p?new OffscreenCanvas(C,y):Io("canvas")}function v(C,y,B){let se=1;const ee=Ye(C);if((ee.width>B||ee.height>B)&&(se=B/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const he=Math.floor(se*ee.width),me=Math.floor(se*ee.height);u===void 0&&(u=g(he,me));const K=y?g(he,me):u;return K.width=he,K.height=me,K.getContext("2d").drawImage(C,0,0,he,me),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+me+")."),K}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function E(C){return C.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,B,se,ee,he=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;se&&(me=e.get("EXT_texture_norm16"),me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8),B===i.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),B===i.SHORT&&me&&(K=me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),y===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8),B===i.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),B===i.SHORT&&me&&(K=me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),B===i.SHORT&&me&&(K=me.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){const J=he?Lo:lt.getTransfer(ee);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=J===Mt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),B===i.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,y){let B;return C?y===null||y===Mi||y===pr?B=i.DEPTH24_STENCIL8:y===Wn?B=i.DEPTH32F_STENCIL8:y===aa&&(B=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mi||y===pr?B=i.DEPTH_COMPONENT24:y===Wn?B=i.DEPTH_COMPONENT32F:y===aa&&(B=i.DEPTH_COMPONENT16),B}function M(C,y){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==Tn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function I(C){const y=new WeakRef(C);n.get(C).__ref=y,m.add(y),x.register(C,y,y)}function A(C){const y=n.get(C).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function k(C){N(C.target)}function z(C){V(C.target)}function N(C){C.removeEventListener("dispose",k),A(C),te(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function V(C){C.removeEventListener("dispose",z),A(C),ne(C)}function H(){for(const C of m){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):N(y))}m.clear(),d.clear()}function te(C){const y=n.get(C);if(y.__webglInit===void 0)return;const B=C.source,se=f.get(B);if(se){const ee=se[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(C),Object.keys(se).length===0&&f.delete(B)}n.remove(C)}function X(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const B=C.source,se=f.get(B);delete se[y.__cacheKey],a.memory.textures--}function ne(C){const y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const B=C.depthTexture;if(B&&B.renderTarget===C&&N(B),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let he=0;he<y.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const se=C.textures;for(let ee=0,he=se.length;ee<he;ee++){const me=n.get(se[ee]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(se[ee])}n.remove(C)}let Y=0;function ie(){Y=0}function Ee(){return Y}function Ae(C){Y=C}function rt(){const C=Y;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function j(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Me(C,y){const B=n.get(C);if(C.isVideoTexture&&Jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const se=C.image;if(se===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(B,C,y);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Pe(C,y){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){zt(B,C,y);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Be(C,y){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){zt(B,C,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function be(C,y){const B=n.get(C);if(C.version>0&&B.__version!==C.version){Nn(B,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}const Ke={[ri]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},Vt={[Gt]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[id]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[wm]:i.LINEAR_MIPMAP_NEAREST,[fr]:i.LINEAR_MIPMAP_LINEAR},Ge={[Am]:i.NEVER,[Wf]:i.ALWAYS,[Rm]:i.LESS,[Hf]:i.LEQUAL,[Pm]:i.EQUAL,[Vf]:i.GEQUAL,[Lm]:i.GREATER,[Im]:i.NOTEQUAL};function St(C,y){let B=y.magFilter,se=y.minFilter;if(y.type===Wn&&y.format!==Oi&&y.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((B!==Gt||se!==Gt&&se!==sc)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Gt,se=se!==Gt&&se!==Tn&&y.mipmaps.length>0?sc:Gt),i.texParameteri(C,i.TEXTURE_WRAP_S,Ke[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ke[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ke[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Vt[B]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Vt[se]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Gt||y.minFilter!==id&&y.minFilter!==fr||y.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Lt(C,y){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",k),I(y));const se=y.source;let ee=f.get(se);ee===void 0&&(ee={},f.set(se,ee));const he=j(y);if(he!==C.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[he].usedTimes++;const me=ee[C.__cacheKey];me!==void 0&&(ee[C.__cacheKey].usedTimes--,me.usedTimes===0&&X(y)),C.__cacheKey=he,C.__webglTexture=ee[he].texture}return B}function at(C,y,B){return Math.floor(Math.floor(C/B)/y)}function an(C,y,B,se){const he=C.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,se,y.data);else{he.sort((Re,L)=>Re.start-L.start);let me=0;for(let Re=1;Re<he.length;Re++){const L=he[me],Z=he[Re],re=L.start+L.count,ce=at(Z.start,y.width,4),xe=at(L.start,y.width,4);Z.start<=re+1&&ce===xe&&at(Z.start+Z.count-1,y.width,4)===ce?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++me,he[me]=Z)}he.length=me+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Re=0,L=he.length;Re<L;Re++){const Z=he[Re],re=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),xe=re%y.width,ve=Math.floor(re/y.width),Ve=ce,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,ve,Ve,ae,B,se,y.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function zt(C,y,B){let se=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=i.TEXTURE_3D);const ee=Lt(C,y),he=y.source;t.bindTexture(se,C.__webglTexture,i.TEXTURE0+B);const me=n.get(he);if(he.version!==me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ae=lt.getPrimaries(lt.workingColorSpace),Qe=y.colorSpace===Ji?null:lt.getPrimaries(y.colorSpace),Oe=y.colorSpace===Ji||ae===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=v(y.image,!1,s.maxTextureSize);J=He(y,J);const ue=r.convert(y.format,y.colorSpace),Re=r.convert(y.type);let L=w(y.internalFormat,ue,Re,y.normalized,y.colorSpace,y.isVideoTexture);St(se,y);let Z;const re=y.mipmaps,ce=y.isVideoTexture!==!0,xe=me.__version===void 0||ee===!0,ve=he.dataReady,Ve=M(y,J);if(y.isDepthTexture)L=_(y.format===Pi,y.type),xe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ue,Re,null));else if(y.isDataTexture)if(re.length>0){ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Ve,L,re[0].width,re[0].height);for(let ae=0,Qe=re.length;ae<Qe;ae++)Z=re[ae],ce?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Re,Z.data):t.texImage2D(i.TEXTURE_2D,ae,L,Z.width,Z.height,0,ue,Re,Z.data);y.generateMipmaps=!1}else ce?(xe&&t.texStorage2D(i.TEXTURE_2D,Ve,L,J.width,J.height),ve&&an(y,J,ue,Re)):t.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ue,Re,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,L,re[0].width,re[0].height,J.depth);for(let ae=0,Qe=re.length;ae<Qe;ae++)if(Z=re[ae],y.format!==gi)if(ue!==null)if(ce){if(ve)if(y.layerUpdates.size>0){const Oe=Xd(Z.width,Z.height,y.format,y.type);for(const ye of y.layerUpdates){const et=Z.data.subarray(ye*Oe/Z.data.BYTES_PER_ELEMENT,(ye+1)*Oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,ye,Z.width,Z.height,1,ue,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,J.depth,ue,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,L,Z.width,Z.height,J.depth,0,Z.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,J.depth,ue,Re,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,L,Z.width,Z.height,J.depth,0,ue,Re,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Ve,L,re[0].width,re[0].height);for(let ae=0,Qe=re.length;ae<Qe;ae++)Z=re[ae],y.format!==gi?ue!==null?ce?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,L,Z.width,Z.height,0,Z.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Re,Z.data):t.texImage2D(i.TEXTURE_2D,ae,L,Z.width,Z.height,0,ue,Re,Z.data)}else if(y.isDataArrayTexture)if(ce){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,L,J.width,J.height,J.depth),ve)if(y.layerUpdates.size>0){const ae=Xd(J.width,J.height,y.format,y.type);for(const Qe of y.layerUpdates){const Oe=J.data.subarray(Qe*ae/J.data.BYTES_PER_ELEMENT,(Qe+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,J.width,J.height,1,ue,Re,Oe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,Re,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ue,Re,J.data);else if(y.isData3DTexture)ce?(xe&&t.texStorage3D(i.TEXTURE_3D,Ve,L,J.width,J.height,J.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,Re,J.data)):t.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ue,Re,J.data);else if(y.isFramebufferTexture){if(xe)if(ce)t.texStorage2D(i.TEXTURE_2D,Ve,L,J.width,J.height);else{let ae=J.width,Qe=J.height;for(let Oe=0;Oe<Ve;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,L,ae,Qe,0,ue,Re,null),ae>>=1,Qe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ae){ae.appendChild(J),d.add(y),ae.onpaint=et=>{const Wt=et.changedElements;for(const $n of d)Wt.includes($n.image)&&($n.needsUpdate=!0)},ae.requestPaint();return}let Qe;try{Qe=ae.getElementImageDefaultSize(J)}catch(et){if(et.name!=="InvalidStateError")throw et;ae.requestPaint();return}const Oe=Math.ceil(Qe.width),ye=Math.ceil(Qe.height);if(Oe===0||ye===0)return;(xe||C.__width!==Oe||C.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Oe,C.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Oe,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&xe){const ae=Ye(re[0]);t.texStorage2D(i.TEXTURE_2D,Ve,L,ae.width,ae.height)}for(let ae=0,Qe=re.length;ae<Qe;ae++)Z=re[ae],ce?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ue,Re,Z):t.texImage2D(i.TEXTURE_2D,ae,L,ue,Re,Z);y.generateMipmaps=!1}else if(ce){if(xe){const ae=Ye(J);t.texStorage2D(i.TEXTURE_2D,Ve,L,ae.width,ae.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Re,J)}else t.texImage2D(i.TEXTURE_2D,0,L,ue,Re,J);E(y)&&y.mipmapsAutoUpdate===!0&&b(se),me.__version=he.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Nn(C,y,B){if(y.image.length!==6)return;const se=Lt(C,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const he=n.get(ee);if(ee.version!==he.__version||se===!0){t.activeTexture(i.TEXTURE0+B);const me=lt.getPrimaries(lt.workingColorSpace),K=y.colorSpace===Ji?null:lt.getPrimaries(y.colorSpace),J=y.colorSpace===Ji||me===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ue=y.isCompressedTexture||y.image[0].isCompressedTexture,Re=y.image[0]&&y.image[0].isDataTexture,L=[];for(let ye=0;ye<6;ye++)!ue&&!Re?L[ye]=v(y.image[ye],!0,s.maxCubemapSize):L[ye]=Re?y.image[ye].image:y.image[ye],L[ye]=He(y,L[ye]);const Z=L[0],re=r.convert(y.format,y.colorSpace),ce=r.convert(y.type);let xe=w(y.internalFormat,re,ce,y.normalized,y.colorSpace);const ve=y.isVideoTexture!==!0,Ve=he.__version===void 0||se===!0,ae=ee.dataReady;let Qe=M(y,Z);St(i.TEXTURE_CUBE_MAP,y);let Oe;if(y.isDepthTexture){if(xe=_(y.format===Pi,y.type),Ve)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,Z.width,Z.height,0,re,ce,null)}else if(ue){ve&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,xe,Z.width,Z.height);for(let ye=0;ye<6;ye++){Oe=L[ye].mipmaps;for(let et=0;et<Oe.length;et++){const Wt=Oe[et];y.format!==gi?re!==null?ve?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,0,0,Wt.width,Wt.height,re,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,xe,Wt.width,Wt.height,0,Wt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,0,0,Wt.width,Wt.height,re,ce,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,xe,Wt.width,Wt.height,0,re,ce,Wt.data)}}}else{if(Oe=y.mipmaps,ve&&Ve){Oe.length>0&&Qe++;const ye=Ye(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Re){ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,L[ye].width,L[ye].height,re,ce,L[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,L[ye].width,L[ye].height,0,re,ce,L[ye].data);for(let et=0;et<Oe.length;et++){const $n=Oe[et].image[ye].image;ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,0,0,$n.width,$n.height,re,ce,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,xe,$n.width,$n.height,0,re,ce,$n.data)}}else{ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re,ce,L[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,re,ce,L[ye]);for(let et=0;et<Oe.length;et++){const Wt=Oe[et];ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,0,0,re,ce,Wt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,xe,re,ce,Wt.image[ye])}}}E(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),he.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function It(C,y,B,se,ee,he){const me=r.convert(B.format,B.colorSpace),K=r.convert(B.type),J=w(B.internalFormat,me,K,B.normalized,B.colorSpace),ue=n.get(y),Re=n.get(B);if(Re.__renderTarget=y,!ue.__hasExternalTextures){const L=Math.max(1,y.width>>he),Z=Math.max(1,y.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,J,L,Z,y.depth,0,me,K,null):t.texImage2D(ee,he,J,L,Z,0,me,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,Re.__webglTexture,0,Nt(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,Re.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(C,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const se=y.depthTexture,ee=se&&se.isDepthTexture?se.type:null,he=_(y.stencilBuffer,ee),me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(y),he,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(y),he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,C)}else{const se=y.textures;for(let ee=0;ee<se.length;ee++){const he=se[ee],me=r.convert(he.format,he.colorSpace),K=r.convert(he.type),J=w(he.internalFormat,me,K,he.normalized,he.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(y),J,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(C,y,B){const se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(y.depthTexture);ee.__renderTarget=y;const he=se?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),se?be(y.depthTexture,0):Me(y.depthTexture,0);const me=ee.__webglTexture,K=Nt(y),J=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ue=y.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Oi)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,J,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,J,me,0);else if(y.depthTexture.format===Pi)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,J,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(C){const y=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=se}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)on(y.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?on(y.__webglFramebuffer[0],C,0):on(y.__webglFramebuffer,C,0);else if(B){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=i.createRenderbuffer(),qn(y.__webglDepthbuffer[se],C,!1);else{const ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),qn(y.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(C,y,B){const se=n.get(C);y!==void 0&&It(se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&An(C)}function Un(C){const y=C.texture,B=n.get(C),se=n.get(y);C.addEventListener("dispose",z),I(C);const ee=C.textures,he=C.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=y.version,a.memory.textures++),he){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[K][J]=i.createFramebuffer()}else B.__webglFramebuffer[K]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)B.__webglFramebuffer[K]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(me)for(let K=0,J=ee.length;K<J;K++){const ue=n.get(ee[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&pe(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){const J=ee[K];B.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const ue=r.convert(J.format,J.colorSpace),Re=r.convert(J.type),L=w(J.internalFormat,ue,Re,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Z=Nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,B.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),St(i.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)It(B.__webglFramebuffer[K][J],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else It(B.__webglFramebuffer[K],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,J=ee.length;K<J;K++){const ue=ee[K],Re=n.get(ue);let L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Re.__webglTexture),St(L,ue),It(B.__webglFramebuffer,C,ue,i.COLOR_ATTACHMENT0+K,L,0),E(ue)&&b(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),St(K,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)It(B.__webglFramebuffer[J],C,y,i.COLOR_ATTACHMENT0,K,J);else It(B.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,K,0);E(y)?b(K):y.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&An(C)}function U(C){const y=C.textures;for(let B=0,se=y.length;B<se;B++){const ee=y[B];if(E(ee)&&ee.mipmapsAutoUpdate===!0){const he=T(C),me=n.get(ee).__webglTexture;t.bindTexture(he,me),b(he),t.unbindTexture()}}}const On=[];function Dt(C){if(C.samples>0){if(pe(C)===!1){const y=C.textures,B=C.width,se=C.height;let ee=i.COLOR_BUFFER_BIT;const he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),K=y.length>1;if(K)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const Re=n.get(y[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,B,se,0,0,B,se,ee,i.NEAREST),c===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&On.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const Re=n.get(y[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Nt(C){return Math.min(s.maxSamples,C.samples)}function pe(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Jt(C){const y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function He(C,y){const B=C.colorSpace,se=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Po&&B!==Ji&&(lt.getTransfer(B)===Mt?(se!==gi||ee!==Dn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",B)),y}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=rt,this.resetTextureUnits=ie,this.getTextureUnits=Ee,this.setTextureUnits=Ae,this.setTexture2D=Me,this.setTexture2DArray=Pe,this.setTexture3D=Be,this.setTextureCube=be,this.rebindTextures=kn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=It,this.useMultisampledRTT=pe,this.dispose=H}function Fy(i,e){function t(n,s=Ji){let r;const a=lt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===Of)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===sh)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===Gf)return i.RGB;if(n===gi)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===ch)return i.RED_INTEGER;if(n===As)return i.RG;if(n===lh)return i.RG_INTEGER;if(n===hh)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===_o)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===hl||n===dl||n===ul||n===Co||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===ll)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Sl||n===Ml||n===bl||n===wl||n===El||n===Tl||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Il||n===Ao||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`;class Hy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new sp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bi({vertexShader:By,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $(new yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vy extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new Hy,g={},v=t.getContextAttributes();let E=null,b=null;const T=[],w=[],_=new de;let M=null,I=null;const A=new Hn;A.viewport=new Rt;const k=new Hn;k.viewport=new Rt;const z=[A,k],N=new Jg;let V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Me=T[j];return Me===void 0&&(Me=new fc,T[j]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(j){let Me=T[j];return Me===void 0&&(Me=new fc,T[j]=Me),Me.getGripSpace()},this.getHand=function(j){let Me=T[j];return Me===void 0&&(Me=new fc,T[j]=Me),Me.getHandSpace()};function te(j){const Me=w.indexOf(j.inputSource);if(Me===-1)return;const Pe=T[Me];Pe!==void 0&&(Pe.update(j.inputSource,j.frame,l||a),Pe.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let j=0;j<T.length;j++){const Me=w[j];Me!==null&&(w[j]=null,T[j].disconnect(Me))}V=null,H=null,p.reset();for(const j in g)delete g[j];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,b=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),I!==null){const j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Be=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=v.stencil?Pi:Oi,Be=v.stencil?pr:Mi);const Ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new vi(u.textureWidth,u.textureHeight,{format:gi,type:Dn,depthTexture:new mr(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new vi(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(j){for(let Me=0;Me<j.removed.length;Me++){const Pe=j.removed[Me],Be=w.indexOf(Pe);Be>=0&&(w[Be]=null,T[Be].disconnect(Pe))}for(let Me=0;Me<j.added.length;Me++){const Pe=j.added[Me];let Be=w.indexOf(Pe);if(Be===-1){for(let Ke=0;Ke<T.length;Ke++)if(Ke>=w.length){w.push(Pe),Be=Ke;break}else if(w[Ke]===null){w[Ke]=Pe,Be=Ke;break}if(Be===-1)break}const be=T[Be];be&&be.connect(Pe)}}function Y(j,Me){Me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Me=j.near,Pe=j.far;p.texture!==null&&(p.depthNear>0&&(Me=p.depthNear),p.depthFar>0&&(Pe=p.depthFar)),N.near=k.near=A.near=Me,N.far=k.far=A.far=Pe,(V!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,H=N.far),N.layers.mask=j.layers.mask|6,A.layers.mask=N.layers.mask&-5,k.layers.mask=N.layers.mask&-3;const Be=j.parent,be=N.cameras;Y(N,Be);for(let Ke=0;Ke<be.length;Ke++)Y(be[Ke],Be);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),ie(j,N,Be)};function ie(j,Me,Pe){Pe===null?j.matrix.copy(Me.matrixWorld):(j.matrix.copy(Pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Me.projectionMatrix),j.projectionMatrixInverse.copy(Me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ca*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(j){return g[j]};let Ee=null;function Ae(j,Me){if(h=Me.getViewerPose(l||a),m=Me,h!==null){const Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Be=!1;Pe.length!==N.cameras.length&&(N.cameras.length=0,Be=!0);for(let Ge=0;Ge<Pe.length;Ge++){const St=Pe[Ge];let Lt=null;if(f!==null)Lt=f.getViewport(St);else{const an=d.getViewSubImage(u,St);Lt=an.viewport,Ge===0&&(e.setRenderTargetTextures(b,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(b))}let at=z[Ge];at===void 0&&(at=new Hn,at.layers.enable(Ge),at.viewport=new Rt,z[Ge]=at),at.matrix.fromArray(St.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(St.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Ge===0&&(N.matrix.copy(at.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Be===!0&&N.cameras.push(at)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ge=d.getDepthInformation(Pe[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<Pe.length;Ge++){const St=Pe[Ge].camera;if(St){let Lt=g[St];Lt||(Lt=new sp,g[St]=Lt);const at=d.getCameraImage(St);Lt.sourceTexture=at}}}}for(let Pe=0;Pe<T.length;Pe++){const Be=w[Pe],be=T[Pe];Be!==null&&be!==void 0&&be.update(Be,Me,l||a)}Ee&&Ee(j,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),m=null}const rt=new dp;rt.setAnimationLoop(Ae),this.setAnimationLoop=function(j){Ee=j},this.dispose=function(){}}}const Wy=new yt,Mp=new Ze;Mp.set(-1,0,0,0,1,0,0,0,1);function Xy(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,op(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,v,E):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),E=v.envMap,b=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qy(i,e,t,n){let s={},r={};function a(v,E){const b=E.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,E){let b=s[v.id];b===void 0&&(m(v),b=c(v),s[v.id]=b,v.addEventListener("dispose",p));const T=E.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){const E=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){const E=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=b.length;w<_;w++){const M=b[w];if(Array.isArray(M))for(let I=0,A=M.length;I<A;I++)h(M[I],w,I,T);else h(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,b,T){if(u(v,E,b,T)===!0){const w=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let I=0;I<_.length;I++){const A=_[I],k=x(A,!0);d(A,v.__data,M),M+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function d(v,E,b){typeof v=="number"||typeof v=="boolean"?E[b]=v:v.isMatrix3?(E[b]=v.elements[0],E[b+1]=v.elements[1],E[b+2]=v.elements[2],E[b+3]=0,E[b+4]=v.elements[3],E[b+5]=v.elements[4],E[b+6]=v.elements[5],E[b+7]=0,E[b+8]=v.elements[6],E[b+9]=v.elements[7],E[b+10]=v.elements[8],E[b+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-b),b):v.toArray(E,b)}function u(v,E,b,T){const w=v.value,_=E+"_"+b;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);const M=T[_];let I=!1;for(let A=0;A<w.length;A++)f(w[A],M,A)===!0&&(I=!0);return I}return f(w,T,_)}function f(v,E,b){if(E[b]===void 0)return typeof v=="number"||typeof v=="boolean"?E[b]=v:ArrayBuffer.isView(v)?E[b]=v.slice():E[b]=v.clone(),!0;{const T=E[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){const E=v.uniforms;let b=0;const T=16;for(let _=0,M=E.length;_<M;_++){const I=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,k=I.length;A<k;A++){const z=I[A],N=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(E[_])||Array.isArray(z.value);let H=b;for(let X=0,ne=N.length;X<ne;X++){const Y=N[X],ie=x(Y,V),Ee=b%T,Ae=Ee%ie.boundary,rt=Ee+Ae;b+=Ae,rt!==0&&T-rt<ie.storage&&(b+=T-rt),X===0&&(H=b),b+=ie.storage}const te=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new te((b-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}const w=b%T;return w>0&&(b+=T-w),v.__size=b,v.__cache={},this}function x(v,E){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){const E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const $y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let di=null;function Yy(){return di===null&&(di=new ep($y,16,16,As,bi),di.name="DFG_LUT",di.minFilter=Tn,di.magFilter=Tn,di.wrapS=ei,di.wrapT=ei,di.generateMipmaps=!1,di.needsUpdate=!0),di}class Zy{constructor(e={}){const{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=f,p=new Set([hh,lh,ch]),g=new Set([Dn,Mi,aa,pr,rh,ah]),v=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const _=[],M=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let k=!1,z=null,N=null,V=null,H=null;this._outputColorSpace=Ht;let te=0,X=0,ne=null,Y=-1,ie=null;const Ee=new Rt,Ae=new Rt;let rt=null;const j=new Ne(0);let Me=0,Pe=t.width,Be=t.height,be=1,Ke=null,Vt=null;const Ge=new Rt(0,0,Pe,Be),St=new Rt(0,0,Pe,Be);let Lt=!1;const at=new la,an=new _h;let zt=!1,Nn=!1;const It=new yt,qn=new R,on=new Rt,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kn=!1;function Un(){return ne===null?be:1}let U=n;function On(S,D){return t.getContext(S,D)}let Dt,Nt,pe,Jt,He,Ye,C,y,B,se,ee,he,me,K,J,ue,Re,L,Z,re,ce,xe,ve;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${th}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){const D="webgl2";if(U=On(D,S),U===null)throw On(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ft("WebGLRenderer: "+S.message),S}function Ve(){Dt=new Qx(U),Dt.init(),ce=new Fy(U,Dt),Nt=new Gx(U,Dt,e,ce),pe=new Oy(U,Dt),Nt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),N=U.createFramebuffer(),V=U.createFramebuffer(),H=U.createFramebuffer(),Jt=new tv(U),He=new by,Ye=new zy(U,Dt,pe,He,Nt,ce,Jt),C=new Jx(A),y=new jg(U),xe=new Fx(U,y),B=new jx(U,y,Jt,xe),se=new iv(U,B,y,xe,Jt),L=new nv(U,Nt,Ye),J=new Hx(He),ee=new My(A,C,Dt,Nt,xe,J),he=new Xy(A,He),me=new Ey,K=new Ly(Dt),Re=new zx(A,C,pe,se,m,c),ue=new Uy(A,se,Nt),ve=new qy(U,Jt,Nt,pe),Z=new Bx(U,Dt,Jt),re=new ev(U,Dt,Jt),Jt.programs=ee.programs,A.capabilities=Nt,A.extensions=Dt,A.properties=He,A.renderLists=me,A.shadowMap=ue,A.state=pe,A.info=Jt}x!==Dn&&(I=new rv(x,t.width,t.height,o,s,r));const ae=new Vy(A,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=Dt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Dt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(S){S===void 0||S===be||(be=S,this.setSize(Pe,Be,!1))},this.getSize=function(S){return S.set(Pe,Be)},this.setSize=function(S,D,q=!0){if(ae.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=S,Be=D,t.width=Math.floor(S*be),t.height=Math.floor(D*be),q===!0&&(t.style.width=S+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Pe*be,Be*be).floor()},this.setDrawingBufferSize=function(S,D,q){Pe=S,Be=D,be=q,t.width=Math.floor(S*q),t.height=Math.floor(D*q),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(x===Dn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Ee)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,D,q,G){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,D,q,G),pe.viewport(Ee.copy(Ge).multiplyScalar(Un()).round())},this.getScissor=function(S){return S.copy(St)},this.setScissor=function(S,D,q,G){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,D,q,G),pe.scissor(Ae.copy(St).multiplyScalar(Un()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){pe.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){Ke=S},this.setTransparentSort=function(S){Vt=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,q=!0){let G=0;if(S){let W=!1;if(ne!==null){const ge=ne.texture.format;W=p.has(ge)}if(W){const ge=ne.texture.type,Le=g.has(ge),_e=Re.getClearColor(),we=Re.getClearAlpha(),Fe=_e.r,qe=_e.g,ot=_e.b;Le?(v[0]=Fe,v[1]=qe,v[2]=ot,v[3]=we,U.clearBufferuiv(U.COLOR,0,v)):(E[0]=Fe,E[1]=qe,E[2]=ot,E[3]=we,U.clearBufferiv(U.COLOR,0,E))}else G|=U.COLOR_BUFFER_BIT}D&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),I!==null&&I.dispose(),Re.dispose(),me.dispose(),K.dispose(),Ye.dispose(),He.dispose(),C.dispose(),se.dispose(),B.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gh),ae.removeEventListener("sessionend",Hh),ds.stop()};function Qe(S){S.preventDefault(),Do("WebGLRenderer: Context Lost."),k=!0}function Oe(){Do("WebGLRenderer: Context Restored."),k=!1;const S=Jt.autoReset,D=ue.enabled,q=ue.autoUpdate,G=ue.needsUpdate,W=ue.type;Ve(),Jt.autoReset=S,ue.enabled=D,ue.autoUpdate=q,ue.needsUpdate=G,ue.type=W}function ye(S){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function et(S){const D=S.target;D.removeEventListener("dispose",et),Wt(D)}function Wt(S){$n(S),He.remove(S)}function $n(S){const D=He.get(S).programs;D!==void 0&&(D.forEach(function(q){ee.releaseProgram(q)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,q,G,W,ge){D===null&&(D=An);const Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=B0(S,D,q,G,W);pe.setMaterial(G,Le);let we=q.index,Fe=1;if(G.wireframe===!0){if(we=B.getWireframeAttribute(q),we===void 0)return;Fe=2}const qe=q.drawRange,ot=q.attributes.position;let Ue=qe.start*Fe,nt=(qe.start+qe.count)*Fe;ge!==null&&(Ue=Math.max(Ue,ge.start*Fe),nt=Math.min(nt,(ge.start+ge.count)*Fe)),we!==null?(Ue=Math.max(Ue,0),nt=Math.min(nt,we.count)):ot!=null&&(Ue=Math.max(Ue,0),nt=Math.min(nt,ot.count));const Ft=nt-Ue;if(Ft<0||Ft===1/0)return;xe.setup(W,G,_e,q,we);let Tt,wt=Z;if(we!==null&&(Tt=y.get(we),wt=re,wt.setIndex(Tt)),W.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*Un()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(W.isLine){let dn=G.linewidth;dn===void 0&&(dn=1),pe.setLineWidth(dn*Un()),W.isLineSegments?wt.setMode(U.LINES):W.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else W.isPoints?wt.setMode(U.POINTS):W.isSprite&&wt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const dn=W._multiDrawStarts,Ie=W._multiDrawCounts,vn=W._multiDrawCount,_t=we?y.get(we).bytesPerElement:1,us=He.get(G).currentProgram.getUniforms();for(let un=0;un<vn;un++)us.setValue(U,"_gl_DrawID",un),wt.render(dn[un]/_t,Ie[un])}else if(W.isInstancedMesh)wt.renderInstances(Ue,Ft,W.count);else if(q.isInstancedBufferGeometry){const dn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ie=Math.min(q.instanceCount,dn);wt.renderInstances(Ue,Ft,Ie)}else wt.render(Ue,Ft)};function Bh(S,D,q,G){z!==null&&S.isNodeMaterial&&z.setObject(G,S),zt===!0&&J.setState(S,q,!1),S.transparent===!0&&S.side===ln&&S.forceSinglePass===!1?(S.side=gn,S.needsUpdate=!0,wr(S,D,G),S.side=Ts,S.needsUpdate=!0,wr(S,D,G),S.side=ln):wr(S,D,G)}this.compile=function(S,D,q=null){q===null&&(q=S),z!==null&&z.renderStart(S,D,q),w=K.get(q),w.init(D),M.push(w),q.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),S!==q&&S.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Nn=this.localClippingEnabled,zt=J.init(this.clippingPlanes,Nn),zt===!0&&J.setGlobalState(this.clippingPlanes,D),z!==null&&ue.render(w.state.shadowsArray,q,D);const G=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let Le=0;Le<ge.length;Le++){const _e=ge[Le];Bh(_e,q,D,W),G.add(_e)}else Bh(ge,q,D,W),G.add(ge)}),w=M.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(S,D,q=null){const G=this.compile(S,D,q);return new Promise(W=>{function ge(){if(G.forEach(function(Le){const we=He.get(Le).currentProgram;(we===void 0||we.isReady())&&G.delete(Le)}),G.size===0){W(S);return}setTimeout(ge,10)}Dt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let tc=null;function z0(S){tc&&tc(S)}function Gh(){ds.stop()}function Hh(){ds.start()}const ds=new dp;ds.setAnimationLoop(z0),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(S){tc=S,ae.setAnimationLoop(S),S===null?ds.stop():ds.start()},ae.addEventListener("sessionstart",Gh),ae.addEventListener("sessionend",Hh),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;z!==null&&z.renderStart(S,D);const q=ae.enabled===!0&&ae.isPresenting===!0,G=I!==null&&(ne===null||q)&&I.begin(A,ne);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,D,ne),w=K.get(S,M.length),w.init(D),w.state.textureUnits=Ye.getTextureUnits(),M.push(w),It.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?an.setFromArrayCamera(D):at.setFromProjectionMatrix(It,ti,D.reversedDepth),Nn=this.localClippingEnabled,zt=J.init(this.clippingPlanes,Nn),T=me.get(S,_.length),T.init(),_.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Le=A.xr.getDepthSensingMesh();Le!==null&&nc(Le,D,-1/0,A.sortObjects)}nc(S,D,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(Ke,Vt),kn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,kn&&Re.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),zt===!0&&J.beginShadows();const W=w.state.shadowsArray;if(ue.render(W,S,D),zt===!0&&J.endShadows(),(G&&I.hasRenderPass())===!1){const Le=T.opaque,_e=T.transmissive;if(w.setupLights(),D.isArrayCamera){const we=D.cameras;if(_e.length>0)for(let Fe=0,qe=we.length;Fe<qe;Fe++){const ot=we[Fe];Wh(Le,_e,S,ot)}kn&&Re.render(S);for(let Fe=0,qe=we.length;Fe<qe;Fe++){const ot=we[Fe];Vh(T,S,ot,ot.viewport)}}else _e.length>0&&Wh(Le,_e,S,D),kn&&Re.render(S),Vh(T,S,D)}ne!==null&&X===0&&(Ye.updateMultisampleRenderTarget(ne),Ye.updateRenderTargetMipmap(ne)),G&&I.end(A),S.isScene===!0&&S.onAfterRender(A,S,D),xe.resetDefaultState(),Y=-1,ie=null,M.pop(),M.length>0?(w=M[M.length-1],Ye.setTextureUnits(w.state.textureUnits),zt===!0&&J.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,z!==null&&z.renderEnd()};function nc(S,D,q,G){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const Le=D.isArrayCamera?an:at;if(!S.frustumCulled||S.intersectsFrustum(Le)){G&&on.setFromMatrixPosition(S.matrixWorld).applyMatrix4(It);const _e=se.update(S),we=S.material;we.visible&&T.push(S,_e,we,q,on.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){const Le=D.isArrayCamera?an:at;if(!S.frustumCulled||S.intersectsFrustum(Le)){const _e=se.update(S),we=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),on.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),on.copy(_e.boundingSphere.center)),on.applyMatrix4(S.matrixWorld).applyMatrix4(It)),Array.isArray(we)){const Fe=_e.groups;for(let qe=0,ot=Fe.length;qe<ot;qe++){const Ue=Fe[qe],nt=we[Ue.materialIndex];nt&&nt.visible&&T.push(S,_e,nt,q,on.z,Ue,D)}}else we.visible&&T.push(S,_e,we,q,on.z,null,D)}}}const ge=S.children;for(let Le=0,_e=ge.length;Le<_e;Le++)nc(ge[Le],D,q,G)}function Vh(S,D,q,G){const{opaque:W,transmissive:ge,transparent:Le}=S;w.setupLightsView(q),zt===!0&&J.setGlobalState(A.clippingPlanes,q),G&&pe.viewport(Ee.copy(G)),W.length>0&&_a(W,D,q),ge.length>0&&_a(ge,D,q),Le.length>0&&_a(Le,D,q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Wh(S,D,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const Ue=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new vi(1,1,{generateMipmaps:!0,type:Ue?bi:Dn,minFilter:fr,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const ge=w.state.transmissionRenderTarget[G.id],Le=G.viewport||Ee;ge.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);const _e=A.getRenderTarget(),we=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(j),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),kn&&Re.render(q);const qe=A.toneMapping;A.toneMapping=Ni;const ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),zt===!0&&J.setGlobalState(A.clippingPlanes,G),_a(S,q,G),Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let nt=0,Ft=D.length;nt<Ft;nt++){const Tt=D[nt],{object:wt,geometry:dn,material:Ie,group:vn}=Tt;if(Ie.side===ln&&wt.layers.test(G.layers)){const _t=Ie.side;Ie.side=gn,Ie.needsUpdate=!0,Xh(wt,q,G,dn,Ie,vn),Ie.side=_t,Ie.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge))}A.setRenderTarget(_e,we,Fe),A.setClearColor(j,Me),ot!==void 0&&(G.viewport=ot),A.toneMapping=qe}function _a(S,D,q){const G=D.isScene===!0?D.overrideMaterial:null;for(let W=0,ge=S.length;W<ge;W++){const Le=S[W],{object:_e,geometry:we,group:Fe}=Le;let qe=Le.material;qe.allowOverride===!0&&G!==null&&(qe=G),_e.layers.test(q.layers)&&Xh(_e,D,q,we,qe,Fe)}}function Xh(S,D,q,G,W,ge){z!==null&&W.isNodeMaterial&&z.setObject(S,W),S.onBeforeRender(A,D,q,G,W,ge),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(A,D,q,G,S,ge),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,A.renderBufferDirect(q,D,G,W,S,ge),W.side=Ts,W.needsUpdate=!0,A.renderBufferDirect(q,D,G,W,S,ge),W.side=ln):A.renderBufferDirect(q,D,G,W,S,ge),S.onAfterRender(A,D,q,G,W,ge)}function qh(S){let D=0;for(const q of S)q.texture!==null&&D++;return D}function wr(S,D,q){D.isScene!==!0&&(D=An);const G=He.get(S),W=w.state.lights,ge=w.state.shadowsArray,Le=W.state.version,_e=ee.getParameters(S,W.state,ge,D,q,w.state.lightProbeGridArray),we=ee.getProgramCacheKey(_e);let Fe=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;const qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=C.get(S.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",et),Fe=new Map,G.programs=Fe,G.programVariants=new Map);let ot=Fe.get(we);if(ot!==void 0){if(G.currentProgram===ot&&G.lightsStateVersion===Le)return Yh(S,_e),ot}else _e.uniforms=ee.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,q,_e),S.onBeforeCompile(_e,A),ot=ee.acquireProgram(_e,we),Fe.set(we,ot),G.uniforms=_e.uniforms;const Ue=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=J.uniform),Yh(S,_e),G.needsLights=H0(S),G.lightsStateVersion=Le,G.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=qh(w.state.lightProbeGridArray),G.currentProgram=ot,G.uniformsList=null,ot}function F0(S,D,q,G,W){const ge=He.get(S),Le=ge.currentProgram.id+","+G+","+W;let _e=ge.programVariants.get(Le);return _e===void 0?(_e=wr(S,D,q),ge.programVariants.set(Le,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=W),_e}function $h(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=xo.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Yh(S,D){const q=He.get(S);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function B0(S,D,q,G,W){D.isScene!==!0&&(D=An),Ye.resetTextureUnits();const ge=D.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,_e=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:lt.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=C.get(G.envMap||Le,we),qe=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ot=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,Ft=!!q.morphAttributes.color;let Tt=Ni;G.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Tt=A.toneMapping);const wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dn=wt!==void 0?wt.length:0,Ie=He.get(G),vn=w.state.lights;if(zt===!0&&(Nn===!0||S!==ie)){const Ct=S===ie&&G.id===Y;J.setState(G,S,Ct)}let _t=!1,us=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==vn.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==Fe||G.fog===!0&&Ie.fog!==ge||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==qe||Ie.vertexTangents!==ot||Ie.morphTargets!==Ue||Ie.morphNormals!==nt||Ie.morphColors!==Ft||Ie.morphTargetsCount!==dn||Ie.numLightProbeGrids!==qh(w.state.lightProbeGridArray)?_t=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==Tt)&&(us=!0):(_t=!0,Ie.__version=G.version);let un=Ie.currentProgram;(_t===!0||us===!0)&&(un=us===!0?F0(G,D,W,_e,Tt):wr(G,D,W),z&&G.isNodeMaterial&&z.onUpdateProgram(G,un,Ie));let xa=!1,Vi=!1,fs=!1;const dt=un.getUniforms(),nn=Ie.uniforms;if(pe.useProgram(un.program)&&(xa=!0,Vi=!0,fs=!0),G.id!==Y&&(Y=G.id,Vi=!0),xa||ie!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",S.projectionMatrix),dt.setValue(U,"viewMatrix",S.matrixWorldInverse);const Qt=dt.map.cameraPosition;Qt!==void 0&&Qt.setValue(U,qn.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),ie!==S&&(ie=S,Vi=!0,fs=!0)}if(Ie.needsLights&&(vn.state.sunShadowMap.length>0&&dt.setValue(U,"sunShadowMap",vn.state.sunShadowMap,Ye),vn.state.directionalShadowMap.length>0&&dt.setValue(U,"directionalShadowMap",vn.state.directionalShadowMap,Ye),vn.state.spotShadowMap.length>0&&dt.setValue(U,"spotShadowMap",vn.state.spotShadowMap,Ye),vn.state.pointShadowMap.length>0&&dt.setValue(U,"pointShadowMap",vn.state.pointShadowMap,Ye)),W.isSkinnedMesh){dt.setOptional(U,W,"bindMatrix"),dt.setOptional(U,W,"bindMatrixInverse");const Ct=W.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),dt.setValue(U,"boneTexture",Ct.boneTexture,Ye))}W.isBatchedMesh&&(dt.setOptional(U,W,"batchingTexture"),dt.setValue(U,"batchingTexture",W._matricesTexture,Ye),dt.setOptional(U,W,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",W._indirectTexture,Ye),dt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",W._colorsTexture,Ye));const Yn=q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&L.update(W,q,un),(Vi||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,dt.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(nn.envMapIntensity.value=D.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Yy()),Vi){if(dt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ie.needsLights&&G0(nn,fs),ge&&G.fog===!0&&he.refreshFogUniforms(nn,ge),he.refreshMaterialUniforms(nn,G,be,Be,w.state.transmissionRenderTarget[S.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Ct=b;let Qt=0;for(const oi of w.state.lightProbeGridArray)oi.texture!==null&&(Ct.textures[Qt]=oi.texture,Ct.min[Qt]=oi.boundingBox.min,Ct.max[Qt]=oi.boundingBox.max,Ct.resolution[Qt]=oi.resolution,Ct.intensity[Qt]=oi.intensity,Qt++);for(const oi in Ct)Ct[oi].length=Qt;nn.probesSH.value=Ct.textures,nn.probesMin.value=Ct.min,nn.probesMax.value=Ct.max,nn.probesResolution.value=Ct.resolution,nn.probesIntensity.value=Ct.intensity}xo.upload(U,$h(Ie),nn,Ye)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(xo.upload(U,$h(Ie),nn,Ye),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(U,"center",W.center),dt.setValue(U,"modelViewMatrix",W.modelViewMatrix),dt.setValue(U,"normalMatrix",W.normalMatrix),dt.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Ct=G.uniformsGroups;for(let Qt=0,oi=Ct.length;Qt<oi;Qt++){const Kh=Ct[Qt];ve.update(Kh,un),ve.bind(Kh,un)}}return un}function G0(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function H0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(S,D,q){const G=He.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),He.get(S.texture).__webglTexture=D,He.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){const q=He.get(S);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,q=0){ne=S,te=D,X=q;let G=null,W=!1,ge=!1;if(S){const _e=He.get(S);if(_e.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(U.FRAMEBUFFER,_e.__webglFramebuffer),Ee.copy(S.viewport),Ae.copy(S.scissor),rt=S.scissorTest,pe.viewport(Ee),pe.scissor(Ae),pe.setScissorTest(rt),Y=-1;return}else if(_e.__webglFramebuffer===void 0)Ye.setupRenderTarget(S);else if(_e.__hasExternalTextures)Ye.rebindTextures(S,He.get(S.texture).__webglTexture,He.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const qe=S.depthTexture;if(_e.__boundDepthTexture!==qe){if(qe!==null&&He.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(S)}}const we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);const Fe=He.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[D])?G=Fe[D][q]:G=Fe[D],W=!0):S.samples>0&&Ye.useMultisampledRTT(S)===!1?G=He.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?G=Fe[q]:G=Fe,Ee.copy(S.viewport),Ae.copy(S.scissor),rt=S.scissorTest}else Ee.copy(Ge).multiplyScalar(be).round(),Ae.copy(St).multiplyScalar(be).round(),rt=Lt;if(q!==0&&(G=N),pe.bindFramebuffer(U.FRAMEBUFFER,G)&&pe.drawBuffers(S,G),pe.viewport(Ee),pe.scissor(Ae),pe.setScissorTest(rt),W){const _e=He.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,_e.__webglTexture,q)}else if(ge){const _e=D;for(let we=0;we<S.textures.length;we++){const Fe=He.get(S.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,Fe.__webglTexture,q,_e)}}else if(S!==null&&q!==0){const _e=He.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,q)}Y=-1};function Zh(S){const D=He.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Nt.textureFormatReadable(S.format),D.__typeReadable=Nt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,q,G,W,ge,Le,_e=0){if(!(S&&S.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we){const Fe=pe.getBoundFramebuffer(U.READ_FRAMEBUFFER);pe.bindFramebuffer(U.READ_FRAMEBUFFER,we);try{const qe=S.textures[_e],ot=qe.format,Ue=qe.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e);const nt=Zh(qe);if(nt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-G&&q>=0&&q<=S.height-W&&U.readPixels(D,q,G,W,ce.convert(ot),ce.convert(Ue),ge)}finally{pe.bindFramebuffer(U.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,D,q,G,W,ge,Le,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we)if(D>=0&&D<=S.width-G&&q>=0&&q<=S.height-W){const Fe=pe.getBoundFramebuffer(U.READ_FRAMEBUFFER);pe.bindFramebuffer(U.READ_FRAMEBUFFER,we);const qe=S.textures[_e],ot=qe.format,Ue=qe.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e);const nt=Zh(qe);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ft),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(D,q,G,W,ce.convert(ot),ce.convert(Ue),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(U.READ_FRAMEBUFFER,Fe);const Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await km(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ft),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ft),U.deleteSync(Tt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,q=0){const G=Math.pow(2,-q),W=Math.floor(S.image.width*G),ge=Math.floor(S.image.height*G),Le=D!==null?D.x:0,_e=D!==null?D.y:0;Ye.setTexture2D(S,0),pe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Le,_e,W,ge),pe.unbindTexture()},this.copyTextureToTexture=function(S,D,q=null,G=null,W=0,ge=0){let Le,_e,we,Fe,qe,ot,Ue,nt,Ft;const Tt=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(q!==null)Le=q.max.x-q.min.x,_e=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,qe=q.min.y,ot=q.isBox3?q.min.z:0;else{const dt=Math.pow(2,-W);Le=Math.floor(S.width*dt),_e=Math.floor(S.height*dt),S.isDataArrayTexture?we=Tt.depth:S.isData3DTexture?we=Math.floor(Tt.depth*dt):we=1,Fe=0,qe=0,ot=0}G!==null?(Ue=G.x,nt=G.y,Ft=G.z):(Ue=0,nt=0,Ft=0);const wt=ce.convert(D.format),dn=ce.convert(D.type);let Ie;D.isData3DTexture?(Ye.setTexture3D(D,0),Ie=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ye.setTexture2DArray(D,0),Ie=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(D,0),Ie=U.TEXTURE_2D),pe.activeTexture(U.TEXTURE0),pe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),pe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pe.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const vn=pe.getParameter(U.UNPACK_ROW_LENGTH),_t=pe.getParameter(U.UNPACK_IMAGE_HEIGHT),us=pe.getParameter(U.UNPACK_SKIP_PIXELS),un=pe.getParameter(U.UNPACK_SKIP_ROWS),xa=pe.getParameter(U.UNPACK_SKIP_IMAGES);pe.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),pe.pixelStorei(U.UNPACK_SKIP_ROWS,qe),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,ot);const Vi=S.isDataArrayTexture||S.isData3DTexture,fs=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){const dt=He.get(S),nn=He.get(D),Yn=He.get(dt.__renderTarget),Ct=He.get(nn.__renderTarget);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Yn.__webglFramebuffer),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Qt=0;Qt<we;Qt++)Vi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(S).__webglTexture,W,ot+Qt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(D).__webglTexture,ge,Ft+Qt)),U.blitFramebuffer(Fe,qe,Fe+Le,qe+_e,Ue,nt,Ue+Le,nt+_e,U.DEPTH_BUFFER_BIT,U.NEAREST);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||He.has(S)){const dt=He.get(S),nn=He.get(D);pe.bindFramebuffer(U.READ_FRAMEBUFFER,V),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Yn=0;Yn<we;Yn++)Vi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,W,ot+Yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,W),fs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,ge,Ft+Yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,ge),W!==0?U.blitFramebuffer(Fe,qe,Fe+Le,qe+_e,Ue,nt,Ue+Le,nt+_e,U.COLOR_BUFFER_BIT,U.NEAREST):fs?U.copyTexSubImage3D(Ie,ge,Ue,nt,Ft+Yn,Fe,qe,Le,_e):U.copyTexSubImage2D(Ie,ge,Ue,nt,Fe,qe,Le,_e);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ie,ge,Ue,nt,Ft,Le,_e,we,wt,dn,Tt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,ge,Ue,nt,Ft,Tt.width,Tt.height,we,wt,Tt.data):U.texSubImage3D(Ie,ge,Ue,nt,Ft,Le,_e,we,wt,dn,Tt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,Ue,nt,Le,_e,wt,dn,Tt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,Ue,nt,Tt.width,Tt.height,wt,Tt.data):U.texSubImage2D(U.TEXTURE_2D,ge,Ue,nt,Le,_e,wt,dn,Tt);pe.pixelStorei(U.UNPACK_ROW_LENGTH,vn),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,us),pe.pixelStorei(U.UNPACK_SKIP_ROWS,un),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,xa),ge===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ie),pe.unbindTexture()},this.initRenderTarget=function(S){He.get(S).__webglFramebuffer===void 0&&Ye.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ye.setTextureCube(S,0):S.isData3DTexture?Ye.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ye.setTexture2DArray(S,0):Ye.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){te=0,X=0,ne=null,pe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const zr=new R;function Bn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;zr.copy(e),zr[n]=0,zr.normalize();const l=.5*a/(a+o),h=1-zr.angleTo(i)/c;return Math.sign(zr[t])===1?h*l:o/(a+o)+l+l*(1-h)}class Gi extends F{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new R,l=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new R,p=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[g+0]=h.x*Math.sign(c.x)+l.x*r,d[g+1]=h.y*Math.sign(c.y)+l.y*r,d[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[v+0]=Bn(x,l,"z","y",r,n),f[v+1]=1-Bn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Bn(x,l,"z","y",r,n),f[v+1]=1-Bn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-Bn(x,l,"x","z",r,e),f[v+1]=Bn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Bn(x,l,"x","z",r,e),f[v+1]=1-Bn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Bn(x,l,"x","y",r,e),f[v+1]=1-Bn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=Bn(x,l,"x","y",r,e),f[v+1]=1-Bn(x,l,"y","x",r,t);break}}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.segments,e.radius)}}function sn(i,e){const t=i.replace("#",""),n=Number.parseInt(t,16),s=Math.max(0,Math.min(255,(n>>16&255)+e)),r=Math.max(0,Math.min(255,(n>>8&255)+e)),a=Math.max(0,Math.min(255,(n&255)+e));return`rgb(${s}, ${r}, ${a})`}function Ky(i,e=4){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.fillStyle=i,s.fillRect(0,0,128,128);const r=128/e,a=r*.28;for(let c=0;c<e;c++)for(let l=0;l<e;l++){const h=l*r+r/2,d=c*r+r/2;s.beginPath(),s.fillStyle=sn(i,-28),s.arc(h+1.2,d+1.6,a,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=sn(i,26),s.arc(h-.6,d-.8,a*.72,0,Math.PI*2),s.fill(),s.beginPath(),s.fillStyle=sn(i,8),s.arc(h,d,a*.42,0,Math.PI*2),s.fill()}const o=new cs(n);return o.wrapS=ri,o.wrapT=ri,o.colorSpace=Ht,o.anisotropy=4,o}const fu=new Map,pu=new Map,mu=new Map;function Jo(i){const e=new cs(i);return e.colorSpace=Ht,e.anisotropy=8,e.wrapS=ei,e.wrapT=ei,e}function Ln(i,e,t,n,s){i.fillStyle="#111111",i.beginPath(),i.ellipse(e,t,n,s,0,0,Math.PI*2),i.fill()}function Jy(i="smile"){const e=fu.get(i);if(e)return e;const t=document.createElement("canvas");t.width=1024,t.height=1024;const n=t.getContext("2d");if(!n)throw new Error("Canvas unsupported");switch(n.clearRect(0,0,1024,1024),n.scale(2,2),n.lineCap="round",n.lineJoin="round",i){case"smile":Ln(n,198,196,12,26),Ln(n,314,196,12,26),n.strokeStyle="#111111",n.lineWidth=13,n.beginPath(),n.moveTo(198,292),n.quadraticCurveTo(256,352,314,292),n.stroke();break;case"checkit":n.strokeStyle="#111111",n.lineWidth=14,n.beginPath(),n.moveTo(150,168),n.lineTo(214,186),n.stroke(),Ln(n,186,214,18,34),Ln(n,326,214,18,34),n.lineWidth=16,n.beginPath(),n.arc(268,276,58,.12*Math.PI,.72*Math.PI),n.stroke();break;case"chill":n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(146,176),n.lineTo(214,196),n.moveTo(366,176),n.lineTo(298,196),n.stroke(),Ln(n,180,220,24,34),Ln(n,332,220,24,34),n.lineWidth=18,n.beginPath(),n.arc(256,268,62,.2*Math.PI,.8*Math.PI),n.stroke();break;case"winning":Ln(n,178,200,24,42),Ln(n,334,200,24,42),n.fillStyle="#111111",n.beginPath(),n.moveTo(168,292),n.quadraticCurveTo(256,392,344,292),n.closePath(),n.fill(),n.fillStyle="#ffffff",n.fillRect(188,292,136,22);break;case"superhappy":Ln(n,176,204,28,46),Ln(n,336,204,28,46),n.strokeStyle="#111111",n.lineWidth=22,n.beginPath(),n.arc(256,246,100,.14*Math.PI,.86*Math.PI),n.stroke();break;case"tongue":Ln(n,178,208,26,46),n.strokeStyle="#111111",n.lineWidth=16,n.beginPath(),n.moveTo(306,214),n.quadraticCurveTo(334,192,362,214),n.stroke(),n.lineWidth=18,n.beginPath(),n.arc(250,262,70,.18*Math.PI,.82*Math.PI),n.stroke(),n.fillStyle="#e53935",n.beginPath(),n.ellipse(292,332,24,38,.15,0,Math.PI*2),n.fill();break;case"shades":n.fillStyle="#111111",n.beginPath(),n.ellipse(176,214,58,34,0,0,Math.PI*2),n.ellipse(336,214,58,34,0,0,Math.PI*2),n.fill(),n.fillRect(230,204,52,14),n.strokeStyle="#111111",n.lineWidth=18,n.beginPath(),n.arc(256,268,68,.2*Math.PI,.8*Math.PI),n.stroke();break;case"angry":case"furious":case"rage":if(n.strokeStyle="#111111",n.lineWidth=i==="angry"?18:24,n.beginPath(),n.moveTo(124,156),n.lineTo(222,206),n.moveTo(388,156),n.lineTo(290,206),n.stroke(),Ln(n,184,232,24,32),Ln(n,328,232,24,32),i==="furious"){n.fillStyle="#111111",n.fillRect(184,318,144,28),n.fillStyle="#ffffff";for(let r=0;r<5;r++)n.fillRect(192+r*28,318,16,28)}else n.strokeStyle="#111111",n.lineWidth=20,n.beginPath(),n.arc(256,372,70,1.18*Math.PI,1.82*Math.PI),n.stroke(),i==="rage"&&(n.fillStyle="#111111",n.beginPath(),n.ellipse(256,338,46,32,0,0,Math.PI*2),n.fill());break;default:{const r=i;throw new Error(`Unhandled face ${r}`)}}const s=Jo(t);return fu.set(i,s),s}function cn(i){return`#${i.toString(16).padStart(6,"0")}`}function Qy(i,e){const t=cn(e);i.fillStyle=t,i.fillRect(0,0,512,512);for(let s=0;s<512;s+=3)for(let r=0;r<512;r+=3){const a=(r*11+s*19)%21-10;i.fillStyle=sn(t,a),i.fillRect(r,s,3,3)}i.fillStyle="rgba(36, 72, 109, 0.18)";for(let s=0;s<80;s++){const r=s*47%512,a=s*83%512;i.fillRect(r,a,5,3)}const n=i.createLinearGradient(0,0,512,512);n.addColorStop(0,"rgba(255,255,255,0.08)"),n.addColorStop(.55,"rgba(0,0,0,0.05)"),n.addColorStop(1,"rgba(20,40,70,0.12)"),i.fillStyle=n,i.fillRect(0,0,512,512)}function jy(){const i=document.createElement("canvas");i.width=1024,i.height=1024;const e=i.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.clearRect(0,0,1024,1024),e.scale(2,2),e.save(),e.translate(256,236),e.rotate(-.72),e.scale(1.42,1.42),e.fillStyle="#b56a22",e.beginPath(),e.moveTo(-18,-168),e.quadraticCurveTo(78,-150,92,-78),e.lineTo(18,150),e.quadraticCurveTo(-8,168,-36,142),e.lineTo(-78,-70),e.quadraticCurveTo(-86,-148,-18,-168),e.closePath(),e.fill(),e.fillStyle="#d4922e",e.beginPath(),e.moveTo(-8,-148),e.quadraticCurveTo(62,-132,72,-74),e.lineTo(10,128),e.quadraticCurveTo(-6,140,-24,118),e.lineTo(-58,-62),e.quadraticCurveTo(-64,-130,-8,-148),e.closePath(),e.fill(),e.fillStyle="#f2cc62",e.beginPath(),e.moveTo(-4,-118),e.quadraticCurveTo(48,-104,54,-58),e.lineTo(6,108),e.quadraticCurveTo(-4,116,-16,98),e.lineTo(-42,-48),e.quadraticCurveTo(-46,-104,-4,-118),e.closePath(),e.fill(),e.fillStyle="#c62828";const t=[[8,-62,16],[-18,-18,14],[16,8,15],[-8,42,13],[10,72,12]];e.fillStyle="#6aa84f";for(const[n,s]of[[-6,-36],[12,-8],[-14,22],[4,54]])e.beginPath(),e.ellipse(n,s,3.2,2.2,.4,0,Math.PI*2),e.fill();e.fillStyle="#c62828";for(const[n,s,r]of t)e.beginPath(),e.ellipse(n,s,r,r*.82,.3,0,Math.PI*2),e.fill();return e.restore(),e.fillStyle="#f0c14a",e.beginPath(),e.moveTo(168,318),e.quadraticCurveTo(150,372,176,404),e.quadraticCurveTo(196,368,188,322),e.closePath(),e.fill(),e.beginPath(),e.moveTo(214,338),e.quadraticCurveTo(206,392,232,424),e.quadraticCurveTo(248,384,236,340),e.closePath(),e.fill(),e.beginPath(),e.moveTo(252,328),e.quadraticCurveTo(258,378,244,408),e.quadraticCurveTo(232,372,238,330),e.closePath(),e.fill(),Jo(i)}function e2(i,e,t,n,s){i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+r*Math.PI/5,o=r%2===0?n:s,c=e+Math.cos(a)*o,l=t+Math.sin(a)*o;r===0?i.moveTo(c,l):i.lineTo(c,l)}i.closePath(),i.fill()}function t2(i,e,t){const n=`${i}:${e}:${t}`,s=pu.get(n);if(s)return s;const r=document.createElement("canvas");r.width=1024,r.height=1024;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");a.scale(2,2),a.fillStyle=cn(e),a.fillRect(0,0,512,512);const o=cn(t);switch(i){case"tee":a.fillStyle=o,a.fillRect(0,0,512,54),a.beginPath(),a.moveTo(176,54),a.quadraticCurveTo(256,118,336,54),a.lineTo(336,78),a.quadraticCurveTo(256,142,176,78),a.closePath(),a.fill(),a.fillRect(0,468,512,44);break;case"hoodie":a.fillStyle=sn(cn(e),-18),a.beginPath(),a.moveTo(150,0),a.quadraticCurveTo(256,150,362,0),a.lineTo(362,70),a.quadraticCurveTo(256,188,150,70),a.closePath(),a.fill(),a.strokeStyle=o,a.lineWidth=10,a.beginPath(),a.moveTo(214,78),a.lineTo(206,168),a.moveTo(298,78),a.lineTo(306,168),a.stroke(),a.fillStyle=o,a.beginPath(),a.arc(206,176,10,0,Math.PI*2),a.arc(306,176,10,0,Math.PI*2),a.fill(),a.fillStyle="rgba(0,0,0,0.2)",a.fillRect(118,318,276,118),a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=8,a.strokeRect(118,318,276,118);break;case"denim":case"bacon":{const l=i==="bacon"?"#4a4f57":cn(e);a.fillStyle=l,a.fillRect(0,0,512,512),a.fillStyle=i==="bacon"?"#6d7c88":"#f5f5f5",a.fillRect(188,64,136,372),i==="bacon"&&(a.fillStyle="#d7dee4",a.beginPath(),a.ellipse(256,210,46,28,0,0,Math.PI*2),a.fill(),a.fillRect(214,206,84,10),a.fillStyle="#2f3a42",a.fillRect(236,188,40,8)),a.fillStyle=i==="bacon"?"#3d424a":sn(cn(e),-24),a.fillRect(0,0,180,512),a.fillRect(332,0,180,512),a.fillStyle=i==="bacon"?"#5c6570":o,a.fillRect(164,0,28,512),a.fillRect(320,0,28,512),a.fillStyle="#cfd8dc";for(let h=108;h<420;h+=62)a.beginPath(),a.arc(178,h,8,0,Math.PI*2),a.arc(334,h,8,0,Math.PI*2),a.fill();a.fillStyle=i==="bacon"?"#2f3338":sn(cn(e),-36),a.fillRect(0,0,512,42);break}case"varsity":a.fillStyle=o,a.fillRect(0,0,92,512),a.fillRect(420,0,92,512),a.fillRect(0,0,512,62),a.fillStyle="#fffde7",a.font="bold 148px sans-serif",a.textAlign="center",a.fillText("P",256,310),a.fillStyle="rgba(255,255,255,0.2)",a.fillRect(92,468,328,18);break;case"flannel":a.fillStyle=o;for(let l=0;l<512;l+=64)a.fillRect(l,0,22,512);for(let l=0;l<512;l+=64)a.fillRect(0,l,512,22);a.fillStyle="rgba(0,0,0,0.18)";for(let l=32;l<512;l+=64)a.fillRect(l,0,10,512);for(let l=32;l<512;l+=64)a.fillRect(0,l,512,10);a.fillStyle=sn(cn(e),-30),a.fillRect(0,0,512,50);break;case"graphic":a.fillStyle=o,a.fillRect(0,0,512,50),e2(a,256,236,92,40),a.fillStyle="#fffde7",a.font="bold 54px sans-serif",a.textAlign="center",a.fillText("PARK",256,400),a.fillStyle=o,a.fillRect(0,468,512,44);break;case"pizza":{Qy(a,e),a.fillStyle=o,a.fillRect(0,0,512,62),a.fillStyle=sn(o,18);for(let l=10;l<512;l+=22)a.fillRect(l,8,8,46);a.fillStyle=sn(cn(e),-28),a.fillRect(0,430,512,82),a.fillStyle=sn(o,-8),a.fillRect(0,438,512,16),a.fillRect(0,468,512,16),a.fillRect(0,496,512,16);break}case"track":a.fillStyle=cn(e),a.fillRect(0,0,512,512),a.fillStyle=o,a.fillRect(0,0,512,54),a.fillRect(118,0,36,512),a.fillRect(358,0,36,512),a.fillStyle="#ffffff",a.fillRect(236,70,40,360),a.fillStyle=sn(cn(e),-28),a.fillRect(0,454,512,58);break;default:{const l=i;throw new Error(`Unhandled outfit ${l}`)}}const c=Jo(r);return pu.set(n,c),c}function n2(i,e,t=16119285){const n=`${i}:${e}:${t}`,s=mu.get(n);if(s)return s;const r=document.createElement("canvas");r.width=1024,r.height=1024;const a=r.getContext("2d");if(!a)throw new Error("Canvas unsupported");if(a.scale(2,2),a.fillStyle=cn(e),a.fillRect(0,0,512,512),i==="jeans"){for(let c=0;c<512;c+=3)for(let l=0;l<512;l+=3){const h=(l*13+c*29)%17-8;a.fillStyle=sn(cn(e),h),a.fillRect(l,c,3,3)}a.strokeStyle="rgba(210,216,222,0.16)",a.lineWidth=1.4;for(let c=6;c<512;c+=7)a.beginPath(),a.moveTo(c,0),a.lineTo(c+8,512),a.stroke();a.fillStyle="rgba(168,176,184,0.28)",a.fillRect(0,168,512,10),a.fillRect(0,312,512,12),a.fillStyle="rgba(18,20,24,0.42)",a.fillRect(0,448,512,64),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,456,512,8)}else a.fillStyle=sn(cn(e),-28),a.fillRect(0,0,512,58),a.fillStyle="#ffd54f",a.fillRect(236,16,40,26);if(a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=6,i==="khaki"){for(let c=78;c<430;c+=28)a.beginPath(),a.moveTo(0,c),a.lineTo(512,c+16),a.stroke();a.strokeStyle="rgba(0,0,0,0.28)",a.lineWidth=8,a.strokeRect(78,92,110,86),a.strokeRect(324,92,110,86),a.beginPath(),a.moveTo(256,58),a.lineTo(256,430),a.stroke(),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,250,512,18)}else i==="shorts"||i==="cargo"?(a.fillStyle=sn(cn(e),16),a.fillRect(0,300,512,70),a.strokeStyle="rgba(0,0,0,0.22)",a.lineWidth=8,a.strokeRect(86,96,104,78),a.strokeRect(322,96,104,78),i==="cargo"&&(a.strokeRect(70,210,120,90),a.strokeRect(322,210,120,90))):i==="joggers"&&(a.fillStyle=sn(cn(e),-18),a.fillRect(0,430,512,40),a.fillStyle="rgba(255,255,255,0.16)",a.fillRect(36,70,18,360),a.fillRect(458,70,18,360));a.fillStyle=sn(cn(e),-34),a.fillRect(0,468,512,44);const o=Jo(r);return mu.set(n,o),o}function i2(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");if(!e)throw new Error("Canvas unsupported");for(let n=0;n<8;n++)for(let s=0;s<8;s++)e.fillStyle=(s+n)%2===0?"#f7f3ea":"#243040",e.fillRect(s*16,n*16,16,16),e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(s*16+2,n*16+2,12,3);const t=new cs(i);return t.wrapS=ri,t.wrapT=ri,t.repeat.set(4,4),t.colorSpace=Ht,t.anisotropy=4,t}function ga(i,e=1,t=1){const n=new cs(i);return n.wrapS=ri,n.wrapT=ri,n.repeat.set(e,t),n.colorSpace=Ht,n.anisotropy=4,n}function s2(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.fillStyle="#43a047",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)t.fillStyle=n%32===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(0,n,256,8);for(let n=0;n<900;n++){const s=n*47%256,r=n*91%256;t.fillStyle=n%3===0?"rgba(129, 199, 84, 0.55)":"rgba(27, 94, 32, 0.35)",t.fillRect(s,r,2,3)}return ga(e,28,28)}function bp(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Canvas unsupported");t.fillStyle="#cbb892",t.fillRect(0,0,256,256);const n=32;for(let s=0;s<256;s+=n)for(let r=0;r<256;r+=n){const a=(r+s)/n%2===0?10:-8;t.fillStyle=sn("#d7c4a0",a),t.fillRect(r+2,s+2,n-4,n-4),t.fillStyle="rgba(255,255,255,0.16)",t.fillRect(r+4,s+4,n-10,3)}t.strokeStyle="rgba(120, 96, 64, 0.35)",t.lineWidth=2;for(let s=0;s<=256;s+=n)t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(256,s),t.stroke();return ga(e,1,1)}function da(){const i=document.createElement("canvas");i.width=256,i.height=128;const e=i.getContext("2d");if(!e)throw new Error("Canvas unsupported");for(let t=0;t<128;t+=16){e.fillStyle=t%32===0?"#a67c52":"#8d623c",e.fillRect(0,t,256,15),e.fillStyle="rgba(255, 236, 200, 0.18)",e.fillRect(0,t+2,256,2),e.fillStyle="rgba(62, 39, 22, 0.28)",e.fillRect(0,t+14,256,2);for(let n=12;n<256;n+=48)e.fillStyle="rgba(90, 52, 28, 0.18)",e.fillRect(n,t+4,18,6)}return ga(i,2,2)}function Is(i="#e53935",e="#fff8e1"){const t=document.createElement("canvas");t.width=128,t.height=64;const n=t.getContext("2d");if(!n)throw new Error("Canvas unsupported");for(let s=0;s<128;s+=16)n.fillStyle=s/16%2===0?i:e,n.fillRect(s,0,16,64);return n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,128,8),ga(t,2,1)}function wp(i="#f6c445"){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");if(!t)throw new Error("Canvas unsupported");return t.fillStyle=i,t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.28)",t.lineWidth=6,t.beginPath(),t.arc(64,64,46,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(120, 40, 20, 0.22)",t.lineWidth=3,t.beginPath(),t.arc(64,64,28,0,Math.PI*2),t.stroke(),ga(e,1,1)}function r2(){const i=document.createElement("canvas");i.width=128,i.height=64;const e=i.getContext("2d");if(!e)throw new Error("Canvas unsupported");e.fillStyle="#3a3f46",e.fillRect(0,0,128,64),e.fillStyle="#f2c14e";for(let n=0;n<128;n+=32)e.beginPath(),e.moveTo(n+6,18),e.lineTo(n+22,32),e.lineTo(n+6,46),e.closePath(),e.fill();const t=new cs(i);return t.wrapS=ri,t.wrapT=ri,t.repeat.set(4,1),t.colorSpace=Ht,t}function a2(i,e){const t=document.createElement("canvas");t.width=512,t.height=160;const n=t.getContext("2d");if(!n)throw new Error("Canvas unsupported");n.clearRect(0,0,512,160),n.font="900 78px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=14,n.strokeStyle="rgba(18, 22, 28, 0.88)",n.strokeText(i,256,84,480),n.fillStyle=e,n.fillText(i,256,84,480);const s=new cs(t);s.colorSpace=Ht;const r=new ma({map:s,transparent:!0,depthWrite:!1}),a=new mh(r);return a.scale.set(4.2,1.3,1),a}function Yt(i,e,t="rgba(12, 18, 28, 0.72)"){const n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");if(!s)throw new Error("Canvas unsupported");s.clearRect(0,0,512,128),s.fillStyle=t,Qi(s,16,24,480,80,28),s.fill(),s.strokeStyle="rgba(255,255,255,0.38)",s.lineWidth=4,Qi(s,16,24,480,80,28),s.stroke(),s.fillStyle=e,s.font="bold 42px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,66,450);const r=new cs(n);r.colorSpace=Ht;const a=new ma({map:r,transparent:!0,depthWrite:!1}),o=new mh(a);return o.scale.set(6.4,1.6,1),o.userData.canvas=n,o.userData.texture=r,o}function o2(i,e,t,n){const s=document.createElement("canvas");s.width=512,s.height=160;const r=new cs(s);r.colorSpace=Ht;const a=new ma({map:r,transparent:!0,depthWrite:!1}),o=new mh(a);return o.scale.set(n?3.8:3.2,n?1.2:1.02,1),o.userData.canvas=s,o.userData.texture=r,Ep(o,i,e,t,n),o}function Ep(i,e,t,n,s){const r=i.userData.canvas,a=i.userData.texture;if(!r||!a)return;const o=r.getContext("2d");if(!o)return;o.clearRect(0,0,r.width,r.height),o.fillStyle=s?"rgba(40, 8, 16, 0.82)":"rgba(12, 18, 28, 0.78)",Qi(o,18,12,476,136,26),o.fill(),o.strokeStyle=s?"rgba(255, 82, 82, 0.7)":"rgba(255,255,255,0.38)",o.lineWidth=4,Qi(o,18,12,476,136,26),o.stroke(),o.fillStyle=s?"#ffe082":"#ffffff",o.font="bold 40px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(e,256,52,440);const c=Math.max(0,Math.min(1,t/Math.max(1,n)));o.fillStyle="rgba(0,0,0,0.45)",Qi(o,56,88,400,36,16),o.fill(),o.fillStyle=c>.45?"#69f0ae":c>.2?"#ffd54f":"#ff5252",Qi(o,56,88,Math.max(18,400*c),36,16),o.fill(),a.needsUpdate=!0}function Uc(i,e,t,n="rgba(12, 18, 28, 0.72)"){const s=i.userData.canvas,r=i.userData.texture;if(!s||!r)return;const a=s.getContext("2d");a&&(a.clearRect(0,0,s.width,s.height),a.fillStyle=n,Qi(a,16,24,480,80,28),a.fill(),a.strokeStyle="rgba(255,255,255,0.38)",a.lineWidth=4,Qi(a,16,24,480,80,28),a.stroke(),a.fillStyle=t,a.font="bold 42px Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,256,66,450),r.needsUpdate=!0)}function Qi(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}const Tp="tpt_avatar_v5",Yi={shirt:"pizza",pants:"dark",shoes:"tan",skin:"classic",hair:"none",face:"smile"},Eh=[{id:"pizza",name:"Pizza Sweatshirt",swatch:"#3a6998"},{id:"hoodie",name:"Black Hoodie",swatch:"#212121"},{id:"varsity",name:"Red Varsity Jacket",swatch:"#c62828"},{id:"vip",name:"Park VIP Tee",swatch:"#1b5e20"},{id:"denim",name:"Denim Jacket",swatch:"#1565c0"},{id:"flannel",name:"Green Flannel",swatch:"#2e7d32"},{id:"track",name:"Neon Track Jacket",swatch:"#00c853"},{id:"classic",name:"Classic Roblox Blue Torso",swatch:"#0d69ac"}],Th=[{id:"dark",name:"Dark Jeans",swatch:"#2b3036"},{id:"blue",name:"Blue Denim",swatch:"#1e4d8c"},{id:"joggers",name:"Black Joggers",swatch:"#212121"},{id:"khaki",name:"Khaki Pants",swatch:"#c2b280"},{id:"cargo",name:"Cargo Shorts",swatch:"#6d6a4f"},{id:"classic",name:"Classic Roblox Green Legs",swatch:"#4b974b"}],Ch=[{id:"tan",name:"Tan Sneakers",swatch:"#8f5d2e"},{id:"red",name:"Red High-Tops",swatch:"#c62828"},{id:"white",name:"White Sneakers",swatch:"#f4f1ea"},{id:"black",name:"Black Kicks",swatch:"#212121"},{id:"blue",name:"Blue Runners",swatch:"#1565c0"}],Ah=[{id:"classic",name:"Classic Light",swatch:"#c8ccd0"},{id:"fair",name:"Fair",swatch:"#f3d7c4"},{id:"warm",name:"Warm Tan",swatch:"#e0b089"},{id:"medium",name:"Medium",swatch:"#c68642"},{id:"deep",name:"Deep Brown",swatch:"#6d4c41"},{id:"yellow",name:"Classic Yellow",swatch:"#f5cd30"}],Rh=[{id:"none",name:"None (Classic)"},{id:"bacon",name:"Bacon Hair",swatch:"#3b2414"},{id:"spiky",name:"Spiky Hair",swatch:"#1a1a1a"},{id:"ponytail",name:"Ponytail",swatch:"#f6d365"},{id:"curly",name:"Curly Afro",swatch:"#1a1a1a"},{id:"cap",name:"Red Cap",swatch:"#c62828"},{id:"crown",name:"Crown",swatch:"#ffd54f"}],Ph=[{id:"smile",name:"Classic Smile"},{id:"checkit",name:"Check It"},{id:"chill",name:"Chill"},{id:"winning",name:"Winning Smile"},{id:"shades",name:"Cool Shades"}],gu={pizza:{shirt:3828120,outfit:"pizza",accent:2377837,arms:"shirt"},hoodie:{shirt:2171169,outfit:"hoodie",accent:4342338,arms:"shirt"},varsity:{shirt:12986408,outfit:"varsity",accent:16775393,arms:"shirt"},vip:{shirt:1793568,outfit:"graphic",accent:16766287,arms:"shirt"},denim:{shirt:1402304,outfit:"denim",accent:9489145,arms:"shirt"},flannel:{shirt:3046706,outfit:"flannel",accent:1793568,arms:"shirt"},track:{shirt:51283,outfit:"track",accent:16771584,arms:"shirt"},classic:{shirt:879020,outfit:"tee",accent:879020,arms:"skin"}},_u={dark:{pants:2830390,pantsStyle:"jeans"},blue:{pants:1985932,pantsStyle:"jeans"},joggers:{pants:2171169,pantsStyle:"joggers"},khaki:{pants:12759680,pantsStyle:"khaki"},cargo:{pants:7170639,pantsStyle:"cargo"},classic:{pants:4953931,pantsStyle:"classic"}},xu={classic:13159632,fair:15980484,warm:14725257,medium:13010498,deep:7162945,yellow:16108848};function c2(i){return new Set(i.map(e=>e.id))}function tr(i,e,t){return typeof i=="string"&&c2(e).has(i)?i:t}function to(i){const e=gu[i.shirt]??gu.pizza,t=_u[i.pants]??_u.dark,n=i.hair,s=n==="cap"?"cap":n==="crown"?"crown":"none",r=n==="bacon"||n==="spiky"||n==="ponytail"||n==="curly"?n:"none",a=i.face==="checkit"||i.face==="chill"||i.face==="winning"||i.face==="shades"?i.face:"smile",o=i.shoes==="red"||i.shoes==="white"||i.shoes==="black"||i.shoes==="blue"?i.shoes:"tan";return{...e,...t,skin:xu[i.skin]??xu.classic,face:!0,faceStyle:a,hair:r,hairColor:n==="ponytail"?16175973:n==="bacon"?3875860:1710618,accessory:s,shoeStyle:o,shoe:o==="tan"?9395502:16119285}}function l2(){try{const i=localStorage.getItem(Tp);if(!i)return{...Yi};const e=JSON.parse(i);return{shirt:tr(e.shirt,Eh,Yi.shirt),pants:tr(e.pants,Th,Yi.pants),shoes:tr(e.shoes,Ch,Yi.shoes),skin:tr(e.skin,Ah,Yi.skin),hair:tr(e.hair,Rh,Yi.hair),face:tr(e.face,Ph,Yi.face)}}catch{return{...Yi}}}function h2(i){try{localStorage.setItem(Tp,JSON.stringify(i))}catch{}}function d2(i){switch(i){case"shirt":return Eh;case"pants":return Th;case"shoes":return Ch;case"skin":return Ah;case"hair":return Rh;case"face":return Ph;default:{const e=i;throw new Error(`Unhandled outfit part ${e}`)}}}function P(i,e={}){return new ii({color:i,roughness:.28,metalness:.06,clearcoat:.78,clearcoatRoughness:.16,envMapIntensity:1.2,...e})}function bt(i,e={}){return new ii({color:i,roughness:.35,metalness:.02,clearcoat:.18,clearcoatRoughness:.42,envMapIntensity:.85,...e})}function gt(i,e={}){return P(i,{roughness:.2,metalness:.86,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.35,...e})}function yi(i,e={}){return P(i,{roughness:.9,metalness:.02,clearcoat:.04,clearcoatRoughness:.8,envMapIntensity:.35,...e})}function no(i){const e=Array.isArray(i)?i[0]:i;return e instanceof ii?e:null}const hn=1.18,Gn=hn*2,rn=hn*2,jn=hn,ze=hn,ct=hn*2,u2=hn*.07,Cp=ct+rn+hn*.08+hn*1.14,En=Cp-ct-rn,si=En/2.12,f2=Cp-En*.5,vu=-Math.PI/2,p2=32;let Fr=null,yu=null,Su=null,Mu=null,bu=null,wu=null;function ea(i,e=p2){const t=[],n=[],s=[];for(let o=0;o<i.length;o++){const c=i[o],l=o/(i.length-1);for(let h=0;h<=e;h++){const d=h/e,u=d*Math.PI*2,f=Math.cos(u),m=Math.sin(u),x=2/c.power,p=Math.sign(f)*Math.pow(Math.abs(f),x)*c.rx,g=Math.sign(m)*Math.pow(Math.abs(m),x)*c.rz;t.push(p,c.y,g),n.push(d,l)}}const r=e+1;for(let o=0;o<i.length-1;o++)for(let c=0;c<e;c++){const l=o*r+c,h=l+r;s.push(l,h,l+1,h,h+1,l+1)}const a=new Pt;return a.setAttribute("position",new st(t,3)),a.setAttribute("uv",new st(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function m2(){if(Fr)return Fr;const i=si,e=En*.5;return Fr=new yh([new de(.001,-e),new de(i*.42,-e),new de(i*.78,-e+En*.06),new de(i*.96,-e+En*.16),new de(i,-e+En*.28),new de(i*1.01,0),new de(i,e-En*.26),new de(i*.94,e-En*.14),new de(i*.72,e-En*.05),new de(i*.38,e-En*.012),new de(.001,e)],32),Fr.computeVertexNormals(),Fr}function g2(i){switch(i){case"torso":return yu??(yu=ea([{y:-rn*.5,rx:Gn*.4,rz:jn*.42,power:2.8},{y:-rn*.36,rx:Gn*.44,rz:jn*.48,power:3},{y:-rn*.08,rx:Gn*.48,rz:jn*.52,power:3.1},{y:rn*.16,rx:Gn*.52,rz:jn*.54,power:3},{y:rn*.34,rx:Gn*.54,rz:jn*.52,power:2.8},{y:rn*.44,rx:Gn*.46,rz:jn*.42,power:2.6},{y:rn*.5,rx:Gn*.26,rz:jn*.28,power:2.2}])),yu;case"arm":return Su??(Su=ea([{y:-ct*.5,rx:ze*.32,rz:ze*.3,power:2.3},{y:-ct*.38,rx:ze*.36,rz:ze*.34,power:2.4},{y:-ct*.08,rx:ze*.4,rz:ze*.38,power:2.4},{y:ct*.16,rx:ze*.44,rz:ze*.42,power:2.3},{y:ct*.34,rx:ze*.5,rz:ze*.48,power:2.2},{y:ct*.46,rx:ze*.56,rz:ze*.52,power:2.1},{y:ct*.5,rx:ze*.4,rz:ze*.38,power:2}])),Su;case"leg":return Mu??(Mu=ea([{y:-ct*.5,rx:ze*.4,rz:ze*.38,power:2.6},{y:-ct*.36,rx:ze*.44,rz:ze*.42,power:2.7},{y:-ct*.08,rx:ze*.48,rz:ze*.46,power:2.8},{y:ct*.08,rx:ze*.46,rz:ze*.44,power:2.8},{y:ct*.28,rx:ze*.52,rz:ze*.5,power:2.9},{y:ct*.46,rx:ze*.54,rz:ze*.5,power:2.8},{y:ct*.5,rx:ze*.5,rz:ze*.46,power:2.6}])),Mu;default:{const e=i;throw new Error(`Unhandled limb ${e}`)}}}function Br(i,e){const t=new $(g2(i),e);return t.castShadow=!0,t.receiveShadow=!0,t}function Ap(i){return bt(i,{roughness:.4,metalness:.02,clearcoat:.12})}function Bt(i,e,t,n){bu??(bu=new Gi(1,1,1,2,.08));const s=new $(bu,Ap(n));return s.scale.set(i,e,t),s.castShadow=!0,s}function Ri(i,e){wu??(wu=new le(1,10,8));const t=new $(wu,Ap(e));return t.scale.setScalar(i),t.castShadow=!0,t}function Rp(i,e,t,n){const s=new yr(1,1,18,10),r=s.getAttribute("position");for(let a=0;a<r.count;a++){const o=r.getX(a),c=r.getY(a),l=o*i,h=n+c*e;r.setXYZ(a,Math.sin(l)*t,h,Math.cos(l)*t)}return r.needsUpdate=!0,s.computeVertexNormals(),s}function _2(i,e,t){const n=new Te,s=new $(m2(),bt(i,{roughness:.42,clearcoat:.12}));if(s.castShadow=!0,s.receiveShadow=!0,n.add(s),e){const r=new $(Rp(1.15,En*.62,si*1.015,En*.02),new kt({map:Jy(t),transparent:!0,depthWrite:!1}));n.add(r)}return n}function vs(i,e,t=En*.28){const n=Bt(si*1.85,En*.28,si*1.7,e);n.position.set(0,t,-si*.04),i.add(n)}function x2(i,e,t){const n=si;switch(e){case"none":return;case"bacon":{vs(i,t,n*.42);const s=[[.28,.52,.62,.72,.28,.38,.42,.18,-.55],[-.22,.56,.66,.78,.26,.36,.28,-.16,.48],[.04,.68,.48,.62,.24,.34,.55,.04,-.08],[.78,.16,.22,.34,.78,.48,.08,.28,-.22],[-.8,.12,.16,.34,.82,.5,.06,-.26,.24],[.7,.08,-.52,.38,.72,.42,-.16,.42,.1],[-.68,.04,-.56,.4,.76,.44,-.14,-.38,-.08],[.06,.02,-.86,.92,.78,.38,-.32,0,0],[.26,.78,-.08,.62,.28,.58,.62,.2,-.18],[-.3,.74,-.12,.58,.26,.54,.55,-.22,.16],[.48,.38,.34,.4,.42,.34,.18,.32,-.4],[-.46,.34,.3,.38,.44,.34,.14,-.3,.36]];for(const[r,a,o,c,l,h,d,u,f]of s){const m=Bt(c*n*1.15,l*n*1.15,h*n*1.15,t);m.position.set(r*n*1.15,a*n*1.15,o*n*1.15),m.rotation.set(d,u,f),i.add(m)}return}case"spiky":{vs(i,t,n*.4);const s=[[0,1.05,.02,.34,.95,.12,0],[.34,.96,.12,.3,.86,-.38,.2],[-.36,.94,.08,.3,.84,-.34,-.2],[.22,.9,-.26,.28,.8,.46,.16],[-.18,.88,-.3,.28,.78,.44,-.14],[.58,.62,.16,.28,.74,-.12,.58],[-.6,.6,.12,.28,.74,-.1,-.58],[.08,.78,.5,.26,.7,-.78,.06],[-.06,.74,-.56,.26,.68,.64,-.04]];for(const[o,c,l,h,d,u,f]of s){const m=Bt(h*n*1.2,d*n*1.2,h*n*1.2,t);m.position.set(o*n*1.15,c*n*1.15,l*n*1.15),m.rotation.set(u,0,f),i.add(m)}const r=Bt(n*.38,n*.72,n*.62,t);r.position.set(-n*.98,n*.12,n*.04);const a=Bt(n*.38,n*.72,n*.62,t);a.position.set(n*.98,n*.12,n*.04),i.add(r,a);return}case"long":case"wavy":{vs(i,t,n*.42);const s=Bt(n*1.55,n*.32,n*.4,t);s.position.set(.02,n*.4,n*.78),s.rotation.x=.32;const r=e==="long"?n*1.85:n*1.4,a=Bt(n*.42,r,n*.7,t);a.position.set(-n*1.02,-r*.28,-.02),a.rotation.z=.08;const o=Bt(n*.42,r,n*.7,t);o.position.set(n*1.02,-r*.28,-.02),o.rotation.z=-.08;const c=Bt(n*1.45,e==="long"?n*2.05:n*1.5,n*.46,t);if(c.position.set(0,e==="long"?-n*.62:-n*.36,-n*.92),i.add(s,a,o,c),e==="wavy"){const l=Ri(n*.36,t);l.position.set(-n*.95,-n*.82,n*.12);const h=Ri(n*.36,t);h.position.set(n*.95,-n*.82,n*.12),i.add(l,h)}return}case"ponytail":{vs(i,t,n*.4);const s=Bt(n*1.4,n*.28,n*.36,t);s.position.set(0,n*.38,n*.8);const r=Ri(n*.18,16744619);r.position.set(0,n*.4,-n*1.02);const a=Bt(n*.46,n*1.35,n*.46,t);a.position.set(0,-n*.28,-n*1.18),a.rotation.x=.32;const o=Ri(n*.4,t);o.position.set(0,-n*.95,-n*1.32),i.add(s,r,a,o);return}case"pigtails":{vs(i,t,n*.4);const s=Bt(n*1.4,n*.26,n*.34,t);s.position.set(0,n*.4,n*.8);const r=Ri(n*.16,4244735);r.position.set(-n*1.02,n*.22,-n*.08);const a=Ri(n*.16,4244735);a.position.set(n*1.02,n*.22,-n*.08);const o=Bt(n*.4,n*1.1,n*.4,t);o.position.set(-n*1.16,-n*.36,-n*.06),o.rotation.z=.22;const c=Bt(n*.4,n*1.1,n*.4,t);c.position.set(n*1.16,-n*.36,-n*.06),c.rotation.z=-.22;const l=Ri(n*.36,t);l.position.set(-n*1.24,-n*.95,-n*.04);const h=Ri(n*.36,t);h.position.set(n*1.24,-n*.95,-n*.04),i.add(s,r,a,o,c,l,h);return}case"curly":{const s=[[0,.7,-.04,.56],[.5,.54,.18,.44],[-.5,.54,.18,.44],[.4,.56,-.42,.42],[-.4,.56,-.42,.42],[0,.5,-.72,.44],[.82,.22,.1,.42],[-.82,.22,.1,.42],[.68,.16,-.48,.4],[-.68,.16,-.48,.4],[.18,.86,.14,.34],[-.24,.84,-.1,.34],[.48,.34,.54,.32],[-.48,.34,.54,.32]];for(const[r,a,o,c]of s){const l=Ri(c*n,t);l.position.set(r*n,a*n,o*n),i.add(l)}return}case"sidesweep":{vs(i,t,n*.42);const s=Bt(n*1.35,n*.34,n*.46,t);s.position.set(n*.26,n*.38,n*.78),s.rotation.z=-.38;const r=Bt(n*.46,n*.9,n*.82,t);r.position.set(-n*.98,n*.04,n*.02);const a=Bt(n*1.2,n*.7,n*.46,t);a.position.set(.04,n*.12,-n*.88);const o=Bt(n*.58,n*.34,n*.58,t);o.position.set(n*.46,n*.66,n*.16),o.rotation.z=-.4,i.add(s,r,a,o);return}case"bob":{vs(i,t,n*.42);const s=Bt(n*1.48,n*.3,n*.38,t);s.position.set(0,n*.36,n*.82);const r=Bt(n*.4,n*1.02,n*.82,t);r.position.set(-n*1.02,-n*.16,0);const a=Bt(n*.4,n*1.02,n*.82,t);a.position.set(n*1.02,-n*.16,0);const o=Bt(n*1.4,n*1.02,n*.4,t);o.position.set(0,-n*.14,-n*.9),i.add(s,r,a,o);return}default:{const s=e;throw new Error(`Unhandled hair ${s}`)}}}function v2(i,e,t,n){const s=n==="none"?0:si*.22,r=si;switch(e){case"none":return;case"cap":case"capBack":{const a=t===12986408?1710618:t,o=new $(new oe(r*1.12,r*1.12,r*.1,18),bt(a));o.position.set(0,r*.42+s,e==="capBack"?-r*.38:r*.32),o.scale.z=1.15;const c=new $(new le(r*.92,16,10,0,Math.PI*2,0,Math.PI/2),bt(t));c.position.y=r*.48+s;const l=new $(new le(r*.1,8,6),bt(16777215));l.position.y=r*1.28+s,i.add(o,c,l);return}case"phones":{const a=new $(new ht(r*1.05,r*.08,8,16,Math.PI),bt(t));a.rotation.z=Math.PI,a.position.y=r*.16+s*.4;const o=new $(new oe(r*.28,r*.28,r*.18,12),bt(t));o.rotation.z=Math.PI/2,o.position.set(-r*1.05,.02,0);const c=o.clone();c.position.x=r*1.05,i.add(a,o,c);return}case"beanie":{const a=new $(new le(r*1.05,14,10,0,Math.PI*2,0,Math.PI/1.7),bt(t));a.position.y=r*.28+s*.3;const o=new $(new ht(r*.92,r*.12,8,16),bt(t));o.rotation.x=Math.PI/2,o.position.y=r*.28,i.add(a,o);return}case"visor":{const a=new $(new ht(r*1.02,r*.07,8,16),bt(t));a.rotation.x=Math.PI/2,a.position.y=r*.22+s*.2;const o=new $(new Gi(r*1.55,r*.08,r*.55,2,.03),bt(t));o.position.set(0,r*.2,r*.72),i.add(a,o);return}case"crown":{const a=new $(new oe(r*.72,r*.8,r*.2,8),bt(16766287,{metalness:.45,roughness:.28}));a.position.y=r*.82+s,i.add(a);for(let o=0;o<5;o++){const c=new $(new Ut(r*.11,r*.34,5),bt(16769154,{metalness:.4,roughness:.26})),l=o/5*Math.PI*2;c.position.set(Math.cos(l)*r*.56,r*1.05+s,Math.sin(l)*r*.56),i.add(c)}return}default:{const a=e;throw new Error(`Unhandled accessory ${a}`)}}}function y2(i){switch(i){case"tan":return{upper:9395502,toe:16777215,lace:16777215,sole:15132906};case"red":return{upper:12986408,toe:16250094,lace:16777215,sole:1710618};case"white":return{upper:16052714,toe:16777215,lace:14737632,sole:3355443};case"black":return{upper:2171169,toe:4342338,lace:12434877,sole:1118481};case"blue":return{upper:1402304,toe:16250094,lace:16777215,sole:1710618};default:{const e=i;throw new Error(`Unhandled shoe ${e}`)}}}function Eu(i,e){const t=new Te;t.position.y=-ct+.02;const n=new $(new le(ze*.34,24,16),i);n.scale.set(1.02,.7,.78),n.position.set(e*.02,-ze*.02,.06),n.castShadow=!0;const s=new $(new Fi(ze*.12,ze*.26,8,16),i);s.position.set(e*-ze*.28,-ze*.04,ze*.2),s.rotation.set(.95,e*.2,e*1.15),s.castShadow=!0;const r=new Te;for(let a=0;a<4;a++){const o=new $(new Fi(ze*.08,ze*.24,6,14),i),c=1.05+a*.06;o.position.set((a-1.5)*ze*.13,-ze*.28,ze*.16),o.rotation.x=c,o.rotation.z=e*-.18,o.castShadow=!0,r.add(o)}return t.add(n,s,r),t}function Tu(i){const e=y2(i),t=new Te;t.position.y=-ct;const n=new $(ea([{y:0,rx:ze*.46,rz:ze*.62,power:2.8},{y:.08,rx:ze*.5,rz:ze*.7,power:2.9},{y:.14,rx:ze*.46,rz:ze*.64,power:2.7}],28),bt(e.sole,{roughness:.72}));n.position.z=.12,n.castShadow=!0;const s=new $(new le(ze*.42,24,16),bt(e.upper,{roughness:.48}));s.scale.set(1.05,.62,1.28),s.position.set(0,.28,.04),s.castShadow=!0;const r=new $(new le(ze*.28,20,14),bt(e.toe,{roughness:.36}));r.scale.set(1.15,.62,.9),r.position.set(0,.22,.48),r.castShadow=!0;const a=new $(new le(ze*.16,16,12),bt(e.upper,{roughness:.42}));a.scale.set(.9,.45,1.3),a.position.set(0,.4,.16);const o=new $(new oe(.028,.028,ze*.36,10),bt(e.lace,{roughness:.32}));o.rotation.z=Math.PI/2,o.position.set(0,.43,.12);const c=o.clone();c.position.z=.24;const l=o.clone();return l.position.z=.36,t.add(n,s,r,a,o,c,l),t}function Cu(i){const e=new $(new oe(ze*.4,ze*.42,hn*.18,24),i);return e.position.y=-ct+hn*.22,e.castShadow=!0,e}function S2(i,e,t,n){switch(e){case"hoodie":{const s=new $(new le(si*.72,12,8,0,Math.PI*2,0,Math.PI/1.55),bt(t));s.position.set(0,ct+rn-.08,-si*.7),s.rotation.x=.7,i.add(s);return}case"varsity":{const s=new $(new ht(Gn*.28,hn*.07,10,24),bt(n));s.rotation.x=Math.PI/2,s.position.y=ct+rn-hn*.08,i.add(s);return}case"tee":case"denim":case"flannel":case"graphic":case"bacon":case"pizza":case"track":return;default:{const s=e;throw new Error(`Unhandled outfit ${s}`)}}}function pi(i){const e=i.skin??16108848,t=i.accent??16777215,n=i.outfit??"tee",s=i.hair??"none",r=i.hairColor??5125166,a=i.pantsStyle??"jeans",o=i.shoe??16119285,c=i.shoeStyle??"tan",l=new Te,h=new Te;l.add(h);const d=bt(16777215,{map:n2(a,i.pants,o),roughness:.52,clearcoat:.08}),u=bt(16777215,{map:t2(n,i.shirt,t),roughness:.5,clearcoat:.08}),f=bt(e,{roughness:.46,clearcoat:.1}),m=i.arms==="skin"?f:u,x=ze*.52,p=new Te;p.position.set(-x,ct,0),p.rotation.z=-.148;const g=Br("leg",d);g.position.y=-ct/2,p.add(g,Tu(c));const v=new Te;v.position.set(x,ct,0),v.rotation.z=.148;const E=Br("leg",d);E.position.y=-ct/2,v.add(E,Tu(c));const b=Br("torso",u);if(b.position.y=ct+rn/2,n==="pizza"){const H=new $(Rp(1.55,rn*.86,jn*.56,-.04),new kt({map:jy(),transparent:!0,depthWrite:!1}));H.position.set(.02,ct+rn*.5,0),h.add(H)}const T=new Te;T.position.set(-1.5104,ct+rn-.08,0),T.rotation.z=-.227;const w=Br("arm",m);w.position.y=-ct/2;const _=new $(new le(ze*.5,24,16),m);_.scale.set(1.05,.82,.95),_.position.y=-ze*.02,_.castShadow=!0,T.add(w,_,Eu(f,-1)),i.arms!=="skin"&&T.add(Cu(bt(t,{roughness:.55})));const M=new Te;M.position.set(Gn*.5+ze*.28,ct+rn-.08,0),M.rotation.z=.227;const I=Br("arm",m);I.position.y=-ct/2;const A=new $(new le(ze*.5,24,16),m);if(A.scale.set(1.05,.82,.95),A.position.y=-ze*.02,A.castShadow=!0,M.add(I,A,Eu(f,1)),i.arms!=="skin"&&M.add(Cu(bt(t,{roughness:.55}))),i.arms!=="skin"){const H=new $(new ht(si*.7,.085,12,28),bt(t,{roughness:.55}));if(H.rotation.x=Math.PI/2,H.position.y=ct+rn-.02,H.castShadow=!0,h.add(H),n==="pizza"){const te=new $(ea([{y:-.09,rx:Gn*.47,rz:jn*.47,power:3.1},{y:0,rx:Gn*.49,rz:jn*.49,power:3.1},{y:.09,rx:Gn*.47,rz:jn*.47,power:3.1}],28),bt(t,{roughness:.55}));te.position.y=ct+.12,te.castShadow=!0,h.add(te)}}const k=_2(e,i.face!==!1,i.faceStyle??"smile");if(k.position.y=f2,x2(k,s,r),v2(k,i.accessory??"none",t,s),i.backpack){const H=new $(new Gi(hn*.95,hn*1.05,hn*.42,2,u2),bt(t));H.position.set(0,ct+rn*.52,-.8732),H.castShadow=!0,h.add(H)}const z=new Te;z.position.set(.04,-ct+hn*.12,hn*.16),M.add(z);const N=new $(new ht(3.15,.18,8,28,Math.PI*1.05),new kt({color:16777215,transparent:!0,opacity:0,side:ln,depthWrite:!1,blending:sa}));N.rotation.x=Math.PI/2,N.position.set(.45,3.7,1.7),N.visible=!1;const V=new $(new ht(2.65,.09,6,22,Math.PI*.72),new kt({color:16774338,transparent:!0,opacity:0,side:ln,depthWrite:!1,blending:sa}));return V.rotation.x=Math.PI/2,V.position.set(.18,3.6,1.4),V.visible=!1,h.add(N,V),h.add(p,v,b,T,M,k),S2(h,n,i.shirt,t),{root:l,flip:h,head:k,torso:b,leftArm:T,rightArm:M,leftLeg:p,rightLeg:v,swordMount:z,slash:N,slashTrail:V}}function ys(i,e){for(;i.swordMount.children.length;){const l=i.swordMount.children[0];i.swordMount.remove(l)}if(!e)return;const t=new Te,n=new $(new Fi(.12,.5,4,8),P(5913114,{roughness:.55,metalness:.05}));n.position.y=-.24;const s=new $(new Gi(1.05,.16,.3,2,.05),gt(e.id==="wood"?13214570:15265526));s.position.y=.24,s.castShadow=!0;const r=e.id==="neon"||e.id==="rainbow"||e.id==="crown",a=new $(new Gi(.26,2.9,.56,2,.08),gt(e.color,r?{emissive:new Ne(e.color),emissiveIntensity:e.id==="crown"?.35:.7}:{}));a.position.y=1.65,a.castShadow=!0,t.add(n,s,a),t.position.set(.14,-.06,.32),t.rotation.set(.35,0,-.55),i.swordMount.add(t);const o=i.slash.material;o instanceof kt&&o.color.setHex(e.trail);const c=i.slashTrail.material;c instanceof kt&&c.color.setHex(e.trail)}function M2(i){i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0,i.slash.visible=!1,i.slashTrail.visible=!1,i.leftArm.rotation.x=0,i.rightArm.rotation.x=0,i.leftArm.rotation.z=0,i.rightArm.rotation.z=0,i.leftLeg.rotation.x=0,i.rightLeg.rotation.x=0,i.leftLeg.rotation.z=0,i.rightLeg.rotation.z=0}function Gr(i){i.leftLeg.rotation.x=vu,i.rightLeg.rotation.x=vu}function Oc(i,e){i.leftArm.rotation.x=e,i.rightArm.rotation.x=e,i.leftArm.rotation.z=-.08,i.rightArm.rotation.z=.08}function zc(i,e){i.leftArm.rotation.x=-2.42+e,i.rightArm.rotation.x=-2.42-e,i.leftArm.rotation.z=-.24,i.rightArm.rotation.z=.24}function b2(i){switch(i){case"horse":return{y:-ct+.16,z:.04};case"seat":case"coaster":case"bumper":case"ship":case"drop":case"swing":return{y:-1.77,z:.06};default:{const e=i;throw new Error(`Unhandled ride pose ${e}`)}}}function Zi(i,e,t){const n=Math.sin(t*6)*.08;switch(M2(i),e){case"horse":i.flip.rotation.x=-.08,i.leftLeg.rotation.x=-1.05,i.rightLeg.rotation.x=-1.05,i.leftLeg.rotation.z=.62,i.rightLeg.rotation.z=-.62,Oc(i,-1.18);break;case"coaster":i.flip.rotation.x=-.08,Gr(i),zc(i,n);break;case"bumper":i.flip.rotation.x=-.06,Gr(i),Oc(i,-1.18);break;case"seat":case"ship":i.flip.rotation.x=-.04,Gr(i),Oc(i,-.72);break;case"drop":i.flip.rotation.x=-.08,Gr(i),zc(i,n*.5);break;case"swing":i.flip.rotation.x=-.06,Gr(i),zc(i,n);break;default:{const s=e;throw new Error(`Unhandled ride pose ${s}`)}}}function vo(i,e,t,n,s){i.leftArm.rotation.z=-.227,i.rightArm.rotation.z=.227,i.leftLeg.rotation.z=-.148,i.rightLeg.rotation.z=.148,i.flip.rotation.x=0,i.flip.rotation.z=0,i.flip.position.y=0;const r=t&&!n?Math.sin(e)*.95:0;if(t&&!n&&(i.flip.position.y=Math.abs(Math.sin(e))*.08),i.leftLeg.rotation.x=r,i.rightLeg.rotation.x=-r,i.leftArm.rotation.x=-r,s>0){const a=1-s/.28;i.rightArm.rotation.x=-1.4+a*2.4,i.rightArm.rotation.z=-.4+a*.8,i.slash.visible=!0,i.slashTrail.visible=!0,i.slash.rotation.z=-.8+a*1.8,i.slashTrail.rotation.z=-1.15+a*1.8;const o=i.slash.material;o instanceof kt&&(o.opacity=Math.max(0,.95-a));const c=i.slashTrail.material;c instanceof kt&&(c.opacity=Math.max(0,.55-a*.7))}else i.rightArm.rotation.x=r,i.rightArm.rotation.z=.227,i.slash.visible=!1,i.slashTrail.visible=!1;n&&(i.flip.position.y=0,i.flip.rotation.x=0,i.flip.rotation.z=0,i.leftLeg.rotation.x=.22,i.rightLeg.rotation.x=-.22,i.leftArm.rotation.x=-2.85,i.leftArm.rotation.z=.12,s<=0&&(i.rightArm.rotation.x=-2.85,i.rightArm.rotation.z=-.12))}const Au=["none","bacon","spiky","long","ponytail","pigtails","curly","sidesweep","bob"],Ru=[3875860,5125166,1710618,16175973,7162945,12986408],Pu=["smile","smile","chill","winning","superhappy","tongue"],Lu=["tee","hoodie","denim","graphic","bacon","flannel"],Iu=["none","none","none","cap","beanie","visor"];function Fc(i){if(i%5===0)return{shirt:879020,pants:4953931,skin:16108848,face:!0,faceStyle:"smile",hair:"none",outfit:"tee",pantsStyle:"jeans",accessory:"none",accent:879020,arms:"skin",shoe:16108848,shoeStyle:"white"};if(i%5===1)return{shirt:4869975,pants:1718891,skin:15843965,face:!0,faceStyle:"smile",hair:"bacon",hairColor:3875860,outfit:"bacon",pantsStyle:"jeans",accessory:"none",accent:7175304,shoeStyle:"tan"};const e=[4367861,11225020,16754470,2533018,15684432,8280002];return{shirt:e[i%e.length],pants:i%2===0?3622735:2001125,skin:16108848,face:!0,faceStyle:Pu[i%Pu.length],accessory:Iu[i%Iu.length],accent:e[(i+2)%e.length],outfit:Lu[i%Lu.length],hair:Au[i%Au.length],hairColor:Ru[i%Ru.length],pantsStyle:i%2===0?"jeans":"shorts",backpack:i%4===0,shoeStyle:["tan","red","white","black","blue"][i%5]}}class w2{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return E2(e).buffer}}function E2(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Pp(i){return new T2(i).unpack()}function Lp(i){const e=new C2,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class T2{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,s="",r,a;for(;n<e;)r=t[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*a}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class C2{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const a=t[r];if(e.hasOwnProperty(a)){this.pack(a);const o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new w2,this._textEncoder=new TextEncoder}}let Ip=!0,Dp=!0;function qr(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Ds(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Lh("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==e)return r.apply(this,arguments);const l=h=>{const d=t(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[o,l])};const a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function A2(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Ip=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function R2(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Dp=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Lh(){if(typeof window=="object"){if(Ip)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ih(i,e){Dp&&console.warn(i+" is deprecated, please use "+e+" instead.")}function P2(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(qr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(qr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(qr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=qr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Du(i){return Object.prototype.toString.call(i)==="[object Object]"}function Np(i){return Du(i)?Object.keys(i).reduce(function(e,t){const n=Du(i[t]),s=n?Np(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Ol(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Ol(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Ol(i,i.get(s),t)})}))}function Nu(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&Ol(i,o,s)})}),s}const ku=Lh;function kp(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;const c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const d=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){const l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(m=>m.kind==="videoinput");let f=u.find(m=>d.some(x=>m.label.toLowerCase().includes(x)));return!f&&u.length&&d.includes("back")&&(f=u[u.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=n(o.video),ku("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return ku("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{t.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){const o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Up(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Op(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};const o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};const o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ds(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function zp(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=e(this,o),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);const c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{const o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Fp(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(o=>Nu(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Ds(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>Nu(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Bp(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const o=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{const c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Gp(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Bp(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const d=new i.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const m=this._streams[d.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const x=new i.MediaStream([h]);this._streams[d.id]=x,this._reverseStreams[x.id]=d,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],m=l._streams[f.id];d=d.replace(new RegExp(m.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function a(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],m=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],d={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{const x=r(this,m);u[0].apply(null,[x])},m=>{u[1]&&u[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};i.RTCPeerConnection.prototype[l]=d[l]});const o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function zl(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Hp(i,e){e.version>102||Ds(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const Uu=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Hp,shimAddTrackRemoveTrack:Gp,shimAddTrackRemoveTrackWithNative:Bp,shimGetSendersWithDtmf:zp,shimGetUserMedia:kp,shimMediaStream:Up,shimOnTrack:Op,shimPeerConnection:zl,shimSenderReceiverGetStats:Fp},Symbol.toStringTag,{value:"Module"}));function Vp(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){Ih("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){const a=n.prototype.getSettings;n.prototype.getSettings=function(){const o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){const a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function L2(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Wp(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Fl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Xp(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(a,o)}}function qp(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function $p(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ds(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Yp(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Ih("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Zp(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Kp(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=t.apply(this,arguments);if(r){const{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Jp(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Qp(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function jp(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Ou=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Kp,shimCreateAnswer:jp,shimCreateOffer:Qp,shimGetDisplayMedia:L2,shimGetParameters:Jp,shimGetStats:Xp,shimGetUserMedia:Vp,shimOnTrack:Wp,shimPeerConnection:Fl,shimRTCDataChannel:Zp,shimReceiverGetStats:$p,shimRemoveStream:Yp,shimSenderGetStats:qp},Symbol.toStringTag,{value:"Module"}));function e0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function t0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),e.apply(n,arguments)}}}function n0(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},e.createAnswer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let o=function(c,l,h){const d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};e.setLocalDescription=o,o=function(c,l,h){const d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.setRemoteDescription=o,o=function(c,l,h){const d=a.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.addIceCandidate=o}function i0(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(s0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}).bind(e))}function s0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Np(i.video)}):i}function r0(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(Ih("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function a0(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function o0(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function c0(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const zu=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:c0,shimCallbacksAPI:n0,shimConstraints:s0,shimCreateOfferLegacy:o0,shimGetUserMedia:i0,shimLocalStreamsAPI:e0,shimRTCIceServerUrls:r0,shimRemoteStreamsAPI:t0,shimTrackEventTransceiver:a0},Symbol.toStringTag,{value:"Module"}));function I2(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Bc={exports:{}},Fu;function D2(){return Fu||(Fu=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(s=>s.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const s=t.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[a,...o]=s[r].trim().split("=");n[a.trim()]=o.length?o.join("="):void 0}return n},e.writeFmtp=function(t){let n="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(a=>{t.parameters[a]!==void 0?r.push(a+"="+t.parameters[a]):r.push(a)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(s.attribute=t.substring(n+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(n+1),s},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let s="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const s=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let o=3;o<r.length;o++){const c=r[o],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const h=e.parseRtpMap(l),d=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(h.parameters=d.length?e.parseFmtp(d[0]):{},h.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(o=>{n.headerExtensions.push(e.parseExtmap(o))});const a=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(o=>{a.forEach(c=>{o.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||o.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let s="";s+="m="+t+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(a=>{s+=e.writeRtpMap(a),s+=e.writeFmtp(a),s+=e.writeRtcpFb(a)});let r=0;return n.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(a=>{s+=e.writeExtmap(a)}),s},e.parseRtpEncodingParameters=function(t){const n=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,a=s.fecMechanisms.indexOf("ULPFEC")!==-1,o=e.matchPrefix(t,"a=ssrc:").map(u=>e.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=o.length>0&&o[0].ssrc;let l;const h=e.matchPrefix(t,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(m=>parseInt(m,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:a?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let d=e.matchPrefix(t,"b=");return d.length&&(d[0].indexOf("b=TIAS:")===0?d=parseInt(d[0].substring(7),10):d[0].indexOf("b=AS:")===0?d=parseInt(d[0].substring(5),10)*1e3*.95-2e3*8:d=void 0,n.forEach(u=>{u.maxBitrate=d})),n},e.parseRtcpParameters=function(t){const n={},s=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const a=e.matchPrefix(t,"a=rtcp-mux");return n.mux=a.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const a=e.matchPrefix(t,"a=sctp-port:");if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const o=e.matchPrefix(t,"a=sctpmap:");if(o.length>0){const c=o[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,s){let r;const a=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=e})(Bc)),Bc.exports}var l0=D2();const dr=I2(l0),N2=q0({__proto__:null,default:dr},[l0]);function yo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new e(n),r=dr.parseCandidate(n.candidate);for(const a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Ds(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Bl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ds(i,"icecandidate",e=>{if(e.candidate){const t=dr.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function So(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(o){if(!o||!o.sdp)return!1;const c=dr.splitSections(o.sdp);return c.shift(),c.some(l=>{const h=dr.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){const c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const h=dr.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return a.apply(this,arguments)}}function Mo(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const a=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},Ds(i,"datachannel",s=>(t(s.channel,s.target),s))}function Gl(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Hl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function bo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function wo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}const k2=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Hl,shimAddIceCandidateNullOrEmpty:bo,shimConnectionState:Gl,shimMaxMessageSize:So,shimParameterlessSetLocalDescription:wo,shimRTCIceCandidate:yo,shimRTCIceCandidateRelayProtocol:Bl,shimSendThrowTypeError:Mo},Symbol.toStringTag,{value:"Module"}));function U2({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Lh,n=P2(i),s={browserDetails:n,commonShim:k2,extractVersion:qr,disableLog:A2,disableWarnings:R2,sdp:N2};switch(n.browser){case"chrome":if(!Uu||!zl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Uu,bo(i,n),wo(i),kp(i,n),Up(i),zl(i,n),Op(i,n),Gp(i,n),zp(i),Fp(i,n),Hp(i,n),yo(i),Bl(i),Gl(i),So(i,n),Mo(i,n),Hl(i,n);break;case"firefox":if(!Ou||!Fl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Ou,bo(i,n),wo(i),Vp(i,n),Fl(i,n),Xp(i,n),Wp(i),Yp(i),qp(i),$p(i),Zp(i),Kp(i,n),Jp(i,n),Qp(i,n),jp(i,n),yo(i),Gl(i),So(i,n),Mo(i,n);break;case"safari":if(!zu||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=zu,bo(i,n),wo(i),r0(i),o0(i),n0(i),e0(i),t0(i),a0(i),i0(i),c0(i),yo(i),Bl(i),So(i,n),Mo(i,n),Hl(i,n);break;default:t("Unsupported browser!");break}return s}const Bu=U2({window:typeof window>"u"?void 0:window});function Ns(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class h0{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,a=0;for(;a<n;){const o=Math.min(n,a+this.chunkedMTU),c=e.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),a=o,r++}return this._dataCount++,t}}}function O2(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i)t.set(s,n),n+=s.byteLength;return t}const Gc=Bu.default||Bu,Hr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Gc.browserDetails.browser}getVersion(){return Gc.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=Gc.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},z2=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),d0=()=>Math.random().toString(36).slice(2),Gu={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class F2 extends h0{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Gu,this.browser=Hr.getBrowser(),this.browserVersion=Hr.getVersion(),this.pack=Lp,this.unpack=Pp,this.supports=(function(){const t={browser:Hr.isBrowserSupported(),webRTC:Hr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Gu),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Hr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=z2,this.randomToken=d0}}const wn=new F2,B2="PeerJS: ";class G2{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[B2,...t];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var De=new G2,Dh={},H2=Object.prototype.hasOwnProperty,Mn="~";function ua(){}Object.create&&(ua.prototype=Object.create(null),new ua().__proto__||(Mn=!1));function V2(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function u0(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new V2(t,n||i,s),a=Mn?Mn+e:e;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function Eo(i,e){--i._eventsCount===0?i._events=new ua:delete i._events[e]}function xn(){this._events=new ua,this._eventsCount=0}xn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)H2.call(t,n)&&e.push(Mn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};xn.prototype.listeners=function(e){var t=Mn?Mn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};xn.prototype.listenerCount=function(e){var t=Mn?Mn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};xn.prototype.emit=function(e,t,n,s,r,a){var o=Mn?Mn+e:e;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,a),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,f;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,n);break;case 4:c[d].fn.call(c[d].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[d].fn.apply(c[d].context,h)}}return!0};xn.prototype.on=function(e,t,n){return u0(this,e,t,n,!1)};xn.prototype.once=function(e,t,n){return u0(this,e,t,n,!0)};xn.prototype.removeListener=function(e,t,n,s){var r=Mn?Mn+e:e;if(!this._events[r])return this;if(!t)return Eo(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!n||a.context===n)&&Eo(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==t||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:Eo(this,r)}return this};xn.prototype.removeAllListeners=function(e){var t;return e?(t=Mn?Mn+e:e,this._events[t]&&Eo(this,t)):(this._events=new ua,this._eventsCount=0),this};xn.prototype.off=xn.prototype.removeListener;xn.prototype.addListener=xn.prototype.on;xn.prefixed=Mn;xn.EventEmitter=xn;Dh=xn;var ks={};Ns(ks,"ConnectionType",()=>is);Ns(ks,"PeerErrorType",()=>$t);Ns(ks,"BaseConnectionErrorType",()=>Vl);Ns(ks,"DataConnectionErrorType",()=>Nh);Ns(ks,"SerializationType",()=>Qo);Ns(ks,"SocketEventType",()=>ji);Ns(ks,"ServerMessageType",()=>mn);var is=(function(i){return i.Data="data",i.Media="media",i})({}),$t=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Vl=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Nh=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Qo=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),ji=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),mn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const f0="1.5.5";class W2 extends Dh.EventEmitter{constructor(e,t,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const o=e?"wss://":"ws://";this._baseUrl=o+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+f0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),De.log("Server message received:",r)}catch{De.log("Invalid server message",s.data);return}this.emit(ji.Message,r)},this._socket.onclose=s=>{this._disconnected||(De.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ji.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),De.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){De.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:mn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ji.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class p0{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===is.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){De.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;De.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(De.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:mn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":De.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Vl.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":De.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Vl.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":De.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},De.log("Listening for data channel"),e.ondatachannel=a=>{De.log("Received data channel");const o=a.channel;r.getConnection(t,n)._initializeDataChannel(o)},De.log("Listening for remote stream"),e.ontrack=a=>{De.log("Received remote stream");const o=a.streams[0],c=r.getConnection(t,n);if(c.type===is.Media){const l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){De.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);De.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),De.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===is.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:mn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError($t.WebRTC,s),De.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError($t.WebRTC,n),De.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();De.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),De.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:mn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError($t.WebRTC,s),De.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError($t.WebRTC,n),De.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,s=this.connection.provider;De.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),De.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError($t.WebRTC,a),De.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){De.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),De.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError($t.WebRTC,t),De.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(De.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return De.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){De.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class m0 extends Dh.EventEmitter{emitError(e,t){De.error("Error:",t),this.emit("error",new X2(`${e}`,t))}}class X2 extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class g0 extends m0{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var Kl;const ta=class ta extends g0{get type(){return is.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ta.ID_PREFIX+wn.randomToken(),this._negotiator=new p0(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){De.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case mn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case mn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:De.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){De.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Kl=new WeakMap,Er(ta,Kl,ta.ID_PREFIX="mc_");let Go=ta;class q2{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${n}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",f0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){De.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==wn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===wn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw De.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var Jl,Ql;const Es=class Es extends g0{get type(){return is.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Es.ID_PREFIX+d0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new p0(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{De.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Nh.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case mn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case mn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:De.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Jl=new WeakMap,Ql=new WeakMap,Er(Es,Jl,Es.ID_PREFIX="dc_"),Er(Es,Ql,Es.MAX_BUFFERED_AMOUNT=8388608);let Ho=Es;class kh extends Ho{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ho.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return De.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Hc extends kh{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new h0,this.serialization=Qo.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Pp(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const s=O2(n.data);this._handleDataMessage({data:s})}}_send(e,t){const n=Lp(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);De.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class $2 extends kh{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Qo.None}}class Y2 extends kh{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=wn.chunkedMTU){this.emitError(Nh.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Qo.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var jl;const na=class na extends m0{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:$2,json:Y2,binary:Hc,"binary-utf8":Hc,default:Hc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:wn.CLOUD_HOST,port:wn.CLOUD_PORT,path:"/",key:na.DEFAULT_KEY,token:wn.randomToken(),config:wn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==wn.CLOUD_HOST?this._options.secure=wn.isSecure():this._options.host==wn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&De.setLogFunction(this._options.logFunction),De.logLevel=this._options.debug||0,this._api=new q2(t),this._socket=this._createServerConnection(),!wn.supports.audioVideo&&!wn.supports.data){this._delayedAbort($t.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!wn.validateId(n)){this._delayedAbort($t.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort($t.ServerError,s))}_createServerConnection(){const e=new W2(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ji.Message,t=>{this._handleMessage(t)}),e.on(ji.Error,t=>{this._abort($t.SocketError,t)}),e.on(ji.Disconnected,()=>{this.disconnected||(this.emitError($t.Network,"Lost connection to server."),this.disconnect())}),e.on(ji.Close,()=>{this.disconnected||this._abort($t.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,s=e.src;switch(t){case mn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case mn.Error:this._abort($t.ServerError,n.msg);break;case mn.IdTaken:this._abort($t.UnavailableID,`ID "${this.id}" is taken`);break;case mn.InvalidKey:this._abort($t.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case mn.Leave:De.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case mn.Expire:this.emitError($t.PeerUnavailable,`Could not connect to peer ${s}`);break;case mn.Offer:{const r=n.connectionId;let a=this.getConnection(s,r);if(a&&(a.close(),De.warn(`Offer received for existing Connection ID:${r}`)),n.type===is.Media){const c=new Go(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===is.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{De.warn(`Received malformed connection type:${n.type}`);return}const o=this._getMessages(r);for(const c of o)a.handleMessage(c);break}default:{if(!n){De.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):De.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError($t.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError($t.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){De.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new Go(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){De.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){De.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(De.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;De.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)De.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)De.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort($t.ServerError,t))}};jl=new WeakMap,Er(na,jl,na.DEFAULT_KEY="peerjs");let Wl=na;var Hu=Wl;const _0="tpt_friend_name",x0=["Hi!","Follow me!","Ride with me!","Nice park!"],Vu={host:"0.peerjs.com",port:443,path:"/",secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}},Z2=1/18;function fa(i){return typeof i=="object"&&i!==null}function Vn(i){return i.replace(/\s+/g," ").trim().slice(0,16)||"Player"}function K2(){try{const e=localStorage.getItem(_0);if(e&&e.trim())return Vn(e)}catch{}const i=`Player ${1e3+Math.floor(Math.random()*9e3)}`;return jo(i),i}function jo(i){try{localStorage.setItem(_0,Vn(i))}catch{}}function J2(i){const e=new URLSearchParams(i).get("join");return e&&/^\d{4}$/.test(e)?e:null}function v0(i){return`${window.location.origin}${window.location.pathname}?join=${i}`}function Wu(){return String(1e3+Math.floor(Math.random()*9e3))}function Xu(i){return`tpt-park-${i}`}function Q2(i){return i==="seat"||i==="horse"||i==="coaster"||i==="bumper"||i==="ship"||i==="drop"||i==="swing"}function j2(i){if(!fa(i))return null;const e=i.shirt,t=i.pants,n=i.shoes,s=i.skin,r=i.hair,a=i.face;return typeof e!="string"||typeof t!="string"||typeof n!="string"||typeof s!="string"||typeof r!="string"||typeof a!="string"?null:{shirt:e,pants:t,shoes:n,skin:s,hair:r,face:a}}function qu(i){if(!fa(i))return null;const e=j2(i.outfit);if(!e||typeof i.x!="number"||typeof i.y!="number"||typeof i.z!="number"||typeof i.facing!="number"||typeof i.step!="number"||typeof i.moving!="boolean"||typeof i.airborne!="boolean"||typeof i.slash!="number")return null;const t=i.riding===null?null:Q2(i.riding)?i.riding:null,n=i.sword===null?null:typeof i.sword=="string"&&Yc(i.sword)?i.sword:null;return{x:i.x,y:i.y,z:i.z,facing:i.facing,step:i.step,moving:i.moving,airborne:i.airborne,slash:i.slash,riding:t,outfit:e,sword:n}}function $u(i){if(!fa(i)||typeof i.t!="string")return null;switch(i.t){case"hello":return typeof i.name=="string"?{t:"hello",name:Vn(i.name)}:null;case"park":return Array.isArray(i.owned)?{t:"park",owned:i.owned.filter(e=>typeof e=="string"),holiday:typeof i.holiday=="string"?i.holiday:void 0}:null;case"pose":{const e=qu(i.pose);return e&&typeof i.name=="string"?{t:"pose",pose:e,name:Vn(i.name)}:null}case"emote":return typeof i.id=="string"&&typeof i.name=="string"&&typeof i.text=="string"?{t:"emote",id:i.id,name:Vn(i.name),text:i.text.slice(0,24)}:null;case"state":{if(!Array.isArray(i.players))return null;const e=[];for(const t of i.players){if(!fa(t)||typeof t.id!="string"||typeof t.name!="string")continue;const n=qu(t);n&&e.push({id:t.id,name:Vn(t.name),...n})}return{t:"state",players:e}}default:return null}}class eS{constructor(e){Q(this,"hooks");Q(this,"peer",null);Q(this,"hostConn",null);Q(this,"guests",new Map);Q(this,"role","idle");Q(this,"status","idle");Q(this,"code",null);Q(this,"sendClock",0);Q(this,"connectTimer",0);Q(this,"hostAttempts",0);Q(this,"lastCount",1);this.hooks=e}getStatus(){return this.status}getCode(){return this.code}getCount(){return this.role==="host"?1+this.guests.size:this.role==="guest"&&this.status==="connected"?Math.max(2,this.lastCount):this.role==="idle"?0:1}host(){this.leave(!1),this.role="host",this.hostAttempts=0,this.openHost(Wu())}join(e){if(!/^\d{4}$/.test(e)){this.setStatus("missing","Host offline / Room not found");return}this.leave(!1),this.role="guest",this.code=e,this.setStatus("connecting","Connecting..."),this.connectTimer=window.setTimeout(()=>{this.status==="connecting"&&this.failJoin()},1e4);try{const t=new Hu(Vu);this.peer=t,t.on("open",()=>{if(this.peer!==t||this.role!=="guest")return;const n=t.connect(Xu(e),{reliable:!0});this.hostConn=n,this.bindGuest(n)}),t.on("error",()=>{this.peer===t&&this.failJoin()})}catch{this.failJoin()}}leave(e=!0){var n,s;window.clearTimeout(this.connectTimer),this.connectTimer=0;for(const r of this.guests.values())r.conn.close();this.guests.clear(),(n=this.hostConn)==null||n.close(),this.hostConn=null,(s=this.peer)==null||s.destroy(),this.peer=null;const t=this.role==="guest";this.role="idle",this.code=null,this.lastCount=1,this.hooks.onPlayers([]),t&&this.hooks.onVisitEnd(),e&&this.setStatus("idle","Solo park")}sendEmote(e){var a,o;const t=x0.find(c=>c===e);if(!t||this.role==="idle")return;const n=((a=this.peer)==null?void 0:a.id)??"local",s=Vn(this.hooks.getName()),r={t:"emote",id:n,name:s,text:t};this.role==="host"?this.broadcast(r):(o=this.hostConn)==null||o.send(r)}broadcastPark(){this.role==="host"&&this.broadcast({t:"park",owned:this.hooks.getPark(),holiday:this.hooks.getHoliday()})}update(e){var s;if(this.role==="idle"||(this.sendClock+=e,this.sendClock<Z2))return;this.sendClock=0;const t=this.hooks.getPose(),n=Vn(this.hooks.getName());if(this.role==="guest"){(s=this.hostConn)==null||s.send({t:"pose",pose:t,name:n});return}this.publishRoster(t,n)}openHost(e){this.code=e,this.setStatus("hosting","Hosting");try{const t=new Hu(Xu(e),Vu);this.peer=t,t.on("open",()=>{this.peer!==t||this.role!=="host"||this.setStatus("hosting","Hosting")}),t.on("connection",n=>{if(this.peer!==t||this.role!=="host"){n.close();return}this.bindHostGuest(n)}),t.on("error",n=>{if(this.peer!==t||this.role!=="host")return;if((fa(n)&&typeof n.type=="string"?n.type:"")==="unavailable-id"&&this.hostAttempts<8){this.hostAttempts+=1,t.destroy(),this.peer=null,this.openHost(Wu());return}this.leave(!1),this.setStatus("missing","Host offline / Room not found")})}catch{this.leave(!1),this.setStatus("missing","Host offline / Room not found")}}bindHostGuest(e){const t={conn:e,name:"Player",pose:null};this.guests.set(e.peer,t),e.on("open",()=>{e.send({t:"park",owned:this.hooks.getPark(),holiday:this.hooks.getHoliday()}),this.publishRoster(this.hooks.getPose(),Vn(this.hooks.getName())),this.setStatus("hosting","Hosting")}),e.on("data",n=>{const s=$u(n);if(s)switch(s.t){case"hello":t.name=s.name;return;case"pose":t.name=s.name,t.pose=s.pose;return;case"emote":this.hooks.onEmote(e.peer,s.name,s.text),this.broadcast(s,e.peer);return;case"park":case"state":return;default:{const r=s;throw new Error(`Unhandled friend message ${r}`)}}}),e.on("close",()=>{this.guests.delete(e.peer),this.publishRoster(this.hooks.getPose(),Vn(this.hooks.getName())),this.setStatus("hosting","Hosting")}),e.send({t:"hello",name:Vn(this.hooks.getName())})}bindGuest(e){e.on("open",()=>{window.clearTimeout(this.connectTimer),e.send({t:"hello",name:Vn(this.hooks.getName())}),this.setStatus("connected","Connected")}),e.on("data",t=>{var s;const n=$u(t);if(n)switch(n.t){case"park":this.hooks.onPark(n.owned.filter(ia),n.holiday??null);return;case"state":{const r=(s=this.peer)==null?void 0:s.id,a=n.players.filter(o=>o.id!==r);this.lastCount=n.players.length,this.hooks.onPlayers(a),this.setStatus("connected","Connected");return}case"emote":this.hooks.onEmote(n.id,n.name,n.text);return;case"hello":case"pose":return;default:{const r=n;throw new Error(`Unhandled friend message ${r}`)}}}),e.on("close",()=>{this.role==="guest"&&this.failJoin()}),e.on("error",()=>{this.role==="guest"&&this.failJoin()})}publishRoster(e,t){var r;const n=((r=this.peer)==null?void 0:r.id)??"host",s=[{id:n,name:t,...e}];for(const[a,o]of this.guests)o.pose&&s.push({id:a,name:o.name,...o.pose});this.lastCount=s.length,this.hooks.onPlayers(s.filter(a=>a.id!==n)),this.broadcast({t:"state",players:s}),this.setStatus("hosting","Hosting")}broadcast(e,t){for(const[n,s]of this.guests)n===t||!s.conn.open||s.conn.send(e)}failJoin(){this.role==="guest"&&(this.leave(!1),this.setStatus("missing","Host offline / Room not found"))}setStatus(e,t){this.status=e,this.hooks.onStatus(e,t,this.getCount(),this.code)}}const y0=new R(28,46,18).normalize();function tS(){const i=new Bi({side:gn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:y0.clone()},night:{value:0},golden:{value:0}},vertexShader:`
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
    `}),e=new $(new le(340,28,18),i);return e.frustumCulled=!1,e}function nS(){const e=new Float32Array(540);for(let s=0;s<180;s++){const r=Math.random()*Math.PI*2,a=.18+Math.random()*.78,o=Math.sqrt(Math.max(.05,1-a*a));e[s*3]=Math.cos(r)*o*300,e[s*3+1]=a*300,e[s*3+2]=Math.sin(r)*o*300}const t=new Pt;t.setAttribute("position",new jt(e,3));const n=new vr(t,new Ui({color:16054271,size:1.8,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return n.frustumCulled=!1,n}function iS(i,e,t,n){i.traverse(s=>{if(!(s instanceof $))return;const r=s.material;r instanceof Bi&&r.uniforms.night&&(r.uniforms.night.value=t,r.uniforms.golden.value=n),r instanceof kt&&s.geometry instanceof le&&(r.opacity=s.geometry.parameters.radius>10?.28*(1-t):1,r.transparent=!0,r.color.setHex(t>.55?14542591:n>.4?16765066:16774340))}),e&&e.material instanceof Ui&&(e.material.opacity=Math.max(0,t*.95))}function sS(){const i=new $(new le(7.5,16,12),new kt({color:16774340,fog:!1}));i.position.copy(y0).multiplyScalar(210);const e=new $(new le(13,16,12),new kt({color:16769154,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));return i.add(e),i}function rS(){const i=[],e=new Fo({color:16777215,transparent:!0,opacity:.88});for(let t=0;t<12;t++){const n=new Te,s=(r,a,o,c)=>{const l=new $(new le(r,12,10),e);l.position.set(a,o,c),l.scale.y=.62,n.add(l)};s(3.1,0,0,0),s(2.2,2.8,.25,.3),s(1.9,-2.5,.1,-.25),s(1.6,.5,.85,.35),s(1.3,1.4,-.15,-1.1),n.position.set(-110+t*20,26+t%4*2.4,-70+t%5*28),n.userData.speed=.45+t%3*.12,i.push(n)}return i}function aS(i){const e=new Fo({color:6134346}),t=new Fo({color:7311202}),n=new le(1,12,8),s=[];for(let m=0;m<18;m++){const x=m/18*Math.PI*2,p=it+90+m%3*18;s.push([Math.cos(x)*p,Math.sin(x)*p,18+m%4*4,10+m%3*3])}const r=new Zt(n,e,s.length),a=new Ot;s.forEach(([m,x,p,g],v)=>{a.position.set(m,g*.15,x),a.scale.set(p,g,p*.85),a.updateMatrix(),r.setMatrixAt(v,a.matrix)}),r.castShadow=!1,r.receiveShadow=!1,i.add(r);const o=[];for(let m=0;m<14;m++){const x=m/14*Math.PI*2+.2;o.push([Math.cos(x)*(it+180),Math.sin(x)*(it+180)])}const c=new Zt(n,t,o.length);o.forEach(([m,x],p)=>{a.position.set(m,4,x),a.scale.set(28,16,22),a.updateMatrix(),c.setMatrixAt(p,a.matrix)}),i.add(c);const l=new oe(.4,.55,3.2,5),h=new le(2.1,7,5),d=[];for(let m=0;m<28;m++){const x=m/28*Math.PI*2,p=it+36+m%4*6;d.push([Math.cos(x)*p,Math.sin(x)*p])}const u=new Zt(l,P(7162945),d.length),f=new Zt(h,yi(3046706),d.length);d.forEach(([m,x],p)=>{a.position.set(m,1.6,x),a.scale.setScalar(1),a.updateMatrix(),u.setMatrixAt(p,a.matrix),a.position.set(m,4.1,x),a.scale.setScalar(.9+p%3*.12),a.updateMatrix(),f.setMatrixAt(p,a.matrix)}),u.castShadow=!1,f.castShadow=!1,i.add(u,f)}function oS(i,e){const t=[],n=new Map;for(const[l,h]of e){const d=Math.abs(l)<8?`z:${l.toFixed(1)}`:`x:${h.toFixed(1)}`,u=n.get(d)??[];u.push([l,h]),n.set(d,u)}for(const l of n.values()){l.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);for(let h=0;h<l.length-1;h++){const[d,u]=l[h],[f,m]=l[h+1];if(!(Math.hypot(f-d,m-u)>14))for(let p=1;p<=5;p++){const g=p/6,v=Math.sin(g*Math.PI)*.55,E=new R(d+(f-d)*g,4.15-v,u+(m-u)*g);t.push(E)}}}if(!t.length)return;const s=P(16774064,{emissive:new Ne(16769154),emissiveIntensity:1.15,roughness:.28});s.userData.baseGlow=1.15;const r=new Zt(new le(.11,6,5),s,t.length),a=new Ot;t.forEach((l,h)=>{a.position.copy(l),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!1,i.add(r);const o=[];for(const l of n.values()){l.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);for(let h=0;h<l.length-1;h++){const[d,u]=l[h],[f,m]=l[h+1];if(Math.hypot(f-d,m-u)>14)continue;let x=new R(d,4.2,u);for(let p=1;p<=6;p++){const g=p/6,v=Math.sin(g*Math.PI)*.55,E=new R(d+(f-d)*g,4.2-v,u+(m-u)*g);o.push(x.x,x.y,x.z,E.x,E.y,E.z),x=E}}}const c=new Pt;c.setAttribute("position",new st(o,3)),i.add(new bg(c,new tp({color:7166528,transparent:!0,opacity:.7})))}function cS(i){const e=[],t=[15022389,16763432,2001125,4431943,11225020,16740419],n=[{x1:-16,z1:18,x2:16,z2:18,y:6.2},{x1:-16,z1:-2,x2:16,z2:-2,y:6.2},{x1:-8,z1:70,x2:8,z2:70,y:7.4}];for(const s of n)for(let a=0;a<9;a++){const o=(a+.5)/9,c=new $(new Ut(.28,.7,3),P(t[a%t.length],{roughness:.48,metalness:.02,clearcoat:.2}));c.position.set(s.x1+(s.x2-s.x1)*o,s.y,s.z1+(s.z2-s.z1)*o),c.rotation.x=Math.PI,c.userData.phase=a*.7+s.z1,i.add(c),e.push(c)}return e}function lS(i,e){const t=[],n=[15753874,16772696,16740419,11225020,16777215,15684432];e.forEach(([o,c],l)=>{for(let h=0;h<6;h++){const d=h/6*Math.PI*2;t.push({x:o+Math.cos(d)*.85,z:c+Math.sin(d)*.85,color:n[(l+h)%n.length]})}});const s=new Zt(new oe(.03,.04,.28,4),yi(3046706),t.length),r=new Zt(new le(.12,6,5),P(16777215),t.length),a=new Ot;t.forEach((o,c)=>{a.position.set(o.x,.16,o.z),a.updateMatrix(),s.setMatrixAt(c,a.matrix),a.position.set(o.x,.34,o.z),a.updateMatrix(),r.setMatrixAt(c,a.matrix),r.setColorAt(c,new Ne(o.color))}),s.castShadow=!1,r.castShadow=!1,r.instanceColor&&(r.instanceColor.needsUpdate=!0),i.add(s,r)}function hS(i){const e=[{x:-5.5,z:56,yaw:.2,text:"PLAZA & RIDES"},{x:5.5,z:30,yaw:-.4,text:"FOOD COURT"},{x:-18,z:12,yaw:1.2,text:"TYCOON YARD"},{x:14,z:-16,yaw:-.8,text:"CAROUSEL"},{x:64,z:20,yaw:-1.1,text:"THRILL PLAZA"},{x:20,z:-64,yaw:.3,text:"NORTH WING"}];for(const t of e){const n=new Te;n.position.set(t.x,0,t.z),n.rotation.y=t.yaw;const s=new $(new oe(.08,.1,2.6,6),gt(9479342));s.position.y=1.3;const r=new $(new F(2.4,.7,.1),P(1402304));r.position.set(.7,2.15,0);const a=Yt(t.text,"#fffde7","rgba(13, 71, 161, 0.82)");a.position.set(.7,2.15,.12),a.scale.set(2.6,.7,1),n.add(s,r,a),i.add(n)}}function dS(i){const e=[],t=P(11789820,{emissive:new Ne(5227511),emissiveIntensity:.45,transparent:!0,opacity:.72,roughness:.12,metalness:.05});t.userData.baseGlow=.45;for(let o=0;o<6;o++){const c=o/6*Math.PI*2,l=new $(new oe(.05,.09,1.6,6),t);l.position.set(Math.cos(c)*1.7,1.7,Math.sin(c)*1.7),l.castShadow=!1,i.add(l),e.push(l)}const n=48,s=new Float32Array(n*3);for(let o=0;o<n;o++)s[o*3]=(Math.random()-.5)*2.4,s[o*3+1]=2.2+Math.random()*2.2,s[o*3+2]=(Math.random()-.5)*2.4;const r=new Pt;r.setAttribute("position",new jt(s,3));const a=new vr(r,new Ui({color:14808574,size:.18,transparent:!0,opacity:.7,depthWrite:!1}));return i.add(a),{jets:e,mist:a}}function uS(i,e,t){for(const n of i.clouds)n.position.x+=e*n.userData.speed,n.position.x>130&&(n.position.x=-130);for(const n of i.pennants)n.rotation.z=Math.sin(t*3.2+n.userData.phase)*.28,n.rotation.y=Math.sin(t*2.1+n.userData.phase)*.18;for(let n=0;n<i.jets.length;n++){const s=i.jets[n],r=.85+Math.sin(t*4+n)*.22;s.scale.y=r,s.position.y=1.35+r*.45}if(i.mist){const n=i.mist.geometry.getAttribute("position");if(n instanceof jt){for(let s=0;s<n.count;s++){let r=n.getY(s)+e*(.7+s%5*.08);r>4.6&&(r=2.1),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(t*2+s)*e*.15)}n.needsUpdate=!0}}}class fS extends Kf{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new F;e.deleteAttribute("uv");const t=new kl({side:gn}),n=new kl,s=new Yg(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Zt(e,n,6),o=new Ot;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new $(e,nr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new $(e,nr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new $(e,nr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new $(e,nr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new $(e,nr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new $(e,nr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function nr(i){return new Fo({color:0,emissive:16777215,emissiveIntensity:i})}function pS(i){const e=[];return i.traverse(t=>{if(!(t instanceof $))return;const n=t.material;n instanceof ii&&(n.userData.baseEmissive=n.emissive.clone(),n.userData.baseIntensity=n.emissiveIntensity,e.push(n))}),e}function Vc(i){const e=new Te;for(let n=0;n<3;n++){const s=new $(new le(.12+n*.03,8,6),P(16764370,{transparent:!0,opacity:.72,emissive:new Ne(16747136),emissiveIntensity:.55}));s.position.set((n-1)*.2,.72+n*.16,.08),e.add(s)}const t=new $(new le(.07,8,6),P(16732754,{emissive:new Ne(16717636),emissiveIntensity:1.2}));return t.position.set(.28,.86,.12),e.add(t),i.head.add(e),e}function Yu(i,e){var n;const t=new $(new le(1.28,24,16),P(e,{roughness:.35,metalness:.02}));t.scale.set(1.02,.9,.58),t.position.y=3.54,t.castShadow=!0,(n=i.torso.parent)==null||n.add(t)}function mS(i){let e,t=null,n=null;const s=new Te;switch(i){case"scout":{e=pi({shirt:15684432,pants:6111287,skin:16108848,face:!0,faceStyle:"angry",accessory:"none",accent:12986408,outfit:"hoodie",hair:"spiky",hairColor:4073251,pantsStyle:"jeans",shoeStyle:"black"}),t=Vc(e),s.scale.setScalar(1);break}case"heavy":{e=pi({shirt:2635155,pants:2171169,skin:15843965,face:!0,faceStyle:"furious",accessory:"none",accent:16766287,outfit:"varsity",hair:"bacon",hairColor:2171169,pantsStyle:"jeans",backpack:!0,shoeStyle:"black"}),Yu(e,1713022),t=Vc(e),s.scale.setScalar(1.22);break}case"boss":{e=pi({shirt:4854924,pants:3218322,skin:16108848,face:!0,faceStyle:"rage",accessory:"none",accent:16717636,outfit:"varsity",hair:"spiky",hairColor:1710618,pantsStyle:"jeans",shoeStyle:"red"}),Yu(e,6953882),t=Vc(e),n=new $(new ht(2.45,.11,8,28),P(16717636,{emissive:new Ne(16717636),emissiveIntensity:1.25,transparent:!0,opacity:.85})),n.rotation.x=Math.PI/2,n.position.y=.16,e.root.add(n);const r=new $(new F(.7,.42,.08),P(16773494,{emissive:new Ne(16771584),emissiveIntensity:.7}));r.position.set(0,3.7,.64),e.root.add(r),s.scale.setScalar(1.58);break}default:{const r=i;throw new Error(`Unhandled customer ${r}`)}}return s.add(e.root),{root:s,kind:i,body:e,leftArm:e.leftArm,rightArm:e.rightArm,leftLeg:e.leftLeg,rightLeg:e.rightLeg,steam:t,aura:n,flashMats:pS(s)}}function gS(i,e,t,n,s){vo(i.body,e,t,n>.12,0);const r=t?Math.abs(Math.sin(e*1.15))*.16:0;i.root.position.y=n+r,i.leftArm.rotation.z=t?.18:.08,i.rightArm.rotation.z=t?-.18:-.08,i.steam&&i.steam.children.forEach((a,o)=>{a.position.y=1.02+o*.2+Math.sin(s*7+o)*.08,a.scale.setScalar(.85+Math.abs(Math.sin(s*5+o))*.35)}),i.aura&&i.aura.material instanceof ii&&(i.aura.rotation.z=s*1.4,i.aura.material.emissiveIntensity=1.05+Math.sin(s*5)*.4,i.aura.material.userData.baseIntensity=i.aura.material.emissiveIntensity)}function _S(i,e){const t=Math.max(0,Math.min(1,e));if(i.kind==="scout"){i.rightArm.rotation.x=-2.2*t,i.leftArm.rotation.x=-.7*t,i.rightArm.rotation.z=.4*t;return}i.leftLeg.rotation.x=-.85*t,i.rightLeg.rotation.x=.35*t,i.leftArm.rotation.x=-1.4*t,i.rightArm.rotation.x=-1.4*t,i.body.root.position.y=.18*t}function xS(i,e){if(!(e<=.02))for(const t of i.flashMats){const n=typeof t.userData.baseIntensity=="number"?t.userData.baseIntensity:t.emissiveIntensity;n<.45||(t.emissiveIntensity=n+e*1.4)}}function vS(i,e){for(const t of i.flashMats){const n=t.userData.baseEmissive,s=typeof t.userData.baseIntensity=="number"?t.userData.baseIntensity:t.emissiveIntensity;e>.05?(t.emissive.setRGB(e,e*.22,e*.12),t.emissiveIntensity=1.05):n&&(t.emissive.copy(n),t.emissiveIntensity=s)}}function Wc(i){switch(i){case"scout":return{name:"Grumpy Guest",hp:3,bounty:12,coins:2,speed:6.4,plateY:8.5};case"heavy":return{name:"Raging VIP",hp:7,bounty:28,coins:3,speed:4.5,plateY:10.1};case"boss":return{name:"Mega Critic Boss",hp:16,bounty:90,coins:5,speed:3.7,plateY:12.4};default:{const e=i;throw new Error(`Unhandled customer ${e}`)}}}const io=["😡","REFUND!","NO STARS!","TOO SLOW!"];function Si(i,e,t=0,n=0,s=0){const r=new $(i,e);return r.position.set(t,n,s),r.castShadow=!1,r.receiveShadow=!0,r}function Ss(i,e,t,n,s){const r=bp();r.repeat.set(Math.max(1,e/8),Math.max(1,t/8)),r.needsUpdate=!0,i.add(Si(new F(e,.14,t),P(16777215,{map:r,roughness:.64}),n,.08,s))}function so(i,e,t,n){const s=Si(new oe(n,n,.18,18),P(2733814,{roughness:.22,metalness:.08}),e,.04,t);i.add(s)}function Xc(i,e,t,n,s){i.add(Si(new F(e,.28,t),P(9268835),n,.28,s))}function ir(i,e,t,n,s,r){const a=new Te;a.position.set(t,0,n),a.rotation.y=s,a.add(Si(new F(1.4,8.5,1.4),P(r),-6.2,4.25,0)),a.add(Si(new F(1.4,8.5,1.4),P(r),6.2,4.25,0)),a.add(Si(new F(14.2,1.1,1.2),P(16766287),0,8.6,0));const o=Yt(e.toUpperCase(),"#fffde7");o.position.set(0,10.4,0),a.add(o),i.add(a)}function sr(i,e,t,n){i.add(Si(new oe(16,16.4,.16,18),P(n,{roughness:.55}),e,.07,t));const s=Si(new oe(2.4,2.7,.55,12),P(15527921),e,.32,t),r=Si(new oe(1.9,1.9,.12,12),P(5227511),e,.62,t);i.add(s,r)}function yS(i,e){Ss(i,14,1080,0,-40),Ss(i,14,1080,0,80),Ss(i,1080,14,-40,0),Ss(i,1080,14,80,18),Ss(i,14,700,520,-160),Ss(i,700,14,260,-520),Ss(i,1080,12,620,32),sr(i,0,18,14142664),sr(i,520,180,12364452),sr(i,40,-620,11583173),sr(i,540,-520,7901340),sr(i,-620,-40,13747433),sr(i,-40,620,11725810),ir(i,"Main Midway",0,96,0,12986408),ir(i,"Pirate Cove",430,180,Math.PI/2,7162945),ir(i,"Space Frontier",40,-500,0,3754411),ir(i,"Spooky Woods",500,-430,Math.PI/2,4854924),ir(i,"Fantasy Kingdom",-500,-40,Math.PI/2,9315498),ir(i,"Splash Zone",-40,500,0,33679),so(i,610,250,28),so(i,-90,700,26),so(i,-700,50,22),so(i,80,-700,20),Xc(i,18,8,560,250),Xc(i,8,18,-40,668),Xc(i,18,8,-668,50);const t=[],n=[];for(let x=-18;x<=18;x++)Math.abs(x)<3||(t.push([-22,x*48],[22,x*48+10],[x*48,-22],[x*48+8,36]),n.push([-9,x*48],[9,x*48],[x*48,26],[x*48,10]));for(const x of qo)if(!(x.id==="midway"||x.id==="obby"))for(let p=0;p<8;p++){const g=p/8*Math.PI*2;t.push([x.x+Math.cos(g)*28,x.z+Math.sin(g)*28]),n.push([x.x+Math.cos(g)*18,x.z+Math.sin(g)*18])}for(let x=140;x<=1160;x+=56)t.push([x,8],[x,56]);const s=new oe(.28,.38,2.4,5),r=new le(1.55,6,5),a=new Zt(s,P(7162945),t.length),o=new Zt(r,yi(4431943),t.length),c=new Ot;t.forEach(([x,p],g)=>{c.position.set(x,1.2,p),c.scale.setScalar(.95+g%3*.1),c.updateMatrix(),a.setMatrixAt(g,c.matrix),c.position.set(x,3.1,p),c.updateMatrix(),o.setMatrixAt(g,c.matrix)}),a.castShadow=!1,o.castShadow=!1,i.add(a,o);const l=new Zt(new oe(.1,.14,4.2,5),P(3622735),n.length),h=new Zt(new le(.34,6,5),P(16769154,{emissive:new Ne(16769154),emissiveIntensity:.7}),n.length);n.forEach(([x,p],g)=>{c.position.set(x,2.1,p),c.scale.setScalar(1),c.updateMatrix(),l.setMatrixAt(g,c.matrix),c.position.set(x,4.35,p),c.updateMatrix(),h.setMatrixAt(g,c.matrix)}),i.add(l,h);const d=it-6,u=[];for(let x=-d;x<=d;x+=8)u.push([x,d],[x,-d]);for(let x=-d+8;x<=d-8;x+=8)u.push([-d,x]),(x<22||x>44)&&u.push([d,x]);const f=new Zt(new F(.18,2.1,.18),P(4073251),u.length);u.forEach(([x,p],g)=>{c.position.set(x,1.05,p),c.updateMatrix(),f.setMatrixAt(g,c.matrix)}),i.add(f);const m=(x,p,g,v)=>{i.add(Si(new F(x,.1,p),P(6111287),g,1.7,v))};m(d*2,.1,0,d),m(d*2,.1,0,-d),m(.1,d*2,-d,0),m(.1,d+22,d,(-d+22)/2),m(.1,d-44,d,(d+44)/2),e.addSolid(0,d,d*2,.5,2.1,!1),e.addSolid(0,-d,d*2,.5,2.1,!1),e.addSolid(-d,0,.5,d*2,2.1,!1),e.addSolid(d,(-d+22)/2,.5,d+22,2.1,!1),e.addSolid(d,(d+44)/2,.5,d-44,2.1,!1)}function O(i,e,t=0,n=0,s=0){const r=new $(i,e);return r.position.set(t,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function Kt(i,e=.7){return P(i,{emissive:new Ne(i),emissiveIntensity:e,roughness:.28})}function br(i,e,t,n,s,r,a){for(let o=0;o<t;o++){const c=o/t*Math.PI*2,l=O(new le(.14,6,5),Kt(o%2?r:a,1.05),Math.cos(c)*n,s,Math.sin(c)*n);l.castShadow=!1,l.userData.chase=o,i.add(l),e.marquees.push(l)}}function Cn(i,e,t,n,s=0){const r=new Te;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function SS(){return{carousel:[],ferris:[],pirate:[],coaster:[],droptower:[],bumpers:[],teacups:[],flume:[],swinger:[],haunted:[],rocket:[],megacoaster:[],gigacoaster:[],scrambler:[],zipline:[],gondola:[],viking:[],bumperboats:[],river:[],waterslide:[],lasertag:[],ufo:[],zerog:[],dragon:[],castlecarousel:[],ghosttrain:[],pendulum:[],observatory:[],monstertruck:[],minigolf:[],funhouse:[]}}function MS(i,e){const t={carousel:null,horses:[],ferris:null,coasterCurve:null,coasterTrain:null,pirate:null,dropCarriage:null,dropBeacon:null,bumpers:[],bumperBounds:null,fountain:null,teacups:null,teacupCups:[],flumeCurve:null,flumeBoats:[],flumeT:0,flumeSplash:null,swinger:null,swings:[],hauntedCurve:null,hauntedCarts:[],hauntedT:0,rocketHub:null,cottonSpinners:[],megaRides:[],seats:SS(),benchSeats:[],marquees:[],pennants:[],jets:[],mist:null,nightBoost:0},n=bp(),s=P(11576460,{roughness:.7,metalness:.02,clearcoat:.08}),r=(l,h,d,u)=>{const f=n.clone();f.repeat.set(Math.max(1,l/4),Math.max(1,h/4)),f.needsUpdate=!0;const m=O(new F(l,.16,h),P(16777215,{map:f,roughness:.62,metalness:.04,clearcoat:.18}),d,.09,u);m.castShadow=!1,i.add(m),l>=h?(i.add(O(new F(l,.18,.22),s,d,.12,u+h/2)),i.add(O(new F(l,.18,.22),s,d,.12,u-h/2))):(i.add(O(new F(.22,.18,h),s,d+l/2,.12,u)),i.add(O(new F(.22,.18,h),s,d-l/2,.12,u)))};r(12,196,0,4),r(196,10,0,8),r(8,96,48,-8),r(8,88,-48,0),r(70,8,8,40),r(56,8,-10,-28),r(10,150,78,-8),r(120,9,28,-78),r(9,70,78,48),r(46,8,86,-28),t.fountain=bS();const a=dS(t.fountain);t.jets=a.jets,t.mist=a.mist,i.add(t.fountain),e.addSolid(0,8,7.2,7.2,1.3,!1),i.add(wS()),e.addSolid(-7.2,80,2.2,2.2,11,!1),e.addSolid(7.2,80,2.2,2.2,11,!1),e.addSolid(-12.5,78.5,4.2,3.4,3.2,!1),e.addSolid(12.5,78.5,4.2,3.4,3.2,!1);const o=[];for(let l=-5;l<=5;l++)l!==0&&o.push([-10,l*12],[10,l*12+4],[l*14,52],[l*14,-52]);o.push([-98,20],[98,-10],[-96,-48],[100,56],[-30,78],[34,82],[-88,64],[96,-64],[-40,-96],[18,-100],[88,-96]),ES(i,o);const c=[];for(let l=-96;l<=96;l+=12)c.push([-7.2,l],[7.2,l]);for(let l=-84;l<=84;l+=12)Math.abs(l)<8||c.push([l,14.2],[l,1.8]);for(let l=-84;l<=72;l+=12)c.push([70.8,l],[85.2,l]);for(let l=-36;l<=96;l+=12)c.push([l,-71.8],[l,-84.2]);TS(i,c),oS(i,c),t.pennants=cS(i),hS(i);for(const[l,h]of[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[72,8],[72,-36],[72,-64],[24,-72],[-8,-72],[88,40]]){const d=CS(l,h);i.add(d),t.benchSeats.push({mount:Cn(d,-1.28,.71,.32,0),pose:"seat"},{mount:Cn(d,1.28,.71,.32,0),pose:"seat"}),i.add(AS(l+2.4,h)),i.add(RS(l-2.2,h+1.2))}return lS(i,[[-16,16],[16,16],[-16,0],[16,0],[8,24],[-8,24],[-13.6,16],[18.4,16],[4.2,10.2],[-4.2,5.8],[20,2],[-22,36],[46,-20],[72,8],[72,-36],[24,-72],[88,40]]),PS(i),yS(i,e),t}function bS(){const i=new Te;i.position.set(0,0,8);const e=O(new oe(4.4,4.8,.7,28),P(15527921),0,.35,0),t=O(new oe(3.8,3.8,.18,28),Kt(5227511,.35),0,.72,0);t.castShadow=!1;const n=O(new oe(.45,.6,2.4,12),P(16119285),0,1.8,0),s=O(new oe(1.5,1.1,.35,16),P(16777215),0,3.05,0),r=O(new le(.35,10,8),Kt(11789820,.8),0,3.7,0);r.castShadow=!1,r.userData.spray=!0,i.add(e,t,n,s,r);const a=Yt("CENTRAL PLAZA","#fff8e1");return a.position.set(0,5.4,0),i.add(a),i}function wS(){const i=new Te,e=O(new F(2.2,11,2.2),P(12986408),-7.2,5.5,80),t=O(new F(2.2,11,2.2),P(12986408),7.2,5.5,80),n=O(new ht(7.2,.55,8,24,Math.PI),P(16766287),0,11,80);n.rotation.z=Math.PI;const s=O(new F(12.5,1.6,.3),P(1402304),0,12.6,80),r=Yt("THEME PARK","#fffde7");r.position.set(0,14.4,80),i.add(e,t,n,s,r);for(const a of[-12.5,12.5]){const o=O(new F(4.2,3.2,3.4),P(16775393),a,1.6,78.5),c=O(new F(4.8,.35,4),P(15022389),a,3.35,78.5),l=O(new F(2.2,1.2,.08),Kt(8508666,.25),a,1.8,80.25);l.castShadow=!1,i.add(o,c,l)}return i}function ES(i,e){const t=new oe(.28,.38,2.4,6),n=new le(1.55,8,6),s=new Zt(t,P(7162945),e.length),r=new Zt(n,yi(4431943),e.length),a=new Ot;e.forEach(([o,c],l)=>{a.position.set(o,1.2,c),a.scale.setScalar(.9+l%3*.12),a.updateMatrix(),s.setMatrixAt(l,a.matrix),a.position.set(o,3.1,c),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),s.castShadow=!0,r.castShadow=!1,i.add(s,r)}function TS(i,e){const t=new Zt(new oe(.1,.14,4.2,6),P(3622735),e.length),n=Kt(16769154,.95);n.userData.baseGlow=.95;const s=new Zt(new le(.38,8,6),n,e.length),r=new Ot;e.forEach(([a,o],c)=>{r.position.set(a,2.1,o),r.scale.setScalar(1),r.updateMatrix(),t.setMatrixAt(c,r.matrix),r.position.set(a,4.35,o),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}),t.castShadow=!1,s.castShadow=!1,i.add(t,s)}function CS(i,e){const t=new Te;t.position.set(i,0,e);const n=P(16777215,{map:da(),roughness:.58,metalness:.04,clearcoat:.16});return t.add(O(new F(5.8,.18,2.15),n,0,.62,.28)),t.add(O(new F(5.8,1.45,.14),n,0,1.38,-1.92)),t.add(O(new F(.14,.56,1.55),gt(9479342),-2.45,.3,.18)),t.add(O(new F(.14,.56,1.55),gt(9479342),2.45,.3,.18)),t}function AS(i,e){const t=new Te;return t.position.set(i,0,e),t.add(O(new oe(.7,.6,.55,10),P(12364452),0,.28,0)),t.add(O(new le(.55,8,6),P(6732650),0,.85,0)),t.add(O(new le(.16,6,5),P(15753874),.2,1.15,.1)),t}function RS(i,e){return O(new oe(.32,.28,.9,10),P(4545124),i,.45,e)}function PS(i){const e=(t,n,s,r)=>{const a=O(new le(1,12,8),yi(3046706),s,.7,r);a.scale.set(t,.85,n),a.castShadow=!1,i.add(a)};for(let t=-88;t<=64;t+=8)t>24&&t<40||e(1.5,2.4,64.5,t);for(let t=-28;t<=92;t+=8)e(2.4,1.5,t,-66);for(let t=44;t<=68;t+=8)e(1.4,2.2,62,t)}function LS(i,e,t){const n=new Te;n.position.set(20,0,-8);const s=O(new oe(9.3,9.5,.85,32),P(16777215,{map:wp("#f0b429"),roughness:.4,metalness:.12}),0,.5,0),r=O(new ht(9.3,.14,8,32),gt(16766287),0,.95,0);r.rotation.x=Math.PI/2,n.add(s,r),br(n,e,16,9.05,1.05,16773494,16747136);const a=new Te;for(let l=0;l<12;l++){const h=O(new oe(9.5,9.7,.2,8,1,!1,l/12*Math.PI*2,Math.PI/6),P(16777215,{map:Is(l%2?"#ffffff":"#e53935",l%2?"#ffebee":"#ffffff"),roughness:.46}),0,9.15,0);h.rotation.x=.16,a.add(h);const d=O(new le(.16,6,5),Kt(16774557,1),Math.cos(l/12*Math.PI*2)*9.1,8.8,Math.sin(l/12*Math.PI*2)*9.1);d.castShadow=!1,a.add(d)}const o=O(new Ut(9.7,2.6,16),P(12986408),0,10.45,0),c=O(new le(.42,10,8),P(16766287),0,11.95,0);a.add(o,c),n.add(a),e.horses=[],e.seats.carousel=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,d=new Te;d.position.set(Math.cos(h)*6.35,2.42,Math.sin(h)*6.35),d.rotation.y=-h+Math.PI/2;const u=l%2?16777215:16764032,f=O(new Fi(.9,2.05,4,8),P(u),0,.22,0);f.rotation.z=Math.PI/2;const m=O(new Fi(.3,.85,3,6),P(u),1.28,.95,0);m.rotation.z=-.55;const x=O(new le(.42,8,6),P(l%2?16448250:16769202),1.82,1.42,0),p=O(new F(1.7,.22,1.95),P(12986408),-.08,1.12,0);d.add(f,m,x,p),d.userData.baseY=2.42,d.userData.phase=l*.8,n.add(d),e.horses.push(d);const g=O(new oe(.09,.09,7.6,8),gt(16769154),Math.cos(h)*6.35,5.15,Math.sin(h)*6.35);n.add(g),e.seats.carousel.push({mount:Cn(d,-.08,1.23,0,Math.PI/2),pose:"horse"})}i.add(n),e.carousel=n,t.addSolid(20,-8,16,16,.95,!0)}function IS(i,e,t){const o=new Te;o.position.set(50,18,-36);const c=O(new ht(14,.26,8,48),gt(16119802),0,0,.45),l=O(new ht(14,.26,8,48),gt(16119802),0,0,-.45),h=Kt(4244735,.85),d=Kt(16744619,.85);h.userData.baseGlow=.85,d.userData.baseGlow=.85;const u=O(new ht(14,.08,8,48),h,0,0,.72),f=O(new ht(14,.08,8,48),d,0,0,-.72);u.castShadow=!1,f.castShadow=!1,o.add(c,l,u,f),br(o,e,18,14,0,16773494,8444159),e.seats.ferris=[];for(let p=0;p<12;p++){const g=p/12*Math.PI*2,v=O(new oe(.08,.08,14,6),P(13621468),Math.cos(g)*14*.5,Math.sin(g)*14*.5,0);v.rotation.z=g-Math.PI/2,o.add(v);const E=new Te;E.position.set(Math.cos(g)*14,Math.sin(g)*14,0);const b=O(new oe(.08,.08,3.4,6),P(9479342),0,1.7,0),T=O(new F(4.9,.18,6.3),P(p%2?16772696:16740419),0,-2.72,.15),w=O(new F(3.35,.3,1.75),P(6111287),0,-2.38,-.12),_=O(new F(3.35,1.95,.14),P(5125166),0,-1.38,-2.28),M=O(new F(.1,.95,5.6),P(16775393),-2.35,-2.05,.2),I=O(new F(.1,.95,5.6),P(16775393),2.35,-2.05,.2),A=O(new F(4.5,.18,.12),P(16775393),0,-.92,2.55),k=O(new Ut(2.7,.7,4),P(1402304),0,3.85,.1);k.rotation.y=Math.PI/4;const z=O(new F(.1,5.4,.1),P(16775393),-2.3,.05,2.85),N=O(new F(.1,5.4,.1),P(16775393),2.3,.05,2.85),V=O(new F(.1,5.4,.1),P(16775393),-2.3,.05,-2.75),H=O(new F(.1,5.4,.1),P(16775393),2.3,.05,-2.75);E.add(b,T,w,_,M,I,A,k,z,N,V,H),E.userData.cabin=!0,o.add(E),e.seats.ferris.push({mount:Cn(E,0,-2.23,-.06,0),pose:"seat"})}const m=O(new oe(1.35,1.35,1.4,16),P(16766287),0,0,0);m.rotation.x=Math.PI/2,o.add(m);for(let p=0;p<12;p++){const g=p/12*Math.PI*2,v=O(new le(.18,6,5),Kt(16773494,1),Math.cos(g)*1.6,Math.sin(g)*1.6,.85);v.castShadow=!1,o.add(v)}i.add(o);const x=p=>{const g=O(new oe(.34,.5,20,8),gt(11583173),50+p*4.2,9.2,-36);g.rotation.z=p*.26,i.add(g)};x(-1),x(1),i.add(O(new F(10,.55,4),P(5533306),50,.3,-36)),e.ferris=o,t.addSolid(50,-36,10,5,1.2,!1)}function DS(i,e,t){const n=new rs([new R(-42,2.2,-42),new R(-34,8.5,-52),new R(-22,14.5,-58),new R(-12,7.2,-52),new R(-16,4.4,-40),new R(-28,9.6,-34),new R(-40,3.4,-32),new R(-48,2.4,-38)],!0);e.coasterCurve=n;const s=gt(15527921);for(const l of[-.38,.38]){const h=n.getSpacedPoints(120).map((f,m,x)=>{const g=x[(m+1)%x.length].clone().sub(f).normalize(),v=new R(-g.z,0,g.x).normalize().multiplyScalar(l);return f.clone().add(v)}),d=new rs(h,!0),u=new $(new Yo(d,168,.09,6,!0),s);u.castShadow=!0,i.add(u)}const r=n.getSpacedPoints(18);for(const l of r)l.y<2.6||(i.add(O(new oe(.16,.2,l.y,6),P(7901340),l.x,l.y/2,l.z)),i.add(O(new F(1.1,.12,.12),P(9479342),l.x,l.y-.2,l.z)));const a=O(new F(10,.45,6.2),P(16777215,{map:da(),roughness:.55}),-42,2.15,-42),o=O(new F(10.6,.28,6.8),P(16777215,{map:Is("#c62828","#fff8e1"),roughness:.48}),-42,7.1,-42);i.add(a,o);for(let l=0;l<8;l++){const h=O(new le(.12,6,5),Kt(l%2?16773494:16747136,1.05),-46.2+l*1.2,6.85,-38.7);h.castShadow=!1,h.userData.chase=l,i.add(h),e.marquees.push(h)}for(const l of[-44.6,-39.4])i.add(O(new F(9.2,.12,.12),P(16774557),-42,3.4,l));t.addSolid(-42,-42,10,6.2,2.4,!0);const c=new Te;e.seats.coaster=[];for(let l=0;l<4;l++){const h=new Te;h.userData.offset=l*.058;const d=O(new F(3.55,.7,5.8),P(l===0?16772696:2733814),0,.15,.35),u=O(new F(3.15,.3,1.7),P(3622735),0,.62,-.15),f=O(new F(3.15,1.75,.14),P(2503224),0,1.52,-2.22),m=O(new F(2.95,.12,.12),P(15658734),0,2.16,1.45);h.add(d,u,f,m),c.add(h),e.seats.coaster.push({mount:Cn(h,0,.77,-.08,0),pose:"coaster"})}i.add(c),e.coasterTrain=c}function NS(i,e,t){i.add(O(new F(1.3,14,1.3),P(6111287),54-9.3,7,8)),i.add(O(new F(1.3,14,1.3),P(6111287),54+9.3,7,8)),i.add(O(new F(20.2,.8,1.4),P(5125166),54,14.1,8));const r=new Te;r.position.set(54,13.2,8);const a=O(new F(16.4,2.1,10.2),P(7162945),0,-4.1,0),o=O(new Ut(3.1,3.4,4),P(6111287),9,-4,0);o.rotation.z=-Math.PI/2;const c=O(new F(1.5,2.6,9.4),P(5125166),-8.4,-3.8,0),l=O(new F(16,.45,.2),P(9268835),0,-2.75,4.7),h=O(new F(16,.45,.2),P(9268835),0,-2.75,-4.7),d=O(new F(15.4,.24,9.3),P(16777215,{map:da(),roughness:.56}),0,-2.95,0);r.add(a,o,c,l,h,d),e.seats.pirate=[];for(const p of[-2.55,2.55])for(let g=-2;g<=2;g++)r.add(O(new F(2.85,.32,1.7),P(4073251),g*3.05,-2.48,p)),r.add(O(new F(2.85,1.55,.14),P(5125166),g*3.05,-1.62,p+Math.sign(p)*1.72)),e.seats.pirate.push({mount:Cn(r,g*3.05,-2.32,p,p>0?Math.PI:0),pose:"ship"});const u=O(new oe(.14,.18,7.2,8),P(15723497),.2,.8,0),f=O(new F(.12,4.4,3.8),P(16775393),.4,1,0),m=O(new F(.14,.48,3.8),P(12986408),.44,1.8,0),x=O(new F(.14,.48,3.8),P(1402304),.44,.3,0);r.add(u,f,m,x);for(let p=0;p<8;p++){const g=O(new le(.1,6,5),Kt(p%2?16773494:8444159,1.05),-5.2+p*1.45,-2.55,2.35);g.castShadow=!1,g.userData.chase=p,r.add(g),e.marquees.push(g)}i.add(r),e.pirate=r,t.addSolid(54,8,19,10.6,1.2,!1)}function kS(i,e,t){for(const[l,h]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])i.add(O(new F(.48,28,.48),gt(13621468),8+l,14,-56+h));for(let l=2;l<28;l+=2.2)i.add(O(new F(5.4,.16,.16),P(9479342),8,l,-56-2.6)),i.add(O(new F(5.4,.16,.16),P(9479342),8,l,-56+2.6)),i.add(O(new F(.16,.16,5.4),P(9479342),8-2.6,l,-56)),i.add(O(new F(.16,.16,5.4),P(9479342),8+2.6,l,-56));i.add(O(new oe(3.1,3.1,.7,14),P(15022389),8,28.4,-56)),i.add(O(new oe(3.1,3.1,.45,14),P(16777215),8,29,-56));const r=O(new le(.5,8,6),Kt(16717636,1),8,29.7,-56);r.castShadow=!1,i.add(r);const a=new Te;a.position.set(8,2.2,-56);const o=O(new ht(7.5,.42,8,28),gt(16763432),0,.15,0);br(a,e,12,7.45,.55,16773494,16732754),o.rotation.x=Math.PI/2;const c=O(new oe(7.1,7.1,.32,22),P(16772275),0,-.35,0);a.add(o,c),e.seats.droptower=[];for(let l=0;l<8;l++){const h=l/8*Math.PI*2,d=Math.atan2(-Math.cos(h),-Math.sin(h)),u=Math.cos(h)*4.55,f=Math.sin(h)*4.55,m=new Te;m.position.set(u,0,f),m.rotation.y=d,m.add(O(new F(2.95,.3,1.75),P(6111287),0,.08,.02)),m.add(O(new F(2.95,1.7,.14),P(5125166),0,.98,-2.12)),a.add(m),e.seats.droptower.push({mount:Cn(m,0,.23,.04,0),pose:"drop"})}i.add(a),e.dropCarriage=a,e.dropBeacon=r,t.addSolid(8,-56,15.2,15.2,1.4,!1)}function US(i,e,t){const r=O(new F(18,.28,16),P(16777215,{map:i2(),roughness:.38,metalness:.08}),-22,.22,44);r.castShadow=!1,i.add(r),i.add(O(new F(18.6,1.35,.45),P(2171169),-22,.8,36)),i.add(O(new F(18.6,1.35,.45),P(2171169),-22,.8,52)),i.add(O(new F(.45,1.35,16),P(2171169),-31,.8,44)),i.add(O(new F(.45,1.35,16),P(2171169),-13,.8,44));const a=O(new F(19.2,.22,17),P(16777215,{map:Is("#3949ab","#e8eaf6"),roughness:.46}),-22,8.1,44);i.add(a);for(let c=0;c<10;c++){const l=O(new le(.12,6,5),Kt(c%2?16773494:8444159,1.05),-30+c*1.7,7.85,52.2);l.castShadow=!1,l.userData.chase=c,i.add(l),e.marquees.push(l)}for(const[c,l]of[[-8.4,-7.4],[8.4,-7.4],[-8.4,7.4],[8.4,7.4]])i.add(O(new oe(.22,.22,7.8,8),P(16774557),-22+c,4,44+l));const o=[16732754,4244735,16772696,6942894,16744619];e.seats.bumpers=[],e.bumpers=o.map((c,l)=>{const h=new Te,d=O(new oe(2.85,3.05,.62,14),P(c),0,.48,0),u=O(new ht(2.95,.2,8,16),gt(3622735),0,.44,0);u.rotation.x=Math.PI/2;const f=O(new F(2.9,.3,1.7),P(2503224),0,.92,-.08),m=O(new F(2.9,1.5,.12),P(2171169),0,1.72,-2.15),x=O(new ht(.42,.05,6,12),P(15658734),0,2.52,1.38);h.add(d,u,f,m,x);const p=-27+l%3*4.2,g=41+Math.floor(l/3)*4.2;return h.position.set(p,.2,g),i.add(h),e.seats.bumpers.push({mount:Cn(h,0,1.07,0,0),pose:"bumper"}),{mesh:h,x:p,z:g,vx:2.4+l*.3,vz:l%2?2.1:-1.8}}),e.bumperBounds={minX:-22-7.2,maxX:-22+7.2,minZ:44-6.2,maxZ:44+6.2},t.addSolid(-22,44,18.6,16.4,1.4,!1)}function OS(i,e){i.add(O(new F(7,3.2,5),P(16775393),18,1.6,22)),i.add(O(new F(7.6,.3,5.6),P(15022389),18,3.35,22));const s=O(new F(7.2,.12,1.6),P(16777215,{map:Is("#e53935","#fff8e1"),roughness:.48}),18,2.7,25);i.add(s),i.add(O(new F(2.4,1.1,.2),P(2503224),18,2.1,22+2.55));const r=O(new le(1.1,12,8),P(16764032),18,4.5,22);r.scale.y=.55;const a=O(new oe(1,1,.28,12),P(7162945),18,4.15,22);i.add(r,a),i.add(O(new oe(1.3,1.3,.12,12),P(16777215),24,.9,26)),i.add(O(new oe(.08,.08,1.6,6),P(9479342),24,.8,26)),e.addSolid(18,22,7,5,3.2,!1)}function zS(i,e){i.add(O(new F(6.4,3,4.6),P(16301008),32,1.5,22)),i.add(O(new F(7,.28,5.2),P(15483002),32,3.15,22)),i.add(O(new F(6.6,.12,1.4),P(16777215,{map:Is("#ec407a","#fff0f5"),roughness:.48}),32,2.55,22+2.7));const s=O(new Ut(.7,1.8,10),P(16769202),32,4.3,22);s.rotation.x=Math.PI;const r=O(new le(.75,10,8),P(16774112),32,5.3,22);i.add(s,r),i.add(O(new F(2.2,1,.16),P(5125166),32,2,22+2.35)),e.addSolid(32,22,6.4,4.6,3,!1),Zu(i,24,16,16744619,"COTTON"),Zu(i,36,16,16773494,"POPCORN")}function Zu(i,e,t,n,s){i.add(O(new F(2.4,1.5,1.6),P(n),e,1.1,t)),i.add(O(new F(2.8,.1,2),P(16777215),e,2.3,t)),i.add(O(new oe(.28,.28,.16,10),P(2171169),e-.8,.35,t+.9)),i.add(O(new oe(.28,.28,.16,10),P(2171169),e+.8,.35,t+.9));const r=Yt(s,"#fffde7");r.position.set(e,3.2,t),r.scale.set(3.2,.9,1),i.add(r)}function FS(i,e){i.add(O(new F(6,14,6),P(8280002),-62,7,-28)),i.add(O(new F(7,.5,7),P(16766282),-62,14.3,-28)),i.add(O(new le(1.1,10,8),Kt(16773494,.6),-62,15.4,-28));for(let s=3;s<13;s+=3)i.add(O(new F(1.4,1.4,.1),Kt(11789820,.3),-62,s,-28+3.05));e.addSolid(-62,-28,6,6,14,!1)}function BS(i){for(let e=0;e<8;e++){const t=O(new le(.22,6,5),Kt(e%2?16773494:16747136,1),-6+e*1.7,11.4,80);t.castShadow=!1,i.add(t)}}function GS(i,e,t){const r=new Te;r.position.set(-28,0,-16);const a=O(new oe(8.3,8.6,.7,28),P(16777215,{map:wp("#7e57c2"),roughness:.38,metalness:.1}),0,.42,0);a.scale.set(1.32,1,1.32);const o=O(new ht(10.7,.12,8,28),gt(16766287),0,.8,0);o.rotation.x=Math.PI/2,r.add(a,o),br(r,e,16,10.3,.92,16773494,15368444);const c=O(new oe(1.1,1.3,1.4,16),P(16744619),0,1.15,0);r.add(c);const l=[16732754,4244735,16772696,6942894,16744619,16755520];e.teacupCups=[],e.seats.teacups=[];for(let d=0;d<6;d++){const u=d/6*Math.PI*2,f=new Te;f.position.set(Math.cos(u)*6.95,.85,Math.sin(u)*6.95),f.userData.phase=d*.9;const m=P(l[d]);m.side=ln;const x=O(new oe(3.4,2.8,1.55,18,1,!0),m,0,.78,0),p=O(new oe(2.72,2.72,.12,18),P(l[d]),0,.08,0),g=O(new ht(3.4,.09,8,16),P(16777215),0,1.55,0);g.rotation.x=Math.PI/2;const v=O(new F(2.9,.22,1.7),P(16775393),0,.42,-.06),E=O(new F(2.9,1.25,.12),P(16775393),0,1.1,-2.15),b=O(new ht(.52,.08,8,12),P(l[d]),3.4,.86,0);b.rotation.y=Math.PI/2,f.add(x,p,g,v,E,b),r.add(f),e.teacupCups.push(f),e.seats.teacups.push({mount:Cn(f,0,.53,0),pose:"seat"})}const h=new Te;h.position.y=4.6;for(let d=0;d<10;d++){const u=d/10*Math.PI*2,f=O(new oe(.05,.05,3.6,6),gt(16119802),Math.cos(u)*8.8,-1.7,Math.sin(u)*8.8),m=O(new le(.22,8,6),Kt(d%2?16773494:16744619,1.05),Math.cos(u)*8.8,.15,Math.sin(u)*8.8);m.castShadow=!1,h.add(f,m)}r.add(h),i.add(r),e.teacups=r,t.addSolid(-28,-16,22.2,22.2,.9,!0)}function HS(i,e,t){const r=P(2541274,{roughness:.18,metalness:.08,transparent:!0,opacity:.88,emissive:new Ne(44225),emissiveIntensity:.22}),a=P(9268835,{map:da(),roughness:.62}),o=new rs([new R(-62,1.1,-2),new R(-68,1.1,1),new R(-77,1.2,-2),new R(-80,4.8,-9),new R(-76,7.4,-15),new R(-69,3.2,-17),new R(-62,.7,-12),new R(-60,1,-6)],!0,"catmullrom",.35);e.flumeCurve=o;const c=48;for(let m=0;m<c;m++){const x=m/c,p=o.getPointAt(x),g=o.getPointAt((x+1/c)%1),v=Math.atan2(g.x-p.x,g.z-p.z),E=O(new F(5.9,.28,2.3),r,p.x,p.y,p.z);E.rotation.y=v,E.castShadow=!1;const b=O(new F(.28,.7,2.3),a,p.x,p.y+.2,p.z);b.rotation.y=v,b.translateX(2.95);const T=b.clone();T.translateX(-5.9),i.add(E,b,T)}const l=O(new F(1.2,7.2,1.2),gt(9479342),-70-8.4,3.6,-8-3.2);i.add(l),e.flumeBoats=[],e.seats.flume=[];for(let m=0;m<3;m++){const x=new Te;x.userData.offset=m*.33;const p=P(16777215,{map:da(),roughness:.55}),g=O(new F(3.55,.16,9.6),p,0,.42,0),v=O(new F(.16,.95,9.6),p,-1.78,.88,0),E=O(new F(.16,.95,9.6),p,1.78,.88,0),b=O(new F(3.55,.95,.16),p,0,.88,4.8),T=O(new F(3.55,.95,.16),p,0,.88,-4.8),w=O(new F(3.05,.18,1.55),P(7162945),0,.62,1.7),_=O(new F(3.05,.18,1.55),P(7162945),0,.62,-2.15),M=O(new F(3.05,1.2,.12),P(6111287),0,1.24,-.48),I=O(new F(3.05,1.2,.12),P(6111287),0,1.24,-4.32);x.add(g,v,E,b,T,w,_,M,I),i.add(x),e.flumeBoats.push(x),e.seats.flume.push({mount:Cn(x,0,.71,1.7),pose:"seat"}),e.seats.flume.push({mount:Cn(x,0,.71,-2.15),pose:"seat"})}const h=36,d=new Float32Array(h*3);for(let m=0;m<h;m++)d[m*3]=-62+(Math.random()-.5)*2.4,d[m*3+1]=.8+Math.random()*1.6,d[m*3+2]=-12+(Math.random()-.5)*2.4;const u=new Pt;u.setAttribute("position",new jt(d,3));const f=new vr(u,new Ui({color:16121343,size:.28,transparent:!0,opacity:.85,depthWrite:!1}));f.userData.origin={x:-62,z:-12},i.add(f),e.flumeSplash=f,t.addSolid(-71,-8,20,18,1.1,!1)}function VS(i,e,t){const r=new Te;r.position.set(32,0,-62);const a=O(new oe(2.2,2.6,1.1,16),P(6111287),0,.55,0),o=O(new oe(.55,.75,13.5,12),gt(15527921),0,7.2,0);r.add(a,o);const c=new Te;c.position.y=13.2;for(let h=0;h<12;h++){const d=O(new oe(7.4,7.6,.28,8,1,!1,h/12*Math.PI*2,Math.PI/6),P(h%2?16732754:16773494),0,0,0);c.add(d)}const l=O(new Ut(1.4,1.6,10),P(16717636),0,1.1,0);c.add(l),br(c,e,18,7.3,-.2,16773494,4244735),r.add(c),e.swings=[],e.seats.swinger=[];for(let h=0;h<8;h++){const d=h/8*Math.PI*2,u=new Te;u.position.set(Math.cos(d)*1.4,12.6,Math.sin(d)*1.4),u.rotation.y=-d,u.userData.phase=h*.4;const f=O(new oe(.04,.04,5.4,6),gt(11583173),2.6,-2.6,0);f.rotation.z=.7;const m=O(new F(2.25,.16,2.95),P(h%2?2733814:16740419),4.55,-5.1,0),x=O(new F(.12,1.5,2.95),P(h%2?166097:15092249),2.42,-4.32,0);u.add(f,m,x),c.add(u),e.swings.push(u),e.seats.swinger.push({mount:Cn(u,4.72,-5.02,0,Math.PI/2),pose:"swing"})}i.add(r),e.swinger=r,t.addSolid(32,-62,6,6,13.5,!1)}function WS(i,e,t,n,s){if(i.fountain){const r=i.fountain.children.find(a=>a.userData.spray);r&&(r.position.y=3.7+Math.sin(t*3)*.18)}for(let r=0;r<i.marquees.length;r++){const a=i.marquees[r].material;if(a instanceof ii){const o=i.marquees[r].userData.chase??r;a.emissiveIntensity=(.28+(Math.floor(t*7+o)%3===0?1.15:.2))*(1+i.nightBoost*.7)}}if(i.carousel){i.carousel.rotation.y+=e*.62;for(const r of i.horses)r.position.y=r.userData.baseY+Math.sin(t*3+r.userData.phase)*.35}if(i.ferris){i.ferris.rotation.z+=e*.24;for(const r of i.ferris.children)r.userData.cabin&&(r.rotation.z=-i.ferris.rotation.z)}if(i.coasterTrain&&i.coasterCurve){const r=i.coasterCurve.getPointAt(n.value).y,a=r>10?.045:r<4?.16:.1;n.value=(n.value+e*a)%1;for(const o of i.coasterTrain.children){const c=(n.value-o.userData.offset+1)%1,l=i.coasterCurve.getPointAt(c),h=i.coasterCurve.getPointAt((c+.008)%1);o.position.copy(l),o.lookAt(h)}}if(i.pirate&&(i.pirate.rotation.x=Math.sin(t*.82)*.92),i.dropCarriage&&(s.phase===0?(s.y+=e*4.2,s.y>=24&&(s.y=24,s.phase=1,s.wait=1.1)):s.phase===1?(s.wait-=e,s.wait<=0&&(s.phase=2)):s.phase===2?(s.y-=e*22,s.y<=2.4&&(s.y=2.2,s.phase=3,s.wait=1.4)):(s.wait-=e,s.y=2.2+Math.max(0,s.wait-1)*.4,s.wait<=0&&(s.phase=0)),i.dropCarriage.position.y=s.y),i.dropBeacon){const r=i.dropBeacon.material;r instanceof ii&&(r.emissiveIntensity=.45+Math.abs(Math.sin(t*6))*1.05)}if(i.bumperBounds){const r=i.bumperBounds;for(const a of i.bumpers)a.x+=a.vx*e,a.z+=a.vz*e,(a.x<r.minX||a.x>r.maxX)&&(a.vx*=-1),(a.z<r.minZ||a.z>r.maxZ)&&(a.vz*=-1),a.x=ws.clamp(a.x,r.minX,r.maxX),a.z=ws.clamp(a.z,r.minZ,r.maxZ),a.mesh.position.set(a.x,.2,a.z),a.mesh.rotation.y=Math.atan2(a.vx,a.vz);for(let a=0;a<i.bumpers.length;a++)for(let o=a+1;o<i.bumpers.length;o++){const c=i.bumpers[a],l=i.bumpers[o],h=l.x-c.x,d=l.z-c.z,u=Math.hypot(h,d);if(u>.01&&u<6.3){const f=h/u,m=d/u;c.vx-=f*1.4,c.vz-=m*1.4,l.vx+=f*1.4,l.vz+=m*1.4}}}if(i.teacups){i.teacups.rotation.y+=e*.85;for(const r of i.teacupCups)r.rotation.y+=e*(1.6+r.userData.phase%1*.4)}if(i.flumeCurve){i.flumeT=(i.flumeT+e*.08)%1;for(const r of i.flumeBoats){const a=(i.flumeT+r.userData.offset)%1,o=i.flumeCurve.getPointAt(a),c=i.flumeCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.flumeSplash){const r=i.flumeSplash.geometry.getAttribute("position"),a=i.flumeSplash.userData.origin;if(r instanceof jt){for(let o=0;o<r.count;o++){let c=r.getY(o)+e*(1.4+o%4*.25);c>3.2&&(c=.7,r.setX(o,a.x+(Math.random()-.5)*2.2),r.setZ(o,a.z+(Math.random()-.5)*2.2)),r.setY(o,c)}r.needsUpdate=!0}}if(i.swinger){const r=i.swinger.children.find(a=>a instanceof Te&&a.position.y>10);r&&(r.rotation.y+=e*.72);for(const a of i.swings)a.rotation.z=.55+Math.sin(t*1.4+a.userData.phase)*.08}if(i.hauntedCurve){i.hauntedT=(i.hauntedT+e*.07)%1;for(const r of i.hauntedCarts){const a=(i.hauntedT+r.userData.offset)%1,o=i.hauntedCurve.getPointAt(a),c=i.hauntedCurve.getPointAt((a+.012)%1);r.position.copy(o),r.lookAt(c)}}if(i.rocketHub){i.rocketHub.rotation.y+=e*.85;for(const r of i.rocketHub.children){if(!r.userData.rocket)continue;const a=r.userData.phase;r.position.y=3.4+Math.sin(t*1.5+a)*2.4,r.rotation.z=Math.sin(t*1.5+a)*.18}}for(const r of i.cottonSpinners)r.rotation.y+=e*2.4}function XS(i,e,t){i.add(O(new F(6.2,3.1,4.4),P(16773366),72,1.55,58)),i.add(O(new F(6.8,.22,5),P(16301008),72,3.2,58));const r=O(new F(6.6,.12,1.7),P(16777215,{map:Is("#f48fb1","#e1f5fe"),roughness:.46}),72,2.65,58+2.6);i.add(r);for(const[o,c]of[[-1.3,16301008],[1.3,8508666]]){const l=O(new oe(.05,.05,1.3,8),P(16775393),72+o,4.15,58),h=O(new le(.72,16,12),P(c,{roughness:.7}),72+o,4.85,58);h.scale.y=.82,i.add(l,h),e.cottonSpinners.push(h)}const a=Yt("COTTON CANDY","#fff0f6","rgba(173, 20, 87, 0.82)");a.position.set(72,5.8,58),i.add(a),t.addSolid(72,58,6.2,4.4,3.2,!1)}function qS(i,e){const s=O(new Ut(5.4,3.2,4),P(16777215,{map:Is("#e53935","#fff8e1"),roughness:.48}),96,5.3,12);s.rotation.y=Math.PI/4,i.add(s),i.add(O(new F(8.4,3.2,7.2),P(16775393),96,1.6,12));for(let a=0;a<3;a++){const o=O(new F(1.5,2.2,1.1),P(2171169),93.8+a*2.2,1.3,13.4),c=O(new F(1.1,.8,.08),Kt(a===1?6942894:4244735,1.1),96-2.2+a*2.2,1.7,12+1.98);c.castShadow=!1,i.add(o,c)}const r=Yt("PRIZE ARCADE","#fffde7","rgba(183, 28, 28, 0.84)");r.position.set(96,7.2,12),i.add(r),e.addSolid(96,12,8.4,7.2,3.2,!1)}function $S(i,e,t){i.add(O(new F(14,8.4,10),P(3622735),86,4.2,-48)),i.add(O(new Ut(8.2,4.2,4),P(2503224),86,10.2,-48));for(const a of[-5.4,5.4])i.add(O(new F(3.2,11,3.2),P(4545124),86+a,5.5,-48-2.4)),i.add(O(new Ut(2.4,3.2,4),P(2171169),86+a,12.4,-48-2.4));for(const[a,o]of[[-3.2,3.2],[0,3.2],[3.2,3.2],[-3.2,6.1],[3.2,6.1]]){const c=O(new F(1.3,1.6,.08),Kt(16774557,.85),86+a,o,-42.95);c.castShadow=!1,i.add(c)}i.add(O(new F(4.2,3.4,.3),P(4073251),86,1.8,-48+5.1));for(let a=0;a<8;a++)i.add(O(new F(.12,2.2,.12),gt(2171169),79+a*2,1.1,-48+7.2));i.add(O(new F(15,.08,.08),gt(2171169),86,1.8,-48+7.2));const r=new rs([new R(86,1.15,-48+5.4),new R(80,1.15,-48+8.5),new R(78,1.15,-46),new R(82,1.15,-54),new R(91,1.15,-48-6.5),new R(94,1.15,-47),new R(90,1.15,-40)],!0,"catmullrom",.4);e.hauntedCurve=r,e.hauntedCarts=[],e.seats.haunted=[];for(let a=0;a<4;a++){const o=new Te;o.userData.offset=a*.25,o.add(O(new F(2.4,.7,3.2),P(5125166),0,.45,0)),o.add(O(new F(2.2,.9,.12),P(4073251),0,1.15,-1.35));const c=O(new le(.16,8,6),Kt(16747109,1),0,1.35,1.2);c.castShadow=!1,o.add(c),i.add(o),e.hauntedCarts.push(o),e.seats.haunted.push({mount:Cn(o,0,.82,.1,0),pose:"coaster"})}t.addSolid(86,-48,16,12,8,!1)}function YS(i,e,t){i.add(O(new oe(1.5,2.1,16,24),P(15527921),58,8,-96)),i.add(O(new Ut(1.7,3.4,20),P(15022389),58,17.6,-96));const r=O(new F(.18,3.2,2.2),P(1402304),58+1.7,2.2,-96);i.add(r);const a=r.clone();a.position.x=58-1.7,i.add(a);const o=new Te;o.position.set(58,8.2,-96),e.seats.rocket=[];const c=[16732754,4244735,16772696,6942894,16744619,16755520];for(let l=0;l<6;l++){const h=l/6*Math.PI*2,d=O(new oe(.12,.12,8.4,10),gt(13621468),Math.cos(h)*4.2,0,Math.sin(h)*4.2);d.rotation.z=Math.PI/2,d.rotation.y=-h,o.add(d);const u=new Te;u.userData.rocket=!0,u.userData.phase=l*.9,u.position.set(Math.cos(h)*8.2,3.4,Math.sin(h)*8.2),u.rotation.y=-h+Math.PI/2;const f=O(new oe(.7,.85,2.6,16),P(c[l]),0,.2,0);f.rotation.x=Math.PI/2;const m=O(new Ut(.7,1.1,14),P(16777215),0,.2,1.7);m.rotation.x=Math.PI/2;const x=O(new F(1.3,.18,1.1),P(2503224),0,.15,-.15);u.add(f,m,x),o.add(u),e.seats.rocket.push({mount:Cn(u,0,.28,-.1,0),pose:"swing"})}i.add(o),e.rocketHub=o,br(o,e,12,2.2,1.2,16773494,8444159),t.addSolid(58,-96,4.4,4.4,16,!1)}function pt(i,e,t=0,n=0,s=0){const r=new $(i,e);return r.position.set(t,n,s),r.castShadow=!1,r.receiveShadow=!1,r}function At(i,e=.85){return P(i,{emissive:new Ne(i),emissiveIntensity:e,roughness:.3})}function ZS(){const i=[];for(let e=-552;e<=552;e+=46)Math.abs(e)<36||i.push([-11,e],[11,e+8]);for(let e=-552;e<=552;e+=46)Math.abs(e)<36||i.push([e,-11],[e+8,13]);for(const e of qo)e.id!=="obby"&&i.push([e.x+16,e.z+12],[e.x-16,e.z-10],[e.x+8,e.z-16]);return i}function vt(i,e,t,n,s=1){const r=new Zt(i,e,t.length),a=new Ot;return t.forEach(([o,c],l)=>{a.position.set(o,n,c),a.scale.setScalar(s),a.rotation.set(0,l%5*.4,0),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),r.castShadow=!1,r}function KS(i,e,t){const n=new Float32Array(i*3);for(let a=0;a<i;a++)n[a*3]=(Math.random()-.5)*46,n[a*3+1]=Math.random()*18,n[a*3+2]=(Math.random()-.5)*46;const s=new Pt;s.setAttribute("position",new jt(n,3));const r=new vr(s,new Ui({color:e,size:t,transparent:!0,opacity:.9,depthWrite:!1}));return r.frustumCulled=!1,r}function Us(i,e,t,n,s){i.add(pt(new F(1.1,7.2,1.1),P(n),e-5.4,3.6,t)),i.add(pt(new F(1.1,7.2,1.1),P(n),e+5.4,3.6,t)),i.add(pt(new F(12.2,.9,1),At(n,.55),e,7.3,t));const r=Yt(s,"#fffde7");r.position.set(e,9.1,t),i.add(r)}function JS(i,e){const t=new Te;t.position.set(-20,0,48),t.add(pt(new oe(.55,.75,2.2,8),P(7162945),0,1.1,0)),t.add(pt(new Ut(4.6,5.2,8),yi(1793568),0,4.2,0)),t.add(pt(new Ut(3.5,4.4,8),yi(3046706),0,7.1,0)),t.add(pt(new Ut(2.3,3.4,8),yi(3706428),0,9.6,0)),t.add(pt(new le(.42,8,6),At(16773494,1.2),0,11.5,0));for(let n=0;n<10;n++){const s=n/10*Math.PI*2;t.add(pt(new le(.16,6,5),At(n%2?16732754:16773494,1),Math.cos(s)*2.4,5.2+n%3,Math.sin(s)*2.4))}i.add(t),i.add(pt(new F(1.3,1.1,1.3),P(15022389),-16.4,.55,46.2)),i.add(pt(new F(1.1,.9,1.1),P(2001125),-15.1,.45,47.4)),i.add(pt(new F(1.2,1,1.2),P(16635957),-17.2,.5,48.6)),i.add(vt(new oe(.08,.08,2.2,6),P(16777215),e,1.1)),i.add(vt(new le(.28,6,5),At(16732754,.9),e.filter((n,s)=>s%2===0),2.3)),i.add(vt(new le(.28,6,5),At(6942894,.9),e.filter((n,s)=>s%2===1),2.3));for(const[n,s]of e.filter((r,a)=>a%4===0).slice(0,16)){const r=new Te;r.position.set(n+2.2,0,s),r.add(pt(new le(.7,8,6),P(16119285),0,.7,0)),r.add(pt(new le(.48,8,6),P(16777215),0,1.6,0)),r.add(pt(new Ut(.08,.4,6),P(16750592),0,1.6,.48)),i.add(r)}for(const[n,s]of e.filter((r,a)=>a%5===0).slice(0,12)){const r=pt(new ht(.55,.12,6,10),P(3046706),n,2.4,s-1.4);i.add(r)}}function QS(i,e,t){Us(i,0,42,4854924,"SPOOKY NIGHT"),i.add(vt(new le(.55,7,6),At(16740096,1.05),e,.55)),i.add(vt(new le(.16,6,5),At(13538264,1),e.filter((n,s)=>s%2===0),2.6)),i.add(vt(new le(.16,6,5),At(16750592,1),e.filter((n,s)=>s%2===1),2.6));for(const[n,s]of e.filter((r,a)=>a%4===0).slice(0,14))i.add(pt(new F(.7,1.1,.18),P(7901340),n+1.6,.55,s)),i.add(pt(new le(.38,7,5),P(9479342),n+1.6,1.15,s));for(let n=0;n<6;n++){const s=new Te;s.position.set(-12+n*5,2.4,28+n%3*4),s.userData.phase=n*.8,s.add(pt(new le(.55,8,6),At(16119285,.45),0,.4,0)),s.add(pt(new oe(.55,.7,.9,8),At(15658734,.35),0,-.15,0)),i.add(s),t.push(s)}}function jS(i,e){Us(i,0,42,1402304,"4TH OF JULY");const t=e.filter((s,r)=>r%2===0),n=e.filter((s,r)=>r%2===1);i.add(vt(new oe(.06,.06,3.4,5),P(11583173),t,1.7)),i.add(vt(new F(1.5,.9,.06),P(15022389),t.filter((s,r)=>r%3===0),2.8)),i.add(vt(new F(1.5,.9,.06),P(16777215),t.filter((s,r)=>r%3===1),2.8)),i.add(vt(new F(1.5,.9,.06),P(1402304),t.filter((s,r)=>r%3===2),2.8)),i.add(vt(new F(1.8,.18,.08),P(15022389),n.filter((s,r)=>r%3===0),3.1)),i.add(vt(new F(1.8,.18,.08),P(16777215),n.filter((s,r)=>r%3===1),3.1)),i.add(vt(new F(1.8,.18,.08),P(1402304),n.filter((s,r)=>r%3===2),3.1)),i.add(vt(new le(.14,6,5),At(16732754,1),e.filter((s,r)=>r%3===0),3.5)),i.add(vt(new le(.14,6,5),At(16777215,.8),e.filter((s,r)=>r%3===1),3.5)),i.add(vt(new le(.14,6,5),At(4244735,1),e.filter((s,r)=>r%3===2),3.5))}function eM(i,e){Us(i,0,42,14162784,"VALENTINE"),i.add(pt(new le(1.5,10,8),At(16728193,.9),-8,3.4,46)),i.add(pt(new le(1.5,10,8),At(16728193,.9),-5.6,3.4,46)),i.add(pt(new Ut(1.7,2.4,8),At(16056407,.8),-6.8,1.7,46)),i.add(vt(new le(.42,7,6),At(16744619,.95),e,1.5)),i.add(vt(new le(.14,6,5),At(16301008,1),e.filter((t,n)=>n%2===0),2.8)),i.add(vt(new le(.14,6,5),At(16777215,.7),e.filter((t,n)=>n%2===1),2.8))}function tM(i,e){Us(i,0,42,9315498,"EASTER");const t=[16301008,11725810,16774557,12968357,13747433];for(let n=0;n<Math.min(e.length,28);n++){const[s,r]=e[n],a=pt(new le(.7,8,6),P(t[n%t.length]),s,.85,r);a.scale.set(.85,1.15,.85),i.add(a)}for(const[n,s]of e.filter((r,a)=>a%5===0).slice(0,10)){const r=new Te;r.position.set(n+1.8,0,s),r.add(pt(new le(.45,8,6),P(16448250),0,.5,0)),r.add(pt(new le(.32,8,6),P(16777215),0,1.05,0)),r.add(pt(new Fi(.08,.45,3,6),P(16301008),-.12,1.5,0)),r.add(pt(new Fi(.08,.45,3,6),P(16301008),.12,1.5,0)),i.add(r)}i.add(vt(new le(.22,6,5),P(16027569),e.filter((n,s)=>s%3===0),.28,1))}function nM(i,e){Us(i,0,42,15690752,"HARVEST"),i.add(vt(new le(.62,7,6),P(16485376),e,.62));for(const[t,n]of e.filter((s,r)=>r%4===0).slice(0,12))i.add(pt(new oe(.7,.85,.7,8),P(14142664),t+1.8,.4,n)),i.add(pt(new le(.28,6,5),P(16764032),t+1.8,.85,n));i.add(vt(new F(1.6,.16,.08),P(15690752),e.filter((t,n)=>n%6===0),3.05)),i.add(vt(new F(1.6,.16,.08),P(16757504),e.filter((t,n)=>n%6===3),3.05))}function iM(i,e){const t=String(tm());Us(i,0,42,16361509,`NEW YEAR ${t}`);const n=Yt(t,"#fff8e1","rgba(80, 60, 10, 0.35)");n.position.set(-10,6.4,50),n.scale.set(5.2,1.6,1),i.add(n),i.add(pt(new le(1.3,10,8),At(16766287,.8),-10,4.4,50)),i.add(pt(new le(1.1,10,8),At(15527921,.7),-7.4,4.1,51.2)),i.add(vt(new Sh(.28),At(16773494,1),e,2.2)),i.add(vt(new le(.14,6,5),At(16774557,1),e.filter((s,r)=>r%2===0),3.3)),i.add(vt(new le(.14,6,5),At(14737632,.9),e.filter((s,r)=>r%2===1),3.3))}function sM(i,e){Us(i,0,42,3046706,"ST PATRICK"),i.add(vt(new le(.38,7,6),P(6732650),e,.5));const t=e.filter((n,s)=>s%2===0);i.add(vt(new oe(.06,.06,3.2,5),P(11583173),t,1.6)),i.add(vt(new F(1.4,.85,.06),P(4431943),t,2.7)),i.add(vt(new le(.14,6,5),At(6942894,1),e,3.2))}function rM(i){const e=new Te,t=ZS(),n=[];let s=16777215,r=.28,a=!1;switch(i){case"christmas":JS(e,t),s=16777215,r=.32;break;case"halloween":QS(e,t,n),s=16764032,r=.22;break;case"july4":jS(e,t),s=16774557,r=.18,a=!0;break;case"valentine":eM(e,t),s=16744619,r=.3;break;case"easter":tM(e,t),s=16301008,r=.2;break;case"thanksgiving":nM(e,t),s=16758605,r=.26;break;case"newyear":iM(e,t),s=16773494,r=.24,a=!0;break;case"patrick":sM(e,t),s=10868391,r=.2;break;default:{const c=i;throw new Error(`Unhandled holiday ${c}`)}}const o=KS(i==="christmas"?180:90,s,r);return e.add(o),{theme:i,group:e,particles:o,movers:n,wantsFireworks:a}}function aM(i,e,t,n,s){if(i.particles){i.particles.position.set(n,0,s);const r=i.particles.geometry.getAttribute("position");if(r instanceof jt){const a=i.theme==="christmas"?2.4:i.theme==="thanksgiving"?1.6:1.1;for(let o=0;o<r.count;o++){let c=r.getY(o)-a*e,l=r.getX(o)+Math.sin(t+o)*e*.6;c<.2&&(c=14+o%5,l=(Math.random()-.5)*46),r.setXYZ(o,l,c,r.getZ(o))}r.needsUpdate=!0}}for(const r of i.movers){const a=typeof r.userData.phase=="number"?r.userData.phase:0;r.position.y=2.3+Math.sin(t*1.4+a)*.45,r.rotation.y=t*.4+a}}function oM(i){i.group.traverse(e=>{if(!(e instanceof $)&&!(e instanceof vr)&&!(e instanceof Zt))return;e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.dispose()})}function $e(i,e,t=0,n=0,s=0){const r=new $(i,e);return r.position.set(t,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function Vo(i,e=.7){return P(i,{emissive:new Ne(i),emissiveIntensity:e,roughness:.28})}function cM(i,e,t,n,s=0){const r=new Te;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function _i(i,e,t,n,s,r,a,o,c=0){i.add($e(new F(1.35,.16,1.15),P(a),n,s,r)),i.add($e(new F(1.35,.85,.12),P(a),n,s+.48,r-.52)),e.seats[t].push({mount:cM(i,n,s+.12,r+.04,c),pose:o})}function S0(i,e,t,n,s){const r=[];for(let o=0;o<18;o++){const c=o/18*Math.PI*2,l=2.2+Math.sin(c*s)*n+(Math.sin(c*2)>.72?n*.85:0);r.push(new R(i+Math.cos(c)*t,l,e+Math.sin(c)*t*.72))}return new rs(r,!0,"catmullrom",.35)}function lM(i,e,t){const n=new $(new Yo(e,48,.18,5,!0),gt(t));n.castShadow=!1,i.add(n)}function M0(i,e,t,n,s,r,a){const o=[];e.seats[t]=[];for(let l=0;l<r;l++){const h=new Te;h.userData.offset=l*.08,h.add($e(new F(2.2,.55,2.8),P(s),0,.4,0)),_i(h,e,t,0,.72,.1,16775393,a),i.add(h),o.push(h)}const c=n.getPointAt(0);for(const l of o)l.position.copy(c);return o}function ls(i,e){i.megaRides.push(e)}function ro(i,e,t,n,s,r,a,o){const{x:c,z:l}=Et(n),h=S0(c,l-8,s,r,n==="gigacoaster"?3:2);if(lM(i,h,o),i.add($e(new F(8,.4,6),P(11583173),c,.3,l)),i.add($e(new oe(.35,.45,r+4,8),gt(7901340),c-s,r*.5,l-8)),n==="dragon"){const u=$e(new Ut(1.1,2.4,8),P(3046706),c,3.2,l+4);u.rotation.x=Math.PI/2,i.add(u)}const d=M0(i,e,n,h,a,4,"coaster");ls(e,{id:n,hub:i,motion:"train",curve:h,cars:d,t:0}),t.addSolid(c,l,8,6,1.2,!1)}function ao(i,e,t,n,s,r,a,o,c,l){const{x:h,z:d}=Et(n);i.add($e(new oe(o+2.4,o+2.8,.55,20),P(13621468),h,.28,d));const u=new Te;u.position.set(h,l,d),u.add($e(new oe(1.1,1.4,2.2,12),P(r),0,1.1,0)),e.seats[n]=[];for(let f=0;f<a;f++){const m=f/a*Math.PI*2,x=new Te;x.position.set(Math.cos(m)*o,.4,Math.sin(m)*o),x.rotation.y=-m,n==="ufo"?x.add($e(new le(1.15,10,8),Vo(s,.55),0,1.4,0)):n==="castlecarousel"?x.add($e(new F(1.1,1.3,2.1),P(s),0,.7,0)):n==="zerog"?x.add($e(new oe(.9,.9,1.8,10),P(s),0,.2,0)):x.add($e(new oe(1.5,1.3,.7,12),P(s),0,.2,0)),_i(x,e,n,0,.55,0,16775393,c),u.add(x)}n==="castlecarousel"&&(u.add($e(new Ut(o+1.2,3.2,10),P(9315498),0,4.2,0)),i.add($e(new F(3.2,6.5,3.2),P(14142664),h,3.3,d-o-4))),n==="ufo"&&u.add($e(new le(2.4,12,8),Vo(8444159,.7),0,3.2,0)),n==="zerog"&&u.add($e(new ht(o+.6,.28,8,18),gt(9489145),0,1.4,0)),i.add(u),ls(e,{id:n,hub:u,motion:"spin",curve:null,cars:[],t:0}),t.addSolid(h,d,3.2,3.2,2.4,!1)}function Ku(i,e,t,n,s,r){const{x:a,z:o}=Et(n);i.add($e(new F(1.1,r,1.1),gt(5533306),a-4.2,r/2,o)),i.add($e(new F(1.1,r,1.1),gt(5533306),a+4.2,r/2,o)),i.add($e(new F(9.4,.45,.45),gt(3622735),a,r,o));const c=new Te;c.position.set(a,r-.4,o);const l=new Te;l.position.set(0,-r+2.4,0),n==="viking"?(l.add($e(new F(3.2,1.1,7.4),P(s),0,.4,0)),l.add($e(new Ut(.7,1.6,6),P(16769154),0,1.3,3.4))):l.add($e(new le(1.5,10,8),P(s),0,.2,0)),e.seats[n]=[],_i(l,e,n,-.7,.85,.4,16775393,"ship"),_i(l,e,n,.7,.85,.4,16775393,"ship"),_i(l,e,n,-.7,.85,-1.3,16775393,"ship"),_i(l,e,n,.7,.85,-1.3,16775393,"ship"),c.add(l),i.add(c),ls(e,{id:n,hub:c,motion:"swing",curve:null,cars:[],t:0}),t.addSolid(a,o,3,3,r,!1)}function hM(i,e,t,n,s,r){const{x:a,z:o}=Et(n);i.add($e(new oe(1.3,1.7,r,10),P(s),a,r/2,o));const c=new Te;c.position.set(a,3.2,o),c.add($e(new oe(3.4,3.6,.4,14),P(16775393),0,0,0)),e.seats[n]=[];for(let l=0;l<4;l++){const h=l/4*Math.PI*2;_i(c,e,n,Math.cos(h)*2.1,.35,Math.sin(h)*2.1,s,"drop",-h)}i.add(c),ls(e,{id:n,hub:c,motion:"lift",curve:null,cars:[],t:r}),t.addSolid(a,o,3.4,3.4,r,!1)}function Ju(i,e,t,n,s){const{x:r,z:a}=Et(n),o=n==="gondola"?28:22;i.add($e(new F(1.2,16,1.2),gt(4545124),r-o/2,8,a)),i.add($e(new F(1.2,16,1.2),gt(4545124),r+o/2,8,a));const c=$e(new F(o,.08,.08),gt(13621468),r,15.2,a);c.castShadow=!1,i.add(c);const l=new rs([new R(r-o/2+1.5,13.4,a),new R(r,11.6,a),new R(r+o/2-1.5,13.4,a),new R(r,12.4,a+.2)],!0);e.seats[n]=[];const h=[];for(let d=0;d<3;d++){const u=new Te;u.userData.offset=d*.33,u.add($e(new F(2.2,1.6,2.2),P(s),0,0,0)),_i(u,e,n,0,-.35,0,16775393,"seat"),i.add(u),h.push(u)}ls(e,{id:n,hub:i,motion:"train",curve:l,cars:h,t:0}),t.addSolid(r-o/2,a,1.6,1.6,16,!1),t.addSolid(r+o/2,a,1.6,1.6,16,!1)}function Qu(i,e,t,n,s){const{x:r,z:a}=Et(n),o=$e(new oe(9.5,9.8,.35,20),Vo(2733814,.35),r,.12,a);o.castShadow=!1,i.add(o),i.add($e(new ht(9.6,.28,8,20),P(15527921),r,.32,a));const c=new Te;c.position.set(r,.4,a),e.seats[n]=[];const l=[];for(let h=0;h<4;h++){const d=new Te,u=h/4*Math.PI*2;d.position.set(Math.cos(u)*6.2,.2,Math.sin(u)*6.2),d.add($e(new oe(1.3,1.5,.55,10),P(s),0,.2,0)),_i(d,e,n,0,.45,0,16775393,n==="bumperboats"||n==="monstertruck"?"bumper":"seat"),c.add(d),l.push(d)}i.add(c),ls(e,{id:n,hub:c,motion:"boat",curve:null,cars:l,t:0}),t.addSolid(r,a,2.2,2.2,.6,!1)}function dM(i,e,t,n){const{x:s,z:r}=Et(n);i.add($e(new oe(2.2,2.6,14,10),P(2733814),s,7,r)),i.add($e(new F(2.4,.35,12),P(5227511),s,6.2,r+7));const a=new rs([new R(s,13.2,r),new R(s,8.4,r+4),new R(s,3.2,r+9),new R(s,1.3,r+12)]);e.seats[n]=[];const o=[];for(let c=0;c<2;c++){const l=new Te;l.userData.offset=c*.45,l.add($e(new oe(1.1,1.2,.35,10),P(16740419),0,.2,0)),_i(l,e,n,0,.4,0,16775393,"seat"),i.add(l),o.push(l)}ls(e,{id:n,hub:i,motion:"slide",curve:a,cars:o,t:0}),t.addSolid(s,r,4.6,4.6,14,!1)}function oo(i,e,t,n,s){const{x:r,z:a}=Et(n);if(i.add($e(new F(16,.3,14),yi(n==="minigolf"?6732650:3622735),r,.16,a-6)),n==="funhouse")for(let l=0;l<4;l++)i.add($e(new F(.2,3.2,4.5),Vo(14808574,.4),r-5+l*3.2,1.7,a-6));n==="lasertag"&&(i.add($e(new F(16,2.4,.3),P(2171169),r,1.3,a-13)),i.add($e(new F(.3,2.4,14),P(2171169),r-8,1.3,a-6)),i.add($e(new F(.3,2.4,14),P(2171169),r+8,1.3,a-6))),n==="minigolf"&&(i.add($e(new oe(.35,.35,.08,10),P(2171169),r+3,.34,a-8)),i.add($e(new oe(.08,.08,2.2,6),gt(16777215),r+3,1.3,a-8))),n==="monstertruck"&&i.add($e(new F(16,.2,14),yi(9268835),r,.22,a-6));const o=S0(r,a-6,5.2,.4,1),c=M0(i,e,n,o,s,3,n==="monstertruck"?"bumper":"seat");ls(e,{id:n,hub:i,motion:"train",curve:o,cars:c,t:0}),t.addSolid(r,a-6,2,2,.5,!1)}function co(i,e,t,n,s,r){const{x:a,z:o}=Et(t);i.add($e(new F(6.4,3.2,4.6),P(n),a,1.7,o)),i.add($e(new F(7.1,.35,5.2),P(s),a,3.45,o)),i.add($e(new F(5.2,.9,.2),P(r),a,2.3,o+2.35)),e.addSolid(a,o,6.4,4.6,3.4,!1)}function uM(i,e,t,n){switch(n){case"megacoaster":ro(i,e,t,n,16,8,15022389,16766287);return;case"gigacoaster":ro(i,e,t,n,22,14,1402304,8444159);return;case"dragon":ro(i,e,t,n,15,7,3046706,10868391);return;case"ghosttrain":ro(i,e,t,n,13,3.5,4854924,11771355);return;case"scrambler":ao(i,e,t,n,16740419,16766287,6,6.2,"seat",.7);return;case"castlecarousel":ao(i,e,t,n,16301008,16766287,6,6.4,"horse",.8);return;case"ufo":ao(i,e,t,n,8280002,8444159,6,6.6,"swing",1.1);return;case"zerog":ao(i,e,t,n,2541274,14743546,6,5.8,"drop",1.4);return;case"viking":Ku(i,e,t,n,7162945,12);return;case"pendulum":Ku(i,e,t,n,16732754,16);return;case"observatory":hM(i,e,t,n,9479342,22);return;case"zipline":Ju(i,e,t,n,16763432);return;case"gondola":Ju(i,e,t,n,15684432);return;case"bumperboats":Qu(i,e,t,n,16740419);return;case"river":Qu(i,e,t,n,2533018);return;case"monstertruck":oo(i,e,t,n,16740096);return;case"waterslide":dM(i,e,t,n);return;case"lasertag":oo(i,e,t,n,58879);return;case"minigolf":oo(i,e,t,n,16635957);return;case"funhouse":oo(i,e,t,n,15368444);return;case"pizza":co(i,t,n,16774112,15022389,16764032);return;case"churro":co(i,t,n,16769202,9268835,16764032);return;case"lemonade":co(i,t,n,16776679,16635957,16774557);return;case"toyshop":co(i,t,n,14938877,2001125,9489145);return;case"fireworks":{const{x:s,z:r}=Et(n);i.add($e(new oe(3.4,3.8,.4,12),P(3622735),s,.22,r));for(let a=0;a<5;a++)i.add($e(new oe(.18,.22,2.4,8),P(a%2?16732754:16766287),s-1.6+a*.8,1.5,r));t.addSolid(s,r,6.4,6.4,1.2,!1);return}case"dropper1":case"upgrader":case"dropper2":case"hqfloor":case"hqwalls":case"hqarch":case"hqroof":case"burger":case"icecream":case"carousel":case"gate":case"bumpers":case"ferris":case"pirate":case"coaster":case"droptower":case"teacups":case"flume":case"swinger":case"vip":case"obby":case"cotton":case"arcade":case"haunted":case"rocket":throw new Error(`Unlock ${n} is not a mega build`);default:{const s=n;throw new Error(`Unhandled mega unlock ${s}`)}}}function fM(i,e,t){for(const n of i.megaRides)switch(n.motion){case"spin":n.hub.rotation.y+=e*(n.id==="zerog"?1.4:.7);break;case"swing":n.hub.rotation.z=Math.sin(t*(n.id==="pendulum"?1.15:.9))*(n.id==="pendulum"?1.15:.85);break;case"lift":{const s=n.t;n.hub.position.y=3.2+(Math.sin(t*.55)*.5+.5)*Math.max(4,s-6);break}case"boat":n.hub.rotation.y+=e*.45;for(let s=0;s<n.cars.length;s++)n.cars[s].position.y=.2+Math.sin(t*2+s)*.08;break;case"train":case"slide":{if(!n.curve)break;n.t=(n.t+e*(n.motion==="slide"?.18:.08))%1;for(const s of n.cars){const r=(n.t-(s.userData.offset??0)+1)%1,a=n.curve.getPointAt(n.motion==="slide"?Math.min(.999,r):r),o=n.curve.getPointAt(n.motion==="slide"?Math.min(.999,r+.02):(r+.012)%1);s.position.copy(a),s.lookAt(o)}break}default:{const s=n.motion;throw new Error(`Unhandled mega motion ${s}`)}}}function ju(i){switch(i){case"megacoaster":case"gigacoaster":case"scrambler":case"zipline":case"gondola":case"viking":case"bumperboats":case"river":case"waterslide":case"lasertag":case"ufo":case"zerog":case"dragon":case"castlecarousel":case"ghosttrain":case"pendulum":case"observatory":case"monstertruck":case"minigolf":case"funhouse":case"pizza":case"churro":case"lemonade":case"toyshop":case"fireworks":return!0;case"dropper1":case"upgrader":case"dropper2":case"hqfloor":case"hqwalls":case"hqarch":case"hqroof":case"burger":case"icecream":case"carousel":case"gate":case"bumpers":case"ferris":case"pirate":case"coaster":case"droptower":case"teacups":case"flume":case"swinger":case"vip":case"obby":case"cotton":case"arcade":case"haunted":case"rocket":return!1;default:{const e=i;throw new Error(`Unhandled unlock ${e}`)}}}const In=10,qt=1140,$r={minX:65.5+qt,maxX:93.5+qt,minZ:-33,maxZ:42},qc={x:70+qt,y:1.35,z:34},ef={x:1188,z:32};function as(i,e,t,n){const s=new $(new Gi(i,e,t,2,Math.min(.14,i*.16,e*.16,t*.16)),P(n));return s.castShadow=!0,s.receiveShadow=!0,s}function xt(i,e,t,n,s,r,a,o,c){const h=as(r,.55,a,o);h.position.set(t,n,s);const d=new $(new ht(Math.min(r,a)*.42,.06,8,18),e.glow(c,.85));d.rotation.x=Math.PI/2,d.position.set(t,n+.3,s),i.group.add(h,d);const u={minX:t-r/2,maxX:t+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0};return e.addSolid(u),u}function Ms(i,e,t,n,s,r,a,o,c,l,h,d){const f=as(r,.55,a,o);f.position.set(t,n,s);const m=new $(new ht(Math.min(r,a)*.42,.06,8,18),e.glow(15368444,1));m.rotation.x=Math.PI/2,m.position.set(t,n+.3,s),i.group.add(f,m);const x={minX:t-r/2,maxX:t+r/2,minZ:s-a/2,maxZ:s+a/2,top:n+.55/2,bottom:n-.55/2,walkable:!0},p={mesh:f,rim:m,solid:x,x:t,y:n,z:s,w:r,d:a,h:.55,axis:c,amp:l,speed:h,phase:d};x.mover=p,e.addSolid(x),i.movers.push(p)}function ui(i,e,t,n,s,r){const a=new $(new oe(1.55,1.55,.22,22),e.glow(4244735,.9));a.position.set(n,s+.12,r);const o=e.label(`LEVEL ${t}`,"#e3f2fd","rgba(13, 71, 161, 0.82)");o.position.set(n,s+2.4,r),i.group.add(a,o),i.checkpoints.push({level:t,x:n,y:s,z:r,mesh:a,label:o,lit:!1})}function tf(i,e,t,n,s,r,a){const o=as(r,.18,a,16717636);o.material=e.glow(16717636,1.15),o.position.set(t,n,s),i.group.add(o),i.hazards.push({kind:"lava",x:t,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function pM(i,e,t,n,s,r,a){const o=as(r,.12,a,1638399);o.material=e.glow(1638399,1.25),o.position.set(t,n,s),i.group.add(o),i.hazards.push({kind:"laser",x:t,y:n,z:s,w:r,d:a,mesh:o,spin:0})}function nf(i,e,t,n,s,r){const a=new Te;a.position.set(t,n,s);const o=as(6.8,.18,.26,16748800);o.material=e.glow(16748800,1.05);const c=new $(new le(.22,10,8),e.glow(16771584,1.1));a.add(o,c),i.group.add(a),i.hazards.push({kind:"spinner",x:t,y:n,z:s,w:6.8,d:.34,mesh:a,spin:r})}function bs(i,e,t,n,s,r,a,o){const c=new $(new oe(1.7,1.85,.38,20),e.glow(6942894,1.05));c.position.set(t,n,s);const l=new $(new ht(1.8,.08,8,20),e.glow(12187338,1));l.rotation.x=Math.PI/2,l.position.set(t,n+.22,s),i.group.add(c,l);const h={minX:t-1.75,maxX:t+1.75,minZ:s-1.75,maxZ:s+1.75,top:n+.2,bottom:n-.2,walkable:!0};e.addSolid(h),i.bounces.push({x:t,y:n+.2,z:s,radius:1.8,power:r,pushX:a,pushZ:o,mesh:c})}function sf(i,e,t,n,s){const r=new $(new ht(1.7,.1,8,22),e.glow(4244735,1.1));r.position.set(t,n,s),i.group.add(r)}function mM(i,e,t,n,s,r){const a=new $(new ht(3.15,.16,10,28),e.glow(r,1.15));a.rotation.x=Math.PI/2,a.position.set(t,n+.08,s),i.group.add(a)}function rf(i,e,t,n,s){const r=as(2.2,n,2.2,s);r.position.set(e,n/2,t),i.group.add(r)}function gM(i){const e=new Te,t={group:e,movers:[],checkpoints:[],hazards:[],bounces:[],summit:{x:82,y:77.45,z:28},backPad:{x:82,y:77.55,z:31,mesh:new $}},n=as(.55,8.2,.55,2503224);n.position.set(67.2,4.1,36.4);const s=n.clone();s.position.x=72.8;const r=as(6.4,.5,.55,2503224);r.position.set(70,8.3,36.4);const a=new $(new F(6.2,.14,.14),i.glow(16744619,1.2));a.position.set(70,8.3,36.7);const o=new $(new F(.12,7.9,.12),i.glow(4244735,1.15));o.position.set(67.2,4.1,36.7);const c=o.clone();c.position.x=72.8;const l=i.label("PARKOUR OBBY","#fffde7","rgba(136, 14, 79, 0.86)");l.position.set(70,9.6,36.4),l.scale.set(8.2,1.8,1),e.add(n,s,r,a,o,c,l);const h=[[70,1.15,34,16744619],[73.8,2.05,31.4,16773494],[77.6,2.95,28.8,4244735],[74,3.85,26.2,6942894],[78,4.75,23.6,16747109],[74.4,5.65,21,15368444],[78.2,6.55,18.4,5227511],[75.2,7.45,15.8,16766282]];for(const[E,b,T,w]of h)xt(t,i,E,b,T,5.6,5.6,w,16777215);ui(t,i,1,70,1.45,34),ui(t,i,2,75.2,7.75,15.8),Ms(t,i,79.6,8.6,13,5,5,8146431,"x",2.4,.83,0),xt(t,i,83.4,9.6,10.2,5,5,5467646,8565247),Ms(t,i,79.6,10.6,7.4,4.9,4.9,6627327,"y",1.15,.97,.6),xt(t,i,76,12.2,4.6,5,5,3166206,9215743),Ms(t,i,79.8,13.2,1.8,4.9,4.9,8146431,"z",1.9,.76,1.2),xt(t,i,76.4,14.2,-1,5.1,5.1,4020990,11766015),ui(t,i,3,76.4,14.5,-1),xt(t,i,76.6,15.5,-5.2,5,5,16747109,16764092),xt(t,i,80.6,16.6,-8.6,4.8,4.8,16740419,16755601),tf(t,i,78.2,16.5,-11.5,4.8,.82),xt(t,i,75.4,17.7,-14.4,4.8,4.8,16733986,16747109),nf(t,i,79.3,19.85,-16.4,.94),xt(t,i,82.6,18.8,-16.4,4.7,4.7,16011550,16764032),tf(t,i,79,18.7,-19.4,5,.82),xt(t,i,75.8,19.9,-22.4,4.8,4.8,15092249,16755601),nf(t,i,79.6,22.05,-24.2,-1.08),xt(t,i,83.2,21,-24.2,4.7,4.7,16739904,16764032),ui(t,i,4,83.2,21.3,-24.2),bs(t,i,79.4,21.3,-27.2,25.6,-22.8,-13.2),xt(t,i,75.6,26.4,-29.4,4.5,4.5,2533018,11010027),sf(t,i,77.4,28.2,-28.4),bs(t,i,79.6,26.6,-26.6,24.8,24.6,14.4),xt(t,i,83.6,31.5,-24.2,4.5,4.5,35195,6619098),sf(t,i,81.6,33.4,-25.2),xt(t,i,79.2,33,-21.4,4.4,4.4,2541274,8716287),bs(t,i,76,33.2,-18.6,24.2,27,-18),xt(t,i,80.4,37.4,-21.6,4.5,4.5,44225,14743546),ui(t,i,5,80.4,37.7,-21.6),Ms(t,i,84.2,38.5,-24.4,3.3,3.3,16766282,"x",1.8,.9,.3),xt(t,i,87.4,39.4,-27.2,2.45,6.2,16763432,16774557),xt(t,i,83.6,40.3,-29.6,6.2,2.35,16761095,16769154),Ms(t,i,79.4,41.2,-27.4,3.3,3.3,16757504,"y",.95,1,.8),bs(t,i,81.6,41.4,-25,22.8,14.4,-18),xt(t,i,84,43.1,-28,9.4,9.4,16766282,16773494),ui(t,i,6,84,43.4,-28);const d=[[80,44.15,-25,16744619],[84.4,45.05,-22.2,16773494],[80.2,45.95,-19.4,4244735],[84.6,46.85,-16.6,6942894],[80.4,47.75,-13.8,16747109],[84.4,48.65,-11,15368444],[80.6,49.55,-8.2,16744619]];for(const[E,b,T,w]of d)xt(t,i,E,b,T,5.4,5.4,w,16777215);ui(t,i,7,80.6,49.85,-8.2);const u=[[84.4,50.5,-5.4,4244735],[80.4,51.45,-2.6,6942894],[84.2,52.4,.2,16773494],[80.2,53.35,3,15368444],[84,54.3,5.8,4244735]];for(const[E,b,T,w]of u)xt(t,i,E,b,T,5.2,5.2,w,16777215),mM(t,i,E,b,T,w);ui(t,i,8,84,54.6,5.8),rf(t,75.6,12.4,54.2,8146431),rf(t,86.2,18.6,66.8,48340),xt(t,i,79.4,55.25,8.4,5.2,5.2,11766015,15368444),bs(t,i,75.8,55.45,10.8,23.6,62.4,16.8),xt(t,i,86,59.55,13.4,5.2,5.2,8445674,8716287),bs(t,i,86.2,59.75,16,23.4,-62,15.6),xt(t,i,75.8,63.75,18.4,5.2,5.2,11766015,15368444),bs(t,i,75.6,63.95,21,23.2,63,16.2),xt(t,i,86,67.95,23.6,5.4,5.4,8445674,8716287),ui(t,i,9,86,68.25,23.6),xt(t,i,81.6,68.9,26.2,6.8,4.6,1638399,14743546),Ms(t,i,77.4,69.75,28.8,4.8,4.8,58879,"x",1.3,.7,.2),xt(t,i,81.8,70.6,31,6.8,4.2,58879,8716287),pM(t,i,81.7,70.5,33.55,5.4,.68),xt(t,i,81.6,71.45,36.1,6.8,4.2,1638399,14743546),Ms(t,i,85.4,72.3,38.4,4.8,4.8,48340,"y",.75,.78,.6),xt(t,i,81.4,73.15,39.6,6.6,4.2,58879,8716287),ui(t,i,10,81.4,73.45,39.6),xt(t,i,77.6,74.15,36.8,5.4,5.4,16773494,16774557),xt(t,i,81.8,75.1,34,5.4,5.4,16769154,16773494),xt(t,i,78,76.05,31.2,5.4,5.4,16766282,16769154),xt(t,i,82,77.15,28,10.2,10.2,16766282,16773494),t.summit={x:82,y:77.45,z:28};const f=new $(new oe(.55,.7,1.5,12),i.glow(16769154,1.2));f.position.set(82,78.35,26.4);const m=new $(new le(.72,14,10),i.glow(16766282,1.15));m.position.set(82,79.35,26.4);const x=new $(new ht(1.15,.1,8,20),i.glow(16773494,1.2));x.rotation.x=Math.PI/2,x.position.set(82,80.15,26.4);const p=i.label("GOLDEN TROPHY DECK","#fff8e1","rgba(245, 127, 23, 0.88)");p.position.set(82,81.5,26.4),p.scale.set(8.4,1.7,1),e.add(f,m,x,p);const g=new $(new oe(1.7,1.7,.24,22),i.glow(6942894,1));g.position.set(82,77.55,31);const v=i.label("BACK TO PARK","#e8f5e9","rgba(27, 94, 32, 0.84)");return v.position.set(82,79.65,31),e.add(g,v),t.backPad={x:82,y:77.55,z:31,mesh:g},_M(t,qt),t}function _M(i,e){for(const t of i.group.children)t.position.x+=e;for(const t of i.movers)t.x+=e;for(const t of i.checkpoints)t.x+=e;for(const t of i.hazards)t.x+=e;for(const t of i.bounces)t.x+=e;i.summit.x+=e,i.backPad.x+=e}function xM(i,e){for(const t of i.movers){const n=Math.sin(e*t.speed+t.phase)*t.amp,s=t.axis==="x"?t.x+n:t.x,r=t.axis==="y"?t.y+n:t.y,a=t.axis==="z"?t.z+n:t.z;t.mesh.position.set(s,r,a),t.rim.position.set(s,r+.3,a),t.solid.minX=s-t.w/2,t.solid.maxX=s+t.w/2,t.solid.minZ=a-t.d/2,t.solid.maxZ=a+t.d/2,t.solid.top=r+t.h/2,t.solid.bottom=r-t.h/2}for(const t of i.hazards)t.kind==="spinner"&&(t.mesh.rotation.y=e*t.spin)}function af(i,e){return i>=$r.minX&&i<=$r.maxX&&e>=$r.minZ&&e<=$r.maxZ}const vM=52,of=18.5,cf=16;class yM{constructor(e,t){Q(this,"canvas");Q(this,"hud");Q(this,"renderer");Q(this,"scene",new Kf);Q(this,"camera",new Hn(60,1,.1,4200));Q(this,"player");Q(this,"avatarOutfit",l2());Q(this,"solids",[]);Q(this,"pads",[]);Q(this,"drops",[]);Q(this,"floaters",[]);Q(this,"guests",[]);Q(this,"rideGuests",[]);Q(this,"benchGuests",[]);Q(this,"boardPads",[]);Q(this,"enemies",[]);Q(this,"sparks",[]);Q(this,"coins",[]);Q(this,"popIns",[]);Q(this,"structures",new Map);Q(this,"keys",new Set);Q(this,"lastTime",performance.now());Q(this,"beltMap",null);Q(this,"cash",$0);Q(this,"bank",0);Q(this,"owned",new Set);Q(this,"swords",new Set);Q(this,"equipped",null);Q(this,"muted",!1);Q(this,"px",0);Q(this,"py",0);Q(this,"pz",ic.z);Q(this,"vy",0);Q(this,"facing",Math.PI);Q(this,"step",0);Q(this,"grounded",!0);Q(this,"jumpsLeft",2);Q(this,"airRings",[]);Q(this,"slashTime",0);Q(this,"slashCool",0);Q(this,"camYaw",0);Q(this,"camPitch",.42);Q(this,"sprinting",!1);Q(this,"holidayMode",j0());Q(this,"activeHoliday",null);Q(this,"holidayShow",null);Q(this,"holidayClock",0);Q(this,"holidayFireClock",2.4);Q(this,"cameraReady",!1);Q(this,"stickX",0);Q(this,"stickY",0);Q(this,"dropClock",.4);Q(this,"guestClock",1);Q(this,"targetClock",2);Q(this,"lastSaveAt",0);Q(this,"incomeClock",0);Q(this,"orbiting",!1);Q(this,"lastOrbitX",0);Q(this,"lastOrbitY",0);Q(this,"running",!0);Q(this,"rig",null);Q(this,"coasterT",{value:0});Q(this,"dropMotion",{phase:0,y:2.2,wait:0});Q(this,"atmosphere",{clouds:[],pennants:[],mist:null,jets:[]});Q(this,"skyRig",new Te);Q(this,"hemi",null);Q(this,"sun",null);Q(this,"starsField",null);Q(this,"nightLights",[]);Q(this,"fireworks",[]);Q(this,"completedGoals",new Set);Q(this,"stars",1);Q(this,"robotsDefeated",0);Q(this,"bossDefeated",!1);Q(this,"peaceAnnounced",!1);Q(this,"parkour",null);Q(this,"onObby",!1);Q(this,"obbyCheckpoint",1);Q(this,"obbyBest",0);Q(this,"obbyCleared",!1);Q(this,"obbyRewarded",new Set);Q(this,"summitCool",0);Q(this,"standingMover",null);Q(this,"hazardCool",0);Q(this,"coyote",0);Q(this,"bounceAir",0);Q(this,"collectedCash",!1);Q(this,"rodeAttraction",!1);Q(this,"timeOfDay",.18);Q(this,"nightFireworkClock",8);Q(this,"goalsReady",!1);Q(this,"riding",null);Q(this,"nearbyRide",null);Q(this,"maxHp",100);Q(this,"hp",100);Q(this,"iFrames",0);Q(this,"hitFlash",0);Q(this,"outOfCombat",8);Q(this,"koTimer",0);Q(this,"menusOpen",!1);Q(this,"kx",0);Q(this,"kz",0);Q(this,"attackFx",[]);Q(this,"guidedUnlock",null);Q(this,"worldPos",new R);Q(this,"beacon",null);Q(this,"guideArrow",null);Q(this,"buildSignature","");Q(this,"friendsBridge",null);Q(this,"parkListener",null);Q(this,"visiting",!1);Q(this,"localOwned",null);Q(this,"friendViews",new Map);this.canvas=e,this.hud=t,this.renderer=new Zy({canvas:e,antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Tf,this.renderer.outputColorSpace=Ht,this.renderer.toneMapping=ih,this.renderer.toneMappingExposure=1.12,this.player=pi(to(this.avatarOutfit)),this.scene.add(this.player.root),this.buildWorld(),this.load(),this.lightObbyCheckpoints(),this.save(),this.syncOwnedWorld(!1),this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1),this.checkGoals(!1),this.goalsReady=!0,this.applyDayNight(),this.bindInput(),this.resize(),this.hud.setMuted(this.muted),Jh(this.muted),this.refreshHud(),this.applyHolidayTheme(Vr(this.holidayMode)),this.exposeDebug(),this.renderer.setAnimationLoop(()=>this.frame())}dispose(){this.running=!1,this.renderer.setAnimationLoop(null),this.renderer.dispose()}setStick(e,t){this.stickX=e,this.stickY=t}setMenusOpen(e){this.menusOpen=e}jump(){if(ut(),!(this.koTimer>0)){if(this.riding){this.exitRide();return}if(this.grounded||this.onObby&&this.coyote>0){this.vy=of,this.grounded=!1,this.coyote=0,this.jumpsLeft=1,Je.jump();return}this.jumpsLeft<=0||(this.jumpsLeft=0,this.vy=of*1.05,this.spawnAirRing(),this.spawnDust(),Je.doubleJump())}}slash(){if(ut(),!(this.riding||this.koTimer>0)&&!(this.slashCool>0)){if(!this.equipped){this.hud.toast("Buy a sword first"),Je.deny();return}this.slashCool=.38,this.slashTime=.28,Je.slash(),this.resolveSlash()}}buySword(e){this.trySword(e)}equipSword(e){this.swords.has(e)&&(this.equipped=e,ys(this.player,zn(e)),this.refreshHud(),this.save(),Je.click())}toggleMute(){this.muted=!this.muted,Jh(this.muted),this.hud.setMuted(this.muted),this.save()}toggleDayNight(){this.timeOfDay=this.nightAmount()>.45?.18:.84,this.applyDayNight(),this.refreshHud(),this.save()}applyHolidayTheme(e){this.holidayShow&&(this.scene.remove(this.holidayShow.group),oM(this.holidayShow),this.holidayShow=null),this.activeHoliday=e,e&&(this.holidayShow=rM(e),this.scene.add(this.holidayShow.group),this.holidayFireClock=1.2),this.hud.setHoliday(or(e)),this.applyDayNight()}updateHoliday(e){if(this.holidayClock-=e,!this.visiting&&this.holidayMode==="auto"&&this.holidayClock<=0){this.holidayClock=30;const t=Vr("auto");t!==this.activeHoliday&&this.applyHolidayTheme(t)}this.holidayShow&&(aM(this.holidayShow,e,performance.now()/1e3,this.px,this.pz),this.holidayShow.wantsFireworks&&(this.holidayFireClock-=e,this.holidayFireClock<=0&&(this.launchFireworks(this.activeHoliday==="july4"?3:2),this.holidayFireClock=4.8)))}getAvatarOutfit(){return{...this.avatarOutfit}}setAvatarPart(e,t){d2(e).some(n=>n.id===t)&&(this.avatarOutfit={...this.avatarOutfit,[e]:t},h2(this.avatarOutfit),this.rebuildPlayer())}setFriendsBridge(e){this.friendsBridge=e}setParkListener(e){this.parkListener=e}getOwnedIds(){return[...this.owned]}getHolidayTheme(){return this.activeHoliday??"none"}getHolidayMode(){return this.holidayMode}setHolidayMode(e){var t;if(Ef(e)){if(this.visiting){this.hud.toast("Only the host can change holiday decorations"),Je.deny();return}this.holidayMode=e,em(e),this.applyHolidayTheme(Vr(e)),this.hud.toast(e==="auto"?`Holiday Auto: ${or(this.activeHoliday)}`:`Holiday: ${or(this.activeHoliday)}`),(t=this.parkListener)==null||t.call(this),Je.click()}}getFriendPose(){var e;return{x:this.px,y:this.py,z:this.pz,facing:this.facing,step:this.step,moving:this.isMoving(),airborne:!this.grounded,slash:this.slashTime,riding:((e=this.riding)==null?void 0:e.pose)??null,outfit:{...this.avatarOutfit},sword:this.equipped}}applyVisitedPark(e,t=null){const n=!this.visiting;n&&(this.localOwned=new Set(this.owned),this.visiting=!0),this.riding&&!e.includes(this.riding.ride)&&this.exitRide(),this.owned=new Set(e),this.refreshVisitedWorld(!0),t==="none"?this.applyHolidayTheme(null):t&&wf(t)&&this.applyHolidayTheme(t),n&&this.hud.toast("Joined the host park")}leaveVisitedPark(){!this.visiting||!this.localOwned||(this.riding&&this.exitRide(),this.owned=this.localOwned,this.localOwned=null,this.visiting=!1,this.refreshVisitedWorld(!1),this.clearFriends(),this.applyHolidayTheme(Vr(this.holidayMode)),this.save())}syncFriends(e){const t=new Set;for(const n of e){t.add(n.id);const s=this.friendViews.get(n.id)??this.spawnFriend(n);s.target=n,s.name!==n.name&&(s.name=n.name,Uc(s.tag,n.name,"#ffffff"));const r=JSON.stringify(n.outfit);s.outfitKey!==r&&(this.scene.remove(s.avatar.root),s.avatar=pi(to(n.outfit)),s.outfitKey=r,s.sword=null,this.scene.add(s.avatar.root)),s.sword!==n.sword&&(s.sword=n.sword,ys(s.avatar,n.sword?zn(n.sword):null))}for(const[n,s]of this.friendViews)t.has(n)||(this.scene.remove(s.avatar.root),this.scene.remove(s.tag),s.bubble&&this.scene.remove(s.bubble),this.friendViews.delete(n))}showFriendEmote(e,t){const n=this.friendViews.get(e);if(!n)return;n.bubble&&this.scene.remove(n.bubble);const s=Yt(t,"#fff8dc","rgba(20, 48, 86, 0.86)");s.scale.set(3.4,.9,1),n.bubble=s,n.bubbleLife=2.4,this.scene.add(s)}clearFriends(){this.syncFriends([])}refreshVisitedWorld(e){for(const t of fi){this.owned.has(t.id)&&this.ensureStructure(t.id,e);const n=this.structures.get(t.id);n&&(n.visible=this.owned.has(t.id))}this.owned.has("obby")&&this.ensureCoins();for(const t of this.boardPads){const n=this.owned.has(t.ride);t.mesh.visible=n,t.label.visible=n}for(const t of this.rideGuests)this.owned.has(t.ride)?!t.avatar.root.visible&&t.seat!==0&&(t.avatar.root.visible=!0):t.avatar.root.visible=!1;for(const t of this.coins)t.obby&&(t.mesh.visible=this.owned.has("obby")&&!t.taken);this.updatePadVisibility(),this.refreshHud()}spawnFriend(e){const t=pi(to(e.outfit));t.root.position.set(e.x,e.y,e.z),t.root.rotation.y=e.facing,this.scene.add(t.root),e.sword&&ys(t,zn(e.sword));const n=Yt(e.name,"#ffffff");n.scale.set(3.6,.9,1),this.scene.add(n);const s={avatar:t,outfitKey:JSON.stringify(e.outfit),sword:e.sword,name:e.name,tag:n,bubble:null,bubbleLife:0,target:e,x:e.x,y:e.y,z:e.z,facing:e.facing};return this.friendViews.set(e.id,s),s}updateFriends(e){const t=1-Math.exp(-e*12);for(const n of this.friendViews.values()){const s=n.target;n.x+=(s.x-n.x)*t,n.y+=(s.y-n.y)*t,n.z+=(s.z-n.z)*t;let r=s.facing-n.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;n.facing+=r*t,n.avatar.root.position.set(n.x,n.y,n.z),n.avatar.root.rotation.y=n.facing,s.riding?Zi(n.avatar,s.riding,performance.now()/1e3):vo(n.avatar,s.step,s.moving,s.airborne,s.slash),n.tag.position.set(n.x,n.y+7.15,n.z),n.bubble&&(n.bubbleLife-=e,n.bubble.position.set(n.x,n.y+8.05,n.z),n.bubbleLife<=0&&(this.scene.remove(n.bubble),n.bubble=null))}}rebuildPlayer(){const e=this.player.root.parent,t=this.player.root.position.clone(),n=this.player.root.rotation.clone(),s=!this.riding;e==null||e.remove(this.player.root),this.player=pi(to(this.avatarOutfit)),this.player.root.position.copy(t),this.player.root.rotation.copy(n),e==null||e.add(this.player.root),this.player.root.traverse(r=>{r instanceof $&&(r.castShadow=s)}),this.equipped&&ys(this.player,zn(this.equipped)),this.riding&&Zi(this.player,this.riding.pose,performance.now()/1e3)}tapGoal(){const e=this.currentGoal();if(!e){this.hud.toast("All park goals complete!");return}if(e.id==="firstRide"||e.id==="attractions"||e.id==="stars"){this.tapNextGoal();return}this.hud.toast(e.hint)}resetPark(){localStorage.removeItem(va),window.location.reload()}buyUnlock(e){if(this.visiting){this.hud.toast("Only the host can build this park"),Je.deny();return}if(this.owned.has(e)){this.hud.toast(`${Et(e).shortName} is already built`);return}if(!this.unlocked(e)){this.hud.toast("Build the earlier unlock first"),Je.deny();return}this.tryBuy(e)}guideTo(e){if(this.owned.has(e)){this.hud.toast(`${Et(e).shortName} is already built`);return}this.guidedUnlock=e;const t=Et(e);this.hud.toast(`Follow the green beacon to ${t.shortName}`),Je.click()}tapNextGoal(){const e=this.nextGoal();if(e){if(this.cash>=e.price&&this.unlocked(e.id)){this.tryBuy(e.id);return}this.guideTo(e.id)}}rideOrExit(){if(ut(),this.riding){this.exitRide();return}this.nearbyRide&&this.boardRide(this.nearbyRide)}setSprint(e){this.sprinting=e,this.hud.setSprint(e)}toggleSprint(){this.setSprint(!this.sprinting)}travelToZone(e){const t=qo.find(r=>r.id===e);if(!t)return;ut(),this.riding&&this.exitRide(),this.onObby&&this.leaveObby();const n=t.id==="obby"?1184:t.x,s=t.id==="obby"?32:t.z;this.px=n,this.pz=s,this.py=0,this.vy=0,this.cameraReady=!1,this.hud.toast(`Arrived at ${t.name}`),Je.click()}startObby(){var t;if(ut(),!this.owned.has("obby")){this.hud.toast("Buy the Parkour Obby first"),this.guideTo("obby"),Je.deny();return}this.riding&&this.exitRide(),(this.obbyCleared||this.obbyRewarded.has(In)&&this.obbyCheckpoint>=In)&&this.resetObbyRun();const e=((t=this.parkour)==null?void 0:t.checkpoints.find(n=>n.level===this.obbyCheckpoint))??null;this.px=(e==null?void 0:e.x)??qc.x,this.pz=(e==null?void 0:e.z)??qc.z,this.py=((e==null?void 0:e.y)??qc.y)+.05,this.vy=0,this.coyote=0,this.bounceAir=0,this.onObby=!0,this.cameraReady=!1,this.hud.toast(`Parkour Obby · Level ${this.obbyCheckpoint}`),Je.ride()}leaveObby(){ut(),(this.obbyCleared||this.obbyRewarded.has(In)&&this.obbyCheckpoint>=In)&&this.resetObbyRun(),this.onObby=!1,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.px=ef.x,this.pz=ef.z,this.py=0,this.vy=0,this.cameraReady=!1,this.hud.toast("Back at the park"),Je.click(),this.save()}restartObby(){if(ut(),!this.owned.has("obby")||!this.parkour){this.hud.toast("Buy the Parkour Obby first"),Je.deny();return}this.riding&&this.exitRide(),this.resetObbyRun(),this.onObby=!0,this.respawnObby("Obby restarted at Level 1"),Je.click()}brick(e,t=!0){const n=`#${e.toString(16).padStart(6,"0")}`;return t?P(16777215,{map:Ky(n,2)}):P(e)}glow(e,t=.55){return P(e,{emissive:new Ne(e),emissiveIntensity:t,roughness:.26})}box(e,t,n,s,r,a,o,c=!0){const l=Math.min(.16,e*.18,t*.18,n*.18),h=new $(new Gi(e,t,n,2,l),this.brick(s,c));return h.position.set(r,a,o),h.castShadow=!0,h.receiveShadow=!0,h}addSolid(e,t,n,s,r,a,o=0){this.solids.push({minX:e-n/2,maxX:e+n/2,minZ:t-s/2,maxZ:t+s/2,top:r,bottom:o,walkable:a})}buildWorld(){this.scene.background=new Ne(9425151),this.scene.fog=new ko(12969718,520,1900),this.starsField=nS(),this.skyRig.add(tS(),sS(),this.starsField),this.scene.add(this.skyRig);const e=new ha(this.renderer),t=new fS;this.scene.environment=e.fromScene(t,.04).texture,this.scene.environmentIntensity=.9,e.dispose();const n=new qg(15202047,6989903,.82);this.hemi=n,this.scene.add(n);const s=new Kg(16773583,1.55);this.sun=s,s.position.set(28,46,18),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=4,s.shadow.camera.far=220,s.shadow.camera.left=-90,s.shadow.camera.right=90,s.shadow.camera.top=90,s.shadow.camera.bottom=-90,this.scene.add(s.target),s.shadow.bias=-6e-4,s.shadow.normalBias=.02,this.scene.add(s);const r=s2();r.repeat.set(220,220);const a=new $(new F(jh*2+10,2,it*2.7),P(16777215,{map:r,roughness:.86,metalness:.02,clearcoat:.04}));a.position.y=-1,a.receiveShadow=!0,this.scene.add(a),aS(this.scene),this.rig=MS(this.scene,this),this.spawnBenchGuests();const o=rS();for(const m of o)this.scene.add(m);this.atmosphere={clouds:o,pennants:this.rig.pennants,mist:this.rig.mist,jets:this.rig.jets},this.buildFactory(),this.buildShop(),this.spawnPads();const c=6056896,l=it+22,h=it-44,d=(-it+22)/2,u=(it+44)/2;this.scene.add(this.box(it*2,1.1,1.2,c,0,.55,it-.4,!1)),this.scene.add(this.box(it*2,1.1,1.2,c,0,.55,-it+.4,!1)),this.scene.add(this.box(1.2,1.1,l,c,it-.4,.55,d,!1)),this.scene.add(this.box(1.2,1.1,h,c,it-.4,.55,u,!1)),this.scene.add(this.box(1.2,1.1,it*2,c,-it+.4,.55,0,!1));const f=(m,x,p,g)=>{const v=new $(new F(m,.12,x),this.glow(4244735,.9));v.position.set(p,1.16,g),this.scene.add(v)};f(it*2,.18,0,it-.4),f(it*2,.18,0,-it+.4),f(.18,l,it-.4,d),f(.18,h,it-.4,u),f(.18,it*2,-it+.4,0),this.addSolid(0,it-.4,it*2,1.2,1.1,!1),this.addSolid(0,-it+.4,it*2,1.2,1.1,!1),this.addSolid(it-.4,d,1.2,l,1.1,!1),this.addSolid(it-.4,u,1.2,h,1.1,!1),this.addSolid(-it+.4,0,1.2,it*2,1.1,!1),this.buildGuideFx()}buildGuideFx(){const e=new Te,t=new $(new oe(.55,.85,28,12,1,!0),new kt({color:6942894,transparent:!0,opacity:.38,side:ln}));t.position.y=14;const n=new $(new ht(2.4,.12,8,24),this.glow(6942894,.95));n.rotation.x=Math.PI/2,n.position.y=.35,e.add(t,n),e.visible=!1,this.scene.add(e),this.beacon=e;const s=new Te,r=new $(new Ut(.28,1.1,8),this.glow(7798531,.9));r.rotation.x=Math.PI/2,r.position.z=.55;const a=new $(new Ut(.48,.8,8),this.glow(11730777,1));a.rotation.x=Math.PI/2,a.position.z=1.35,s.add(r,a),s.visible=!1,this.scene.add(s),this.guideArrow=s}buildFactory(){const e=this.box(We.beltLength,.5,2.4,4870232,We.beltX,1.05,We.beltZ,!1);this.beltMap=r2(),e.material=P(16777215,{map:this.beltMap}),this.scene.add(e),this.scene.add(this.box(We.beltLength+.4,.7,.28,2503224,We.beltX,1.15,We.beltZ-1.3,!1)),this.scene.add(this.box(We.beltLength+.4,.7,.28,2503224,We.beltX,1.15,We.beltZ+1.3,!1));const t=new $(new F(We.beltLength,.08,.08),this.glow(6942894,.8));t.position.set(We.beltX,1.55,We.beltZ-1.3);const n=t.clone();n.position.z=We.beltZ+1.3,this.scene.add(t,n);const s=new Te;s.add(this.box(3.2,2.6,3.2,51283,We.collectorX,1.3,We.collectorZ,!1)),s.add(this.box(2.2,.4,1.4,1793568,We.collectorX,2.5,We.collectorZ+1.2,!1));const r=new $(new ht(1.15,.08,8,20),this.glow(6942894,.95));r.rotation.x=Math.PI/2,r.position.set(We.collectorX,2.7,We.collectorZ),s.add(r);const a=Yt("COLLECTOR","#d8ffe4");a.position.set(We.collectorX,4.2,We.collectorZ),s.add(a),this.scene.add(s),this.addSolid(We.collectorX,We.collectorZ,3.2,3.2,2.6,!1);const o=new $(new oe(2.1,2.1,.28,24),this.glow(58998,.7));o.position.set(We.cashX,.16,We.cashZ),o.receiveShadow=!0;const c=Yt("CASH COLLECTOR","#eafff0","rgba(10, 70, 28, 0.78)");c.position.set(We.cashX,2.5,We.cashZ),this.scene.add(o,c),this.pads.push({id:"collect",kind:"collect",x:We.cashX,z:We.cashZ,mesh:o,label:c,cooldown:0})}buildShop(){const e=new Te;e.add(this.box(8,3.2,4,6111287,ci.x,1.6,ci.z,!1)),e.add(this.box(8.6,.4,4.6,16717636,ci.x,3.4,ci.z,!1));const t=new $(new F(8.2,.1,.1),this.glow(16771584,.9));t.position.set(ci.x,3.15,ci.z+2.05),e.add(t);const n=Yt("SWORD SHOP","#fff4c8");n.position.set(ci.x,5,ci.z),e.add(n),this.scene.add(e),this.addSolid(ci.x,ci.z,8,4,3.2,!1)}spawnPads(){for(const e of fi){const t=new $(new oe(1.7,1.7,.26,22),this.glow(58998,.62));t.position.set(e.x,.15,e.z);const n=Yt(`STEP TO BUILD: ${e.shortName.toUpperCase()} ($${e.price})`,"#ffffff");n.position.set(e.x,3.8,e.z),n.scale.set(8.4,1.7,1),this.scene.add(t,n),this.pads.push({id:e.id,kind:"buy",unlock:e.id,x:e.x,z:e.z,mesh:t,label:n,cooldown:0})}for(const e of Y0){const t=zn(e.id),n=new $(new oe(1.45,1.45,.24,20),this.glow(16766282,.5));n.position.set(e.x,.14,e.z);const s=Yt(`${t.name.replace("Classic ","").replace(" Blade","")} $${t.price}`,"#fff8dc");s.position.set(e.x,2.4,e.z),s.scale.set(5.4,1.4,1),this.scene.add(n,s),this.pads.push({id:`sword-${e.id}`,kind:"sword",sword:e.id,x:e.x,z:e.z,mesh:n,label:s,cooldown:0})}}unlocked(e){return Et(e).requires.every(t=>this.owned.has(t))}syncOwnedWorld(e){for(const t of fi)this.owned.has(t.id)&&this.ensureStructure(t.id,e);this.owned.has("obby")&&this.ensureCoins(),this.updatePadVisibility(),this.equipped&&ys(this.player,zn(this.equipped))}updatePadVisibility(){for(const e of this.pads){if(e.kind==="buy"&&e.unlock){const t=!this.visiting&&!this.owned.has(e.unlock)&&this.unlocked(e.unlock);e.mesh.visible=t,e.label.visible=t;const n=Et(e.unlock),s=this.cash>=n.price,r=no(e.mesh.material);r&&(r.color.setHex(s?58998:16732754),r.emissive.setHex(s?51283:13959168)),Uc(e.label,`STEP TO BUILD: ${n.shortName.toUpperCase()} ($${n.price})`,s?"#eafff0":"#ffe3e3")}if(e.kind==="sword"&&e.sword){const t=zn(e.sword),n=this.swords.has(e.sword),s=n||this.cash>=t.price,r=no(e.mesh.material);r&&(r.color.setHex(n?4244735:s?16766282:16732754),r.emissive.setHex(n?37354:s?16761095:13959168));const a=t.name.replace("Classic ","").replace(" Blade",""),o=n?this.equipped===e.sword?`${a} EQUIPPED`:`${a} EQUIP`:`${a} $${t.price}`;Uc(e.label,o,"#fff8dc")}}}ensureStructure(e,t){if(this.structures.has(e))return;const n=new Te,s=this.rig;if(!s)throw new Error("Park scenery missing");switch(e){case"dropper1":this.makeDropper(n,We.dropper1.x,We.dropper1.z,16740419);break;case"dropper2":this.makeDropper(n,We.dropper2.x,We.dropper2.z,4367861);break;case"hqfloor":this.buildHqFloor(n);break;case"hqwalls":this.buildHqWalls(n);break;case"hqarch":this.buildHqArch(n);break;case"hqroof":this.buildHqRoof(n);break;case"upgrader":n.add(this.box(1.1,3.6,1.1,16773494,We.upgraderX-1.3,1.8,We.beltZ,!1)),n.add(this.box(1.1,3.6,1.1,16773494,We.upgraderX+1.3,1.8,We.beltZ,!1));const a=new $(new F(2.4,2.2,.08),P(16774557,{transparent:!0,opacity:.42,emissive:new Ne(16771584),emissiveIntensity:.85}));a.position.set(We.upgraderX,2.1,We.beltZ),n.add(a);const o=new $(new F(3.8,.12,.12),this.glow(16771584,1));o.position.set(We.upgraderX,3.7,We.beltZ),n.add(o),this.addSolid(We.upgraderX,We.beltZ,3.2,1.4,3.6,!1);break;case"burger":OS(n,this);break;case"icecream":zS(n,this);break;case"carousel":LS(n,s,this);break;case"gate":BS(n);break;case"bumpers":US(n,s,this);break;case"ferris":IS(n,s,this);break;case"pirate":NS(n,s,this);break;case"coaster":DS(n,s,this);break;case"droptower":kS(n,s,this);break;case"teacups":GS(n,s,this);break;case"flume":HS(n,s,this);break;case"swinger":VS(n,s,this);break;case"vip":FS(n,this);break;case"obby":this.buildObby(n);break;case"cotton":this.rig&&XS(n,this.rig,this);break;case"arcade":qS(n,this);break;case"haunted":this.rig&&$S(n,this.rig,this);break;case"rocket":this.rig&&YS(n,this.rig,this);break;case"megacoaster":case"gigacoaster":case"scrambler":case"zipline":case"gondola":case"viking":case"bumperboats":case"river":case"waterslide":case"lasertag":case"ufo":case"zerog":case"dragon":case"castlecarousel":case"ghosttrain":case"pendulum":case"observatory":case"monstertruck":case"minigolf":case"funhouse":case"pizza":case"churro":case"lemonade":case"toyshop":case"fireworks":this.rig&&ju(e)&&uM(n,this.rig,this,e);break;default:{const c=e;throw new Error(`Unhandled unlock ${c}`)}}const r=Yt(Et(e).label.replace("Buy ",""),"#ffffff");r.position.set(Et(e).x,6.5,Et(e).z-3),e!=="obby"&&e!=="gate"&&e!=="hqfloor"&&e!=="hqwalls"&&e!=="hqarch"&&e!=="hqroof"&&(r.position.set(Et(e).x,7.2,Et(e).z-4),n.add(r)),this.scene.add(n),this.structures.set(e,n),Qh(e)&&(this.ensureBoardPad(e),this.spawnRideGuests(e)),t&&(n.scale.setScalar(.05),this.popIns.push({object:n,t:0}))}insideHq(){return(this.owned.has("hqwalls")||this.owned.has("hqroof"))&&this.px>fe.minX&&this.px<fe.maxX&&this.pz>fe.minZ&&this.pz<fe.maxZ}buildHqFloor(e){const t=(fe.minX+fe.maxX)/2,n=(fe.minZ+fe.maxZ)/2,s=fe.maxX-fe.minX,r=fe.maxZ-fe.minZ,a=this.box(s,.16,r,14142664,t,.08,n,!0);e.add(a),this.addSolid(t,n,s,r,.16,!0);const o=[[fe.minX+.7,fe.minZ+.7],[fe.maxX-.7,fe.minZ+.7],[fe.minX+.7,fe.maxZ-.7],[fe.maxX-.7,fe.maxZ-.7]];for(const[l,h]of o)e.add(this.box(.7,fe.wallH,.7,6056896,l,fe.wallH/2,h,!1)),this.addSolid(l,h,.7,.7,fe.wallH,!1);const c=new $(new F(s,.12,r),this.glow(8444159,.45));c.position.set(t,.2,n),e.add(c)}buildHqWalls(e){const n=P(11789820,{transparent:!0,opacity:.28,roughness:.08,metalness:.05,emissive:new Ne(8508666),emissiveIntensity:.18}),s=(u,f,m,x)=>{e.add(this.box(u,fe.wallH,f,4367861,m,fe.wallH/2,x,!1)),this.addSolid(m,x,u,f,fe.wallH,!1)},r=(fe.minX+fe.maxX)/2,a=(fe.minZ+fe.maxZ)/2,o=fe.maxX-fe.minX,c=fe.maxZ-fe.minZ;s(.45,c,fe.minX,a),s(o,.45,r,fe.minZ),s(o,.45,r,fe.maxZ);const l=fe.doorZ-fe.doorHalf-fe.minZ,h=fe.maxZ-(fe.doorZ+fe.doorHalf);s(.45,l,fe.maxX,fe.minZ+l/2),s(.45,h,fe.maxX,fe.maxZ-h/2);const d=(u,f,m,x,p,g)=>{const v=new $(new F(x,p,g),n);v.position.set(u,f,m),e.add(v)};d(fe.minX+.28,4.4,a,.08,3.4,8),d(r-6,4.4,fe.minZ+.28,8,3.4,.08),d(r+4,4.4,fe.maxZ-.28,8,3.4,.08),d(fe.maxX-.28,4.4,fe.minZ+4.2,.08,3.4,4.2),d(fe.maxX-.28,4.4,fe.maxZ-4.2,.08,3.4,4.2)}buildHqArch(e){const t=fe.maxX+.15,n=fe.doorZ;e.add(this.box(.55,8.2,.55,2503224,t,4.1,n-fe.doorHalf,!1)),e.add(this.box(.55,8.2,.55,2503224,t,4.1,n+fe.doorHalf,!1)),e.add(this.box(.55,.55,fe.doorHalf*2+.55,2503224,t,8.3,n,!1));const s=new $(new F(.12,7.9,.12),this.glow(4244735,1.2));s.position.set(t+.28,4.1,n-fe.doorHalf);const r=s.clone();r.position.z=n+fe.doorHalf;const a=new $(new F(.12,.12,fe.doorHalf*2),this.glow(16744619,1.25));a.position.set(t+.28,8.3,n);const o=new $(new yr(fe.doorHalf*2-.3,7.5),P(8444159,{transparent:!0,opacity:.16,emissive:new Ne(4244735),emissiveIntensity:.7,side:ln}));o.position.set(t+.05,4,n),o.rotation.y=Math.PI/2,e.add(s,r,a,o)}buildHqRoof(e){const t=(fe.minX+fe.maxX)/2,n=(fe.minZ+fe.maxZ)/2,s=fe.maxX-fe.minX+1.4,r=fe.maxZ-fe.minZ+1.4,a=this.box(s,.38,r,15684432,t,fe.wallH+.35,n,!1);e.add(a);const o=this.box(s*.42,1.5,r,15022389,t,fe.wallH+1.15,n,!1);e.add(o);for(const[h,d]of[[t-8,n-6],[t+6,n-6],[t-8,n+6],[t+6,n+6]]){const u=new $(new le(.28,8,6),this.glow(16774064,1.05));u.position.set(h,fe.wallH-.35,d),e.add(u)}const c=Yt("PARK HQ","#fffde7","rgba(183, 28, 28, 0.88)");c.position.set(t,fe.wallH+2.5,n),c.scale.set(8.5,2.1,1);const l=new $(new F(7.2,1.5,.18),this.glow(16773494,1.15));l.position.set(t,fe.wallH+2.5,n),e.add(c,l)}makeDropper(e,t,n,s){const r=new $(new oe(1.35,1.5,3.1,20),P(s));r.position.set(t,1.55,n),r.castShadow=!0;const a=new $(new oe(.28,.38,1.5,16),this.glow(7798531,.85));a.rotation.z=Math.PI/2,a.position.set(t+1.5,2.35,n);const o=new $(new le(.28,12,10),this.glow(8191851,1));o.position.set(t,3.35,n),e.add(r,a,o),this.addSolid(t,n,3,3,3.2,!1)}buildObby(e){const t=gM({addSolid:n=>this.solids.push({...n,minX:n.minX+qt,maxX:n.maxX+qt}),label:(n,s="#ffffff",r)=>Yt(n,s,r),glow:(n,s=.9)=>this.glow(n,s)});e.add(t.group),this.parkour=t,this.lightObbyCheckpoints()}ensureCoins(){if(this.coins.length)return;const e=[{x:73.8+qt,y:2.4,z:31.4},{x:78+qt,y:5.1,z:23.6},{x:79.6+qt,y:8.95,z:13},{x:76+qt,y:12.55,z:4.6},{x:75.4+qt,y:18.05,z:-14.4},{x:83.2+qt,y:21.35,z:-24.2},{x:83.6+qt,y:31.85,z:-24.2},{x:80.4+qt,y:37.75,z:-21.6},{x:84+qt,y:43.45,z:-28},{x:80.2+qt,y:46.3,z:-19.4},{x:84.2+qt,y:52.75,z:.2},{x:86+qt,y:59.9,z:13.4},{x:81.8+qt,y:70.95,z:31},{x:82+qt,y:77.5,z:28}];for(const t of e){const n=new $(new oe(.45,.45,.12,16),this.glow(16769126,.55));n.rotation.x=Math.PI/2,n.position.set(t.x,t.y,t.z),n.castShadow=!0,this.scene.add(n),this.coins.push({mesh:n,x:t.x,y:t.y,z:t.z,taken:!1,value:8,obby:!0})}}bindInput(){window.addEventListener("keydown",t=>{this.keys.add(t.code),t.code==="Space"&&(t.preventDefault(),t.repeat||this.jump()),t.code==="KeyF"&&this.slash(),t.code==="KeyE"&&!t.repeat&&this.rideOrExit(),(t.code==="ShiftLeft"||t.code==="ShiftRight")&&!t.repeat&&this.toggleSprint()}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("resize",()=>this.resize()),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("pointerdown",t=>{if(ut(),t.button===2||t.pointerType==="touch"&&t.clientX>window.innerWidth*.42){this.orbiting=!0,this.lastOrbitX=t.clientX,this.lastOrbitY=t.clientY;try{this.canvas.setPointerCapture(t.pointerId)}catch{}return}t.button===0&&t.pointerType!=="touch"&&this.slash()}),this.canvas.addEventListener("pointermove",t=>{if(!this.orbiting)return;const n=t.clientX-this.lastOrbitX,s=t.clientY-this.lastOrbitY;this.lastOrbitX=t.clientX,this.lastOrbitY=t.clientY,this.camYaw-=n*.005,this.camPitch=ws.clamp(this.camPitch+s*.004,.12,1.15)});const e=()=>{this.orbiting=!1};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),window.addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}resize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}frame(){if(!this.running)return;const e=performance.now(),t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));this.lastTime=e,this.update(t),this.renderer.render(this.scene,this.camera)}update(e){var t;this.keys.has("KeyQ")&&(this.camYaw+=e*1.8),this.keys.has("KeyR")&&(this.camYaw-=e*1.8),this.updateRides(e),this.updateParkour(e),this.riding?this.updateRiding(e):this.movePlayer(e),this.syncPlayerWorld(),this.updateCamera(e),this.updateTycoon(e),this.updatePads(e),this.updateBoardPads(),this.updateGuide(e),this.updateGuests(e),this.updateRideGuests(),this.updateEnemies(e),this.updateCombat(e),this.updateAttackFx(e),this.updateCoins(e),this.updateSparks(e),this.updateFloaters(e),this.updatePopIns(e),this.updateFriends(e),(t=this.friendsBridge)==null||t.update(e),this.updateAirRings(e),this.updateDayNight(e),this.updateFireworks(e),this.updateHoliday(e),this.checkGoals(!0),this.slashTime=Math.max(0,this.slashTime-e),this.slashCool=Math.max(0,this.slashCool-e),this.riding?Zi(this.player,this.riding.pose,performance.now()/1e3):(vo(this.player,this.step,this.isMoving(),!this.grounded,this.slashTime),this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.y=this.facing),uS(this.atmosphere,e,performance.now()/1e3),this.beltMap&&(this.beltMap.offset.x-=e*.8),performance.now()-this.lastSaveAt>=3e3&&this.save(),this.updatePadVisibility(),this.refreshHud()}isMoving(){return Math.hypot(this.moveAxis().x,this.moveAxis().z)>.08}moveAxis(){let e=this.stickX,t=this.stickY;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1);const n=Math.hypot(e,t);n>1&&(e/=n,t/=n);const s=Math.sin(this.camYaw),r=Math.cos(this.camYaw);return{x:e*r+t*s,z:-e*s+t*r}}movePlayer(e){if(this.koTimer>0){this.kx=0,this.kz=0;return}const t=this.moveAxis();Math.hypot(t.x,t.z)>.08&&(this.facing=Math.atan2(t.x,t.z),this.step+=e*10);const s=this.bounceAir>0&&!this.grounded?.22:1,r=this.sprinting&&!this.riding?cf*2.15:cf;this.px+=t.x*r*s*e+this.kx*e,this.pz+=t.z*r*s*e+this.kz*e,this.kx*=Math.max(0,1-e*6),this.kz*=Math.max(0,1-e*6),this.resolveWalls();const a=it-1.6;this.px=ws.clamp(this.px,-a,jh),this.pz=ws.clamp(this.pz,-a,a),this.vy-=vM*e,this.py+=this.vy*e;const o=this.vy<=0,c=this.floorHit(this.px,this.pz,o&&this.onObby?.42:0),l=c.top;this.standingMover=null,this.py<=l&&this.vy<=0?(!this.grounded&&this.vy<-8&&(Je.land(),this.spawnDust()),this.py=l,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.coyote=this.onObby?.14:0,this.bounceAir=0,this.standingMover=c.mover,this.tryBouncePad()):(this.grounded=!1,this.coyote=Math.max(0,this.coyote-e),this.bounceAir=Math.max(0,this.bounceAir-e)),this.updateObbyState(e)}floorHit(e,t,n=0){let s=0,r=null;for(const a of this.solids)a.walkable&&(e<a.minX-n||e>a.maxX+n||t<a.minZ-n||t>a.maxZ+n||this.py+.35>=a.top&&a.top>s&&(s=a.top,r=a.mover??null));return{top:s,mover:r}}updateParkour(e){if(!this.parkour)return;this.summitCool=Math.max(0,this.summitCool-e),this.hazardCool=Math.max(0,this.hazardCool-e);const t=this.standingMover?{x:this.standingMover.mesh.position.x,y:this.standingMover.mesh.position.y,z:this.standingMover.mesh.position.z}:null;xM(this.parkour,performance.now()/1e3),this.standingMover&&t&&this.grounded&&(this.px+=this.standingMover.mesh.position.x-t.x,this.py+=this.standingMover.mesh.position.y-t.y,this.pz+=this.standingMover.mesh.position.z-t.z)}updateObbyState(e){if(!this.parkour||this.riding||(af(this.px,this.pz)&&(this.py>.8||this.onObby)&&(this.onObby=!0),this.onObby&&this.py<.7&&this.px<$r.minX&&(this.onObby=!1,(this.obbyCleared||this.obbyRewarded.has(In)&&this.obbyCheckpoint>=In)&&this.resetObbyRun()),!this.onObby))return;this.touchObbyCheckpoints(),this.touchObbyHazards(),this.touchSummit();const t=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint);t&&this.py<t.y-6.5&&this.respawnObby("Fell! Back to checkpoint")}touchObbyCheckpoints(){if(this.parkour)for(const e of this.parkour.checkpoints){if(Math.hypot(this.px-e.x,this.pz-e.z)>2.3||Math.abs(this.py-e.y)>1.6||e.level<=this.obbyCheckpoint&&e.lit)continue;this.obbyCheckpoint=Math.max(this.obbyCheckpoint,e.level),this.obbyBest=Math.max(this.obbyBest,e.level),e.lit=!0;const n=e.mesh.material;n instanceof ii&&(n.color.setHex(6942894),n.emissive.setHex(6942894)),this.hud.toast(`Checkpoint: Level ${e.level}!`),Je.checkpoint(),e.level>1&&this.awardObbyLevel(e.level-1),this.save()}}awardObbyLevel(e){if(this.obbyRewarded.has(e))return;this.obbyRewarded.add(e);const t=e===1?18:e===2?28:e===3?40:e===4?55:e===5?80:e===6?92:e===7?108:e===8?124:e===9?142:170;this.cash+=t,this.spawnFloater(`+$${t}`,this.px,this.py+4.2,this.pz,"#ffe066"),this.hud.toast(`Level ${e} clear! +$${t}`),this.burstCelebrate(this.px,this.py+2.2,this.pz)}touchObbyHazards(){if(!(!this.parkour||this.hazardCool>0)){for(const e of this.parkour.hazards)if(!this.grounded&&this.obbyHazardHit(e)){this.respawnObby("Zapped! Back to checkpoint"),Je.zap();return}}}obbyHazardHit(e){switch(e.kind){case"lava":case"laser":return Math.abs(this.px-e.x)>e.w/2+.22||Math.abs(this.pz-e.z)>e.d/2+.22?!1:this.py<=e.y+1.15;case"spinner":{const t=e.mesh.rotation.y,n=this.px-e.x,s=this.pz-e.z,r=n*Math.cos(t)+s*Math.sin(t),a=-n*Math.sin(t)+s*Math.cos(t);return Math.abs(r)>3.3||Math.abs(a)>.36?!1:this.py<=e.y+.62}default:{const t=e.kind;throw new Error(`Unhandled obby hazard ${t}`)}}}tryBouncePad(){if(!(!this.parkour||!this.onObby)){for(const e of this.parkour.bounces)if(!(Math.hypot(this.px-e.x,this.pz-e.z)>e.radius)&&!(Math.abs(this.py-e.y)>.45)){this.vy=e.power,this.kx=e.pushX,this.kz=e.pushZ,this.grounded=!1,this.coyote=0,this.bounceAir=.95,this.jumpsLeft=1,Je.bounce(),this.spawnAirRing();return}}}touchSummit(){if(!this.parkour)return;const e=this.parkour.summit;if(Math.hypot(this.px-e.x,this.pz-e.z)>3.6||Math.abs(this.py-e.y)>1.4)return;this.awardObbyLevel(In),this.obbyBest=Math.max(this.obbyBest,In),this.obbyCleared||(this.obbyCleared=!0,this.obbyCheckpoint=1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()),this.summitCool<=0&&(this.summitCool=18,this.cash+=20,this.launchFireworks(8),this.burstCelebrate(this.px,this.py+2.4,this.pz),this.hud.toast("Summit clear! Next run starts at Level 1"),Je.goal(),this.save());const t=this.parkour.backPad;Math.hypot(this.px-t.x,this.pz-t.z)<1.8&&this.leaveObby()}respawnObby(e){if(!this.parkour)return;const t=this.parkour.checkpoints.find(n=>n.level===this.obbyCheckpoint)??this.parkour.checkpoints[0];this.px=t.x,this.pz=t.z,this.py=t.y+.08,this.vy=0,this.kx=0,this.kz=0,this.grounded=!0,this.standingMover=null,this.coyote=0,this.bounceAir=0,this.hazardCool=.7,this.cameraReady=!1,this.hud.toast(e)}resetObbyRun(){this.obbyCheckpoint=1,this.obbyCleared=!1,this.dimObbyCheckpoints(),this.lightObbyCheckpoints(),this.save()}dimObbyCheckpoints(){if(this.parkour)for(const e of this.parkour.checkpoints){e.lit=!1;const t=e.mesh.material;t instanceof ii&&(t.color.setHex(4244735),t.emissive.setHex(4244735))}}lightObbyCheckpoints(){if(this.parkour)for(const e of this.parkour.checkpoints){if(e.level>this.obbyCheckpoint)continue;e.lit=!0;const t=e.mesh.material;t instanceof ii&&(t.color.setHex(6942894),t.emissive.setHex(6942894))}}resolveWalls(){for(const t of this.solids){if(t.walkable&&this.py>=t.top-.2||this.py>t.top-.05||this.py+6.5<t.bottom)continue;const n=ws.clamp(this.px,t.minX,t.maxX),s=ws.clamp(this.pz,t.minZ,t.maxZ),r=this.px-n,a=this.pz-s,o=Math.hypot(r,a);if(!(o>=1.08))if(o<1e-4){const c=Math.abs(this.px-t.minX),l=Math.abs(t.maxX-this.px),h=Math.abs(this.pz-t.minZ),d=Math.abs(t.maxZ-this.pz),u=Math.min(c,l,h,d);u===c?this.px=t.minX-1.08:u===l?this.px=t.maxX+1.08:u===h?this.pz=t.minZ-1.08:this.pz=t.maxZ+1.08}else{const c=(1.08-o)/o;this.px+=r*c,this.pz+=a*c}}}updateCamera(e){var c,l,h,d,u,f,m,x,p,g,v,E,b,T,w;const t=((c=this.riding)==null?void 0:c.ride)==="pirate"||((l=this.riding)==null?void 0:l.ride)==="swinger"||((h=this.riding)==null?void 0:h.ride)==="rocket"||((d=this.riding)==null?void 0:d.ride)==="viking"||((u=this.riding)==null?void 0:u.ride)==="pendulum"||((f=this.riding)==null?void 0:f.ride)==="ufo"?26:((m=this.riding)==null?void 0:m.ride)==="flume"||((x=this.riding)==null?void 0:x.ride)==="river"||((p=this.riding)==null?void 0:p.ride)==="waterslide"?24:((g=this.riding)==null?void 0:g.ride)==="bumpers"||((v=this.riding)==null?void 0:v.ride)==="bumperboats"||((E=this.riding)==null?void 0:E.ride)==="monstertruck"?14:((b=this.riding)==null?void 0:b.ride)==="megacoaster"||((T=this.riding)==null?void 0:T.ride)==="gigacoaster"||((w=this.riding)==null?void 0:w.ride)==="observatory"?28:this.riding?20:18,n=this.riding?Math.min(this.camPitch,.32):this.camPitch,s=this.insideHq(),r=s?10.4:t+1.6,a=s?7.2:(this.riding?5.6:9.4)+n*6,o=new R(this.px+Math.sin(this.camYaw)*r,this.py+a,this.pz+Math.cos(this.camYaw)*r);this.cameraReady?this.camera.position.lerp(o,1-Math.pow(this.riding?1e-5:.001,e)):(this.camera.position.copy(o),this.cameraReady=!0),this.camera.lookAt(this.px,this.py+(this.riding?3.5:4.5),this.pz),this.skyRig.position.copy(this.camera.position),this.sun&&(this.sun.position.set(this.px+28,46,this.pz+18),this.sun.target.position.set(this.px,0,this.pz),this.sun.target.updateMatrixWorld())}updateTycoon(e){const t=[],n=this.owned.has("hqroof")?1.15:1;if(this.owned.has("dropper1")&&t.push({x:We.dropper1.x+1.8,z:We.dropper1.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?3:2)*n))}),this.owned.has("dropper2")&&t.push({x:We.dropper2.x+1.8,z:We.dropper2.z,value:Math.max(1,Math.round((this.owned.has("upgrader")?5:3)*n))}),this.dropClock-=e,t.length&&this.dropClock<=0){const s=t[Math.floor(Math.random()*t.length)];this.spawnDrop(s.x,s.z,s.value),this.dropClock=this.owned.has("dropper2")?.95:1.15}for(const s of this.drops)s.onBelt?(s.x+=7.4*e,s.z+=(We.beltZ-s.z)*Math.min(1,e*4),s.x>=We.collectorX-1.2&&(this.bank+=s.value,this.spawnFloater(`+$${s.value}`,s.x,3.4,s.z,"#ffe066"),Je.drop(),this.scene.remove(s.mesh),s.value=0)):(s.vy-=40*e,s.y+=s.vy*e,s.y<=1.55&&(s.y=1.55,s.onBelt=!0,s.vy=0)),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y+=e*2;if(this.drops.splice(0,this.drops.length,...this.drops.filter(s=>s.value>0)),this.incomeClock-=e,this.incomeClock<=0){const s=this.visitorRate();if(s>0){const r=Math.max(1,Math.round(s));this.bank+=r,this.spawnFloater(`+$${r}`,Sa.x,4,Sa.z,"#b9f6ca")}this.incomeClock=1}}visitorRate(){const e=this.happyCount();if(e<=0)return 0;let t=.32;for(const n of this.owned){const s=Et(n).kind;switch(s){case"ride":t+=.035;break;case"food":t+=n==="arcade"?.08:.045;break;case"income":case"park":t+=.008;break;default:{const r=s;throw new Error(`Unhandled unlock kind ${r}`)}}}return this.owned.has("hqroof")&&(t*=1.15),t*=.92+this.stars*.05,e*t}spawnDrop(e,t,n){if(this.drops.length>18)return;const s=this.owned.has("upgrader")?16766282:6732650,r=this.box(.9,.45,.7,s,e,3.3,t,!1);this.scene.add(r),this.drops.push({mesh:r,value:n,x:e,y:3.3,z:t,vy:1,onBelt:!1})}updatePads(e){for(const n of this.pads){if(n.cooldown=Math.max(0,n.cooldown-e),!n.mesh.visible||n.cooldown>0||!this.grounded||this.visiting&&n.kind==="buy"||this.riding)continue;const s=this.px-n.x,r=this.pz-n.z;s*s+r*r>2.3*2.3||(n.cooldown=.8,n.kind==="collect"?this.collectBank():n.kind==="buy"&&n.unlock?this.tryBuy(n.unlock):n.kind==="sword"&&n.sword&&this.trySword(n.sword))}const t=this.pads.find(n=>n.kind==="collect");if(t){const n=no(t.mesh.material);n&&(n.emissiveIntensity=.45+Math.sin(performance.now()/220)*.28)}}spawnDust(){const e=new $(new cr(.35,1.05,18),new kt({color:15259568,transparent:!0,opacity:.72,side:ln,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(this.px,this.py+.06,this.pz),this.scene.add(e),this.airRings.push({mesh:e,life:.48})}spawnAirRing(){const e=new $(new ht(1.05,.12,10,32),new kt({color:14155775,transparent:!0,opacity:.98}));e.rotation.x=Math.PI/2,e.position.set(this.px,this.py+.15,this.pz),this.scene.add(e),this.airRings.push({mesh:e,life:.62})}updateAirRings(e){for(const t of this.airRings){t.life-=e;const n=1-Math.max(0,t.life)/.62;t.mesh.scale.setScalar(1+n*3.4);const s=t.mesh.material;s instanceof kt&&(s.opacity=Math.max(0,.95*(1-n)))}for(let t=this.airRings.length-1;t>=0;t--)this.airRings[t].life>0||(this.scene.remove(this.airRings[t].mesh),this.airRings.splice(t,1))}collectBank(){if(this.bank<=0){this.hud.toast("Collector is empty");return}const e=this.bank;this.cash+=e,this.bank=0,this.collectedCash=!0,this.spawnFloater(`+$${e}`,this.px,this.py+5,this.pz,"#ffe066"),this.hud.toast(`Collected $${e}`),Je.cash(),this.save()}tryBuy(e){var n;if(this.visiting){this.hud.toast("Only the host can build this park"),Je.deny();return}if(this.owned.has(e)||!this.unlocked(e))return;const t=Et(e);if(this.cash<t.price){this.hud.toast(`Need $${t.price} for ${t.label.replace("Buy ","")}`),Je.deny();return}this.cash-=t.price,this.owned.add(e),this.ensureStructure(e,!0),this.guidedUnlock===e&&(this.guidedUnlock=null),this.hud.toast(`${t.shortName} built!`),this.spawnFloater(`Built ${t.shortName}`,t.x,5.4,t.z,"#fff4b0"),this.burstCelebrate(t.x,2.2,t.z),Je.build(),this.collectNightLights(),e==="obby"&&this.ensureCoins(),this.refreshStars(!0),this.checkGoals(!0),this.save(),(n=this.parkListener)==null||n.call(this)}trySword(e){const t=zn(e);if(this.swords.has(e)){this.equipSword(e);return}if(this.cash<t.price){this.hud.toast(`Need $${t.price} for ${t.name}`),Je.deny();return}this.cash-=t.price,this.swords.add(e),this.equipped=e,ys(this.player,t),this.hud.toast(`${t.name} equipped`),Je.build(),this.checkGoals(!0),this.save()}updateRides(e){var t;if(this.rig){if(this.rig.nightBoost=this.nightAmount(),((t=this.riding)==null?void 0:t.ride)==="bumpers"&&this.rig.bumpers[0]){const n=this.rig.bumpers[0],s=this.moveAxis();n.vx+=s.x*26*e,n.vz+=s.z*26*e,n.vx*=Math.max(0,1-e*1.8),n.vz*=Math.max(0,1-e*1.8);const r=Math.hypot(n.vx,n.vz);r>11&&(n.vx=n.vx/r*11,n.vz=n.vz/r*11)}WS(this.rig,e,performance.now()/1e3,this.coasterT,this.dropMotion),fM(this.rig,e,performance.now()/1e3)}}attachAvatar(e,t){const n=b2(t.pose);t.mount.add(e.root),e.root.position.set(0,n.y,n.z),e.root.rotation.set(0,0,0),e.root.traverse(s=>{s instanceof $&&(s.castShadow=!1)})}ensureBoardPad(e){if(this.boardPads.some(r=>r.ride===e))return;const t=Et(e),n=new $(new oe(1.85,1.85,.26,22),this.glow(4244735,.75));n.position.set(t.x,.16,t.z);const s=Yt(`BOARD: ${lo[e].toUpperCase()}`,"#e1f5fe","rgba(8, 40, 70, 0.8)");s.position.set(t.x,4.8,t.z),s.scale.set(6.6,1.5,1),this.scene.add(n,s),this.boardPads.push({ride:e,x:t.x,z:t.z,exitX:t.x,exitZ:t.z+4.2,mesh:n,label:s})}spawnBenchGuests(){if(this.rig)for(let e=0;e<this.rig.benchSeats.length;e++){if(e%2===1)continue;const t=this.rig.benchSeats[e],n=pi({...Fc(e),backpack:!1});this.attachAvatar(n,t),Zi(n,t.pose,e),this.benchGuests.push({avatar:n,seat:e})}}spawnRideGuests(e){if(!this.rig)return;const t=this.rig.seats[e];for(let n=1;n<t.length;n++){if(e==="ferris"&&n%2===0||e==="pirate"&&n>6||e==="droptower"&&n>5)continue;const s=pi(Fc(n));this.attachAvatar(s,t[n]),Zi(s,t[n].pose,n),this.rideGuests.push({ride:e,seat:n,avatar:s})}}boardRide(e){if(!this.rig||this.riding)return;const n=this.rig.seats[e][0];if(!n)return;const s=this.rideGuests.find(r=>r.ride===e&&r.seat===0);s&&(s.avatar.root.visible=!1),this.attachAvatar(this.player,n),Zi(this.player,n.pose,performance.now()/1e3),this.riding={ride:e,seat:0,pose:n.pose},this.nearbyRide=null,this.grounded=!1,this.camPitch=e==="carousel"||e==="teacups"?.16:e==="swinger"?.2:.24,e==="pirate"&&(this.camYaw=Math.PI),e==="ferris"&&(this.camYaw=.9),e==="droptower"&&(this.camYaw=.7),e==="bumpers"&&(this.camYaw=.55),e==="teacups"&&(this.camYaw=.4),e==="flume"&&(this.camYaw=1.1),e==="swinger"&&(this.camYaw=.85),e==="haunted"&&(this.camYaw=.4),e==="rocket"&&(this.camYaw=.7),this.rodeAttraction=!0,this.hud.toast(`Riding ${lo[e]}`),Je.ride(),this.save()}exitRide(){if(!this.riding)return;const e=this.boardPads.find(t=>{var n;return t.ride===((n=this.riding)==null?void 0:n.ride)});this.scene.add(this.player.root),this.player.root.traverse(t=>{t instanceof $&&(t.castShadow=!0)}),this.px=(e==null?void 0:e.exitX)??this.px,this.pz=(e==null?void 0:e.exitZ)??this.pz,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.riding=null,this.player.root.position.set(this.px,this.py,this.pz),this.player.root.rotation.set(0,this.facing,0),this.hud.toast("Back on the midway"),Je.land()}updateRiding(e){this.vy=0,this.grounded=!1}syncPlayerWorld(){this.riding&&(this.player.root.getWorldPosition(this.worldPos),this.px=this.worldPos.x,this.py=this.worldPos.y,this.pz=this.worldPos.z)}updateBoardPads(){if(this.nearbyRide=null,this.riding)return;let e=3.4;for(const t of this.boardPads){if(!this.owned.has(t.ride))continue;const n=no(t.mesh.material);n&&(n.emissiveIntensity=.5+Math.sin(performance.now()/220)*.28);const s=Math.hypot(this.px-t.x,this.pz-t.z);s<e&&(e=s,this.nearbyRide=t.ride)}}updateRideGuests(){var t,n;const e=performance.now()/1e3;for(const s of this.rideGuests){if(!s.avatar.root.visible)continue;const r=(t=this.rig)==null?void 0:t.seats[s.ride][s.seat];r&&Zi(s.avatar,r.pose,e+s.seat)}for(const s of this.benchGuests){const r=(n=this.rig)==null?void 0:n.benchSeats[s.seat];r&&Zi(s.avatar,r.pose,e+s.seat)}}nextGoal(){if(this.guidedUnlock&&!this.owned.has(this.guidedUnlock)&&this.unlocked(this.guidedUnlock))return Et(this.guidedUnlock);const e=fi.filter(n=>!this.owned.has(n.id)&&this.unlocked(n.id));if(!e.length)return null;const t=e.filter(n=>this.cash>=n.price).sort((n,s)=>n.price-s.price);return t.length?t.find(s=>s.kind==="ride")??t[0]:[...e].sort((n,s)=>n.price-s.price)[0]}buildItems(){return fi.map(e=>{if(this.owned.has(e.id))return{id:e.id,name:e.shortName,price:e.price,kind:e.kind,status:"built",affordable:!1};if(!this.unlocked(e.id))return{id:e.id,name:e.shortName,price:e.price,kind:e.kind,status:"locked",affordable:!1};const t=this.cash>=e.price;return{id:e.id,name:e.shortName,price:e.price,kind:e.kind,status:t?"buy":"need",affordable:t}})}updateGuide(e){const t=this.nextGoal(),n=!!t&&!this.riding;if(this.beacon&&(this.beacon.visible=n,t)){this.beacon.position.set(t.x,0,t.z),this.beacon.rotation.y+=e*.8;const s=this.beacon.children[0];s instanceof $&&s.material instanceof kt&&(s.material.opacity=.28+Math.sin(performance.now()/240)*.12)}if(this.guideArrow){const s=t?Math.hypot(t.x-this.px,t.z-this.pz):0;if(this.guideArrow.visible=n&&s>5,t&&s>5){const r=(t.x-this.px)/s,a=(t.z-this.pz)/s;this.guideArrow.position.set(this.px+r*3.4,this.py+4.6,this.pz+a*3.4),this.guideArrow.lookAt(t.x,this.py+4.6,t.z)}}}happyTarget(){let e=0,t=0,n=0;for(const r of this.owned){const a=Et(r).kind;switch(a){case"ride":e+=1;break;case"food":t+=1;break;case"income":case"park":n+=1;break;default:{const o=a;throw new Error(`Unhandled unlock kind ${o}`)}}}let s=3+this.owned.size;return e>0&&(s+=e),t>0&&(s+=t),e>=2&&t>=1&&n>=2&&(s+=6),e>=6&&t>=3&&n>=6&&(s+=4),Math.min(68,s)}happyCount(){return this.guests.length}peacefulPark(){return this.stars>=ya}nextStarTier(){return Yr.find(e=>e.star===this.stars+1)??null}starHintText(){if(this.stars>=ya)return null;const e=this.nextStarTier();return e?`Next ${e.star}★: ${e.builds} builds + ${e.happy} happy · Reach 10★ for Peaceful Park`:"Reach 10★ for Peaceful Park"}fillHappyGuests(){const e=this.happyTarget();for(;this.guests.length<e;)this.spawnGuest(!0)}updateGuests(e){const t=this.happyTarget();this.guestClock-=e,this.guests.length<t&&this.guestClock<=0&&(this.spawnGuest(),this.guestClock=this.guests.length<36?.7:1.05),this.refreshStars(!0);for(const n of this.guests){const s=n.tx-n.x,r=n.tz-n.z,a=Math.hypot(s,r);if(a<.5){const o=n.path.shift();o?(n.tx=o.x,n.tz=o.z):(n.wait-=e,n.wait<=0&&this.retargetGuest(n))}else{const o=Math.abs(n.x)>140||Math.abs(n.z)>140||Math.abs(n.tx)>140||Math.abs(n.tz)>140?9.4:5.1;n.x+=s/a*o*e,n.z+=r/a*o*e,n.step+=e*9,n.avatar.root.rotation.y=Math.atan2(s,r)}n.cheer=Math.max(0,n.cheer-e),n.hop=Math.max(0,n.hop-e*2.4),n.wait>0&&n.cheer<=0&&Math.random()<e*.35&&(n.cheer=.7,n.hop=1),n.avatar.root.position.set(n.x,n.hop*.55,n.z),vo(n.avatar,n.step,a>=.4,n.hop>.15,0),n.cheer>0&&(n.avatar.leftArm.rotation.x=-2.2,n.avatar.rightArm.rotation.x=-2.2)}}spawnGuest(e=!1){const t=Fc(Math.floor(Math.random()*24)),n=pi(t),s={avatar:n,x:e?(Math.random()-.5)*36:(Math.random()-.5)*6,z:e?4+Math.random()*40:J0-2,tx:0,tz:60,step:0,wait:0,shirt:t.shirt,path:[],cheer:0,hop:0};this.retargetGuest(s),this.scene.add(n.root),this.guests.push(s),e||(this.bank+=1,this.spawnFloater("+$1 ticket",s.x,3.4,s.z,"#b9f6ca"))}retargetGuest(e){const t=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-18,z:8},{x:18,z:8}];this.owned.has("burger")&&t.push({x:18,z:16}),this.owned.has("icecream")&&t.push({x:32,z:16}),this.owned.has("carousel")&&t.push({x:20,z:2}),this.owned.has("bumpers")&&t.push({x:-22,z:32}),this.owned.has("ferris")&&t.push({x:46,z:-24}),this.owned.has("pirate")&&t.push({x:48,z:16}),this.owned.has("coaster")&&t.push({x:-28,z:-28}),this.owned.has("droptower")&&t.push({x:8,z:-40}),this.owned.has("teacups")&&t.push({x:-28,z:-4}),this.owned.has("flume")&&t.push({x:-54,z:2}),this.owned.has("swinger")&&t.push({x:32,z:-50}),this.owned.has("obby")&&t.push({x:1184,z:28}),this.owned.has("cotton")&&t.push({x:72,z:52}),this.owned.has("arcade")&&t.push({x:90,z:18}),this.owned.has("haunted")&&t.push({x:78,z:-58}),this.owned.has("rocket")&&t.push({x:58,z:-88});for(const l of fi)!this.owned.has(l.id)||!ju(l.id)||t.push({x:l.x,z:l.z+6});const n=t[Math.floor(Math.random()*t.length)],s={x:n.x+(Math.random()-.5)*2.4,z:n.z+(Math.random()-.5)*2.4},r=Math.abs(n.x)>16||n.z<0,a=this.owned.has("burger")&&n.x===18&&n.z===16||this.owned.has("icecream")&&n.x===32&&n.z===16||this.owned.has("cotton")&&n.x===72&&n.z===52||this.owned.has("arcade")&&n.x===90&&n.z===18||this.owned.has("pizza")&&Math.abs(n.x-8)<1&&Math.abs(n.z-42)<1||this.owned.has("churro")&&Math.abs(n.x+8)<1&&Math.abs(n.z-42)<1||this.owned.has("lemonade")&&Math.abs(n.x-42)<1&&Math.abs(n.z-42)<1||this.owned.has("toyshop")&&Math.abs(n.x-96)<1&&Math.abs(n.z-42)<1;if((r||a)&&Math.random()<.4){const l=a?2:1;this.bank+=l,this.spawnFloater(a?`+$${l} snack`:`+$${l} ride`,s.x,3.6,s.z,"#b9f6ca")}const o=Math.abs(s.x)>140||Math.abs(s.z)>140;e.path=o?[{x:0,z:18},{x:s.x*.45,z:s.z*.45},s]:[{x:0,z:e.z>20?36:8},{x:s.x>8?12:s.x<-8?-12:0,z:s.z>20?20:s.z<-8?-8:8},s];const c=e.path.shift();e.tx=(c==null?void 0:c.x)??s.x,e.tz=(c==null?void 0:c.z)??s.z,e.wait=.8+Math.random()*1.6}updateEnemies(e){if(this.targetClock-=e,this.peacefulPark()){this.peaceAnnounced||(this.peaceAnnounced=!0,this.hud.toast("10★ Peaceful Park! Angry customers stopped coming!"),this.checkGoals(!0));for(const r of this.enemies)r.leaving||(r.leaving=!0,r.aggro=!1,r.phase="leave",this.clearEnemyAttack(r),this.spawnFloater("OK FINE",r.x,6.4,r.z,"#ffe082"))}else{this.peaceAnnounced=!1;const r=this.owned.has("gate")?5:3,a=this.enemies.some(o=>o.kind==="boss");if(this.enemies.length<r&&this.targetClock<=0){const o=Math.random(),c=!a&&this.owned.size>=3&&o>.86?"boss":o>.62?"heavy":"scout";this.spawnEnemy(c),this.targetClock=3.2+Math.random()*2.4}}const n=performance.now()/1e3,s=this.playerSafe();for(const r of this.enemies){const a=Wc(r.kind);r.attackCool=Math.max(0,r.attackCool-e),r.complain=Math.max(0,r.complain-e);const o=this.px-r.x,c=this.pz-r.z,l=Math.hypot(o,c),h=r.kind==="boss"?22:r.kind==="heavy"?16:18;!r.leaving&&!s&&this.koTimer<=0&&(r.aggro||l<h)&&this.pz<56&&(r.aggro=!0),!r.leaving&&(s||this.pz>=56||l>h+10)&&(r.aggro=!1,(r.phase==="chase"||r.phase==="windup")&&this.clearEnemyAttack(r),r.phase!=="recover"&&(r.phase="wander"));let d=!1;if(r.leaving){r.phase="leave";const u=0-r.x,f=74-r.z,m=Math.hypot(u,f);m>.8&&(r.x+=u/m*a.speed*e,r.z+=f/m*a.speed*e,r.step+=e*9,r.root.rotation.y=Math.atan2(u,f),d=!0)}else if(r.phase==="windup"||r.phase==="strike"||r.phase==="recover"){if(r.phaseTime-=e,r.root.rotation.y=Math.atan2(o,c),r.ring){r.ring.position.set(r.x,.08,r.z);const u=.55+Math.sin(performance.now()/90)*.25,f=r.ring.material;f instanceof kt&&(f.opacity=u)}if(r.phase==="windup"&&r.phaseTime<=0)this.beginEnemyStrike(r);else if(r.phase==="strike"){if(r.attackKind==="swipe"){const u=Math.min(1,e*14);r.x+=o*u,r.z+=c*u,d=!0}r.phaseTime<=0&&(this.resolveEnemyStrike(r),r.phase="recover",r.phaseTime=r.kind==="boss"?1.05:r.kind==="heavy"?.85:.42,this.clearEnemyRing(r))}else r.phase==="recover"&&r.phaseTime<=0&&(r.phase=r.aggro?"chase":"wander",r.attackCool=r.kind==="scout"?.7:r.kind==="heavy"?1.15:1.35)}else if(r.aggro){r.phase="chase",r.root.rotation.y=Math.atan2(o,c);const u=this.attackReach(r);if(l>u*.72){const f=a.speed*(r.kind==="scout"?1.28:1.12);r.x+=o/Math.max(l,.001)*f*e,r.z+=c/Math.max(l,.001)*f*e,r.step+=e*10,d=!0}l<=u&&r.attackCool<=0&&this.beginEnemyWindup(r)}else{r.phase="wander";const u=r.tx-r.x,f=r.tz-r.z,m=Math.hypot(u,f);m<.6?this.retargetEnemy(r):(r.x+=u/m*a.speed*e,r.z+=f/m*a.speed*e,r.step+=e*9,r.root.rotation.y=Math.atan2(u,f),d=!0)}if(this.clampCustomer(r),r.hopVy-=38*e,r.hop+=r.hopVy*e,r.hop<=0&&(r.hop=0,r.hopVy=0),r.flash=Math.max(0,r.flash-e*3.2),vS(r.customer,r.flash),r.flash<=.05&&this.boostCustomerNight(r.customer),r.root.position.set(r.x,0,r.z),gS(r.customer,r.step,d,r.hop,n),r.phase==="windup"||r.phase==="strike"){const u=r.phase==="strike"?1:1-Math.max(0,r.phaseTime)/this.windupTime(r);_S(r.customer,u),xS(r.customer,.45+u*.8)}if(!r.leaving&&r.complain<=0&&(r.aggro||Math.random()<e*.18)){const u=io[Math.floor(Math.random()*io.length)];this.spawnFloater(u,r.x,a.plateY-.4,r.z,"#ff8a80"),r.aggro&&Je.grumble(),r.complain=2.4+Math.random()*1.8}r.plate.position.set(r.x,a.plateY+r.hop,r.z)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(r=>!r.leaving||r.z<70?!0:(this.clearEnemyAttack(r),this.scene.remove(r.root,r.plate),!1)))}spawnEnemy(e){const t=Wc(e),n=mS(e),s=o2(t.name,t.hp,t.hp,e==="boss"),r={kind:e,customer:n,root:n.root,plate:s,x:(Math.random()-.5)*8,y:0,z:18+Math.random()*20,tx:0,tz:8,hp:t.hp,maxHp:t.hp,step:0,hop:0,hopVy:0,flash:0,name:t.name,aggro:!1,phase:"wander",phaseTime:0,attackCool:.8+Math.random()*.6,attackKind:e==="boss"?"slam":e==="heavy"?"smash":"swipe",ring:null,complain:.6+Math.random(),leaving:!1};this.retargetEnemy(r),this.scene.add(n.root,s),this.enemies.push(r),this.spawnFloater(io[Math.floor(Math.random()*io.length)],r.x,t.plateY-.2,r.z,"#ff8a80")}retargetEnemy(e){const t=[{x:0,z:48},{x:0,z:24},{x:0,z:8},{x:-16,z:8},{x:16,z:8},{x:0,z:-8},{x:18,z:28},{x:-18,z:28}],n=t[Math.floor(Math.random()*t.length)];e.tx=n.x+(Math.random()-.5)*3,e.tz=n.z+(Math.random()-.5)*3}resolveSlash(){const e=this.equipped?zn(this.equipped):null;if(!e)return;const t=e.reach+(this.grounded?0:1.2),n=Math.sin(this.facing),s=Math.cos(this.facing);let r=!1;for(const a of this.enemies){const o=a.x-this.px,c=a.z-this.pz,l=Math.hypot(o,c);if(l>t||(l<.001?1:(o*n+c*s)/l)<.15)continue;a.hp-=e.damage,a.flash=1,a.aggro=!0,a.hopVy=9.5,this.outOfCombat=0;const d=(l<.001,1);a.x+=o/Math.max(l,.001)*1.6*d,a.z+=c/Math.max(l,.001)*1.6*d,this.spawnFloater(`-${e.damage}`,a.x,6.2,a.z,"#ff8a80"),Ep(a.plate,a.name,a.hp,a.maxHp,a.kind==="boss"),r=!0,a.hp<=0&&this.defeatEnemy(a,e.damage)}this.enemies.splice(0,this.enemies.length,...this.enemies.filter(a=>a.hp>0)),r&&(Je.bonk(),Je.grumble())}defeatEnemy(e,t){const n=Wc(e.kind),s=n.bounty+t*3;this.cash+=s,this.spawnFloater(`+$${s}`,e.x,6.6,e.z,"#ffe066"),this.burstSparks(e.x,2.4,e.z,e.kind==="boss"?18:10),this.burstCelebrate(e.x,2.6,e.z,!1);for(let r=0;r<n.coins;r++)this.spawnLootCoin(e.x+(Math.random()-.5)*3.2,e.z+(Math.random()-.5)*3.2,4+t);this.clearEnemyAttack(e),this.scene.remove(e.root,e.plate),e.hp=0,this.robotsDefeated+=1,e.kind==="boss"&&(this.bossDefeated=!0),Je.burst(),this.checkGoals(!0),this.save()}spawnLootCoin(e,t,n){const s=new $(new oe(.45,.45,.12,16),this.glow(16769126,.7));s.rotation.x=Math.PI/2,s.position.set(e,1.1,t),s.castShadow=!0,this.scene.add(s),this.coins.push({mesh:s,x:e,y:1.1,z:t,taken:!1,value:n})}burstCelebrate(e,t,n,s=!0){const r=[16773494,16747136,8444159,6942894,16766282,15368444],a=s?22:8;for(let o=0;o<a;o++){const c=new $(s?new F(.16,.06,.22):new le(.1,6,5),new kt({color:r[o%r.length]}));c.position.set(e,t,n),this.scene.add(c),this.sparks.push({mesh:c,vx:(Math.random()-.5)*9,vy:5+Math.random()*6,vz:(Math.random()-.5)*9,life:.7+Math.random()*.35,spin:(Math.random()-.5)*10})}}burstSparks(e,t,n,s){for(let r=0;r<s;r++){const a=new $(new le(.12,6,5),new kt({color:r%3===0?16773494:r%3===1?8444159:16769154}));a.position.set(e,t,n),this.scene.add(a),this.sparks.push({mesh:a,vx:(Math.random()-.5)*10,vy:4+Math.random()*6,vz:(Math.random()-.5)*10,life:.55+Math.random()*.25,spin:(Math.random()-.5)*8})}}updateSparks(e){for(const t of this.sparks)t.life-=e,t.vy-=18*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.rotation.z+=t.spin*e;for(let t=this.sparks.length-1;t>=0;t--)this.sparks[t].life>0||(this.scene.remove(this.sparks[t].mesh),this.sparks.splice(t,1))}updateCoins(e){for(const t of this.coins){if(t.taken||!t.mesh.visible)continue;t.mesh.rotation.z+=e*3,t.mesh.position.y=t.y+Math.sin(performance.now()/240+t.x)*.15;const n=this.px-t.x,s=this.py+2.4-t.mesh.position.y,r=this.pz-t.z;if(n*n+s*s+r*r<2.2*2.2){t.taken=!0,t.mesh.visible=!1;const a=t.value+(this.equipped?zn(this.equipped).damage*4:0);this.cash+=a,this.spawnFloater(`+$${a}`,t.x,t.y+1,t.z,"#ffe066"),Je.coin()}}}spawnFloater(e,t,n,s,r){const a=a2(e,r);a.position.set(t,n,s),a.scale.set(2.4,.75,1),this.scene.add(a),this.floaters.push({sprite:a,life:1.05,maxLife:1.05,vy:2.1})}updateFloaters(e){for(const t of this.floaters){t.life-=e,t.sprite.position.y+=t.vy*e;const n=1-Math.max(0,t.life)/t.maxLife,s=n<.18?.7+n*2.4:1.12-(n-.18)*.12;t.sprite.scale.set(4.2*s,1.3*s,1);const r=t.sprite.material;r instanceof ma&&(r.opacity=Math.max(0,t.life/t.maxLife))}for(let t=this.floaters.length-1;t>=0;t--)this.floaters[t].life>0||(this.scene.remove(this.floaters[t].sprite),this.floaters.splice(t,1))}updatePopIns(e){for(const t of this.popIns){t.t=Math.min(1,t.t+e*2.4);const n=t.t,s=1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2);t.object.scale.setScalar(Math.max(.05,s))}this.popIns.splice(0,this.popIns.length,...this.popIns.filter(t=>t.t<1))}refreshHud(){var r;this.hud.setCash(this.cash),this.hud.setBank(this.bank),this.hud.setProgress(this.owned.size,fi.length),this.hud.setSword(this.equipped?zn(this.equipped).name:"No sword"),this.hud.renderShop([...this.swords],this.equipped,this.cash);const e=this.buildItems(),t=e.map(a=>`${a.id}:${a.status}:${a.price}`).join("|");t!==this.buildSignature&&(this.buildSignature=t,this.hud.renderBuildMenu(e)),this.hud.setBuildBadge(e.filter(a=>a.status==="buy").length),this.hud.setStars(this.stars);const n=((r=this.nextStarTier())==null?void 0:r.happy)??Z0(ya).happy;this.hud.setHappy(this.happyCount(),n,this.visitorRate()),this.hud.setStarHint(this.starHintText()),this.hud.setPeaceful(this.peacefulPark()),this.hud.setDayNight(this.nightAmount()>.45),this.hud.setHoliday(or(this.activeHoliday)),this.hud.setHp(this.hp,this.maxHp),this.hud.setHitFlash(this.hitFlash),this.hud.setKo(this.koTimer>0);const s=this.currentGoal();s?this.hud.setNextGoal(`Goal: ${s.label}`,!1,!this.riding):this.hud.setNextGoal("Park goals complete!",!0,!this.riding),this.riding?this.hud.setRidePrompt("Exit Ride"):this.nearbyRide?this.hud.setRidePrompt(`Ride ${lo[this.nearbyRide]}`):this.hud.setRidePrompt(null),this.hud.setObbyHud(this.onObby,this.obbyCheckpoint)}playerSafe(){return!!this.riding||this.menusOpen||this.koTimer>0||this.pz>=56||this.onObby}windupTime(e){return e.kind==="boss"?1.2:e.kind==="heavy"?.88:e.attackKind==="zap"?.34:.26}attackReach(e){return e.kind==="boss"?8.6:e.kind==="heavy"?5.4:3.8}beginEnemyWindup(e){if(e.kind==="scout"?e.attackKind="swipe":e.kind==="heavy"?e.attackKind="smash":e.attackKind="slam",e.phase="windup",e.phaseTime=this.windupTime(e),e.attackKind==="smash"||e.attackKind==="slam"){this.clearEnemyRing(e);const t=e.attackKind==="slam"?7.2:4.6,n=new $(new cr(t*.72,t,28),new kt({color:16717636,transparent:!0,opacity:.72,side:ln,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(e.x,.08,e.z),this.scene.add(n),e.ring=n}}beginEnemyStrike(e){e.phase="strike",e.phaseTime=e.attackKind==="swipe"?.16:e.attackKind==="zap"?.12:.18,e.attackKind==="slam"&&this.spawnAttackBeam(e),e.attackKind==="swipe"&&Je.shove(),e.attackKind==="smash"&&Je.stomp(),e.attackKind==="slam"&&Je.tantrum()}resolveEnemyStrike(e){if(this.playerSafe()||this.iFrames>0)return;const t=Math.hypot(this.px-e.x,this.pz-e.z);if(e.attackKind==="swipe"){t<=3.6&&this.py<1.7&&this.hurtPlayer(12,e,11,7.2);return}if(e.attackKind==="zap"){t<=10.5&&this.py<2.1&&this.hurtPlayer(9,e,8,5.4);return}if(e.attackKind==="smash"){t<=4.6&&this.py<1.55&&this.hurtPlayer(22,e,18,10.5);return}t<=7.2&&this.py<2.45&&this.hurtPlayer(30,e,16,11.5)}hurtPlayer(e,t,n,s){if(this.playerSafe()||this.iFrames>0||this.koTimer>0)return;this.hp=Math.max(0,this.hp-e),this.iFrames=.95,this.hitFlash=.38,this.outOfCombat=0;const r=this.px-t.x,a=this.pz-t.z,o=Math.max(.001,Math.hypot(r,a));this.kx=r/o*n,this.kz=a/o*n,this.vy=Math.max(this.vy,s),this.grounded=!1,this.spawnFloater(`-${e}`,this.px,this.py+5.2,this.pz,"#ff8a80"),Je.hurt(),this.hp<=0&&this.beginKo()}beginKo(){this.koTimer=1.5,this.hp=0,this.kx=0,this.kz=0,this.hud.toast("KO! Respawning..."),Je.ko();for(const e of this.enemies)e.aggro=!1,this.clearEnemyAttack(e),e.phase="wander"}updateCombat(e){if(this.iFrames=Math.max(0,this.iFrames-e),this.hitFlash=Math.max(0,this.hitFlash-e),this.outOfCombat+=e,this.koTimer>0){this.koTimer-=e,this.koTimer<=0&&(this.koTimer=0,this.hp=this.maxHp,this.px=ic.x,this.pz=ic.z,this.py=0,this.vy=0,this.grounded=!0,this.jumpsLeft=2,this.iFrames=1.4,this.hud.toast("Back at the park entrance!"));return}this.outOfCombat>4&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+9*e))}spawnAttackBeam(e){const t=e.kind==="boss"?16717636:4244735,n=new $(new oe(e.kind==="boss"?.16:.08,e.kind==="boss"?.22:.1,1,8),new kt({color:t,transparent:!0,opacity:.9})),s=this.px-e.x,r=this.pz-e.z,a=Math.max(.4,Math.hypot(s,r));if(n.scale.y=a,n.position.set(e.x+s*.5,e.kind==="boss"?3.4:3.1,e.z+r*.5),n.quaternion.setFromUnitVectors(new R(0,1,0),new R(s/a,0,r/a)),this.scene.add(n),this.attackFx.push({mesh:n,life:.16}),e.kind==="boss"){const o=new $(new cr(1.2,2.1,28),new kt({color:16747136,transparent:!0,opacity:.8,side:ln,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(e.x,.1,e.z),this.scene.add(o),this.attackFx.push({mesh:o,life:.34})}}updateAttackFx(e){for(const t of this.attackFx){t.life-=e,t.mesh instanceof $&&t.mesh.geometry instanceof cr&&t.mesh.scale.addScalar(e*10);const n=t.mesh instanceof $?t.mesh.material:null;n instanceof kt&&(n.opacity=Math.max(0,t.life*4))}for(let t=this.attackFx.length-1;t>=0;t--){if(this.attackFx[t].life>0)continue;const n=this.attackFx[t];if(this.scene.remove(n.mesh),n.mesh instanceof $){n.mesh.geometry.dispose();const s=n.mesh.material;s instanceof ai&&s.dispose()}this.attackFx.splice(t,1)}}clampCustomer(e){if(e.leaving){e.z=Math.min(e.z,78);return}e.z=Math.min(e.z,it-16),e.x=Math.min(e.x,it-8),af(e.x,e.z)&&(e.x=it-10);const t=[{x:20,z:4,r:10.5},{x:46,z:-24,r:16},{x:52,z:16,r:12},{x:-28,z:-36,r:15},{x:8,z:-40,r:10},{x:-22,z:32,r:12},{x:-28,z:-16,r:10},{x:-70,z:-8,r:14},{x:32,z:-62,r:11}];(this.owned.has("hqarch")||this.owned.has("hqwalls"))&&e.x>fe.minX&&e.x<fe.maxX&&e.z>fe.minZ&&e.z<fe.maxZ&&(e.x=fe.maxX+2.2,e.z=fe.doorZ);for(const n of t){const s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r);a>=n.r||a<.001||(e.x=n.x+s/a*n.r,e.z=n.z+r/a*n.r)}e.z=Math.min(e.z,52)}clearEnemyRing(e){if(!e.ring)return;this.scene.remove(e.ring),e.ring.geometry.dispose();const t=e.ring.material;t instanceof ai&&t.dispose(),e.ring=null}clearEnemyAttack(e){this.clearEnemyRing(e),e.phaseTime=0}currentGoal(){return Zc.find(e=>!this.completedGoals.has(e.id))??null}goalDone(e){switch(e){case"collect":return this.collectedCash;case"firstRide":return[...this.owned].some(t=>Et(t).kind==="ride");case"robots":return this.robotsDefeated>=3||this.peacefulPark();case"ride":return this.rodeAttraction;case"sword":return this.swords.size>=1;case"attractions":return[...this.owned].filter(t=>Et(t).kind==="ride").length>=4;case"boss":return this.bossDefeated||this.peacefulPark();case"stars":return this.stars>=ya;default:{const t=e;throw new Error(`Unhandled goal ${t}`)}}}checkGoals(e){if(!this.visiting){for(const t of Zc)if(!this.completedGoals.has(t.id)){if(!this.goalDone(t.id))break;this.completedGoals.add(t.id),e&&this.goalsReady&&(this.cash+=t.reward,this.burstCelebrate(this.px,this.py+2.4,this.pz),this.spawnFloater(`+$${t.reward}`,this.px,this.py+5.2,this.pz,"#fff59d"),this.hud.toast(`Goal complete: ${t.label}  +$${t.reward}`),Je.goal(),this.save())}}}parkStars(){const e=this.owned.size,t=this.happyCount();let n=1;for(const s of Yr)e>=s.builds&&t>=s.happy&&(n=s.star);return n}refreshStars(e){if(this.visiting)return;const t=this.parkStars();if(t!==this.stars){if(t<this.stars){this.stars=t;return}if(this.stars=t,e){const n=18*this.stars;this.cash+=n,this.launchFireworks(4+this.stars),this.hud.toast(`${this.stars}/10 Star Park! +$${n}`),this.spawnFloater(`+$${n}`,this.px,this.py+5.2,this.pz,"#fff59d"),Je.goal(),this.save()}}}nightAmount(){return this.cycleMood().night}cycleMood(){const e=this.timeOfDay;if(e<.42)return{night:0,golden:0};if(e<.58){const n=(e-.42)/.16;return{night:n*.28,golden:n}}if(e<.86){const n=(e-.58)/.28;return{night:.28+n*.72,golden:Math.max(0,1-n*1.35)}}const t=(e-.86)/.14;return{night:1-t,golden:Math.sin(t*Math.PI)*.55}}applyDayNight(){const{night:e,golden:t}=this.cycleMood();iS(this.skyRig,this.starsField,e,t),this.hemi&&(this.hemi.intensity=.82*(1-e*.42),this.hemi.color.setHex(e>.45?10204927:t>.35?16769200:15202047),this.hemi.groundColor.setHex(e>.45?1779768:6989903)),this.sun&&(this.sun.intensity=1.55*(1-e*.72)+t*.12,this.sun.color.setHex(e>.5?12965119:t>.35?16761466:16773583)),this.scene.environmentIntensity=.9*(1-e*.38),this.renderer.toneMappingExposure=1.12-e*.1;const n=this.scene.fog;if(n instanceof ko){const s=e>.45?1713216:t>.35?16761994:12969718;n.color.setHex(this.activeHoliday==="halloween"?e>.35?2758720:16756852:this.activeHoliday==="thanksgiving"?16764032:s)}this.scene.background instanceof Ne&&this.scene.background.setHex(e>.45?1185836:t>.35?16757611:9425151);for(const s of this.nightLights){const r=typeof s.userData.baseGlow=="number"?s.userData.baseGlow:s.emissiveIntensity;s.emissiveIntensity=r*(1+e*1.35+t*.25)}}updateDayNight(e){this.timeOfDay=(this.timeOfDay+e/240)%1,this.applyDayNight(),this.nightAmount()>.55&&(this.nightFireworkClock-=e,this.nightFireworkClock<=0&&(this.launchFireworks(2),this.nightFireworkClock=11+Math.random()*6))}collectNightLights(){var t;this.nightLights.length=0;const e=new Set(((t=this.rig)==null?void 0:t.marquees)??[]);for(const n of this.pads)e.add(n.mesh);for(const n of this.boardPads)e.add(n.mesh);this.scene.traverse(n=>{if(e.has(n)||!(n instanceof $)&&!(n instanceof Zt))return;const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r instanceof ii&&(typeof r.userData.baseGlow!="number"&&r.emissiveIntensity<.4||(typeof r.userData.baseGlow!="number"&&(r.userData.baseGlow=r.emissiveIntensity),this.nightLights.includes(r)||this.nightLights.push(r)))})}boostCustomerNight(e){const t=this.nightAmount();if(!(t<.08))for(const n of e.flashMats){const s=typeof n.userData.baseIntensity=="number"?n.userData.baseIntensity:n.emissiveIntensity;s<.45||(n.emissiveIntensity=s*(1+t*.9))}}launchFireworks(e){const t=[16732754,16771899,4244735,6942894,15368444,16748800];for(let n=0;n<e;n++){const r=new Float32Array(108),a=new Float32Array(108),o=new Float32Array(108),c=Sa.x+(Math.random()-.5)*12,l=22+Math.random()*10,h=Sa.z+(Math.random()-.5)*10,d=new Ne(t[n%t.length]);for(let m=0;m<36;m++){r[m*3]=c,r[m*3+1]=l,r[m*3+2]=h;const x=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),g=6+Math.random()*8;o[m*3]=Math.sin(p)*Math.cos(x)*g,o[m*3+1]=Math.cos(p)*g*.85+2,o[m*3+2]=Math.sin(p)*Math.sin(x)*g,a[m*3]=d.r,a[m*3+1]=d.g,a[m*3+2]=d.b}const u=new Pt;u.setAttribute("position",new jt(r,3)),u.setAttribute("color",new jt(a,3));const f=new vr(u,new Ui({size:.58,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:sa}));this.scene.add(f),this.fireworks.push({points:f,velocities:o,life:1.35})}Je.firework()}updateFireworks(e){for(const t of this.fireworks){t.life-=e;const n=t.points.geometry.getAttribute("position");if(n instanceof jt){for(let r=0;r<n.count;r++)t.velocities[r*3+1]-=9*e,n.setXYZ(r,n.getX(r)+t.velocities[r*3]*e,n.getY(r)+t.velocities[r*3+1]*e,n.getZ(r)+t.velocities[r*3+2]*e);n.needsUpdate=!0}const s=t.points.material;s instanceof Ui&&(s.opacity=Math.max(0,t.life/1.35))}for(let t=this.fireworks.length-1;t>=0;t--){if(this.fireworks[t].life>0)continue;const n=this.fireworks[t];this.scene.remove(n.points),n.points.geometry.dispose();const s=n.points.material;s instanceof Ui&&s.dispose(),this.fireworks.splice(t,1)}}save(){const e={cash:this.cash,bank:this.bank,owned:[...this.localOwned??this.owned],swords:[...this.swords],equipped:this.equipped,muted:this.muted,goals:[...this.completedGoals],stars:this.stars,robotsDefeated:this.robotsDefeated,bossDefeated:this.bossDefeated,collectedCash:this.collectedCash,rodeAttraction:this.rodeAttraction,timeOfDay:this.timeOfDay,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest,obbyCleared:this.obbyCleared,obbyRewarded:[...this.obbyRewarded]};localStorage.setItem(va,JSON.stringify(e)),this.lastSaveAt=performance.now()}load(){const e=localStorage.getItem(va);if(e)try{const t=JSON.parse(e);if(typeof t.cash=="number"&&(this.cash=t.cash),typeof t.bank=="number"&&(this.bank=t.bank),Array.isArray(t.owned))for(const n of t.owned)typeof n=="string"&&ia(n)&&this.owned.add(n);if(Array.isArray(t.swords))for(const n of t.swords)typeof n=="string"&&Yc(n)&&this.swords.add(n);if(t.equipped&&Yc(t.equipped)&&this.swords.has(t.equipped)&&(this.equipped=t.equipped),this.muted=!!t.muted,Array.isArray(t.goals))for(const n of t.goals)typeof n=="string"&&K0(n)&&this.completedGoals.add(n);if(typeof t.stars=="number"&&(this.stars=Math.max(1,Math.min(10,Math.floor(t.stars)))),typeof t.robotsDefeated=="number"&&(this.robotsDefeated=Math.max(0,Math.floor(t.robotsDefeated))),this.bossDefeated=!!t.bossDefeated,this.collectedCash=!!t.collectedCash,this.rodeAttraction=!!t.rodeAttraction,typeof t.timeOfDay=="number"&&(this.timeOfDay=(t.timeOfDay%1+1)%1),typeof t.obbyCheckpoint=="number"&&(this.obbyCheckpoint=Math.max(1,Math.min(In,Math.floor(t.obbyCheckpoint)))),typeof t.obbyBest=="number"&&(this.obbyBest=Math.max(0,Math.min(In,Math.floor(t.obbyBest)))),this.obbyCleared=!!t.obbyCleared,Array.isArray(t.obbyRewarded))for(const n of t.obbyRewarded)typeof n=="number"&&this.obbyRewarded.add(Math.max(1,Math.min(In,Math.floor(n))));(this.obbyCleared||this.obbyRewarded.has(In)&&this.obbyCheckpoint>=In)&&(this.obbyCheckpoint=1,this.obbyCleared=!1)}catch{localStorage.removeItem(va)}}exposeDebug(){const e={snapshot:()=>{var t,n,s;return{cash:this.cash,bank:this.bank,x:this.px,y:this.py,z:this.pz,facing:this.facing,grounded:this.grounded,jumpsLeft:this.jumpsLeft,flipX:this.player.flip.rotation.x,flipZ:this.player.flip.rotation.z,airRings:this.airRings.length,owned:[...this.owned],equipped:this.equipped,drops:this.drops.length,riding:((t=this.riding)==null?void 0:t.ride)??null,nearbyRide:this.nearbyRide,playerParent:((n=this.player.root.parent)==null?void 0:n.type)??null,enemies:this.enemies.map(r=>({x:r.x,z:r.z,hp:r.hp,kind:r.kind,name:r.name})),rideGuests:this.rideGuests.length,stars:this.stars,goal:((s=this.currentGoal())==null?void 0:s.id)??null,night:this.nightAmount(),hp:this.hp,ko:this.koTimer>0,onObby:this.onObby,obbyCheckpoint:this.obbyCheckpoint,obbyBest:this.obbyBest}},teleport:(t,n,s=0)=>{this.riding&&this.exitRide(),this.px=t,this.pz=n,this.py=s,this.vy=0,this.cameraReady=!1},face:t=>{this.facing=t},setCam:t=>{this.camYaw=t},giveCash:t=>{this.cash+=t},giveBank:t=>{this.bank+=t},buy:t=>{ia(t)&&this.tryBuy(t)},unlockAll:()=>{this.cash+=2e4;for(const t of fi)this.owned.has(t.id)||(this.owned.add(t.id),this.ensureStructure(t.id,!1));this.collectNightLights(),this.fillHappyGuests(),this.refreshStars(!1)},board:t=>{Qh(t)&&this.boardRide(t)},exitRide:()=>{this.exitRide()},spawnEnemy:t=>{(t==="scout"||t==="heavy"||t==="boss")&&this.spawnEnemy(t)},giveSword:()=>{this.swords.add("wood"),this.equipped="wood",ys(this.player,zn("wood"))},hitNearest:()=>{const t=this.enemies[0];t&&(this.px=t.x,this.pz=t.z+2.4,this.py=0,this.facing=Math.PI,this.slashCool=0,this.slash())},startObby:()=>this.startObby(),leaveObby:()=>this.leaveObby(),setHoliday:t=>this.setHolidayMode(t),holiday:()=>{var t;return{mode:this.holidayMode,active:this.activeHoliday,decorations:((t=this.holidayShow)==null?void 0:t.group.children.length)??0,stored:localStorage.getItem("tpt_holiday_v1")}}};window.__parkTycoon=e}}function SM(i,e){return new yM(i,e)}function Ce(i){const e=document.querySelector(i);if(!e)throw new Error(`Missing ${i}`);return e}const MM=Ce("#park"),bM=Ce("#cash-label"),wM=Ce("#bank-label"),EM=Ce("#progress-label"),TM=Ce("#sword-label"),CM=Ce("#stars-label"),AM=Ce("#happy-label"),RM=Ce("#peace-chip"),lf=Ce("#star-hint"),PM=Ce("#hp-fill"),LM=Ce("#hp-label"),hf=Ce("#hit-flash"),IM=Ce("#ko-pop"),Xl=Ce("#mute-btn"),ql=Ce("#day-btn"),$l=Ce("#reset-btn"),b0=Ce("#reset-confirm"),DM=Ce("#reset-yes"),NM=Ce("#reset-no"),kM=Ce("#shop-btn"),es=Ce("#shop"),UM=Ce("#shop-close"),df=Ce("#shop-cards"),OM=Ce("#build-btn"),uf=Ce("#build-badge"),Ii=Ce("#build-menu"),zM=Ce("#build-close"),ff=Ce("#build-cards"),To=Ce("#next-goal"),w0=Ce(".hud"),Yl=Ce("#ride-btn"),FM=Ce("#toasts"),pf=Ce("#hint"),_r=Ce("#stick"),BM=Ce("#stick-knob"),GM=Ce("#jump-btn"),HM=Ce("#slash-btn"),VM=Ce("#obby-btn"),WM=Ce("#obby-pill"),XM=Ce("#obby-level"),qM=Ce("#obby-leave"),$M=Ce("#obby-restart"),YM=Ce("#avatar-btn"),ts=Ce("#customize"),ZM=Ce("#customize-close"),mf=Ce("#customize-sections"),KM=Ce("#zones-btn"),Di=Ce("#zones"),JM=Ce("#zones-close"),gf=Ce("#zone-cards"),Zl=Ce("#sprint-btn"),E0=Ce("#holidays-btn"),ns=Ce("#holidays"),QM=Ce("#holidays-close"),_f=Ce("#holiday-cards"),jM=Ce("#holiday-status"),T0=Ce("#friends-btn"),xi=Ce("#friends"),eb=Ce("#friends-close"),ur=Ce("#friends-name"),C0=Ce("#friends-host"),A0=Ce("#friends-leave"),tb=Ce("#friends-status"),nb=Ce("#friends-room"),ib=Ce("#friends-code"),sb=Ce("#friends-copy"),ar=Ce("#friends-link"),R0=Ce("#friends-code-input"),rb=Ce("#friends-join"),P0=Ce("#friends-emotes");let ab=0,xf="",vf="";const pa={setCash(i){bM.textContent=`$${Math.floor(i)}`},setBank(i){wM.textContent=`$${Math.floor(i)}`},setProgress(i,e){EM.textContent=`${i}/${e}`},setSword(i){TM.textContent=i},setMuted(i){Xl.textContent=i?"🔇":"♪",Xl.setAttribute("aria-label",i?"Sound off":"Sound on")},setStars(i){const e=Math.max(1,Math.min(10,Math.floor(i)));CM.textContent=`${e}/10 ★`},setHappy(i,e,t){AM.textContent=`😊 ${i}/${e}  +$${t.toFixed(1)}/s`},setStarHint(i){lf.hidden=!i,i&&(lf.textContent=i)},setPeaceful(i){RM.hidden=!i},setDayNight(i){ql.textContent=i?"☾":"☀",ql.setAttribute("aria-label",i?"Switch to day":"Switch to night")},setHp(i,e){const t=Math.max(0,Math.min(1,i/Math.max(1,e)));PM.style.width=`${Math.round(t*100)}%`,LM.textContent=String(Math.ceil(i))},setHitFlash(i){hf.hidden=i<=.02,hf.style.opacity=String(Math.max(0,Math.min(1,i*2.2)))},setKo(i){IM.hidden=!i},toast(i){const e=document.createElement("div");e.className="toast",e.textContent=i;const t=++ab;e.dataset.id=String(t),FM.append(e),window.setTimeout(()=>e.remove(),1800)},renderShop(i,e,t){const n=`${i.join(",")}|${e}|${Math.floor(t)}`;if(n!==xf){xf=n,df.replaceChildren();for(const s of eh){const r=document.createElement("div");r.className="shop-card";const a=document.createElement("strong");a.textContent=s.name;const o=document.createElement("span");o.textContent=s.blurb;const c=document.createElement("button");c.type="button";const l=i.includes(s.id);c.textContent=l?e===s.id?"Equipped":"Equip":`Buy $${s.price}`,c.disabled=l&&e===s.id,c.addEventListener("click",()=>{ut(),l?mt.equipSword(s.id):mt.buySword(s.id)}),r.append(a,o,c),df.append(r)}}},setBuildBadge(i){uf.hidden=i<=0,uf.textContent=String(i)},setNextGoal(i,e,t){To.hidden=!t,To.textContent=i,To.classList.toggle("ready",e)},setRidePrompt(i){Yl.hidden=!i,i&&(Yl.textContent=i)},setSprint(i){Zl.classList.toggle("active",i),Zl.textContent=i?"Sprinting":"Sprint"},setHoliday(i){E0.textContent=i==="None"?"Holidays":i},setObbyHud(i,e){WM.hidden=!i,XM.textContent=`Obby: Level ${e} / 10`},renderBuildMenu(i){const e=i.map(t=>`${t.id}:${t.status}`).join("|");if(e!==vf){vf=e,ff.replaceChildren();for(const t of i){const n=document.createElement("div");n.className=`shop-card ${t.status}`;const s=document.createElement("strong");s.textContent=t.name;const r=document.createElement("span");r.textContent=t.status==="built"?"Built":t.status==="locked"?"Locked":t.status==="buy"?`Buy $${t.price}`:`Need $${t.price}`;const a=document.createElement("div");a.className="build-card-actions";const o=document.createElement("button");o.type="button",o.textContent=t.status==="built"?"Built":t.status==="locked"?"Locked":t.status==="buy"?`Buy $${t.price}`:`Need $${t.price}`,o.disabled=t.status!=="buy",o.addEventListener("click",()=>{ut(),ia(t.id)&&mt.buyUnlock(t.id)});const c=document.createElement("button");c.type="button",c.className="show-me",c.textContent="Show Me",c.disabled=t.status==="built",c.addEventListener("click",()=>{ut(),ia(t.id)&&(mt.guideTo(t.id),Ii.hidden=!0,bn())}),a.append(o,c),n.append(s,r,a),ff.append(n)}}}};function ec(){const e=`${Math.ceil(w0.getBoundingClientRect().bottom+8)}px`;document.documentElement.style.getPropertyValue("--hud-bottom")!==e&&document.documentElement.style.setProperty("--hud-bottom",e)}function L0(){ec(),requestAnimationFrame(L0)}const ob=new ResizeObserver(ec);ob.observe(w0);window.addEventListener("resize",ec);L0();const mt=SM(MM,pa);let Xn=K2();ur.value=Xn;function I0(i,e,t,n){tb.textContent=e;const s=i==="hosting"||i==="connecting"||i==="connected";A0.hidden=!s&&i!=="missing",C0.hidden=s,nb.hidden=!(i==="hosting"&&n),n&&(ib.textContent=n,ar.value=v0(n));const r=i==="hosting"||i==="connecting"||i==="connected";T0.textContent=r?`Friends (${Math.max(t,1)})`:"Friends",P0.hidden=!(i==="hosting"||i==="connected")}const hs=new eS({getPose:()=>mt.getFriendPose(),getName:()=>Xn,getPark:()=>mt.getOwnedIds(),getHoliday:()=>mt.getHolidayTheme(),onPlayers:i=>mt.syncFriends(i),onPark:(i,e)=>mt.applyVisitedPark(i,e),onVisitEnd:()=>mt.leaveVisitedPark(),onEmote:(i,e,t)=>{mt.showFriendEmote(i,t),pa.toast(`${e}: ${t}`)},onStatus:(i,e,t,n)=>I0(i,e,t,n)});mt.setFriendsBridge(hs);mt.setParkListener(()=>hs.broadcastPark());I0("idle","Solo park",0,null);ur.addEventListener("change",()=>{Xn=ur.value.trim()||Xn,ur.value=Xn,jo(Xn)});C0.addEventListener("click",()=>{ut(),Xn=ur.value.trim()||Xn,jo(Xn),hs.host()});rb.addEventListener("click",()=>{ut(),Xn=ur.value.trim()||Xn,jo(Xn),hs.join(R0.value.trim())});A0.addEventListener("click",()=>{ut(),hs.leave()});sb.addEventListener("click",async()=>{const i=hs.getCode();if(!i)return;const e=v0(i);ar.value=e;try{await navigator.clipboard.writeText(e),ar.hidden=!0,pa.toast("Join link copied")}catch{ar.hidden=!1,ar.focus(),ar.select(),pa.toast("Copy the join link below")}});P0.addEventListener("click",i=>{const e=i.target instanceof HTMLElement?i.target.closest("button"):null,t=e==null?void 0:e.dataset.emote;!t||!x0.some(n=>n===t)||(ut(),hs.sendEmote(t),pa.toast(t))});const $c=J2(window.location.search);$c&&(xi.hidden=!1,R0.value=$c,Os(xi),bn(),hs.join($c));Xl.addEventListener("click",()=>{ut(),mt.toggleMute()});ql.addEventListener("click",()=>{ut(),mt.toggleDayNight()});$l.addEventListener("click",()=>{ut(),b0.hidden=!1,$l.hidden=!0});DM.addEventListener("click",()=>{mt.resetPark()});NM.addEventListener("click",()=>{b0.hidden=!0,$l.hidden=!1});function bn(){ec(),mt.setMenusOpen(!Ii.hidden||!es.hidden||!ts.hidden||!xi.hidden||!Di.hidden||!ns.hidden)}function Os(i){i!==es&&(es.hidden=!0),i!==Ii&&(Ii.hidden=!0),i!==ts&&(ts.hidden=!0),i!==xi&&(xi.hidden=!0),i!==Di&&(Di.hidden=!0),i!==ns&&(ns.hidden=!0)}function D0(){const i=mt.getHolidayMode(),e=Vr("auto");jM.textContent=i==="auto"?`Auto is showing ${or(e)} for today's date.`:`Showing ${or(i==="none"?null:i)}.`,_f.replaceChildren();for(const t of bf){const n=document.createElement("button");n.type="button",n.textContent=t.name,n.className=i===t.id?"active":"",n.addEventListener("click",()=>{ut(),mt.setHolidayMode(t.id),D0()}),_f.append(n)}}function cb(){gf.replaceChildren();for(const i of qo){const e=document.createElement("button");e.type="button",e.textContent=i.name,e.addEventListener("click",()=>{ut(),mt.travelToZone(i.id),Di.hidden=!0,bn()}),gf.append(e)}}const lb=[{part:"shirt",title:"Shirts",options:Eh},{part:"pants",title:"Pants",options:Th},{part:"shoes",title:"Shoes",options:Ch},{part:"skin",title:"Skin Tone",options:Ah},{part:"hair",title:"Hair / Hat",options:Rh},{part:"face",title:"Face",options:Ph}];function N0(){const i=mt.getAvatarOutfit();mf.replaceChildren();for(const e of lb){const t=document.createElement("section");t.className="customize-section";const n=document.createElement("h3");n.textContent=e.title;const s=document.createElement("div");s.className="customize-options";for(const r of e.options){const a=document.createElement("button");if(a.type="button",a.className=i[e.part]===r.id?"active":"",r.swatch){const o=document.createElement("i");o.className="customize-swatch",o.style.background=r.swatch,a.append(o)}a.append(r.name),a.addEventListener("click",()=>{ut(),mt.setAvatarPart(e.part,r.id),N0()}),s.append(a)}t.append(n,s),mf.append(t)}}kM.addEventListener("click",()=>{ut(),es.hidden=!es.hidden,es.hidden||Os(es),bn()});OM.addEventListener("click",()=>{ut(),Ii.hidden=!Ii.hidden,Ii.hidden||Os(Ii),bn()});zM.addEventListener("click",()=>{Ii.hidden=!0,bn()});To.addEventListener("click",()=>{ut(),mt.tapGoal()});Yl.addEventListener("pointerdown",i=>{i.preventDefault(),mt.rideOrExit()});VM.addEventListener("click",()=>{ut(),mt.startObby()});YM.addEventListener("click",()=>{ut(),ts.hidden=!ts.hidden,ts.hidden||(Os(ts),N0()),bn()});ZM.addEventListener("click",()=>{ts.hidden=!0,bn()});KM.addEventListener("click",()=>{ut(),Di.hidden=!Di.hidden,Di.hidden||(Os(Di),cb()),bn()});JM.addEventListener("click",()=>{Di.hidden=!0,bn()});Zl.addEventListener("click",()=>{ut(),mt.toggleSprint()});E0.addEventListener("click",()=>{ut(),ns.hidden=!ns.hidden,ns.hidden||(Os(ns),D0()),bn()});QM.addEventListener("click",()=>{ns.hidden=!0,bn()});T0.addEventListener("click",()=>{ut(),xi.hidden=!xi.hidden,xi.hidden||Os(xi),bn()});eb.addEventListener("click",()=>{xi.hidden=!0,bn()});qM.addEventListener("click",()=>{ut(),mt.leaveObby()});$M.addEventListener("click",()=>{ut(),mt.restartObby()});UM.addEventListener("click",()=>{es.hidden=!0,bn()});GM.addEventListener("pointerdown",i=>{i.preventDefault(),mt.jump()});HM.addEventListener("pointerdown",i=>{i.preventDefault(),mt.slash()});let Wo=null;function k0(i,e){BM.style.transform=`translate(${i}px, ${e}px)`}_r.addEventListener("pointerdown",i=>{Wo=i.pointerId;try{_r.setPointerCapture(i.pointerId)}catch{}O0(i)});_r.addEventListener("pointermove",i=>{Wo===i.pointerId&&O0(i)});function U0(i){Wo===i.pointerId&&(Wo=null,mt.setStick(0,0),k0(0,0))}_r.addEventListener("pointerup",U0);_r.addEventListener("pointercancel",U0);function O0(i){const e=_r.getBoundingClientRect(),t=e.left+e.width/2,n=e.top+e.height/2;let s=i.clientX-t,r=i.clientY-n;const a=36,o=Math.hypot(s,r);o>a&&(s=s/o*a,r=r/o*a),k0(s,r),mt.setStick(s/a,r/a)}window.setTimeout(()=>{pf.style.opacity="0",pf.style.transition="opacity 0.6s ease"},7e3);window.addEventListener("pointerdown",()=>ut(),{once:!0});
