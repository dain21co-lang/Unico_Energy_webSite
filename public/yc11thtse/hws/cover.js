/* JUNK cover player, snow layers and the walking polar bear family. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),mainLoop=$('mainLoop'),viewer=$('viewer');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const blocked=()=>document.hidden||viewer.open;
const pi=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),rnd=i=>{let n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
let active=0,windOn=false,ctx,W,H,needsPaint=true,last=0,raf=0;
let bearCv=null;const BEAR={SW:300,SH:114,NF:37,NC:10};
function snowLayer(t,n,seed,size,speed,alpha,sway){const tt=reduced?0:t*.001;for(let i=0;i<n;i++){const a=rnd(i+seed),b=rnd(i+seed+500),c=rnd(i+seed+900);const y=((b+tt*speed*(.6+c*.8))%1)*(H+40)-20;const x=(((a+tt*speed*.4*(.5+c)+Math.sin(tt*(.4+c)+i)*sway/W)%1)+1)%1*(W+40)-20;ctx.globalAlpha=alpha*(.45+a*.55);const rr=size*(.55+c*.9);if(size<2.2)ctx.fillRect(x-rr,y-rr,rr*1.8,rr*1.8);else{ctx.beginPath();ctx.arc(x,y,rr,0,2*pi);ctx.fill()}}ctx.globalAlpha=1}
const WALK="./media/b87eb1d45dee29d1.webp";
let coverHeld=reduced,coverToken=0;
function coverVisible(){return active===0&&!coverHeld&&!blocked()}
function syncLoop(){
 const token=++coverToken;
 if(!coverVisible()){mainLoop.autoplay=false;mainLoop.pause();return}
 mainLoop.muted=!windOn;
 if(mainLoop.error){mainLoop.dispatchEvent(new Event('coverresume'));return}
 
 if(!mainLoop.paused)return;
 const retry=()=>{if(token===coverToken&&coverVisible()&&mainLoop.paused)$('loopNotice').hidden=false};
 mainLoop.play().catch(e=>{
  if(token!==coverToken||!coverVisible())return;
  if(e.name==='NotAllowedError'&&!mainLoop.muted){setSound(false);return}
  retry()
 })
}
function tapCover(){
 if(active!==0||blocked())return;
 coverHeld=!mainLoop.paused;
 $('loopNotice').hidden=!coverHeld;
 syncLoop()
}
function initLoop(){
 mainLoop.defaultMuted=true;mainLoop.muted=true;mainLoop.loop=true;mainLoop.playsInline=true;
 mainLoop.addEventListener('playing',()=>{
  if(!coverVisible()){mainLoop.pause();return}
  $('loopNotice').hidden=true
 });
 // If a WebKit decoder stalls when a local MP4 loops, reopen the same cached stream.
 let retryStart=0,lastReload=-Infinity;
 function reopenCover(){
   if(!coverVisible()||performance.now()-lastReload<4500)return;
   lastReload=performance.now();
   mainLoop.load();
   syncLoop()
 }
 function checkRestart(){
   clearTimeout(retryStart);
   if(mainLoop.currentTime>.1||!mainLoop.loop)return;
   retryStart=setTimeout(()=>{
     if(!mainLoop.paused&&mainLoop.seeking&&mainLoop.currentTime<=.1)reopenCover()
   },1300)
 }
 mainLoop.addEventListener('error',reopenCover);
 mainLoop.addEventListener('coverresume',()=>setTimeout(reopenCover,0));
 mainLoop.addEventListener('seeking',checkRestart);
 mainLoop.addEventListener('play',()=>{if(mainLoop.seeking)checkRestart()});
 mainLoop.addEventListener('ended',()=>{if(coverVisible()){mainLoop.currentTime=0;syncLoop()}});
 $('cover').addEventListener('click',e=>{if(!e.target.closest('button,a,label,input'))tapCover()});
 addEventListener('pagehide',()=>{coverToken++;mainLoop.pause()});
}


function sceneCanvas(c){
 ctx=c.getContext('2d');W=c.clientWidth;H=c.clientHeight;
 const r=Math.min(devicePixelRatio||1,1.85,Math.sqrt(2300000/Math.max(W*H,1)));
 if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}
 ctx.setTransform(r,0,0,r,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H)
}

function snow(t,f=1){
 ctx.save();ctx.fillStyle='#d8f5ff';const num=cl(W/600,.76,2.5);
 snowLayer(t,Math.round(num*118),30,.82,.026,.75*f,9);
 snowLayer(t,Math.round(num*27),196,1.62,.052,.64*f,23);
 snowLayer(t,Math.round(num*9),802,3.6,.084,.30*f,44);ctx.restore()
}
function glint(x,y,r,k){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=cl(k);ctx.fillStyle='#dcfaff';ctx.beginPath();ctx.moveTo(-r,0);ctx.quadraticCurveTo(0,-.3,0,-r*1.5);ctx.quadraticCurveTo(.6,0,r,0);ctx.quadraticCurveTo(.1,.2,0,r*1.5);ctx.quadraticCurveTo(-.3,0,-r,0);ctx.fill();ctx.restore()
}
function bear(c,t,x,y,w){
 if(!bearCv)return;let f=reduced?14:Math.floor(t*.017)%37;const h=w*114/300;
 c.drawImage(bearCv,f%10*300,Math.floor(f/10)*114,300,114,x-w/2,y-h,w,h);
}
function cover(t){
 sceneCanvas($('flakes'));snow(t,.88);
 for(let i=0;i<13;i++){let a=(t*.0015+i*7.8);glint(W*rnd(i+990),H*rnd(i+11),2+5*rnd(i*21),.7*Math.pow(Math.max(0,Math.sin(a)),7))}
 const c=$('walk').getContext('2d');c.clearRect(0,0,300,112);bear(c,t,151,112,288)
}
function initMotion(){
 const b=new Image();b.onload=()=>{const src=document.createElement('canvas');src.width=b.naturalWidth;src.height=b.naturalHeight;const c=src.getContext('2d');c.drawImage(b,0,0);const d=c.getImageData(0,0,src.width,src.height),q=d.data;for(let i=0;i<q.length;i+=4){const L=q[i]/255;q[i]=139+116*L;q[i+1]=183+72*L;q[i+2]=217+38*L;q[i+3]=L<.07?0:Math.min(255,(L-.07)*1480)}c.putImageData(d,0,0);bearCv=src;draw()};b.src=WALK;

}
function labels(){
 const ko=document.documentElement.lang==='ko',paused=coverHeld||mainLoop.paused;
 $('soundLabel').textContent=windOn?(ko?'소리 켜짐':'SOUND ON'):(ko?'소리 꺼짐':'SOUND OFF');
 $('sound').setAttribute('aria-label',windOn?(ko?'소리 끄기':'Mute'):(ko?'소리 켜기':'Enable sound'));
 $('sound').setAttribute('aria-pressed',String(windOn));
 $('hold').setAttribute('aria-label',paused?(ko?'영상 재생':'Play'):(ko?'영상 정지':'Pause'));
 $('hold').querySelector('use').setAttribute('href',(atGB?location.pathname+location.search:'')+(paused?'#play':'#pause'));
 $('loopNotice').setAttribute('aria-label',ko?'영상 재생':'Play');
 $('walklink').setAttribute('aria-label',ko?'살아 움직이는 가족사진':'Living family portrait');
}
function setSound(v){
 windOn=v;mainLoop.muted=!v;
 if(v&&coverHeld){coverHeld=false;$('loopNotice').hidden=true}
 labels();syncLoop()
}
function frame(t){
 raf=0;if(blocked()||active!==0)return;
 if(t-last>33||needsPaint){cover(reduced?0:t);last=t;needsPaint=false}
 if(!reduced&&!coverHeld)raf=requestAnimationFrame(frame)
}
function draw(){needsPaint=true;if(!raf)raf=requestAnimationFrame(frame)}
function sync(){syncLoop();draw();labels()}
$('sound').onclick=()=>setSound(!windOn);
$('hold').onclick=$('loopNotice').onclick=()=>{tapCover();labels();draw()};
mainLoop.addEventListener('playing',()=>{labels();draw()});
mainLoop.addEventListener('pause',labels);
document.addEventListener('visibilitychange',sync);
document.addEventListener('hws-language',labels);
window.addEventListener('pageshow',sync);window.addEventListener('resize',draw);
viewer.addEventListener('close',sync);
new MutationObserver(sync).observe(viewer,{attributes:true,attributeFilter:['open']});
new IntersectionObserver(entries=>{active=entries[0].intersectionRatio>.12?0:1;sync()},{threshold:[0,.12,.5]}).observe($('cover'));
initMotion();initLoop();$('loopNotice').hidden=!coverHeld;sync();
})();
