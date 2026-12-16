// One path graph for the bridge, the roundabout and both wings.
// Walk down the middle and use a final short approach to the chosen storefront.
export function route(from,to,plaza){
 const p=plaza.z, radius=5.65;
 function entry(pos){
   const dz=pos.z-p;
   if(dz>radius && Math.abs(pos.x)<5.35)return {index:0,approach:[{x:0,z:pos.z}],arm:'s'};
   if(Math.abs(pos.x)>radius && Math.abs(dz)<5.35)return {index:pos.x>0?2:6,approach:[{x:pos.x,z:p}],arm:pos.x>0?'e':'w'};
   return {index:(Math.round(Math.atan2(pos.x,dz)*4/Math.PI)+8)%8,approach:[],arm:null}
 }
 const a=entry(from),b=entry(to),path=[...a.approach];
 if(!a.arm||a.arm!==b.arm){
   const dir=(b.index-a.index+8)%8>4?-1:1;
   for(let i=a.index;;i=(i+dir+8)%8){
     const ang=i*Math.PI/4;path.push({x:radius*Math.sin(ang),z:p+radius*Math.cos(ang)});
     if(i===b.index)break;
   }
 }
 path.push(...b.approach,to);
 let prev=from;
 return path.filter((q,i)=>{if(i<path.length-1&&Math.hypot(prev.x-q.x,prev.z-q.z)<.4)return false;prev=q;return true})
}
export function projectsFor(rows){
 const sign=['UNICO ENERGY','GB LABS','OIA HOTEL','서부중앙시장','THE K','가산 메디컬 AI','신촌 AI 호스텔','정선 AI 호텔','해연에프엔지','K-BEAUTY EUROPA','옥수 복합 개발','강화 광산','MURUA KOREA','솔루믹스','평생주치의','다온빌','더호'];
 const colors=['#205264','#b45637','#25665e','#852e23','#29516c','#2d6477','#284f5d','#79523a','#15483d','#b55460','#46543c','#915b3e','#813453','#126e77','#286d56','#354a74','#b04b39'];
 const styles=['terrace','gable','gallery','marquee','gable','terrace','gallery','gable','terrace','marquee','gable','gallery','marquee','gallery','gable','terrace','marquee'];
 return rows.map((p,index)=>({...p,index,sign:p.sign||sign[index],image:p.poster,link:p.url,slug:'building-'+(index+1),color:colors[index],style:styles[index]}))
}