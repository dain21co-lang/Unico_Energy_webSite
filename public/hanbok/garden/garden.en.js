import {landscape} from './meadow.js';
const get=k=>document.getElementById(k+'44'),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const seasons=['Spring','Summer','Autumn','Winter'],names=['Spring','Summer','Autumn','Winter'];
const lines=['Where the ice melted, she came.','Counting fireflies, we forgot the night.','A photo was waiting in the leaves.','Even on a frozen night, the flowers opened.'];
function load(src){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})}
const defaults=()=>({yaw:0,tilt:0,zoom:1,pan:0});
export async function mount({works,watch,reduced,wind,sound,context}){
 const canvas=get('glade'), d=get('garden'),status=get('gardenStatus'),photo=get('photo'),tip=get('tip'),pointer=new Map();
 const months=[...get('months').querySelectorAll('button')];
 const films=[[4,3,8,7],[3,9,4,7],[6,3,7,5],[8,9,5,4]];
 const model={camera:defaults(),brush:{x:0,y:0,life:0},season:3,night:true,wind:1,reduced,films};
 const cam=model.camera,target=defaults(),brush=model.brush;
 const [bg,flowers,print]=await Promise.all([load('./garden/field46.webp'),load('./garden/blooms.webp'),load(works[6].poster)]);
 const field=landscape(canvas,bg,flowers,print,model);
 let running=false,inside=false,clock=0,last=0,raf=0,still=0,tap=null,pinch=null,soundTimer,tipTimer,snapURL='',lastTitle='',shot=0;
 function tone(hz,delay=0,len=1.3,gain=.03,to=hz){
   const a=context();if(!wind()||!a||!running||!inside||!photo.hidden)return;
   try{
     const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay;
     o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(to,t+len*.76);
     g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(gain,t+Math.min(.04,len*.2));g.gain.exponentialRampToValueAtTime(.00001,t+len);
     o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+len+.01)
   }catch{}
 }
 function chime(){
   const hz=[523.25,392,440,659.26][model.season];tone(hz,0,1.45);tone(hz*1.5,.13,1.86,.018);tone(hz*2,.33,2.2,.01)
 }
 function nature(){
   clearTimeout(soundTimer);if(!running||!inside||!wind()||!photo.hidden)return;
   const n=model.season;
   if(n===0&&!model.night){tone(1940,0,.24,.008,3210);tone(2510,.29,.15,.006,2050)}
   else if(n===1&&model.night){for(let i=0;i<4;i++)tone(2920,i*.097,.081,.003,3210)}
   else tone([1047,784,660,1318][n],0,1.8,.006);
   soundTimer=setTimeout(nature,4600+Math.random()*4500)
 }
 function showTip(text,ms=3150){
   clearTimeout(tipTimer);tip.style.opacity=1;tip.textContent=text;
   tipTimer=setTimeout(()=>{tip.style.opacity=0},ms)
 }
 function updateUI(){
   const s=model.season;
   get('seasonName').textContent=seasons[s];get('seasonPoem').textContent=lines[s];
   get('night').setAttribute('aria-pressed',model.night);get('night').title=model.night?'To day':'To night';
   get('sound').setAttribute('aria-pressed',wind());
   get('gust').dataset.mode=model.wind;get('gust').title=['Still','Breeze','Strong wind'][model.wind];
   months.forEach((b,i)=>b.setAttribute('aria-pressed',i===s));
   get('flowerKeys').replaceChildren(...films[s].map((n,i)=>{
     const b=document.createElement('button');b.textContent=works[n].name+' · Watch';b.onclick=()=>see(n);return b
   }));
 }
 function see(n){
   if(!inside||!running||!photo.hidden||n==null)return;
   resetDrag();watch(n)
 }
 function adjust(){
   if(!inside)return;
   const m=model.igloo;
   get('hearth').style.left=m.x+'px';get('hearth').style.top=m.y+'px';
   get('hearth').hidden=cam.zoom>1.45;
   const zoomed=target.zoom>1.04;d.classList.toggle('zoom44',zoomed);
   get('lens').setAttribute('aria-pressed',zoomed);get('lens').setAttribute('aria-label',zoomed?'Original size':'Zoom')
 }
 function redraw(){if(!running||!photo.hidden)return;field.render(clock,0);adjust()}
 function frame(now){
   raf=0;if(!running||!photo.hidden)return;
   if(now-last<(inside?31:59)&&last){raf=requestAnimationFrame(frame);return}
   const dt=last?Math.min(.064,(now-last)*.001):.016;last=now;
   if(!reduced)clock+=dt;
   brush.life=Math.max(0,brush.life-dt*1.45);
   for(const k in cam)cam[k]+=(target[k]-cam[k])*(reduced?1:1-Math.exp(-dt*11));
   field.render(clock,dt);adjust();
   if(!reduced||pointer.size||still>now)raf=requestAnimationFrame(frame)
 }
 function kick(){still=performance.now()+360;if(!raf&&running&&photo.hidden)raf=requestAnimationFrame(frame)}
 function fit(){if(!running)return;field.resize();redraw();kick()}
 function resetDrag(){pointer.clear();pinch=tap=null;brush.life=0;canvas.style.cursor=''}
 function moveBrush(x,y){if(reduced)return;brush.x=x;brush.y=y;brush.life=1}
 const distance=()=>{const [a,b]=[...pointer.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.onpointerdown=e=>{
   if(!inside||!running||!photo.hidden)return;
   e.preventDefault();canvas.setPointerCapture(e.pointerId);
   const x=e.clientX,y=e.clientY;pointer.set(e.pointerId,{x,y});
   tap=pointer.size===1?{x,y,t:performance.now()}:null;
   if(pointer.size===2)pinch={gap:Math.max(2,distance()),z:cam.zoom};
   canvas.style.cursor='grabbing';kick()
 };
 canvas.onpointermove=e=>{
   if(!inside||!running)return;const x=e.clientX,y=e.clientY;
   const q=pointer.get(e.pointerId);moveBrush(x,y);
   if(!q){
     if(e.pointerType==='mouse'){
       const n=field.pick(x,y);canvas.style.cursor=n==null?'grab':'pointer';
       const title=n==null?'':works[n].name;if(title&&title!==lastTitle)showTip(title+' · Watch',2200);lastTitle=title
     }
     return
   }
   const dx=x-q.x,dy=y-q.y;q.x=x;q.y=y;
   if(tap&&Math.hypot(x-tap.x,y-tap.y)>7)tap=null;
   if(pointer.size>=2&&pinch)target.zoom=clamp(pinch.z*distance()/pinch.gap,1,3.4);
   else if(!tap){
     target.yaw=clamp(target.yaw+dx/(canvas.clientHeight*.57*cam.zoom),-.94,.94);
     target.tilt=clamp(target.tilt+dy/canvas.clientHeight,-.126*target.zoom,.113*target.zoom);
     target.pan=clamp(target.pan+dx/canvas.clientWidth*.43,-.58,.58)
   }
   kick()
 };
 canvas.onpointerup=e=>{
   if(!pointer.delete(e.pointerId))return;
   const open=tap&&performance.now()-tap.t<720;tap=null;
   if(pointer.size<2)pinch=null;
   if(!pointer.size)canvas.style.cursor='';
   if(open){
     const work=field.pick(e.clientX,e.clientY);
     if(work!=null)see(work);
     else {moveBrush(e.clientX,e.clientY);showTip('Tap a flower or the igloo to open a film',2600)}
   }
 };
 canvas.onpointercancel=resetDrag;canvas.onlostpointercapture=e=>{if(pointer.has(e.pointerId))resetDrag()};
 canvas.addEventListener('wheel',e=>{e.preventDefault();target.zoom=clamp(target.zoom*Math.exp(-e.deltaY*.0015),1,3.4);kick()},{passive:false});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 function change(s){
   if(s===model.season){Object.assign(target,defaults());showTip('Back to the first view');kick();return}
   field.oldView();model.season=s;model.night=s===1||s===3;
   Object.assign(target,defaults());updateUI();kick();chime();nature();
   showTip(['Tap a petal to open a film','Move your finger through the fireflies','Tap the photo in the flowers','Tap the light in the igloo'][s],3900)
 }
 months.forEach((b,i)=>b.onclick=()=>change(i));
 get('night').onclick=()=>{field.oldView();model.night=!model.night;updateUI();kick();chime();nature();showTip(model.night?'Moonrise':'Sunlight',1800)};
 get('sound').onclick=()=>{sound(!wind());updateUI();chime();nature();showTip(wind()?'Garden sound on':'Garden sound off',1800)};
 get('gust').onclick=()=>{model.wind=(model.wind+1)%3;updateUI();kick();showTip(get('gust').title,1800)};
 get('lens').onclick=()=>{if(target.zoom>1.04)Object.assign(target,defaults());else target.zoom=1.88;kick();showTip(target.zoom>1?'Pinch to zoom':'Back to the first view',2200)};
 get('hearth').onclick=()=>see(7);
 function dismiss(){
   if(photo.hidden)return;
   ++shot;get('save').removeAttribute('href');photo.hidden=true;get('meadow').inert=false;d.querySelector('.g44-panel').inert=false;
   if(snapURL)URL.revokeObjectURL(snapURL);snapURL='';photo.querySelector('img').removeAttribute('src');
   if(inside)get('capture').focus({preventScroll:true});
   kick();nature()
 }
 get('capture').onclick=()=>{
   if(!inside||!running)return;
   const pending=++shot;photo.hidden=false;clearTimeout(soundTimer);
   d.querySelector('.g44-panel').inert=true;get('meadow').inert=true;get('discard').focus({preventScroll:true});
   canvas.toBlob(blob=>{
     if(pending!==shot||photo.hidden||!d.open)return;
     if(!blob){dismiss();showTip('Please take the photo again');return}
     snapURL=URL.createObjectURL(blob);photo.querySelector('img').src=snapURL;
     get('save').download='Hanbok-Garden-'+names[model.season]+'-'+(model.night?'Night':'Day')+'.jpg';get('save').href=snapURL
   },'image/jpeg',.96)
 };
 get('discard').onclick=dismiss;
 d.addEventListener('cancel',e=>{if(!photo.hidden){e.preventDefault();dismiss()}});
 d.addEventListener('keydown',e=>{
   if(!inside||!running||!photo.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();change((model.season+(e.key==='ArrowRight'?1:3))%4);months[model.season].focus()
   }
   if(e.key==='-'||e.key==='+'){target.zoom=clamp(target.zoom+(e.key==='+'?.2:-.2),1,3.4);kick()}
 });
 const observer=new ResizeObserver(fit);observer.observe(canvas);
 updateUI();status.hidden=true;
 function set(active,immersive,audio){
   get('sound').setAttribute('aria-pressed',audio);
   if(running===active&&inside===immersive)return;
   const entering=immersive&&!inside;running=active;inside=immersive;last=0;resetDrag();
   cancelAnimationFrame(raf);raf=0;
   if(!running){clearTimeout(soundTimer);if(!inside)field.release();return}
   if(entering)showTip('Tap a flower or the igloo to open a film',5600);
   nature();fit()
 }
 return {set,reset(){dismiss();resetDrag();clearTimeout(tipTimer);Object.assign(cam,defaults());Object.assign(target,defaults());kick()}}
}

