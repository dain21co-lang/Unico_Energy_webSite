import {projector} from './lens.js';
const id=k=>document.getElementById(k+'45'),len=43,clamp=v=>Math.min(len,Math.max(0,v));
const scenes=[[0,'거울 속의 나'],[4.6,'눈동자'],[10.9,'겨울 도시'],[16.4,'얼음 음반가게'],[22.9,'독백'],[28.8,'막내가 돌아왔다'],[33.4,'눈송이'],[40.1,'처음으로']];
export async function connect({wind,url,reduced,finish}){
 const box=id('infinite'),screen=id('zoom'),p=await projector(screen),play=id('play'),seek=id('seek'),tip=id('tip'),repeat=id('repeat'),sound=id('sound'),text=id('line'),track=new Audio();
 track.preload='none';
 let t=0,raf=0,last=0,active=false,playing=false,scrub=false,enabled=false,loop=false,timer,token=0,cycle=false;
 const touches=new Map();let gesture=null;
 function prompt(s,ms=2750){
  clearTimeout(timer);tip.textContent=s;tip.style.opacity=1;
  timer=setTimeout(()=>{tip.style.opacity=0},ms)
 }
 function audio(){
   const session=++token;
   sound.setAttribute('aria-pressed',enabled);
   if(!active||!enabled||!playing||document.hidden||scrub){track.pause();return}
   if(!track.getAttribute('src'))track.src=url;
   track.volume=Math.max(0,Math.min(.56,(len-t)*.27));
   if(Math.abs(track.currentTime-t)>.22)try{track.currentTime=t}catch{}
   track.play().catch(()=>{
    if(token!==session||!active)return;
    enabled=false;sound.setAttribute('aria-pressed','false');prompt('음악을 들으려면 소리 버튼을 눌러 주세요')
   })
 }
 function display(){
  const name=scenes.filter(s=>s[0]<=t).at(-1)[1];
  if(id('name').textContent!==name)id('name').textContent=name;
  const stamp='00:'+String(Math.floor(t)).padStart(2,'0');
  if(id('time').textContent!==stamp){id('time').textContent=stamp;seek.setAttribute('aria-valuetext',name+' '+stamp)}
  seek.value=t;seek.style.setProperty('--pos',t/len*100+'%');
  text.style.opacity=Math.min(1,Math.max(0,(t-35.45)/1.18),Math.max(0,(40.9-t)/.8));
  box.classList.toggle('quiet45',playing&&!scrub&&t>35.9);
  p.render(t);screen.style.opacity=cycle?Math.min(1,.12+t*1.25):1;
  if(enabled)track.volume=Math.max(0,Math.min(.56,(len-t)*.27))
 }
 function draw(now){
  raf=0;if(!active||document.hidden)return;
  const dt=last?Math.max(0,now-last)/1000:0;last=now;
  if(playing&&!scrub){
   t+=Math.min(.16,dt);
   if(t>=len){
    if(!loop){finish();return}
    t=0;cycle=true;audio()
   }
   if(enabled&&track.readyState>=2&&!track.seeking&&!track.paused&&Math.abs(t-track.currentTime)>.48)track.currentTime=t;
  }
  display();if(playing&&!scrub)kick()
 }
 function kick(){if(active&&!document.hidden&&!raf)raf=requestAnimationFrame(draw)}
 function toggle(v){
  playing=v;last=0;const label=v?'일시정지':'재생';play.setAttribute('aria-label',label);play.title=label;
  play.setAttribute('aria-pressed',!v);audio();kick()
 }
 function at(v){cycle=false;t=clamp(v);kick()}
 function startScrub(){if(scrub)return;scrub=true;audio();tip.style.opacity=0}
 function endScrub(){if(!scrub)return;scrub=false;last=0;audio();kick()}
 play.onclick=()=>toggle(!playing);
 sound.onclick=()=>{enabled=!enabled;audio();prompt(enabled?'〈독백〉 음악 켜짐':'음악 꺼짐')};
 repeat.onclick=()=>{loop=!loop;repeat.setAttribute('aria-pressed',loop);prompt(loop?'무한 반복 켜짐':'끝나면 첫 화면으로 돌아갑니다')};
 seek.onpointerdown=e=>{seek.setPointerCapture(e.pointerId);startScrub()};
 seek.oninput=()=>{at(+seek.value);if(!scrub)audio()};
 seek.onpointerup=seek.onpointercancel=seek.onlostpointercapture=endScrub;
 const gap=()=>{const [a,b]=[...touches.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 screen.onpointerdown=e=>{
   if(!active||e.button!==0)return;
   e.preventDefault();screen.setPointerCapture(e.pointerId);
   touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(touches.size===1)gesture={x:e.clientX,y:e.clientY,t,drag:false};
   if(touches.size===2){startScrub();gesture={gap:Math.max(1,gap()),drag:true,t}}
 };
 screen.onpointermove=e=>{
   const pt=touches.get(e.pointerId);if(!pt||!gesture)return;
   pt.x=e.clientX;pt.y=e.clientY;
   if(touches.size===2&&gesture.gap){at(gesture.t+Math.log2(Math.max(1,gap())/gesture.gap)*5.5);return}
   if(touches.size!==1||gesture.gap)return;
   const dx=pt.x-gesture.x,dy=gesture.y-pt.y;
   if(!gesture.drag&&Math.hypot(dx,dy)>7){gesture.drag=true;gesture.horizontal=Math.abs(dx)>Math.abs(dy);startScrub()}
   if(gesture.drag)at(gesture.t+16*(gesture.horizontal?dx/screen.clientWidth:dy/screen.clientHeight))
 };
 function up(e){
   if(!touches.delete(e.pointerId)||touches.size)return;
   const tap=gesture&&!gesture.drag&&e.type==='pointerup';gesture=null;
   endScrub();if(tap)toggle(!playing)
 }
 screen.onpointerup=screen.onpointercancel=screen.onlostpointercapture=up;
 screen.addEventListener('wheel',e=>{e.preventDefault();at(t+e.deltaY*.009);audio()},{passive:false});
 box.addEventListener('keydown',e=>{
   if(!active||e.target===seek||e.metaKey||e.altKey||e.ctrlKey)return;
   if(e.code==='Space'&&e.target!==sound&&e.target!==repeat){e.preventDefault();toggle(!playing);return}
   const dest={Home:0,End:41,ArrowLeft:t-1,ArrowDown:t-1,ArrowUp:t+1,ArrowRight:t+1}[e.key];
   if(dest!==undefined){e.preventDefault();at(dest);audio()}
 });
 function fit(){if(!active)return;p.resize();kick()}
 new ResizeObserver(fit).observe(screen);
 document.addEventListener('visibilitychange',()=>{
  if(!active)return;last=0;
  if(document.hidden){cancelAnimationFrame(raf);raf=0;touches.clear();gesture=null;scrub=false}else fit();
  audio()
 });
 return {
   open(){
    active=true;cycle=false;enabled=wind();t=0;scrub=false;loop=false;
    repeat.setAttribute('aria-pressed','false');fit();toggle(!reduced);display();
    prompt(reduced?'재생을 누르거나 위로 밀어 보세요':'위아래로 밀어 장면을 오가세요',3900)
   },
   close(){
    active=playing=scrub=false;clearTimeout(timer);cancelAnimationFrame(raf);raf=0;touches.clear();gesture=null;
    audio();if(track.getAttribute('src')){track.removeAttribute('src');track.load()}
    box.classList.remove('quiet45');p.release();text.style.opacity=0
   }
 }
}
