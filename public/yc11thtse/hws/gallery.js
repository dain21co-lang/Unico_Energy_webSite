(()=>{
'use strict';
const $=s=>document.getElementById(s), L=(e,k)=>language==='ko'?k:e;
const viewer=$('viewer'),slot=$('slot'),menu=$('family-nav'),title=$('profile-name'),detail=$('profile-detail'),photo=$('zoomIn').querySelector('img');
const team=[
['Family','온 가족','A night at the igloo','이글루 앞에서','Seven friends, one family portrait. Look closely at the little navy bundle in the snow. Whose waves are stitched in gold?','일곱 식구가 처음으로 한자리에 모였어요. 눈 위에 놓인 남색 보자기에는 누구의 물결이 수놓여 있을까요?','family'],
['The girl','한복소녀','The girl in jade','비취빛 한복소녀','She sewed two sharks into the waves on her jade silk skirt. When she turns, watch which one swims out first.','비취색 치마의 파도 사이에 상어 두 마리를 수놓았어요. 소녀가 빙그르르 돌 때 누가 먼저 헤엄쳐 나오는지 보세요.','jade'],
['Maru 037','마루 037','Maru 037','마루 도련님 037','The wave pattern gives his little blue robe a royal air. The yellow bow is all his. He insisted on keeping his number, too.','금실로 물결을 수놓은 도련님 한복을 차려입었어요. 노란 꽁지리본은 물론, 037 번호판도 꼭 챙겨 왔답니다.','maru'],
['Kkubeok','꾸벅이','Kkubeok','잠꾸러기 꾸벅이','The youngest fell asleep while his red scarf was being tied. His ivory baeja, a quilted Korean vest, makes a very good blanket.','아이보리색 누비 배자를 입은 막내는 빨간 목도리를 매 주는 사이에 또 잠이 들었어요.','bears',2.23,'100% 91%'],
['Song-i','송이','Song-i','호기심 많은 송이','One paw up means she has spotted something. The colored bands on her peach sleeves are called saekdong.','살구색 저고리 소매에 고운 색동을 달았어요. 앞발을 살짝 들면 뭔가 재미있는 걸 발견했다는 뜻이에요.','bears',2.15,'0% 67%'],
['Pogeun','포근이','Pogeun','두 남매의 엄마 포근이','The silver peonies on her plum jacket catch the last rays of sun. She counts two little noses before she rests.','자줏빛 저고리 위로 은실 모란이 은은하게 빛나요. 두 아이의 코끝을 확인해야 엄마도 잠이 든답니다.','bears',1.44,'59% 6%'],
['Meokbit','먹빛이','Meokbit','기다려 주는 먹빛이','The larger shark always waits for the last swimmer. The navy bojagi beside Maru carries his colors and a gold wave for every journey home.','둥근 주둥이에 짙은 등지느러미를 가진 먹빛이는 뒤처진 식구를 기다려 줘요. 마루 옆 남색 보자기의 금실 물결은 먹빛이를 위한 선물이에요.','sharks',1.025,'50% 0%'],
['Eunbit','은빛이','Eunbit','앞장서는 은빛이','Look for the pale tip on the smaller shark’s fin. Eunbit scouts the path through the ice, then turns to see who is following.','조금 작은 은빛이는 지느러미 끝이 하얘요. 얼음 사이로 먼저 길을 찾다가 가족이 잘 따라오는지 꼭 돌아보죠.','sharks',1.07,'50% 100%']
];
const clips={carver:['art/ice-carver','art/ice-cover'],film:['art/back-to-silk','art/hanbok'],entrance:['arctic/entrance','arctic/entrance'],living:['arctic/family','arctic/family']};
const modes=['spin','shark','cub','igloo','portrait','music',...Object.keys(clips)];
// Keep SVG references and in-page links local when served at the clean sponsor address.
function localLinks(){
 if(!atGB)return;
 for(const el of document.querySelectorAll('a[href*="#"],svg use')){
  const hash=el.getAttribute('href')?.split('#')[1];
  if(hash)el.setAttribute('href',location.pathname+location.search+'#'+hash)
 }
}
let member=0,trigger=null,active=null,timer=null;
function pick(i){
 member=i;const p=team[i],zoom=p[7]||1;
 [...menu.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===i)));
 title.textContent=L(p[2],p[3]);detail.textContent=L(p[4],p[5]);
 photo.src='hws/art/'+(i===0?'family-sm':p[6])+'.webp';photo.alt=title.textContent;
 photo.style.objectFit=[3,4,5,6,7].includes(i)?'cover':'contain';photo.style.objectPosition=p[8]||'center';
 photo.style.transformOrigin=p[8]||'50% 50%';photo.style.transform='scale('+zoom+')';
 $('zoomIn').setAttribute('aria-label',L('Enlarge ','크게 보기 · ')+title.textContent);
 $('see').querySelector('span').textContent=L(i?'View full portrait':'Open family photo',i?'사진 전체 보기':'가족사진 크게 보기');
}
function translate(){
 document.documentElement.lang=language;
 document.title=L('Hanbok With Sharks · Play the Arctic','한복소녀와 상어 · 북극 체험관');
 document.querySelectorAll('[data-en]').forEach(e=>{e.textContent=e.dataset[language]});
 $('switch').textContent=L('한국어','EN');
 $('lang').setAttribute('aria-label',L('한국어로 보기','View in English'));
 $('exit').setAttribute('aria-label',L('Close','닫기'));
 document.querySelector('.listen').setAttribute('aria-label',L('Ice Records','주제곡 감상관'));menu.setAttribute('aria-label',L('Family members','가족 선택'));
 document.querySelector('.yt').setAttribute('aria-label',L('Back to YouTube','유튜브 채널로 돌아가기'));
 document.querySelector('.bar nav').setAttribute('aria-label',L('Gallery controls','체험관 메뉴'));
 document.querySelector('.share').setAttribute('aria-label',L('Share the gallery','체험관 공유'));
 localLinks();
 menu.replaceChildren();
 team.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.textContent=L(p[0],p[1]);b.onclick=()=>pick(i);menu.append(b)});
 pick(member);document.dispatchEvent(new Event('hws-language'));
}
$('lang').onclick=()=>{
 language=L('ko','en');try{localStorage.setItem('hws.lang',language)}catch{}
 const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(history.state,'',u);
 translate()
};
function show(mode){
 if(!modes.includes(mode))return;
 slot.querySelector('video')?.pause();
 $('mainLoop').pause();if(!viewer.open)viewer.showModal();
 active=mode;slot.replaceChildren();
 const isStory=mode==='entrance'||mode==='living';
 $('next').hidden=!isStory;
 $('next').querySelector('[data-open="living"]').hidden=mode==='living';
 viewer.classList.toggle('story',isStory);
 const names={entrance:L('Enter the Igloo','이글루 입장'),living:L('Living Portrait','살아 움직이는 가족사진'),carver:L('Ice Carver','한복소녀의 망치질'),film:'Back to Silk',spin:L('Hanbok in 360°','360° 한복 전시'),cub:L('Wake Up, Cub!','일어나, 꾸벅아!'),shark:L('Shark Dash','상어 동전 모으기'),portrait:title.textContent,igloo:L('Igloo of Memories','추억의 이글루'),music:L('Ice Records','주제곡 감상관')};
 viewer.setAttribute('aria-label',names[mode]);$('exit').focus({preventScroll:true});
 if(clips[mode]){
  const [movie,still]=clips[mode];
  const v=document.createElement('video');
  v.controls=true;v.playsInline=true;v.autoplay=true;v.loop=!isStory;
  v.poster='hws/'+still+'.webp';v.src='hws/'+movie+'.mp4';
  v.setAttribute('aria-label',names[mode]);
  slot.append(v);v.play().catch(()=>{ /* Native controls stay available on restricted mobile browsers. */ })
 }else if(mode==='portrait'){
  const box=document.createElement('div');box.className='portrait';let img=new Image();const f=team[member][6];
  img.src='hws/art/'+f+'.webp';img.alt=title.textContent;
  const line=document.createElement('div'),a=document.createElement('a'),name=document.createElement('span');
  name.textContent=title.textContent;a.href=img.src;a.download='Hanbok_With_Sharks_'+f+'.webp';a.textContent=L('Save photo','사진 저장');
  line.append(name,a);box.append(img,line);slot.append(box)
 }else{
  let frame=document.createElement('iframe');frame.title=names[mode];frame.allow='autoplay; fullscreen';frame.addEventListener('load',()=>{try{frame.contentWindow.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)close()});if(mode==='shark')frame.focus({preventScroll:true})}catch{}});
  frame.src='hws/'+mode+'/index.html?lang='+language;slot.append(frame)
 }
}
function stop(){
 if(!active)return;
 const v=slot.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}
 slot.replaceChildren();active=null;viewer.close();trigger?.focus({preventScroll:true})
}
function close(){
 stop();if(history.state?.inHWS){history.back()}else if(location.hash.startsWith('#watch-'))history.replaceState(null,'',location.pathname+location.search)
}
function restore(){
 const mode=location.hash.slice(7);
 if(location.hash.startsWith('#watch-')&&modes.includes(mode))show(mode);else stop();
 localLinks()
}
document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>{
 if(!viewer.open)trigger=btn;
 const mode=btn.dataset.open;
 const navigation=viewer.open?'replaceState':'pushState';
 const url=new URL(location.href);url.hash='watch-'+mode;
 history[navigation]({inHWS:!viewer.open||!!history.state?.inHWS},'',url);show(mode);localLinks()
}));
$('nextGames').onclick=()=>{
 const target=document.querySelector('.tile.dash');
 trigger=null;
 stop();
 history.replaceState(null,'',location.pathname+location.search+'#adventures');
 target.focus({preventScroll:true});
 (innerHeight<530?target:$('adventures')).scrollIntoView({block:'start'});
};
window.addEventListener('popstate',restore);
viewer.addEventListener('cancel',e=>{e.preventDefault();close()});$('exit').onclick=close;
const note=$('feedback');
async function shareGallery(){
 const url=atGB?'https://gblabs.co.kr/hanbok':'https://unicoenergygroup.com/yc11thtse';
 try{if(navigator.share){await navigator.share({title:'Hanbok With Sharks',url});return}
 await navigator.clipboard.writeText(url);note.textContent=L('Link copied','체험관 주소를 복사했습니다');note.hidden=false;clearTimeout(timer);timer=setTimeout(()=>note.hidden=true,2300)
 }catch(e){if(e.name!=='AbortError')window.prompt(L('Copy gallery link','체험관 주소 복사'),url)}
};
document.querySelectorAll('[data-share]').forEach(b=>b.onclick=shareGallery);
translate();restore();
})();
