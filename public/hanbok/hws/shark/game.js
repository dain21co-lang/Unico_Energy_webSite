(()=>{
'use strict';
let ko=new URLSearchParams(location.search).get('lang')==='ko';const L=(e,k)=>ko?k:e,$=id=>document.getElementById(id);
document.documentElement.lang=ko?'ko':'en';
const canvas=$('sea'),ctx=canvas.getContext('2d',{alpha:false}),sound=$('sound'),pause=$('pause'),go=$('go');
sound.setAttribute('aria-label',L('Sound effects','효과음'));pause.setAttribute('aria-label',L('Pause','일시정지'));go.textContent=L('Loading…','불러오는 중…');
const {sin,cos,abs,PI,exp,min,max,floor,round,random}=Math,clamp=(v,l,h)=>min(h,max(l,v)),tau=PI*2;
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),mod=(n,m)=>(n%m+m)%m;
let w,h,s,dpr,short,base,mode='start',t=0,elapsed=0,progress=0,score=0,lives=3,best=0,invuln=0,player=.5,target=.5,tilt=0,stream=[],dust=[],gates=[],last=0,spawn=0,previous=.51,pointer=null,isTouch=false;
let soundOn=false,loaded=false,manualMute=new URLSearchParams(location.search).get('muted')==='1';
let state=42;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
const particles=seq(148,()=>seq(5,rnd)),peaks=seq(64,()=>seq(5,rnd)),rocks=seq(11,()=>seq(12,rnd));
const keys=new Set(),goal=30;
try{best=+localStorage.getItem('hws.dash.v1')||0}catch{}
const picture=src=>{const image=new Image();image.src=src;return image};
const water=picture('depth.webp'),lantern=picture('lantern.webp'),shark=finFrames.map(picture);
function resize(){
 w=innerWidth;h=innerHeight;s=clamp(min(w,h)/410,.76,1.55);short=w>h&&h<551;base=.24*w;dpr=min(devicePixelRatio||1,2,2200/max(w,h));
 canvas.width=round(w*dpr);canvas.height=round(h*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
}
resize();window.addEventListener('resize',()=>{resize();positionFinish()});
function canvasSprite(size,fn){const c=document.createElement('canvas');c.width=c.height=size;fn(c.getContext('2d'),size);return c}
function glow(c){return canvasSprite(150,(x,d)=>{const g=x.createRadialGradient(75,75,0,75,75,75);for(let a of [0,.18,.48,1])g.addColorStop(a,'rgba('+c+','+(1-a)**2+')');x.fillStyle=g;x.fillRect(0,0,d,d)})}
const aqua=glow('40,215,255'),amber=glow('255,168,25'),milk=glow('255,250,210');
const disc=(x,y,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,max(.05,r),0,tau);ctx.fill()};
const shine=(img,x,y,r,a)=>{ctx.save();ctx.globalAlpha*=a;ctx.globalCompositeOperation='lighter';ctx.drawImage(img,x-r,y-r,2*r,2*r);ctx.restore()};
const gem=canvasSprite(140,x=>{
 x.translate(70,70);let g=x.createLinearGradient(-28,-63,21,61);['#fff9bc','#ffcc46','#fff4a1','#f4ae11','#d68005'].forEach((c,i)=>g.addColorStop(i*.25,c));
 x.beginPath();x.arc(0,0,60,0,tau);x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle='#fff2ab';x.stroke();
 x.beginPath();x.arc(0,0,48,0,tau);x.lineWidth=4;x.strokeStyle='#c57708';x.stroke();
 for(let i=0;i<24;i++){x.rotate(tau/24);x.fillStyle='#fffcaf';x.fillRect(-2,-56,4,5)}
 x.fillStyle='#c97608';x.fillRect(-16,-16,32,32);x.fillStyle='#fff5a4';x.fillRect(-13,-10,26,26);x.fillStyle='#86430a';x.fillRect(-12,-12,24,24);
 for(let i=0;i<4;i++){x.rotate(PI/2);x.beginPath();x.moveTo(0,-39);x.lineTo(-6,-30);x.lineTo(0,-21);x.lineTo(6,-30);x.closePath();x.fillStyle='#fff6ad';x.fill()}
});
function star(x,y,r){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff9e2';ctx.beginPath();for(let i=0;i<4;i++){ctx.rotate(PI*.5);ctx.moveTo(0,0);ctx.lineTo(0,-r);ctx.quadraticCurveTo(1,-1,r,0);ctx.closePath()}ctx.fill();ctx.restore()}
function coin(x,y,r,v){
 let a=sin(v*2.3);shine(amber,x,y,r*2.65,.47);
 ctx.save();ctx.translate(x,y);ctx.rotate(.09*sin(v*1.72));ctx.scale(.65+.35*abs(a),1);ctx.drawImage(gem,-r,-r,r*2,r*2);ctx.restore();
 if(a>.45)star(x+r*.51,y-r*.58,r*.69*(a-.45)*1.8)
}
function poly(pts,col,edge=''){
 ctx.beginPath();for(let [x,y] of pts)ctx.lineTo(x,y);ctx.closePath();ctx.fillStyle=col;ctx.fill();if(edge){ctx.lineWidth=1;ctx.strokeStyle=edge;ctx.stroke()}
}
function ice(x,y,wide,up,id){
 const a=rocks[id%rocks.length],long=up?y:h-y,b=wide/2;
 if(long<=0)return;
 ctx.save();ctx.translate(x,y);if(!up)ctx.scale(1,-1);
 let dy=min(.67*long,wide*(.62+.36*a[2])),deep=-long-10;
 const A=[-b,deep],B=[b,deep],C=[b*.83,-dy*(.6+a[5]*.7)],D=[b*.3,-dy*.08],E=[-b*.44,0],F=[-b*.91,-dy*.58],G=[-b*.17,-dy*(.68+a[0])],K=[b*.23,deep],M=[b*.36,-dy*(.52+a[1]*.3)];
 let p=[A,B,C,D,E,F];let g=ctx.createLinearGradient(0,deep,0,0);
 g.addColorStop(0,'#042f55');g.addColorStop(.57,'#09679f');g.addColorStop(.91,'#45bfda');g.addColorStop(1,'#c9ffff');
 poly(p,g,'#83dafa');poly([A,F,G,K],'#4bf2ff50');poly([K,B,C,M],'#00375e79');poly([E,F,G],'#c7fbff88');poly([C,M,D],'#8fffff96');poly([M,G,E,D],'#7addff60');poly([B,C,M],'#98f2ff33');
 poly([[...F],[F[0]+b*.48,F[1]-.25*dy],[-b*.55,deep]],'#cdf9ff4b');poly([E,[E[0]+.48*b,-dy*.21],D],'#e1ffffd2');
 ctx.strokeStyle='#bcffffac';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(...F);ctx.lineTo(...E);ctx.lineTo(...D);ctx.lineTo(...C);ctx.stroke();shine(aqua,0,-5,wide*.95,.32);
 ctx.restore()
}
function backdrop(){
 let width=max(w,h*1.42),height=max(h,w*.62);ctx.drawImage(water,(w-width)*.5,0,width,height);
 for(let i=0;i<7;i++){
  let u=w*(i/6+.025*sin(t*.55+i)),v=.19*h;
  let g=ctx.createLinearGradient(0,0,0,.79*h);g.addColorStop(0,'rgba(188,246,255,'+(.027+.018*sin(t+i))+')');g.addColorStop(1,'#70f9ff00');
  poly([[u,0],[u+38*s,0],[u-.25*h,.8*h],[u-.35*h,.8*h]],g)
 }
 for(let j=0;j<2;j++){
  let sep=w/13;
  for(let i=0;i<17;i++){
    let [a,b,c,d]=peaks[i];let x=mod(i*sep-progress*w*(.09+.025*j),17*sep)-2*sep;
    let y=h*(.8+.16*b+.1*j);
    poly([[x-1.6*sep,h],[x-.35*sep,y+h*.06],[x,y],[x+.55*sep,y+h*.044],[x+1.2*sep,h]],j?'#000e1f83':'#00588744');
  }
 }
 for(let i=0;i<particles.length;i++){
  let [a,b,c,d,e]=particles[i],u=mod(a-progress*(.12+c*.19),1)*w+5*sin(e*t*1.7),v=mod(b-t*(.012+c*.011),1)*h;
  if(i%8===0){bubble(u,v,(1+e*3)*s,.28+.2*d)}
  else {ctx.globalAlpha=(.22+.18*sin(t*2+d*7))*(.7+.3*e);disc(u,v,(.6+c*c*1.4)*s,'#c0f8ff');ctx.globalAlpha=1}
 }
}
function bubble(x,y,r,a){
 ctx.save();ctx.globalAlpha=a;ctx.lineWidth=max(.6,r*.1);ctx.strokeStyle='#b1ebff';ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.stroke();
 disc(x-.37*r,y-.4*r,max(.55,r*.27),'#fff');ctx.restore()
}
function fish(x,y,size,angle){
 const im=shark[floor(t*23)%24];
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(-1,1);
 shine(aqua,0,0,size*.79,.39);
 ctx.drawImage(im,-size*.5,-size*.21875,size,size*.4375);
 ctx.restore();
 for(let i=0;i<23;i++){
  let [a,b,c,d,e]=particles[i],m=mod(t*.84+a,1),dx=-size*(.37+.47*m),dy=size*((d-.5)*.13-c*m*.17+.02*sin(t*5+e*8));
  bubble(x+dx*cos(angle)-dy*sin(angle),y+dy*cos(angle)+dx*sin(angle),(1+b*3.1)*s,(1-m)*.77)
 }
}
const sea=makeSeaSound(),langButton=$('language'),app=$('app');
const gameURL=document.querySelector('meta[property="og:url"]').content;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const family=[],trail=[];
let gateIndex=0,arrival=0,finishTop=0,copyTimer=0,sharedRound=0;
const wingCount=()=>min(2,floor(score/10));
function follow(dt){
 trail.push({at:elapsed,y:player,angle:tilt});
 while(trail.length>2&&trail[1].at<elapsed-.66)trail.shift();
 for(let i=0;i<wingCount();i++){
  const at=elapsed-(i?.47:.28);
  const track=trail.find(sample=>sample.at>=at)||trail[trail.length-1];
  const pup=family[i]||(family[i]={y:track.y,angle:track.angle,age:0});
  pup.age+=dt;
  pup.y+=(track.y-pup.y)*(1-exp(-dt*12));
  pup.angle+=(track.angle-pup.angle)*(1-exp(-dt*9));
 }
}
function young(x,y,len,angle,idx){
 const im=shark[floor((t*(idx?28:26)+idx*9+5)%24)];
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 shine(aqua,0,0,len*.81,.21);
 ctx.scale(-1,1);
 ctx.drawImage(im,-len*.50,-len*.21875,len,len*.4375);ctx.restore();
 for(let j=0;j<4;j++){
  const q=mod(t*.88+j*.25+.18*idx,1);
  bubble(x-len*(.41+.28*q),y-len*.17*q,max(.55,len*.022)*(1-.36*q),.54*(1-q))
 }
}
function pod(){
 const length=min(.322*w,.349*h);
 let y0;
 for(let [i,pup] of family.entries()){
  const len=length*(i?.375:.427);
  const ease=reduce?1:1-(1-min(1,pup.age/.79))**3;
  const right=base-length*(i?.543:.46);
  const px=-len*.51+(right+len*.51)*ease;
  const offset=(i?.19:(family.length>1?-.188:-.159))*length;
  const wave=sin(t*3.4+2.5*i)*length*.026;
  let py=clamp(h*pup.y+offset+wave,.065*h,h-.065*h);
  if(i&&abs(py-y0)<length*.22)py=y0+(y0+length*.24<h-.055*h?1:-1)*length*.235;
  if(!i)y0=py;
  young(px,py,len,pup.angle*.84+.045*sin(t*3+i),i);
 }
}
function positionFinish(){
 if(mode==='won')finishTop=$('panel').getBoundingClientRect().top;
}
let still=null;
function surfaceArt(side,ox,areaW){
 const dim=max(1,round(side*dpr));
 const fadeL=ox>=0,fadeR=ox+side<areaW;
 if(!still||still.width!==dim||still.fadeL!==fadeL||still.fadeR!==fadeR){
  still=canvasSprite(dim,(g,n)=>{
   g.drawImage(lantern,0,0,n,n);
   g.globalCompositeOperation='destination-in';
   let depth=g.createLinearGradient(0,0,0,n);
   depth.addColorStop(0,'#000');depth.addColorStop(.64,'#000');depth.addColorStop(1,'#0000');
   g.fillStyle=depth;g.fillRect(0,0,n,n);
   let edge=g.createLinearGradient(0,0,n,0);
   edge.addColorStop(0,fadeL?'#0000':'#000');edge.addColorStop(.115,'#000');
   edge.addColorStop(.81,'#000');edge.addColorStop(1,fadeR?'#0000':'#000');
   g.fillStyle=edge;g.fillRect(0,0,n,n)
  });
  still.fadeL=fadeL;still.fadeR=fadeR;
 }
 ctx.drawImage(still,0,0,side,side)
}
function homecoming(){
 const wide=w/h>=1.2&&w>=500;
 const areaW=wide?w*.515:w, areaH=wide?h:finishTop||h*.72;
 const side=min(1.23*areaW,1.05*areaH), ox=areaW*.5-side*.463,oy=0;
 const under=ctx.createLinearGradient(0,0,0,h);
 under.addColorStop(0,'#063852');under.addColorStop(.55,'#032441');under.addColorStop(1,'#01142c');
 ctx.fillStyle=under;ctx.fillRect(0,0,w,h);
 const u=reduce?4:arrival, enter=1-(1-min(1,u/1.55))**3;
 ctx.save();ctx.translate(ox,oy);
 surfaceArt(side,ox,areaW);
 shine(amber,side*.37,side*.09,.37*side,.15+.045*sin(t*2));
 shine(milk,side*.414,side*.442,.18*side,.09+.14*exp(-(((u-1.24)*4)**2)));
 ctx.restore();
 if(wide){
  const fade=ctx.createLinearGradient(areaW*.75,0,areaW*1.095,0);
  fade.addColorStop(0,'#021b3200');fade.addColorStop(1,'#021b32');
  ctx.fillStyle=fade;ctx.fillRect(areaW*.75,0,w,h)
 }
 for(let i=0;i<44;i++){
  const [a,b,c,d]=particles[i];
  const x=mod(a+.01*sin(t*.6+i),1)*w, y=mod(b-t*.016*(.6+c),1)*h;
  disc(x,y,(.42+.94*d)*s,'rgba(178,230,242,'+(.08+.22*c)+')')
 }
 const length=min(areaW*.5,areaH*.46);
 const fx=areaW*(.39+.19*enter)+length*.012*sin(t*1.45);
 const fy=min(areaH-length*.27,areaH*.79)+length*.025*sin(t*1.85);
 const sy=fy+length*.023;
 young(fx-length*.69,sy-length*.105+sin(3*t)*length*.018,length*.424,-.14,0);
 young(fx-length*.82,sy+length*.151+cos(3*t)*length*.016,length*.365,-.093,1);
 fish(fx,fy,length,-.19+sin(t*1.9)*.026);
 if(u<1.64){
  const q=clamp((u-.15)/1.19,0,1),v=1-(1-q)**2;
  const x=areaW*.596+(ox+side*.434-areaW*.596)*v+.055*side*sin(q*PI);
  const y=areaH*.703+(side*.452-areaH*.703)*v;
  ctx.save();ctx.globalAlpha=min(1,u*5,clamp((1.64-u)/.36,0,1));coin(x,y,side*(.039+.02*v),1.28+q*.9);ctx.restore()
 }
 if(u<.55){ctx.fillStyle='rgba(1,25,48,'+(.55-u)+')';ctx.fillRect(0,0,w,h)}
}
function audioState(){
 const ok=sea.set(soundOn,mode==='play');
 if(!ok){soundOn=false;sound.hidden=true}
 sound.setAttribute('aria-pressed',String(soundOn));
 sound.setAttribute('aria-label',soundOn?L('Mute','소리 끄기'):L('Turn on sound','소리 켜기'))
}
function setMode(m){
 mode=m;pointer=null;keys.clear();target=player;
 let menu=m==='start',p=m==='paused',live=m==='play',win=m==='won',end=win||m==='lost';
 app.dataset.state=m;app.lang=document.documentElement.lang=ko?'ko':'en';
 pause.setAttribute('aria-label',L('Pause','일시정지'));
 langButton.hidden=window.self!==window.top||!(menu||p);
 langButton.textContent=L('한','EN');
 langButton.setAttribute('aria-label',L('한국어로 전환','Switch to English'));
 $('hud').style.opacity=menu?0:1;pause.hidden=!live;$('panel').hidden=live;
 $('panel').classList.toggle('end',end);
 $('tag').textContent=menu?'Hanbok with Sharks':p?L('Swim paused','잠시 멈춤'):L('Coins · ','동전 · ')+score+(end?' / '+goal:'');
 $('title').textContent=menu?'Shark Dash':p?L('Ready?','준비됐나요?'):win?L('She was waiting.','그녀가 기다리고 있었어요.'):L('Game over','게임 종료');
 $('copy').hidden=win;
 if(menu)$('copy').textContent=L('She dropped 30 coins. Bring them home.','그녀가 떨어뜨린 동전 30개, 찾아다 주세요');
 else if(m==='lost')$('copy').textContent=L("She's still waiting.",'그녀가 아직 기다리고 있어요');
 else $('copy').innerHTML=win?'':L('Drag up or down to dodge the ice.<br>Collect 30 coins.','위아래로 끌어 얼음을 피하고<br>동전 30개를 모으세요.');
 $('best').textContent=L('BEST  ','최고 기록  ')+best+' / '+goal;
 $('outlets').hidden=$('run').hidden=!end;
 $('runText').textContent=L('Play Ice Run','아이스 런 하기');
 {const u=new URL($('run').href);u.searchParams.set('lang',ko?'ko':'en');$('run').href=u.href}
 $('channelText').textContent=L('Meet the sharks','상어 만나러 가기');
 $('shareText').textContent=L('Share score','점수 자랑');
 if(loaded)go.textContent=menu?L('Dive in','시작하기'):p?L('Resume','계속하기'):L('Play again','다시 하기');
 $('tip').hidden=!live||elapsed>2.45;
 $('tip').textContent=matchMedia('(pointer:coarse)').matches?L('Drag up or down','위아래로 끌어 보세요'):L('Mouse or up and down keys','마우스 또는 위아래 방향키');
 if(win){arrival=0;positionFinish();sea.fx('home')}
 if(m==='lost')sea.fx('bump');
 audioState()
}
function display(){
 const hearts=seq(3,i=>'<path transform="translate('+(i*20)+',1)" fill="'+(i<lives?'#ff9788':'#c4deed67')+'" d="M9 17C7 14.4 0 10.2 0 5.4A4.9 4.9 0 0 1 9 2.8A4.9 4.9 0 0 1 18 5.4C18 10.2 11 14.4 9 17Z"/>');
 $('life').innerHTML='<svg viewBox="0 0 58 20" aria-hidden="true">'+hearts.join('')+'</svg>';
 $('life').setAttribute('aria-label',L('Lives ','남은 기회 ')+lives);
 $('coins').textContent=score+' / '+goal;
 if(score>best){best=score;try{localStorage.setItem('hws.dash.v1',String(best))}catch{}}
}
async function shareScore(){
 if(mode!=='won'&&mode!=='lost')return;
 const round=sharedRound;
 const text=mode==='won'?L('I brought all 30 coins home in Shark Dash! Can you?','상어의 질주에서 동전 30개를 모두 찾아줬어요! 도전해 보세요.'):
 L('I collected '+score+' of 30 coins in Shark Dash. Can you bring them all home?','상어의 질주에서 동전 30개 중 '+score+'개를 찾았어요. 모두 찾아줄 수 있나요?');
 const url=gameURL+(ko?'?lang=ko':'');
 if(typeof navigator.share==='function'){
  try{await navigator.share({text,url});return}catch(e){if(e?.name==='AbortError')return}
 }
 const message=text+'\n'+url;
 try{
  await navigator.clipboard.writeText(message);
  if(round!==sharedRound)return;
  clearTimeout(copyTimer);
  $('shareText').textContent=L('Copied!','복사 완료');
  copyTimer=setTimeout(()=>{$('shareText').textContent=L('Share score','점수 자랑')},1800)
 }catch{
  if(round===sharedRound)window.prompt(L('Copy your score and the game link','점수와 게임 링크를 복사하세요'),message)
 }
}
$('share').onclick=shareScore;
langButton.onclick=()=>{ko=!ko;setMode(mode);if(mode==='paused')display()};
function gate(x){
 const intro=gateIndex++;
 let level=min(1,elapsed/32),gap=intro===0?.64:intro===1?.59:.46-.146*level,mid=clamp(previous+(random()>.5?1:-1)*(.11+random()*.19),.145+gap*.5,.946-gap*.5);
 if(!gates.length)mid=.51;
 previous=mid;gates.push({x,mid,gap,id:floor(random()*10),gold:[0,1,2].map((i)=>({dx:(i-1)*.101,y:mid+(i===1?-.018:.017),got:false}))})
}
function begin(){
 if(!loaded||mode==='play')return;
 const first=mode==='start';
 if(first&&!manualMute)soundOn=true;
 if(mode!=='paused'){
  sharedRound++;clearTimeout(copyTimer);family.length=trail.length=gateIndex=0;
  lives=3;score=0;elapsed=0;invuln=0;player=target=.51;tilt=0;previous=.51;gates=[];dust=[];gate(.95);display()
 }
 setMode('play');sea.fx('dive');last=performance.now();go.blur()
}
function burst(x,y,warm){
 for(let i=0;i<14;i++){
  let a=random()*tau,r=(45+random()*120)*s;
  dust.push({x,y,vx:r*cos(a),vy:r*sin(a),life:1,warm})
 }
}
function control(dt){
 elapsed+=dt;invuln=max(0,invuln-dt);$('tip').hidden=elapsed>2.45;
 const dy=(keys.has('ArrowDown')||keys.has('s')?1:0)-(keys.has('ArrowUp')||keys.has('w')?1:0);
 if(dy)target=clamp(target+dy*dt*.82,.135,.925);
 let v=(target-player)*(1-exp(-dt*13));player+=v;tilt+=(clamp(v/max(dt,.001)*.46,-.47,.47)-tilt)*(1-exp(-dt*11));
 const speed=.318+.151*min(1,elapsed/32),move=dt*speed;
 progress+=move;follow(dt);
 for(let gate of gates){
  gate.x-=move;
  let d=abs(gate.x-.24);
  if(invuln<=0&&d<.085&&abs(gate.mid-player)>gate.gap/2-.017){
   invuln=1.48;lives--;display();burst(base,player*h,false);if(lives>0)sea.fx('bump');
   if(lives===0){setMode('lost');return}
  }
  for(let c of gate.gold){
   if(!c.got&&abs(gate.x+c.dx-.24)<.083&&abs(player-c.y)<.071){
    c.got=true;score++;burst((gate.x+c.dx)*w,c.y*h,true);if(score<goal)sea.fx('coin');display();if(score===10||score===20)follow(0);
    if(score>=goal){setMode('won');return}
   }
  }
 }
 gates=gates.filter(g=>g.x>-.27);if(gates.at(-1).x<.54)gate(1.17);
 for(let p of dust){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*2.8}dust=dust.filter(q=>q.life>0)
}
function draw(){
 if(mode==='won'){homecoming();return}
 backdrop();
 if(mode==='start'){
  const cx=w*(short?.235:.48),cy=h*(short?.48:.465)+sin(t*2.1)*6,len=min(w*(short?.405:.745),h*.72);
  ice(w*.054,h*.234,w*.097,true,3);ice(w*.955,h*.754,w*.128,false,2);
  for(let i=0;i<3;i++)coin(cx+len*(.21+i*.128),cy-len*(.245+.052*sin(i*1.9+t*1.2)),len*.058,t+i);
  fish(cx,cy,len,-.092+.037*sin(t*1.8))
 }else{
  for(let g of gates){
   let wide=min(.127*w,.195*h);
   ice(g.x*w,h*(g.mid-g.gap/2),wide,true,g.id);ice(g.x*w,h*(g.mid+g.gap/2),wide,false,g.id+1);
   for(let c of g.gold)if(!c.got)coin((g.x+c.dx)*w,c.y*h,min(w*.043,h*.055,23*s),t+c.dx*5)
  }
  pod();
  if(invuln&&mode==='play'&&floor(invuln*9)%2)ctx.globalAlpha=.51;
  fish(base,player*h,min(.322*w,.349*h),tilt);ctx.globalAlpha=1;
  for(let p of dust){ctx.globalAlpha=p.life;if(p.warm)star(p.x,p.y,7*p.life*s);else bubble(p.x,p.y,4*s,p.life)}ctx.globalAlpha=1;
  if(invuln>1.16&&mode==='play'){ctx.fillStyle='rgba(255,72,54,'+(invuln-1.16)*.66+')';ctx.fillRect(0,0,w,h)}
 }
 let g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#001325ba');g.addColorStop(.19,'#00132400');g.addColorStop(.61,'#00132400');g.addColorStop(1,'#000a1b8f');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 if(mode!=='start'&&mode!=='play'){ctx.fillStyle='#001527aa';ctx.fillRect(0,0,w,h)}
}
function loop(now){
 let dt=clamp((now-last)/1000,0,.06);last=now;
 if(mode==='play'||mode==='start'){t+=dt;if(mode==='play')control(dt);else progress+=dt*.067}
 if(mode==='won'){arrival+=dt;if(!reduce)t+=dt}
 draw();requestAnimationFrame(loop)
}
sound.onclick=()=>{
 soundOn=!soundOn;manualMute=!soundOn;audioState();sound.blur();
};
go.onclick=begin;pause.onclick=()=>{setMode('paused');pause.blur()};
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||!loaded)return;
 if(['ArrowUp','ArrowDown','w','s'].includes(e.key)){keys.add(e.key);e.preventDefault()}
 if(!e.repeat&&e.code==='Space'&&!['A','BUTTON'].includes(e.target.tagName)){e.preventDefault();mode==='play'?setMode('paused'):begin()}
 if(e.code==='KeyP'&&!e.repeat){if(mode==='play')setMode('paused');else if(mode==='paused')begin()}
});
window.addEventListener('keyup',e=>keys.delete(e.key));
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='play')setMode('paused');sea.set(false,false)}});
window.addEventListener('blur',()=>{keys.clear();if(mode==='play')setMode('paused')});
canvas.addEventListener('pointerdown',e=>{
 if(mode!=='play'||pointer||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);
 pointer={id:e.pointerId,y:e.clientY,start:player};target=clamp(e.clientY/h,.135,.925)
});
canvas.addEventListener('pointermove',e=>{
 if(mode!=='play'||pointer&&pointer.id!==e.pointerId||!pointer&&e.pointerType!=='mouse')return;
 target=clamp(e.clientY/h,.135,.925)
});
for(let ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>{pointer=null});
setMode('start');
if(typeof ResizeObserver==='function')new ResizeObserver(positionFinish).observe($('panel'));
Promise.all([water,lantern,...shark].map(i=>i.decode())).then(()=>{
 loaded=true;setMode('start');go.disabled=false;last=performance.now();requestAnimationFrame(loop)
}).catch(()=>{go.textContent=L('Reload','다시 불러오기');go.disabled=false;go.onclick=()=>location.reload()});
})();
