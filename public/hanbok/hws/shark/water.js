// Original water and ice foley. The audio graph is opened only on a player gesture.
function makeSeaSound() {
  'use strict';
  const rate=24000, voices=new Set();
  let context,water,active=false,seed=87341;
  // Independent noise source so sound never alters the course generator.
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function prepare(seconds,fill){
    const clip=context.createBuffer(1,Math.ceil(rate*seconds),rate);
    fill(clip.getChannelData(0));
    return clip;
  }
  // Soft water pressure, filtered surface hiss and slow irregular currents.
  function current(samples){
    let low=0,rumble=0,air=0,drift=0,level=0;
    const overlap=rate/3;
    for(let i=-overlap;i<samples.length;i++){
      const n=random()*2-1;
      low+=.061*(n-low);
      rumble+=.014*(low-rumble);
      air+=.24*(n-air);
      drift+=.0003*(n-drift);
      level+=.00013*(drift-level);
      const flow=.22+Math.max(-.055,Math.min(.055,level*8));
      const v=(low-rumble)*flow+(air-low)*.035;
      if(i<0)samples[samples.length+i]=v;
      else if(i<samples.length-overlap)samples[i]=v;
      else {
        const k=(samples.length-i)/overlap;
        samples[i]=v*Math.sqrt(k)+samples[i]*Math.sqrt(1-k);
      }
    }
  }
  function detail(name,out){
    // Turbulence and broken ice are short bands of noise, with softened transients.
    function swish(delay,len,high,low,volume,rise){
      let top=0,bottom=0;
      const start=Math.round(delay*rate),span=Math.round(len*rate);
      for(let j=0;j<span&&j+start<out.length;j++){
        top+=high*(random()*2-1-top);
        bottom+=low*(top-bottom);
        const u=j/span;
        out[start+j]+=(top-bottom)*volume*Math.min(1,u/rise)*(1-u)*(1-u);
      }
    }
    // A tiny air pocket collapsing: a quick rising chirp lost in the water.
    function drop(at,radius,level){
      const start=Math.round(at*rate),n=Math.round(rate*.076*radius);
      let phase=0;
      const base=(.116+.058*random())/radius;
      for(let j=0;j<n&&j+start<out.length;j++){
        const u=j/n;
        phase+=base*(1+2.75*u);
        out[start+j]+=Math.sin(phase)*level*Math.min(1,u*17)*(1-u)**5;
      }
    }
    function ice(at,level){
      swish(at,.27,.22,.046,.45*level,.022);
      for(let i=0;i<7;i++){
        const d=random();
        swish(at+.13*d*d,.032+random()*.053,.59,.23,.29*level*(1-.64*d),.054);
      }
    }
    if(name==='dive'){
      swish(0,.87,.11,.022,.42,.13);
      swish(.012,.42,.4,.085,.12,.14);
      for(let i=0;i<13;i++)drop(.025+random()*.57,.64+random()*.74,.024+random()*.023);
    }else if(name==='coin'){
      swish(0,.12,.41,.082,.118,.063);
      drop(.002,.76+random()*.38,.144);
      drop(.032+random()*.047,.54+random()*.46,.054);
    }else if(name==='bump'){
      ice(0,1);
      swish(.027,.36,.086,.024,.345,.1);
    }else if(name==='home'){
      swish(0,1.52,.19,.034,.30,.19);
      swish(.33,1.16,.45,.15,.092,.22);
      ice(.57,.37);
      for(let i=0;i<15;i++)drop(.03+random()*1.08,.68+random()*.85,.036);
    }
    // Leave headroom for simultaneous pickups.
    for(let i=0;i<out.length;i++)out[i]=.29*Math.tanh(out[i]/.29);
  }
  function start(clip,name){
    const src=context.createBufferSource(),env=context.createGain(),t=context.currentTime;
    const voice={src,env,name};
    src.buffer=clip;
    src.loop=name==='sea';
    if(src.loop){
      env.gain.setValueAtTime(0,t);
      env.gain.linearRampToValueAtTime(1,t+.33);
    }
    src.connect(env);env.connect(context.destination);
    src.onended=()=>{
      voices.delete(voice);
      src.disconnect();env.disconnect();
      if(!active&&!voices.size&&context.state==='running'){
        try{context.suspend()?.catch(()=>{})}catch{}
      }
    };
    src.start(t);
    voices.add(voice);
  }
  function set(on,live){
    try{
      const play=!!(on&&live);
      if(!play){
        active=false;
        for(const v of voices){
          if(v.stopping||(on&&(v.name==='home'||v.name==='bump')))continue;
          v.stopping=true;
          const t=context.currentTime;
          v.env.gain.cancelScheduledValues(t);
          v.env.gain.setTargetAtTime(0,t,.01);
          v.src.stop(t+.065);
        }
        return true;
      }
      if(!context||context.state==='closed'){
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio)return false;
        context=new Audio();
        active=false;
      }
      context.resume()?.catch(()=>{});
      if(!active){
        if(!water)water=prepare(7.5,current);
        start(water,'sea');
        active=true;
      }
      return true;
    }catch{active=false;return false}
  }
  function fx(name){
    if(!active)return;
    const seconds={dive:.9,coin:.17,bump:.4,home:1.54}[name];
    if(!seconds)return;
    try{start(prepare(seconds,buf=>detail(name,buf)),name)}catch{}
  }
  return {set,fx};
}
