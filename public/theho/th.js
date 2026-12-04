(function(){
var $=function(s){return document.querySelectorAll(s)};
var mi=document.querySelector('.mi'),nav=document.querySelector('.nav');
mi.addEventListener('click',function(){nav.classList.toggle('on')});
$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('on')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
/* clipped photos: observe a wrapper that is not clipped */
$('.rv').forEach(function(el){if(el.classList.contains('f')){var w=document.createElement('div');el.parentNode.insertBefore(w,el);w.appendChild(el);w.className='rv';el.classList.remove('rv')}});
$('.rv,.up,.chap,.draw,.hero').forEach(function(el){io.observe(el)});
/* lightbox */
var lb=document.querySelector('.lb'),li=lb.querySelector('img'),ln=lb.querySelector('.n'),list=[].slice.call($('.idx button')),cur=0;
function show(i){cur=(i+list.length)%list.length;var b=list[cur];li.src=b.dataset.full;li.alt=b.dataset.t;ln.textContent=b.querySelector('span').textContent+' — '+b.dataset.t}
list.forEach(function(b,i){b.addEventListener('click',function(){show(i);lb.classList.add('on')})});
lb.querySelector('.x').addEventListener('click',function(){lb.classList.remove('on')});
lb.querySelector('.nx').addEventListener('click',function(){show(cur+1)});
lb.querySelector('.pv').addEventListener('click',function(){show(cur-1)});
var sx=0;li.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
li.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(cur+(d<0?1:-1))});
})();
(function(){var v=document.querySelector('.hero video');if(!v)return;var done=false;
function go(){if(done)return;done=true;setTimeout(function(){v.classList.add("col")},3600)}
v.addEventListener('playing',go,{once:true});setTimeout(go,5000);})();
(function(){var vs=document.querySelectorAll('.full .f video');if(!vs.length)return;
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var v=e.target.querySelector('video');setTimeout(function(){v.classList.add('col')},900);o.unobserve(e.target)}})},{threshold:.55});
vs.forEach(function(v){o.observe(v.closest('figure'))});})();
