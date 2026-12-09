(function(){
var m=document.querySelector('main'),ss=[].slice.call(document.querySelectorAll('section.s')),bar=document.querySelector('.prog i'),n=ss.length,cur=0,busy=false;
var en=(document.documentElement.lang||'ko').indexOf('en')===0;
function count(sec){[].forEach.call(sec.querySelectorAll('.cnt'),function(el){if(el.dataset.done)return;el.dataset.done=1;var v=parseFloat(el.dataset.v),dec=+el.dataset.dec,t0=null,dur=1600;
function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3),x=v*e;el.textContent=dec?x.toFixed(dec):(v>=1000&&(v<1900||v>2100)?Math.round(x).toLocaleString():Math.round(x));if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}
m.classList.add('book');
var cast=document.createElement('div');cast.className='bkcast';m.appendChild(cast);
ss.forEach(function(s){s.classList.remove('on');['bkshade','bkedge'].forEach(function(c){var d=document.createElement('div');d.className=c;s.appendChild(d)})});
/* 화면이 낮은 휴대폰에서는 내용을 줄여 한 장에 맞춘다 (보이는 장만 잴 수 있다) */
function fit(s){if(!s)return;var b=s.querySelector('.in');if(!b)return;b.style.zoom='';var hd=s.querySelector('header'),room=m.clientHeight-(hd?hd.offsetHeight:0),need=b.scrollHeight;if(need>room+2)b.style.zoom=Math.max(.6,room/need*.98)}
function lay(){ss.forEach(function(s,i){s.classList.toggle('cur',i===cur);s.classList.toggle('nxt',i===cur+1)});fit(ss[cur]);fit(ss[cur+1]);
  /* 다음 장의 사진은 미리 받아 둔다 */
  var nx=ss[cur+1];if(nx)[].forEach.call(nx.querySelectorAll('img[loading]'),function(im){im.loading='eager'})}
function show(i){var s=ss[i];if(!s)return;s.classList.add('on');count(s)}
function prog(){if(bar)bar.style.transform='scaleX('+(n>1?cur/(n-1):1)+')'}
var hint=document.createElement('div');hint.className='bkhint';hint.innerHTML=en?'Tap anywhere to turn the page →':'화면을 터치하면 책장이 넘어갑니다 →';document.body.appendChild(hint);
function done(el,fn){var ok=false;function f(e){if(e&&e.target!==el)return;if(ok)return;ok=true;el.removeEventListener('animationend',f);fn()}el.addEventListener('animationend',f);setTimeout(f,1200)}
function next(){if(busy||cur>=n-1)return;busy=true;hint.classList.add('off');var s=ss[cur];show(cur+1);cast.className='bkcast go';s.classList.add('flip');
done(s,function(){cur++;lay();s.classList.remove('flip');cast.className='bkcast';prog();busy=false})}
function prev(){if(busy||cur<=0)return;busy=true;var p=ss[cur-1],c=ss[cur],x=ss[cur+1];if(x)x.classList.remove('nxt');c.classList.remove('cur');c.classList.add('nxt');p.classList.add('cur','unflip');cast.className='bkcast back';
done(p,function(){p.classList.remove('unflip');cast.className='bkcast';cur--;lay();prog();busy=false})}
var sx=0,sy=0,t0=0,lastTouch=0;
function act(x,target){if(target&&target.closest&&target.closest('a,button,input,label'))return;var r=m.getBoundingClientRect();if(x-r.left<r.width*.2)prev();else next()}
m.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;t0=Date.now()},{passive:true});
m.addEventListener('touchend',function(e){var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;lastTouch=Date.now();
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){if(dx<0)next();else prev();return}
  if(Math.abs(dx)<14&&Math.abs(dy)<14&&Date.now()-t0<600)act(t.clientX,e.target)},{passive:true});
m.addEventListener('click',function(e){if(Date.now()-lastTouch<700)return;act(e.clientX,e.target)});
document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown')next();else if(e.key==='ArrowLeft'||e.key==='PageUp')prev()});
window.addEventListener('resize',lay);
lay();show(0);prog();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(lay);
})();
