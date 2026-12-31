import {createTown} from './town.en.js?v=winter27a';
import {projectsFor} from './routes.js';
const el=id=>document.getElementById(id+'43');
const num=i=>String(i+1).padStart(2,'0');
export async function start(rows,orbit,onLost){
 const projects=projectsFor(rows),d=el('town'),canvas=el('view'),map=el('map'),place=el('place'),hint=el('hint'),stick=el('stick'),stop=el('go'),card=el('site'),sun=el('sun'),marker=el('you');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const soft=!canvas.getContext('webgl2',{antialias:matchMedia('(pointer:coarse)').matches||innerWidth<1024,alpha:false,stencil:false,powerPreference:'high-performance'});
 const phone=matchMedia('(pointer:coarse)').matches||innerWidth<1024;
 const lite=soft;/* V48: 휴대폰도 그림자·빛 번짐·질감 켬 */
 const cottage=el('home'),fork=el('fork'),hud=el('hud'),hover=el('hover'),ruler=el('ruler').firstChild;
 let timer,dragId=null,visible=null,nextStop='center';
 ruler.innerHTML=Array.from({length:13},(_,i)=>'<span>'+['N','E','S','W'][i%4]+'</span>').join('');
 const canMove=()=>d.open&&!document.querySelector('dialog[open]:not(#town43)');
 const showHint=(text,ms=3200)=>{clearTimeout(timer);hint.hidden=false;hint.textContent=text;if(ms)timer=setTimeout(()=>hint.hidden=true,ms)};
 function near(s){
  if(s===visible)return;
  for(const n of map.querySelectorAll('.here43'))n.classList.remove('here43');
  if(s){
   const i=s.project.index;
   el('addresses').children[i].classList.add('here43');
   el('plan').querySelector('[data-door="'+i+'"]')?.classList.add('here43');
   card.querySelector('b').dataset.door=num(i)
  }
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
  if(place.textContent!==title)place.textContent=title;
  const degrees=(-player.yaw*180/Math.PI%360+360)%360;
  ruler.style.transform='translate3d('+(-4*66-33-degrees*66/90)+'px,0,0)';
  marker.style.left=X(x)+'%';marker.style.top=Y(dz,st)+'%';marker.style.transform='translate(-50%,-50%) rotate('+degrees+'deg)';
  nextStop=dist<12.6?(dz>=-4?'sunset':'gate'):'center';
  const btn=dest?'Stop':nextStop==='sunset'?'To sunset point':nextStop==='gate'?'To the gate':'To the square';
  if(stop.lastChild.textContent!==btn)stop.lastChild.textContent=btn;
  stop.classList.toggle('cancel43',!!dest);
  if(dest){hover.hidden=true;const txt=dest.project?.name;if(txt&&hint.textContent!==txt+' · on the way')showHint(txt+' · on the way',0)}
  else if(hint.textContent.includes('on the way'))hint.hidden=true;
  const point=camera.position.clone().add(camera.position.clone().set(-13.3,6.1,-99)).project(camera);
  sun.hidden=dist>11.5||dz>2||point.z>1||Math.abs(point.x)>.91||Math.abs(point.y)>.81;
  if(!sun.hidden){sun.style.left=(point.x+1)*50+'%';sun.style.top=(1-point.y)*50+'%'}
  if(!dest&&current!==visible)near(current);
  cottage.hidden=!!dest||!!current||z<5.1||Math.abs(x)>3.8;
  const offer=!dest&&!current&&dist<11.1&&dz>2.8&&Math.abs(x)<5.5;
  fork.hidden=!offer;
  if(offer){hint.hidden=hover.hidden=true}
  if(!offer&&!dest&&!current&&dist>12.6&&hint.textContent==='Tap the sun to open the galaxy')hint.hidden=true;
 }
 function X(x){return 51+x*(x<0?1.18:1.32)}
 function Y(dz,st){
  const junction=-st.plaza.z-st.len;
  return dz<0?26+dz*1.5:dz<junction?26+dz*9/junction:
    dz<-st.plaza.z?35+43*(dz-junction)/st.len:78+(dz+st.plaza.z)*.58
 }
 function onArrive(s){hover.hidden=true;
  if(s.project)near(s);
  else if(s===town.street.center)hint.hidden=true;
  else if(s===town.street.sunset)showHint('Tap the sun to open the galaxy',6000)
 }
 function onHover(s){hover.hidden=!s||!!visible||town.walking||!fork.hidden;if(!hover.hidden)hover.textContent=s.project.name}
 const town=await createTown({canvas,base:'./city/',projects,street:{title:'Frozen City'},soft,lite,phone,reduced,xmas:!!window.JUNK_XMAS,antialias:false,
  onView,onNear:near,onArrive,onHover,
  onProgress:k=>{el('wait').textContent='Lighting the lamps  '+Math.round(k*100)+'%'},
  onLost
 });
 const st=town.street;
 // The guest list places the visitor beside a moving resident. It never changes a door's target.
 const people=document.createElement('div');
 people.id='people43';
 people.innerHTML='<button type="button" id="find43" aria-expanded="false" aria-controls="locals43"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.6 5.6M6 13.6q4-5 8 0"/><circle cx="10" cy="8" r="2"/></svg><span></span></button><div id="locals43" hidden></div>';
 const find=people.firstChild,list=people.lastChild;
 const items=[['maru','마루037','Maru 037'],['bear','꾸벅이','Kkubeogi'],['ink','먹빛','Ink'],['silver','은빛','Silver'],['drummer','장구춤','Drummer'],['scholar','선비','Scholar'],['lady','비취 한복','Jade hanbok'],['guard','양산 든 호위','Guard'],['attendant','청사초롱','Lantern']];
 const loc=()=>window.HWS_LANG==='ko'?1:2;
 const label=()=>{find.lastChild.textContent=loc()===1?'친구 찾기':'Find friends';for(let i=0;i<items.length;i++)list.children[i].textContent=items[i][loc()]};
 const toggle=open=>{find.setAttribute('aria-expanded',String(open));list.hidden=!open;if(open)label()};
 for(const item of items){
   const b=document.createElement('button');b.type='button';b.dataset.resident=item[0];
   b.onclick=()=>{toggle(false);town.meet(item[0]);hover.hidden=hint.hidden=true;canvas.focus({preventScroll:true})};
   list.appendChild(b)
 }
 label();find.onclick=()=>toggle(list.hidden);
 const dismiss=e=>{if(!people.contains(e.target))toggle(false)};
 const escape=e=>{if(e.key==='Escape'&&!list.hidden){toggle(false);e.preventDefault();e.stopPropagation();find.focus()}};
 d.addEventListener('pointerdown',dismiss);d.addEventListener('keydown',escape,true);
 d.addEventListener('close',()=>toggle(false));
 hud.append(people);

 cottage.onclick=()=>walk(town.sites.find(s=>s.project.index===1));
 for(const b of fork.querySelectorAll('button')){
   b.onclick=()=>walk(st[b.dataset.lane]);
 }
 if(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches===false&&innerWidth<520)canvas.setAttribute('aria-label','Look around town');
 function walk(q){if(map.open)map.close();cottage.hidden=fork.hidden=hover.hidden=hint.hidden=true;town.pause(false);town.walkTo(q);canvas.focus({preventScroll:true})}
 map.addEventListener('close',()=>{if(d.classList.contains('offline43'))return;town.pause(!canMove());if(canMove())canvas.focus({preventScroll:true})});
 for(const s of town.sites){
  const p=s.project;
  const pin=document.createElement('button');pin.className='pin43';pin.textContent=num(p.index);pin.dataset.door=p.index;
  if(el('addresses').children[p.index].classList.contains('visited43'))pin.classList.add('visited43');
  const n=p.index, col=n<6?(n%2?60:40):[28,28,17.5,17.5,7,7,72,72,82.5,82.5,93][n-6];
  const row=n<6?72-Math.floor(n/2)*16:n===16?26:n%2?34:18;
  pin.style.left=col+'%';pin.style.top=row+'%';
  pin.setAttribute('aria-label',p.name+', walk here');pin.onclick=()=>walk(s);el('plan').append(pin);
 }
 // Each door pauses the town. Resume only when the last overlay has closed.
 for(const id of ['theater','room60','family61','cosmos']){
  document.getElementById(id)?.addEventListener('close',()=>{
   if(canMove()&&!d.classList.contains('offline43')){town.pause(false);canvas.focus({preventScroll:true})}
  });
 }
 const cosmos=document.getElementById('cosmos');
 sun.onclick=()=>{town.pause(true);orbit()};
 stop.onclick=()=>{
  if(town.walking){town.stop();hint.hidden=true;return}
  walk(st[nextStop])
 };
 const knob=stick.firstChild;
 function reset(){dragId=null;knob.style.transform='';town.setStick(0,0);stick.classList.remove('moving43')}
 function move(e){
   if(dragId!==e.pointerId)return;
   const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,lim=r.width*.32,l=Math.max(lim,Math.hypot(x,y));
   town.setStick(x/l,-y/l);knob.style.transform='translate('+x/l*lim+'px,'+y/l*lim+'px)'
 }
 stick.onpointerdown=e=>{e.preventDefault();if(dragId!==null)return;dragId=e.pointerId;stick.setPointerCapture(dragId);stick.classList.add('moving43');move(e)};
 stick.onpointermove=move;stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{if(e.pointerId===dragId)reset()};
 window.addEventListener('blur',reset);
 window.addEventListener('keydown',e=>{
   if(!d.open||d.classList.contains('offline43')||cosmos.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
   if(e.key.toLowerCase()==='m'&&(map.open||canMove())){if(map.open)map.close();else el('openMap').click();e.preventDefault()}
   if(!canMove()||e.target.closest('button,a'))return;
   if(e.key==='Enter'&&visible){e.preventDefault();card.querySelector('a').click()}
 });
 canvas.tabIndex=-1;
 d.classList.add('ready43');el('wait').hidden=true;el('entry').classList.add('ready43');
 return {
  go(id){walk(typeof id==='number'?town.sites.find(s=>s.project.index===id):st[id])},
  hold(){reset();town.pause(true)},
  dispose(){d.removeEventListener('pointerdown',dismiss);d.removeEventListener('keydown',escape,true);people.remove();town.dispose()},
  enter(){
   label();toggle(false);reset();near(null);cottage.hidden=fork.hidden=true;hud.hidden=false;hover.hidden=true;town.pause(false);town.enter();if(!canMove()){town.pause(true);return}
   showHint((innerWidth<720||matchMedia('(pointer:coarse)').matches)?'Walk with the left circle, tap a house':'Drag to look  ·  WASD to walk  ·  Pick a house',5000);canvas.focus({preventScroll:true})
  },
  preview(){reset();near(null);clearTimeout(timer);town.pause(true);town.preview()}
 }
}