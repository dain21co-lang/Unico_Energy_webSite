/* ICE RECORDS: an accessible listening deck, built on the archive's existing player.
   No new media sources; every transport controls the original #movie and queue. */
(() => {
  'use strict';
  const init = () => {
    const dialog = document.getElementById('theater');
    const media = document.getElementById('movie');
    if (!dialog || !media || typeof irFilms === 'undefined' || dialog.querySelector('#irlRoom')) return;
    const $r = id => document.getElementById(id);
    const lang = () => document.documentElement.lang === 'ko';
    const tr = (en, ko) => lang() ? ko : en;
    const svg = (body, vb='0 0 24 24') => '<svg viewBox="'+vb+'" aria-hidden="true">'+body+'</svg>';
    const icons = {
      prev:svg('<path d="M5 5v14M19 5l-11 7 11 7Z" fill="currentColor"/>'),
      next:svg('<path d="M19 5v14M5 5l11 7-11 7Z" fill="currentColor"/>'),
      play:svg('<path d="M8 4l13 8-13 8z"/>'),
      pause:svg('<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>'),
      all:svg('<path d="M3 6h17M3 11h13M3 16h8M16 14l5 4-5 4z" stroke-linecap="round" stroke-linejoin="round"/>'),
      mute:svg('<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6m0-6-5 6" stroke-linecap="round" stroke-linejoin="round"/>'),
      sound:svg('<path d="M3 9v6h4l5 4V5L7 9zM16 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14" stroke-linecap="round" stroke-linejoin="round"/>'),
      mark:svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M4 12h4m8 0h4M12 4v4m0 8v4"/>')
    };
    const room=document.createElement('section');
    room.id='irlRoom';room.hidden=true;
    room.setAttribute('aria-label','ICE RECORDS listening room');
    room.innerHTML=`
      <div class="irl-artside">
        <div class="irl-sigil">${icons.mark}<span id="irlRoomLabel">THE LISTENING ROOM</span></div>
        <div class="irl-plinth" aria-hidden="true">
          <div class="irl-record"><div class="irl-wheel"><div class="irl-record-label"><span id="irlDiscCode">IR–001</span></div></div></div>
          <div class="irl-jewel"><div class="irl-cover"><img id="irlCover" alt=""><div class="irl-cover-text"><span>HANBOK. / ICE RECORDS</span><strong id="irlCoverTitle"></strong></div></div></div>
        </div>
        <div class="irl-liner"><i></i><span id="irlLiner">ORIGINAL SOUNDTRACK COLLECTION</span><i></i></div>
      </div>
      <div class="irl-deck">
        <div class="irl-status"><span id="irlTrackNo"></span><span class="irl-state" id="irlState"></span></div>
        <h2 id="irlTitle"></h2><p id="irlDesc" class="irl-desc"></p>
        <div class="irl-progress">
          <input type="range" id="irlSeek" min="0" max="1" value="0" step=".25" aria-label="Playback position">
          <div class="irl-time"><span id="irlElapsed">00:00</span><span id="irlDuration">00:00</span></div>
        </div>
        <div class="irl-transports">
          <button type="button" class="irl-control" id="irlPrev" aria-label="Previous record">${icons.prev}</button>
          <button type="button" class="irl-control" id="irlPlay" aria-label="Play">${icons.play}</button>
          <button type="button" class="irl-control" id="irlNext" aria-label="Next record">${icons.next}</button>
          <button type="button" class="irl-control" id="irlAll" aria-label="Play all" aria-pressed="false">${icons.all}</button>
        </div>
        <div class="irl-volume">
          <button type="button" class="irl-control" id="irlMute" aria-label="Mute" aria-pressed="false">${icons.sound}</button>
          <input type="range" id="irlVolume" min="0" max="1" value="1" step=".01" aria-label="Volume">
          <span id="irlVolumeValue">100%</span>
        </div>
        <div class="irl-trackhead"><span id="irlShelfLabel">THE COLLECTION</span><span id="irlQueue"></span></div>
        <div class="irl-tracks" id="irlTracks" role="group" aria-label="Choose a record"></div>
      </div>`;
    media.before(room);
    const seek=$r('irlSeek'),vol=$r('irlVolume'),play=$r('irlPlay'),allBtn=$r('irlAll'),mute=$r('irlMute'),tracks=$r('irlTracks');
    const fmt=n=>Number.isFinite(n)?String(Math.floor(Math.max(0,n)/60)).padStart(2,'0')+':'+String(Math.floor(Math.max(0,n)%60)).padStart(2,'0'):'00:00';
    const labels=(el,en,ko)=>el.setAttribute('aria-label',tr(en,ko));
    const selected=()=>works[irFilms[irPos]];
    const isAudio=()=>dialog.open&&dialog.classList.contains('musicOpen')&&/\.(?:mp3|m4a|aac|wav|ogg)(?:[?#]|$)/i.test(media.getAttribute('src')||'');
    const count=irFilms.length;
    let last=-1,dragging=false,renderedLang='';
    const progress=(el,p)=>el.style.setProperty('--irl-progress',Math.max(0,Math.min(100,p))+'%');
    const setText=(id,val)=>{const el=$r(id);if(el.textContent!==val)el.textContent=val};
    const trackRows=irFilms.map((n,i)=>{
      const w=works[n],btn=document.createElement('button');btn.type='button';btn.className='irl-track';
      const im=document.createElement('img');im.src=irArt(i);im.alt='';im.loading='lazy';im.decoding='async';
      const box=document.createElement('span'),k=document.createElement('small'),title=document.createElement('b');
      k.textContent='IR–'+String(i+1).padStart(3,'0')+' · '+w.dur;title.textContent=w.name;
      box.append(k,title);btn.append(im,box);btn.addEventListener('click',()=>{if(!isAudio())return; if(i===irPos){if(media.paused)start();return} const wasAll=queue.length>0;queue=wasAll?irFollowing(i):[];changeFilm(irFilms[i],true);render();});
      tracks.append(btn);return btn;
    });
    function labelTrack(i){
      const w=works[irFilms[i]],label=(window.hwsText?window.hwsText(w.name):w.name);
      labels(trackRows[i],w.name+' Play',label+' 재생');
    }
    function language(){
      const cur=lang()?'ko':'en';if(cur===renderedLang)return;
      renderedLang=cur;
      setText('irlRoomLabel',tr('THE LISTENING ROOM','얼음 음반 감상실'));
      setText('irlLiner',tr('ORIGINAL SOUNDTRACK COLLECTION','한복소녀와 상어 · 오리지널 음반'));
      setText('irlShelfLabel',tr('THE COLLECTION','음반 컬렉션'));
      labels(room,'ICE RECORDS listening room','얼음 음반 감상실');
      labels(tracks,'Choose a record','음반 고르기');
      labels(seek,'Playback position','재생 위치');labels(vol,'Volume','음량');
      labels($r('irlPrev'),'Previous record','이전 음반');labels($r('irlNext'),'Next record','다음 음반');
      labels(allBtn,'Play all','모두 듣기');
      trackRows.forEach((_,i)=>labelTrack(i));
    }
    function render(){
      const on=isAudio();
      dialog.classList.toggle('irl-active',on);room.hidden=!on;
      if(!on){last=-1;return}
      language();
      const i=irPos,w=selected();
      if(last!==i){
        last=i;
        const art=irArt(i);dialog.style.setProperty('--irl-art','url("'+art+'")');
        $r('irlCover').src=art;
        setText('irlCoverTitle',irNames[i]);setText('irlTitle',w.name);setText('irlDesc',irNotes[i]||w.desc);
        setText('irlDiscCode','IR–'+String(i+1).padStart(3,'0'));setText('irlTrackNo','CD '+String(i+1).padStart(2,'0')+' / '+String(count).padStart(2,'0'));
        trackRows.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
      }
      const playing=!media.paused&&!media.ended&&!media.error;
      room.classList.toggle('is-playing',playing);
      play.innerHTML=playing?icons.pause:icons.play;
      labels(play,playing?'Pause':'Play',playing?'일시정지':'재생');
      const muted=media.muted||media.volume===0;
      mute.innerHTML=muted?icons.mute:icons.sound;
      labels(mute,muted?'Unmute':'Mute',muted?'음소거 해제':'음소거');
      mute.setAttribute('aria-pressed',String(muted));vol.value=media.volume;progress(vol,media.volume*100);
      setText('irlVolumeValue',muted?'0%':Math.round(media.volume*100)+'%');
      allBtn.setAttribute('aria-pressed',String(queue.length>0));
      setText('irlQueue',queue.length?tr(queue.length+' UP NEXT','다음 '+queue.length+'곡'):tr(count+' RECORDS',count+'곡 수록'));
      const status=media.error?tr('TAP TO RETRY','다시 재생'):media.ended?tr('FINISHED','재생 완료'):playing?(media.muted?tr('MUTED','음소거'):media.readyState<3?tr('LOADING','불러오는 중'):tr('PLAYING','재생 중')):tr('PAUSED','일시정지');
      setText('irlState',status);
      const valid=Number.isFinite(media.duration)&&media.duration>0;
      seek.disabled=!valid;
      if(!dragging){seek.max=valid?media.duration:1;seek.value=valid?Math.min(media.currentTime,media.duration):0;progress(seek,valid?media.currentTime/media.duration*100:0);}
      setText('irlElapsed',fmt(media.currentTime));setText('irlDuration',valid?fmt(media.duration):w.dur);
    }
    function start(){
      if(!isAudio())return;
      if(media.error)media.load();
      if(media.ended)media.currentTime=0;
      if(media.muted)media.muted=false;if(media.volume===0)media.volume=1;
      media.play().catch(()=>{render();setText('irlState',tr('TAP TO RETRY','다시 재생'))});
    }
    play.addEventListener('click',()=>{if(!isAudio())return;if(media.paused||media.ended||media.error)start();else media.pause();render()});
    $r('irlPrev').addEventListener('click',()=>{if(isAudio()){irNextVideo(-1);render()}});
    $r('irlNext').addEventListener('click',()=>{if(isAudio()){irNextVideo(1);render()}});
    allBtn.addEventListener('click',()=>{if(!isAudio())return;queue=queue.length?[]:irFollowing(irPos);if(media.ended||media.paused)start();render()});
    mute.addEventListener('click',()=>{if(!isAudio())return;if(media.muted||media.volume===0){media.muted=false;if(media.volume===0)media.volume=1}else media.muted=true;render()});
    vol.addEventListener('input',()=>{if(isAudio()){media.volume=Number(vol.value);media.muted=media.volume===0;render()}});
    seek.addEventListener('input',()=>{if(isAudio()&&Number.isFinite(media.duration)){dragging=true;media.currentTime=Math.min(media.duration,Math.max(0,Number(seek.value)));progress(seek,media.currentTime/media.duration*100);setText('irlElapsed',fmt(media.currentTime))}});
    const finishSeek=()=>{dragging=false;render()};
    seek.addEventListener('change',finishSeek);seek.addEventListener('pointerup',finishSeek);seek.addEventListener('pointercancel',finishSeek);seek.addEventListener('blur',finishSeek);
    // The archive handles looping, next/previous, close, visibility and audio routing.
    // Observe that player rather than creating another audio element or changing its queue events.
    for(const e of ['loadedmetadata','durationchange','timeupdate','playing','play','pause','volumechange','ended','waiting','canplay','error','emptied','seeking','seeked'])media.addEventListener(e,render);
    const observer=new MutationObserver(render);
    observer.observe(dialog,{attributes:true,attributeFilter:['open','class']});
    observer.observe(media,{attributes:true,attributeFilter:['src']});
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    dialog.addEventListener('close',()=>{dragging=false;render()});
    render();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
