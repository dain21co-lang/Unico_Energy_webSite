// Jointed performers and vehicles. Local forward is +Z. Instance all the parts of a
// given shape together so people on the far sidewalk don't each cost a draw call.
export function company(T,scene){
 const {sin,cos,PI,max,min,abs,hypot}=Math, tau=2*PI;
 const mat=new T.MeshStandardMaterial({roughness:.86}),up=new T.Vector3(0,1,0);
 const shapes=[new T.SphereGeometry(.5,12,9),new T.CylinderGeometry(.47,.5,1,12),new T.BoxGeometry(),new T.TorusGeometry(.5,.035,6,28),new T.CylinderGeometry(.36,.5,1,16),new T.SphereGeometry(.5,7,5)];
 const plane=new T.PlaneGeometry(1,1),cv=document.createElement('canvas');cv.width=cv.height=64;
 let a=cv.getContext('2d'),g=a.createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,'rgba(18,7,2,.97)');g.addColorStop(.5,'rgba(18,8,7,.60)');g.addColorStop(1,'rgba(10,6,3,0)');a.fillStyle=g;a.fillRect(0,0,64,64);
 let tex=new T.CanvasTexture(cv),shade=new T.MeshBasicMaterial({map:tex,depthWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:-1});
 const stamp=document.createElement('canvas');stamp.width=128;stamp.height=64;
 let ctx=stamp.getContext('2d');ctx.font='bold 60px Georgia';ctx.fillStyle='#371804';ctx.textAlign='center';ctx.fillText('037',64,53);
 const tag=new T.CanvasTexture(stamp);tag.colorSpace=T.SRGBColorSpace;
 const badge=new T.Mesh(plane,new T.MeshBasicMaterial({map:tag,transparent:true,depthWrite:false}));
 scene.add(badge);badge.matrixAutoUpdate=false;badge.frustumCulled=false;
 let hook;
 const elements=Array.from({length:7},()=>[]),motions=[],actors=[];
 function group(parent,x=0,y=0,z=0){
   const n=new T.Object3D();n.position.set(x,y,z);if(parent)parent.add(n);return n
 }
 function part(parent,type,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
   const n=group(parent,x,y,z);n.scale.set(w,h,d);n.rotation.set(rx,ry,rz,'YXZ');
   elements[type].push({n,color:new T.Color(color)});return n
 }
 const oval=(parent,...v)=>part(parent,0,...v),tube=(p,...v)=>part(p,1,...v),block=(p,...v)=>part(p,2,...v),taper=(p,...v)=>part(p,4,...v),small=(p,...v)=>part(p,5,...v);
 const shadow=(p,x,z,w,d)=>part(p,6,0xffffff,x,.028,z,w,d,1,-PI/2);
 const tmp=new T.Vector3();
 function beam(p,col,p1,p2,w,d=w,type=1){
   tmp.set(p2[0]-p1[0],p2[1]-p1[1],p2[2]-p1[2]);
   const n=part(p,type,col,...p1,w,tmp.length()+.006,d);
   n.position.addScaledVector(tmp,.5);n.quaternion.setFromUnitVectors(up,tmp.normalize());return n
 }
 function actor(x,z,yaw=0,r=0,kind='person'){
   let p=group(null,x,0,z);p.rotation.y=yaw;if(r)actors.push({p,r,kind});return p
 }
 const dark=0x22140f,leather=0x4b2615,brass=0xcb903b,coal=0x161211,ivory=0xffedcd;
 function hat(p,y,color){
   const h=group(p,0,y,0);h.rotation.x=.087;
   oval(h,color,0,0,.005,.465,.031,.405);
   taper(h,color,0,.065,0,.253,.135,.263);oval(h,color,0,.128,0,.184,.032,.192);
   tube(h,dark,0,.035,0,.251,.04,.259);
   block(h,brass,.009,.035,.128,.052,.031,.007);return h
 }
 function person(root,coat,cap,pants,scarf,style='walk',id=0){
   const skin=[0xc68c66,0x9c6047,0xb77954,0xd8a077][id%4],body=group(root,0,.94,0),chest=group(body,0,.145,.01);
   const seated=style==='ride',lead=style==='lead',lady=style==='lady';
   if(!seated)shadow(root,.14,.04,1.06,1.09);
   oval(chest,coat,0,.151,-.009,.474,.53,.31);
   taper(chest,coat,0,-.026,0,.446,.39,.317);
   tube(chest,dark,0,-.094,0,.441,.072,.32);
   block(chest,brass,0,-.093,.163,.078,.044,.012);
   for(let k=0;k<4;k++)small(chest,brass,.008,.018+k*.069,.144,.016,.016,.016);
   for(let s of [-1,1]){
     block(chest,coat,s*.106,.073,.131,.132,.061,.023,0,s*.19);
     block(chest,0x4d3320,s*.076,.258,.126,.061,.234,.042,0,s*.15,s*-.44)
   }
   tube(chest,skin,0,.42,0,.131,.168,.135);oval(chest,scarf,0,.365,.03,.289,.085,.278);
   taper(chest,scarf,.016,.311,.137,.106,.115,.069,.26,0,.34);
   if(!seated&&!lady)taper(chest,coat,0,-.232,-.015,.514,.196,.362);
   const head=group(chest,0,.526,.027);
   oval(head,skin,0,.025,0,.192,.265,.211);oval(head,skin,0,-.035,.037,.157,.16,.155);
   oval(head,dark,0,.049,-.039,.202,.245,.177);small(head,skin,0,-.009,.111,.037,.062,.041,-.25);
   for(let s of [-1,1]){
     small(head,skin,s*.093,0,-.004,.031,.063,.036);
     small(head,0x2b1912,s*.036,.025,.099,.019,.012,.009);
     small(head,dark,s*.037,.04,.097,.057,.012,.009,0,0,s*.16);
     if(!lady)oval(head,0x463123,s*.028,-.043,.104,.073,.026,.023,0,0,-s*.32)
   }
   if(lady){oval(head,coal,0,.022,-.133,.116,.118,.125);taper(body,coat,0,-.456,0,.765,.912,.732);tube(body,0x4d2f29,0,-.845,0,.76,.043,.74)}
   else if(id%2)oval(head,0x4a3423,0,-.08,.063,.16,.11,.119);
   hat(head,.105,cap);
   const limbs=[-1,1].map(s=>{
     const shoulder=group(chest,s*.215,.292,0),arm=group(shoulder,0,-.302,0);
     oval(shoulder,coat,0,-.117,0,.158,.388,.176);tube(arm,coat,0,-.111,0,.113,.279,.114);
     tube(arm,ivory,0,-.243,0,.107,.032,.112);oval(arm,skin,0,-.317,.014,.082,.137,.095);
     shoulder.rotation.z=s*.085;arm.rotation.x=-.31;
     const thigh=group(body,s*.108,0,0),leg=group(thigh,0,-.442,0),boot=group(leg,0,-.402,0);
     tube(thigh,pants,0,-.196,0,.181,.503,.204);oval(leg,pants,0,-.016,0,.156,.17,.17);
     tube(leg,pants,0,-.143,0,.151,.304,.157);tube(leg,leather,0,-.265,0,.145,.312,.161);
     tube(leg,dark,0,-.159,0,.156,.042,.178);oval(boot,dark,0,-.024,.06,.134,.12,.279);block(boot,coal,0,-.064,-.014,.113,.056,.116);
     if(seated){thigh.rotation.x=-1.34;leg.rotation.x=1.03;shoulder.rotation.x=-.38;arm.rotation.x=-1.17}
     if(lead&&s===1){shoulder.rotation.x=-.55;arm.rotation.x=-1.5;arm.rotation.z=.48}
     return {s,thigh,leg,boot,shoulder,arm}
   });
   return (t,walk,rate=1)=>{
     let ph=rate*t*tau+id*1.6;
     head.rotation.y=.26*sin(t*.91+id*2);head.rotation.x=.052*sin(t*1.51+id)+.03;
     chest.rotation.z=.016*sin(t*1.9+id);chest.rotation.y=.064*sin(ph)*walk;
     body.position.y=.947+.022*cos(2*ph)*walk+.006*sin(t*2+id);
     if(seated)return;
     for(let {s,thigh,leg,boot,shoulder} of limbs){
       const q=ph+(s<0?PI:0),knee=.09+walk*.68*max(0,-sin(q));
       thigh.rotation.x=-.5*knee+.38*cos(q)*walk;leg.rotation.x=knee;
       boot.rotation.x=-.36*knee; if(!(lead&&s===1))shoulder.rotation.x=-.34*cos(q)*walk-.02
     }
   }
 }
 function horse(root,hue,speed,withCoach){
   const animal=group(root),back=group(animal,0,1.306,0),saddle=group(back,0,.18,0);
   shadow(animal,.24,.05,2.25,3.74);
   oval(back,hue,0,0,0,.776,.863,1.86);oval(back,hue,0,.01,-.626,.746,.861,.923);
   oval(back,hue,0,-.01,.60,.695,.85,.822);
   oval(back,hue,0,.387,.86,.538,1.30,.674,.385);
   oval(back,coal,0,.554,.771,.332,1.04,.236,.493);
   const skull=group(back,0,.806,1.177);
   oval(skull,hue,0,0,0,.455,.556,.444);
   oval(skull,hue,0,-.153,.229,.317,.366,.724,.61);oval(skull,0x38261f,0,-.33,.464,.293,.218,.244,.57);
   oval(skull,ivory,0,.009,.253,.077,.074,.583,.735);
   tube(skull,dark,0,-.25,.373,.319,.048,.292,-.98);tube(skull,dark,0,.076,.041,.451,.053,.438,.132);
   for(let s of [-1,1]){
     oval(skull,hue,s*.132,.288,-.048,.103,.282,.082,-.16,0,-s*.236);
     oval(skull,0x44251a,s*.132,.306,-.089,.054,.175,.018,-.16,0,-s*.24);
     small(skull,coal,s*.195,.035,.109,.054,.057,.069);small(skull,coal,s*.095,-.303,.554,.05,.042,.055);
     beam(skull,leather,[s*.217,.093,.021],[s*.16,-.306,.365],.031);
     small(skull,brass,s*.161,-.266,.379,.053,.061,.054);
     beam(back,dark,[s*.18,.567,1.52],[s*.404,.18,.36],.022);
     beam(back,dark,[s*.404,.18,.36],[s*.42,.115,-.64],.021)
   }
   oval(saddle,0x6d221d,0,.074,-.04,.8,.431,.712);
   oval(saddle,leather,0,.18,-.08,.783,.35,.544);
   for(let dz of [-.375,.327])tube(back,dark,0,-.008,dz,.791,.064,.91,PI/2);
   const tail=group(back,0,.154,-1.018);
   oval(tail,coal,0,-.445,-.115,.183,1.093,.159,.18);
   for(let s=-2;s<=2;s++)oval(tail,0x261818,s*.03,-.593,-.133,.054,.976,.094,.169+s*.032);
   const hooves=[];
   for(let s of [-1,1])for(let side of [-1,1]){
     const hip=group(back,.233*s,-.091,side*.658);
     const knee=group(hip,0,-.557,side*-.016),heel=group(knee,0,-.48,0);
     oval(hip,hue,0,-.125,0,.267,.733,.35);
     tube(hip,hue,0,-.371,0,.131,.403,.174);oval(knee,hue,0,0,0,.143,.196,.153);
     tube(knee,side===1?hue:0x36251b,0,-.205,0,.097,.485,.112);
     tube(knee,ivory,0,-.438,0,.114,.145,.126);oval(heel,ivory,0,0,0,.139,.103,.146);
     taper(heel,coal,0,-.082,.035,.171,.145,.212,-.182);
     hooves.push({hip,knee,heel,offset:(s===1?0:PI)+(side>0?(withCoach?PI:1.43):0),side})
   }
   return t=>{
     const q=t*tau*speed/1.83;
     back.position.y=1.306+.034*cos(2*q);
     skull.rotation.x=.102+.069*sin(2*q+.6);tail.rotation.z=.19*sin(2.3*t)+.12*sin(4*t);
     for(const h of hooves){
       const p=q+h.offset, bend=(h.side>0?1:-1)*(.11+.88*max(0,-sin(p)));
       h.hip.rotation.x=.43*cos(p)-.5*bend;h.knee.rotation.x=bend;h.heel.rotation.x=-.5*bend+.08
     }
   }
 }
 // The coach and its horse share a chassis transform. Wheel angle is derived from distance.
 const speed=2.04,coach=actor(-1.43,-10,0,1.16,'coach'),cabin=group(coach),wheels=[];
 const horseStep=horse(group(coach,0,0,3.27),0x75412b,speed,true),red=0x8a2216;
 shadow(coach,.25,0,3.6,5.1);
 block(cabin,dark,0,.79,0,1.68,.16,3.24);
 block(cabin,red,0,1.21,-.28,1.75,.75,2.47);
 block(cabin,brass,0,1.55,-.28,1.8,.05,2.51);
 block(cabin,leather,0,2.43,-.28,1.95,.15,2.68);
 block(cabin,brass,0,2.344,-.28,1.94,.043,2.69);
 for(let s of [-1,1]){
   for(let z of [-1.48,-.65,.18,.9])block(cabin,red,s*.824,1.935,z,.096,1.02,.094);
   for(let z of [-1.09,.51])block(cabin,0x551311,s*.8,2.08,z,.038,.56,.34);
   for(let z of [-.65,.18])block(cabin,brass,s*.881,1.22,z,.016,.66,.024);
   block(cabin,brass,s*.905,1.28,.01,.046,.053,.125);
   block(cabin,dark,s*.986,.59,-.23,.356,.096,.91);
   block(cabin,red,s*.725,1.664,1.034,.12,.17,.139);
   tube(cabin,0xffd583,s*.725,1.863,1.034,.169,.21,.166);
   taper(cabin,brass,s*.725,2.01,1.034,.224,.107,.23);
   beam(coach,dark,[s*.52,.93,1.23],[s*.49,1.24,3.87],.066);
   beam(coach,dark,[s*.42,1.42,2.63],[s*.288,2.034,1.57],.022);
   for(let [z,r] of [[1.15,.52],[-1.14,.691]]){
     if(s===1)block(coach,coal,0,r,z,2.23,.115,.11);
     const hub=group(coach,s*1.054,r,z);
     part(hub,3,coal,0,0,0,r*1.935,r*1.935,1.86,0,PI/2);
     part(hub,3,0xb36c29,0,0,0,r*1.81,r*1.81,1.42,0,PI/2);
     for(let j=0;j<6;j++)block(hub,0x935021,0,0,0,.051,r*1.84,.039,j*PI/6);
     tube(hub,brass,0,0,0,.17,.207,.17,0,0,PI/2);
     wheels.push([hub,r])
   }
 }
 for(let i=0;i<3;i++){
   block(cabin,i%2?leather:0x543222,i*.24-.24,2.68,-1.04+.69*i,1.13,.31,.621);
   for(let s of [-1,1])block(cabin,coal,i*.24-.24+s*.36,2.68,-1.04+.69*i,.048,.32,.634)
 }
 block(cabin,leather,0,1.374,1.147,1.531,.153,.555);
 const driver=person(group(cabin,0,.55,1.13),0x37271c,0x684425,0x312522,0xc5843a,'ride',1);
 const team=actor(1.71,3.35,PI,.98,'lead'),guide=person(group(team,-.53,0,.91),0x895933,0xae8255,0x273239,red,'lead');
 const mare=horse(group(team,.474,0,0),0x482519,1.03,false);
 beam(team,leather,[-.04,1.31,1.31],[.146,1.53,1.44],.022);
 beam(team,leather,[.146,1.53,1.44],[.317,1.86,1.55],.022);
 // Reverse out of sight past the ends of Main Street rather than teleporting.
 const cycle=(p,start,v,x)=>{
   const L=105,shift=v>0?start+74:136-start;
   return t=>{
     let q=(shift+t*abs(v))%(L*2);p.position.z=-74+Math.min(q,2*L-q);
     p.rotation.y=q<L?0:PI;p.position.x=x
   }
 };
 const trip=cycle(coach,-10,speed,-1.43),carry=cycle(team,3.35,-1.03,1.71);
 motions.push(t=>{
   trip(t);carry(t);horseStep(t);mare(t);guide(t,1,.812);driver(t,0);
   wheels.forEach(([wheel,r])=>wheel.rotation.x=t*speed/r);
   cabin.position.y=.017*sin(12*t)+.008*sin(6.9*t);cabin.rotation.z=.012*sin(4*t)
 });
 const locals=[
   [-3.56,.41,.78,0x454535,0xbc925b], [3.53,-8,.86,0x324a55,0x211a16],
   [-3.56,-24,.78,0x793d23,0x744429],[3.53,-41,.86,0x65425a,0xc39c73],
   [-3.56,-55,.78,0x3a383c,0xab8152],[3.53,-68,.86,0x785a41,0x281912]];
 locals.forEach(([x,z,v,coat,cap],i)=>{
   const p=actor(x,z,0,.38),stride=person(p,coat,cap,0x30282a,i%2?0xa53925:0xe6ba7c,i===1||i===2?'lady':'walk',i+2);
   const step=cycle(p,z,v,x);
   motions.push(t=>{step(t);stride(t,1,v/1.18);p.position.x+=.072*sin(.73*t+i)})
 });
 // Maru & Kkubeok travel the two verges. They stop, turn towards the viewer, and set off again.
 function friend(bear){
   const fur=bear?0xfff2d9:0xfff9ed,base=actor(0,0,0,bear?.6:.36,'friend'),p=group(base);
   p.scale.setScalar(bear?1.34:.93);
   const body=group(p,0,.442,0),head=group(body,0,bear?.19:.24,.401);
   const cloth=bear?0xe5c999:0x173554;
   shadow(p,.07,0,1.27,1.76);
   for(let z of [-.26,.28])shadow(p,0,z,.67,.44);
   oval(body,fur,0,0,-.09,.447,.464,.917);
   oval(body,cloth,0,.018,.05,.501,.49,.719);
   oval(body,cloth,0,.052,.279,.481,.469,.334);
   for(let i of [-1,1]){
     oval(body,brass,0,.022,i*.233+.035,.512,.5,.073);
     oval(head,fur,i*.182,.149,-.04,.108,.118,.103);
     if(!bear){
       oval(head,0xf2debf,i*.208,-.046,-.04,.147,.378,.178,0,0,i*.18);
       for(let j=-2;j<3;j++)small(head,fur,i*(.19+.024*cos(j)),.018-.035*abs(j),j*.043,.13,.33,.103,-.04,j*.05,i*.21)
     }else oval(head,0x937b64,i*.185,.145,-.002,.069,.073,.036)
   }
   oval(head,fur,0,.009,0,.463,.421,.425);
   oval(head,fur,0,-.082,.152,.321,.217,bear?.38:.237);
   oval(head,coal,0,-.058,bear?.33:.257,.096,.071,.062);
   for(let s of [-1,1]){
     oval(head,coal,s*.093,.034,.195,.048,.054,.04);
     small(head,0xffffff,s*.093-.006,.043,.214,.014,.014,.01);
   }
   oval(head,dark,0,-.142,bear?.257:.215,.11,.056,.067);
   if(!bear){
     oval(head,0xdb796f,0,-.17,.233,.06,.077,.038);
     oval(head,fur,0,.201,0,.195,.183,.207);
     for(let s of [-1,1])oval(head,0xffb500,s*.077,.231,.111,.166,.13,.089,0,0,s*.34);
     oval(head,0xffd431,0,.23,.13,.079,.079,.081);
     tube(body,brass,0,-.015,.458,.14,.04,.14,PI/2);
     hook=group(body,0,-.014,.479);hook.scale.set(.116,.058,1)
   }else{
     oval(body,0xc02218,0,.071,.33,.56,.204,.47,-.32);
     oval(body,red,-.186,-.088,.416,.129,.378,.126,.01,0,-.28);
     block(body,0xd42a1e,-.058,-.087,.517,.12,.34,.063,.13,0,.27)
   }
   const tail=group(body,0,.09,-.471);
   oval(tail,fur,0,.079,-.066,.137,bear?.152:.296,.121,-.59);
   if(!bear)for(let j=-2;j<=2;j++)oval(tail,fur,j*.026,.21,-.064,.092,.238,.121,1.1,0,j*.21);
   let feet=[];
   for(let s of [-1,1])for(let side of [-1,1]){
     const hip=group(body,s*.151,0,side*.271),ankle=group(hip,0,-.203,0);
     oval(hip,fur,0,-.069,0,.182,.36,.183);
     oval(ankle,fur,0,-.086,0,.132,.274,.141);
     oval(ankle,fur,0,-.182,.033,.145,.122,.216);
     feet.push({hip,ankle,offset:s===side?PI:0})
   }
   let heading=0,previous=-1;
   return (t,cam)=>{
     const u=Math.max(0,t-(bear?3.1:1.95)),period=bear?19:14,j=Math.floor(u/period),q=u%period;
     const f=Math.min(1,q/(period-3.5)),dist=(j+f*f*(3-2*f))*8.4;
     const pace=max(4*f*(1-f),j===0&&u<3.75?.9*sin(u*PI/3.75):0),back=dist%134.4>67.2;
     base.position.z=(bear?6.43:7.56)-Math.min(dist%134.4,134.4-dist%134.4);
     base.position.x=(bear?-.52:-1.65)+(bear?3.46:-1.27)*T.MathUtils.smoothstep(u,0,3.75)+.155*sin(dist*.8);
     const target=Math.atan2(cam.position.x-base.position.x,cam.position.z-base.position.z);
     // Follow the path tangent, including the first sideways step off the road.
     const departure=T.MathUtils.smoothstep(u,0,3.75);
     const dx=(bear?3.46:-1.27)*6*min(1,u/3.75)*(1-min(1,u/3.75))/3.75;
     const dz=(back?1:-1)*8.4*6*f*(1-f)/(period-3.5);
     const aim=pace>.035?Math.atan2(dx+.124*abs(dz)*cos(dist*.8),dz):target;
     const turn=Math.atan2(sin(aim-heading),cos(aim-heading));
     const limit=(t-previous)*(pace>.035?3.95:2.25);
     heading=previous<0?aim:heading+T.MathUtils.clamp(turn,-limit,limit);previous=t;
     base.rotation.y=heading+.041*sin(t*3);
     const travel=dist+(bear?2.5:1.1)*departure;
     const step=travel*7.9;
     body.position.y=.445+.017*sin(step*2)*pace+.006*sin(t*2.4);
     head.rotation.x=-.12+.086*sin(step*2)*pace-.12*(1-pace);
     head.rotation.z=.13*sin(t*1.87)*(1-pace);head.rotation.y=.19*sin(t*1.22);
     tail.rotation.z=(bear?.24:.85)*sin(11*t);
     for(let {hip,ankle,offset} of feet){
       const a=step+offset,k=.67*max(0,-sin(a))*pace;
       hip.rotation.x=.57*cos(a)*pace-.49*k;ankle.rotation.x=k
     }
   }
 }
 motions.push(friend(false),friend(true));
  // A view over the driver's shoulder. The team is tied to distance, not the display refresh.
 const driverSeat=actor(0,0,PI,1,'ride'),stride=horse(driverSeat,0x804023,1.83,true);
 for(let s of [-1,1]){
   beam(driverSeat,leather,[s*.17,1.87,1.50],[s*.348,1.84,.62],.031);
   beam(driverSeat,leather,[s*.348,1.84,.62],[s*.39,1.91,-.97],.031);
   beam(driverSeat,leather,[s*.39,1.91,-.97],[s*.41,2.13,-2.72],.031);
   oval(driverSeat,brass,s*.348,1.84,.62,.052,.062,.081);
   beam(driverSeat,0x8b532c,[s*.49,1.03,.36],[s*.72,1.34,-2.45],.072);
   beam(driverSeat,brass,[s*.577,1.153,-.758],[s*.583,1.166,-.842],.084);
 }
 block(driverSeat,0x62301d,0,1.63,-1.927,1.79,.25,.142);
 block(driverSeat,brass,0,1.759,-1.927,1.81,.044,.164);
 // The mane lifts in narrow locks rather than one rigid sheet.
 tube(driverSeat,leather,0,1.900,.941,.591,.086,.762,.385);
 tube(driverSeat,brass,0,1.929,.953,.60,.012,.767,.385);
 oval(driverSeat,0x321909,0,2.226,.93,.206,.423,.209,.63);
 const locks=[];
 for(let k=0;k<17;k++){
   const a=(k-8)/8;
   const tuft=oval(driverSeat,k%3?0x2b1711:0x4b2413,.088*a-.041,2.005-.055*abs(a),.633-.09*abs(a),.052,1.04-.12*abs(a),.123,.70+.11*a,0,a*.12);
   locks.push(tuft)
 }
 function rideHorse(coach){
   if(!coach)return;
   const {x,z,travel,phase,speed}=coach;
   driverSeat.position.set(x,0,z-2.72);
   driverSeat.rotation.y=PI+.012*sin(phase);
   stride(travel/2.86);
   locks.forEach((o,k)=>{o.rotation.z=.018*(k-8)+.064*speed*sin(phase+k*.54);o.position.y=2.005-.055*abs(k-8)/8+.034*cos(2*phase)})
 }
 const batches=elements.map((arr,k)=>{
   const b=new T.InstancedMesh(k===6?plane:shapes[k],k===6?shade:mat,arr.length);
   b.frustumCulled=false;b.instanceMatrix.setUsage(T.DynamicDrawUsage);b.receiveShadow=k!==6;
   scene.add(b);return b
 });
 // Cull by performer, keeping the seven batches compact at walking speed.
 const clip=new T.Frustum(),clipMatrix=new T.Matrix4(),sphere=new T.Sphere();
 for(const arr of elements)for(const el of arr){let root=el.n;while(root.parent)root=root.parent;el.owner=root}
 function perform(t,cam,ride){
   rideHorse(ride);
   for(const move of motions)move(t,cam);
   cam.updateMatrixWorld();clip.setFromProjectionMatrix(clipMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
   for(let {p,r,kind} of actors){
     if(kind==='ride'){p.visible=!!ride;if(ride)p.updateMatrixWorld(true);continue}
     if(ride&&kind==='coach')p.position.x=-2.06;
     if(ride&&kind==='lead')p.position.x=1.93;
     if(p.position.z<-74){p.visible=false;continue}
     const dz=p.position.z-cam.position.z,dx0=p.position.x-cam.position.x;
     const d=hypot(dx0,dz);
     if(kind==='coach'&&abs(dx0)<1.5){
       // Steer a little early if the visitor is standing in the traffic lane.
       const near=dz*cos(p.rotation.y);
       const space=T.MathUtils.smoothstep(near,-9,-4.9)*(1-T.MathUtils.smoothstep(near,1.7,5.7));
       p.position.x+=(dx0>=0?1:-1)*space*(1.5-abs(dx0))
     }
     if(kind!=='coach'&&d<r+.48){
       const dx=p.position.x-cam.position.x;
       p.position.x+=(dx>=0?1:-1)*(r+.48-d)
     }
     sphere.center.copy(p.position);sphere.center.y=1.1;sphere.radius=kind==='coach'?5.4:kind==='lead'?2.53:1.42;
     p.visible=d<63&&clip.intersectsSphere(sphere);if(p.visible)p.updateMatrixWorld(true)
   }
   badge.visible=actors.find(o=>o.kind==='friend').p.visible;
   if(badge.visible){badge.matrix.copy(hook.matrixWorld);badge.matrixWorldNeedsUpdate=true}
   batches.forEach((b,k)=>{
     let count=0;
     for(let {n,color,owner} of elements[k])if(owner.visible){
       b.setMatrixAt(count,n.matrixWorld);if(k!==6)b.setColorAt(count,color);count++
     }
     b.count=count;b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true
   });
   return Math.hypot(coach.position.x-cam.position.x,coach.position.z+3.27*cos(coach.rotation.y)-cam.position.z)
 }
 return {perform,tex,tag}
}
