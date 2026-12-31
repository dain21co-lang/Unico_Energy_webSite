// Static-scene software rendering for browsers without WebGL2. Uses the very same
// camera, materials, shop signs, collision meshes and paths as the GPU view.
import * as THREE from '../vendor/three.module.min.js';
export function createCanvasRenderer(canvas, sky, st, scene, turn) {
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true}), cache=new Map(), packets=[], wires=[];
 const vector=new THREE.Vector3(), normal=new THREE.Vector3(), gradient=document.createElement('canvas');
 gradient.width=gradient.height=128;
 const gc=gradient.getContext('2d'), g=gc.createRadialGradient(64,64,0,64,64,64);
 for(const [t,c] of [[0,'#ffedbcaf'],[.16,'#ffce7560'],[.46,'#ff973219'],[1,'#ff883000']])g.addColorStop(t,c);
 gc.fillStyle=g;gc.fillRect(0,0,128,128);
 function tex(im,lim=512){
   if(!im||!im.width)return null;
   if(cache.has(im))return cache.get(im);
   const c=document.createElement('canvas'),s=Math.min(1,lim/Math.max(im.width,im.height));
   c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
   const x=c.getContext('2d',{willReadFrequently:true}); x.drawImage(im,0,0,c.width,c.height);
   const v={w:c.width,h:c.height,data:new Uint32Array(x.getImageData(0,0,c.width,c.height).data.buffer)};
   cache.set(im,v);return v;
 }
 // Bake ground light once. Each lamp leaves a small pool on the cobbles.
 const SH=616, bright=new Float32Array(SH*SH);
 for(let i=0;i<bright.length;i++){
    const x=i%SH/6-52,z=Math.floor(i/SH)/6-70;
    const h=Math.abs(z-st.plaza.z), a=Math.abs(x);
    const edge=Math.min(a,h);
    bright[i]=Math.min(.98,.78+.19*Math.max(0,1-edge*.5))
 }
 function dab(x,z,r,amount){
    const jx=(x+52)*6,jz=(z+70)*6,d=r*6;
    for(let i=Math.max(0,Math.floor(jz-d));i<=jz+d&&i<SH;i++)for(let j=Math.max(0,Math.floor(jx-d));j<=jx+d&&j<SH;j++){
      const t=1-((i-jz)**2+(j-jx)**2)/(d*d);
      if(t>0)bright[i*SH+j]+=amount*t*t*t
    }
 }
 for(const [x,y,z,r] of st.halos)if(r>1&&y<5)dab(x,z,r*1.46,.74);
 for(const b of st.blocks)dab(b.x,b.z,b.r+.74,-.45);
 dab(0,st.plaza.z,4.3,-.6);
 const faces=sky.images.map(f=>tex(f,768));
 const ct=Math.cos(turn),sn=Math.sin(turn);
 const gamma=n=>Math.pow(Math.max(0,n),.455);
 scene.updateMatrixWorld(true);
 scene.traverseVisible(obj=>{
   if(obj.isLine){wires.push(obj.geometry.attributes.position.array);return}
   if(!obj.isMesh)return;
   const m=obj.material;
   if(m.transparent&&!m.alphaTest&&m.opacity<.7)return;
   const t=tex(m.map?.image,m.emissiveMap?650:256);
   const geo=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry;
   const {position:p,normal:n,color:c,uv}=geo.attributes;
   const mat=obj.matrixWorld, nm=new THREE.Matrix3().getNormalMatrix(mat);
   const glow=m.emissiveIntensity||0, rgb=['r','g','b'],base=rgb.map(k=>m.color[k]), light=rgb.map(k=>(m.emissive?.[k]||0)*glow);
   const span=192;
   for(let a=0;a<p.count;a+=span){
     const end=Math.min(a+span,p.count), pack=new Float32Array((end-a)*6);
     let minX=1e4,maxX=-1e4,minY=1e4,maxY=-1e4,minZ=1e4,maxZ=-1e4,j=0;
     for(let i=a;i<end;i+=3){ j=(i-a)*6;
       normal.fromBufferAttribute(n,i).applyNormalMatrix(nm);
       const direct=Math.max(0,-normal.x*.47+normal.y*.4-normal.z*.785);
       const ambient=.53+.17*normal.y, e=(i-a)*6;
       for(let k=i;k<i+3;k++){
         vector.fromBufferAttribute(p,k).applyMatrix4(mat);
         const {x,y,z}=vector;
         minX=Math.min(minX,x);minY=Math.min(minY,y);minZ=Math.min(minZ,z);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);maxZ=Math.max(maxZ,z);
         pack[j++]=x;pack[j++]=y;pack[j++]=z;pack[j++]=uv?uv.getX(k):0;pack[j++]=uv?1-uv.getY(k):0;
       }
       // Baked sunset key, cool sky fill and the material's own light.
       for(let k=0;k<3;k++){
         const l=base[k]*(c?c.array[i*3+k]:1)*(ambient*(k===0?.49:k===1?.76:1.03)+direct*(k===0?.58:k===1?.74:.99))+light[k];
         pack[e+15+k]=Math.min(1.38,gamma(l))*(k===0?.98:k===1?1:1.04)
       }
     }
     const x=(maxX+minX)*.5,y=(maxY+minY)*.5,z=(maxZ+minZ)*.5;
     packets.push({pack,t,x,y,z,r:Math.hypot(x-minX,y-minY,z-minZ),both:m.side})
   }
 });
 let W,H,F,CX,CY,pix,buf,depth,A,fr=.08;
 const v0=new Float64Array(5),v1=v0.slice(),v2=v0.slice(),v3=v0.slice(),v4=v0.slice();
 function xf(v,x,y,z,u=0,w=0){
   v[0]=(A[0]*x+A[4]*y+A[8]*z+A[12])*F;
   v[1]=-(A[1]*x+A[5]*y+A[9]*z+A[13])*F;
   v[2]=-(A[2]*x+A[6]*y+A[10]*z+A[14]);v[3]=u;v[4]=w;
 }
 function cut(v,a,b){const h=(fr-a[2])/(b[2]-a[2]);for(let j=0;j<5;j++)v[j]=a[j]+(b[j]-a[j])*h;v[2]=fr}
 let R,G,B,T,both;
 function clipped(a,b,c){
   if(a[2]<fr&&b[2]<fr&&c[2]<fr)return;
   if(a[2]>=fr&&b[2]>=fr&&c[2]>=fr){tri(a,b,c);return}
   if(a[2]<fr&&b[2]<fr){cut(v3,a,c);cut(v4,b,c);tri(v3,v4,c)}
   else if(a[2]<fr&&b[2]>=fr&&c[2]>=fr){cut(v3,a,b);cut(v4,a,c);tri(v3,b,c);tri(v3,c,v4)}
   else clipped(b,c,a)
 }
 function tri(a,b,c){
   const za=1/a[2],zb=1/b[2],zc=1/c[2], ax=a[0]*za+CX,ay=a[1]*za+CY,bx=b[0]*zb+CX,by=b[1]*zb+CY,cx=c[0]*zc+CX,cy=c[1]*zc+CY;
   const dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay,area=dx*ey-dy*ex;
   if((both===0&&area>0)||(both===1&&area<0)||Math.abs(area)<.15)return;
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
   if(x1<x0||y1<y0)return;
   const ux=ey/area,uy=-ex/area,vx=-dy/area,vy=dx/area;
   const dz1=zb-za,dz2=zc-za, au=za*a[3],av=za*a[4],bu=zb*b[3]-au,bv=zb*b[4]-av,cu=zc*c[3]-au,cv=zc*c[4]-av;
   const col=0xff000000|(Math.min(255,R*255)|0)|((Math.min(255,G*255)|0)<<8)|((Math.min(255,B*255)|0)<<16);
   for(let y=y0;y<=y1;y++){
     let u=(x0-ax)*ux+(y-ay)*uy,v=(x0-ax)*vx+(y-ay)*vy,id=y*W+x0,inside=false;
     for(let x=x0;x<=x1;x++,u+=ux,v+=vx,id++){
       if(u<-.000001||v<-.000001||u+v>1.000001){if(inside)break;continue}inside=true;
       const z=za+u*dz1+v*dz2;
       if(z<=depth[id])continue;
       if(T){
         let tx=(au+u*bu+v*cu)/z,ty=(av+u*bv+v*cv)/z;
         const q=T.data[(((ty-Math.floor(ty))*T.h)|0)*T.w+(((tx-Math.floor(tx))*T.w)|0)];
         if((q>>>24)<100)continue;
         buf[id]=0xff000000|(Math.min(255,(q&255)*R)|0)|((Math.min(255,(q>>8&255)*G)|0)<<8)|((Math.min(255,(q>>16&255)*B)|0)<<16)
       }else buf[id]=col;
       depth[id]=z;
     }
   }
 }
 function backdrop(cam){
   const m=cam.matrixWorld.elements;
   for(let y=0;y<H;y++){
     const v=(CY-y)/F, x0=m[4]*v-m[8],y0=m[5]*v-m[9],z0=m[6]*v-m[10];
     for(let x=0;x<W;x++){
       const i=y*W+x,d=depth[i];
       if(d){
         const ay=cam.position.y+(m[1]*((x-CX)/F)+y0)/d;
         if(ay>=-.012&&ay<=.045){
           const u=(x-CX)/F,xx=((cam.position.x+(m[0]*u+x0)/d+52)*6)|0,zz=((cam.position.z+(m[2]*u+z0)/d+70)*6)|0;
           const l=bright[zz*SH+xx]||.94,q=buf[i],hi=Math.max(0,l-.91);
           // Broken amber pools inside the frozen blue paving.
           const wobble=.65+.35*((q&255)/255),warmth=hi*wobble;
           buf[i]=0xff000000|Math.min(255,(q&255)*l+130*warmth)|(Math.min(255,(q>>8&255)*l+55*warmth)<<8)|(Math.min(255,(q>>16&255)*l+8*warmth)<<16)
         }
         if(d<.057){const a=Math.min(.55,(1/d-17)*.0048),b=1-a,q=buf[i];buf[i]=0xff000000|((q&255)*b+82*a)|(((q>>8&255)*b+146*a)<<8)|(((q>>16&255)*b+196*a)<<16)}
         continue
       }
       const u=(x-CX)/F,X=m[0]*u+x0,Y=m[1]*u+y0,Z=m[2]*u+z0;
       const sx=-(ct*X-sn*Z),sy=Y,sz=sn*X+ct*Z, ax=Math.abs(sx),ay=Math.abs(sy),az=Math.abs(sz);
       let k,dx,dy;
       if(az>=ax&&az>=ay){k=sz>0?4:5;dx=sx/sz;dy=-sy/az}
       else if(ax>=ay){k=sx>0?0:1;dx=-sz/sx;dy=-sy/ax}
       else{k=sy>0?2:3;dx=sx/ay;dy=sz/sy}
       const face=faces[k];
       buf[i]=face?face.data[Math.min(face.h-1,((dy+1)*.5*face.h)|0)*face.w+Math.min(face.w-1,((dx+1)*.5*face.w)|0)]:0xff98c6fc
     }
   }
 }
 function project(x,y,z){
   xf(v0,x,y,z);const d=v0[2],sx=v0[0]/d+CX,sy=v0[1]/d+CY;
   if(d<.1||sx<0||sy<0||sx>=W||sy>=H||depth[(sy|0)*W+(sx|0)]*(d-.56)>1)return null;
   return [sx,sy,d]
 }
 // Reuse the rasterizer and the depth buffer from the last street view.
 // Mobile browsers without WebGL can animate the very same 3D residents.
 let cached=null;
 const rel=new THREE.Matrix4(), nm=new THREE.Matrix3(),dir=new THREE.Vector3(.42,.69,.59),rim=new THREE.Vector3(-.54,.52,-.66);
 const vertTmp=new Float64Array(5);
 let xyz=new Float32Array(0);
 function unpack(v,i){
   let p=i*5;v[0]=xyz[p++];v[1]=xyz[p++];v[2]=xyz[p++];v[3]=xyz[p++];v[4]=xyz[p]
 }
 function drawResidents(life){
   life.updateMatrixWorld();
   life.traverseVisible(obj=>{
     if(!obj.isMesh)return;
     const m=obj.material,geom=obj.geometry;
     if(m.opacity<.12)return;
     if(m.transparent&&m.map&&!m.alphaTest){
       if(!obj.isMesh||!obj.geometry.parameters?.width)return;
       vector.setFromMatrixPosition(obj.matrixWorld);const v=project(vector.x,vector.y,vector.z);
       if(!v)return;
       const k=F*obj.geometry.parameters.width*new THREE.Vector3().setFromMatrixScale(obj.matrixWorld).x/v[2];
       const rx=Math.min(W,k*.53),ry=rx*Math.min(.92,1.85/v[2]);if(rx<.6||ry<.5)return;
       for(let y=Math.max(0,Math.floor(v[1]-ry));y<=Math.min(H-1,v[1]+ry);y++)for(let x=Math.max(0,Math.floor(v[0]-rx));x<=Math.min(W-1,v[0]+rx);x++){
         const r=((x-v[0])/rx)**2+((y-v[1])/ry)**2;
         if(r>1)continue;
         const idx=y*W+x,b=buf[idx],factor=1-.55*m.opacity*(1-r)**2;
         if(depth[idx]*(v[2]-.6)>1)continue;
         buf[idx]=0xff000000|((b&255)*factor)|(((b>>8&255)*factor)<<8)|(((b>>16&255)*factor)<<16)
       }
       return
     }
     const attr=geom.attributes,p=attr.position,n=attr.normal,c=attr.color,uv=attr.uv,idx=geom.index?.array;
     if(!p||!n||!m.color)return;
     const count=idx?idx.length:p.count,nv=p.count;
     const im=m.map?.image;
     if(m.map?.isDataTexture&&im?.data){
       if(!cache.has(im))cache.set(im,{w:im.width,h:im.height,data:new Uint32Array(im.data.buffer,im.data.byteOffset,im.width*im.height)});
       T=cache.get(im)
     }else T=uv?tex(im,512):null;
     both=m.side;
     rel.copy(obj.matrixWorld);nm.getNormalMatrix(rel);
     if(xyz.length<5*nv)xyz=new Float32Array(5*nv+320);
     for(let i=0,j=0;i<nv;i++){
       vector.fromBufferAttribute(p,i).applyMatrix4(rel);
       xf(vertTmp,vector.x,vector.y,vector.z);
       xyz[j++]=vertTmp[0];xyz[j++]=vertTmp[1];xyz[j++]=vertTmp[2];
       xyz[j++]=T?uv.getX(i):0;xyz[j++]=T?(m.map.flipY?1-uv.getY(i):uv.getY(i)):0
     }
     for(let i=0;i<count;i+=3){
       const j=idx?idx[i]:i,k=idx?idx[i+1]:i+1,l=idx?idx[i+2]:i+2;
       unpack(v0,j);unpack(v1,k);unpack(v2,l);
       if(v0[2]<fr&&v1[2]<fr&&v2[2]<fr)continue;
       normal.fromBufferAttribute(n,j).applyNormalMatrix(nm);
       const sun=Math.max(0,normal.dot(dir)),back=Math.max(0,normal.dot(rim)),ambient=.63+.115*normal.y;
       const cr=c?c.getX(j):1,cg=c?c.getY(j):1,cb=c?c.getZ(j):1;
       const light=m.isMeshBasicMaterial?1:ambient+sun*.57+back*.37;
       R=Math.sqrt(Math.max(0,light*cr*m.color.r+(m.emissive?.r||0)));
       G=Math.sqrt(Math.max(0,light*cg*m.color.g+(m.emissive?.g||0)));
       B=Math.sqrt(Math.max(0,light*cb*m.color.b+(m.emissive?.b||0)));
       clipped(v0,v1,v2)
     }
   });
   ctx.putImageData(pix,0,0)
 }
 function render(camera,still,residents,changed){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   const s=Math.min(still?1.95:1,Math.sqrt((still?1200000:150000)/Math.max(1,w*h)));
   const nx=Math.max(1,Math.round(w*s)),ny=Math.max(1,Math.round(h*s));
   if(W!==nx||H!==ny){changed=true;W=canvas.width=nx;H=canvas.height=ny;CX=W/2;CY=H/2;pix=ctx.createImageData(W,H);buf=new Uint32Array(pix.data.buffer);depth=new Float32Array(W*H)}
   F=CY/Math.tan(camera.fov*Math.PI/360);A=camera.matrixWorldInverse.elements;
   if(!changed&&cached){depth.set(cached.depth);buf.set(cached.buf);drawResidents(residents);return}
   depth.fill(0);
   const frustum=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
   const ball=new THREE.Sphere();
   for(const p of packets){
     ball.center.set(p.x,p.y,p.z);ball.radius=p.r;if(!frustum.intersectsSphere(ball))continue;
     const a=p.pack;T=p.t;both=p.both;
     for(let i=0;i<a.length;i+=18){
       xf(v0,a[i],a[i+1],a[i+2],a[i+3],a[i+4]);xf(v1,a[i+5],a[i+6],a[i+7],a[i+8],a[i+9]);xf(v2,a[i+10],a[i+11],a[i+12],a[i+13],a[i+14]);
       if(v0[2]<fr&&v1[2]<fr&&v2[2]<fr)continue;
       if(Math.min(v0[0]-CX*v0[2],v1[0]-CX*v1[2],v2[0]-CX*v2[2])>0||Math.max(v0[0]+CX*v0[2],v1[0]+CX*v1[2],v2[0]+CX*v2[2])<0)continue;
       R=a[i+15];G=a[i+16];B=a[i+17];
       clipped(v0,v1,v2)
     }
   }
   backdrop(camera);ctx.putImageData(pix,0,0);
   ctx.strokeStyle='#271822a8';ctx.lineWidth=Math.max(.65,F/650);
   for(const a of wires){ctx.beginPath();let last=false;for(let i=0;i<a.length;i+=3){const v=project(a[i],a[i+1],a[i+2]);if(v){if(last)ctx.lineTo(v[0],v[1]);else ctx.moveTo(v[0],v[1])}last=!!v}ctx.stroke()}
   ctx.globalCompositeOperation='screen';
   ctx.globalAlpha=.66;
   for(const [x,y,z,r] of st.halos){const v=project(x,y,z);if(!v)continue;const a=Math.min(H*1.3,F*r*1.5/v[2]);ctx.drawImage(gradient,v[0]-a*.5,v[1]-a*.5,a,a)}
   ctx.globalAlpha=1;
   const v=project(camera.position.x-13.3,camera.position.y+6.1,camera.position.z-99);
   if(v){const a=F*.39;ctx.drawImage(gradient,v[0]-a*.5,v[1]-a*.5,a,a)}
   ctx.globalCompositeOperation='source-over';
   const edge=ctx.createRadialGradient(CX,CY,0,CX,CY,Math.hypot(CX,CY));
   edge.addColorStop(.26,'#21142300');edge.addColorStop(1,'#04152c47');
   ctx.fillStyle=edge;ctx.fillRect(0,0,W,H);
   cached={buf:new Uint32Array(ctx.getImageData(0,0,W,H).data.buffer),depth:depth.slice()};buf.set(cached.buf);drawResidents(residents);
 }
 return {render};
}