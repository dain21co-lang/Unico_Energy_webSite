'use strict';
(()=>{
const $=s=>document.getElementById(s), txt=(a,b)=>ko?b:a, ko=new URLSearchParams(location.search).get('lang')==='ko';
const audio=$('music'),albums=$('albums'),sleeves=$('sleeves'),seek=$('seek'),fold=$('fold'),toggle=$('toggle'),list=$('list');
const tracks=(window.tracks||[]).filter(t=>t&&t.src&&t.title);
const label=(btn,s)=>{btn.setAttribute('aria-label',s);btn.title=s};
if(ko){document.documentElement.lang='ko';document.title='얼음 음반가게 · 한복소녀와 상어'}
label(seek,txt('Playback position','재생 위치'));
label($('previous'),txt('Previous track','이전 곡'));
label($('next'),txt('Next track','다음 곡'));
albums.setAttribute('aria-label',txt('Album covers','앨범 커버'));
list.setAttribute('aria-label',txt('Songs','수록곡'));
if(!tracks.length){$('title').textContent=txt('No songs available.','재생할 음원이 없습니다.');for(const el of [fold,toggle,$('previous'),$('next')])el.hidden=true;return}
const many=tracks.length>1;
list.hidden=$('previous').hidden=$('next').hidden=!many;
document.body.classList.toggle('single',!many);
document.body.style.setProperty('--rows',many?tracks.length:0);
let pos=0,open=false,gesture=null,ignore=0,serial=0,playing=false;
const title=i=>(ko&&tracks[i].ko)||tracks[i].title;
const time=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'–:––';
const icon=(el,n)=>el.querySelector('use').setAttribute('href','#'+n);
const boxes=tracks.map((track,k)=>{
 const el=$('case').content.firstElementChild.cloneNode(true),q=s=>el.querySelector(s),lid=q('.cd-lid'),disc=q('.cd-disk');
 el.style.setProperty('--art','url("'+track.cover+'")');
 q('.name').textContent=title(k);q('.cd-notes strong').textContent=title(k);
 if(title(k).length>24)q('.name').style.fontSize=ko?'.072em':'.091em';
 const wave=Array.from({length:86},(_,j)=>{const v=Math.round(2+16*Math.abs(Math.cos(j*1.2+k)*Math.sin((j+3)*.1)));return 'M'+(j*3+2)+' '+(20-v)+'v'+(2*v)}).join('');
 q('.cd-notes path').setAttribute('d',wave);
 q('defs path').id='cut'+k;q('textPath').setAttribute('href','#cut'+k);
 q('textPath').textContent='HANBOK WITH SHARKS   •   ICE RECORDS   •   '.repeat(3);
 sleeves.append(el);
 const row=document.createElement('button');row.type='button';
 row.innerHTML='<img alt="" draggable="false"><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#play"/></svg>';
 row.querySelector('img').src=track.cover;row.querySelector('span').textContent=title(k);list.append(row);
 row.onclick=()=>k!==pos?pick(k,true):toggleSong();
 lid.onclick=()=>{if(k!==pos){pick(k,true);return}if(open){open=false;paint()}else{open=true;paint();if(audio.paused)play()}};
 disc.onclick=()=>{if(k===pos)toggleSong()};
 return {el,lid,disc,row}
});
function paint(){
 const action=open?txt('Close case','케이스 닫기'):txt('Open case','케이스 열기');
 const state=playing?txt('Pause','일시정지'):audio.ended?txt('Replay','다시 듣기'):txt('Play','재생');
 document.body.classList.toggle('spinning',playing);
 $('title').textContent=title(pos);$('foldText').textContent=action;
 fold.setAttribute('aria-expanded',String(open));albums.classList.toggle('cd-open',open);
 label(toggle,state);icon(toggle,playing?'pause':audio.ended?'again':'play');
 boxes.forEach(({el,lid,disc,row},k)=>{
   const chosen=k===pos;
   el.dataset.slot=(k+tracks.length-pos)%tracks.length;el.inert=!chosen&&(open||el.dataset.slot==='3');
   lid.tabIndex=chosen?0:-1;disc.tabIndex=chosen?0:-1;
   lid.setAttribute('aria-expanded',String(chosen&&open));row.setAttribute('aria-pressed',String(chosen));
   const s=(chosen?state:txt('Play','재생'))+' · '+title(k);
   label(row,s);label(disc,s);label(lid,chosen&&open?action:chosen&&!audio.paused?action:s);
   icon(row,chosen&&playing?'pause':'play');icon(disc,chosen&&playing?'pause':'play')
 })
}
function progress(){
 const t=audio.currentTime||0,d=audio.duration,known=Number.isFinite(d)&&d>0;
 seek.disabled=!known;seek.max=known?d:1;seek.value=known?t:0;
 seek.style.setProperty('--pos',(known?100*t/d:0)+'%');
 $('elapsed').textContent=time(t);$('length').textContent=known?time(d):'–:––';
 seek.setAttribute('aria-valuetext',time(t)+(known?' / '+time(d):''))
}
function failed(id){if(id!==serial)return;playing=false;paint();$('error').hidden=false;$('error').textContent=txt('Couldn’t play this track. Press play to retry.','이 곡을 재생할 수 없습니다. 재생 버튼으로 다시 시도하세요.')}
function play(){
 const id=++serial;$('error').hidden=true;
 if(audio.error)audio.load();
 if(audio.ended)audio.currentTime=0;
 playing=true;paint();
 try{const p=audio.play();if(p)p.catch(()=>failed(id))}catch{failed(id)}
}
function toggleSong(){
 if(playing||!audio.paused){serial++;audio.pause();playing=false;paint()}
 else{open=true;play()}
}
function pick(i,start){
 serial++;audio.pause();playing=false;pos=(i+tracks.length)%tracks.length;open=false;
 $('error').hidden=true;audio.src=tracks[pos].src;audio.load();progress();paint();
 if(start){open=true;play()}
}
fold.onclick=()=>{open=!open;paint()};toggle.onclick=toggleSong;
$('previous').onclick=()=>pick(pos-1,true);$('next').onclick=()=>pick(pos+1,true);
seek.oninput=()=>{if(!seek.disabled){audio.currentTime=Number(seek.value);progress()}};
for(const k of ['timeupdate','loadedmetadata','durationchange','seeked'])audio.addEventListener(k,progress);
audio.addEventListener('pause',()=>{if(audio.paused){playing=false;paint()}});
audio.addEventListener('playing',()=>{if(!audio.paused){playing=true;paint()}});
audio.addEventListener('error',()=>{if(audio.error)failed(serial)});
audio.addEventListener('ended',()=>{if(!audio.ended)return;if(pos+1<tracks.length)pick(pos+1,true);else{playing=false;progress();paint()}});
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function reset(){
 gesture=null;sleeves.classList.remove('dragging');sleeves.style.removeProperty('--slide');sleeves.style.removeProperty('--turn')
}
albums.addEventListener('pointerdown',e=>{
 if(e.isPrimary===false||e.button!==0)return;
 ignore=0;const circle=e.target.closest('.cd-disk'),box=circle&&circle.getBoundingClientRect();
 const cx=box&&box.left+box.width/2,cy=box&&box.top+box.height/2;
 const rotate=box&&!seek.disabled&&Math.hypot(e.clientX-cx,e.clientY-cy)>box.width*.12;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false,cx,cy,rotate,theta:Math.atan2(e.clientY-cy,e.clientX-cx),offset:audio.currentTime||0}
});
albums.addEventListener('pointermove',e=>{
 const p=gesture;if(!p||p.id!==e.pointerId)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;
 if(!p.drag){
  if(!p.rotate&&Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)){ignore=performance.now()+420;reset();return}
  if((p.rotate?Math.hypot(dx,dy):Math.abs(dx))<7)return;
  p.drag=true;albums.setPointerCapture(e.pointerId);sleeves.classList.add('dragging')
 }
 if(p.rotate){
   const angle=Math.atan2(e.clientY-p.cy,e.clientX-p.cx),diff=angle-p.theta;p.theta=angle;
   p.offset=clamp(p.offset+Math.atan2(Math.sin(diff),Math.cos(diff))*audio.duration/(2*Math.PI),0,audio.duration);
   if(Number.isFinite(p.offset)){audio.currentTime=p.offset;progress()}
 }else{
   sleeves.style.setProperty('--slide',clamp(dx*.53,-85,85)+'px');sleeves.style.setProperty('--turn',clamp(-dx*.16,-19,19)+'deg')
 }
});
albums.addEventListener('pointerup',e=>{
 const p=gesture;if(!p||p.id!==e.pointerId)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;reset();
 if(p.drag||Math.hypot(dx,dy)>10){
  ignore=performance.now()+470;
  if(many&&!p.rotate&&Math.abs(dx)>Math.max(30,Math.abs(dy)*1.25))pick(pos+(dx<0?1:-1),true)
 }
});
albums.addEventListener('pointercancel',reset);albums.addEventListener('lostpointercapture',reset);
albums.addEventListener('click',e=>{if(e.detail&&performance.now()<ignore){e.preventDefault();e.stopPropagation()}},true);
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target===seek)return;
 if(e.code==='Space'&&!e.target.closest('button'))toggleSong();
 else if(many&&e.code==='ArrowLeft')pick(pos-1,true);
 else if(many&&e.code==='ArrowRight')pick(pos+1,true);
 else return;e.preventDefault()
});
window.addEventListener('pagehide',()=>{serial++;audio.pause()});
pick(0,false)
})();
