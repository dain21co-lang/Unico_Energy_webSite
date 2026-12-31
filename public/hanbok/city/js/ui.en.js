import {createTown} from './town.en.js';
import {projectsFor} from './routes.js';
const el=id=>document.getElementById(id+'43');
const num=i=>String(i+1).padStart(2,'0');
export async function start(rows,orbit,modal){
 const projects=projectsFor(rows),d=el('town'),canvas=el('view'),map=el('map'),place=el('place'),hint=el('hint'),stick=el('stick'),stop=el('go'),card=el('site'),sun=el('sun'),marker=el('you');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const soft=!canvas.getContext('webgl2',{antialias:matchMedia('(pointer:coarse)').matches||innerWidth<1024,alpha:false,stencil:false,powerPreference:'high-performance'});
 const phone=matchMedia('(pointer:coarse)').matches||innerWidth<1024;
 const lite=soft;/* V48: 휴대폰도 그림자·빛 번짐·질감 켬 */
 const hud=el('hud'),hover=el('hover'),ruler=el('ruler').firstChild;
 let timer,dragId=null,visible=null;
 ruler.innerHTML=Array.from({length:13},(_,i)=>'<span>'+['N','E','S','W'][i%4]+'</span>').join('');
 const canMove=()=>d.open&&!document.querySelector('dialog[open]:not(#town43)');
 const showHint=(text,ms=3200)=>{clearTimeout(timer);hint.hidden=false;hint.textContent=text;if(ms)timer=setTimeout(()=>hint.hidden=true,ms)};
 function near(s){
  if(s===visible)return;
  visible=s;card.hidden=!s;d.classList.toggle('atDoor43',!!s);
  if(!s)return;
  hover.hidden=true;clearTimeout(timer);hint.hidden=true;
  const p=s.project;
  card.querySelector('img').src=p.poster;card.querySelector('b').textContent=p.name;
  card.querySelector('span').textContent=p.detail;const A=card.querySelector('a');if(p.play){A.removeAttribute('target');A.href='#';A.textContent='Open the door';A.onclick=e=>{e.preventDefault();town.pause(true);p.play()}}else{A.href=p.url;A.onclick=null}
 }
 function onView(player,st,camera,dest,current){
  if(!d.open)return;
  const {x,z}=player.pos, dz=z-st.plaza.z, dist=Math.hypot(x,dz);
  const title=dist<12.6?dz< -4?'Sunset point':'Fountain square':x< -11?'West Lane':x>11?'East Lane':z>3.15?'Stone bridge':'Main Street';
  place.textContent=title;
  const degrees=(-player.yaw*180/Math.PI%360+360)%360;
  ruler.style.transform='translate3d('+(-4*66-33-degrees*66/90)+'px,0,0)';
  marker.style.left=X(x)+'%';marker.style.top=Y(z-st.plaza.z)+'%';marker.style.transform='translate(-50%,-50%) rotate('+degrees+'deg)';
  const btn=dest?'Stop':dist<12.6&&dz>=-4?'To sunset point':dist<12.6?'To the gate':'To the square';
  if(stop.lastChild.textContent!==btn)stop.lastChild.textContent=btn;
  stop.classList.toggle('cancel43',!!dest);
  if(dest){hover.hidden=true;const txt=dest.project?.name;if(txt&&hint.textContent!==txt+' · on the way')showHint(txt+' · on the way',0)}
  else if(hint.textContent.includes('on the way'))hint.hidden=true;
  const point=camera.position.clone().add(camera.position.clone().set(-13.3,6.1,-99)).project(camera);
  sun.hidden=dist>11.5||dz>2||point.z>1||Math.abs(point.x)>.91||Math.abs(point.y)>.81;
  if(!sun.hidden){sun.style.left=(point.x+1)*50+'%';sun.style.top=(1-point.y)*50+'%'}
  if(!dest&&current!==visible)near(current);
 }
 function X(x){return 51+x*1.12}
 function Y(z){return 26+z*1.21}
 function onArrive(s){hover.hidden=true;
  if(s.project)near(s);
  else if(s===town.street.center)showHint('Pick a house on West Lane or East Lane');
  else if(s===town.street.sunset)showHint('Tap the sun to open the galaxy',6000)
 }
 function onHover(s){hover.hidden=!s||!!visible||town.walking;if(!hover.hidden)hover.textContent=s.project.name}
 const town=await createTown({canvas,base:'./city/',projects,street:{title:'Frozen City'},soft,lite,phone,reduced,xmas:!!window.JUNK_XMAS,antialias:false,
  onView,onNear:near,onArrive,onHover,
  onProgress:k=>{el('wait').textContent='Lighting the lamps  '+Math.round(k*100)+'%'},
  onLost:()=>{
   // Keep a usable directory even if the OS reclaims the GPU tab.
   if(map.open)map.close();
   if(d.open)d.close();
   document.getElementById('studio').classList.add('cards43');
   el('mode').hidden=true;el('entry').hidden=true
  }
 });
 const st=town.street;
 if(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches===false&&innerWidth<520)canvas.setAttribute('aria-label','Look around town');
 function walk(q){if(map.open)map.close();hover.hidden=true;town.pause(false);town.walkTo(q);canvas.focus({preventScroll:true})}
 function toggleMap(){
   if(map.open){map.close();return}
   if(!canMove())return;
   reset();town.pause(true);modal(map);
   el('addresses').scrollTop=0
 }
 el('openMap').onclick=toggleMap;
 map.addEventListener('close',()=>{town.pause(d.open&&!canMove());if(canMove())canvas.focus({preventScroll:true})});
 map.addEventListener('click',e=>{if(e.target===map)map.close()});
 for(const b of map.querySelectorAll('[data-go]'))b.onclick=()=>walk(st[b.dataset.go]);
 for(const s of town.sites){
  const p=s.project,{x,z}=s.group.position;
  const pin=document.createElement('button');pin.className='pin43';pin.textContent=num(p.index);
  const n=p.index, col=n<6?(n%2?60:40):[28,28,17.5,17.5,7,7,72,72,82.5,82.5,93][n-6];
  const row=n<6?72-Math.floor(n/2)*16:n===16?26:n%2?34:18;
  pin.style.left=col+'%';pin.style.top=row+'%';
  pin.setAttribute('aria-label',p.name+', walk here');pin.onclick=()=>walk(s);el('plan').append(pin);
  const item=document.createElement('div');item.className='row43';
  item.innerHTML='<button><span>'+num(p.index)+'</span><img alt=""><div><b></b><small></small></div></button><a target="_blank" rel="noreferrer noopener">Open</a>';
  item.querySelector('b').textContent=p.name;item.querySelector('small').textContent=(s.wing?s.wing<0?'West Lane':'East Lane':'Main Street')+' · walk';
  item.querySelector('button').onclick=()=>walk(s);item.querySelector('img').src=p.poster;
  {const A=item.querySelector('a');if(p.play){A.removeAttribute('target');A.href='#';A.textContent='Open';A.setAttribute('aria-label','Open '+p.name);A.onclick=e=>{e.preventDefault();map.close();town.pause(true);p.play()}}else{A.href=p.url;A.setAttribute('aria-label',p.name+' in a new tab')}}el('addresses').append(item)
 }
 // Each door pauses the town. Resume only when the last overlay has closed.
 for(const id of ['theater','room60','family61','cosmos']){
  document.getElementById(id)?.addEventListener('close',()=>{
   if(canMove()){town.pause(false);canvas.focus({preventScroll:true})}
  });
 }
 const cosmos=document.getElementById('cosmos');
 sun.onclick=()=>{town.pause(true);orbit()};
 stop.onclick=()=>{
  if(town.walking){town.setStick(0,.01);town.setStick(0,0);hint.hidden=true;stop.lastChild.textContent='To the square';stop.classList.remove('cancel43');town.refresh();return}
  walk(stop.lastChild.textContent==='To sunset point'?st.sunset:stop.lastChild.textContent==='To the gate'?st.gate:st.center)
 };
 const knob=stick.firstChild;
 function reset(){dragId=null;knob.style.transform='';town.setStick(0,0);stick.classList.remove('moving43')}
 function move(e){
   if(dragId!==e.pointerId)return;
   const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,lim=r.width*.32,l=Math.max(lim,Math.hypot(x,y));
   town.setStick(x/l,-y/l);knob.style.transform='translate('+x/l*lim+'px,'+y/l*lim+'px)'
 }
 stick.onpointerdown=e=>{e.preventDefault();dragId=e.pointerId;stick.setPointerCapture(dragId);stick.classList.add('moving43');move(e)};
 stick.onpointermove=move;stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=reset;
 window.addEventListener('blur',reset);
 window.addEventListener('keydown',e=>{
   if(!d.open||cosmos.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
   if(e.key.toLowerCase()==='m'){toggleMap();e.preventDefault()}
   if(!canMove()||e.target.closest('button,a'))return;
   if(e.key==='Enter'&&visible){e.preventDefault();card.querySelector('a').click()}
 });
 canvas.tabIndex=-1;
 el('wait').hidden=true;el('entry').classList.add('ready43');
 return {
  enter(){
   reset();near(null);hud.hidden=false;hover.hidden=true;town.pause(false);town.enter();
   showHint((innerWidth<720||matchMedia('(pointer:coarse)').matches)?'Walk with the left circle, tap a house':'Drag to look  ·  WASD to walk  ·  Pick a house',5000);canvas.focus({preventScroll:true})
  },
  preview(){reset();near(null);clearTimeout(timer);town.pause(true);town.preview()}
 }
}