// A moving optical axis through a series of nested apertures. Keep scale logarithmic.
const TAU=Math.PI*2, mix=(a,b,p)=>a+(b-a)*p,clamp=(x,l=0,u=1)=>Math.max(l,Math.min(u,x));
function ease(a,b,t){const q=clamp((t-a)/(b-a));return q*q*(3-2*q)}
function dolly(t,...k){
 for(let i=2;i<k.length;i+=2)if(t<=k[i]){
  const q=clamp((t-k[i-2])/(k[i]-k[i-2]));
  return k[i-1]*Math.pow(k[i+1]/k[i-1],q*(.33+.67*q*(3-2*q)))
 }
 return k.at(-1)
}
const rand=(s=9091)=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const surface=(w,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function paint(c,g,x,y,w,h){c.fillStyle=g;c.fillRect(x,y,w,h)}
function ring(c,x,y,r,g,w){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);if(w){c.strokeStyle=g;c.lineWidth=w;c.stroke()}else{c.fillStyle=g;c.fill()}}
function grad(c,x,y,l,m,...cols){const g=c.createLinearGradient(x,y,l,m);cols.forEach((a,i)=>g.addColorStop(i/(cols.length-1),a));return g}
function halo(c,x,y,r,col,a=1){
 if(r<.1||a<=0)return;
 const g=c.createRadialGradient(x,y,0,x,y,r);for(let [q,k] of [[0,'ff'],[.14,'93'],[.4,'42'],[1,'00']])g.addColorStop(q,col+k);
 c.save();c.globalAlpha*=a;paint(c,g,x-r,y-r,r*2,r*2);c.restore()
}
// Match successive focal points and use soft optical transitions. Seeking in
// either direction reproduces exactly the same frame, including the particles.
export async function projector(canvas){
 const c=canvas.getContext('2d',{alpha:false}),mask=surface(1),m=mask.getContext('2d');
 const [mirror,eye,city,record,moon,bears,snow,jacket]=await Promise.all([
  'mirror.webp','eye46.webp','city46.webp','record46.webp','moon46.webp',
  'family.webp','snow46.webp','../media/monologue-moon.webp'
 ].map(async path=>{
   const im=new Image();im.src=new URL(path,import.meta.url);await im.decode();return im
 }));
 const ran=rand(46),dust=Array.from({length:100},()=>[ran(),ran(),ran(),ran()]);
 let W=0,H=0,S,L,D,R,X,Y,t;
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  W=w;H=h;S=Math.min(w,h);L=Math.max(w,h);D=Math.hypot(w,h);X=w*.5;Y=h*.5;
  R=Math.min(2.35,devicePixelRatio||1,Math.sqrt(2230000/(W*H)));
  canvas.width=mask.width=Math.round(W*R);canvas.height=mask.height=Math.round(H*R);
  for(const g of [c,m]){g.setTransform(R,0,0,R,0,0);g.imageSmoothingEnabled=true}
 }
 function optical(radius,alpha,draw,x=X,y=Y,core=.67){
  if(alpha<.001||radius<1)return;
  const full=radius*core>=Math.hypot(Math.max(x,W-x),Math.max(y,H-y));
  if(full&&alpha>=1){draw(c);return}
  m.clearRect(0,0,W+1,H+1);m.save();draw(m);m.restore();
  if(!full){
   const g=m.createRadialGradient(x,y,radius*core,x,y,radius);
   g.addColorStop(0,'#000');g.addColorStop(.5,'#0008');g.addColorStop(1,'#0000');
   m.globalCompositeOperation='destination-in';paint(m,g,0,0,W+1,H+1);m.globalCompositeOperation='source-over'
  }
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=alpha;c.drawImage(mask,0,0);c.restore()
 }
 function shot(g,im,size,u=.5,v=.5,x=X,y=Y){
  const h=size*im.height/im.width;
  g.drawImage(im,x-u*size,y-v*h,size,h)
 }
 function plate(g,im,size,u,v,base){
  const l=X-u*size,r=l+size,top=Y-v*size,bot=top+size,shade=size*.11;
  const edges=l>0||top>0||r<W||bot<H;
  if(edges)paint(g,base,0,0,W,H);
  shot(g,im,size,u,v);
  if(edges){
   for(const [a,b,j,k] of [[l,Y,l+shade,Y],[r,Y,r-shade,Y],[X,top,X,top+shade],[X,bot,X,bot-shade]]){
    if(a===j?(b<0||b>H):(a<0||a>W))continue;
    const fade=grad(g,a,b,j,k,base,base+'00');
    paint(g,fade,Math.min(a,j)-(a===j?size*.5:1),Math.min(b,k)-(b===k?size*.5:1),a===j?size:shade+2,b===k?size:shade+2)
   }
  }
 }
 function air(g,amount){
  if(amount<=0)return;
  g.save();
  for(const [q,p,k,n] of dust){
   const x=((q+Math.sin(t*.54+n*TAU)*.027+1)%1)*W,y=((p+t*(.018+k*.05))%1)*H,r=.36+n*n*1.33;
   g.globalAlpha=amount*(.12+.54*k);
   if(n>.83)halo(g,x,y,3*r,'#f6faff',.58);
   ring(g,x,y,r,'#f8f9fa')
  }
  g.restore()
 }
 function portrait(){
  // Start on the uploaded photograph, then match its gaze to the macro.
  const start=1.014*Math.max(W,H*mirror.width/mirror.height);
  const d=dolly(t,0,start*.151,1.24,start*.17,4.4,.94*S,6.55,1.24*L,7.8,1.55*L,12.5,17.5*D);
  const pw=d/.151,ph=pw*mirror.height/mirror.width,lock=ease(.1,3.9,t);
  const x=clamp(mix(W*.711,X,lock),W-pw*.289,pw*.711);
  const y=clamp(mix(H*.379,Y,lock),H-ph*.636,ph*.364);
  if(d<1.75*D)shot(c,mirror,pw,.711,.364,x,y);
  if(d>1.7*D)shot(c,eye,d,.497,.476,x,y);
  else optical(.47*d,ease(2.45,4.9,t),g=>shot(g,eye,d,.497,.476,x,y),x,y,.68);
  const r=.049*d;
  optical(r,ease(6.75,10.7,t),g=>winter(g,Math.min(cityWidth(),r*2.64)),X,Y,.69)
 }
 function cityWidth(){return L*1.032}
 function winter(g,size){
  shot(g,city,size,.499,.497);
  air(g,.37*ease(9,12,t)*(1-ease(14.5,17.6,t)))
 }
 function street(){
  const d=dolly(t,12.5,cityWidth(),13.9,cityWidth()*1.085,18.8,14.6*D);
  winter(c,d);
  const r=d*.062;
  optical(r,ease(14.5,17.1,t),g=>vinyl(g,Math.min(vinylWidth(),r*2.23)),X,Y,.73)
 }
 function vinylWidth(){return S*1.105}
 function vinyl(g,size){
  plate(g,record,size,.488,.48,'#130f0c');
  const r=.145*size;
  g.save();g.translate(X,Y);g.rotate(-3.35*(1-ease(16.05,20.6,t)));
  g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
  shot(g,jacket,r*2.075,.5,.415,0,0);
  g.fillStyle='#23180c30';g.fillRect(-r,-r,2*r,2*r);
  g.fillStyle='#f5e9d2';g.textAlign='center';g.font='600 '+(.31*r)+'px system-ui,sans-serif';
  g.fillText('독백',0,.666*r);g.restore();
  if(t<23){g.save();g.globalAlpha=1-ease(21.4,23,t);
   ring(g,X,Y,r*.064,grad(g,X-r*.07,Y-r*.045,X+r*.05,Y+r*.065,'#43372c','#e6dbbf','#513e30','#231a17'));g.restore()}
 }
 function music(){
  const d=dolly(t,18.8,vinylWidth(),20.8,vinylWidth()*1.09,24.95,6.4*D);
  vinyl(c,d);
  optical(.142*d,ease(21.85,24.2,t),g=>cityMoon(g,Math.min(moonWidth(),d*.34)))
 }
 function moonWidth(){return 1.02*Math.max(W,H*moon.width/moon.height)}
 function cityMoon(g,d){
  const ph=d*moon.height/moon.width;
  const progress=ease(25.6,28.9,t);
  const mx=d<W?X:clamp(mix(.625*W,X,progress),W-.373*d,.627*d);
  const my=ph<H?Y:clamp(mix(.31*H,Y,progress),H-.69*ph,.31*ph);
  shot(g,moon,d,.627,.31,mx,my);
  return [mx,my]
 }
 function dusk(){
  const d=dolly(t,24.95,moonWidth(),26.2,moonWidth()*1.07,30,11*D);
  const [x,y]=cityMoon(c,d),r=.082*d;
  optical(r,ease(26.45,29.08,t),g=>family(g,Math.min(photoWidth(),r*1.38)),x,y,.64)
 }
 function photoWidth(){return Math.min(.742*W,.488*H)}
 function family(g,d){
  const tilt=1-ease(31.15,35.5,t);
  paint(g,grad(g,0,0,W,H,'#251e1e','#493329','#141419'),0,0,W,H);
  g.save();g.translate(X,Y);g.rotate(-.097*tilt);
  g.translate(-.124*d*(1-tilt),-.327*d*(1-tilt)-.04*d);
  const h=d*1.52;
  if(d<3*L){
   g.shadowColor='#100f0e88';g.shadowBlur=clamp(.1*d,3,30);g.shadowOffsetY=d*.05;
   paint(g,grad(g,-d*.5,-d*.5,d*.5,d*.6,'#fffdf8','#ece7df','#fdfbf7'),-.538*d,-h*.5-.036*d,1.076*d,h+.185*d);
   g.shadowColor='transparent';g.fillStyle='#273947';g.textAlign='center';
   g.font='600 '+(.054*d)+'px system-ui,sans-serif';g.fillText('막내가 돌아왔다',0,h*.5+d*.089)
  }
  g.drawImage(bears,0,bears.height*.065,bears.width,bears.width*1.52,-d*.5,-h*.5,d,h);
  g.restore()
 }
 function crystal(g,d){
  plate(g,snow,d,.499,.488,'#07131d');
  air(g,.27*(1-ease(38.3,40.6,t)))
 }
 function finale(){
  const d=dolly(t,30,photoWidth(),31.8,photoWidth()*1.089,36.35,4.25*D);
  const flake=.81*S;
  if(t<36.35){
   family(c,d);
   const r=d*.22*ease(32.55,35.58,t);
   optical(r,ease(33.14,35.88,t),g=>crystal(g,Math.min(flake,r*2.45)),X,Y,.64)
  }else{
   crystal(c,dolly(t,36.35,flake,39.7,S*.935,43,6.72*D));
   const white=ease(39.78,42.86,t);
   if(white){c.globalAlpha=white;paint(c,'#d6e2e9',0,0,W+1,H+1);c.globalAlpha=1}
  }
 }
 function render(seconds){
  if(!W||!H)return;
  t=clamp(seconds,0,43);c.globalAlpha=1;
  paint(c,'#0a1115',0,0,W+1,H+1);
  if(t<12.5)portrait();else if(t<18.8)street();else if(t<24.95)music();else if(t<30)dusk();else finale();
  const vignette=c.createRadialGradient(X,Y,.22*S,X,Y,D*.57);
  vignette.addColorStop(0,'#050c1100');vignette.addColorStop(1,'#02090d8f');
  c.globalAlpha=1-ease(39.8,42,t);paint(c,vignette,0,0,W+1,H+1);c.globalAlpha=1
 }
 return {render,resize,release(){canvas.width=canvas.height=mask.width=mask.height=1;W=H=0}}
}
