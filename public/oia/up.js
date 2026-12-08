(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var pad=function(n){return (n<10?"0":"")+n};
  /* 1. 시간 표지 */
  var T={"Exterior":["02","Sunrise","06:20"],"Stay":["03","Morning","08:00"],"Bath & Bedroom":["04","Late morning","10:30"],"Dine and Wine":["05","Noon","12:40"],"Explore":["06","Afternoon","15:00"],"Celebrations":["07","Golden hour","17:30"],"Host Events":["08","Sundown","19:30"],"Rooftop Glamping":["09","After dark","21:40"]};
  var anchors=[];
  var mk=function(a){var p=document.createElement("p");p.className="utk";p.innerHTML="<b>"+a[0]+"</b><i></i>"+a[1]+" <em>"+a[2]+"</em>";return p};
  var min=function(s){var a=s.split(":");return +a[0]*60+ +a[1]};
  var hero=$(".whero");if(hero)anchors.push({el:hero,m:min("05:55")});
  var h1=$(".intro h1.ttl");if(h1){var k=mk(["01","Dawn","05:55"]);h1.parentNode.insertBefore(k,h1);anchors.push({el:k,m:min("06:00")});}
  $$("h2.ttl").forEach(function(h){var a=T[h.textContent.trim()];if(!a)return;var k=mk(a);h.parentNode.insertBefore(k,h);anchors.push({el:k,m:min(a[2])});});
  var night=$(".unight");if(night)anchors.push({el:night,m:min("23:30")});
  /* 2. 낱말 밝히기 */
  var bd=$(".intro .bd"),words=[];
  if(bd){bd.classList.add("uw");bd.innerHTML=bd.textContent.trim().split(/\s+/).map(function(w){return "<span>"+w+"</span>"}).join(" ");words=$$("span",bd);}
  /* 3. 흐르는 띠 · 아래 띠 · 시계 */
  var mq=$(".umq div"),bar=$(".ubar"),clk=$("#uclk"),plan=$("#plan"),foot=$(".wf"),tick=false;
  function run(){tick=false;var vh=innerHeight,mid=vh*.5;
    if(clk&&anchors.length){var m=anchors[0].m;for(var i=0;i<anchors.length;i++){var t=anchors[i].el.getBoundingClientRect().top;if(t<=mid){m=anchors[i].m;var n=anchors[i+1];if(n){var t2=n.el.getBoundingClientRect().top;if(t2>mid&&t2>t)m=anchors[i].m+(n.m-anchors[i].m)*Math.min(1,(mid-t)/(t2-t));}}}
      m=Math.round(m);clk.textContent=pad(Math.floor(m/60))+":"+pad(m%60);}
    if(words.length){var r=bd.getBoundingClientRect(),p=(vh*.82-r.top)/(r.height+vh*.3),n=Math.round(Math.max(0,Math.min(1,p))*words.length);for(var j=0;j<words.length;j++)words[j].classList.toggle("on",j<n);}
    if(mq){var q=mq.parentNode.getBoundingClientRect();if(q.top<vh&&q.bottom>0)mq.style.transform="translate3d("+(-40-(vh-q.top)*.35)+"px,0,0)";}
    if(bar){var on=scrollY>vh*.9;if(plan){var pr=plan.getBoundingClientRect();if(pr.top<vh*.6&&pr.bottom>vh*.3)on=false;}if(foot&&foot.getBoundingClientRect().top<vh)on=false;bar.classList.toggle("on",on);}
  }
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(run)}},{passive:true});addEventListener("resize",run);run();
  /* 4. 화면에 들어오면 */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);if(e.target===night)type();}})},{threshold:.25});
    $$(".utk").forEach(function(k){io.observe(k)});if(night)io.observe(night);
  }else{$$(".utk").forEach(function(k){k.classList.add("in")});if(night){night.classList.add("in");}}
  /* 5. 밤하늘 별 · 타자 */
  var st=$(".unight .st");if(st){var s="";for(var i=0;i<46;i++){var x=(i*37.7)%100,y=(i*61.3)%100,z=1+(i%3);s+='<i style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;width:'+z+'px;height:'+z+'px;animation-delay:-'+((i*.37)%3.2).toFixed(2)+'s"></i>';}st.innerHTML=s;}
  function type(){var h=$(".unight h2");if(!h||h.dataset.done)return;h.dataset.done=1;var a=h.dataset.a,b=h.dataset.b,i=0,all=a+"\n"+b;
    (function step(){i++;var cur=all.slice(0,i),p=cur.split("\n");h.innerHTML=p[0]+(p.length>1?"<br><em>"+p[1]+"</em>":"")+'<span class="cur"></span>';if(i<all.length)setTimeout(step,70);})();}
})();
