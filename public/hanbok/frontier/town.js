import {details} from './details.js?v=037g';
const art = file=>new URL('./'+file+'.webp',import.meta.url).href;
const symbols={
 ride:'M2 14h20M5 14V6h13v8M3 6l2-3h13l2 3M9 7v6m5-6v6M9 17.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 17.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 train:'M4 17V7c0-4 2-5 8-5s8 1 8 5v10l-2 2H6zM4 12h16M5 6h14m-7 0v6m-4 3h.01M16 15h.01M7 19l-3 3m13-3 3 3',
 clock:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M12 6v6l4 2',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 pause:'M8 5v14M16 5v14',full:'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6',
 close:'M6 6l12 12M6 18 18 6',menu:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 sound:'M4 9h4l5-5v16l-5-5H4zM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M4 9h4l5-5v16l-5-5H4zM16 10l5 5m0-5-5 5',
 walk:'M15 3a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 1 1 2.6 0M5 12l3-4 5-1 3 4 4 1M13 7l-2 7 4 3v5M10 16l-4 6',
 key:'M13 8.5a5.5 5.5 0 1 1 2.6 4.7L13 16h-3v3H7v2H3v-4l10-8.5Zm5-2h.1',
 town:'M2 21h20M4 21V9h16v12M2 9l2-5h16l2 5M9 21v-8h6v8M7 4v5m5-5v5m5-5v5',
 play:'M6 3v18l14-9z',tick:'M5 12l5 5L20 6',share:'M13 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M13 19a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M8 10l5-3M8 14l5 3',
 compass:'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0M16 8l-3 6-5 2 3-6z',
 people:'M10 5a3 3 0 1 0 0 6 3 3 0 1 0 0-6M3 20a7 6 0 0 1 14 0M16 5a3 3 0 0 1 0 6M18 14q4 1 4 6',
 coin:'M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
 knock:'M7 13V6a1.6 1.6 0 0 1 3 0v5-7a1.6 1.6 0 0 1 3 0v7-5a1.6 1.6 0 0 1 3 0v6-4a1.6 1.6 0 0 1 3 0v8q0 6-6 6h-1q-3 0-5-3l-4-6q-1-3 2-2z'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[k]+'"/></svg>';
const set=(name,d)=>{try{localStorage.setItem('hws.west037.'+name,JSON.stringify(d))}catch{}};
function read(name,fallback){try{return JSON.parse(localStorage.getItem('hws.west037.'+name))??fallback}catch{return fallback}}
const labels={trail:['메인 스트리트','Main Street'],saloon:['살룬','Saloon'],sheriff:['보안관 사무소','Sheriff’s Office'],station:['기차역','Station'],bank:['은행 금고','Bank Vault'],ranch:['목장','Ranch'],jade:['한복소녀의 집','Jade’s House'],stage:['역마차 길','Stage Road'],rescue:['금고의 비밀','The Secret'],walk:['서부 마을','The Wild West']};
const trail=['trail','saloon','sheriff','bank','station','ranch','jade','stage'];
const street=['Depot','Silk & Co.','Bath House','Sheriff','Stables','Post Office','Telegraph','Clock Shop','Hotel','General Store','Saloon','Photographer','Bakery','Bank','Doctor','Gallery','Maru 037'];
const names=['이글루 입구','한복 체험관','눈 내리는 날','아기곰 깨우기','상어 달리기','추억의 이글루','헤엄치는 글자','거꾸로 된 도시','썰물 산책','수확','상어에게 큰절','눈도 깜빡 안 해요','다시 알람','가족의 부름','출동한 상어들','가족사진','마루037의 집'];
const friends=[['비취 한복소녀','Girl in jade','jade'],['마루037','Maru 037','maru'],['꾸벅이','Kkubeok','bears'],['송이','Song-i','bears'],['포근이','Pogeun','bears'],['먹빛','Meokbit','sharks'],['은빛','Eunbit','sharks']];
function soundscape(onFailure){
 let ac,output,noise,wind,ticker,enabled=false;
 function init(){
  if(!ac)try{
   ac=new (window.AudioContext||window.webkitAudioContext)();
   output=ac.createGain();output.gain.value=0;output.connect(ac.destination);
   noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);
   let d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise;n.loop=true;
   f.type='bandpass';f.Q.value=.83;f.frequency.value=420;g.gain.value=.047;
   n.connect(f).connect(g).connect(output);n.start();wind=f;
  }catch{return false}
  if(ac.state!=='running')ac.resume().catch(()=>{});
  return true
 }
 function hit(delay,hz,amp,decay,air=false){
  if(!enabled||!ac)return;
  let t=ac.currentTime+delay,g=ac.createGain(),s;
  if(air){s=ac.createBufferSource();s.buffer=noise;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=hz;f.Q.value=1.2;s.connect(f).connect(g)}
  else{s=ac.createOscillator();s.frequency.setValueAtTime(hz,t);s.frequency.exponentialRampToValueAtTime(.75*hz,t+decay);s.connect(g)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+decay);g.connect(output);s.start(t);s.stop(t+decay+.02)
 }
 function fx(k){
  if(k==='stamp'&&ac?.state==='running'){
    // The map pauses the music bus. A single dry stamp accompanies the first new mark.
    const t=ac.currentTime,p=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();
    p.buffer=noise;b.type='lowpass';b.frequency.value=670;b.Q.value=1.3;
    g.gain.setValueAtTime(.0001,t);g.gain.setValueAtTime(.0001,t+.084);
    g.gain.linearRampToValueAtTime(.46,t+.088);g.gain.exponentialRampToValueAtTime(.0001,t+.23);
    p.connect(b).connect(g).connect(ac.destination);p.start(t+.082);p.stop(t+.24)
  }
  if(k==='creak'&&enabled&&ac){
    const t=ac.currentTime,p=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();
    p.buffer=noise;b.type='bandpass';b.Q.value=23;
    b.frequency.setValueAtTime(730,t);b.frequency.linearRampToValueAtTime(494,t+.24);b.frequency.linearRampToValueAtTime(591,t+.38);
    g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.18,t+.09);g.gain.exponentialRampToValueAtTime(.002,t+.39);
    p.connect(b).connect(g).connect(output);p.start(t);p.stop(t+.4);hit(.31,196,.013,.11)
  }
  if(k==='hoof'){[0,.146,.344,.426].forEach((d,i)=>{hit(d,96+i*12,.058,.2);hit(d,850,.094,.095,true)})}
  if(k==='key'){[0,.14,.235].forEach((d,i)=>{hit(d,3600,.14,.15,true);hit(d,1850+i*97,.033,.12)})}
  if(k==='knock'){for(const t of [0,.22,.865,1.16]){let a=t>.5?.56:1;hit(t,160*a,.23*a,.32);hit(t,740*a,.32*a,.154,true);hit(t,510*a,.092*a,.23)}}
  if(k==='open'){hit(0,450,.21,.44,true);hit(.27,69,.22,.64);for(let i=0;i<16;i++)hit(.36+i*.056,2000+Math.random()*2600,.128,.105,true)}
  if(k==='brake'){
    hit(0,1930,.115,2.05,true);hit(.069,135,.08,.41);hit(.44,107,.052,.36)
  }
  if((k==='whistle'||k==='depart')&&enabled&&ac){
    const start=ac.currentTime;
    // Narrow resonances of a steam whistle emerge through escaping air.
    for(let [d,duration] of k==='depart'?[[0,.46],[.61,.67]]:[[0,1.28]]){
      hit(d,1864,.133,duration+.45,true);
      for(const [freq,amp] of [[311,.025],[397,.014],[553,.008],[782,.003]]){
       const whistle=ac.createOscillator(),level=ac.createGain(),at=start+d;
       whistle.frequency.setValueAtTime(freq*.955,at);
       whistle.frequency.linearRampToValueAtTime(freq,at+.105);
       whistle.frequency.linearRampToValueAtTime(freq*.99,at+duration*.85);
       whistle.frequency.exponentialRampToValueAtTime(freq*.947,at+duration+.06);
       level.gain.setValueAtTime(.00001,at);level.gain.linearRampToValueAtTime(amp,at+.105);
       level.gain.linearRampToValueAtTime(amp*.64,at+duration*.8);
       level.gain.exponentialRampToValueAtTime(.00001,at+duration+.59);
       whistle.connect(level).connect(output);whistle.start(at);whistle.stop(at+duration+.6)
      }
    }
  }
  if(k==='steam')hit(0,1320,.09,2.6,true)
 }
 // Only the separately mastered 30s excerpt is delivered to the browser.
 const disc=document.createElement('audio');disc.preload='none';disc.hidden=true;
 disc.src=new URL('./knocking-30.m4a',import.meta.url).href;
 let volume,filter,pan,starting=false,lastLevel=-1,allowed=true,denied=false;
 function stopSong(){
   if(!disc.paused||starting)disc.pause();
   lastLevel=-1;
   if(volume){volume.gain.cancelScheduledValues(ac.currentTime);volume.gain.setTargetAtTime(0,ac.currentTime,.021)}
 }
 function music(level=0,angle=0,inside=false){
   if(!enabled||!allowed||level<=.0001||denied||disc.ended){if(lastLevel>=0)stopSong();return}
   if(!volume){
     const source=ac.createMediaElementSource(disc);
     filter=ac.createBiquadFilter();filter.type='lowpass';filter.Q.value=-2.4;
     volume=ac.createGain();volume.gain.value=0;
     source.connect(filter).connect(volume);
     if(ac.createStereoPanner){pan=ac.createStereoPanner();volume.connect(pan).connect(output)}
     else volume.connect(output)
   }
   if(!starting&&disc.paused){
     starting=true;disc.play().catch(e=>{if(e.name!=='AbortError'){denied=true;onFailure()}}).finally(()=>starting=false)
   }
   const gain=inside?.68:.495*level;
   if(Math.abs(lastLevel-gain)>.003){
     volume.gain.setTargetAtTime(gain,ac.currentTime,.192);
     filter.frequency.setTargetAtTime(inside?19200:560+4500*level*level,ac.currentTime,.17);lastLevel=gain
   }
   if(pan&&Math.abs(pan.pan.value-angle)>.016)pan.pan.setTargetAtTime(angle,ac.currentTime,.19)
 }
 function allow(play){
   allowed=play;
   if(!play)stopSong();
   else {denied=false;if(disc.ended)disc.currentTime=0}
 }
 function hoof(distance){
   if(!enabled||distance>16)return;
   const v=.108*(1-distance/16)**2;
   for(let d of [0,.096]){hit(d,108,v,.21);hit(d,813,v*1.14,.088,true)}
 }
 function mute(){stopSong();enabled=false;clearInterval(ticker);if(ac)output.gain.setTargetAtTime(0,ac.currentTime,.028)}
 function enable(){if(enabled)return true;if(!init())return false;enabled=true;output.gain.setTargetAtTime(.82,ac.currentTime,.04);ticker=setInterval(()=>{wind.frequency.setTargetAtTime(215+Math.random()*420,ac.currentTime,1.25)},2300);return true}
 return {enable,mute,fx,disc,allow,active:()=>allowed&&!disc.ended&&!denied,hoof,music}
}
export async function mount(host,dialog,rows,api){
 const root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s);
 const t=(ko,en)=>api.lang()?ko:en, name=k=>t(...labels[k]);
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./town.css?v=037g',import.meta.url).href;
 const ready=new Promise((ok,no)=>{css.onload=ok;css.onerror=no});
 root.append(css);
 const section=document.createElement('div');section.className='screen';
 section.innerHTML=`
 <div class="haze"></div><div class="view"><div class="frame"><img alt=""><video class="reel" playsinline muted loop preload="none" disablepictureinpicture aria-hidden="true"></video><div class="weather" aria-hidden="true"></div><div id="pins"></div></div></div>
 <div class="roomNav" hidden><button class="control" data-do="left">${icon('left')}</button><button class="control" data-do="right">${icon('right')}</button></div>
 <div id="three" hidden></div><div class="mask"></div><div class="glow" aria-hidden="true"></div><div class="wash"></div>
 <div class="top"><div class="ctl"><button class="control" data-do="exit">${icon('close')}</button><button class="control" data-do="motion" hidden></button><button class="control" data-do="dismiss" hidden>${icon('close')}</button><button class="control" data-do="twilight" hidden>${icon('clock')}</button><button class="control film" data-do="cinema" hidden></button></div>
 <div class="brand"><span>MARU 037</span><h1></h1></div>
 <div class="ctl"><button class="control" data-do="pause" hidden></button><button class="control key" data-do="hint">${icon('key')}</button><button class="control" data-do="sound"></button></div></div>
 <div id="message" role="status" hidden></div>
 <div class="base"><div id="tip" aria-live="polite"></div><div id="actions"></div><nav></nav></div>
 <div class="sheet" hidden><aside role="dialog" aria-modal="true" tabindex="-1"></aside></div>`;
 root.append(section);await ready;
 let audio=soundscape(()=>{labelSong();toast(t('축음기를 눌러 재생해 주세요.','Tap the gramophone to play.'))}),on=!!read('sound',api.sound()),scene='trail',prev='trail',step=Math.max(0,Math.min(3,Number(read('step',0))||0)),live=false,tab=0,timeout,actTimer,walk,pending,task=0,focus,near=-1,streetView=false,autoTarget=-1,visit=0;
 const saved=k=>{let a=read(k,[]);return new Set(Array.isArray(a)?a:[])},seen=saved('seen'),doors=saved('doors');
 const photo=$('img'),pins=$('#pins'),actions=$('#actions'),sheet=$('.sheet'),aside=$('aside'),nav=$('nav'),tip=$('#tip'),three=$('#three'),frame=$('.frame'),ctl=k=>$('[data-do="'+k+'"]');
 const btn=(id,label,sym,cl='')=>'<button class="'+cl+'" data-do="'+id+'">'+(sym?icon(sym):'')+label+'</button>';
 const path=k=>art(k==='saloon'||k==='sheriff'?'inside-'+k:k==='trail'&&host.clientWidth/host.clientHeight>=1.2?'sunset':k);
 const caption=n=>api.lang()?names[n]:rows[n].name;
 const unlocked=()=>step===3;
 const act=(id,ko,en,sym,main=true)=>btn(id,t(ko,en),sym,main?'primary':'glass');
 const accessible=(el,v)=>{el.setAttribute('aria-label',v);el.title=v};
 const scenes=k=>k==='bank'&&unlocked()?'rescue':k;
 const posMap={saloon:10,station:0,sheriff:3,bank:13,rescue:13,ranch:4,jade:1,stage:8};
 const matches={0:'station',1:'jade',3:'sheriff',4:'ranch',8:'stage',10:'saloon',13:'bank',16:'jade'};
 function toast(s,ms=2300){clearTimeout(timeout);let e=$('#message');e.textContent=s;e.hidden=!s;if(s)timeout=setTimeout(()=>e.hidden=true,ms)}
 // Specks in the saloon, escaping steam at the depot and sunlit sand at road height.
 const weather=$('.weather'),motions=matchMedia('(prefers-reduced-motion: reduce)');
 let lastWeather='',project=false,stopped=false,playingNow=false,failedMedia=false,askedPlay=false;
 const picture=$('.reel'),cinema=ctl('cinema'),pauseButton=ctl('pause'),dismiss=ctl('dismiss');
 const compact=()=>host.clientWidth/Math.max(1,host.clientHeight)<.8;
 const automatic=()=>!motions.matches&&!navigator.connection?.saveData&&compact();
 const moving=()=>scene==='trail'&&!failedMedia&&(project||automatic());
 const room=()=>scene==='saloon'||scene==='sheriff',view=$('.view');
 let offset=0,range=0,drag=null,far=13.2,angle=-.26;
 section.append(audio.disc);
 const allowSong=()=>on&&audio.active();
 const quiet=()=>motions.matches||!!net?.saveData;
 const life=details({section,frame,pins,aside,photo,picture,disc:audio.disc,read,set,fx:audio.fx,on:()=>live&&on&&dialog.open&&!sheet.hidden,quiet});
 audio.disc.addEventListener('timeupdate',life.timing);
 function labelSong(){
   life.timing();
   const playing=allowSong(),b=ctl('song');
   if(b){b.innerHTML=icon(playing?'pause':'play')+t(playing?'주제곡 2 멈춤':'주제곡 2 재생',playing?'Pause theme':'Play theme');b.setAttribute('aria-pressed',String(playing))}
   const gram=ctl('gram');
   if(gram){accessible(gram,t(playing?'축음기 일시정지':'축음기 켜기',playing?'Pause gramophone':'Play gramophone'));gram.innerHTML=icon(playing?'pause':'play')}
   section.classList.toggle('spinning',scene==='saloon'&&playing&&!audio.disc.paused&&audio.disc.readyState>=2)
 }
 for(const event of ['ended','playing','pause','waiting'])audio.disc.addEventListener(event,labelSong);
 function streetMix(distance,side,hooves){
   far=distance;angle=Math.max(-.83,Math.min(.83,side/distance*.72));
   if(scene==='walk'&&on){
     audio.music(Math.max(0,Math.min(1,(19-distance)/15))**1.5,angle);
     if(hooves<16)audio.hoof(hooves)
   }
 }
 function panBy(v,animated=false){
   offset=Math.max(-range,Math.min(range,v));
   frame.style.transition=animated&&!motions.matches?'transform .46s cubic-bezier(.2,.66,.26,1)':'';
   frame.style.transform='translate3d('+offset+'px,0,0)';
   ctl('left').disabled=offset>=range-1;ctl('right').disabled=offset<=1-range
 }
 function shift(dir){panBy(offset+dir*Math.min(host.clientWidth*.69,range),true)}
 view.addEventListener('pointerdown',e=>{
   if(!room()||drag||e.button!==0||e.target.closest('button'))return;
   drag={id:e.pointerId,x:e.clientX,at:offset};view.setPointerCapture(e.pointerId)
 });
 view.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)panBy(drag.at+e.clientX-drag.x)});
 for(const k of ['lostpointercapture','pointerup','pointercancel'])view.addEventListener(k,e=>{if(drag?.id===e.pointerId)drag=null});
 section.addEventListener('keydown',e=>{
   if(!room()||busy()||!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();shift(e.key==='ArrowLeft'?1:-1)
 });
 const ambient=(key,wide)=>{
   const id=key+wide;if(id===lastWeather)return;lastWeather=id;
   weather.replaceChildren();weather.dataset.view=key;
   const spot=(kind,x,y,size,tempo,start=0)=>{
     const a=document.createElement('i');a.className=kind;
     a.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'%;animation-duration:'+tempo+'s;animation-delay:-'+start+'s';
     weather.append(a)
   };
   const air=(kind,number,x,y,w,d)=>{for(let n=0;n<number;n++)spot(kind,x+Math.random()*4,y+Math.random()*4,w*(.65+Math.random()*.8),d+Math.random()*1.2,n*d/number)};
   if(key==='trail'&&wide){
     spot('lamp',14.7,20.7,13,2.5);spot('lamp',13.98,61.7,7,3.45);
     spot('lamp',94.8,42,8,2.3);spot('sun',35.6,10.9,28,11);
     air('smoke',8,54.9,43,5.4,4.1);air('sand',6,22,79,27,7)
   }
   if(key==='saloon'){
     spot('lamp',4.8,59,11,2.46);spot('lamp',50,5,15,3.4);spot('lamp',15,25,9,2.6);
     spot('beam',18,9,34,9);spot('shine',46,41,12,4.4)
   }
   if(key==='sheriff'){spot('lamp',16.5,39,15,3.2);spot('lamp',96.4,29,7,2.7);spot('beam',14,15,33,10)}
   if(key==='station'){
     air('steam',11,50,66,23,3.35);air('soot',9,68,19,20,2.8);
     spot('lamp',73.2,34.4,20,2.4)
   }
   if(key==='stage'){air('sand',8,3,72,24,3.8);air('sand',5,43,79,28,4.8)}
   if(key==='ranch'){spot('sun',8,9,57,9);air('sand',5,15,78,23,7.4)}
   if(key==='jade'){spot('lamp',28.7,16,23,2.34);spot('sun',34,5,41,9)}
   if(key==='bank'){spot('lamp',92,10,16,3.2);spot('shine',37,43,11,4.7)}
   if(key==='rescue'){spot('sun',79,85,40,4.1);spot('shine',55,92,10,3.9);spot('shine',73,83,8,5.9,1.4)}
 };
 function controls(){
   const view=scene==='trail',visible=moving(),only=project&&view;
   section.classList.toggle('cinema',only);section.classList.toggle('live-shot',visible&&playingNow);
   ctl('twilight').hidden=scene!=='walk'||!!passage;accessible(ctl('twilight'),t('시간 바꾸기 · 밤 / 낮 / 자동','Time of day · Night / Day / Auto'));
   section.classList.toggle('room',room());$('.roomNav').hidden=!room();
   accessible(ctl('left'),t('왼쪽 보기','Look left'));accessible(ctl('right'),t('오른쪽 보기','Look right'));
   cinema.hidden=!view||only||failedMedia;
   pauseButton.hidden=!(view&&visible);dismiss.hidden=!only;
   cinema.innerHTML=icon(visible?'full':'play')+'<span>'+t('마루의 인사','Maru’s hello')+'</span>';
   accessible(cinema,visible?t('영상만 보기','View film'):t('마루의 인사 재생','Play Maru’s hello'));
   accessible(dismiss,t('마을로 돌아가기','Back to town'));
   accessible(pauseButton,stopped?t('재생','Play'):t('잠시 멈춤','Pause'));
   pauseButton.innerHTML=icon(stopped?'play':'pause');
   for(const a of [pins,$('.base'),ctl('exit'),ctl('hint')])a.inert=only
 }
 // A room owns one silent local clip. No source is requested until the room is visible.
 const films=new Set(['station','saloon','ranch','sheriff','jade','bank','stage']);
 const motionButton=ctl('motion'),net=navigator.connection;
 let clip=null,clipStopped=false,unavailable='';
 function updateMotion(){
   motionButton.hidden=!clip||!clip.classList.contains('ready');
   motionButton.innerHTML=icon(clipStopped?'play':'pause');
   accessible(motionButton,clipStopped?t('배경 영상 재생','Play scene'):t('배경 영상 정지','Pause scene'))
 }
 function removeClip(){
   const old=clip;
   if(!old)return;
   clip=null;clipStopped=false;section.classList.remove('animated');
   old.pause();old.remove();old.removeAttribute('src');old.load();updateMotion()
 }
 function sceneVideo(blocked){
   if(unavailable!==scene)unavailable='';
   const allowed=live&&!opening&&films.has(scene)&&!motions.matches&&!net?.saveData&&unavailable!==scene;
   if(clip&&(!allowed||clip.dataset.place!==scene))removeClip();
   if(!allowed)return;
   if(blocked||clipStopped){clip?.pause();return}
   if(!clip){
     const v=clip=document.createElement('video');
     v.className='scene-video';v.dataset.place=scene;
     if(scene==='sheriff'){
       v.dataset.tip='2.29';
       v.addEventListener('timeupdate',()=>{if(clip===v)life.follow(v)})
     }
     v.muted=v.defaultMuted=v.loop=v.playsInline=v.disablePictureInPicture=true;
     v.setAttribute('aria-hidden','true');v.setAttribute('playsinline','');v.setAttribute('muted','');
     v.addEventListener('playing',()=>{
       if(clip!==v)return;
       if(busy()||clipStopped){v.pause();return}
       v.classList.add('ready');section.classList.add('animated');updateMotion()
     });
     v.addEventListener('error',()=>{if(clip===v){unavailable=scene;removeClip()}});
     frame.insertBefore(v,weather);
     v.src=new URL('./live-'+scene+'.mp4',import.meta.url).href
   }
   const current=clip;
   if(current.paused)current.play().catch(e=>{
     if(clip!==current||e.name==='AbortError'||busy()||clipStopped)return;
     unavailable=scene;removeClip()
   })
 }
 function playScene(){
   const blocked=busy(),showMotion=moving();
   sceneVideo(blocked);
   section.classList.toggle('sleep',blocked||stopped&&showMotion||clipStopped);
   if(blocked||!showMotion||stopped){picture.pause();return}
   if(!picture.hasAttribute('src'))picture.src=new URL('./hello.mp4?v=037b',import.meta.url).href;
   picture.volume=.78;picture.muted=!on;
   if(picture.paused&&!askedPlay){
     askedPlay=true;
     picture.play().catch(async e=>{
       if(e.name==='AbortError'||busy()||!moving())return;
       if(!picture.muted){picture.muted=true;try{await picture.play();return}catch{}}
       stopped=true;controls()
     }).finally(()=>{askedPlay=false})
   }
 }
 function filmOnly(value){
   project=value;
   if(value)stopped=false;
   layout();sync();
   (value?dismiss:cinema).focus({preventScroll:true})
 }
 picture.addEventListener('playing',()=>{if(!playingNow){playingNow=true;layout()}controls()});
 picture.addEventListener('error',()=>{failedMedia=true;project=false;playingNow=false;stopped=false;layout();controls();playScene()});
 const motionChanged=()=>{layout();playScene()};motions.addEventListener('change',motionChanged);net?.addEventListener?.('change',motionChanged);
 function soundUI(){
  const b=ctl('sound');b.innerHTML=icon(on?'sound':'mute');b.setAttribute('aria-pressed',String(on));accessible(b,on?t('소리 끄기','Mute'):t('소리 켜기','Sound on'));
  ctl('hint').style.color=step?'#ffd288':'inherit';ctl('hint').innerHTML=icon(unlocked()?'tick':'key');accessible(ctl('hint'),help());
  accessible(ctl('exit'),t('체험관으로 나가기','Exit town'))
 }
 function help(){return [t('마루가 입에 문 열쇠를 찾아보세요.','Find the key in Maru’s mouth.'),t('황동 열쇠를 얻었어요. 은행으로 가세요.','Take the brass key to the bank.'),t('안에서 대답이 왔어요. 열쇠를 돌려보세요.','Someone answered. Turn the key.'),t('마루와 함께 아기곰을 구했어요!','You and Maru rescued the cub!')][step]}
 const busy=()=>!live||!dialog.open||!sheet.hidden||document.hidden||!!document.querySelector('dialog[open]:not(#town43)');
 function sync(){
  playScene();
  if(busy()){audio.mute();walk?.pause();passage?.pause();return}
  if(on)audio.enable();else audio.mute();
  if(scene==='walk'){walk?.resume();passage?.resume();streetMix(far,angle*far/.72,Infinity)}
  else audio.music(scene==='saloon'?1:0,0,true);
  labelSong()
 }
 function advance(n){step=n;set('step',step);soundUI()}
 function layout(){
  if(!live||scene==='walk')return;
  const w=host.clientWidth,h=host.clientHeight,home=scene==='trail',wide=w/h>=1.2,movie=moving()&&playingNow,ratio=room()?2:movie?9/16:home?(wide?2:.8):1;
  controls();ambient(scene,wide);
  const file=path(scene);
  if(photo.src!==file){photo.src=file;section.style.setProperty('--view','url("'+file+'")')}
  let width;
  if(room())width=Math.max(w*1.11,h*1.49);
  else if(movie)width=project?Math.min(w,h*9/16):Math.min(w*1.004,h*.512);
  else if(home)width=wide?Math.max(w,Math.min(h*2,w*1.109)):Math.max(w,Math.min(h*.8,w*1.065));
  else width=Math.max(Math.min(w,h),Math.min(Math.max(w,h),Math.min(w,h)*1.34));
  const height=width/ratio;
  frame.style.width=width+'px';frame.style.height=height+'px';
  frame.style.top=(project?h*.5:home?h*.485:room()?Math.min(h*.426,h*.74-height*(scene==='sheriff'?.31:.165)):h*.452)+'px';
  life.setup(scene,home?(movie?'movie':wide?'wide':'portrait'):'');
  range=room()?Math.max(0,(width-w)/2):0;panBy(offset);
  const mask=height<h*.97?'linear-gradient(transparent,#000 8%,#000 92%,transparent)':width<w*.995?'linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)':'none';
  picture.style.maskImage=project?'none':height<h*.97?'linear-gradient(transparent,#000 4%,#000 95%,transparent)':'none';picture.style.webkitMaskImage=picture.style.maskImage;
  frame.style.setProperty('--clip-edge',mask);
  vault.style.setProperty('--border-mask',mask);photo.style.maskImage=mask;photo.style.webkitMaskImage=mask;
  const spot=(id,label,ax,ay,gold=false,sym='key',flip=false)=>{
   let x=(w-width)*.5+ax*width,y=(home?h*.485:h*.452)+(ay-.5)*height;
   const side=Math.min(72,w*.155);
   x=Math.max(side,Math.min(w-side,x));y=Math.max(96,Math.min(h-(h<550?84:142),y));
   return '<button class="hot '+(gold?'gold ':'')+(flip?'flip':'')+'" style="left:'+((x-(w-width)/2)/width*100)+'%;top:'+((y-(home?h*.485:h*.452)+height*.5)/height*100)+'%" data-do="'+id+'"><span class="pulse">'+(gold?icon(sym):'')+'</span><span class="tag">'+label+'</span></button>'
  }
  pins.innerHTML='';
  if(room()){
    if(scene==='saloon')pins.innerHTML='<button class="control gram" data-do="gram"></button>';
    else {
     pins.innerHTML='<button class="poster" data-do="family-2"></button>';
     accessible(ctl('family-2'),t('마루 037 수배지 보기','See Maru 037'))
    }
    labelSong()
  }
  if(scene==='bank'&&step>0&&!opening){
    const target=step===1?'knock':'unlock';
    pins.innerHTML='<button class="safe-hit" data-do="safe-object"></button>';
    accessible(ctl('safe-object'),target==='knock'?t('금고를 두드리기','Knock on the vault'):t('금고 열쇠 돌리기','Turn the brass key'))
  }
  if(home){
   let items=wide?[['saloon',.295,.279],['station',.534,.411],['sheriff',.851,.488],['bank',.93,.26]]:[['saloon',.267,.275],['station',.518,.342],['sheriff',.846,.54],['bank',.859,.283]];
   if(movie)items=[['saloon',.171,.267],['station',.496,.331],['sheriff',.809,.539],['bank',.858,.235]];else if(h<500)items=[['saloon',.278,.301],['station',.49,.415],['sheriff',.832,.517],['bank',.925,.27]];
   pins.innerHTML='<button class="dog-hit" tabindex="-1" aria-hidden="true" data-do="dog" style="left:'+(movie?29:wide?25:40)+'%;top:78%"></button>'+items.map(([id,x,y])=>spot(id,id==='sheriff'?t('보안관','Sheriff'):id==='bank'?t('은행','Bank'):name(id),x,y,id==='bank'&&step>0&&step<3)).join('')+
   spot(!step?'getkey':'jade',!step?t('열쇠 받기','Take key'):t('마루','Maru'),movie?.591:wide?.387:.615,movie?.777:wide?.752:.765,!step,'key',true);
  }
 }
 const resize=new ResizeObserver(()=>{layout();playScene()});resize.observe(host);
 let riding=false,arrived=false;
 function trip(k){
   if(k==='off'){riding=arrived=false;section.classList.remove('riding');return}
   if(!live||scene!=='walk')return;
   if(k==='depot')return show('station',true);
   if(k==='step')return audio.hoof(.6);
   if(k==='whistle'||k==='brake'||k==='depart'||k==='creak'){audio.fx(k);return}
   riding=true;arrived=k==='arrive';near=-1;
   section.classList.add('riding');
   $('h1').textContent=arrived?t('037호 도착','No. 037'):t('역마차 투어','Stagecoach');
   tip.textContent=arrived?t('기차역에 도착했습니다.','Welcome to the depot.'):t('큰길을 따라 기차역으로','Main Street to the depot');
   actions.innerHTML=arrived?act('station','기차역으로','At the depot','train')+act('tour','한 번 더','Ride again','ride',false):
      act('alight','여기서 내리기','Get off here','walk',false);
   bar()
 }
 // A camera pass rendered from this street, requested only if there is no WebGL.
 // Reuse the same speaker, station clock and doors as the interactive tour.
 let passage=null,flatTour=false;
 function filmRide(){
   flatTour=true;
   const screen=document.createElement('video');
   screen.playsInline=true;screen.defaultMuted=screen.muted=true;
   screen.disablePictureInPicture=true;screen.disableRemotePlayback=true;
   accessible(screen,t('큰길에서 037호 기차역까지 마차 투어','Coach ride to the 037 steam train'));
   screen.src=new URL('./coach-037.mp4',import.meta.url).href;
   three.replaceChildren(screen);three.classList.add('film-ride');
   let prevTime=0,beat=0,frameId=0,manual=motions.matches,stop='trail';
   function track(){
     frameId=0;
     if(passage?.screen!==screen||screen.paused||busy())return;
     const u=screen.currentTime;
     const distance=76.2/13.5*(u<2?.25*u*u:u<13?u-1:u<16?13.5-(16-u)**2/6:13.5);
     const feet=Math.floor(distance/.98);
     if(feet!==beat&&u>.42&&u<15.36)trip('step');
     beat=feet;
     if(prevTime<11.87&&u>=11.87)trip('whistle');
     if(prevTime<16.34&&u>=16.34)trip('brake');
     prevTime=u;
     streetMix(Math.hypot(7.4,12.6-distance),-7.4,Infinity);
     const door=distance<5?'trail':distance<10?'saloon':distance<15?'bank':distance<26?'sheriff':distance<44?'jade':distance<61?'ranch':distance<70?'stage':'station';
     if(stop!==door){stop=door;tip.textContent=name(door)}
     frameId=requestAnimationFrame(track)
   }
   function broken(){
     if(passage?.screen!==screen)return;
     show('station');toast(t('기차역 사진으로 둘러보세요.','Explore the station by photo.'))
   }
   function waiting(){
     if(passage?.screen!==screen||busy())return;
     manual=true;
     actions.innerHTML=act('ride-play','투어 재생','Play ride','play')+act('station','기차역으로','Station','train',false)
   }
   function resume(){
     if(manual||screen.ended||!screen.paused||busy())return;
     screen.play().catch(e=>{if(e.name!=='AbortError')waiting()})
   }
   screen.onplaying=()=>{
     if(passage?.screen!==screen||busy()){screen.pause();return}
     if(!frameId)track()
   };
   screen.onended=()=>{if(passage?.screen===screen)trip('arrive')};
   screen.onerror=broken;
   passage={screen,resume,pause:()=>screen.pause(),stop:()=>stop,
     play(){manual=false;trip('board');resume()},
     close(){
       cancelAnimationFrame(frameId);screen.onplaying=screen.onended=screen.onerror=null;
       screen.pause();screen.removeAttribute('src');screen.load();screen.remove();three.classList.remove('film-ride')
     }
   };
   trip('board');controls();if(manual)waiting();sync()
 }
 function endTrip(reset=false){
   if(passage){passage.close();passage=null}
   if(riding)walk?.leaveRide(reset);
   trip('off')
 }
 // The bank door and the photograph behind it share the right hinge.
 const vault=document.createElement('div');vault.className='safe';vault.hidden=true;
 vault.setAttribute('aria-hidden','true');
 vault.innerHTML='<div class="safe-reveal"></div><div class="safe-panel"><div class="dial"></div><svg viewBox="0 0 68 112" class="brass"><path d="M34 8V69M34 28H19M34 37H25M34 72a13 13 0 1 0 0 25 13 13 0 1 0 0-25M34 76C18 55 1 78 22 88M34 76C50 55 67 78 46 88"/><path d="M34 4V68M28 48h12M28 53h12"/></svg></div>';
 frame.insertBefore(vault,pins);
 let opening=false;
 function resetSafe(){
   vault.hidden=true;opening=false;
   section.classList.remove('opening','rescued');
 }
 function openSafe(){
   if(opening||scene!=='bank'||step!==2)return;
   advance(3);
   if(motions.matches){audio.fx('open');show('rescue',streetView);return}
   opening=true;removeClip();vault.hidden=false;
   section.classList.add('opening');
   for(const b of actions.children)b.disabled=true;
   tip.textContent=t('찰칵…','Click…');audio.fx('key');
   const serial=task;
   actTimer=setTimeout(()=>{
     if(!live||task!==serial)return;
     if(!busy())audio.fx('open');
     actTimer=setTimeout(()=>{
       if(live&&task===serial)show('rescue',streetView)
     },1180)
   },610)
 }
 function bar(){
  const home=scene==='trail',walking=scene==='walk';
  nav.classList.toggle('stage-line',home);
  nav.innerHTML=(home?act('walk','마을 걷기','Walk','walk'):act(walking||!streetView?'trail':'walk',walking||!streetView?'큰길로':'거리로',walking||!streetView?'Main St.':'Walk',walking||!streetView?'town':'walk'))+
   (home?btn('tour',t('마차 투어','Ride'),'ride'):'')+btn('map',t('지도','Map'),'menu')+btn('friends',t('친구 찾기','Friends'),'people');
  if(!home&&!walking)nav.insertAdjacentHTML('beforeend',btn('doors','17', 'compass'));
  if(ctl('doors'))accessible(ctl('doors'),t('17개 이야기','17 stories'));
 }
 function show(k,fromStreet=false){
  resetSafe();endTrip(k==='trail');project=false;k=scenes(k);task++;clearTimeout(actTimer);toast('');
  if(k==='walk')return goWalk();
  if(scene==='walk')walk?.pause();
  streetView=fromStreet;prev=scene;scene=k;drag=null;offset=0;
  three.hidden=true;$('.view').hidden=false;$('.haze').hidden=false;
  section.classList.remove('walking','in','receiving');void section.offsetWidth;section.classList.add('in');
  $('h1').textContent=k==='trail'?'THE WILD WEST':name(k);
  section.classList.toggle('rescued',k==='rescue');
  photo.alt=name(k);seen.add(k==='rescue'?'bank':k);set('seen',[...seen]);bar();layout();soundUI();sync();
  let text='',opts='';
  switch(k){
   case 'trail':text=help();break;
   case 'saloon':text=t('주제곡 2 · Who’s Knocking? · 30초','Theme II · Who’s Knocking? · 30s');opts=act('song','주제곡 2 재생','Play theme','play')+act('record','CD 감상실','Play records','coin',false);break;
   case 'sheriff':text=step?help():t('“마루가 은행 열쇠를 물고 달아났소!”','“Maru made off with the bank key!”');opts=step?act('bank','은행으로','Visit bank','key'):act('jade','마루 만나기','Find Maru','people');break;
   case 'station':audio.fx('steam');text=t('037호가 잠시 머무는 역입니다.','The 037 stops here before the pass.');opts=act('tour','마차 투어','Ride through town','ride')+act('stage','역마차 길','Stage Road','compass',false);break;
   case 'stage':audio.fx('hoof');text=t('말발굽 소리가 목장으로 이어집니다.','Follow the hoofbeats to the ranch.');opts=act('tour','기차역까지 타기','Ride to depot','ride')+act('ranch','목장으로','Visit ranch','compass',false);break;
   case 'ranch':audio.fx('hoof');text=t('울타리 너머로 노란 리본이 보였어요.','A yellow ribbon flashed past the fence.');opts=act('jade','마루 따라가기','Follow Maru','people');break;
   case 'jade':text=!step?t('마루가 열쇠를 건넵니다.','Maru has a key for you.'):help();opts=!step?act('getkey','열쇠 받기','Take key','key'):act('bank','은행으로','Visit bank','key');break;
   case 'bank':text=!step?t('은행 금고가 잠겼어요. 열쇠는 어디 있을까요?','The vault is locked. Who has the key?'):step===1?t('금고 안에서 인기척이 납니다.','Something stirred inside the vault.'):help();opts=!step?act('trail','마루 찾기','Find Maru','people'):step===1?act('knock','똑똑 두드리기','Knock twice','knock'):act('unlock','열쇠 돌리기','Turn the key','key');break;
   case 'rescue':text=t('“꾸벅아, 여기 있었구나!”','“There you are, Kkubeok!”');opts=act('family-3','꾸벅이 만나기','Meet Kkubeok','people')+act('restart','다시 하기','Replay','key',false);break;
  }
  if(k!=='trail'&&k!=='saloon'&&k!=='rescue'&&posMap[k]!==undefined)opts+=btn('film-'+posMap[k],caption(posMap[k]),'play','glass');
  tip.textContent=text;actions.innerHTML=opts;labelSong();
  if(k==='bank'){const hint=new Image();hint.src=art('rescue')}
 }
 function openSheet(n=0){
  if(sheet.hidden){focus=root.activeElement;sheet.hidden=false;for(let a of section.children)if(a!==sheet)a.inert=true;sync()}
  tab=n;drawSheet();aside.scrollTop=0;aside.focus({preventScroll:true})
 }
 function drawSheet(){
  life.stopStamps();
  const heads=[t('마을 지도','Places'),t('이야기 17','Stories · 17'),t('친구 찾기','Friends')];
  let content='';
  if(!tab)content='<div class="note">'+t('다녀온 곳','Visited')+'<span>'+seen.size+' / 8</span></div><div class="poi">'+trail.map(k=>'<button class="card'+(seen.has(k)?' visited':'')+'" data-do="'+k+'" style="--pic:url('+art(k)+')"><span>'+name(k)+'</span>'+(seen.has(k)?life.seal():'')+'</button>').join('')+'</div>';
  if(!tab)content=content.replace('<div class="poi">','<button class="ticket" data-do="tour">'+icon('ride')+'<span><b>'+t('역마차 투어','Stagecoach ride')+'</b><small>'+t('큰길에서 기차역까지','Main Street to the depot')+'</small></span><em>037</em></button><div class="poi">');
  if(tab===1)content='<div class="note">'+t('제목을 누르면 열리고 나침반을 누르면 찾아갑니다.','Tap a story to open it or a compass to walk there.')+'<span>'+doors.size+' / 17</span></div>'+rows.map((r,i)=>'<div class="row '+(doors.has(i)?'read':'')+'"><span class="no">'+(doors.has(i)?icon('tick'):String(i+1).padStart(2,'0'))+'</span><button data-do="film-'+i+'"><div><b>'+caption(i)+'</b><small>'+street[i]+'</small></div></button><button class="goto" aria-label="'+t('찾아가기 ','Walk to ')+street[i]+'" data-do="goto-'+i+'">'+icon('compass')+'</button></div>').join('');
  if(tab===2)content=friends.map(([ko,en,p],i)=>'<div class="row"><button data-do="family-'+(i+1)+'"><img loading="lazy" alt="" src="./hws/art/'+p+'.webp"><b>'+t(ko,en)+'</b></button></div>').join('')+'<div class="bottomLine">'+btn('family-0',t('가족사진','Family portrait'),'people','pill')+'</div>';
  aside.innerHTML='<div class="sheetHead"><div><small>THE WILD WEST</small><h2>Maru 037</h2></div>'+btn('close','', 'close','control')+'</div><div class="tabs">'+heads.map((h,i)=>btn('tab-'+i,h,null,i===tab?'on':'')).join('')+'</div>'+content+
  '<div class="bottomLine">'+btn('share',t('공유','Share'),'share','pill')+btn('orbit',t('은하수','Galaxy'),'compass','pill')+'<a href="https://gblabs.co.kr/" target="_blank" rel="noopener noreferrer">Supported by GB LABS</a></div>';
  if(tab===0){
    for(const c of aside.querySelectorAll('.card.visited'))c.setAttribute('aria-label',name(c.dataset.do)+t(' · 방문함',' · Visited'));
    life.mark()
  }
  accessible(ctl('close'),t('닫기','Close'));aside.setAttribute('aria-label',heads[tab])
 }
 function closeSheet(){life.stopStamps();if(sheet.hidden)return;sheet.hidden=true;aside.replaceChildren();for(let a of section.children)a.inert=false;focus?.focus({preventScroll:true});sync()}
 async function goWalk(to=-1,board=false){
  section.classList.remove('receiving');life.clear();
  resetSafe();endTrip();clearTimeout(actTimer);toast('');
  let serial=++task;project=false;scene='walk';controls();sync();three.hidden=false;$('.view').hidden=$('.haze').hidden=true;
  section.classList.add('walking');$('h1').textContent=name('walk');bar();actions.innerHTML='';tip.textContent=t('거리로 나가는 중…','Setting out…');near=-1;
  try{
   if(!walk){
    if(!pending){
     const surface=document.createElement('canvas');
     if(flatTour||!window.WebGL2RenderingContext||!surface.getContext('webgl2',{alpha:true,antialias:devicePixelRatio<1.6,powerPreference:'low-power'})){
       if(board)return filmRide();
       show('trail');
       if(to>=0)return openStory(to);
       openSheet(0);aside.querySelector('.note').firstChild.textContent=t('이 기기에서는 사진으로 둘러보세요.','Explore by photo on this device.');return
     }
     pending=import('./street.js?v=037g').then(m=>m.makeStreet(three,street,proximity,atDoor,api.lang,()=>{if(live&&scene==='walk')show('trail');walk?.dispose();walk=null},streetMix,trip,surface)).finally(()=>pending=null)
    }
    const next=await pending;
    if(!live){next.dispose();return}
    walk=next
   }
   if(serial!==task||!live||scene!=='walk'){if(scene!=='walk'||!live)walk.pause();return}
   sync();autoTarget=to;if(board)walk.board();else walk.start(to);if(busy())walk.pause();if(!busy())audio.fx('hoof')
  }catch(e){if(serial!==task||!live)return;console.warn('Street view',e);if(board&&!walk)return filmRide();show('trail');if(to>=0)openStory(to);else {openSheet(0);aside.querySelector('.note').firstChild.textContent=t('이 기기에서는 사진으로 둘러보세요.','Explore by photo on this device.')}}
 }
 function proximity(i,moving=false){
  if(scene!=='walk')return;
  near=i;
  tip.textContent=moving?t('걷는 중 · ','Walking to ')+street[i]:i<0?t('왼쪽 원으로 걷고 화면을 밀어 둘러보세요.','Use the pad to walk. Drag to look around.'):street[i];
  actions.innerHTML=i<0||moving?'':(matches[i]?btn('place-'+i,name(matches[i]),'town','primary'):'')+btn('film-'+i,caption(i),'play',matches[i]?'glass':'primary')
 }
 function atDoor(i){if(scene==='walk')proximity(i)}
 function openStory(i){if(!rows[i])return;rows[i].play();doors.add(i);set('doors',[...doors]);sync()}
 function handle(k){
  if(!k||!live)return;
  if(k==='left'||k==='right')return shift(k==='left'?1:-1);
  if(k==='twilight'&&walk)return toast([t('자동 · 해가 지면 등불이 켜집니다.','Auto · Lamps come on at dusk'),t('밤 · 등불이 켜지는 시간','Night · Lantern light'),t('낮 · 햇살 가득한 거리','Day · Sunlit streets')][walk.twilight()],1700);
  if(k==='song'||k==='gram'){
    const play=!allowSong();
    if(play&&!audio.enable())return toast(t('소리를 켤 수 없습니다.','Sound unavailable.'));
    if(play){on=true;set('sound',true)}
    audio.allow(play);sync();soundUI();return
  }
  if(k==='cinema')return filmOnly(true);
  if(k==='dismiss')return filmOnly(false);
  if(k==='motion'&&clip){clipStopped=!clipStopped;updateMotion();playScene();return}
  if(k==='pause'){stopped=!stopped;controls();playScene();return}
  if(on&&!busy())audio.enable();
  if(k.startsWith('tab-')){openSheet(Number(k.slice(4)));return}
  if(k==='share'){
   const url=new URL(location.href);url.hash='#city';url.search='?lang='+t('ko','en');
   if(navigator.share)navigator.share({title:'The Wild West · Maru 037',url:url.href}).catch(()=>{});
   else navigator.clipboard?.writeText(url.href).then(()=>{ctl('share').textContent=t('복사했어요','Copied')}).catch(()=>{window.prompt(t('링크 복사','Copy link'),url.href)});return
  }
  if(!sheet.hidden){closeSheet();if(k==='close')return}
  const i=Number(k.split('-')[1]);
  if(k.startsWith('family-')){api.family(i);sync();return}
  if(k.startsWith('film-'))return openStory(i);
  if(k.startsWith('goto-'))return goWalk(i);
  if(k.startsWith('place-'))return show(matches[i],true);
  if(k==='safe-object')k=step===1?'knock':'unlock';
  if(k==='tour')return goWalk(-1,true);
  if(k==='ride-play')return passage?.play();
  if(k==='alight'){if(passage)return show(passage.stop());endTrip();$('h1').textContent=name('walk');proximity(-1);bar();walk.start();return}
  if(k==='dog')k=step?'jade':'getkey';if(labels[k])return show(k);
  switch(k){
   case 'exit':endTrip();dialog.close();break;
   case 'map':openSheet(0);break;case 'friends':openSheet(2);break;case 'doors':openSheet(1);break;
   case 'orbit':api.orbit();sync();break;case 'record':api.record();sync();break;
   case 'getkey':{
    if(step!==0)break;
    const r=frame.getBoundingClientRect(),home=scene==='trail',wide=host.clientWidth/host.clientHeight>=1.2;
    const movie=home&&moving()&&playingNow;
    const from={x:r.left+r.width*(home?(movie?.41:wide?.31:.453):.421),y:r.top+r.height*(home?(movie?.799:wide?.765:.78):.449)};
    const finish=()=>{show('bank');toast(t('황동 열쇠를 받았습니다.','You have the brass key.'))};
    audio.fx('key');advance(1);
    if(quiet()){finish();break}
    section.classList.add('receiving');
    if(home){layout();tip.textContent=help()}
    else{actions.innerHTML=act('bank','은행으로','Visit bank','key');tip.textContent=help()}
    life.give(from,ctl('hint'));
    const serial=task;
    actTimer=setTimeout(()=>{section.classList.remove('receiving');if(task===serial&&!busy())finish()},870);
    break
   }
   case 'restart':advance(0);show('trail');break;
   case 'hint':toast(help());break;
   case 'knock':{
    if(scene!=='bank'||step!==1||ctl('knock').disabled)return;
    audio.fx('knock');ctl('knock').disabled=true;tip.textContent=t('똑, 똑…','Knock, knock…');
    life.knock();
    actTimer=setTimeout(()=>{if(scene!=='bank'||!live)return;advance(2);show('bank',streetView);toast(t('똑… 똑!','Tap… tap!'),1450)},1280);break}
   case 'unlock':openSafe();break;
   case 'sound':on=!on;if(on&&!audio.enable())on=false;set('sound',on);sync();if(on)audio.fx('hoof');soundUI();break;
  }
 }
 section.addEventListener('keydown',e=>{if(e.key==='Tab')section.classList.add('keyboard')});section.addEventListener('pointerdown',()=>section.classList.remove('keyboard'));section.addEventListener('click',e=>{if(e.target===sheet)return closeSheet();const b=e.target.closest('button');if(b&&!b.disabled)handle(b.dataset.do)});
 dialog.addEventListener('cancel',e=>{if(project){e.preventDefault();filmOnly(false)}else if(!sheet.hidden){e.preventDefault();closeSheet()}else if(scene!=='trail'){e.preventDefault();show('trail')}});
 dialog.addEventListener('keydown',e=>{if(busy()||e.metaKey||e.ctrlKey||e.altKey)return;if(!project&&e.key.toLowerCase()==='m'){e.preventDefault();openSheet()}if(e.key==='Enter'&&scene==='walk'&&near>=0&&!root.activeElement?.matches('button'))openStory(near)});
 const changes=new MutationObserver(()=>sync());for(let d of document.querySelectorAll('dialog'))changes.observe(d,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',sync);
 for(let i=0;i<25;i++){let p=document.createElement('i');p.style.cssText='left:'+Math.random()*100+'%;top:'+(Math.random()*43+37)+'%;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(8+Math.random()*6)+'s';$('.glow').append(p)}
 function preview(){section.classList.remove('receiving');life.clear();resetSafe();endTrip();live=false;removeClip();far=13.2;angle=-.26;project=false;picture.pause();task++;clearTimeout(actTimer);closeSheet();audio.mute();walk?.pause();toast('');if(walk){walk.dispose();walk=null}}
 return {enter(){live=true;show('trail');ctl('exit').focus({preventScroll:true})},preview,hold(){clip?.pause();walk?.pause();passage?.pause();audio.mute()},go(n){if(typeof n==='number')goWalk(n)},dispose(){preview();motions.removeEventListener('change',motionChanged);net?.removeEventListener?.('change',motionChanged);changes.disconnect();resize.disconnect();document.removeEventListener('visibilitychange',sync)}}
}
