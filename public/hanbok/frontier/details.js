// Small, scene-local props in the coordinate system of the original panoramas.
// They share the photograph's pan and never capture pointer or keyboard input.
const node=(parent,tag,name)=>{
  const el=document.createElement(tag);
  el.className=name;el.setAttribute('aria-hidden','true');parent.append(el);return el
};
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const rnd=seed=>()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
const tau=2*Math.PI;
function canvas(parent,name,w,h){
  const el=node(parent,'canvas',name);
  el.width=w;el.height=h;
  return el.getContext('2d')
}
function patch(parent,name,x,y,w,h,W,H){
  const el=node(parent,'div',name);
  el.style.cssText='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
  return el
}
function light(parent,name,x,y,w,h,W,H){
  const glint=patch(parent,name,x-w/2,y-h/2,w,h,W,H);
  glint.innerHTML='<i></i>'
}
// Only the small area occupied by one eye on the printed poster changes.
// Upper fur slides down over the pupil and the lower lid meets it.
function poster(parent){
  const eye=patch(parent,'wink',589,465,28,23,1250,625);
  eye.innerHTML=`<svg viewBox="0 0 28 23" preserveAspectRatio="none">
    <defs>
      <linearGradient id="eyelid" x2=".08" y2="1"><stop stop-color="#e6bd96"/><stop offset=".42" stop-color="#cf9e75"/><stop offset=".67" stop-color="#b58261"/><stop offset="1" stop-color="#e1bb96"/></linearGradient>
      <radialGradient id="softfur"><stop offset=".64" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      <mask id="edge"><ellipse cx="13" cy="11" rx="14" ry="12" fill="url(#softfur)"/></mask>
    </defs>
    <g mask="url(#edge)">
      <path fill="url(#eyelid)" d="M0 0H28V23H0Z"/>
      <path fill="none" stroke="#ffe1b9" stroke-opacity=".55" stroke-width="1.1" d="M1 12Q5 5 9 4M3 14Q7 7 12 6M7 10L12 7M8 18Q14 15 16 15M12 4Q17 2 22 5M17 7L25 10M11 20L20 15"/>
      <path fill="none" stroke="#71422a" stroke-opacity=".5" stroke-width=".75" d="M1 14L9 8M4 14L12 8M14 7L22 9M6 17Q11 17 13 15M8 22L15 18M6 6L10 3"/>
      <path fill="#381e16" d="M2 14Q11 5 24 12Q19 11 16 12Q9 10.9 2 14"/>
      <path fill="#251616" d="M5 12Q13 8 22 11Q14 8.8 5 12"/>
    </g></svg>`;
  light(parent,'badge-glint',686,272,62,62,1250,625);
  const page=patch(parent,'curl',738,564,63,52,1250,625);
  page.innerHTML=`<svg viewBox="0 0 63 52" preserveAspectRatio="none">
   <defs><linearGradient id="crease" x1=".12" x2=".9" y1=".73" y2=".5"><stop stop-color="#724323"/><stop offset=".29" stop-color="#d19256"/><stop offset=".7" stop-color="#f1c48d"/><stop offset="1" stop-color="#ffe1ae"/></linearGradient></defs>
   <path d="M1 49Q20 31 30 22L58 33Q28 35 1 49" fill="#341809"/>
   <path class="tip-curl" fill="url(#crease)" stroke="#bd7940" stroke-width=".5" d="M1 49Q20 32 29 21Q41 22 55 32Q25 30 1 49"/>
   <path d="M3 48Q21 32 29 21" stroke="#ffe1b5" stroke-width="1" fill="none"/></svg>`;
}
// A shellac record in perspective. Music time drives the tonearm travel and the
// once-per-revolution flash. All the gold hardware behind it is the original shot.
function phonograph(parent){
  const shell=patch(parent,'platter',529,359,184,40,1248,624);
  shell.innerHTML=`<svg viewBox="0 0 184 40" preserveAspectRatio="none">
   <defs>
    <linearGradient id="brassPin" x2="1" y2="0"><stop stop-color="#291609"/><stop offset=".37" stop-color="#fff1bf"/><stop offset=".65" stop-color="#c58943"/><stop offset="1" stop-color="#37210e"/></linearGradient>
    <radialGradient id="redWax"><stop stop-color="#893016"/><stop offset=".72" stop-color="#b6472f"/><stop offset="1" stop-color="#632315"/></radialGradient>
   </defs>
   <g transform="translate(93 18.7) scale(1 .183)">
    <g fill="none" stroke="#fff1d4" stroke-width="1.2" opacity=".13">${[36,41,52,56,65,73,80,84].map(r=>'<circle r="'+r+'"/>').join('')}</g>
    <g class="shellac">
      <path d="M-33 0L-81 -13Q-86 -2 -82 10Z" fill="#ffebcf" opacity=".18"/>
      <path d="M39 0L79 -5L79 3Z" fill="#fff5de" opacity=".27"/>
      <circle r="29" fill="url(#redWax)" stroke="#491e10" stroke-width="2"/>
      <circle r="25" fill="none" stroke="#fbd391" stroke-width="1.45"/>
      <path d="M-16 -9Q0 -23 16 -9M-13 13H13M-9 17H9" fill="none" stroke="#ffd992" stroke-width="2.2"/>
      <path d="M-7 -9L0 -15L7 -9L0 -5Z" fill="#fff1b0"/>
    </g>
   </g>
   <rect x="91.4" y="10" width="3.5" height="9.8" rx="1.6" fill="url(#brassPin)"/>
   <g class="pickup"><path d="M123.8 3.5L123 14L124.6 17" stroke="#2d1c10" stroke-width="3.5" fill="none"/><path d="M123 3.5L122.2 14L124 17" stroke="#ffe6ab" stroke-width="1.2" fill="none"/><ellipse cx="124.5" cy="17" rx="2.1" ry=".9" fill="#f6ca87"/></g>
  </svg>`;
  return shell.querySelector('.pickup')
}
// The wind pump in the opening photograph shares the gust rhythm of Main Street.
function windmill(parent,source,format){
  const [x,y,r,W,H]=format==='movie'?[259.6,223.6,25,576,1024]:
    format==='wide'?[786,210,31,1774,887]:[521.5,305.7,32,1122,1402];
  const side=2.65*r;
  const el=patch(parent,'pump',x-side/2,y-side/2,side,side,W,H);
  const sky=canvas(el,'canopy',216,216),c=canvas(el,'sails',216,216);
  // Continue the local sky behind the moving blades, keeping the original support.
  try{
    sky.drawImage(source,x+r*1.32,y-r*1.32,r*.69,r*2.64,0,0,216,216)
  }catch{el.remove();return}
  sky.fillStyle='#4e3b32';
  sky.beginPath();sky.moveTo(105,106);sky.lineTo(89,216);sky.lineTo(126,216);sky.lineTo(112,106);sky.fill();
  sky.strokeStyle='#59473e';sky.lineWidth=4;
  sky.beginPath();sky.moveTo(0,128);sky.lineTo(109,112);sky.stroke();
  const pr=rnd(37);
  c.translate(108,108);
  c.strokeStyle='#58443a';c.lineWidth=1.9;
  for(const n of [32,70]){c.beginPath();c.arc(0,0,n,0,tau);c.stroke()}
  for(let i=0;i<16;i++){
    c.rotate(tau/16);
    c.fillStyle=['#5b4434','#6c5040','#6b5849','#4c3b31'][Math.floor(pr()*4)];
    c.fillRect(-1.3,0,2.6,40);
    c.beginPath();c.moveTo(-3,31);c.lineTo(-9,79);c.lineTo(11,79);c.lineTo(5,31);c.fill();
    c.strokeStyle='#caa88b';c.lineWidth=1.4;c.beginPath();c.moveTo(-9,79);c.lineTo(-3,31);c.stroke();
  }
  c.beginPath();c.arc(0,0,8,0,tau);c.fillStyle='#342720';c.fill();
}
// Generate a small branching three-dimensional tumbleweed once per entry.
// Only the seed head and its shadow are composited. Feet stay in the road plane.
function brush(parent){
  const cart=patch(parent,'rolling',-22,70,18,18,100,100),random=rnd(137);
  node(cart,'i','ground');
  const ball=node(cart,'div','twigs');
  for(let layer=0;layer<3;layer++){
    const c=canvas(ball,'briar',256,256);
    c.translate(128,128);c.lineCap='round';
    function fork(x,y,angle,len,order){
      const to=angle+(random()-.5)*.76,u=x+Math.cos(to)*len,v=y+Math.sin(to)*len;
      const R=Math.hypot(u,v);
      if(R>119)return;
      c.strokeStyle=['#432613','#7f4d24','#b27b42','#754321','#b09361','#59391a','#cb9357'][Math.floor(random()*7)];
      c.lineWidth=.85+.41*order+random()*.5;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.62*Math.cos(angle),y+len*.55*Math.sin(angle),u,v);c.stroke();
      if(order===0){if(random()>.55){c.fillStyle=c.strokeStyle;c.beginPath();c.ellipse(u,v,2.1,1,to,0,tau);c.fill()}return}
      for(let t of [-1,1])fork(u,v,to+t*(.28+random()*.48),len*(.67+.2*random()),order-1)
    }
    for(let i=0;i<16;i++){
      const a=i*tau/16+random()*.4;
      fork(Math.cos(a)*12,Math.sin(a)*9,a,25+12*random(),4)
    }
  }
  for(let i=0;i<5;i++){
    const sand=node(cart,'i','trail-dust');
    sand.style.setProperty('--phase',(-i*.23)+'s');
    sand.style.top=(55+random()*22)+'%'
  }
}
// A single short glint and a mechanical kick per sound, local to the vault door.
function tapVault(parent,frame){
  const r=rnd(65);
  const dust=patch(parent,'knock-dust',0,0,100,100,100,100);
  for(const [n,t] of [0,220,865,1160].entries()){
    const ring=patch(dust,'brass-tap',37,29,30,30,100,100);
    ring.style.animationDelay=t+'ms';
    for(let i=0;i<10;i++){
      const dot=node(dust,'b','mote');
      dot.style.cssText='left:'+(25+r()*48)+'%;top:'+(i%3?9+r()*5:29+r()*10)+'%;--dx:'+(r()*36-18)+'px;--dy:'+(16+r()*53)+'px;animation-delay:'+(t+r()*52)+'ms;opacity:0';
    }
  }
  const kicks=[{offset:0,transform:'none'}];
  for(const [n,t] of [0,220,865,1160].entries()){
    const k=n>1?.67:1;
    for(const [d,x,y] of [[1,0,0],[28,1.6,-1.3],[65,-1,.85],[114,.58,-.24],[176,0,0]]){
      kicks.push({offset:(t+d)/1360,transform:'translate3d('+k*x+'px,'+k*y+'px,0)'})
    }
  }
  // The pan is on .frame. A separate translate on its media cannot shift the buttons.
  for(const e of frame.querySelectorAll(':scope > img, :scope > .scene-video')){
    const a=e.animate(kicks,{duration:1360,easing:'linear'});
    a.id='vault-knock'
  }
}
function catchKey(section,from,target){
  const base=section.getBoundingClientRect(),b=target.getBoundingClientRect();
  const x=b.left+b.width/2-base.left,y=b.top+b.height/2-base.top;
  const sx=from.x-base.left,sy=from.y-base.top;
  const key=node(section,'div','flying-key');
  const cut='M35 21H84V32H77V27H70V33H65V21M45 16V26M38 16V26M34 21C34 2 17 3 16 12C3 9 3 33 16 30C17 39 34 40 34 21Z';
  key.innerHTML=`<svg viewBox="0 0 92 44">
    <defs><linearGradient id="key-metal" x1=".1" y1="0" x2=".25" y2="1">
    <stop stop-color="#7f420c"/><stop offset=".28" stop-color="#ffdb7a"/><stop offset=".47" stop-color="#ffefbd"/><stop offset=".6" stop-color="#cb7d21"/><stop offset=".82" stop-color="#9c5616"/><stop offset="1" stop-color="#ffda7b"/></linearGradient></defs>
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="${cut}" stroke="#542803" stroke-width="7"/>
    <path d="${cut}" stroke="url(#key-metal)" stroke-width="5.2"/>
    <path d="M48 19H82M9 18Q10 14 15 14M20 8Q26 5 31 13" stroke="#fff3c4" stroke-width="1.5"/></g>
  </svg>`;
  const pose=(u,v,angle,s)=>'translate3d('+u+'px,'+v+'px,0) rotate('+angle+'deg) scale('+s+')';
  const flight=key.animate([
   {transform:pose(sx,sy,-30,.32),opacity:0},
   {offset:.15,transform:pose(sx*.88+x*.12,sy*.76+y*.24,5,.96),opacity:1},
   {offset:.47,transform:pose(sx*.74+x*.26,sy*.36+y*.64,142,1.12),opacity:1},
   {offset:.91,transform:pose(x,y,319,.31),opacity:1},
   {transform:pose(x,y,319,.23),opacity:0}
  ],{duration:850,easing:'cubic-bezier(.3,.16,.35,.97)',fill:'both'});
  const pulse=target.animate([{boxShadow:'0 0 0 0 #ffc05000'},{boxShadow:'0 0 4px 6px #ecac53aa',offset:.25},{boxShadow:'0 0 0 16px #edc47800'}],{delay:544,duration:460});
  flight.onfinish=()=>key.remove();
  return ()=>{flight.cancel();pulse.cancel();key.remove()}
}
// The mark is two rings of red ink on cream stock, with a cut-out paw.
function seal(){
  return `<svg class="postmark" viewBox="0 0 52 52" aria-hidden="true">
    <circle cx="26" cy="26" r="24.6" fill="#f3d7a3" stroke="#592214"/>
    <g fill="none" stroke="#922f20"><circle cx="26" cy="26" r="22" stroke-width="2.7" stroke-dasharray="56 .7 26 .35 16 1 30 .6"/><circle cx="26" cy="26" r="18.9" stroke-width="1" stroke-dasharray="2 1"/></g>
    <g fill="#902616"><ellipse cx="17.5" cy="19" rx="2.6" ry="3.5" transform="rotate(-22 17.5 19)"/><ellipse cx="23" cy="15" rx="2.42" ry="3.4"/><ellipse cx="29.1" cy="15.2" rx="2.45" ry="3.43"/><ellipse cx="34.6" cy="19" rx="2.5" ry="3.5" transform="rotate(22 34.6 19)"/>
    <path d="M20 23Q26 14 32 23C37 31 29 27 26 27C23 27 15 31 20 23Z"/>
    <text x="26" y="40" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="14" letter-spacing=".6">037</text></g></svg>`
}
export function details({section,frame,pins,aside,photo,picture,disc,read,set,fx,on,quiet}){
  const layer=node(frame,'div','details');frame.insertBefore(layer,pins);
  let place='',mode='',hand=null,cancelKey,stampObserver,teardown,phase=-1;
  const stamped=new Set(read('stamps',[])||[]);
  function clear(keepKey=false){
    teardown?.();teardown=null;hand=null;phase=-1;
    if(!keepKey){cancelKey?.();cancelKey=null}
    for(const e of frame.querySelectorAll(':scope > img, :scope > video'))for(const a of e.getAnimations())if(a.id==='vault-knock')a.cancel();
    layer.replaceChildren();mode=place=''
  }
  function timing(){
    if(!hand)return;
    const t=clamp(disc.currentTime/30);
    hand.style.transform='rotate('+(disc.paused?-24:-14+21*t)+'deg)';
    const label=layer.querySelector('.shellac');
    if(label&&!disc.paused){
      const a=label.getAnimations()[0];
      if(a&&Math.abs((a.currentTime||0)-disc.currentTime*1000)>85)a.currentTime=disc.currentTime*1000
    }
  }
  function setup(k,format){
    if(quiet()){clear();return}
    if(place===k&&mode===format)return;
    // A slow-loading opening film may replace its poster during the flight.
    clear(place===k);place=k;mode=format;
    if(k==='sheriff')poster(layer);
    if(k==='saloon'){hand=phonograph(layer);timing()}
    if(k==='stage')brush(layer);
    if(k==='trail'){
      const movie=mode==='movie',source=movie?picture:photo;
      const render=()=>windmill(layer,source,format);
      if(movie?picture.readyState>=2:photo.complete&&photo.naturalWidth)render();
      else{
        const event=movie?'loadeddata':'load';
        source.addEventListener(event,render,{once:true});
        teardown=()=>source.removeEventListener(event,render)
      }
    }
  }
  function follow(v){
    if(place!=='sheriff'||v.paused||!Number.isFinite(v.duration))return;
    const wink=layer.querySelector('.wink'),now=v.currentTime;
    if(!wink)return;
    const mark=Number(v.dataset.tip||2.35);
    // Re-align at each hat tip, including on loop wraps and resuming from a sheet.
    if(phase<0||now<phase||Math.abs(phase-now)>.55){
      const anim=wink.getAnimations()[0];
      if(anim){anim.effect.updateTiming({duration:v.duration*1000});anim.currentTime=((now-mark+v.duration*1.25)%v.duration)*1000}
    }
    phase=now
  }
  function stopStamps(){stampObserver?.disconnect();stampObserver=null}
  function mark(){
    stopStamps();
    const cards=aside.querySelectorAll('.card.visited');
    function ink(card,order){
      const id=card.dataset.do;if(stamped.has(id))return;
      stamped.add(id);set('stamps',[...stamped]);
      card.classList.remove('unstamped');
      if(quiet())return;
      card.style.setProperty('--beat',(.13+order*.115)+'s');card.classList.add('stamp-in');
      if(order===0)card.querySelector('.postmark').addEventListener('animationstart',()=>{
        if(card.isConnected&&on()&&!document.hidden)fx('stamp')
      },{once:true})
    }
    if(!window.IntersectionObserver||quiet()){cards.forEach(ink);return}
    stampObserver=new IntersectionObserver(events=>{
      let i=0;
      for(const e of events)if(e.isIntersecting&&e.intersectionRatio>.5){ink(e.target,i++);stampObserver?.unobserve(e.target)}
    },{root:aside,threshold:[.5,.75]});
    for(const c of cards)if(!stamped.has(c.dataset.do)){c.classList.add('unstamped');stampObserver.observe(c)}
  }
  return {setup,clear,follow,timing,mark,seal,stopStamps,
    knock(){if(!quiet())tapVault(layer,frame)},
    give(start,target){if(!quiet()&&target.clientWidth){cancelKey?.();cancelKey=catchKey(section,start,target)}}
  }
}
