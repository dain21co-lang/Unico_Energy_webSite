(()=>{
'use strict';
const $=id=>document.getElementById(id),ko=new URLSearchParams(location.search).get('lang')==='ko',L=(e,k)=>ko?k:e;
document.documentElement.lang=ko?'ko':'en';
const canvas=$('scene'),ctx=canvas.getContext('2d',{alpha:false}),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,began=performance.now(),orbitHome=.28,wantOrbit=.28,homePause=0,chosen=-1,faceID=-1,active=-1,gesture=null,lastDraw=0,ready=false,doorSpot=null;
const data=[
['hanbok','The girl in jade','비취빛 한복소녀'],['bears','Stay close','엄마 곁에'],['maru','Maru 037','마루 037'],['sharks','Swimming through the sky','하늘을 나는 상어들'],['sleep','Five more minutes','5분만 더'],['jade','Silver thread','은빛 자수'],['family','Together at last','한자리에 모인 가족']
].map(([k,en,kr])=>({k,name:L(en,kr)}));
const images={},endTextures={};
const getImage=src=>{const im=new Image();im.src=src;return im};
const land=getImage('night.webp');
for(let d of data)images[d.k]=getImage('../art/'+d.k+'.webp');
function thumbnails(){
 for(let d of data){
  const im=images[d.k];if(!im.naturalWidth)continue;const c=document.createElement('canvas');c.width=300;c.height=184;
  const g=c.getContext('2d'),ow=im.width,oh=im.height,p=Math.max(300/ow,184/oh),y=d.k==='jade'?.04:d.k==='maru'?.26:d.k==='hanbok'?.12:.5;
  g.drawImage(im,(300-ow*p)*.5,(184-oh*p)*y,ow*p,oh*p);endTextures[d.k]=c
 }
}
const pi=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>cl(t)**2*(3-2*cl(t)),V=(x,y,z)=>[x,y,z],add=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]),mul=(a,s)=>a.map(n=>n*s),dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rnd=i=>{let n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
function rotX(p,a){return V(p[0],p[1]*Math.cos(a)-p[2]*Math.sin(a),p[1]*Math.sin(a)+p[2]*Math.cos(a))}function rotY(p,a){return V(p[0]*Math.cos(a)+p[2]*Math.sin(a),p[1],-p[0]*Math.sin(a)+p[2]*Math.cos(a))}function rotate(p,lat,lon){return rotY(rotX(p,-lat),lon)}
const R=2.15,blocks=[];let bootStart=null,bootDone=false,heroMode=false,wire=0,assemble=1,heroTime=0;let id=0;
// Spherical shell: each archive object is one of the actual curved shell blocks.
for(let r=0;r<4;r++){let n=[12,9,7,4][r],lo=r*pi/8+.010,hi=(r+1)*pi/8-.010,lat=(lo+hi)/2;for(let j=0;j<n;j++){let lon=(j+((r%2)||r===0?.5:0))*2*pi/n;let key=-1;if(r===0){if(j===0)key=0;if(j===1)key=1;if(j===11)key=2}blocks.push({id:id++,lat,lon,u:pi/n-.013,v:(hi-lo)/2,key})}}
const BASEH=.84;for(let j=1;j<12;j++)blocks.push({id:id++,lat:0,lon:j*2*pi/12,u:pi/12-.013,v:BASEH/2-.012,key:-1,cyl:true});blocks.push({id:id++,lat:0,lon:0,u:pi/12-.013,v:BASEH/2-.012,key:-1,cyl:true,door:true});
for(const [n,k] of [[3,3],[5,4],[7,5],[9,6]])blocks[n].key=k;
function snowLayer(t,n,seed,size,speed,alpha,sway){const tt=reduced?0:t*.001;for(let i=0;i<n;i++){const a=rnd(i+seed),b=rnd(i+seed+500),c=rnd(i+seed+900);const y=((b+tt*speed*(.6+c*.8))%1)*(H+40)-20;const x=(((a+tt*speed*.4*(.5+c)+Math.sin(tt*(.4+c)+i)*sway/W)%1)+1)%1*(W+40)-20;ctx.globalAlpha=alpha*(.45+a*.55);const rr=size*(.55+c*.9);if(size<2.2)ctx.fillRect(x-rr,y-rr,rr*1.8,rr*1.8);else{ctx.beginPath();ctx.arc(x,y,rr,0,2*pi);ctx.fill()}}ctx.globalAlpha=1}
let auroraStrip=null,auroraCv=null;
function auroraFx(t,a){if(a<.01)return;if(!auroraStrip){auroraStrip=document.createElement('canvas');auroraStrip.width=4;auroraStrip.height=160;const x=auroraStrip.getContext('2d'),g=x.createLinearGradient(0,0,0,160);g.addColorStop(0,'rgba(150,110,255,0)');g.addColorStop(.35,'rgba(140,130,255,.35)');g.addColorStop(.72,'rgba(90,255,190,.85)');g.addColorStop(.9,'rgba(120,255,170,1)');g.addColorStop(1,'rgba(120,255,170,0)');x.fillStyle=g;x.fillRect(0,0,4,160)}
 const dg=ctx.createLinearGradient(0,0,0,H*.5);dg.addColorStop(0,'rgba(14,24,54,'+(.66*a)+')');dg.addColorStop(.6,'rgba(22,36,68,'+(.30*a)+')');dg.addColorStop(1,'rgba(30,44,76,0)');ctx.fillStyle=dg;ctx.fillRect(0,0,W,H*.5);
 const tt=reduced?0:t*.001,AW=410,AH=126,sw=1;if(!auroraCv){auroraCv=document.createElement('canvas');auroraCv.width=AW;auroraCv.height=AH}const ax=auroraCv.getContext('2d');ax.clearRect(0,0,AW,AH);ax.globalCompositeOperation='lighter';
 for(let b=0;b<3;b++){const base=AH*(.34+b*.12),amp=AH*.07;for(let x=-sw;x<AW+sw;x+=sw){const u=x/AW,y=base+amp*Math.sin(u*5.2+tt*.22+b*1.7)+amp*.5*Math.sin(u*11.3-tt*.31+b),hgt=AH*(.29+.13*Math.sin(u*7.1+tt*.4+b*2.1)),k=.5+.5*Math.sin(u*9.7+tt*(.5+b*.13)+b*3.1);ax.globalAlpha=(.095+.38*k*k)*(b===1?1:.7);ax.drawImage(auroraStrip,0,0,4,160,x,y-hgt,sw+.17,hgt)}}
 ax.globalAlpha=1;ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=a;ctx.imageSmoothingEnabled=true;ctx.drawImage(auroraCv,0,0,AW,AH,0,0,W,H*.54);
 ctx.restore();ctx.globalAlpha=1}
let faces=[],project,cam;
function face(points,col,alpha=1,tex=null,uv=null){if(alpha<.025)return;let p=points.map(project);if(p.some(q=>q[2]<.08))return;let n=unit(cross(sub(points[1],points[0]),sub(points[2],points[0])));let ctr=mul(points.reduce((a,b)=>add(a,b),[0,0,0]),1/points.length);if(dot(n,sub(cam,ctr))<0)return;faces.push({pick:faceID,p,z:p.reduce((s,x)=>s+x[2],0)/p.length,col,n,alpha,tex,uv})}
const frost=document.createElement('canvas');frost.width=frost.height=256;const fc=frost.getContext('2d');let fd=fc.createImageData(256,256);for(let i=0;i<fd.data.length;i+=4){let n=rnd(i*2+17);fd.data[i]=fd.data[i+1]=fd.data[i+2]=n>.5?255:18;fd.data[i+3]=Math.floor(Math.pow(Math.abs(n-.5)*2,2)*95)}fc.putImageData(fd,0,0);const frostPattern=ctx.createPattern(frost,'repeat');const icePat=frostPattern;
const neon32Strong=false;
const neon32Palette=neon32Strong?[[40,235,255],[45,255,165],[118,135,255],[211,88,255],[255,91,180],[255,190,91]]:[[105,217,243],[103,218,209],[132,206,246],[160,174,246],[196,160,238]];
let neon32Level=0,neon32Clock=0;
function neon32RGB(n,clock){const p=neon32Palette,phase=((n%p.length)+p.length+(reduced?0:clock*(neon32Strong?.33:.18)))%p.length,j=Math.floor(phase),k=phase-j,e=k*k*(3-2*k);return p[j].map((x,i)=>Math.round(x+(p[(j+1)%p.length][i]-x)*e))}
function neon32Color(a){return 'rgb('+a.join(',')+')'}
function neon32Power(id){return neon32Level*(reduced?.88:(.72+.28*Math.sin(neon32Clock*(neon32Strong?2.0:1.15)-id*.69)))}
function shell07(hero,t,et,ep=null){
 let disp=1-hero,opacity=ep?ep.opacity:hero*ease(cl((et-1300)/500));if(opacity<.01)return;
 let oldWire=wire;let neonId=-1;let glow=.35+.45*Math.pow(Math.max(0,Math.sin(t*.0018)),3);
 function pol(p,n,col,edge=false){let actual=cross(sub(p[1],p[0]),sub(p[2],p[0]));if(dot(actual,n)<0)p=p.slice().reverse();let start=faces.length;face(p,col,opacity);if(faces.length>start){faces[faces.length-1].heroEdge=edge;if(!ep)faces[faces.length-1].neon32Id=neonId}}
 const sph=(u,v,r)=>V(r*Math.sin(u)*Math.cos(v),r*Math.sin(v),r*Math.cos(u)*Math.cos(v));
 for(const b of blocks){neonId=b.id;faceID=b.door?6:b.key>=0?b.key:b.id%7;let center=b.cyl?V(R*Math.sin(b.lon),BASEH/2,R*Math.cos(b.lon)):add(sph(b.lon,b.lat,R),V(0,BASEH,0)),dir=unit(center),pulse=(.013+.022*Math.pow(Math.max(0,Math.sin(t*.0018-b.id*.47)),7)),gap=(1-assemble)*1.3+disp*.7+pulse,off=add(mul(dir,gap),V(0,disp*(.25+rnd(b.id)*1.4),0));
 if(ep){let a=ep.spin*(.65+rnd(b.id+74)*.85)*(rnd(b.id+61)>.5?1:-1);let spread=ep.scatter*(.35+rnd(b.id+84)*.9);off=add(mul(dir,spread*.85),V((rnd(b.id+100)-.5)*spread*.9,spread*(.45+rnd(b.id+16)*.9),0));var turn=a;}
 const pt=(u,v,r)=>{let p=b.cyl?V(r*Math.sin(u+b.lon),BASEH/2+v,r*Math.cos(u+b.lon)):add(sph(u+b.lon,v+b.lat,r),V(0,BASEH,0));if(ep)p=add(center,rotY(rotX(sub(p,center),turn*.55),turn));return add(p,off)};let u=b.u,v=b.v;
 let shade=144+rnd(b.id*29+8)*44;let base=[shade*.96,shade,shade*1.10];
 if(b.door){for(let j=0;j<8;j++){let l=mix(-u,u,j/8),r=mix(-u,u,(j+1)/8),xm=R*Math.sin((l+r)/2),top=.03+Math.sqrt(Math.max(0,.74*.74-xm*xm)),y0=Math.max(-v,top-BASEH/2);if(y0<v-.015){let n=unit(sph(b.lon+(l+r)/2,0,R));pol([pt(l,y0,R),pt(r,y0,R),pt(r,v,R),pt(l,v,R)],n,base);pol([pt(l,y0,R-.16),pt(l,v,R-.16),pt(r,v,R-.16),pt(r,y0,R-.16)],mul(n,-1),[120,134,150])}}pol([pt(-u,v,R),pt(u,v,R),pt(u,v,R-.16),pt(-u,v,R-.16)],V(0,1,0),[207,216,226]);continue}
 // coarse quadrilateral curved stone face, actual spherical corners
 let a=pt(-u,-v,R),c=pt(u,-v,R),d=pt(u,v,R),e=pt(-u,v,R);let ai=pt(-u,-v,R-.16),ci=pt(u,-v,R-.16),di=pt(u,v,R-.16),ei=pt(-u,v,R-.16);
 // split each block into three curved vertical strips, but only perimeter glows
 if(b.key>=0){
   // Restore the V06 photo-bearing curved ice blocks, without sacrificing the V07 shell.
   const nx=7,ny=5,tex=endTextures[data[b.key].k]||images[data[b.key].k],photoAlpha=opacity*(ep?ep.photo:ease(cl((et-3400)/1000)));
   const uv=(i,j)=>[(i-1)/(nx-2),1-(j-1)/(ny-2)];
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
     let l=mix(-u,u,i/nx),r=mix(-u,u,(i+1)/nx),lo=mix(-v,v,j/ny),hi=mix(-v,v,(j+1)/ny);
     let A=pt(l,lo,R),B=pt(r,lo,R),D=pt(r,hi,R),E=pt(l,hi,R),n=unit(sph(b.lon+(l+r)/2,b.lat+(lo+hi)/2,R));
     let interior=i>0&&i<nx-1&&j>0&&j<ny-1;
     if(interior&&photoAlpha>.005){
       let n0=faces.length;face([A,B,D],base,opacity,tex,[uv(i,j),uv(i+1,j),uv(i+1,j+1)]);
       face([A,D,E],base,opacity,tex,[uv(i,j),uv(i+1,j+1),uv(i,j+1)]);
       for(let k=n0;k<faces.length;k++)faces[k].reveal=ep?ep.photo:ease(cl((et-3400)/1000));
     }else pol([A,B,D,E],n,interior?base:[195,211,223]);
   }
 }else{for(let j=0;j<3;j++){let l=mix(-u,u,j/3),r=mix(-u,u,(j+1)/3);let n=unit(sph(b.lon+(l+r)/2,b.lat,R));pol([pt(l,-v,R),pt(r,-v,R),pt(r,v,R),pt(l,v,R)],n,base.map(x=>x*(.96+j*.022)));}}
 pol([a,ai,ci,c],V(0,-1,0),[143,158,174]);pol([e,d,di,ei],V(0,1,0),[207,216,226]);let side=V(Math.cos(b.lon),0,-Math.sin(b.lon));pol([c,ci,di,d],side,[158,173,191]);pol([a,e,ei,ai],mul(side,-1),[165,180,199]);
 // actual curved border, depth-sorted alongside the solid faces
 let p=[a,pt(0,-v,R),c,pt(u,0,R),d,pt(0,v,R),e,pt(-u,0,R)];if(dot(dir,sub(cam,center))>0){let pts=p.map(project);if(pts.every(q=>q[2]>.1))faces.push({p:pts,z:pts.reduce((s,x)=>s+x[2],0)/pts.length-.022,heroOutline:true,alpha:opacity,glow:glow,neon32Id:neonId})}
 }
 // three rows of tunnel voussoirs, front face and side walls
 for(let k=0;k<3;k++){let z=1.62+k*.42,z2=z+.40;for(let j=0;j<7;j++){faceID=6;neonId=100+k*7+j;let a=j*pi/7+.012,b=(j+1)*pi/7-.012;let outer=.77,inner=.55;let off=ep?V(ep.scatter*(rnd(k*7+j+45)-.5)*1.4,ep.scatter*(.25+rnd(k*7+j+68)*.7),ep.scatter*.5):V(disp*.24,disp*.37,(1-assemble)*.55+disp*.28);let pt=(ang,r,zz)=>add(V(r*Math.cos(ang),.03+r*Math.sin(ang),zz),off);let A=pt(a,outer,z),B=pt(b,outer,z),D=pt(a,outer,z2),E=pt(b,outer,z2),ai=pt(a,inner,z),bi=pt(b,inner,z),di=pt(a,inner,z2),ei=pt(b,inner,z2);let n=V(Math.cos((a+b)/2),Math.sin((a+b)/2),0);pol([A,B,E,D],n,[155,169,186]);pol([ai,di,ei,bi],mul(n,-1),[95,110,127]);pol([D,E,ei,di],V(0,0,1),[182,195,211]);pol([A,ai,bi,B],V(0,0,-1),[151,165,182]);pol([A,D,di,ai],V(Math.sin(a),-Math.cos(a),0),[175,190,208]);pol([B,bi,ei,E],V(-Math.sin(b),Math.cos(b),0),[164,180,197]);if(k===2){let pts=[D,E,ei,di].map(project);if(pts.every(q=>q[2]>.1))faces.push({p:pts,z:pts.reduce((s,x)=>s+x[2],0)/4-.023,heroOutline:true,alpha:opacity,glow:.7,neon32Id:neonId})}}}
}
function texture(f){
 const p=f.p;
 const im=f.tex;
 if(!im||!im.width)return;
 const [a,b,c]=f.uv.map(v=>[v[0]*im.width,v[1]*im.height]),[A,B,D]=p;
 const du=b[0]-a[0],dv=b[1]-a[1],eu=c[0]-a[0],ev=c[1]-a[1],det=du*ev-dv*eu;
 if(Math.abs(det)<.001)return;
 const aa=((B[0]-A[0])*ev-(D[0]-A[0])*dv)/det,cc=((D[0]-A[0])*du-(B[0]-A[0])*eu)/det,bb=((B[1]-A[1])*ev-(D[1]-A[1])*dv)/det,dd=((D[1]-A[1])*du-(B[1]-A[1])*eu)/det;
 ctx.save();
 const mx=(A[0]+B[0]+D[0])/3,my=(A[1]+B[1]+D[1])/3;
 let ex=Math.max(...p.map(v=>Math.abs(v[0]-mx))),ey=Math.max(...p.map(v=>Math.abs(v[1]-my)));
 ctx.beginPath();
 p.forEach((q,i)=>{let x=q[0]+(q[0]-mx)*1.10/Math.max(1,ex),y=q[1]+(q[1]-my)*1.10/Math.max(1,ey);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});
 ctx.closePath();ctx.clip();
 ctx.transform(aa,bb,cc,dd,A[0]-aa*a[0]-cc*a[1],A[1]-bb*a[0]-dd*a[1]);ctx.globalAlpha=f.reveal??1;ctx.drawImage(im,0,0);ctx.restore();
}
function paintIce(f){
 let P=f.p;ctx.beginPath();P.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();
 if(f.heroOutline){
 const id=f.neon32Id??(Math.round(f.z*10)),rgb=neon32RGB(id,neon32Clock);
 ctx.globalAlpha=.9;ctx.strokeStyle='#16344c';ctx.lineWidth=2.1;ctx.stroke();
 ctx.globalAlpha=.63+neon32Power(id)*.36;ctx.strokeStyle=neon32Color(rgb);ctx.lineWidth=1.15+wire*1.45;ctx.stroke();
 ctx.globalAlpha=1;return
 }
 const ld=cl(dot(f.n,light)*.65+.39),r=f.col[0]/205;
 let g=ctx.createLinearGradient(P[0][0],P[0][1],P[2][0]+.01,P[2][1]+.01);
 const a=Math.round(120*ld+58*r),cc=(v)=>'rgb('+[a-24+v,a+28+v,a+56+v].join(',')+')';
 g.addColorStop(0,cc(24));g.addColorStop(.55,cc(0));g.addColorStop(1,cc(-14));ctx.fillStyle=g;ctx.globalAlpha=1-.58*wire;ctx.fill();
 if(f.tex){texture(f);return}
 else if(icePat){ctx.globalAlpha=.17+.14*ld;ctx.fillStyle=icePat;ctx.fill()}
 ctx.globalAlpha=wire*.5+.17;ctx.strokeStyle='#c5efff';ctx.lineWidth=.74;ctx.stroke();ctx.globalAlpha=1
}
let light=unit(V(-.47,.72,.5));
function size(){W=innerWidth;H=innerHeight;const ratio=Math.min(devicePixelRatio||1,2.1,2200/Math.max(W,H));canvas.width=W*ratio;canvas.height=H*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)}
function glow(x,y,r,c,a){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha*=a;
 const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()
}
function background(t){
 ctx.fillStyle='#051b38';ctx.fillRect(0,0,W,H);let h=H*.601;
 if(land.naturalWidth){
  const sw=land.width,sh=land.height;
  ctx.drawImage(land,0,0,sw,sh*.412,0,0,W,h+3);
  ctx.drawImage(land,0,sh*.703,sw,sh*.296,0,h,W,H-h);
 }
 const g=ctx.createLinearGradient(0,0,0,H);
 for(let [p,c] of [[0,'#0210256b'],[.3,'#00193213'],[.54,'#31547565'],[.59,'#7eabcad9'],[.602,'#94b4d4'],[.68,'#4f82b68a'],[.74,'#14376765'],[1,'#011128f3']])g.addColorStop(p,c);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);auroraFx(t,.66);
 ctx.fillStyle='#e1f6ff';snowLayer(t,138,780,1.1,.024,.78,16)
}
function scene(t,cover=false){
 const tall=W<=H,et=reduced?7200:Math.max(0,t-began),arrival=ease(et/2050),gather=ease((et-140)/2090);
 const cx=W*.5,cy=H*(cover?.50:.486);
 background(t);
 orbitHome=mix(orbitHome,wantOrbit,reduced?1:.24);
 const orbit=orbitHome+(1-gather)*.79+(reduced||t<homePause?0:Math.sin(t*.0004)*.106);
 let dist=8.4+(1-arrival)*1.6;
 cam=V(Math.sin(orbit)*dist,2.28+(1-gather)*2.35,Math.cos(orbit)*dist);
 const fw=unit(sub(V(0,1.37,0),cam)),right=unit(cross(fw,V(0,1,0))),up=cross(right,fw);
 const focal=Math.min(W*1.63,H*(cover?1.42:1.17))*(.71+.29*gather);
 project=v=>{let d=sub(v,cam),z=dot(d,fw);return[cx+focal*dot(d,right)/z,cy-focal*dot(d,up)/z,z]};
 let floor=project(V(0,0,0))[1],sr=focal*2.6/dist;
 ctx.save();ctx.translate(cx,floor);ctx.scale(1,.19);glow(0,0,sr*1.28,'#00132c',.9);glow(0,0,sr*1.01,'#011329',1);ctx.restore();
 assemble=gather;wire=1-ease((et-450)/1650);neon32Level=.96;neon32Clock=t/2010;
 let ep={spin:(1-gather)*2.25,scatter:(1-gather)*2.19,opacity:1,photo:ease((et-700)/1800)};
 light=unit(rotY(V(-.47,.72,.5),orbit));
 faces=[];shell07(1,t,8000,ep);
 const pos=project(V(0,.28,2.89)),front=Math.cos(orbit),rr=focal*.535/pos[2],entrance=cl((front-.51)/.36)*cl((gather-.76)/.24);
 doorSpot=entrance>.2?[pos[0],pos[1],rr*1.48]:null;
 if(entrance>0){
  const opening=[];for(let i=0;i<=24;i++)opening.push(project(V(.56*Math.cos(pi*i/24),.03+.56*Math.sin(pi*i/24),2.836)));
  faces.push({p:opening,z:pos[2]+.09,door:true,pick:6})
 }
 faces.sort((a,b)=>b.z-a.z);
 for(let f of faces){
  if(!f.door){paintIce(f);continue}
  ctx.save();ctx.beginPath();for(let q of f.p)ctx.lineTo(q[0],q[1]);ctx.closePath();let g=ctx.createLinearGradient(0,pos[1]-.5*rr,0,pos[1]+rr*.65);
  g.addColorStop(0,'#cd6314');g.addColorStop(.55,'#ffbe50');g.addColorStop(1,'#fff39f');ctx.fillStyle=g;ctx.fill();ctx.restore();
 }
 if(entrance>0){
  ctx.save();ctx.globalCompositeOperation='screen';ctx.translate(pos[0],pos[1]);ctx.globalAlpha=entrance;
  glow(0,0,sr*.47,'#ffaa39',.94);glow(0,0,sr*.24,'#ffd97b',.95);
  ctx.translate(0,rr*.59);ctx.scale(1,.16);glow(0,0,rr*2.4,'#ffb852',.96);ctx.restore()
 }
 ctx.fillStyle='#fffaf0';snowLayer(t,92,44,1.65,.053,.8,23);snowLayer(t,27,199,2.8,.081,.6,46)
}
function loop(t){
 if(chosen<0&&t-lastDraw>=(gesture?16:32)&&(!reduced||gesture||Math.abs(orbitHome-wantOrbit)>.0001||lastDraw===0)){
 lastDraw=t;scene(reduced?7200:t)
 }
 requestAnimationFrame(loop)
}
function pick(x,y){
 if(doorSpot&&Math.hypot(doorSpot[0]-x,doorSpot[1]-y)<doorSpot[2])return show(6);
 for(let j=faces.length-1;j>=0;j--){
  const f=faces[j];if(f.pick==null)continue;
  let inside=false;
  for(let k=0,i=f.p.length-1;k<f.p.length;i=k++){
   const a=f.p[k],b=f.p[i];
   if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
  }
  if(inside)return show(f.pick)
 }
}
function show(n){
 chosen=(n+data.length)%data.length;
 let item=data[chosen];$('art').src=images[item.k].src;$('art').alt=item.name;$('name').textContent=item.name;
 $('view').hidden=false;
 [...$('rail').children].forEach((el,i)=>el.setAttribute('aria-current',String(i===chosen)));
 $('back').focus()
}
for(let [i,item] of data.entries()){
 const b=document.createElement('button'),im=document.createElement('img');
 im.src=images[item.k].src;im.alt=item.name;b.append(im);b.onclick=()=>show(i);$('rail').append(b)
}
function close(){chosen=-1;$('view').hidden=true;canvas.focus();lastDraw=0}
$('back').onclick=close;$('view').onclick=e=>{if(e.target===$('view'))close()};
$('open').onclick=()=>show(6);$('build').onclick=()=>{began=performance.now();wantOrbit=.28;homePause=began+2400;lastDraw=0};
canvas.addEventListener('pointerdown',e=>{
 if(e.button!==0||gesture)return;
 canvas.setPointerCapture(e.pointerId);gesture={x:e.clientX,y:e.clientY,id:e.pointerId,a:orbitHome,moved:false};homePause=performance.now()+5000
});
canvas.addEventListener('pointermove',e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 let dx=e.clientX-gesture.x;
 if(Math.hypot(dx,e.clientY-gesture.y)>5)gesture.moved=true;
 if(gesture.moved)wantOrbit=gesture.a-dx*5.3/Math.min(W,H*1.2)
});
canvas.addEventListener('pointerup',e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 const tap=!gesture.moved;gesture=null;if(tap)pick(e.clientX,e.clientY)
});
canvas.addEventListener('pointercancel',()=>gesture=null);
window.addEventListener('keydown',e=>{
 let d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
 if(d){e.preventDefault();if(chosen>=0)show(chosen+d);else{wantOrbit+=d*pi/6;homePause=performance.now()+3800}}
 if(e.key==='Escape'&&chosen>=0){e.preventDefault();close()}
 if(e.key==='Enter'&&e.target===canvas)show(6)
});
if(ko){$('title').textContent='추억의 이글루';$('hint').textContent='좌우로 돌리고 얼음 벽돌을 눌러 보세요.';$('buildtext').textContent='다시 쌓기';$('opentext').textContent='안으로 들어가기';$('back').textContent='이글루로 돌아가기';canvas.setAttribute('aria-label','회전하는 이글루')}
window.addEventListener('resize',()=>{size();lastDraw=0});size();
Promise.allSettled([land,...Object.values(images)].map(im=>im.decode())).then(()=>{
 thumbnails();began=performance.now();ready=true;requestAnimationFrame(loop)
});
})();
