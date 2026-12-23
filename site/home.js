window.__home=1;
(function(){
'use strict';
const NAVY=[19,29,46], CREAM=[247,243,238], GOLD=[197,165,82], RED=[226,75,74];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const rgb=(c,a)=>a===undefined?`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`:`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>t*t*(3-2*t);
const lerp=(a,b,t)=>a+(b-a)*t;
const B={w:24,e:66,s:9,n:40.5};
const SEAS=[
[[24,31.9],[25.15,31.55],[27.24,31.35],[28.95,30.83],[29.9,31.2],[30.4,31.47],[31.1,31.6],[31.8,31.5],[32.3,31.27],[33.1,31.07],[33.8,31.13],[34.45,31.5],[34.77,32.07],[35.0,32.82],[35.1,33.1],[35.5,33.9],[35.83,34.44],[35.9,35.0],[35.78,35.52],[35.95,36.0],[36.17,36.6],[35.6,36.6],[34.63,36.8],[33.9,36.25],[32.83,36.02],[32.0,36.5],[30.7,36.88],[30.55,36.4],[29.6,36.2],[29.1,36.62],[28.27,36.85],[27.43,37.03],[27.26,37.86],[26.3,38.3],[27.0,38.45],[26.9,38.9],[26.7,39.3],[26.1,39.5],[26.2,40.0],[26.6,40.35],[26.7,40.5],[24,40.5]],
[[32.55,29.95],[32.35,29.6],[32.65,28.9],[33.08,28.35],[33.5,27.8],[33.8,27.25],[33.95,26.75],[34.28,26.1],[34.9,25.07],[35.45,24.4],[35.8,23.9],[35.5,23.5],[36.2,22.6],[36.65,22.2],[37.0,21.0],[37.22,19.6],[37.33,19.1],[37.9,18.3],[38.55,18.0],[39.0,16.7],[39.45,15.6],[39.8,15.3],[40.6,14.75],[41.6,13.9],[42.4,13.2],[42.74,13.0],[43.1,12.7],[43.3,12.45],[43.5,12.62],[43.25,13.32],[43.2,14.0],[42.95,14.8],[42.75,15.6],[42.8,16.3],[42.55,16.9],[42.1,17.6],[41.5,18.4],[41.08,19.13],[40.27,20.15],[39.6,20.8],[39.17,21.5],[39.03,22.8],[38.45,23.7],[38.05,24.08],[37.2,25.05],[36.9,25.6],[36.45,26.23],[35.68,27.35],[35.3,27.95],[34.8,28.1],[34.62,28.05],[34.8,28.6],[34.95,29.28],[35.0,29.53],[34.89,29.49],[34.67,29.03],[34.52,28.5],[34.42,27.98],[34.33,27.9],[34.25,27.73],[33.6,28.24],[33.1,29.05],[32.7,29.6],[32.6,29.95]],
[[43.5,12.62],[44.0,12.6],[45.03,12.78],[45.7,13.35],[46.7,13.4],[47.6,13.9],[48.18,13.98],[49.12,14.53],[50.2,14.85],[51.23,15.2],[52.2,15.65],[52.2,16.2],[53.1,16.63],[54.1,17.0],[54.7,16.98],[55.3,17.45],[55.6,17.9],[56.5,18.1],[57.0,18.6],[57.8,18.98],[57.7,19.67],[57.8,20.4],[58.4,20.4],[58.7,20.7],[59.5,21.85],[59.83,22.53],[59.53,22.57],[58.92,23.26],[58.6,23.62],[58.18,23.68],[57.88,23.7],[56.75,24.37],[56.36,25.13],[56.27,25.62],[56.45,26.2],[56.4,26.38],[56.25,26.2],[56.1,26.05],[55.95,25.8],[55.27,25.25],[54.37,24.47],[53.6,24.2],[52.73,24.11],[51.9,24.0],[51.6,24.1],[51.3,24.6],[51.6,24.98],[51.55,25.29],[51.6,25.9],[51.25,26.15],[50.95,25.9],[50.78,25.42],[50.75,24.75],[50.5,25.3],[50.2,25.65],[50.1,26.1],[50.22,26.3],[50.16,26.7],[49.95,26.75],[49.67,27.0],[49.25,27.5],[48.85,27.75],[48.63,28.2],[48.5,28.42],[48.35,28.8],[48.1,29.3],[47.98,29.37],[47.75,29.38],[47.9,29.6],[48.2,29.6],[48.35,29.95],[48.55,29.93],[48.9,30.3],[49.2,30.45],[49.6,30.1],[50.15,30.05],[50.5,29.55],[50.83,28.97],[51.3,28.1],[52.05,27.83],[52.6,27.47],[53.4,26.95],[54.88,26.55],[55.6,26.75],[56.27,27.18],[56.95,27.1],[57.08,26.5],[57.2,25.95],[57.77,25.64],[58.8,25.5],[59.9,25.38],[60.62,25.29],[61.5,25.1],[62.33,25.12],[63.47,25.26],[64.64,25.2],[66,25.45],[66,9],[50.75,9],[51.0,10.0],[51.4,10.43],[51.1,11.2],[51.28,11.83],[50.75,11.97],[50.0,11.5],[49.18,11.28],[48.2,11.16],[47.2,11.1],[46.3,10.75],[45.03,10.44],[44.2,10.55],[43.47,11.35],[43.15,11.6],[42.6,11.58],[43.0,11.8],[43.28,11.96],[43.3,12.45]],
[[50.3,40.5],[50.35,40.3],[49.9,40.25],[49.5,40.0],[49.4,39.4],[49.0,39.2],[48.85,38.75],[48.87,38.43],[49.0,37.9],[49.47,37.47],[50.2,37.4],[50.67,36.92],[51.42,36.66],[52.65,36.7],[53.5,36.85],[54.0,36.9],[53.85,37.4],[53.8,38.2],[53.5,38.9],[53.1,39.3],[53.4,39.7],[53.0,40.0],[52.75,40.5]],
[[45.2,38.2],[45.6,38.1],[45.9,37.5],[45.6,37.1],[45.25,37.4]],
[[42.4,38.6],[43.1,38.95],[43.5,38.5],[43.0,38.3]]
];
const ISLES=[
[[23.55,35.3],[23.75,35.65],[24.2,35.45],[25.1,35.35],[25.75,35.33],[26.3,35.25],[26.25,35.0],[25.6,35.0],[24.75,34.93],[24.0,35.18]],
[[32.28,35.08],[32.6,35.18],[32.92,35.4],[33.6,35.35],[34.58,35.69],[34.0,35.3],[33.95,35.12],[34.08,34.96],[33.63,34.85],[33.0,34.57],[32.4,34.75]],
[[27.75,36.1],[28.2,36.45],[28.25,36.3],[28.05,35.9]],
[[25.85,39.2],[26.3,39.38],[26.6,39.05],[26.1,38.98]],
[[25.9,38.55],[26.15,38.5],[26.1,38.2],[25.95,38.25]],
[[50.45,25.82],[50.62,25.95],[50.65,26.22],[50.5,26.28],[50.42,26.0]],
[[53.3,12.5],[53.6,12.7],[54.2,12.68],[54.55,12.52],[54.1,12.33],[53.5,12.32]]
];
const RIVERS=[
[[31.2,31.4],[31.25,30.05],[31.0,28.5],[31.18,27.18],[32.0,26.5],[32.72,26.16],[32.65,25.7],[32.9,24.09],[32.5,23.0],[31.3,21.8],[30.48,19.17],[31.9,18.3],[33.33,19.53],[33.98,17.7],[33.4,16.6],[32.53,15.6]],
[[43.13,36.34],[43.68,34.6],[44.4,33.3],[45.82,32.5],[47.15,31.85],[47.43,31.0],[47.8,30.5],[48.5,29.95]],
[[38.0,37.0],[39.0,35.95],[40.15,35.33],[41.0,34.4],[43.3,33.43],[44.43,32.48],[46.26,31.05],[47.43,31.0]]
];
const LANE=[[24,34.2],[28,33.2],[31.4,32.0],[32.3,31.27],[32.55,29.95],[33.0,28.9],[33.9,27.5],[36.0,24.0],[38.2,20.5],[40.5,16.5],[42.3,13.9],[43.4,12.55],[45.5,12.05],[50,13.1],[55,15.2],[59.2,19.0],[60.6,22.4],[58.6,24.7],[56.9,26.0],[56.45,26.62],[54.6,26.1],[52.2,26.7],[50.3,28.2],[48.9,29.5]];
const LANE2=[[55,15.2],[60,15.6],[66,16.4]];
const HOT=[[60.6,22.4],[58.6,24.7],[56.9,26.0],[56.45,26.62],[54.6,26.1],[52.2,26.7]];
const HOT2=[[40.5,16.5],[42.3,13.9],[43.4,12.55],[45.5,12.05],[50,13.1]];
const ROAD=[[55.3,25.2],[54.4,24.45],[52.6,24.15],[51.4,24.3],[49.6,25.4],[46.7,24.7],[44.0,24.3],[41.5,22.3],[40.4,21.4],[39.2,21.5]];
const CHOKE=[['Suez Canal',32.45,30.6],['Bab el-Mandeb',43.4,12.58],['Strait of Hormuz',56.45,26.6]];
const CITIES=[['Cairo',31.25,30.05,1],['Riyadh',46.7,24.7,1],['Tehran',51.4,35.7,1],['Baghdad',44.4,33.3,1],['Dubai',55.27,25.25,1],['Doha',51.53,25.29,1],['Muscat',58.4,23.6,1],['Manama',50.58,26.22,2],['Jeddah',39.17,21.5,0],['Sanaa',44.2,15.35,0],['Beirut',35.5,33.9,0],['Amman',35.93,31.95,0],['Kuwait City',47.98,29.37,2],['Abu Dhabi',54.37,24.47,2],['Djibouti',43.15,11.6,0],['Khartoum',32.53,15.6,0],['Ankara',32.85,39.93,0],['Damascus',36.3,33.5,0]];
const WATERS=[['Mediterranean Sea',29.5,33.6],['Red Sea',37.9,21.6],['The Gulf',51.7,27.3],['Arabian Sea',61,17.5],['Gulf of Aden',47.5,12.2]];
let seed=20261224; const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=()=>{let u=0;for(let i=0;i<4;i++)u+=rnd();return (u-2)/0.58};
const SPOTS=[[43,14.2,1.6,1],[56,26.2,1.4,2],[35.6,33,1.3,0],[49,28.8,1.5,0],[47,12.6,1.6,1],[32.7,30,0.9,0],[53,26.4,1.5,2],[46.7,24.7,1.2,0]];
const SIG=[];
for(let i=0;i<300;i++){
let lon,lat,spot=-1;
if(rnd()<0.52){spot=(rnd()*SPOTS.length)|0;const s=SPOTS[spot];lon=s[0]+gauss()*s[2];lat=s[1]+gauss()*s[2]*0.8}
else{lon=B.w+1+rnd()*(B.e-B.w-2);lat=B.s+1+rnd()*(B.n-B.s-2)}
lon=clamp(lon,B.w+.6,B.e-.6);lat=clamp(lat,B.s+.6,B.n-.6);
const keep=spot>=0&&rnd()<0.34;
SIG.push({lon,lat,spot,keep,cluster:keep?SPOTS[spot][3]:0,ph:rnd()*6.28,f:0.6+rnd()*1.8,grade:0,ord:0});
}
const kept=SIG.filter(s=>s.keep).sort((a,b)=>a.lon-b.lon);
kept.forEach((s,i)=>{s.ord=i/kept.length;const r=rnd();s.grade=s.cluster?(r<0.45?3:r<0.8?2:1):(r<0.22?3:r<0.55?2:1)});
function group(k){const c=kept.filter(s=>s.cluster===k),cen={lon:c.reduce((a,s)=>a+s.lon,0)/c.length,lat:c.reduce((a,s)=>a+s.lat,0)/c.length};
c.sort((a,b)=>Math.atan2(a.lat-cen.lat,a.lon-cen.lon)-Math.atan2(b.lat-cen.lat,b.lon-cen.lon));return {c,cen}}
const GA=group(2),GB=group(1);
const AMBER=[239,159,39];
const HUB={RUH:[46.7,24.96],JED:[39.17,21.67],DXB:[55.36,25.25],DOH:[51.6,25.27],CAI:[31.4,30.1],KWI:[47.97,29.24],MCT:[58.28,23.6],AMM:[35.99,31.72],NW:[27.5,40.4],W:[24.2,36.6],E:[65.8,23.5],S:[38.5,9.2]};
const ROUTES=[['RUH','JED',0],['RUH','DXB',0],['RUH','DOH',0],['RUH','CAI',0],['RUH','KWI',0],['RUH','NW',0],['RUH','AMM',0],['DXB','NW',1],['DOH','NW',0],['DXB','E',1],['DXB','CAI',1],['JED','CAI',0],['MCT','DXB',0],['JED','S',0],['DOH','W',0],['KWI','NW',0],['DXB','S',1]].map((r,i)=>{const a=HUB[r[0]],b=HUB[r[1]],d=Math.hypot((b[0]-a[0])*.91,b[1]-a[1]);return {a,b,ruh:r[2],h:Math.min(3.6,d*.17),ph:(i*.37)%1,sp:.035+((i*7)%5)*.006}});
const cv=document.getElementById('map'),ctx=cv.getContext('2d'),pin=document.getElementById('pin'),stage=document.getElementById('stage');
const hero=document.getElementById('hero'),scrim=document.getElementById('scrim'),rail=document.getElementById('rail'),legend=document.getElementById('legend'),brief=document.getElementById('brief');
const caps=[...document.querySelectorAll('.cap')],railBtns=[...rail.querySelectorAll('button')];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const force=new URLSearchParams(location.search).get('p');
let W=0,H=0,dpr=1,p=0,mx=0,my=0,tmx=0,tmy=0;
function size(){dpr=Math.min(2,devicePixelRatio||1);W=pin.clientWidth;H=pin.clientHeight;cv.width=W*dpr;cv.height=H*dpr}
addEventListener('resize',size);size();
function readP(){ if(force!==null){p=+force;return} const r=stage.getBoundingClientRect();p=clamp(-r.top/(r.height-innerHeight)) }
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5}});
const KX=Math.cos(24*Math.PI/180),D=90;
let cam={lon:45,lat:24.5,S:10,tilt:0,yaw:0,ox:0,oy:0};
function proj(lon,lat,z){
const x=(lon-cam.lon)*KX,y=lat-cam.lat,cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw);
const xr=x*cy-y*sy,yr=x*sy+y*cy,ct=Math.cos(cam.tilt),st=Math.sin(cam.tilt);
const up=yr*ct+z*st,tw=z*ct-yr*st,s=D/(D-tw);
return [W/2+cam.ox+xr*s*cam.S,H/2+cam.oy-up*s*cam.S,s];
}
function path(pts,z,close){ctx.beginPath();for(let i=0;i<pts.length;i++){const q=proj(pts[i][0],pts[i][1],z);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}if(close)ctx.closePath()}
function seg(a,b){return clamp((p-a)/(b-a))}
function frame(now){
readP();
const t=reduce?0:now/1000;
mx+=(tmx-mx)*.06;my+=(tmy-my)*.06;
const small=W<720;
const tiltK=ease(seg(.10,.40)),riseK=ease(seg(.34,.50)),dropK=ease(seg(.30,.46)),gradeP=seg(.50,.64),conK=seg(.66,.80),conE=ease(conK),briefK=ease(seg(.83,.92)),day=ease(seg(.90,.99));
const Scover=Math.max(W/34,H/27)*1.04,Sfit=Math.min(W/(small?30:46),H/24);
cam.S=lerp(Scover,Sfit,tiltK)*(1+.16*conE);
cam.tilt=lerp(0,56,tiltK)*Math.PI/180+(reduce?0:my*.05);
cam.yaw=(lerp(0,-13,tiltK)+(reduce?0:mx*7+Math.sin(t/6)*1.1))*Math.PI/180;
cam.lon=lerp(lerp(small?45:40,45,tiltK),small?51:50.5,conE);cam.lat=lerp(lerp(small?27:24.5,23.5,tiltK),23,conE);
cam.ox=small?0:lerp(0,-W*.13,briefK);cam.oy=small?lerp(-H*.2,-H*.06,tiltK)-H*.07*briefK:lerp(0,H*.05,tiltK);
const bg=mix(NAVY,CREAM,day),ink=mix(CREAM,NAVY,day);
const land=mix(mix(NAVY,CREAM,.11),mix(CREAM,NAVY,.07),day),sea=mix(mix(NAVY,CREAM,.025),mix(CREAM,NAVY,.2),day),side=mix(mix(NAVY,CREAM,.05),mix(CREAM,NAVY,.34),day);
ctx.setTransform(dpr,0,0,dpr,0,0);
ctx.fillStyle=rgb(bg);ctx.fillRect(0,0,W,H);
const rect=[[B.w,B.s],[B.e,B.s],[B.e,B.n],[B.w,B.n]],T=1.1;
if(tiltK>.02){
ctx.save();ctx.shadowColor=`rgba(0,0,0,${.45*tiltK*(1-.5*day)})`;ctx.shadowBlur=60;ctx.shadowOffsetY=30;path(rect,-T,true);ctx.fillStyle=rgb(side);ctx.fill();ctx.restore();
for(let i=0;i<4;i++){const a=rect[i],b=rect[(i+1)%4],q=[proj(a[0],a[1],0),proj(b[0],b[1],0),proj(b[0],b[1],-T),proj(a[0],a[1],-T)];
ctx.beginPath();q.forEach((v,j)=>j?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.fillStyle=rgb(side);ctx.fill()}
}
path(rect,0,true);ctx.fillStyle=rgb(land);ctx.fill();
ctx.save();path(rect,0,true);ctx.clip();
ctx.fillStyle=rgb(sea);ctx.strokeStyle=rgb(ink,.34);ctx.lineWidth=1;ctx.lineJoin='round';
for(const s of SEAS){path(s,0,true);ctx.fill();ctx.stroke()}
ctx.fillStyle=rgb(land);for(const s of ISLES){path(s,0,true);ctx.fill();ctx.stroke()}
ctx.strokeStyle=rgb(ink,.07);ctx.lineWidth=1;
for(let lo=30;lo<=60;lo+=10){path([[lo,B.s],[lo,B.n]],0);ctx.stroke()}
for(let la=10;la<=40;la+=10){path([[B.w,la],[B.e,la]],0);ctx.stroke()}
ctx.strokeStyle=rgb(sea,.95);ctx.lineWidth=1.4;for(const r of RIVERS){path(r,0);ctx.stroke()}
ctx.setLineDash([5,5]);ctx.strokeStyle=rgb(GOLD,.55);ctx.lineWidth=1.2;path(LANE,0);ctx.stroke();path(LANE2,0);ctx.stroke();ctx.setLineDash([]);
if(conK>0){const pulse=reduce?.8:.6+.4*Math.sin(t*3);ctx.strokeStyle=rgb(RED,conE*pulse);ctx.lineWidth=3.2;ctx.lineCap='round';path(HOT,0);ctx.stroke();ctx.strokeStyle=rgb(RED,conE*.18);ctx.lineWidth=11;path(HOT,0);ctx.stroke();ctx.strokeStyle=rgb(AMBER,conE*.75);ctx.lineWidth=2.2;path(HOT2,0);ctx.stroke();ctx.setLineDash([2,6]);ctx.strokeStyle=rgb(GOLD,conE*.95);ctx.lineWidth=2;path(ROAD,0);ctx.stroke();ctx.setLineDash([])}
ctx.restore();
path(rect,0,true);ctx.strokeStyle=rgb(GOLD,.5*tiltK);ctx.lineWidth=1;ctx.stroke();
if(tiltK>.5&&!small){ctx.font='10px IBM Plex Mono,monospace';ctx.fillStyle=rgb(ink,.45*tiltK);ctx.textAlign='center';
for(let lo=30;lo<=60;lo+=10){const q=proj(lo,B.s,-T);ctx.fillText(lo+'°E',q[0],q[1]+14)}
ctx.textAlign='right';for(let la=10;la<=40;la+=10){const q=proj(B.w,la,0);ctx.fillText(la+'°N',q[0]-8,q[1]+3)}}
const labA=1-.75*conE;
ctx.textAlign='center';ctx.font='italic '+(small?13:15)+'px Playfair Display,Georgia,serif';ctx.fillStyle=rgb(ink,.42*labA);
for(const w of WATERS){if(small&&(w[0]==='Arabian Sea'||w[0]==='Gulf of Aden'))continue;const q=proj(w[1],w[2],0);ctx.fillText(w[0],q[0],q[1])}
ctx.font='11px IBM Plex Sans,Arial,sans-serif';ctx.textAlign='left';
for(const c of CITIES){const q=proj(c[1],c[2],0);ctx.fillStyle=rgb(ink,.55*labA);ctx.beginPath();ctx.arc(q[0],q[1],1.6,0,6.3);ctx.fill();if(c[3]&&!small){ctx.fillStyle=rgb(ink,.6*labA);ctx.textAlign=c[3]===2?'right':'left';ctx.fillText(c[0],q[0]+(c[3]===2?-6:6),q[1]+4);ctx.textAlign='left'}}
for(const c of CHOKE){const q=proj(c[1],c[2],0),r=5;ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(Math.PI/4);ctx.fillStyle=rgb(GOLD);ctx.fillRect(-r/2,-r/2,r,r);ctx.strokeStyle=rgb(GOLD,.5);ctx.strokeRect(-r,-r,r*2,r*2);ctx.restore();
ctx.font='600 '+(small?10:11)+'px IBM Plex Mono,monospace';ctx.fillStyle=rgb(day>.5?[110,88,28]:GOLD);ctx.textAlign='left';ctx.fillText(c[0].toUpperCase(),q[0]+11,q[1]-8)}
{const base=.12+.3*tiltK;
for(const r of ROUTES){const hot=r.ruh?conE:0,col=mix(ink,GOLD,hot),al=r.ruh?base+.55*conE:base*(1-.45*conE);
ctx.strokeStyle=rgb(col,al);ctx.lineWidth=1+.6*hot;ctx.beginPath();
for(let i=0;i<=22;i++){const u=i/22,q=proj(lerp(r.a[0],r.b[0],u),lerp(r.a[1],r.b[1],u),r.h*Math.sin(Math.PI*u)*tiltK);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}
ctx.stroke();
if(!reduce&&tiltK>.3){const n=hot>.5?3:1;for(let j=0;j<n;j++){const u=(t*r.sp*(1+hot)+r.ph+j/n)%1,q=proj(lerp(r.a[0],r.b[0],u),lerp(r.a[1],r.b[1],u),r.h*Math.sin(Math.PI*u)*tiltK);ctx.fillStyle=rgb(col,Math.min(1,al+.4));ctx.beginPath();ctx.arc(q[0],q[1],(1.8+hot)*q[2],0,6.3);ctx.fill()}}}
for(const k in HUB){if(k.length<3)continue;const q=proj(HUB[k][0],HUB[k][1],0),hot=k==='DXB'?conE:0;ctx.strokeStyle=rgb(mix(ink,GOLD,hot),.5*tiltK+.5*hot);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(q[0]-4,q[1]);ctx.lineTo(q[0]+4,q[1]);ctx.moveTo(q[0],q[1]-4);ctx.lineTo(q[0],q[1]+4);ctx.stroke();
if(hot>0){ctx.strokeStyle=rgb(GOLD,.5*hot);ctx.beginPath();ctx.arc(q[0],q[1],9+(reduce?0:3*Math.sin(t*2.4)),0,6.3);ctx.stroke()}}
if(conE>.05&&!small){ctx.font='600 10px IBM Plex Mono,monospace';ctx.textAlign='left';const a=proj(59.4,28.4,0),b=proj(60.8,21.2,0),c=proj(47.6,23.0,0);const gd=day>.5?[110,88,28]:GOLD;ctx.fillStyle=rgb(gd,conE);ctx.fillText('AIR FREIGHT',a[0],a[1]);ctx.fillText('ROAD',c[0],c[1]);ctx.fillStyle=rgb(RED,conE);ctx.fillText('SEA LANE',b[0],b[1])}
}
const Hh=2.8,list=[];
for(const s of SIG){
if(!s.keep){const a=(1-dropK)*(reduce?.5:.25+.5*(.5+.5*Math.sin(t*s.f+s.ph)));if(a<.02)continue;const q=proj(s.lon,s.lat,0);ctx.fillStyle=rgb(ink,a);ctx.beginPath();ctx.arc(q[0],q[1],1.5*q[2],0,6.3);ctx.fill();continue}
const z=Hh*riseK+(s.cluster?1.9*conE:0)+(reduce?0:.12*Math.sin(t*1.3+s.ph)*riseK);
list.push({s,z,q:proj(s.lon,s.lat,z),g:proj(s.lon,s.lat,0)});
}
list.sort((a,b)=>a.q[2]-b.q[2]);
for(const o of list){const dim=o.s.cluster?1:1-.6*conE;
if(riseK>.02){ctx.fillStyle=`rgba(0,0,0,${.28*riseK*(1-.6*day)})`;ctx.beginPath();ctx.ellipse(o.g[0],o.g[1],4.5*o.g[2],4.5*o.g[2]*Math.cos(cam.tilt),0,0,6.3);ctx.fill();
ctx.strokeStyle=rgb(ink,.22*dim);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(o.g[0],o.g[1]);ctx.lineTo(o.q[0],o.q[1]);ctx.stroke()}
}
if(conK>0){for(const G of [GB,GA]){const clus=G.c,cen=G.cen,n=clus.length,zc=Hh+1.9*conE,c0=proj(cen.lon,cen.lat,zc);ctx.strokeStyle=rgb(GOLD,.75);ctx.lineWidth=1.2;
for(let i=0;i<n;i++){const k=clamp(conK*n*1.15-i);if(k<=0)continue;const a=proj(clus[i].lon,clus[i].lat,zc),b=proj(clus[(i+1)%n].lon,clus[(i+1)%n].lat,zc);
ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(lerp(a[0],b[0],k),lerp(a[1],b[1],k));ctx.stroke();
ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(lerp(a[0],c0[0],k),lerp(a[1],c0[1],k));ctx.stroke();ctx.globalAlpha=1}
ctx.fillStyle=rgb(GOLD,conE);ctx.beginPath();ctx.arc(c0[0],c0[1],4.5,0,6.3);ctx.fill();
ctx.strokeStyle=rgb(GOLD,.35*conE);ctx.beginPath();ctx.arc(c0[0],c0[1],10+(reduce?0:3*Math.sin(t*2)),0,6.3);ctx.stroke();
if(G===GA){const o=proj(GB.cen.lon,GB.cen.lat,zc);ctx.strokeStyle=rgb(GOLD,.5*ease(seg(.74,.8)));ctx.setLineDash([2,5]);ctx.beginPath();ctx.moveTo(c0[0],c0[1]);ctx.lineTo(o[0],o[1]);ctx.stroke();ctx.setLineDash([])}
if(G===GA&&briefK>0){const r=brief.getBoundingClientRect(),pr=pin.getBoundingClientRect();const tx=small?r.left-pr.left+40:r.left-pr.left,ty=small?r.top-pr.top:r.top-pr.top+r.height*.5;
const ex=lerp(c0[0],tx,briefK),ey=lerp(c0[1],ty,briefK);ctx.strokeStyle=rgb(GOLD,.9);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(c0[0],c0[1]);
if(small)ctx.lineTo(ex,ey);else ctx.bezierCurveTo(lerp(c0[0],ex,.5),c0[1],lerp(c0[0],ex,.5),ey,ex,ey);ctx.stroke();ctx.fillStyle=rgb(GOLD);ctx.beginPath();ctx.arc(ex,ey,3,0,6.3);ctx.fill()}
}}
for(const o of list){const s=o.s,dim=s.cluster?1:1-.6*conE,r=(small?3.4:4.2)*o.q[2],k=clamp((gradeP-s.ord*.8)/.2);
const x=o.q[0],y=o.q[1];
if(k<=0){ctx.fillStyle=rgb(ink,.9*dim);ctx.beginPath();ctx.arc(x,y,r*.62,0,6.3);ctx.fill();continue}
if(k<1){ctx.strokeStyle=rgb(GOLD,(1-k)*.8);ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r+14*k,0,6.3);ctx.stroke()}
ctx.globalAlpha=dim;ctx.fillStyle=rgb(bg);ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill();
if(s.grade===3){ctx.fillStyle=rgb(GOLD);ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill();ctx.strokeStyle=rgb(GOLD,.35);ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+2.5,0,6.3);ctx.stroke()}
else if(s.grade===2){ctx.strokeStyle=rgb(GOLD);ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.stroke();ctx.fillStyle=rgb(GOLD);ctx.beginPath();ctx.arc(x,y,r*.38,0,6.3);ctx.fill()}
else{ctx.strokeStyle=rgb(ink);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.stroke()}
ctx.globalAlpha=1;
}
const hk=1-seg(.05,.12);
if(hk<1){const sk=1-hk,g=small?ctx.createLinearGradient(0,H,0,H*.5):ctx.createRadialGradient(0,H,0,0,H,Math.max(W*.5,560));
g.addColorStop(0,rgb(bg,.95*sk));g.addColorStop(.55,rgb(bg,.72*sk));g.addColorStop(1,rgb(bg,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
hero.style.opacity=hk;hero.style.pointerEvents=hk>.5?'auto':'none';hero.style.visibility=hk<=0?'hidden':'visible';scrim.style.opacity=hk;
rail.classList.toggle('on',p>.12);
let act=-1;caps.forEach((c,i)=>{const on=p>=+c.dataset.a&&p<+c.dataset.b;c.classList.toggle('on',on);if(on)act=i});
railBtns.forEach((b,i)=>b.classList.toggle('on',i===act));
legend.classList.toggle('on',p>.5&&p<.82);
brief.style.opacity=briefK;brief.style.transform=small?`translateY(${(1-briefK)*30}px)`:`translateY(calc(-50% + ${(1-briefK)*36}px))`;
const isDay=day>.5;pin.classList.toggle('day',isDay);document.body.classList.toggle('day',isDay||p>=1);
requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
let playing=0;
function goTo(pp){const top=stage.getBoundingClientRect().top+scrollY;scrollTo({top:top+pp*(stage.offsetHeight-innerHeight),behavior:reduce?'auto':'smooth'})}
railBtns.forEach(b=>b.addEventListener('click',()=>{playing=0;goTo(+b.dataset.p)}));
document.getElementById('play').addEventListener('click',()=>{
const top=stage.getBoundingClientRect().top+scrollY,end=top+.955*(stage.offsetHeight-innerHeight),start=scrollY,t0=performance.now(),dur=17000;playing=1;
(function step(n){if(!playing)return;const k=clamp((n-t0)/dur);scrollTo(0,lerp(start,end,k));if(k<1)requestAnimationFrame(step);else playing=0})(t0);
});
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>{playing=0},{passive:true}));
document.querySelectorAll('.tilt').forEach(el=>{
el.addEventListener('pointermove',e=>{if(reduce||e.pointerType!=='mouse')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${x*7}deg) rotateX(${-y*7}deg) translateZ(10px)`});
el.addEventListener('pointerleave',()=>{el.style.transform=''});
});
const medal=document.getElementById('medal');
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=medal.getBoundingClientRect();medal.style.setProperty('--lx',clamp((e.clientX-r.left)/r.width,-.2,1.2)*100+'%');medal.style.setProperty('--ly',clamp((e.clientY-r.top)/r.height,-.2,1.2)*100+'%')});
})();
