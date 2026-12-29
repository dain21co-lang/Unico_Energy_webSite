// V66 · seven pictures, each hidden inside the one before, and the last holds the first.
const clamp=(x,l=0,u=1)=>Math.max(l,Math.min(u,x)),ease=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q)};
// name, picture, where the frame rests, the way in (u, v, radius as a share of the width), tone behind it
const LEVELS=[
 ['Her skirt','../hws/art/jade.webp',.5,.46,.60,.612,.085],
 ['Meokbit, awake','../hws/art/sharks.webp',.36,.42,.1852,.3435,.0105],
 ['The first touch','../hws/art/aurora.webp',.715,.5,.7565,.309,.0052],
 ['The warmest igloo','../hws/igloo/night.webp',.5,.5,.655,.575,.10],
 ['Ice Records','record46.webp',.5,.48,.4885,.481,.13],
 ['One snowflake','snow46.webp',.5,.488,.499,.488,.030],
 ['Maru 037','../hws/art/maru.webp',.5,.46,.527,.6605,.022]];
export async function projector(canvas){
 const c=canvas.getContext('2d',{alpha:false}),mask=document.createElement('canvas'),m=mask.getContext('2d');
 const im=await Promise.all(LEVELS.map(async l=>{const i=new Image();i.src=new URL(l[1],import.meta.url);await i.decode();return i}));
 let W=0,H=0,R=1,D=0,geo=[],starts=[],LEN=43;
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  W=w;H=h;D=Math.hypot(w,h);R=Math.min(2,devicePixelRatio||1,Math.sqrt(1700000/(W*H)));
  canvas.width=mask.width=Math.round(W*R);canvas.height=mask.height=Math.round(H*R);
  for(const g of [c,m]){g.setTransform(R,0,0,R,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'}
  geo=LEVELS.map((l,i)=>{const I=im[i],s=Math.max(W/I.width,H/I.height),w=I.width*s,h=I.height*s,x=clamp(W/2-l[2]*w,W-w,0),y=clamp(H/2-l[3]*h,H-h,0);
   return {w,h,x,y,px:x+l[4]*w,py:y+l[5]*h,u:l[4],v:l[5],z:Math.log(Math.max(W,H)/(2*l[6]*w))}});
  const sum=geo.reduce((a,g)=>a+g.z,0);let t=0;starts=geo.map(g=>{const a=t;g.d=g.z/sum*LEN;t+=g.d;return a})
 }
 const at=t=>{t=((t%LEN)+LEN)%LEN;let i=starts.length-1;while(i&&starts[i]>t)i--;return i};
 function render(t){
  if(!W)return;t=((t%LEN)+LEN)%LEN;const i=at(t),g=geo[i],n=geo[(i+1)%geo.length],N=im[(i+1)%im.length],q=(t-starts[i])/g.d;
  const Z=Math.exp(q*g.z),k=Math.exp((q-1)*g.z),lock=1-ease(0,.62,q),w=g.w*Z,h=g.h*Z;
  let px=W/2+(g.px-W/2)*lock,py=H/2+(g.py-H/2)*lock;
  const x=clamp(px-g.u*w,W-w,0),y=clamp(py-g.v*h,H-h,0);px=x+g.u*w;py=y+g.v*h;
  c.globalAlpha=1;c.drawImage(im[i],x,y,w,h);
  const a=ease(.30,.58,q);
  if(a>0){
   // the next picture, feathered into the way in; the feather is gone when it fills the screen
   const X=px-W/2*k,Y=py-H/2*k,kw=W*k,kh=H*k,soft=1-ease(.80,1,q);
   m.globalCompositeOperation='source-over';m.clearRect(0,0,W+1,H+1);m.save();m.beginPath();m.rect(X,Y,kw,kh);m.clip();
   m.drawImage(N,X+n.x*k,Y+n.y*k,n.w*k,n.h*k);m.restore();
   if(soft>.004){m.globalCompositeOperation='destination-in';
    const e=.30*soft;for(const [x0,y0,x1,y1] of [[X,0,X+kw,0],[0,Y,0,Y+kh]]){const f=m.createLinearGradient(x0,y0,x1,y1);f.addColorStop(0,'#0000');f.addColorStop(e,'#000');f.addColorStop(1-e,'#000');f.addColorStop(1,'#0000');m.fillStyle=f;m.fillRect(0,0,W+1,H+1)}
    m.save();m.translate(px,py);m.scale(kw/2,kh/2);const o=1+(1-soft)*1.2,f=m.createRadialGradient(0,0,.55*o,0,0,1.0*o);f.addColorStop(0,'#000');f.addColorStop(1,'#0000');m.fillStyle=f;m.fillRect(-px/(kw/2)-1,-py/(kh/2)-1,W/(kw/2)+2,H/(kh/2)+2);m.restore()}
   m.globalCompositeOperation='source-over';
   c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(mask,0,0);c.restore()
  }
  const v=c.createRadialGradient(W/2,H/2,.25*Math.min(W,H),W/2,H/2,D*.6);v.addColorStop(0,'#04101600');v.addColorStop(1,'#04101670');c.globalAlpha=1;c.fillStyle=v;c.fillRect(0,0,W+1,H+1)
 }
 return {render,resize,name:t=>LEVELS[at(t)][0],last:t=>{const s=starts[6];return clamp((t-s)/(LEN-s))},release(){canvas.width=canvas.height=mask.width=mask.height=1;W=H=0}}
}
