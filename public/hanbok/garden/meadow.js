// Memory Garden, HANBOK 44. World coordinates are metres. An orbiting perspective
// camera looks through clumps of grass and flower stems at the distant lake.
// The distant mountains are a photographic backdrop. The 16 macro blossom
// textures face the camera at the tips of flexible stems.
const TAU=Math.PI*2, clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),mix=(a,b,x)=>a+(b-a)*x;
const sheet=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function ramp(c,h,stops){const g=c.createLinearGradient(0,0,0,h);for(const [p,k] of stops)g.addColorStop(p,k);return g}
function light(c,x,y,r,rgb,opacity=1){
 if(r<=0)return;
 const g=c.createRadialGradient(x,y,0,x,y,r);
 for(const [u,v] of [[0,1],[.12,.7],[.39,.25],[1,0]])g.addColorStop(u,'rgba('+rgb+','+opacity*v+')');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function circle(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
const palettes=[
 ['#163435','#1c4a37','#439354','#9bcd79','#fffaac','#ffe9eb'],
 ['#0b2e32','#1a4842','#457053','#9bbf75','#bce888','#ab96ff'],
 ['#402431','#673928','#a35f2b','#d9983a','#f8da8b','#ef7c43'],
 ['#0c3044','#214760','#316988','#6ab5c8','#c2f3ff','#eefaff']
];
// Strokes in a clump have a fine translucent rim facing the low light.
function sprig(colors,r,variant){
 const blade=sheet(180,192),c=blade.getContext('2d');
 for(let i=0;i<43;i++){
   const x=90+(r()-.5)*90,h=30+r()*134,w=1.3+3.3*r(),z=i/44;
   const lean=(x-90)*.85+(r()-.5)*68;
   const inner=colors[Math.floor(r()*2.7)],g=c.createLinearGradient(x,191,x,191-h);
   g.addColorStop(0,colors[0]);g.addColorStop(.55,inner);g.addColorStop(1,colors[2+(r()*3|0)]);
   c.fillStyle=g;
   c.beginPath();c.moveTo(x-w*.5,192);c.quadraticCurveTo(x+lean*.14-w,192-h*.72,x+lean,192-h);c.quadraticCurveTo(x+lean*.19+w,192-h*.7,x+w*.5,192);c.fill();
   if(variant===1&&z<.35){
    c.strokeStyle=colors[3];c.lineWidth=.9;c.beginPath();c.moveTo(x,185);c.quadraticCurveTo(x,171-h*.71,x+lean,176-h);c.stroke();
    for(let j=0;j<9;j++)circle(c,x+lean*(1-j*.035)+(r()-.5)*5,176-h+j*1.3,r()*1.4+.4,colors[r()<.78?4:5])
   }
 }
 return blade
}
function atlas(source){
 const images=[],d=source.width/4;
 for(let i=0;i<16;i++){
   const pic=sheet(312,312),c=pic.getContext('2d');
   c.drawImage(source,d*(i%4),d*Math.floor(i/4),d,d,0,0,312,312);
   // Alpha test to avoid edge bleed between adjacent cells when mipmapped.
   const raw=c.getImageData(0,0,312,312),v=raw.data;
   for(let k=3;k<v.length;k+=4){const x=(k>>2)%312,y=(k>>2)/312|0;
     const edge=Math.min(x,y,311-x,311-y);
     v[k]=clamp((v[k]-34)*1.18,0,255)*Math.min(1,edge*.25)
   }
   c.putImageData(raw,0,0);
   const sizes=[pic];for(let size of [110,44,18]){const m=sheet(size,size);m.getContext('2d').drawImage(sizes.at(-1),0,0,size,size);sizes.push(m)}
   images.push(sizes)
 }
 return images
}
function populate(){
 const r=random(49831),points=[];
 function add(x,z,h,w,kind,key,hero=false){
   points.push({x,z,h,w,kind,key,hero,phase:r()*TAU,curve:(r()-.5)*.17,turn:(r()-.5)*1.2,lean:r()>.5?1:-1,bend:0,vel:0})
 }
 // A tapered strip behind the foreground. Distant patches are denser.
 for(let i=0;i<418;i++){
   const z=.72+Math.pow(r(),1.15)*11.7,x=(r()-.5)*(z*3.5+1.8);
   add(x,z,.18+r()*.42,.35+r()*.40,0,r()<.23?1:0)
 }
 for(let i=0;i<181;i++){
   const z=1.75+Math.pow(r(),.84)*9.85,x=(r()-.5)*(z*3.15+2);
   add(x,z,.19+r()*.61,.055+r()*.108,1,r()*4|0)
 }
 for(let i=0;i<38;i++){
   const z=.93+r()*1.65,x=(r()-.5)*6.3;
   if(Math.abs(x)<.49&&z<1.64)continue;
   add(x,z,.30+r()*.48,.09+r()*.132,1,r()*4|0)
 }
 // A ring of four distinct, reachable blooms around the camera's focus.
 for(const [x,z,h,w,k] of [[-.24,1.49,.82,.165,0],[.055,1.25,.683,.151,1],[.286,1.58,.66,.2,2],[-.161,1.18,.53,.135,3],[.38,1.09,.79,.17,0],[-.57,1.26,.68,.18,1],[-.02,1.94,.88,.133,3],[.54,1.82,.92,.172,1],[-.81,1.74,.88,.23,2],[.86,1.41,.68,.21,3]]){
   add(x,z,h,w,1,k,true);points.at(-1).curve*=.31
 }
 // Far and near points exist in world space even when they are out of frame.
 return points
}
function star(c,x,y,r,angle,a){
 c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha*=a;
 light(c,0,0,r*1.45,'164,226,255',.45);c.beginPath();
 for(let i=0;i<8;i++){const m=i%2?.114:i%4?.67:1;c.lineTo(Math.cos(i*TAU/8)*r*m,Math.sin(i*TAU/8)*r*m)}
 c.fillStyle='white';c.fill();c.restore()
}
function leaf(c,bx,by,scale,dir,rot,colors){
 c.save();c.translate(bx,by);c.rotate(rot*dir);c.scale(dir*scale,scale);
 const g=c.createLinearGradient(0,0,1,-.68);g.addColorStop(0,colors[0]);g.addColorStop(.4,colors[2]);g.addColorStop(1,colors[4]);
 c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.18,-.52,.72,-.69,1,-.55);c.bezierCurveTo(.7,-.47,.38,-.06,0,0);c.fill();
 c.fillStyle=colors[0]+'77';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.45,-.48,1,-.55);c.bezierCurveTo(.7,-.47,.38,-.06,0,0);c.fill();
 c.lineWidth=.012;c.strokeStyle=colors[4]+'99';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.51,-.48,1,-.55);c.stroke();c.restore()
}
export function landscape(canvas,bg,flowers,prints,model){
 const c=canvas.getContext('2d',{alpha:false}),tiles=atlas(flowers),world=populate(),r=random(1957);
 const grass=palettes.map(p=>[sprig(p,r,0),sprig(p,r,1)]);
 const particles=Array.from({length:205},()=>({x:r(),y:r(),a:r()*TAU,k:r(),p:r()}));
 const stars=Array.from({length:200},()=>[r(),r()*.41,r(),r()*TAU]);
 let W,H,R,land=null,lastKey='',box=null,hot=[],memory=null,projected=[],prev=null,transition=0;
 const {camera:cam}=model;
 function resize(){
   if(!canvas.clientWidth||!canvas.clientHeight)return;
   W=canvas.clientWidth;H=canvas.clientHeight;R=Math.min(2,Math.max(1,devicePixelRatio||1),Math.sqrt(2020000/(W*H)));
   canvas.width=Math.round(W*R);canvas.height=Math.round(H*R);
   lastKey='';prev=null;land=null
 }
 function oldView(){
   if(!W||!H||model.reduced)return;
   prev=sheet(canvas.width,canvas.height);prev.getContext('2d').drawImage(canvas,0,0);transition=.92
 }
 function setting(){
   const {season:s,night}=model;
   const key=[W,H,s,night].join(':');if(lastKey===key)return;lastKey=key;
   const w=Math.floor(W*1.28),h=H;
   land=sheet(Math.ceil(w*R),Math.ceil(h*R));
   const p=land.getContext('2d',{alpha:false});p.scale(R,R);
   // Keep the touch target aligned with the doorway in every season.
   const side=bg.width/2,area=side-6;
   const edge=Math.max(w,h),x=w*.5-edge*.5,top=clamp(h*.435-edge*.484,h-edge,0);
   p.drawImage(bg,(s%2)*side+3,(s>>1)*side+3,area,area,x,top,edge,edge);
   box={x:x+edge*.493,y:top+edge*.484,w:edge,h:edge,total:w};
   p.fillStyle=night?ramp(p,h,[[0,'#081935ac'],[.38,'#0a254558'],[.6,'#07203452'],[1,'#03111f91']])
     :ramp(p,h,[[0,'#f2f1e30c'],[.36,s===2?'#ffb46033':'#fff5df16'],[.67,'#22291a0e'],[1,'#05161c33']]);
   p.fillRect(0,0,w,h)
 }
 function sky(t){
   setting();const {night}=model;
   const dx=(W-box.total)*.5-.116*W*cam.yaw,dy=H*clamp(cam.tilt*.14,-.022,.022),m=H*.023;
   c.drawImage(land,dx,dy-m,box.total,H+m*2);
   const x=box.x+dx,y=box.y*1.046+dy-m;
   c.save();
   if(night){
    for(const [sx,sy,k,off] of stars){
     if(sy>.205)continue;
     c.globalAlpha=(.24+.13*Math.sin(t*.72+off))*(1-sy/.23);
     circle(c,((sx-cam.yaw*.034+1)%1)*W,sy*H+dy,.18+.56*k,'#f1fcff')
    }
   }
   c.globalAlpha=1;c.globalCompositeOperation='screen';
   light(c,x,y,Math.min(box.w*.062,H*.093),'255,183,106',(night?.48:.12)+.045*Math.sin(t*1.43));
   light(c,x,y,box.w*.022,'255,211,148',night?.51:.26);
   c.restore();
   model.igloo={x,y,r:clamp(box.w*.058,30,86)}
 }
 function meadow(t,dt){
   const {season,night,brush,wind}=model;
   const colors=palettes[season],z=cam.zoom;
   const sn=Math.sin(cam.yaw),cs=Math.cos(cam.yaw),lens=H*.817*z;
   const cx=W*.5+cam.pan*W,cy=H*(.63+cam.tilt-.29*z);
   const current=grass[season];
   let n=0;hot.length=0;memory=null;
   for(const b of world){
     const dz=b.z-1.71,px=b.x*cs-dz*sn,pz=1.71+dz*cs+b.x*sn;
     if(pz<.32)continue;
     const k=lens/pz,x=cx+k*px,base=cy+1.17*k+H*z*(.151-.18/pz);
     if(x<-.57*k||x>W+.57*k||base<0||base-b.h*k>H+.035*k)continue;
     b.k=k;b.px=x;b.py=base;b.pz=pz;
     projected[n++]=b
   }
   projected.length=n;projected.sort((a,b)=>b.pz-a.pz);
   const force=[0,.5,1.35][wind];
   const near=H*.12;
   for(let i=0;i<n;i++){
     const b=projected[i],k=b.k,x=b.px,y=b.py,h=b.h*k;
     const wave=Math.sin(b.x*1.28+b.z*.73+t*1.18)+.58*Math.sin(t*2.1+b.x*1.77-b.z*1.12)+.36*Math.cos(t*1.43+b.phase);
     const gust=force*(wave*.044+.026);
     let push=0;
     if(brush.life>0&&Math.abs(x-brush.x)<near*1.65){
       const ox=x-brush.x,oy=y-h-brush.y,rr=Math.hypot(ox,oy)/near;
       if(rr<1.65)push=(ox<0?-1:1)*Math.pow(1-rr/1.65,2)*brush.life*.29
     }
     b.vel+=((push-b.bend)*64-b.vel*8)*dt;b.bend+=b.vel*dt;
     const bend=clamp(gust+b.bend,-.57,.57);
     if(!b.kind){
       const w=b.w*k,ph=h*1.15;
       c.save();c.translate(x,y);c.rotate(bend*.89);
       c.globalAlpha=season===3?.105:(night?.16:.23);
       c.drawImage(current[b.key],-w*.52,-ph,w*1.04,ph*1.14);c.restore();continue
     }
     const ty=y-h*Math.cos(bend),tx=x+h*Math.sin(bend)+b.curve*k;
     if(ty>H+b.w*k||tx< -b.w*k||tx>W+b.w*k)continue;
     const size=Math.max(3,b.w*k*(b.hero?.78:.57));
     const off=tx-x;
     const curve=x+off*.28+.09*h*b.lean;
     c.globalAlpha=b.hero?.71:.4;
     c.lineCap='round';
     const line=clamp(k*.0036,.38,5);
     c.lineWidth=line;c.strokeStyle=colors[1];
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(curve,y-.6*h,tx,ty);c.stroke();
     if(size>13){
       c.lineWidth=Math.max(.45,line*.32);c.strokeStyle=colors[3];
       c.beginPath();c.moveTo(x-line*.19,y);c.quadraticCurveTo(curve-line*.23,y-.6*h,tx,ty);c.stroke()
     }
     if(size>26&&season!==3){
       for(let l=0;l<2;l++){
         const u=l?.62:.35;
         const lx=x*(1-u)**2+2*u*(1-u)*curve+u*u*tx,ly=y*(1-u)**2+2*u*(1-u)*(y-.6*h)+u*u*ty;
         leaf(c,lx,ly,.079*k*(l?.97:1.3),b.lean*(l?-1:1),Math.sin(b.phase+l*4)*.44+bend*.4,colors)
       }
     }
     const src=tiles[season*4+b.key][size>93?0:size>36?1:size>16?2:3];
     if(b.hero&&size>32)light(c,tx,ty,size*.79,season===3?'135,214,255':'255,222,150',.072+Math.sin(t*1.21+b.phase)*.023);
     c.save();c.translate(tx,ty);c.rotate(b.turn+bend*.5);c.scale(1,.86+.12*Math.cos(b.phase+t*.13));
     c.globalAlpha=night?(b.hero?.88:.56):(b.hero?.97:.81);
     c.drawImage(src,-size*.5,-size*.5,size,size);
     c.restore();c.globalAlpha=1;
     if(b.hero&&size>27){
       const phase=t*1.58+b.phase;
       const twinkle=.5+.5*Math.sin(phase);
       if(season===3||night)star(c,tx-size*.19*b.lean,ty-size*.21,Math.min(15,size*.128),phase*.19,.06+.19*twinkle*twinkle);
       if(season===2&&b.key===0&&!memory&&tx>0&&tx<W&&ty<H*.7){
         memory={x:tx,y:ty,size}
       }
     }
     if(size>=6&&ty>=0&&ty<H&&tx>=0&&tx<W)hot.push({x:tx,y:ty,r:clamp(size*.51,12,230),key:b.key,hero:b.hero})
   }
   // A print tucked into the autumn stems, linked to the archive.
   if(memory){
     const size=clamp(memory.size*.74,45,98),x=clamp(memory.x+size*.51,size*.63,W-size*.63),y=Math.min(H*.74,memory.y+memory.size*.75);
     c.save();c.translate(x,y);c.rotate(-.174);c.shadowColor='#0a171c66';c.shadowBlur=10;c.shadowOffsetY=5;
     c.fillStyle='#faf6ed';c.fillRect(-size*.56,-size*.61,size*1.12,size*1.27);
     c.shadowColor='transparent';c.drawImage(prints,-size*.49,-size*.54,size*.98,size*1.02);c.restore();
     hot.push({x,y,r:size*.73,key:0,hero:true,photo:true})
   }
 }

 function air(t){
   const {season:s,night,wind}=model;
   const dx=[.001,.021,.055][wind],num=[21,26,14,82][s];
   c.save();
   for(let j=0;j<num;j++){
    const q=particles[j],u=q.a+t*(.47+q.p);
    let x=((q.x+t*dx*(.36+q.p))%1)*W+Math.sin(u*.73)*H*.038;
    let y=((q.y+t*(.029+q.k*.081)*(s===3?1:.78))%1)*H;
    const w=(.43+q.k*q.k*1.8)*Math.min(1.6,H/750);
    if(s===1){
      x=q.x*W+Math.sin(u*.75)*28;y=(.35+.42*q.y)*H+20*Math.cos(u);
      c.globalAlpha=(.51+.47*Math.cos(u*1.4))*Math.min(1,.33+q.p);
      light(c,x,y,w*8+5,'232,255,117',.73);circle(c,x,y,w*1.3,'#ffffd2')
    }else if(s===3){
      c.globalAlpha=.13+.51*q.p;
      if(q.k>.91)light(c,x,y,w*3.1,'215,241,255',.42);
      circle(c,x,y,w*(q.k>.91?1.04:.68),'#ecfcff')
    }else{
      c.save();c.translate(x,y);c.rotate(q.a+t*.49);c.globalAlpha=.32+q.p*.59;
      const r=w*(s===2?5.4:3.8);
      c.scale(.57+.38*Math.sin(u),1);c.fillStyle=s===0?(q.k>.7?'#ffbcce':'#fff3ee'):(q.k>.55?'#ec9c35':'#da5522');
      c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(r*.9,-r*.52,r*.68,r*.67,0,r);
      c.bezierCurveTo(-r*.98,r*.27,-r*.79,-r*.63,0,-r);c.fill();
      if(s===2){c.lineWidth=.6;c.strokeStyle='#ffefba';c.beginPath();c.moveTo(0,r*1.2);c.lineTo(0,-r*.72);c.stroke()}
      c.restore()
    }
   }
   c.restore();
   const vignette=c.createRadialGradient(W*.5,H*.51,0,W*.5,H*.51,Math.hypot(W,H)*.56);
   vignette.addColorStop(.34,'#05152200');vignette.addColorStop(1,night?'#020e2094':'#14253052');c.fillStyle=vignette;c.fillRect(0,0,W,H);
 }
 function render(time,dt){
   if(!W||!H)return;
   c.setTransform(R,0,0,R,0,0);c.globalAlpha=1;sky(time);meadow(time,dt);air(time);
   if(prev){
    transition-=dt*1.25;
    if(transition>0){c.globalAlpha=transition*transition*(3-2*transition);c.drawImage(prev,0,0,W,H);c.globalAlpha=1}
    else prev=null
   }
 }
 function pick(x,y){
   const d=model.igloo;
   if(d&&cam.zoom<1.45&&Math.hypot(x-d.x,y-d.y)<d.r)return 7;
   let rating=Infinity,key=-1;
   for(let i=hot.length-1;i>=0;i--){
    const f=hot[i],dist=Math.hypot(x-f.x,y-f.y),q=dist/Math.max(22,f.r);
    if(f.photo&&q<=1)return 6;
    if(q<1.17&&q<rating){rating=q;key=f.key}
    if(f.hero&&q<.89)break
   }
   return key<0?null:model.films[model.season][key]
 }
 function release(){prev=null;land=null;lastKey='';canvas.width=canvas.height=1}
 return {resize,oldView,render,pick,release}
}

