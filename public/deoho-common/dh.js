(function(){
  var mi=document.querySelector('.mi'),nav=document.querySelector('.nav');
  if(mi&&nav){mi.addEventListener('click',function(){nav.classList.toggle('on')});
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('on')})});}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;(t._rv||[t]).forEach(function(x){x.classList.add('in')});io.unobserve(t)}})},{threshold:.12});
  document.querySelectorAll('.up,.stk,.hero').forEach(function(el){io.observe(el)});
  document.querySelectorAll('.rv').forEach(function(el){var w=el.parentElement;(w._rv=w._rv||[]).push(el);io.observe(w)});
  document.querySelectorAll('.sl').forEach(function(sl){
    var tr=sl.querySelector('.track'),n=tr.children.length,d=sl.querySelector('.dots');
    if(!d||n<2){if(d)d.remove();return}
    for(var i=0;i<n;i++)d.appendChild(document.createElement('i'));
    var ds=d.children;ds[0].classList.add('on');
    tr.addEventListener('scroll',function(){var k=Math.round(tr.scrollLeft/tr.clientWidth);
      for(var j=0;j<n;j++)ds[j].classList.toggle('on',j===k)},{passive:true});
  });
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length,t0=null;
    function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1200),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec);if(p<1)requestAnimationFrame(st)}
    requestAnimationFrame(st)})},{threshold:.5});
  document.querySelectorAll('[data-to]').forEach(function(el){co.observe(el)});
})();
