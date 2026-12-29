'use strict';
const ko=new URLSearchParams(location.search).get('lang')==='ko',L=(a,b)=>ko?b:a;
if(!ko){
 const T={"Frozen Hanbok 한복 회전 전시":"Frozen Hanbok 360°","얼음 동굴의 금빛 원 앞에서 비취색 한복을 입은 여성이 한 바퀴 돌고, 상어 두 마리가 치마 자수에서 나와 헤엄칩니다.":"A woman in jade hanbok turns in an ice cave. Two embroidered sharks come to life.","효과음 켜기":"Enable sound effects","효과음":"Sound effects","이전 45도":"Previous 45°","다음 45도":"Next 45°","수동 회전 각도":"Turn the model","자동 재생":"Auto play","일시정지":"Pause","확대 부위":"View","전체":"Full","자수":"Silk","머리 장식":"Hairpin","처음부터 재생":"Restart","좌우로 밀어 회전":"Drag to rotate","전시를 준비하고 있습니다":"Loading the gallery…"};
 document.documentElement.lang='en';
 for(let n of document.querySelectorAll('[aria-label],[title],button,span')){
   for(let a of ['aria-label','title'])if(T[n.getAttribute(a)])n.setAttribute(a,T[n.getAttribute(a)]);
   if(!n.children.length&&T[n.textContent])n.textContent=T[n.textContent]
 }
}
const MEDIA={bg:'bg.webp',pose:Array.from({length:160},(_,i)=>'poses/'+i+'.webp'),fin:finFrames,turn:turnFrames};
'use strict';
const $=s=>document.getElementById(s);
const C=$('stage'),x=C.getContext('2d',{alpha:false,willReadFrequently:!!window.expose});
const PI=Math.PI,tau=PI*2,{sin,cos,abs,pow,exp,round,sqrt,max,min,floor}=Math;
const cap=u=>min(1,max(u,0)),mod=(v,n)=>v-floor(v/n)*n,sat=(a,b,t)=>cap((t-a)/(b-a)),pol=u=>u*u*(3-2*u),ease=(a,b,t)=>pol(sat(a,b,t)),span=(a,b,c,d,t)=>ease(a,b,t)*ease(d,c,t),mix=(a,b,t)=>a+t*(b-a),gauss=(t,d,r)=>exp(-((t-d)**2)/(r*r));
const array=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sf=(a,fn)=>{if(a<.001)return;x.save();x.globalAlpha*=cap(a);fn();x.restore()};
let seed=7732;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const mote=array(395,()=>array(7,rnd));
const img=src=>{let i=new Image();i.decoding="async";i.src=src;return i};
const bg=img(MEDIA.bg),pose=MEDIA.pose.map((s,i)=>i%20?null:img(s)),fin=MEDIA.fin.map(img),turn=MEDIA.turn.map(img);
const nearest=i=>{for(let j=0;j<=10;j++){let found=pose[(i+j)%160]||pose[(i+160-j)%160];if(found)return found}return pose[0]};
const made=(w,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const shadow=(tint,fall=1)=>{let c=made(120),z=c.getContext('2d'),g=z.createRadialGradient(60,60,0,60,60,60);[0,.1,.2,.35,.5,.75,1].forEach(r=>g.addColorStop(r,'rgba('+tint+','+((1-r)**fall)+')'));z.fillStyle=g;z.fillRect(0,0,120,120);return c};
const gold=shadow('255,192,91',2.8),warm=shadow('255,232,172',2.65),cool=shadow('70,229,240',2.6),air=shadow('216,255,245',2.15),ink=shadow('1,13,22',1.38),coal=shadow('0,6,12',.62);
const put=(b,u,v,w,h=w,a=1)=>{if(a<.001)return;let old=x.globalAlpha;x.globalAlpha=old*cap(a);x.drawImage(b,u-w,v-h,2*w,2*h);x.globalAlpha=old};
const dot=(u,v,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(u,v,r,0,tau);x.fill()};
function star(u,v,w,a,r=0,ice=false){sf(a,()=>{
 x.translate(u,v);x.rotate(r);
 x.globalCompositeOperation="lighter";put(ice?cool:gold,0,0,w*1.37,w,.56);put(ice?air:warm,0,0,w*.44,w*.44,.91);
 x.fillStyle=ice?'#d4fcff':'#fff3ca';x.beginPath();
 for(let i=0;i<4;i++){x.moveTo(0,-w*(i%2?.65:1));x.quadraticCurveTo(w*.024,-w*.024,w*.09,0);x.lineTo(-w*.09,0);x.quadraticCurveTo(-w*.024,-w*.024,0,-w*(i%2?.65:1));x.rotate(PI/2)}
 x.fill();dot(0,0,w*.077,'#fff');
})}
const circle=[354.6,484.5,315.55],phase=t=>t/15*tau;
const pos=(t)=>{let f=sat(1.74,13.26,t),base=f-.068*sin(tau*f)/tau-.66*sin(2*tau*f)/(2*tau)-.21*sin(4*tau*f)/(4*tau);
return base-.48*sin(tau*base*8)/(tau*8)};
function inverse(f){if(f<=0)return 0;if(f>=1)return 15;let l=1.74,h=13.26;for(let i=0;i<20;i++){let m=(l+h)/2;if(pos(m)>f)h=m;else l=m}return(l+h)/2}
function dyn(T,code){
 let n=code.length;
 if(T<=code[0][0])return code[0].slice(1);if(T>=code[n-1][0])return code[n-1].slice(1);
 let i=1;while(T>code[i][0])i++;
 let a=code[i-1],b=code[i],l=code[max(i-2,0)],r=code[min(i+1,n-1)],d=b[0]-a[0],f=(T-a[0])/d;
 let res=[];for(let j=1;j<a.length;j++){
 let v=(b[j]-a[j])/d,w=(b[j]-l[j])/(b[0]-l[0]),z=(r[j]-a[j])/(r[0]-a[0]);
 if((a[j]-l[j])*v<=0)w=0;if((r[j]-b[j])*v<=0)z=0;
 if(abs(w)>abs(v)*2.6)w=2.6*v;if(abs(z)>abs(v)*2.6)z=2.6*v;
 res.push(mix(a[j],b[j],pol(f))+f*(1-f)*d*((1-f)*w-f*z));
 }return res
}
function mist(t,front){
 let p=phase(t);x.save();x.globalCompositeOperation='lighter';
 for(let i=front?289:0;i<(front?395:289);i++){
 let [a,b,c,d,e,f,g]=mote[i],y=mod(b*1380-(d>.74?2:1)*t*92,1380)-50,u=a*850-70+15*sin(3*p+a*53)+28*cos(p+c*14),r=(.35+c**4*(front?2.15:1.6)),power=(.55+.45*cos(p*(3+floor(d*4))+a*221))**2;
 if(y>1050||u<0||u>720||front&&abs(u-360)<95&&y<493)continue;
 let dim=ease(1050,960,y)*ease(18,180,y)*(front?.48:.75)*(.21+.79*power);
 if(f>.95&&c>.6){put(g>.4?cool:gold,u,y,r*13,r*13,dim*.7);put(g>.4?air:warm,u,y,r*4,r*4,dim);if(power>.8)star(u,y,10*r,dim*(power-.8)*4,.35,g>.4)}
 else if(c>.68&&g<.24){x.globalAlpha=dim;x.strokeStyle='#b3f3ff';x.beginPath();x.arc(u,y,r*1.7,.45,PI*1.7);x.lineWidth=.68;x.stroke();dot(u-r*.75,y-r*.77,r*.42,'#fffceb')}
 else {x.globalAlpha=dim;dot(u,y,r,g>.5?'#ffdb99':'#a1e8eb')}
 x.globalAlpha=1;
 }x.restore()
}
function sea(t){
 const p=phase(t);
 x.drawImage(bg,0,0,720,1280);
 // The surface current and spectral highlights move in separate depth planes.
 for(let Y=1040;Y<1280;Y+=4){let d=(Y-1040)/240,dx=(.35+1.9*d)*(sin(3*p+Y*.39)+1.07*cos(4*p-Y*.16)+.84*cos(Y*.72+p*2)),dy=.72*sin(Y*.46-p*2);x.drawImage(bg,2.5,((Y+dy)/1280)*bg.height,bg.width-5,4/1280*bg.height,dx-8,Y,736,4.03)}
 x.save();x.globalCompositeOperation='lighter';
 put(cool,425,537,509,620,.2+.08*sin(p*2));put(gold,145,182,322,496,.11+.05*sin(p*3));
 for(let i=0;i<13;i++){
   let a=mote[i],s=1.5+a[3]*10,u=21+83*a[1]+sin(p+a[3]*tau)*16,v=42+64*a[3],w=79+a[2]*373;
   let g=x.createLinearGradient(u,v,u+w,v+480);
   g.addColorStop(0,'rgba(255,245,192,'+(.041+.029*sin(p*(i%4+1)+i*66))+')');g.addColorStop(1,'rgba(182,255,235,0)');x.fillStyle=g;x.beginPath();x.moveTo(u,v);x.lineTo(u+s,v);x.lineTo(u+w+s*9,v+525);x.lineTo(u+w,v+525);x.fill()
 }
 for(let i=0;i<53;i++){
 let [a,b,c,d]=mote[i];let u=(a>.52?622:90)+83*sin(a*310)+d*22*sin(2*p+12*c),v=1043+c*184;put(warm,u,v,2+b*b*23,.65+2*b,(.27+.31*b)*(.52+.48*sin(tau*d+3*p)))}
 x.restore();
}
function arc(t,v){
 const [u,y,r]=circle,theta=tau*v-PI/2;
 sf(.7,()=>{x.translate(u,y);x.rotate(phase(t)*.25); // fourfold symmetric
 for(let k=0;k<144;k++){
   x.rotate(tau/144);
   let major=k%18===0,mid=k%3===0;
   x.fillStyle=major?'#ffe6a7':mid?'rgba(255,229,173,.8)':'rgba(255,235,180,.54)';
   x.fillRect(-.65,-r+7,major?2:1,major?10:mid?4.5:2);
   if(major){dot(0,-r+22,1.7,'#ffe7b2')}
 }});
 sf(.9,()=>{x.globalCompositeOperation='lighter';
 for(let s of [0,PI]){
 let k=theta+s,xx=u+cos(k)*r,yy=y+sin(k)*r;
 put(gold,xx,yy,75,75,.45);star(xx,yy,15+7*sin(phase(t)*6+s),.91,k)
 for(let i=1;i<18;i++){let l=k-i*.015;put(warm,u+cos(l)*r,y+sin(l)*r,6.2,6.2,.4*(1-i/18))}
 }});
 star(165,231,15,.58+.4*cos(phase(t)*4),.47);star(490,769,15,.45+.38*sin(phase(t)*3),.35)
}
const silk=made(640,860),cloth=silk.getContext('2d');
function weave(t,idx){
 const a=floor(idx),f=idx-a,d=phase(t);
 cloth.clearRect(0,0,640,860);cloth.drawImage(nearest(a%160),0,0);if(f>.028){cloth.globalAlpha=f;cloth.globalCompositeOperation='source-atop';cloth.drawImage(nearest((a+1)%160),0,0);cloth.globalAlpha=1}
 cloth.globalCompositeOperation='source-atop';
 let g=cloth.createLinearGradient(50,426,562,310);
 const w=.5+.46*sin(4*d-1.22);g.addColorStop(0,'rgba(251,189,77,.073)');g.addColorStop(max(0,w-.28),'rgba(255,248,192,0)');g.addColorStop(w,'rgba(255,246,200,.118)');g.addColorStop(min(1,w+.23),'rgba(80,247,255,0)');g.addColorStop(1,'rgba(0,90,119,.09)');
 cloth.fillStyle=g;cloth.fillRect(0,181,640,675);
 let b=cloth.createRadialGradient(331,385,54,325,402,416);b.addColorStop(0,'rgba(0,29,34,0)');b.addColorStop(.78,'rgba(0,45,51,.21)');b.addColorStop(.95,'rgba(2,92,103,.15)');b.addColorStop(1,'rgba(0,65,75,.22)');
 cloth.fillStyle=b;cloth.fillRect(0,324,640,536);
 cloth.globalCompositeOperation='source-over';
}
const py=197,px=40;

function thread(t,idx,manual){
 if(manual>=1)return;
 let q=idx>80?(idx-160)/20:idx/20;if(Math.abs(q)>1.51)return;
 let f=sat(0,1,abs(q)),alpha=(1-manual)*ease(.407,.1,abs(q));
 cloth.save();cloth.globalCompositeOperation='source-atop';
 const pth=new Path2D('M355 613 Q363 606 411 610 Q422 597 446 593 Q431 601 445 617 Q482 621 500 572 Q500 603 515 617 L491 610 Q466 657 429 656 Q431 672 437 681 Q423 681 409 658 L392 674 L392 649 Q362 637 357 614Z');
 const pth2=new Path2D('M199 658 L207 620 Q207 584 252 551 Q289 526 323 547 Q330 571 283 580 L269 605 L271 583 L248 594 L246 581 Q222 593 217 612 L225 641 L201 626 L191 646Z');
 function erase(path,frac,dx,dy,scale,cx,cy,angle){
 if(frac<.001)return;
 cloth.save();cloth.translate(cx+dx,cy+dy);cloth.rotate(angle);cloth.scale(scale,1);cloth.translate(-cx,-cy);cloth.globalAlpha=alpha*frac;
 const g=cloth.createLinearGradient(cx-64,cy,cx+76,cy-30);
 for(let j=0;j<=8;j++){let v=.5+.5*sin(j*2.9+q*2);g.addColorStop(j/8,'rgb('+(47+33*v)+','+(90+36*v)+','+(96+32*v)+')')}
 cloth.fillStyle=g;cloth.strokeStyle=g;cloth.lineJoin='round';
 cloth.globalAlpha*=.82;
 cloth.lineWidth=1.6;cloth.stroke(path);cloth.fill(path);
 cloth.globalCompositeOperation='lighter';cloth.globalAlpha=alpha*frac*.89;cloth.strokeStyle='#dfac56';cloth.lineWidth=1.05;cloth.stroke(path);
 cloth.strokeStyle='#f59318';cloth.globalAlpha=alpha*frac*.19;cloth.lineWidth=6;cloth.stroke(path);
 
 cloth.clip(path);cloth.globalAlpha=alpha*frac*.89;
 for(let j=0;j<47;j++){let [a,b,c,d]=mote[j+18];cloth.fillStyle='rgba(255,210,150,'+(.7*a)+')';cloth.beginPath();cloth.arc(cx-93+a*182,cy-57+104*c,1.6*b+.4,0,tau);cloth.fill()}
 cloth.restore()
 }
 erase(pth,span(1.02,1.44,13.61,14.01,t),-q*75,-3*f,1-.05*f,430,633,.035*q);
 erase(pth2,span(1.41,1.87,13.76,14.1,t),-q*65,4*f,1-.075*f,253,574,.05*q);
 cloth.restore()
}

function skirt(t,idx,manual){
 const p=phase(t);weave(t,idx);thread(t,idx,manual);
 // True foot contact and broken reflections in the water.
 sf(.54,()=>{for(let i=0;i<148;i+=3){
 const r=1-i/158;x.globalAlpha=.42*r*r;
 x.drawImage(silk,0,782-i*1.7,640,5.7,35+6*sin(i*.6+p*4)+8*sin(i*1.23-p*3),1044+i,650,3.05)}});
 put(ink,367,984,343,30,.9);put(coal,367,987,268,17,.8);put(ink,334,991,259,20,.7);
 x.drawImage(silk,px,py);
 // light gathered in the silver thread
 const sparks=[[234,553],[299,556],[267,631],[376,485],[409,628],[468,616],[335,680],[166,710],[296,728],[415,744],[496,714],[192,602]];
 sf(.85,()=>{x.globalCompositeOperation='lighter';
 for(let k=0;k<24;k++){let [a,b]=sparks[k%12];let u=(a-320)/(b*.392-36);if(k>11)u*=-1;let phi=Math.asin(max(-.95,min(.95,u)))-tau*idx/160+(k>11?PI:0),dx=cos(phi);if(dx<.18)continue;
 let xx=360+sin(phi)*(b*.392-36),yy=b+py+6*cos(phi*3)-3;
 let hue=(.5+.5*cos(p*(9+k%4)+k*12.91))**12*dx;
 star(xx,yy,8+11*dx,hue,.2+k*3.3,k%3===0)}
 });
}
// Each knot defines the projected centre, span, banking and yaw of the two fish.
const paths=[
[[.54,471,833,166,.065,0],[1,468,827,199,.025,0],[1.32,459,817,278,.155,0],[1.74,417,815,408,.22,0],[2.09,371,804,570,.12,0],[2.49,308,796,813,-.12,0],[3.12,-205,864,617,-.24,0],[3.32,-349,786,435,.1,0]],
[[1.29,292,781,148,-.46,0],[1.59,300,741,190,-.38,0],[2.11,415,653,242,-.61,0],[2.64,616,556,339,-.37,0],[3.22,909,507,408,.015,0]],
[[3.11,-230,595,320,-.31,0],[3.93,104,507,355,-.14,0],[4.76,341,493,305,.16,0],[5.76,672,525,276,-.085,0],[6.32,907,483,253,-.26,0]],
[[3.5,903,395,277,-.075,0],[4.39,666,384,245,.02,0],[5.4,414,367,292,.15,0],[6.1,174,340,345,.005,0],[6.49,-13,359,353,-.28,0],[6.98,-230,458,338,-.22,0]],
[[5.78,-232,737,332,-.18,0],[6.42,46,653,347,-.32,0],[7.1,184,609,369,-.12,0],[7.55,309,595,447,-.036,0],[8.13,508,612,495,.27,0],[8.77,771,734,481,.47,0],[9.3,995,821,429,.12,0]],
[[6.34,1003,910,361,.21,0],[7.15,664,869,378,.23,0],[7.64,506,820,388,.26,0],[8.11,310,782,472,.153,0],[8.64,53,779,532,-.24,0],[9.18,-324,884,546,-.41,0]],
[[8.49,874,397,253,-.08,0],[9.27,610,409,288,-.14,0],[10,380,477,300,-.33,0],[11.19,-181,549,362,-.19,0]],
[[9.24,-224,640,346,-.11,0],[10.14,165,574,279,-.2,0],[10.68,421,507,285,-.11,0],[11.52,928,497,335,.14,0]],
[[10.99,-407,903,597,-.28,0],[11.45,-123,801,620,-.254,0],[11.96,323,740,809,-.026,0],[12.28,536,746,591,.12,0],[12.52,598,760,478,.08,1],[12.9,595,796,370,.04,9.3],[13.3,530,805,283,-.16,15],[13.65,470,826,213,-.19,15],[14.12,466,828,168,.04,15]],
[[11.44,953,436,355,.14,0],[12.05,663,473,310,-.23,0],[12.6,382,549,272,-.32,0],[13.03,184,632,249,-.25,1],[13.34,137,710,212,-.14,8],[13.61,187,751,198,-.1,15],[13.93,290,777,170,-.36,15],[14.18,291,778,151,-.42,15]]];
function fish(n,t,manual){
 const keys=paths[n],a=keys[0][0],b=keys.at(-1)[0];if(t<=a||t>=b||manual===1)return;
 const near=![2,3,6,7].includes(n);
 let [u,v,w,bank,yaw]=dyn(t,keys),scale=w/768,dir=[0,3,5,6,9].includes(n)?1:-1;
 let fade=span(a,a+((n==0||n==1)?.48:.15),b-(n>7?.49:.12),b,t)*(1-manual);
 const tt=mod((t-a)*(.85+.085*n%0.32)+.119*n,1)*24;
 const delta=sin(tt/24*tau),theta=bank+.032*delta;
 let inTurn=yaw>.12&&yaw<14.9;
 const frame=inTurn?turn[round(yaw)]:(yaw>14?fin[round(tt)%24]:fin[floor(tt)]);
 if(yaw>=14.9)dir*=-1;
 let lg=near?1:.67;
 sf(fade*lg,()=>{
   // wake is emitted from the animated caudal fin in world space
   let left=t<1.7||t>13.25? .7:1;
   x.save();x.globalCompositeOperation='lighter';
   for(let i=0;i<88;i++){
     let [aa,bb,cc,dd,ee,ff]=mote[n*17+i],age=mod(t*(.78+.3*dd)+bb,1),life=(1-age)**1.6;
     let [uu,vv,ww,rr,yy]=dyn(t-age*.72,keys);
     let xx=ww*(.30+dd*.18)*cos(yy/15*PI)*( [0,3,5,6,9].includes(n)?1:-1 );
     let cx=uu+xx*cos(rr)+(aa-.5)*(16+age*109),cy=vv+xx*sin(rr)+(cc-.5)*(18+ww*.081+age*79)-70*age*age+21*sin(.7*age+t*6+7*dd);
     const r=(.48+ff*ff*2.1)*min(1.6,w/355);
     const vq=x.globalAlpha;x.globalAlpha*=life*(.54+.46*ff)*left;
     if(ff>.64){put(ee>.58?warm:cool,cx,cy,r*6,r*6,.67);dot(cx,cy,.84*r,ee>.58?'#FFE5A4':'#c9fcff')}
     else{ x.strokeStyle=ee>.5?'#ffdc9d':'#bdedf3';x.lineWidth=.83;x.beginPath();x.arc(cx,cy,r*1.8,-3.3,1.6);x.stroke();dot(cx,cy-r,r*.65,'#e5ffff');}
     x.globalAlpha=vq;
   }
   put(cool,u,v,w*.65,w*.29,.24);
   x.restore();
   x.translate(u,v+delta*scale*4);x.rotate(theta);x.scale(dir*scale,scale);
   if(near)put(ink,0,41,364,135,.44);
   x.drawImage(frame,-384,-168);
   if(!inTurn){
     x.globalCompositeOperation='lighter';
     put(gold,64,-10,282,42,.12);
     for(let k=0;k<4;k++)star(12+k*65,delta*6-6+4*cos(t*4+k),13,(.5+.5*sin(t*7-k*1.32))**8*.95,.4+k*.04)
     star(-271,-2,11,.49+.4*sin(t*8),.4,true)
   }
 })
}
function bloom(t,u,v,release,land,manual){
 let rr=max(gauss(t,release,.33),gauss(t,land,.24))*(1-manual);if(rr<.001)return;
 let k=t<7?t-release:land-t;
 sf(rr,()=>{
 x.globalCompositeOperation='lighter';put(gold,u,v,208,112,.74);put(air,u,v,142,81,.57);
 for(let i=0;i<120;i++){
  let [a,b,c,d,e]=mote[i],arg=tau*a+1.4*k,rad=(44+151*k)*(.28+1.02*b);
  let U=u+cos(arg)*rad,V=v+.66*rad*sin(arg)-39*k;
  if(i<16)star(U,V,5+e*9,d*1.5,.65,i%3===0);
  else {dot(U,V,.6+c*1.6,d>.36?'#ffdba4':'#dcfdff');put(d>.36?warm:cool,U,V,7,7,.8)}
 }
 star(u-41,v-6,37,1,.45);put(warm,u-35,v-4,221,6,.75);
 });
}
function still(t,v,user,pan){
 const p=phase(t);
 let frac=user[0],zoom=user[1],detail=user[2],q=user[3];
 let s0=1.022+.022*(1-cos(p*2))+.075*gauss(t,7.5,1.3)+.075*gauss(t,1.55,1.2)+.075*gauss(t,13.45,1.2),s=s0*(1+zoom*(detail?1.03:.66));
 let aimX=360+9*sin(p),aimY=639+(detail?-225:112)*zoom;
 x.save();x.translate(360+pan[0],640+pan[1]);x.scale(s,s);x.translate(-aimX,-aimY);
 sea(t);arc(t,v);mist(t,false);
 for(let k of [2,3,6,7])fish(k,t,frac);
 skirt(t,160*v,frac);
 if(!frac||frac<1) {
 star(419,823,38,(gauss(t,.28,.23)+.5*gauss(t,14.31,.2))*(1-frac),.37);star(343,750,24,gauss(t,.72,.18)*(1-frac),.5,true);
 bloom(t,463,831,1.25,13.91,frac);bloom(t,299,780,1.62,13.98,frac);
 }
 for(let k of [1,0,4,5,9,8])fish(k,t,frac);
 mist(t,true);x.restore();
}
const textStyle=(w,font,space)=>{x.font=w+'px '+font;x.letterSpacing=space+'px';x.textBaseline='alphabetic';x.textAlign='center'};
function print(u,v,label,w,font,c,space=0,st=0){
 x.save();textStyle(w,font,space);x.fillStyle=c;
 x.shadowColor='rgba(2,8,13,.79)';x.shadowBlur=5;x.shadowOffsetY=2;
 if(st){x.strokeStyle='rgba(0,9,17,.38)';x.lineWidth=st;x.strokeText(label,u+space/2,v)}
 x.fillText(label,u+space/2,v);x.restore()
}
function shade(y1,y2,depth){
 let g=x.createLinearGradient(0,y1,0,y2);g.addColorStop(0,'rgba(0,9,17,'+depth+')');g.addColorStop(.42,'rgba(0,9,17,'+(depth*.49)+')');g.addColorStop(1,'rgba(0,10,19,0)');x.fillStyle=g;x.fillRect(0,y1,720,y2-y1)
}
function videoType(t,v){
 shade(0,203,.8);shade(1280,1047,.69);
 print(360,65,'HANBOK WITH SHARKS',24,'Studio','#fff5da',5.2,1.35);
 let first=1-ease(2.06,2.47,t)+ease(14.34,14.84,t),end=span(12.67,13.01,14.05,14.37,t);
 let a=span(2.36,2.86,12.49,12.92,t);
 sf(first,()=>{print(360,141,'Frozen Hanbok',79,'SerifA','#fbf8e8',-.65,1.2)});
 sf(end,()=>{print(360,139,'Back to silk.',71,'SerifI','#ffe7ab',.1,1)});
 sf(a,()=>{
 let u=360,h=119;yMark(u,h,159);
 print(360,128,String(round(v*360)).padStart(3,'0')+'°',38,'Meter','#ffe4a4',1.2)
 });
}
function yMark(u,h,dd){x.save();x.strokeStyle='#edcf90';x.lineWidth=1.3;for(let s of [-1,1]){let g=x.createLinearGradient(u+s*65,0,u+s*dd,0);g.addColorStop(0,'#fbd997');g.addColorStop(1,'#eee2ce00');x.strokeStyle=g;x.beginPath();x.moveTo(u+s*63,h);x.lineTo(u+s*dd,h);x.stroke();star(u+s*71,h,6,.92)}x.restore()}
function draw(t,cinema=true,angle=null,user=[0,0,0,0],pan=[0,0]){
 x.setTransform(C.width/720,0,0,C.height/1280,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality=window.expose?'high':'medium';
 let v=angle==null?pos(t):angle;still(t,v,user,pan);
 if(cinema)videoType(t,v)
}
// Decode the first view immediately. Let the browser manage the other angles' decoded cache.
const loaded=im=>im.complete&&im.naturalWidth?Promise.resolve():new Promise((yes,no)=>{
 im.addEventListener('load',yes,{once:true});im.addEventListener('error',no,{once:true});
 if(im.complete){im.naturalWidth?yes():no(new Error('Bad asset'))}
});

let nDone=0;
const mediaReady=Promise.all([bg,...pose.filter(Boolean),...fin,...turn].map(im=>loaded(im).then(()=>{nDone++;document.querySelector('#loading span').textContent=L('Loading the gallery','전시를 준비하고 있습니다')+'  '+Math.round(nDone/49*100)+'%'})));
// Keep eight primary angles available while progressively decoding the 152 in-between frames.
// Each pack is a simple concatenation of the unmodified WebPs in the [frame,bytes] table.
async function moreViews(){
 const packs=[[[5,53426],[10,54416],[15,50134],[25,51306],[30,49746],[35,42330],[45,44948],[50,46520],[55,43718],[65,43528],[70,45812],[75,45222],[85,47252],[90,47842],[95,46316],[105,45946],[110,48184],[115,46210],[125,45684]],[[130,51250],[135,50570],[145,50554],[150,53190],[155,52816],[2,52856],[4,52718],[6,53162],[8,53778],[12,52206],[14,50526],[16,50084],[18,49872],[22,49976],[24,50194],[26,50704],[28,51432],[32,47236],[34,43364]],[[36,43228],[38,42342],[42,43812],[44,44378],[46,44854],[48,46292],[52,45888],[54,44134],[56,43290],[58,41306],[62,42006],[64,43512],[66,43436],[68,44020],[72,45356],[74,44988],[76,45038],[78,45416],[82,46320]],[[84,46958],[86,47412],[88,47582],[92,46476],[94,46102],[96,45824],[98,43496],[102,44234],[104,45798],[106,46262],[108,47428],[112,47980],[114,45858],[116,45948],[118,45342],[122,43640],[124,45700],[126,46326],[128,48364]],[[132,50194],[134,48842],[136,48822],[138,47316],[142,49410],[144,49778],[146,50272],[148,51284],[152,52554],[154,52578],[156,52954],[158,52656],[1,52358],[3,52698],[7,53744],[9,53802],[11,53788],[13,51078],[17,49908]],[[19,49856],[21,49730],[23,49964],[27,51798],[29,51626],[31,48764],[33,45934],[37,42240],[39,42162],[41,42250],[43,44386],[47,45716],[49,46706],[51,46296],[53,45074],[57,42706],[59,41220],[61,41658],[63,43116]],[[67,43756],[69,44946],[71,45358],[73,45482],[77,45496],[79,45716],[81,46018],[83,46566],[87,47552],[89,47238],[91,47492],[93,46354],[97,45586],[99,44196],[101,43876],[103,44620],[107,47428],[109,46930],[111,47988]],[[113,47022],[117,45918],[119,43344],[121,44094],[123,45192],[127,47534],[129,49964],[131,51208],[133,49864],[137,48640],[139,48288],[141,49076],[143,49534],[147,50804],[149,52428],[151,52622],[153,53452],[157,52642],[159,52442]]];
 let next=0;
 async function worker(){
  while(next<packs.length) {
   const batch=next++;
   try{
    const r=await fetch('poses/set-'+batch+'.bin');
    if(!r.ok)continue;
    const data=await r.blob();
    let start=0;
    for(const [i,size] of packs[batch]){
     const url=URL.createObjectURL(data.slice(start,start+size,'image/webp'));
     start+=size;
     try{const el=img(url);await loaded(el);pose[i]=el;window.refreshView?.(i)}
     finally{URL.revokeObjectURL(url)}
    }
   }catch{ /* The eight primary angles remain interactive on slow networks. */ }
  }
 }
 await Promise.all([worker(),worker()])
}
;(()=>{
 const art=$('art'),slider=$('angle'),run=$('play'),vol=$('sound'),audio=$('soundtrack'),select=['whole','detail','hair'].map($);
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let playing=!reduced,sound=false,t=0,dial=null,view=0,ready=false,drag=null,dirty=true;
 let tickTime=null,paintTime=null,queued=false,flip=false,resumeWhenVisible=false;
 let oldDegree=-1,zoom=0,blend=0,detail=0,swap=0,audioID=0;
 const rotation=()=>dial==null?pos(t):dial;
 const label=(node,val,text)=>{node.setAttribute('aria-pressed',String(val));if(text)node.title=text};
 const queue=()=>{if(ready&&!document.hidden&&!queued){requestAnimationFrame(frame);queued=true}};
 function ui(){
   label(run,playing,playing?L('Pause','일시정지'):L('Play','재생'));
   label(vol,sound,sound?L('Mute','효과음 끄기'):L('Enable sound','효과음 켜기'));
   select.forEach((btn,i)=>label(btn,i===view));
   $('hint').textContent=view?L('Drag for a closer look','좌우로 밀어 자세히 보기'):L('Drag to rotate','좌우로 밀어 회전');
   dirty=true;queue();
 }
 function paint(){
   const a=rotation(),deg=round(a*360);
   if(deg!==oldDegree||dirty){
     $('degree').textContent=String(deg).padStart(3,'0')+'°';
     slider.setAttribute('aria-valuetext',deg+L('°','도'));
     if(document.activeElement!==slider||playing)slider.value=String(round(a*1440)/4);
     $('scale').style.setProperty('--portion',(a*100)+'%');
     oldDegree=deg
   }
   const last=(t>12.68&&t<14.39&&dial===null);
   if(flip!==last){flip=last;$('title').textContent=last?'Back to silk.':'Frozen Hanbok';$('title').classList.toggle('end',last)}
   draw(t,false,dial,[blend,zoom,detail,0],[0,0]);
   dirty=false
 }
 function frame(now){
   queued=false;if(!ready||document.hidden)return;
   if(!dirty&&paintTime!==null&&now-paintTime<29){queue();return}
   const dt=tickTime===null?0:max(0,(now-tickTime)/1000);
   paintTime=now;tickTime=now;
   if(playing){
     if(sound&&!audio.paused&&audio.readyState>=2)t=mod(audio.currentTime,15);
     else t=mod(t+dt,15)
   }
   const step=(p,to)=>reduced||abs(to-p)<.008?to:mix(p,to,1-exp(-18*min(dt,.2)));
   if(view&&detail!==view-1&&zoom<.02)detail=view-1;
   const z=view&&detail===view-1?1:0,target=dial===null?0:1;
   zoom=step(zoom,z);blend=step(blend,target);
   paint();
   if(playing||zoom!==z||blend!==target||view&&detail!==view-1)queue()
 }
 function sync(){
   const id=++audioID;
   if(!playing||!sound||document.hidden){audio.pause();return}
   function error(){
     if(id!==audioID)return;
     sound=false;audio.pause();ui();$('hint').textContent=L('Sound unavailable','효과음을 재생할 수 없습니다')
   }
   try{audio.currentTime=t;const p=audio.play();if(p&&p.catch)p.catch(error)}catch(e){error()}
 }
 function pause(){playing=false;sync();ui()}
 function resume(fromStart=false){
   if(fromStart)t=0;else if(dial!==null)t=mod(inverse(dial),15);
   dial=null;view=0;playing=true;drag=null;tickTime=null;sync();ui()
 }
 function choose(value){
   if(playing)pause();
   dial=cap(value);slider.value=String(round(dial*1440)/4);ui()
 }
 function jump(d){choose(mod(round(rotation()*8)+d,8)/8)}
 function focusOn(n){
   if(!n){view=0;ui();return}
   if(view===n)n=0;
   const a=rotation();view=n;choose(a)
 }
 function toggle(){playing?pause():resume()}
 run.addEventListener('click',toggle);
 $('reset').addEventListener('click',()=>resume(true));
 vol.addEventListener('click',()=>{sound=!sound;if(sound&&!playing)resume();else{sync();ui()}});
 select.forEach((btn,n)=>btn.addEventListener('click',()=>focusOn(n)));
 $('prev').addEventListener('click',()=>jump(-1));
 $('next').addEventListener('click',()=>jump(1));
 slider.addEventListener('input',()=>choose(+slider.value/360));
 art.addEventListener('pointerdown',e=>{
   if(!ready||drag||e.button!==0||e.isPrimary===false)return;
   art.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,start:e.clientX,a:rotation(),moved:false};
 });
 art.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.start;
   if(!drag.moved&&abs(dx)<4)return;
   drag.moved=true;choose(mod(drag.a+dx/max(250,art.clientWidth*1.35),1))
 });
 art.addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;const tap=!drag.moved;drag=null;if(tap)toggle()});
 const drop=()=>{drag=null};
 art.addEventListener('lostpointercapture',drop);art.addEventListener('pointercancel',drop);
 window.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!ready)return;
   if(e.target===slider&&['ArrowLeft','ArrowRight','Home','End'].includes(e.code))return;
   if(e.code==='ArrowLeft')jump(-1);
   else if(e.code==='ArrowRight')jump(1);
   else if(e.code==='Space'&&e.target.tagName!=='BUTTON')toggle();
   else if(e.code==='Home')resume(true);
   else if(e.code==='Escape')focusOn(0);
   else return;
   e.preventDefault()
 });
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){resumeWhenVisible=playing;audio.pause();tickTime=null}
   else{if(resumeWhenVisible&&playing)sync();resumeWhenVisible=false;tickTime=null;ui()}
 });
 window.ready=mediaReady.then(()=>{
   ready=true;ui();paint();
   window.refreshView=i=>{if(!playing&&abs(rotation()*160-i)<11){dirty=true;queue()}};
   moreViews();$('loading').hidden=true;queue()
 }).catch(e=>{ready=false;$('loading').textContent=L('The gallery could not load.','전시를 불러오지 못했습니다.');
 const retry=document.createElement('button');retry.id='retry';retry.textContent=L('Try again','다시 시도');retry.onclick=()=>location.reload();$('loading').appendChild(retry);console.error(e)});
})();
