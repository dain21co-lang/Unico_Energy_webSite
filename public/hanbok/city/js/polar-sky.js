// A seamless auroral sky in world space. The same six faces are used by the
// reflection probes, mobile software renderer and WebGL. No per-frame canvas work.
import * as THREE from '../vendor/three.module.min.js';
import {rng} from './kit.js?v=frost1';

export function polarSky(lite){
  const W=3072,H=768,R=rng(28037),pan=document.createElement('canvas');
  pan.width=W;pan.height=H;
  const g=pan.getContext('2d',{willReadFrequently:true});
  const grad=g.createLinearGradient(0,0,0,H);
  for(const [t,c] of [[0,'#030d22'],[.19,'#071938'],[.315,'#0b2b59'],[.415,'#155489'],[.462,'#478bbc'],[.5,'#91c8df'],[.6,'#4275a6'],[1,'#0e233a']])grad.addColorStop(t,c);
  g.fillStyle=grad;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';
  function haze(x,y,rx,ry,colors){
    g.save();g.translate(x,y);g.scale(rx,ry);
    const bloom=g.createRadialGradient(0,0,0,0,0,1);
    for(const [t,c] of colors)bloom.addColorStop(t,c);
    g.fillStyle=bloom;g.fillRect(-1,-1,2,2);g.restore()
  }
  const sunX=W*(.5+.0788/(2*Math.PI)),sunY=H*(.5-.0608/Math.PI);
  haze(sunX,sunY,492,85,[[0,'#ff952a'],[.19,'#df5623aa'],[.6,'#b83c422f'],[1,'#a8242d00']]);
  haze(sunX,sunY,96,43,[[0,'#ffffbe'],[.14,'#ff9527da'],[.53,'#ef5b202f'],[1,'#bb6a2200']]);
  for(let k=0;k<3;k++){
    for(let i=0;i<W;i++){
      const a=i/W*Math.PI*2-Math.PI;
      const ripple=Math.sin(17*a+.9*k+1.4*Math.sin(11*a))*.17+Math.sin(42*a+k)*.042;
      const y=H*(.367-k*.057+.033*Math.sin(a*6+1.25+k*2.3)+.029*Math.sin(a*12+.3+k)+.038*ripple);
      const v=.55+.21*Math.sin(a*38+ripple*4+k)+.21*Math.sin(a*5+1.6-k)+.08*Math.sin(a*85+k);
      const height=(74+46*Math.sin(a*12+.7)+R()*34)*(1+k*.29);
      const alpha=Math.min(.92,(.57+.55*R())*v)*(k===0?1:k===1?.68:.39);
      const beam=g.createLinearGradient(0,y-height,0,y+12);
      const color=k===2?'104,69,187':k===1?'19,151,185':'17,215,135';
      for(const [t,opacity] of [[0,0],[.36,.075],[.67,.39],[.83,.91],[.89,.94],[.94,.38],[1,0]]){
        beam.addColorStop(t,'rgba('+color+','+alpha*opacity+')')
      }
      g.fillStyle=beam;g.fillRect(i,y-height,1,height+13);
    }
  }
  for(let i=0;i<3550;i++){
    const x=R()*W,y=55+R()*275,s=R()**5;
    g.fillStyle='rgba(210,245,255,'+(.21+.55*R())+')';
    g.fillRect(x,y,.5+1.2*s,.6+1.1*s);
    if(s>.93)haze(x+.5,y+.5,3.4,3.4,[[0,'#a3f5ffbb'],[1,'#229aff00']])
  }
  g.fillStyle='#fff6d6';g.beginPath();g.arc(sunX,sunY,5.25,0,Math.PI*2);g.fill();
  const field=new Uint32Array(g.getImageData(0,0,W,H).data.buffer);
  const size=lite?384:512,faces=[];
  const v=new THREE.Vector3();
  for(let side=0;side<6;side++){
    const face=document.createElement('canvas');face.width=face.height=size;
    const ctx=face.getContext('2d'),pix=ctx.createImageData(size,size),out=new Uint32Array(pix.data.buffer);
    for(let y=0,j=0;y<size;y++)for(let x=0;x<size;x++,j++){
      const u=2*(x+.5)/size-1,t=2*(y+.5)/size-1;
      switch(side){
       case 0:v.set(1,-t,-u);break;
       case 1:v.set(-1,-t,u);break;
       case 2:v.set(u,1,t);break;
       case 3:v.set(u,-1,-t);break;
       case 4:v.set(u,-t,1);break;
       case 5:v.set(-u,-t,-1);break;
      }
      const col=(W*(.5+Math.atan2(v.x,-v.z)/(Math.PI*2)))|0;
      const row=(H*(.5-Math.asin(v.y/Math.sqrt(1+u*u+t*t))/Math.PI))|0;
      out[j]=field[Math.min(H-1,row)*W+col%W]
    }
    ctx.putImageData(pix,0,0);faces.push(face)
  }
  const cube=new THREE.CubeTexture(faces);cube.colorSpace=THREE.SRGBColorSpace;cube.needsUpdate=true;
  return cube
}
