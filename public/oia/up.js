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
/* 푸터 여백: 밤바다 위 호텔을 금빛 세로선으로 그리고, 물에 비친 불빛이 일렁인다 */
(function(){
  var ft=document.querySelector(".wf");if(!ft)return;
  var cv=document.createElement("canvas");cv.className="ufc";cv.setAttribute("role","img");cv.setAttribute("aria-label","밤바다에 비친 오이아호텔을 금빛 선으로 그린 형상");ft.insertBefore(cv,ft.firstChild);
  var SW=148,SH=272,CSSW=178,dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(CSSW*dpr),sc=W/SW,H=Math.round(SH*sc);
  cv.width=W;cv.height=H;cv.style.width=CSSW+"px";cv.style.height=Math.round(H/dpr)+"px";
  var c=cv.getContext("2d"),d=null,WL=Math.round(SH*.47),col=2.4*dpr,cols=Math.floor(W/col),vis=false,p=0,raf=0;
  var hs=function(n){var x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
  var im=new Image();im.onload=function(){var o=document.createElement("canvas");o.width=SW;o.height=SH;var x=o.getContext("2d");x.drawImage(im,0,0,SW,SH);try{var px=x.getImageData(0,0,SW,SH).data;d=new Float32Array(SW*SH);for(var i=0;i<SW*SH;i++)d[i]=px[i*4]/255;}catch(e){}};im.src="/oia/foot-src.png";
  function draw(now){raf=0;if(!vis)return;raf=requestAnimationFrame(draw);if(!c||!d)return;
    var t=now/1000;if(p<1)p=Math.min(1,p+.012);var e=1-Math.pow(1-p,3);
    c.clearRect(0,0,W,H);
    for(var ci=0;ci<cols;ci++){var h=hs(ci+7),sx0=Math.min(SW-1,Math.floor(((ci+.5)*col)/sc)),top=SH*(1-Math.min(1,e*1.4-h*.35));
      for(var sy=SH-1;sy>=0;sy--){if(sy<top)break;var sx=sx0,L;
        if(sy>WL){var k=(sy-WL)/(SH-WL);sx=Math.max(0,Math.min(SW-1,Math.round(sx0+Math.sin(t*1.25+sy*.33)*(.6+2.2*k))));L=d[sy*SW+sx]*(.62+.38*Math.sin(t*2.1+sy*.55+h*6.28));}
        else{L=d[sy*SW+sx];if(L>.75)L*=.9+.1*Math.sin(t*3+ci);}
        if(L<.07)continue;if(L<.2&&(sy+ci)%3!==0)continue;if(L<.4&&(sy+ci)%3===1)continue;
        var wd=Math.min(col*.92,(.5+L*2.3)*dpr);
        c.fillStyle=L>.7?"#f6e2b6":L>.38?"#d9b377":"#a9834f";
        c.fillRect(ci*col+(col-wd)/2,sy*sc,wd,sc+.5);}
      if(h>.86){var yy=(hs(ci*3.1)*.3+.03)*H,tw=.5+.5*Math.sin(t*1.6+ci);c.fillStyle="#f6e2b6";c.fillRect(ci*col,yy,dpr*(.8+tw*.9),dpr*(.8+tw*.9));}
    }}
  if("IntersectionObserver" in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(draw);},{threshold:.05}).observe(cv);}else{vis=true;raf=requestAnimationFrame(draw);}
})();
