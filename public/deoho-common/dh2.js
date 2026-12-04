(function(){
var $=function(s,r){return (r||document).querySelectorAll(s)};
var hd=document.querySelector('.hd'),nav=document.querySelector('.nav');
hd.querySelector('.mi').addEventListener('click',function(){hd.classList.toggle('on');nav.classList.toggle('on')});
$('.nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('on');nav.classList.remove('on')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18});
$('.up,.st,.bc,.gl').forEach(function(el){io.observe(el)});
/* statement words */
$('.st h2[data-split]').forEach(function(h){var d=0;h.querySelectorAll('.w b').forEach(function(b){b.style.transitionDelay=(d+=0.05)+'s'})});
/* slider counters */
$('.bc').forEach(function(bc){var tr=bc.querySelector('.track'),n=tr.children.length,ct=bc.querySelector('.ct');
  if(!ct)return; if(n<2){ct.remove();return}
  var f=function(){var k=Math.round(tr.scrollLeft/tr.clientWidth)+1;ct.textContent=('0'+k).slice(-2)+' / '+('0'+n).slice(-2)};f();
  tr.addEventListener('scroll',f,{passive:true})});
/* counters */
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
  var el=e.target,to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length,t0=null,sup=el.querySelector('sup'),s=sup?sup.outerHTML:'';
  function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1600),v=to*(1-Math.pow(1-p,4));el.innerHTML=v.toFixed(dec)+s;if(p<1)requestAnimationFrame(st)}
  requestAnimationFrame(st)})},{threshold:.6});
$('[data-to]').forEach(function(el){co.observe(el)});
function sm(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
var scenes=[].slice.call($('.scene')),bar=document.querySelector('.pg i'),ends=[].slice.call($('.end'));
function prog(el){var r=el.getBoundingClientRect(),h=el.offsetHeight-innerHeight;return h>0?Math.min(1,Math.max(0,-r.top/h)):0}
function run(){
  var H=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform='scaleX('+(scrollY/H)+')';
  scenes.forEach(function(sc){var r=sc.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;var p=prog(sc),s=sc.style;
    if(sc.classList.contains('ex')){var e=sm(0,.55,p),e2=sm(.45,.8,p);
      s.setProperty('--t',(22*(1-e))+'%');s.setProperty('--s',(14*(1-e))+'%');s.setProperty('--r',(6*(1-e))+'px');
      s.setProperty('--z',(1.25-.25*e).toFixed(3));s.setProperty('--ty',(60*(1-e2))+'px');s.setProperty('--ly',(-80*e)+'px')}
    if(sc.classList.contains('dw')||sc.classList.contains('mp')){
      sc.querySelectorAll('[data-d]').forEach(function(el){var a=el.dataset.d.split(',');el.style.setProperty('--o',(1-sm(+a[0],+a[1],p)).toFixed(4))});
      sc.querySelectorAll('[data-at]').forEach(function(el){var a=+el.dataset.at,q=sm(a,a+.08,p);
        el.style.setProperty('--cp',(100*(1-q))+'%');el.style.setProperty('--tx',(14*(1-q))+'px');el.style.setProperty('--s',q.toFixed(3))})}
    if(sc.classList.contains('hg')){var rail=sc.querySelector('.rail'),q=sm(.06,.94,p),w=rail.scrollWidth-sc.clientWidth;
      s.setProperty('--x',(-q*w)+'px');s.setProperty('--p',q.toFixed(4));
      rail.querySelectorAll('.f img').forEach(function(im,i){im.style.setProperty('--px',((q*rail.children.length-i)*-14)+'px')})}
  });
  ends.forEach(function(en){var r=en.getBoundingClientRect();if(r.top>innerHeight)return;var q=Math.min(1,Math.max(0,1-r.top/innerHeight));en.style.setProperty('--z',(1.2-.2*q).toFixed(3))});
}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){run();tk=false})}},{passive:true});
addEventListener('resize',run);run();
})();
