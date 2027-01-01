// The 037 short line runs across the end of Main Street. Dimensions in metres.
// Merge the rigid parts once and share an instanced set of working wheels.
export function railway(T,scene,maps,halo) {
 const {PI,sin,cos}=Math,half=PI/2, track=-79.6;
 const group=new T.Group(),train=new T.Group();
 group.position.z=track;group.add(train);scene.add(group);
 const black=0x1b1818,coal=0x242629,iron=0x494443,steel=0x978c7c,
       brass=0xd49843,trim=0xf2c574,blood=0x832615,cedar=0x61321c,green=0x143832;
 const forms=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,20),
   new T.CylinderGeometry(.5,.29,1,14),new T.TorusGeometry(.455,.045,5,22),
   new T.SphereGeometry(.5,12,7)];
 const obj=new T.Object3D(),P=new T.Vector3(),N=new T.Vector3(),rgb=new T.Color(),nm=new T.Matrix3();
 const surface=new T.MeshLambertMaterial({vertexColors:true}),bright=new T.MeshBasicMaterial({vertexColors:true});
 function batch(){
   const xyz=[],uvn=[],colors=[],ids=[];
   const part=(shape,color,x,y,z,w,h,d,rz=0,rx=0,ry=0)=>{
     const mesh=forms[shape],{position,normal}=mesh.attributes,start=xyz.length/3;
     rgb.setHex(color);obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix();
     nm.getNormalMatrix(obj.matrix);
     for(let i=0;i<position.count;i++){
       P.fromBufferAttribute(position,i).applyMatrix4(obj.matrix);N.fromBufferAttribute(normal,i).applyMatrix3(nm).normalize();
       xyz.push(P.x,P.y,P.z);uvn.push(N.x,N.y,N.z);
       const lit=.88+.11*position.getY(i)+.024*sin(P.x*97+P.y*15);
       colors.push(rgb.r*lit,rgb.g*lit,rgb.b*lit);
     }
     for(const id of mesh.index.array)ids.push(id+start)
   };
   const mesh=(parent,mat=surface,count=0)=>{
     const geo=new T.BufferGeometry();
     for(const [k,arr] of [['position',xyz],['normal',uvn],['color',colors]])
       geo.setAttribute(k,new T.Float32BufferAttribute(arr,3));
     geo.setIndex(ids);
     const unit=count?new T.InstancedMesh(geo,mat,count):new T.Mesh(geo,mat);parent.add(unit);return unit
   };
   return {box:(...v)=>part(0,...v),round:(...v)=>part(1,...v),flare:(...v)=>part(2,...v),
     hoop:(...v)=>part(3,...v),egg:(...v)=>part(4,...v),mesh}
 }
 // Ballast, ties and a low platform. Keep the track clear of the coach turnaround.
 const line=batch();
 for(let i=-65;i<=65;i++)line.box(i%2?0x4b2d1b:0x503622,.66*i,.056,0,.26,.11,2.91);
 for(const s of [-1,1]){
   line.box(iron,0,.16,s*.98,92,.11,.082);line.box(steel,0,.223,s*.98,92,.028,.14);
   for(let n=0;n<6;n++){
     const x=s*(10.5+n*2.6);
     line.box(cedar,x,.66,4,.134,1.36,.132);line.box(0x724128,x+s*1.3,1.19,4,2.6,.16,.12);
     line.box(0x986542,x+s*1.3,.64,4,2.6,.11,.105)
   }
 }
 for(let i=0;i<10;i++)line.box(i%2?0x71462e:0x885637,0,.19,3.2+i*.31,19.5,.38,.295);
 line.box(0x4c2b20,0,.242,6.18,19.7,.28,.14);
 line.mesh(group);
 const shell=batch(),hot=batch(),{box,round,egg,hoop,flare}=shell;
 // Fluted boiler, brass bands, sand domes and diamond stack.
 box(black,0,1.48,0,9.58,.49,2.02);box(blood,0,1.7,0,9.91,.26,2.48);
 box(brass,0,1.83,0,9.88,.052,2.49);
 round(green,-.67,2.61,0,1.906,6.21,1.906,half);round(coal,-3.26,2.61,0,1.95,1.46,1.95,half);
 for(let i=0;i<7;i++)round(i===0?iron:brass,-3.97+i*.965,2.61,0,1.972,.061,1.972,half);
 round(iron,-4.02,2.61,0,1.74,.135,1.74,half);round(black,-4.11,2.61,0,1.52,.106,1.52,half);
 round(brass,-4.18,2.61,0,.48,.12,.48,half);
 for(let j=0;j<14;j++){
   const a=2*PI*j/14;round(steel,-4.11,2.61+.823*sin(a),.823*cos(a),.065,.064,.065,half)
 }
 for(let x of [-1.52,1.14]){
   round(black,x,3.72,0,.91,.73,.91);round(brass,x,3.61,0,.98,.067,.98);
   round(brass,x,3.98,0,.937,.049,.937);egg(iron,x,4.08,0,.86,.23,.86)
 }
 round(black,-3.27,3.95,0,.55,1.01,.55);round(brass,-3.27,3.61,0,.68,.061,.68);
 flare(coal,-3.27,4.48,0,1.13,.61,1.13);flare(black,-3.27,4.94,0,1.14,.34,1.14,PI);
 round(brass,-3.27,4.8,0,1.17,.051,1.17);round(coal,-3.27,5.135,0,.79,.143,.79);
 for(let x of [-.54,.45])box(iron,x,3.88,0,.062,.71,.068);
 box(brass,-.05,4.19,0,1.01,.08,.09);flare(brass,-.05,3.918,0,.49,.49,.49,PI);
 round(trim,-.05,3.65,0,.58,.072,.58);
 // Cab and pipework
 box(blood,3.51,2.32,0,2.44,1.17,2.41);box(black,3.51,4.27,0,2.99,.197,2.86);
 box(brass,3.51,4.163,0,2.94,.042,2.84);box(coal,3.51,4.42,0,2.16,.15,1.92);
 for(let s of [-1,1]){
   for(let y of [2,2.8,3])box(brass,3.51,y,s*1.217,2.38,.038,.052);
   for(let x of [2.38,3.5,4.65])box(cedar,x,3.56,s*1.126,.118,1.21,.153);
   hot.box(0xffbb65,3.51,3.515,-s*.84,2.19,1.11,.02);
   box(black,3.5,3.54,s*.93,2.21,1.18,.021);
   for(let x of [2.96,4.07]){
     hot.box(0xffc483,x,3.57,s*.971,.93,1.04,.027);
     box(cedar,x,3.89,s*.996,.965,.036,.038)
   }
   // Silhouette in the front cab window.
   const coat=0x251914;
   egg(coat,3.047,3.113,s*1.052,.683,.572,.257);
   egg(coat,3.006,3.514,s*1.048,.334,.424,.219,-.143);
   egg(coat,2.855,3.51,s*1.048,.103,.092,.126);
   box(coat,2.967,3.666,s*1.051,.539,.035,.25);
   box(coat,3.003,3.717,s*1.051,.388,.112,.24);
   box(cedar,4.067,3.57,s*.996,.042,1.054,.048);
   for(let h of [2.48,2.89])box(brass,-.662,h,s*1.044,6.65,.042,.041);
   for(let x of [-3.62,-2.14,-.41,1.4])box(iron,x,2.69,s*.99,.068,.48,.187);
   round(iron,-3.06,1.17,s*1.22,.569,1.39,.569,half);
   round(brass,-3.62,1.17,s*1.22,.6,.121,.6,half);
   box(steel,-2,1.14,s*1.205,1.8,.088,.09);
   box(iron,4.33,1.01,s*1.25,.63,.087,.371)
 }
 for(let i=-6;i<=6;i++)box(blood,-5.16,1.02,i*.206,.093,1.47,.115,-.57);
 box(black,-5.59,.442,0,.19,.158,2.69);box(black,-4.57,2.44,0,.43,1.49,.31);
 box(black,-4.54,3.32,0,.71,.712,.882);round(brass,-4.906,3.32,0,.722,.081,.722,half);
 hot.round(0xfff3c1,-4.96,3.32,0,.58,.055,.58,half);
 for(let s of [-1,1]){
   box(brass,-4.56,3.34,s*.451,.486,.494,.034);hot.box(0xffdd91,-4.56,3.34,s*.478,.386,.405,.032)
 }
 // Coal tender and two coaches
 box(black,8.3,1.22,0,6.28,.37,2.49);box(green,8.3,2.11,0,6.07,1.65,2.43);
 box(brass,8.3,2.941,0,6.13,.077,2.48);box(brass,8.3,1.46,0,6.13,.057,2.48);
 for(let j=0;j<15;j++)egg(coal,5.83+j*.349,2.95,0,1.2,.57+.35*sin(j*33),1.82);
 for(let x of [17.7,29.21]){
   box(black,x,1.14,0,11.89,.25,2.58);box(0x623121,x,2.7,0,10.7,2.86,2.68);
   box(coal,x,4.11,0,11.29,.261,3.01);box(iron,x,4.29,0,10.6,.23,1.71);
   for(let s of [-1,1]){
     for(let h of [1.54,2.3,3.71])box(brass,x,h,s*1.35,10.72,.047,.05);
     for(let j=-4;j<=4;j++){
       box(black,x+1.128*j,3.02,s*1.351,.909,1.147,.087);
       hot.box(j%3===0?0xac6633:0xfeb85d,x+1.128*j,3.02,s*1.4,.752,.97,.028);
       box(black,x+1.128*j,3.23,s*1.43,.89,.049,.05)
     }
   }
 }
 shell.mesh(train);hot.mesh(train,bright);
 const under=new T.Mesh(new T.PlaneGeometry(41,3.33),new T.MeshBasicMaterial({color:0x100a07,opacity:.52,transparent:true,depthWrite:false}));
 under.position.set(14.99,.123,0);under.rotation.x=-half;train.add(under);
 const wheel=batch();
 wheel.hoop(steel,0,0,0,2,2,2.12);wheel.hoop(blood,0,0,0,1.82,1.82,1.9);
 wheel.round(coal,0,0,0,.535,.378,.535,0,half);
 for(let i=0;i<8;i++)wheel.box(blood,0,0,0,.095,1.85,.129,i*PI/8);
 wheel.round(brass,0,0,.174,.287,.084,.287,0,half);
 const hubs=[];
 for(let x of [-1.581,.241,2.067])hubs.push([x,.883]);
 for(let x of [-4.21,-3.17,3.92,6.05,7.31,9.48,10.69,13.41,14.78,20.58,21.96,24.92,26.29,32.09,33.47])hubs.push([x,.496]);
 const wheels=wheel.mesh(train,surface,hubs.length*2);wheels.frustumCulled=false;
 const link=batch();link.box(steel,.243,1.126,1.401,4.023,.119,.133);
 for(let x of [-1.581,.241,2.067])link.round(brass,x,1.123,1.485,.26,.114,.26,0,half);
 const linkage=link.mesh(train);
 function label(word,x,y,w,h,paint){
   const paper=document.createElement('canvas');paper.width=512;paper.height=128;
   const a=paper.getContext('2d');a.fillStyle=paint;a.fillRect(0,0,512,128);
   a.font='bold 100px Georgia,serif';a.textAlign='center';a.fillStyle='#ffe2a3';
   a.fillText(word,256,99,475);a.lineWidth=3;a.strokeStyle='#e2a55b';a.strokeRect(5,5,502,118);
   const t=new T.CanvasTexture(paper);maps.push(t);t.colorSpace=T.SRGBColorSpace;
   const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));
   train.add(sign);sign.position.set(x,y,1.254)
 }
 label('037',3.51,2.4,1.94,.687,'#65180e');label('MARU   •   WESTERN',8.33,2.22,5.3,1,'#122724');
 const flareLamp=new T.Sprite(new T.SpriteMaterial({map:halo,depthWrite:false,blending:T.AdditiveBlending}));
 train.add(flareLamp);flareLamp.position.set(-4.63,3.31,.5);flareLamp.scale.setScalar(2.25);
 // One batched plume of soft edged puffs. Fade from soot to wisps at its tips.
 const cv=document.createElement('canvas');cv.width=cv.height=96;
 const pen=cv.getContext('2d');
 for(let i=0;i<40;i++){
   const x=48+sin(i*37)*17,y=48+cos(i*17)*17,r=19+9*sin(i*13);
   const g=pen.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.24)');g.addColorStop(1,'rgba(255,255,255,0)');
   pen.fillStyle=g;pen.fillRect(0,0,96,96)
 }
 const vapor=new T.CanvasTexture(cv);maps.push(vapor);
 const plume=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:vapor,transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide}),36);
 plume.frustumCulled=false;train.add(plume);
 const clamp=T.MathUtils.clamp;
 // The locomotive brakes over 5 s, holds for boarding, then rolls toward the pass.
 function position(t){
   if(t<12)return 10.5+(12-t)*6;
   if(t<17)return -4.5+.6*(17-t)**2;
   if(t<28)return -4.5;
   if(t<33)return -4.5-.6*(t-28)**2;
   return -19.5-(t-33)*6
 }
 let last=NaN;
 function update(t,cam,night){
   const time=(t+50)%50,x=position(time),speed=position(time-.01)-x;
   group.visible=cam.position.z<.1||x>-36&&x<36;
   train.visible=x<65&&x>-98;
   if(!group.visible||!train.visible)return;
   train.position.x=x;flareLamp.material.opacity=.42+.58*night;
   if(x!==last){
     let i=0;
     for(const [at,r] of hubs)for(let s of [1,-1]){
       obj.position.set(at,r+.233,s*1.091);obj.rotation.set(0,0,-x/r);obj.scale.setScalar(r);
       obj.updateMatrix();wheels.setMatrixAt(i++,obj.matrix)
     }
     wheels.instanceMatrix.needsUpdate=true;
     linkage.position.set(.471*cos(x/.883),-.471*sin(x/.883),0);last=x
   }
   for(let i=0;i<36;i++){
     const steam=i>=23,p=(t*(steam?.481:.27)+.618033989*i)%1,whiff=sin(PI*p),drift=clamp(speed*42,0,2.45);
     const size=(steam?1.31+.72*p:1.84+4.11*p)*Math.pow(whiff,.37);
     obj.rotation.set(0,0,i+p*2.9);obj.scale.set(size,size,1);
     if(steam)obj.position.set(-3.26+(1+drift)*p+.94*cos(i),.69+p*.77,1.64+.71*p);
     else obj.position.set(-3.28+(.41+drift)*p*3.5+.53*sin(8*p+t)*p,5.1+5.64*p,.15+cos(i)*.31);
     obj.updateMatrix();plume.setMatrixAt(i,obj.matrix);
     rgb.setHex(steam?0xefede4:0x524942);if(!steam)rgb.lerp(white,p*.9);
     plume.setColorAt(i,rgb.multiplyScalar(1-.62*night))
   }
   plume.instanceMatrix.needsUpdate=plume.instanceColor.needsUpdate=true
 }
 const white=new T.Color(0xffefdb);
 forms.forEach(shape=>shape.dispose());
 return {update,train,group,position}
}
