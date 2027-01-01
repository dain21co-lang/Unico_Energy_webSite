import {railway} from './rail.js?v=037d';
import {company} from './company.js?v=037d';
import * as T from '../city/vendor/three.module.min.js';

// Main Street. The four front elevations, horizon and ground are shared by all 17 stops.
export async function makeStreet(root,names,notify,atDoor,lang,onLost,mix=()=>{},trip=()=>{},surface=document.createElement("canvas")){
 const load=new T.TextureLoader(),PI=Math.PI,clamp=T.MathUtils.clamp;
 const maps=await Promise.all(['facade0','facade1','facade2','facade3','mesa','dirt','../city/tex/planks'].map(async n=>{
   const t=await load.loadAsync(new URL(n+'.webp',import.meta.url).href);t.colorSpace=T.SRGBColorSpace;return t
 }));
 const gl=new T.WebGLRenderer({canvas:surface,alpha:false,antialias:devicePixelRatio<1.6,powerPreference:'low-power'});
 const canvas=gl.domElement,scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.085,145);
 const joy=document.createElement('div'),pad=document.createElement('b');
 joy.id='joy';joy.append(pad);root.replaceChildren(canvas,joy);
 canvas.setAttribute('aria-label',lang()?'거리 둘러보기 · 화면을 끌어 시선을 돌리고 건물을 눌러 이동하세요.':'Drag to look. Tap a storefront to walk there.');
 const basic=(map,color=0xffffff)=>new T.MeshBasicMaterial({map,color});
 const make=(g,m,x,y,z,ry=0)=>{
   let o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;scene.add(o);return o
 };
 const mist=0xf2cda3;
 scene.background=new T.Color(mist);scene.fog=new T.FogExp2(mist,.0145);
 const sky=maps[4],earth=maps[5];
 sky.wrapS=T.MirroredRepeatWrapping;sky.repeat.x=4;sky.offset.x=.23;
 const horiz=basic(sky);horiz.fog=false;horiz.side=T.BackSide;
 const dome=new T.SphereGeometry(96,80,58),uv=dome.attributes.uv;
 for(let i=0;i<uv.count;i++){
   const a=(uv.getY(i)-.5)*PI;
   // Hold the mesas close to the horizon. Extend the blue over the entire dome.
   uv.setY(i,a<0?.36+a*.8:.36+.64*(1-Math.exp(-a*2.17)))
 }
 const horizon=make(dome,horiz,0,2,0);
 earth.wrapS=earth.wrapT=T.RepeatWrapping;earth.repeat.set(19,19);
 for(const t of maps)t.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy());
 const floor=make(new T.PlaneGeometry(210,210),new T.MeshLambertMaterial({map:earth,color:0xfff9ec}),0,0,-30);floor.rotation.x=-PI/2;
 const sun=new T.DirectionalLight(0xffe3bb,2.19);
 // Build the occlusion map once: evening sun grazes the balconies and telegraph poles.
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)'),grain=maps[6];
 grain.wrapS=grain.wrapT=T.RepeatWrapping;
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;
 gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true;
 sun.castShadow=true;sun.target.position.set(0,0,-29);scene.add(sun.target);
 Object.assign(sun.shadow.camera,{left:-47,right:47,top:20,bottom:-20,near:5,far:140});
 sun.shadow.mapSize.set(2048,1024);sun.shadow.bias=-.00022;sun.shadow.normalBias=.025;sun.shadow.radius=1.65;
 floor.receiveShadow=true;
 sun.position.set(-63,46,-48);const hemi=new T.HemisphereLight(0xfff4ef,0xcda77c,1.94);scene.add(sun,hemi);
 const wood=new T.MeshLambertMaterial({map:grain, color:0xfff4ef}),box=new T.BoxGeometry(),plank=new T.PlaneGeometry(),post=new T.CylinderGeometry(.5,.5,1,12),
 hoop=new T.TorusGeometry(1,.061,5,26),shade=new T.MeshBasicMaterial({color:0x310f03,transparent:true,opacity:.39,depthWrite:false}),
 soft=shade.clone(),tmp=new T.Object3D(),groups=new Map();soft.opacity=.21;
 function put(g,x,y,z,w,h,d,c,ax=0,ay=0,az=0,m=wood){
   let list=groups.get(m);if(!list){list=new Map();groups.set(m,list)}
   if(!list.has(g))list.set(g,[]);
   tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(ax,ay,az,'YXZ');tmp.updateMatrix();
   list.get(g).push([tmp.matrix.clone(),new T.Color(c)])
 }
 // Continuous wood grain in local board coordinates, with slightly different offsets.
 wood.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 boardUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    boardUV = (instanceMatrix * vec4(position,1.0)).xyz;`);
  shader.fragmentShader='varying vec3 boardUV;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 uvB = vec2(boardUV.z+boardUV.x, boardUV.y*.77+boardUV.x*.86)*.58;
    vec3 oak = texture2D(map,uvB).rgb;
    diffuseColor.rgb *= clamp(.5+oak*vec3(6.8,8.8,10.), .50,1.84);`)
 };
 const fixtures=[];
 const bar=(x,y,z,w,h,d,c,...a)=>put(box,x,y,z,w,h,d,c,...a);
 const shadow=(x,z,w,d,thin=false,y=.008)=>put(plank,x,y,z,w,d,1,0xffffff,-PI/2,0,0,thin?soft:shade);
 let seed=37;const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
 const browns=[0x65381d,0x7f4927,0x855331,0x764831,0x906442,0x784029],timber=()=>browns[Math.floor(rand()*browns.length)];
 const signs=[];
 function sign(str,green){
   let c=document.createElement('canvas');c.width=512;c.height=80;
   const a=c.getContext('2d');a.fillStyle=green?'#32403a':'#572c1b';a.fillRect(0,0,512,80);
   a.strokeStyle='#c69359';a.lineWidth=2;a.strokeRect(4,4,504,72);a.strokeRect(9,9,494,62);
   a.font='bold 53px Georgia,serif';a.fillStyle='#ffe1a5';a.textAlign='center';a.textBaseline='middle';a.fillText(str.toUpperCase(),256,43,458);
   for(let n=0;n<720;n++){a.fillStyle=rand()>.5?'#19090026':'#decfb51a';a.fillRect(rand()*512,rand()*80,rand()*21,1)}
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;maps.push(t);const signFace=basic(t);signs.push(signFace);return signFace
 }
 const doors=[],targets=[],mat=maps.slice(0,4).map(t=>basic(t));
 // Hinged projecting signs. The two straps and both painted faces hang from
 // the same axle, including when approached from the station end of the road.
 const swinging=[];
 let nextCreak=1.6;
 function hang(i,x,y,z,side){
   const cx=x-side*1.04;
   bar(cx,y,z,2.3,.07,.08,0x38261b);
   bar(x-side*.27,y-.21,z,.72,.044,.055,0x352318,0,0,-side*.68);
   bar(x-side*2.13,y,z,.092,.137,.13,0xc9944a);
   const pivot=new T.Group();
   pivot.position.set(cx,y,z);scene.add(pivot);swinging.push({pivot,i,last:0});
   const board=document.createElement('canvas');board.width=384;board.height=144;
   const a=board.getContext('2d'),base=a.createLinearGradient(0,0,0,144);
   base.addColorStop(0,'#391d12');base.addColorStop(.36,i===3?'#36453f':'#7a3720');base.addColorStop(1,i===3?'#253531':'#502114');
   a.fillStyle=base;a.fillRect(0,0,384,144);
   a.strokeStyle='#e9b465';a.lineWidth=4;a.strokeRect(5,5,374,134);a.lineWidth=1.5;a.strokeRect(12,12,360,120);
   a.font='bold 65px Georgia,serif';a.textAlign='center';a.textBaseline='middle';a.fillStyle='#ffdf99';
   a.shadowOffsetY=3;a.shadowColor='#291208';a.fillText(names[i].toUpperCase(),192,77,332);
   a.font='bold 20px serif';a.fillText('—  ★  —',192,26);a.fillText('◆',192,117);
   a.shadowOffsetY=0;
   for(let k=0;k<500;k++){
     a.fillStyle=k%3?'#19080025':'#f2c4931f';a.fillRect(k*179.79%384,k*53.43%144,5+k%49,1)
   }
   for(const u of [27,357])for(const v of [27,117]){
     a.fillStyle='#29150c';a.beginPath();a.arc(u,v,4,0,PI*2);a.fill();a.fillStyle='#c39868';a.fillRect(u-2,v-2,4,2)
   }
   const tex=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=3;maps.push(tex);
   const face=basic(tex),edge=basic(null,0x512914),iron=basic(null,0x2d2118);signs.push(face);
   const part=(shape,m,dx,dy,dz,w,h,d)=>{
     const obj=new T.Mesh(shape,m);obj.position.set(dx,dy,dz);obj.scale.set(w,h,d);pivot.add(obj);return obj
   };
   part(box,edge,0,-.554,0,1.75,.668,.096);
   for(const s of [-1,1]){
     part(box,iron,.61*s,-.1,0,.049,.285,.09);
     const f=part(plank,face,0,-.554,s*.05,1.742,.658,1);
     f.rotation.y=s===1?0:PI;f.userData.door=i;targets.push(f)
   }
 }
 function building(i,j,side){
   const z=1-j*8.48+(side===1&&j>0?-1:0),w=7.4+rand()*.8,style=i===10?0:i===13?2:((i+j)%3?1:3);
   const x=side*(7.25+rand()*.34),h=style===1?5.28+rand()*.9:6.95+rand()*.55,ry=-side*PI/2,trim=style===1?0x505046:0x4e2816;
   const front=make(plank,mat[style],x,.34+h/2,z,ry);front.scale.set(w,h,1);front.userData.door=i;targets.push(front);
   doors[i]={x:side*2.29,z:z+.46,yaw:ry+.093};
   bar(x+side*3.08,h/2,z,6.1,h,w-.04,style===2?0xa05f45:timber());
   for(let k=0;k<12;k++)bar(x+side*3.05,.52+k*.48,z,6.08,.025,w,0x381d12);
   for(let dz of [-1,1])bar(x-side*.04,h/2+.3,z+dz*(w/2-.06),.18,h+.2,.16,trim);
   bar(x-side*.05,h+.32,z,.36,.18,w+.22,trim);bar(x-side*.13,h+.47,z,.46,.08,w+.29,0xae7a4a);
   // Walkway and door steps.
   bar(x-side*.99,.14,z,2.13,.27,8.49,0x402319);
   for(let k=0;k<29;k++)bar(x-side*1.02,.30,z-4.09+k*.292,2.11,.09,.278,timber());
   bar(x-side*2.24,.093,z,.46,.18,2.6,timber());shadow(x-side*1.43,z,2.71,8.46);
   shadow(x-side*2.04,z,1.7,8.47,true,.01);
   const aw=style===0?3.09:2.87;
   if(j<=5){
     const lx=x-side*(style===2?.37:1.61),lz=z+w*.256;
     fixtures.push([lx,2.26,lz]);
     bar(lx,2.65,lz,.038,.51,.038,0x301e14);
     put(post,lx,2.26,lz,.18,.26,.18,0xffdb8a);
     for(const y of [2.09,2.406])put(post,lx,y,lz,.274,.079,.274,0x482817);
     for(let dx of [-.09,.09])for(let dz of [-.09,.09])bar(lx+dx,2.25,lz+dz,.022,.3,.022,0x2b1914)
   }
   if(style!==2){
     bar(x-side*1.025,aw,z,2.17,.13,w+.23,trim,0,0,side*.079);
     bar(x-side*2.01,aw-.14,z,.16,.26,w+.31,timber());
     for(const dz of [-.45,-.205,.205,.45]){
       let pz=z+dz*w;
       bar(x-side*1.94,aw/2,pz,.14,aw,.14,timber());bar(x-side*1.94,aw-.49,pz,.19,.1,.19,0xb7895b);
       bar(x-side*1.68,aw-.49,pz,.11,.88,.1,trim,0,0,-side*.76)
     }
     if(i===10||i===3||i===4)hang(i,x-side*1.94,aw+.01,z+w*.205,side);
     if(style===0){
       for(let k=0;k<20;k++)bar(x-side*1.91,3.53,z-w*.47+w*.94*k/19,.06,1,.055,trim);
       bar(x-side*1.91,4.06,z,.14,.15,w,0x95603c);
     }else{
       const y=style===1?h*.827+.34:h*.56+.35;
       bar(x-side*.08,y,z,.19,.95,5.88,trim);
       make(plank,sign(names[i],style===1),x-side*.19,y,z,ry).scale.set(5.84,.93,1)
     }
   }
   // Stacked wooden barrels, iron hoops and resting wagon wheels.
   let bx=x-side*2.62,bz=z+(j%2?-2.7:2.72);
   for(let k=0;k<(j%3?1:2);k++){
     let pz=bz-.84*k;
     put(post,bx,.48,pz,.77,.94,.77,timber());
     for(const y of [.09,.27,.76,.927])put(post,bx,y,pz,.809,.054,.809,0x42362b);
     shadow(bx,pz,.84,.84,false,.018)
   }
   if(j%2===0){
     let xx=bx-side*.41,zz=z-2.01;
     put(hoop,xx,.72,zz,.69,.69,.69,0x503325,0,ry);put(post,xx,.72,zz,.18,.22,.18,trim,0,0,PI/2);
     for(let n=0;n<7;n++)bar(xx,.72,zz,.048,1.4,.046,0x73472a,n*PI/7);
     shadow(xx,zz,.5,1.42,true,.014)
   }
 }
 ;[10,1,5,7,9,11,4,15,0].forEach((i,j)=>building(i,j,-1));
 ;[13,3,12,2,14,16,6,8].forEach((i,j)=>building(i,j,1));
 for(const s of [-1,1])for(let j=0;j<5;j++){
   let z=4-16.96*j,x=4.52*s;
   put(post,x,4.48,z,.188,8.96,.188,0x43291c);bar(x,8.41,z,2.18,.12,.145,0x62351c);
   for(let k of [-.91,-.62,.62,.91]){
     put(post,x+k,8.58,z,.115,.25,.115,0x25201a);
     if(j<4)for(let l=0;l<6;l++){
       let dz=16.96/6,fol=p=>8.68-.68*Math.sin(p*PI/6),dy=fol(l+1)-fol(l);
       bar(x+k,(fol(l)+fol(l+1))*.5,z-dz*(l+.5),.024,.024,Math.hypot(dz,dy),0x241814,Math.atan2(dy,dz))
     }
   }
 }
 // Distant water tower and a wind pump.
 for(let s of [-1,1])for(let z of [-1,1])bar(6+s*1.65,4,-67+z*1.65,.29,8,.3,timber(),z*-.075,0,s*.075);
 put(post,6,9.16,-67,5,3.6,5,0x764124);
 for(let y of [7.52,8.1,10,10.79])put(post,6,y,-67,5.09,.1,5.09,0x493427);
 put(new T.ConeGeometry(1,1,24),6,11.77,-67,2.99,1.78,2.99,0x593525);
 for(let p of [-1,1])bar(-9+p*.92,6,-13,.17,12,.17,0x614332,0,0,p*.145);
 for(let y=2;y<11;y+=1.8)bar(-9,y,-13,3.87-y*.29,.12,.12,0x6c4021);
 const rotor=new T.Group();rotor.position.set(-9,11.74,-12.78);rotor.rotation.y=.23;scene.add(rotor);
 const metal=new T.MeshLambertMaterial({color:0xa98259,side:T.DoubleSide});
 const vanes=new T.InstancedMesh(box,metal,36);
 for(let n=0;n<36;n++){
   const a=n*PI/9,len=n<18?1.78:.795;
   tmp.position.set(Math.sin(a)*len,Math.cos(a)*len,0);
   tmp.rotation.set(0,n<18?.46:0,-a,'ZXY');tmp.scale.set(n<18?.455:.055,n<18?1.29:1.62,n<18?.05:.055);
   tmp.updateMatrix();vanes.setMatrixAt(n,tmp.matrix)
 }
 rotor.add(vanes);
 put(hoop,-9,11.74,-12.78,2.224,2.224,.43,0x553828,0,.23);
 put(post,-9,11.74,-12.76,.48,.4,.48,0x4a301e,PI/2,.23);
 // Pitched canvas over a wagon on the way to the depot.
 function wagon(wx,wz){
   bar(wx,.83,wz,1.95,.2,3.85,0x492419);
   for(let i of [-1,1]){
     for(let k=0;k<4;k++)bar(wx+i*.905,1.03+k*.134,wz,.08,.122,3.79,timber());
     for(let z of [-1.37,1.37]){
       bar(wx,.73,wz+z,2.5,.13,.13,0x271916);
       put(hoop,wx+i*1.19,.73,wz+z,.707,.707,1.47,0x342214,0,PI/2);
       for(let l=0;l<8;l++)bar(wx+i*1.19,.73,wz+z,.064,1.4,.053,0x6d371b,l*PI/8);
       put(post,wx+i*1.22,.73,wz+z,.253,.32,.253,0x48291a,0,0,PI/2)
     }
     bar(wx+i*.42,.805,wz+3.5,.064,.068,3.8,0x512818)
   }
   const hood=new T.CylinderGeometry(.99,.99,3.81,18,1,true,-PI/2,PI);
   const fabric=new T.MeshLambertMaterial({color:0xe0c9a4,side:T.DoubleSide});
   let tarp=make(hood,fabric,wx,1.54,wz);tarp.rotation.x=-PI/2;tarp.castShadow=tarp.receiveShadow=true;
   for(let i=-2;i<=2;i++)put(new T.TorusGeometry(.986,.024,5,21,PI),wx,1.54,wz+i*.93,1,1,1,0x77543c);
   shadow(wx,wz,2.2,4.05)
 }
 wagon(5.8,8.55);wagon(-9.8,-73.3);
 // Individual lamps have a bright core and a broad faint halo with no extra lights.
 const bulb=document.createElement('canvas');bulb.width=bulb.height=96;
 const ctx=bulb.getContext('2d'),glow=ctx.createRadialGradient(48,48,0,48,48,48);
 for(let [t,v] of [[0,'#fff9d9'],[.077,'#ffedbb'],[.17,'#ffb94a99'],[.42,'#ff8c2732'],[1,'#ff732000']])glow.addColorStop(t,v);
 ctx.fillStyle=glow;ctx.fillRect(0,0,96,96);
 let halo=new T.CanvasTexture(bulb);maps.push(halo);
 const lanterns=fixtures.map(pos=>{const sparks=new T.SpriteMaterial({map:halo,depthWrite:false,blending:T.AdditiveBlending});
 const o=new T.Sprite(sparks);scene.add(o);o.position.set(...pos);o.scale.setScalar(1.5);return o});
 // A real tangle of forked stems. Its angular speed follows travel over the road.
 const stems=[],colors=[],weedR=.38;
 function twig(origin,dir,level){
   const p=origin.clone().addScaledVector(dir,.105+rand()*.064);
   if(p.length()>weedR)p.setLength(weedR);
   stems.push(...origin.toArray(),...p.toArray());
   const c=new T.Color([0x583618,0x794421,0x976128,0xb48550][Math.floor(rand()*4)]);
   colors.push(...c.toArray(),...c.toArray());
   if(level)for(let i=0;i<2;i++)twig(p,dir.clone().add(new T.Vector3(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(1.3)).normalize(),level-1)
 }
 for(let l=0;l<39;l++)twig(new T.Vector3(),new T.Vector3(rand()-.5,rand()-.5,rand()-.5).normalize(),3);
 const twigs=new T.BufferGeometry();twigs.setAttribute('position',new T.Float32BufferAttribute(stems,3));twigs.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const tumble=new T.LineSegments(twigs,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.85}));scene.add(tumble);
 const contact=make(new T.CircleGeometry(1,23),soft,0,.035,0);contact.rotation.x=-PI/2;contact.scale.set(.51,.23,1);
 // One shared dusk shader. Leave the wood dividers and window frames in shadow.
 const evening={value:0};
 for(let i=0;i<4;i++)mat[i].onBeforeCompile=s=>{
   s.uniforms.dusk=evening;s.uniforms.storeType={value:i};
   s.vertexShader='varying float offsetZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n offsetZ=modelMatrix[3].z;');
   s.fragmentShader='varying float offsetZ; uniform float dusk, storeType;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 uv=vMapUv;
   bool bank=storeType==2., inn=storeType==0.;
   vec3 surface=diffuseColor.rgb;
   vec2 anchor=bank?vec2(.311,.404):inn?vec2(.31,.313):vec2(.294,.39);
   vec2 halfSize=bank?vec2(.074,.225):inn?vec2(.102,.109):vec2(.106,.15);
   vec2 v=(vec2(abs(uv.x-.5),uv.y)-anchor)/halfSize;
   if((inn||storeType==3.)&&uv.y>.61){
     float X=abs(uv.x-.5);v=vec2(min(X,abs(X-.29))/.057,(uv.y-.745)/.092);
   }
   float delay=.22+.46*fract(sin(offsetZ*17.+floor(uv.x*3.0)*6.12)*982.);
   float lights=smoothstep(delay,delay+.075,dusk);
   float mask=1.-smoothstep(.92,1.,max(abs(v.x),abs(v.y)));
   if(bank&&v.y>.45)mask*=1.-smoothstep(.94,1.,length(vec2(v.x,(v.y-.45)*1.9)));
   vec2 mullion=abs(fract((v*.5+.5)*vec2(4.,3.))-.5);
   float lattice=1.-smoothstep(.438,.5,max(mullion.x,mullion.y));
   float warm=lights*mask*(.34+.66*lattice)*(.79-.39*length(v));
   diffuseColor.rgb+=vec3(1.44,.532,.12)*warm*clamp(.19+surface.r*4.,.18,1.3);
   `)
 };
 const sunlit=new T.Color(0xffe3bb),lastLight=new T.Color(0xffac65),afterglow=new T.Color(0xb6cfff);
 const blue=new T.Color(0x9bbaee),cream=new T.Color(0xfff4ef),dawn=new T.Color(mist),purple=new T.Color(0xb07c67),nightMist=new T.Color(0x2d3b59);
 const skyDay=new T.Color(0xffffff),gold=new T.Color(0xffcba5),skyNight=new T.Color(0x4a6291),boardNight=new T.Color(0x67648a);
 
 const pools=new T.InstancedMesh(plank,new T.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),fixtures.length);
 scene.add(pools);pools.frustumCulled=false;
 const {perform,tex,tag}=company(T,scene);maps.push(tex,tag);
 let mode=0,night=0,lastStep=-1;
 function light(t,dt){
   const aim=mode===1?1:mode===2?0:clamp((t-6)/34,0,1);
   night=reduced.matches?aim:night+clamp(aim-night,-dt*.77,dt*.77);
   const late=T.MathUtils.smoothstep(night,.39,1),warm=T.MathUtils.smoothstep(night,0,.54);
   evening.value=night;
   horiz.color.copy(skyDay).lerp(gold,warm).lerp(skyNight,late);
   scene.fog.color.copy(dawn).lerp(purple,warm).lerp(nightMist,late);
   sun.color.copy(sunlit).lerp(lastLight,warm).lerp(afterglow,late);
   sun.intensity=2.19-.85*warm-.84*late;hemi.color.copy(cream).lerp(blue,late);hemi.intensity=1.94-.44*warm-.075*late;
   hemi.groundColor.setHex(0xcda77c).lerp(nightMist,late);
   for(let m of mat)m.color.copy(skyDay).lerp(gold,warm).lerp(boardNight,late);
   for(let m of signs)m.color.copy(skyDay).lerp(gold,night);
   lanterns.forEach((o,i)=>{
     const a=.125+(i*7%13)*.055,lit=T.MathUtils.smoothstep(night,a,a+.076);
     o.material.opacity=.08+lit*.92;o.scale.setScalar((1.32+.085*Math.sin(t*4.6+i*17)+.06*Math.cos(t*7.5+i))*(.76+.79*lit));
     const [x,y,z]=fixtures[i];tmp.position.set(x*.952,.356,z);tmp.rotation.set(-PI/2,0,0);
     tmp.scale.set(4.65*lit+.001,4.03*lit+.001,1);tmp.updateMatrix();pools.setMatrixAt(i,tmp.matrix)
   });
   pools.instanceMatrix.needsUpdate=true;pools.material.opacity=.4*night;
 }
 let lastDraw=performance.now(),lane=-4;
 function animate(t){
   for(const a of swinging){
     const p=a.pivot,dz=Math.abs(camera.position.z-p.position.z);
     p.visible=reduced.matches||dz<38;
     if(!p.visible)continue;
     const wave=Math.sin(t*2.78+a.i*.89),gust=.63+.37*Math.sin(.77*t+a.i*.27);
     p.rotation.x=.208*wave*gust+.028*Math.sin(t*4.93+a.i);
     if(t>nextCreak&&wave>.94&&a.last<=.94&&gust>.64&&Math.hypot(camera.position.x-p.position.x,dz)<7){
       trip('creak');nextCreak=t+11
     }
     a.last=wave
   }
   rotor.rotation.z=-(t*.43+.29*Math.sin(t*.53));
   const v=((t+1.32)%17),f=v/6.5;
   if(v>6.5)lane=Math.round((camera.position.z-13)/8)*8;
   const dx=-5.1+10.2*f,hop=.069*Math.abs(Math.sin(f*PI*8))+.041*Math.sin(f*PI*3)**6;
   tumble.visible=contact.visible=v<6.5&&lane>=-70;
   tumble.position.set(dx,weedR+hop-.052,lane+f*1.16);
   tumble.rotation.set(.38*Math.sin(f*7),f*1.14,-dx/weedR,'ZXY');
   contact.position.set(dx+.12,.025,lane+f*1.16)
 }
 animate(0);
 const rock=new T.DodecahedronGeometry(.5);
 for(let i=0;i<420;i++){
   let a=.025+rand()*.1;put(rock,(i%2?1:-1)*(rand()*4+1),.01,10-80*rand(),a,.6*a,a*1.2,timber())
 }
 for(const [m,g] of groups)for(const [geometry,objects] of g){
   let mesh=new T.InstancedMesh(geometry,m,objects.length);
   objects.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);if(m===wood)mesh.setColorAt(i,color)});
   mesh.castShadow=mesh.receiveShadow=m===wood;mesh.computeBoundingSphere();scene.add(mesh)
 }
 let x=0,z=11.9,yaw=root.clientWidth<root.clientHeight*.72?.345:.116,pitch=.072,raf=0,prev=0,running=false,disposed=false,destination=null,near=-2,phase=0,moveX=0,moveY=0,look=null,finger=null;
 const events=[],keys=new Set(),ray=new T.Raycaster();
 function bind(el,type,fn){el.addEventListener(type,fn);events.push(()=>el.removeEventListener(type,fn))}
 let stillTimer=0,elapsed=0;function queue(){if(running&&!disposed&&!raf)raf=requestAnimationFrame(tick)}
 // The ride stays in the same street scene. Map, background tabs and media panels
 // suspend the shared clock, including the train, the sound events and the horse.
 const rail=railway(T,scene,maps,halo);
 let ride=null,trainOrigin=-7,lastHoof=0,prevRail=0;
 const routeLength=19.5;
 function board(){
   keys.clear();halt();look=null;destination=null;near=-2;
   trainOrigin=elapsed;
   ride={seconds:0,travel:0,x:0,z:11.6,phase:0,speed:0,arrived:false};
   prevRail=0;lastHoof=0;trainTime=0;trip('board');queue()
 }
 let trainTime=7;
 function carriage(dt){
   const r=ride;
   r.seconds=reduced.matches?routeLength:Math.min(routeLength,r.seconds+dt);
   const u=r.seconds,vm=76.2/13.5;
   const travel=vm*(u<2?.25*u*u:u<13?u-1:u<16?13.5-(16-u)**2/6:13.5);
   const speed=clamp(Math.min(u/2,(16-u)/3),0,1);
   const phase=travel*2*PI/2.86;
   const lean=T.MathUtils.smoothstep(u,11.25,17.65);
   r.travel=travel;r.speed=speed;r.phase=phase;r.z=11.6-travel;
   r.x=.015+.173*Math.sin(travel*.107);
   x=r.x-.418*lean+.022*Math.sin(phase)*speed;z=r.z;
   yaw=.19*Math.cos(u*.746)*(1-lean)+.227*lean;
   pitch=.041+.015*Math.sin(u*.83)-.039*lean;
   camera.position.set(x,3.18+.027*Math.cos(phase*2)*speed-.37*lean,z);
   camera.rotation.set(pitch,yaw,.007*Math.sin(phase)*speed,'YXZ');horizon.position.set(x,2.7,z);
   const beat=Math.floor(travel/.98);
   if(beat!==lastHoof&&speed>.21)trip('step');lastHoof=beat;
   if(u>=routeLength&&!r.arrived){r.arrived=true;trip('arrive')}
 }
 function leaveRide(reset=false){
   if(!ride)return;
   const here=ride.arrived;
   ride=null;near=-2;
   if(reset){x=0;z=11.9;yaw=root.clientWidth<root.clientHeight*.72?.345:.116;pitch=.072}
   else if(here){z=-67.39;yaw=.18;pitch=.046}
   trip('off');queue()
 }
 function resize(){
   const w=root.clientWidth,h=root.clientHeight;
   if(!w||!h||disposed)return;
   gl.setPixelRatio(Math.min(1.6,devicePixelRatio,Math.sqrt(1450000/(w*h))));gl.setSize(w,h,false);
   camera.aspect=w/h;camera.fov=w/h<.66?83:w/h<1?76:w/h>2?56:64;camera.updateProjectionMatrix();queue()
 }
 function where(){
   let best=-1,dist=10;
   for(const [i,d] of doors.entries()){
     let dx=Math.sign(d.x)*7.25-x,dz=d.z-.5-z,r=Math.hypot(dx,dz);
     if(r<dist&&(-dx*Math.sin(yaw)-dz*Math.cos(yaw))/r>.64){dist=r;best=i}
   }
   if(best!==near){near=best;notify(best)}
 }
 const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
 function go(i,point){
   const d=point||doors[i];if(!d)return;
   let len=Math.hypot(d.x-x,d.z-z),dy=angle((d.yaw??yaw)-yaw);
   destination={x,z,yaw,pitch,dy,d,i,at:performance.now(),ms:matchMedia('(prefers-reduced-motion: reduce)').matches?1:clamp(750+len*62+Math.abs(dy)*220,780,2450)};
   if(i>=0)notify(i,true);near=-2;queue()
 }
 function tick(now){
   raf=0;if(!running||disposed)return;
   const dt=clamp((now-prev)*.001,0,.066);prev=now;
   const since=Math.min(.22,Math.max(0,(now-lastDraw)/1000));lastDraw=now;
   if(!reduced.matches){elapsed+=since;animate(elapsed)}
   if(ride)carriage(since);
   const key=code=>Number(keys.has(code)),f=moveY+key('KeyW')+key('ArrowUp')-key('KeyS')-key('ArrowDown'),s=moveX+key('KeyD')-key('KeyA');
   let active=!!(f||s||keys.size);
   if(!ride){
   if(active)destination=null;
   if(destination){
     const a=destination,t=clamp((now-a.at)/a.ms,0,1),u=t*t*(3-2*t);
     x=a.x+(a.d.x-a.x)*u;z=a.z+(a.d.z-a.z)*u;yaw=a.yaw+a.dy*u;pitch=a.pitch+((a.i>=0?.21:.06)-a.pitch)*u;
     if(t>=1){destination=null;if(a.i>=0){near=a.i;atDoor(a.i)}}
   }else if(active){
     const v=5.9*dt/Math.max(1,Math.hypot(f,s));
     yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*1.98;
     x=clamp(x+(s*Math.cos(yaw)-f*Math.sin(yaw))*v,-3.92,3.92);
     z=clamp(z+(-f*Math.cos(yaw)-s*Math.sin(yaw))*v,-68,12);
     phase+=dt*10
   }
   camera.position.set(x,1.78+(active?.032*Math.sin(phase):0),z);
   camera.rotation.set(pitch,yaw,0,'YXZ');horizon.position.set(x,1.78,z);
   if(!destination)where();
   }
   light(elapsed,since);
   trainTime=reduced.matches?17.5:elapsed-trainOrigin;
   rail.update(trainTime,camera,night);
   const tickRail=trainTime%50;
   if(!reduced.matches&&z<-36){
     if(prevRail<11.87&&tickRail>=11.87)trip('whistle');
     if(prevRail<16.34&&tickRail>=16.34)trip('brake');
     if(prevRail<27.4&&tickRail>=27.4)trip('depart');
   }
   prevRail=tickRail;
   const coach=perform(elapsed,camera,ride), beat=Math.floor(elapsed*2.23);
   mix(Math.hypot(x+7.4,z-1),(-7.4-x)*Math.cos(yaw)-(1-z)*Math.sin(yaw),!ride&&beat!==lastStep&&lastStep>=0?coach:Infinity);
   lastStep=beat;
   gl.render(scene,camera);
   clearTimeout(stillTimer);
   if(!reduced.matches&&!destination&&!active&&running&&(!ride||ride.arrived))stillTimer=setTimeout(queue,navigator.connection?.saveData?78:35);
   if(destination||active||ride&&!ride.arrived)queue()
 }
 function tap(e){
   let r=canvas.getBoundingClientRect();
   ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},camera);
   if(z<-49&&rail.train.visible&&ray.intersectObjects(rail.train.children.filter(o=>o.isMesh&&!o.isInstancedMesh),false).length){trip('depot');return}
   const hit=ray.intersectObjects([...targets,floor],false)[0];if(!hit)return;
   if(hit.object===floor){
     const p=hit.point;
     if(Math.abs(p.x)>4.9){
       let i=doors.reduce((a,d,i)=>Math.sign(d.x)===Math.sign(p.x)&&(a<0||Math.abs(d.z-p.z)<Math.abs(doors[a].z-p.z))?i:a,-1);go(i)
     }else go(-1,{x:clamp(p.x,-3.92,3.92),z:clamp(p.z,-68,12)})
   }else go(hit.object.userData.door)
 }
 bind(canvas,'pointerdown',e=>{
   if(!running||look||e.button!==0||ride)return;canvas.setPointerCapture(e.pointerId);
   look={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};destination=null;queue()
 });
 bind(canvas,'pointermove',e=>{
   if(look?.id!==e.pointerId)return;
   let dx=e.clientX-look.x,dy=e.clientY-look.y;
   if(Math.hypot(dx,dy)>5)look.moved=true;
   yaw=look.yaw+dx*3.57/Math.max(480,canvas.clientWidth);pitch=clamp(look.pitch+dy*.0036,-.65,.55);queue()
 });
 for(const evt of ['pointerup','lostpointercapture','pointercancel'])bind(canvas,evt,e=>{
   if(look?.id!==e.pointerId)return;if(!look.moved&&evt==='pointerup')tap(e);look=null
 });
 function drive(e){
   if(e.pointerId!==finger)return;
   let b=joy.getBoundingClientRect(),u=e.clientX-b.left-b.width/2,v=e.clientY-b.top-b.height/2,r=Math.max(33,Math.hypot(u,v));
   moveX=u/r;moveY=-v/r;if(Math.abs(moveX)<.13)moveX=0;if(Math.abs(moveY)<.13)moveY=0;
   pad.style.transform='translate('+moveX*27+'px,'+(-moveY*27)+'px)';queue()
 }
 function halt(){finger=null;moveX=moveY=0;pad.style.transform='';queue()}
 bind(joy,'pointerdown',e=>{if(!running||finger!==null)return;finger=e.pointerId;joy.setPointerCapture(finger);destination=null;drive(e)});
 bind(joy,'pointermove',drive);
 for(const k of ['pointerup','pointercancel','lostpointercapture'])bind(joy,k,e=>{if(e.pointerId===finger)halt()});
 bind(window,'keydown',e=>{if(!running||ride||e.metaKey||e.altKey||e.ctrlKey||!/^Key[WASD]$|^Arrow(Left|Right|Up|Down)$/.test(e.code))return;e.preventDefault();keys.add(e.code);queue()});
 bind(window,'keyup',e=>{keys.delete(e.code);queue()});
 bind(window,'blur',()=>{keys.clear();look=null;halt()});
 bind(canvas,'webglcontextlost',onLost);
 const observer=new ResizeObserver(resize);observer.observe(root);
 let pauseAt=0;
 function pause(){if(running)pauseAt=performance.now();running=false;clearTimeout(stillTimer);keys.clear();look=null;halt();cancelAnimationFrame(raf);raf=0}
 function resume(){if(disposed||running)return;running=true;prev=lastDraw=performance.now();if(destination&&pauseAt)destination.at+=prev-pauseAt;pauseAt=0;resize();queue()}
 function dispose(){
   if(disposed)return;
   disposed=true;pause();observer.disconnect();events.forEach(f=>f());
   const garbage=new Set(maps);scene.traverse(o=>{if(o.geometry)garbage.add(o.geometry);if(o.material)garbage.add(o.material);if(o.isInstancedMesh)garbage.add(o)});
   garbage.forEach(o=>o.dispose());sun.shadow.dispose();gl.dispose();gl.forceContextLoss();canvas.remove();joy.remove()
 }
 return {board,leaveRide,twilight(){mode=mode===0?(night>.65?2:1):mode===1?2:0;queue();return mode},start(i=-1){leaveRide();destination=null;near=-2;resume();if(i<0){where();queue()}else go(i)},resume,pause,dispose}
}
