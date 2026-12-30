/* 한복 체험관 한글판 · 화면의 영어 문장을 한국어로 바꿔 보여 준다.
   문구를 고치려면 아래 목록에서 오른쪽 한국어만 고치면 된다. */
(()=>{
'use strict';
const KEY='hws.lang',root=document.documentElement;
let lang;
try{lang=new URLSearchParams(location.search).get('lang')}catch{}
/* 처음 들어온 손님은 언제나 영어. 고른 언어는 그 창을 닫을 때까지만 기억한다 */
if(lang==='ko'||lang==='en'){try{sessionStorage.setItem(KEY,lang)}catch{}}
else{lang='';try{lang=sessionStorage.getItem(KEY)||''}catch{}if(lang!=='ko')lang='en'}
try{localStorage.removeItem(KEY)}catch{}
window.HWS_LANG=lang;
let ko=lang==='ko';

const T={
"Hanbok With Sharks · Frozen Archive":"한복소녀와 상어 · 얼음 보관소",
"A girl in jade silk, two sharks and a family of polar bears. Step into the ice and play.":"비취빛 한복을 입은 소녀와 상어 두 마리, 그리고 흰곰 가족. 얼음 속으로 들어와 놀다 가세요.",
"Touch the screen to begin":"화면을 누르면 시작해요",
"A shark swims overhead with Maru riding on its back, while the girl in hanbok leads a polar bear family":"마루를 태운 상어가 머리 위로 헤엄치고, 한복소녀가 흰곰 가족을 이끌고 걷는 그림",
"TOUCH THE ICE":"얼음을 눌러 보세요",
"ENTER":"들어가기",
"FROZEN ARCHIVE":"얼음 보관소",
"Hanbok With Sharks, back to the cover":"한복소녀와 상어, 첫 화면으로",
"Hanbok With Sharks":"한복소녀와 상어",
"Turn sound on":"소리 켜기",
"Turn sound off":"소리 끄기",
"SOUND OFF":"소리 꺼짐",
"SOUND ON":"소리 켜짐",
"Sound off":"소리 꺼짐",
"Sound on":"소리 켜짐",
"Open the index":"목차 열기",
"The girl in jade silk breaks the ice, looping film":"비취빛 한복소녀가 얼음을 깨고 나오는 영상",
"A GIRL, TWO SHARKS":"소녀 하나, 상어 둘",
"She broke the ice. The sharks followed.":"소녀가 얼음을 깼어요. 상어들이 따라 나왔죠.",
"Touch the screen to play.":"화면을 누르면 영상이 나와요.",
"Step inside":"들어가 볼까요",
"Watch the polar bear family":"흰곰 가족 보기",
"The Warmest Igloo":"세상에서 제일 따뜻한 이글루",
"An igloo of moving pictures under the northern lights":"오로라 아래, 움직이는 그림으로 지은 이글루",
"THE FROZEN ARCHIVE":"얼음 보관소",
"The warmest":"세상에서 제일",
"igloo.":"따뜻한 이글루.",
"Footprints crossed the snow":"눈밭을 건너온 발자국이",
"and stopped at a little door.":"작은 문 앞에서 멈췄어요.",
"Go inside the igloo":"이글루 안으로 들어가기",
"Build the igloo":"이글루 쌓기",
"Build it again":"다시 쌓기",
"Meet her":"소녀 만나기",
"Drag to turn":"손가락으로 돌려 보세요",
"Jade Silk":"비취빛 비단",
"The girl in jade silk, turning through eight views":"여덟 방향으로 도는 비취빛 한복소녀",
"HANBOK 360°":"한복 360°",
"Give me":"한 바퀴만",
"a spin.":"돌아 줘요.",
"I sewed the sea":"치마에 바다를",
"into my skirt.":"수놓았어요.",
"When I turn,":"내가 빙그르르 돌면",
"the sharks swim out.":"상어들이 헤엄쳐 나와요.",
"Ice melts.":"얼음은 녹아도",
"Silk remembers.":"비단은 기억해요.",
"Break the ice":"얼음 깨기",
"Back to Silk":"다시 비단으로",
"Pause":"멈춤",
"Spin":"돌리기",
"Ice Carver, 20 seconds":"얼음 조각가, 20초 영상",
"Ice Carver":"얼음 조각가",
"360° view":"360°로 보기",
"Playback position":"재생 위치",
"Position":"재생 위치",
"Full screen":"전체 화면",
"The Playroom":"놀이방",
"The playroom.":"놀이방.",
"The playroom":"놀이방",
"Nine":"아홉 개의",
"doors to try.":"문이 기다려요.",
"Pictures and films made with AI.":"그림과 영상은 AI로 만들었어요.",
"Previous room":"이전 방",
"Next room":"다음 방",
"Swipe to choose a room":"옆으로 밀어 방을 골라 보세요",
"Frozen City":"얼음 도시",
"FROZEN CITY":"얼음 도시",
"Open":"열기",
"Behind":"문을 열 때마다",
"every door":"이야기 하나",
"A little town with a story in each house.":"집집마다 이야기가 숨어 있는 마을이에요.",
"Walk into Frozen City":"얼음 도시로 걸어 들어가기",
"Walk into town":"마을로 들어가기",
"Story cards, swipe sideways":"이야기 카드, 옆으로 밀어 보세요",
"See all":"모두 보기",
"Previous cards":"이전 카드",
"Next cards":"다음 카드",
"Four Seasons":"사계절 정원",
"MEMORY GARDEN":"기억의 정원",
"Four seasons":"사계절",
"One small meadow, always in bloom.":"일 년 내내 꽃이 피는 작은 들판이에요.",
"Enter the garden":"정원으로 들어가기",
"Play First Breath":"얼음 속의 첫 생명 보기",
"First Breath":"얼음 속의 첫 생명",
"A tiny shark swims inside a drop of melting ice.":"얼음이 녹아 맺힌 물방울 속에서 작은 상어가 헤엄쳐요.",
"Play Shark Weather":"상어 주의보 보기",
"Shark Weather":"상어 주의보",
"Play First Light":"첫 불빛 보기",
"First Light":"첫 불빛",
"Meet the family":"우리 가족을 소개해요",
"Meet the Family":"우리 가족을 소개해요",
"Seven friends, one portrait":"일곱 식구의 가족사진",
"Seven friends, one portrait.":"일곱 식구의 가족사진이에요.",
"Ice Records":"얼음 음반",
"ICE RECORDS":"얼음 음반",
"Songs from":"얼음에서",
"the ice":"꺼낸 노래",
"Shelf":"음반장",
"Choose a record. Swipe, or tap the cover to open it":"음반을 골라 보세요. 옆으로 밀거나 표지를 누르면 열려요",
"The girl touches a shark under the northern lights":"오로라 아래에서 상어를 쓰다듬는 소녀",
"Maru, the little white dog in a blue hanbok":"파란 한복을 입은 하얀 강아지 마루",
"A black gat on the ice":"얼음 위에 놓인 검은 갓",
"Open case":"케이스 열기",
"Close case":"케이스 닫기",
"Record shelf":"음반장",
"Filter":"골라 보기",
"Record list":"음반 목록",
"Previous record":"이전 음반",
"Next record":"다음 음반",
"Open the shelf":"음반장 열기",
"Close the shelf":"음반장 닫기",
"All records":"모든 음반",
"Play":"재생",
"Play all":"모두 듣기",
"The Storeroom":"지하창고",
"The storeroom":"지하창고",
"THE STOREROOM":"지하창고",
"Take the lift under the ice":"승강기를 타고 얼음 아래로 내려가기",
"Do not":"절대",
"open.":"열지 마시오.",
"Seven rooms are stacked in boxes under the ice.":"얼음 아래 상자 속에 방 일곱 개가 쌓여 있어요.",
"Go down":"내려가 보기",
"Beyond the Ice":"얼음 너머",
"Enter the galaxy":"은하로 들어가기",
"THE COSMIC PORTAL":"우주로 가는 문",
"HANBOK. / THE COSMIC PORTAL":"HANBOK. / 우주로 가는 문",
"Beyond":"얼음",
"the ice.":"너머로.",
"Every story we made, in orbit.":"우리가 만든 모든 이야기가 별처럼 돌고 있어요.",
"Every story, in orbit.":"모든 이야기가 별처럼 돌아요.",
"Replay":"다시 보기",
"Home":"집",
"THE FAMILY":"우리 가족",
"No end":"끝이",
"in sight":"없어요",
"Into her skirt, and out the other side.":"치마 속으로 들어가면, 또 다른 세상이 나와요.",
"Endless zoom":"끝없는 확대",
"Infinite zoom":"끝없는 확대",
"Start the zoom":"들어가 보기",
"The last scene":"마지막 장면",
"The family":"우리 가족",
"Zoom":"확대",
"The ice will melt one day.":"언젠가 얼음은 녹겠지만",
"The family stays.":"가족은 그대로예요.",
"YouTube channel":"유튜브 채널",
"Watch again":"처음부터 다시 보기",
"Previous scene":"이전 장면",
"Next scene":"다음 장면",
"Back to the cover":"첫 화면으로",
"Ice passage, into the igloo":"이글루로 이어지는 얼음 길",
"Ice passage":"얼음 길",
"HANBOK · Ice passage":"HANBOK · 얼음 길",
"Close":"닫기",
"Index":"목차",
"INDEX":"목차",
"HANBOK WITH SHARKS / INDEX":"HANBOK WITH SHARKS / 목차",
"Close the index":"목차 닫기",
"Everything she loves":"소녀가 아끼는 모든 것이",
"is sewn into her skirt.":"치마 속에 수놓여 있어요.",
"No end in sight":"끝이 없어요",
"Music":"음악",
"Repeat":"반복",
"Loading":"불러오는 중",
"The garden":"정원",
"Leave the garden":"정원에서 나가기",
"Garden sound":"정원 소리",
"Garden sound on":"정원 소리 켜기",
"Garden sound off":"정원 소리 끄기",
"Take a photo":"사진 찍기",
"Spring":"봄",
"Summer":"여름",
"Autumn":"가을",
"Winter":"겨울",
"Where the ice melted, she came.":"얼음이 녹은 자리로 소녀가 왔어요.",
"Counting fireflies, we forgot the night.":"반딧불을 세다 밤이 깊은 줄도 몰랐어요.",
"A photo was waiting in the leaves.":"낙엽 속에서 사진 한 장이 기다리고 있었어요.",
"Even on a frozen night, the flowers opened.":"꽁꽁 언 밤에도 꽃은 피었어요.",
"Day or night":"낮과 밤",
"To day":"낮으로",
"To night":"밤으로",
"Day":"낮",
"Night":"밤",
"Wind":"바람",
"Still":"바람 없음",
"Breeze":"산들바람",
"Strong wind":"센 바람",
"Original size":"원래 크기",
"Watch Enter the Igloo":"이글루로 가는 길 보기",
"Enter the Igloo":"이글루로 가는 길",
"Tap a flower to open its film":"꽃을 누르면 영상이 나와요",
"Tap a flower or the igloo to open a film":"꽃이나 이글루를 누르면 영상이 나와요",
"Tap a petal to open a film":"꽃잎을 누르면 영상이 나와요",
"Move your finger through the fireflies":"반딧불 사이로 손가락을 움직여 보세요",
"Tap the photo in the flowers":"꽃 사이에 있는 사진을 눌러 보세요",
"Tap the light in the igloo":"이글루의 불빛을 눌러 보세요",
"Back to the first view":"처음 자리로 돌아왔어요",
"Moonrise":"달이 떴어요",
"Sunlight":"해가 떴어요",
"Pinch to zoom":"두 손가락으로 벌려 확대해 보세요",
"Please take the photo again":"사진을 다시 찍어 주세요",
"Choose a season":"계절 고르기",
"Opening the garden":"정원 문을 여는 중",
"Tap to load the garden again":"눌러서 정원을 다시 열어 주세요",
"Try again":"다시 해보기",
"Your photo of the garden":"정원에서 찍은 사진",
"Back":"돌아가기",
"← Back":"← 돌아가기",
"Save photo":"사진 저장",
"Leave town":"마을에서 나가기",
"Stone bridge":"돌다리",
"Main Street":"큰길",
"Map and list":"지도와 목록",
"Go to the galaxy":"은하로 가기",
"Walking stick":"걷기 조종기",
"To the square":"광장으로",
"To sunset point":"노을 자리로",
"To the gate":"마을 입구로",
"Stop":"멈추기",
"Tap a house to walk to its door":"집을 누르면 문 앞까지 걸어가요",
"Lighting the lamps":"등불을 켜는 중",
"Look around town":"마을 둘러보기",
"Town map":"마을 지도",
"Close the map":"지도 닫기",
"West Lane":"서쪽 골목",
"East Lane":"동쪽 골목",
"Fountain square":"분수 광장",
"Sunset point":"노을 자리",
"Open the door":"문 열기",
"on the way":"가는 중",
"Pick a house on West Lane or East Lane":"서쪽이나 동쪽 골목에서 집을 골라 보세요",
"Tap the sun to open the galaxy":"해를 누르면 은하가 열려요",
"Enter":"들어가기",
"Walk with the left circle, tap a house":"왼쪽 동그라미로 걷고, 집을 눌러 보세요",
"Drag to look":"끌어서 둘러보기",
"WASD to walk":"WASD로 걷기",
"Pick a house":"집 고르기",
"All rooms":"모든 방",
"HANBOK. / PLAYROOM":"HANBOK. / 놀이방",
"Rooms":"방",
"Screening room":"상영관",
"HANBOK. / SCREENING":"HANBOK. / 상영관",
"Previous":"이전",
"Next":"다음",
"Previous song":"이전 노래",
"Next song":"다음 노래",
"Use the right arrow for the next song.":"오른쪽 화살표를 누르면 다음 노래예요.",
"Back to the snow":"눈밭으로 돌아가기",
"Galaxy":"은하",
"Leave the galaxy":"은하에서 나가기",
"Previous story":"이전 이야기",
"Next story":"다음 이야기",
"Zoom out":"멀리 보기",
"Zoom in":"가까이 보기",
"Watch":"보기",
"Room":"방",
"Back to the playroom":"놀이방으로 돌아가기",
"Family members":"가족 고르기",
"Follow the Northern Light":"Follow the Northern Light",
"The theme song. Two sharks lead the way home.":"주제곡. 상어 두 마리가 집으로 가는 길을 안내해요.",
"Two sharks lead the way home.":"상어 두 마리가 집으로 가는 길을 안내해요.",
"Run, Maru, Run!":"달려라, 마루 037!",
"Run,":"달려라,",
"Maru, Run!":"마루 037!",
"One small dog. One very big escape.":"작은 강아지 한 마리의 아주 큰 탈출.",
"The frozen hanbok turns back to silk.":"꽁꽁 언 한복이 다시 비단이 돼요.",
"Living Portrait":"살아 있는 가족사진",
"Who yawns first in the family photo?":"가족사진 속에서 누가 먼저 하품할까요?",
"Who yawns first?":"누가 먼저 하품할까요?",
"The Family Call":"온 가족이 깨워요",
"Mom tried. So did his sister.":"엄마도, 누나도 깨워 봤지만.",
"Snooze Again":"5분만 더",
"Just one more minute.":"딱 1분만 더요.",
"Follow the lanterns. Everyone is waiting.":"등불을 따라오세요. 모두 기다리고 있어요.",
"Sharks on Duty":"상어가 깨우러 왔어요",
"When the alarm fails, send in the sharks.":"알람이 안 통하면 상어를 보내요.",
"One hat. One block of tofu.":"갓 하나, 두부 한 모.",
"Cloudy, with sharks from the west.":"흐리고, 서쪽에서 상어가 오겠습니다.",
"One lantern, one cub, and a fin behind them.":"등불 하나, 아기곰 하나, 그 뒤를 따르는 지느러미 하나.",
"Good Night, Sharks":"잘 자요, 상어들",
"She tucks them in. They let her.":"소녀가 이불을 덮어 줘요. 상어들은 가만히 있고요.",
"Harvest":"하늘에서 온 손님",
"It came down from the sky to be petted.":"쓰다듬어 달라고 하늘에서 내려왔어요.",
"A Bow for a Shark":"상어에게 매 준 리본",
"He asked for the white one.":"하얀 걸로 해 달래요.",
"She Didn't Blink":"눈 하나 깜짝 않고",
"Neither did you.":"당신도 안 깜빡였죠?",
"The Little Door":"작은 문",
"Two sharks walked her home.":"상어 두 마리가 집까지 바래다줬어요.",
"Upside-Down City":"거꾸로 도시",
"She took the shark. The traffic was terrible.":"길이 너무 막혀서 상어를 탔어요.",
"The Letters Swim":"헤엄치는 글자",
"She wrote on her skirt. The words left.":"치마에 글을 썼더니, 글자들이 떠났어요.",
"One last tap, and she stepped out of the ice.":"마지막으로 톡, 소녀가 얼음에서 걸어 나왔어요.",
"One last tap.":"마지막으로 톡.",
"Film":"영상",
"FILM":"영상",
"Game":"놀이",
"Song":"노래",
"Hanbok in 360°":"한복 한 바퀴",
"Turn the silk and find the sharks.":"비단 치마를 돌려 상어를 찾아보세요.",
"Snow Day":"눈 오는 날",
"Everybody run.":"모두 뛰어요.",
"Wake Up, Cub!":"일어나, 꾸벅아!",
"Can two sharks wake one sleepy cub?":"상어 둘이 잠꾸러기 하나를 깨울 수 있을까요?",
"Shark Dash":"상어의 질주",
"Dodge the ice. Collect 30 gold coins.":"얼음을 피해 금화 30개를 모아 보세요.",
"Igloo of Memories":"추억의 이글루",
"A photo hides behind every ice block.":"얼음마다 사진이 숨어 있어요.",
"Low Tide Walk":"썰물 산책",
"Four sharks, two hands, no hurry.":"상어 넷, 손 둘, 바쁠 것 없는 산책.",
"Nine doors to try.":"아홉 개의 문이 기다려요.",
"Footprints stopped at a little door.":"발자국이 작은 문 앞에서 멈췄어요.",
"A story in each house.":"집집마다 이야기 하나.",
"Always in bloom.":"언제나 꽃이 피어 있어요.",
"Under the Ice":"얼음 아래",
"Hold your breath.":"숨을 참으세요.",
"Ten Covers":"표지 영상 열 편",
"All ten cover films, one after another.":"표지 영상 열 편을 이어서 보여 드려요.",
"Follow the light.":"빛을 따라가요.",
"The sharks know the way.":"길은 상어들이 알아요.",
"Prisoner? Who, me?":"죄수라니, 제가요?",
"037 has left the building.":"037, 방금 건물을 떠났습니다.",
"A fine black hat":"근사한 검은 갓 하나와",
"and a very hungry dog.":"몹시 배고픈 강아지.",
"YouTube unavailable":"유튜브를 열 수 없어요",
"He insisted on keeping his number.":"번호판은 절대 못 뗀대요.",
"Open the list":"목록 열기",
"Town view":"마을로 보기",
"Card view":"카드로 보기",
"All":"전체",
"Plays on this device only.":"이 기기에서만 재생돼요.",
"Tap the speaker for music":"스피커를 누르면 음악이 나와요",
"Music off":"음악 꺼짐",
"It never ends":"끝없이 이어져요",
"It ends where it began":"처음 자리에서 끝나요",
"Tap play, or swipe up":"재생을 누르거나 위로 밀어 보세요",
"Swipe up or down to travel":"위아래로 밀면 앞뒤로 움직여요",
"Family":"온 가족",
"A night at the igloo":"이글루 앞에서",
"Seven friends, one family portrait. Look closely at the little navy bundle in the snow. Whose waves are stitched in gold?":"일곱 식구가 처음으로 한자리에 모였어요. 눈 위에 놓인 남색 보자기에는 누구의 물결이 수놓여 있을까요?",
"The girl":"한복소녀",
"The girl in jade":"비취빛 한복소녀",
"She sewed her sharks into the waves on her jade silk skirt. When she turns, watch which one swims out first.":"비취색 치마의 파도 사이에 상어들을 수놓았어요. 소녀가 빙그르르 돌 때 누가 먼저 헤엄쳐 나오는지 보세요.",
"Maru 037":"마루 037",
"The wave pattern gives his little blue robe a royal air. The yellow bow is all his. He insisted on keeping his number, too.":"금실로 물결을 수놓은 도련님 한복을 차려입었어요. 노란 리본은 물론, 037 번호판도 꼭 챙겨 왔답니다.",
"Kkubeok":"꾸벅이",
"The youngest fell asleep while his red scarf was being tied. His ivory baeja, a quilted Korean vest, makes a very good blanket.":"막내는 빨간 목도리를 매 주는 사이에 또 잠이 들었어요. 아이보리색 누비 배자가 이불 노릇을 톡톡히 하네요.",
"Song-i":"송이",
"One paw up means she has spotted something. The colored bands on her peach sleeves are called saekdong.":"살구색 저고리 소매에 고운 색동을 달았어요. 앞발을 살짝 들면 뭔가 재미있는 걸 발견했다는 뜻이에요.",
"Pogeun":"포근이",
"The silver peonies on her plum jacket catch the last rays of sun. She counts two little noses before she rests.":"자줏빛 저고리 위로 은실 모란이 은은하게 빛나요. 두 아이의 코끝을 확인해야 엄마도 잠이 든답니다.",
"Meokbit":"먹빛이",
"The larger shark always waits for the last swimmer. The navy bojagi beside Maru carries his colors and a gold wave for every journey home.":"덩치 큰 먹빛이는 언제나 뒤처진 식구를 기다려 줘요. 마루 옆 남색 보자기의 금실 물결은 먹빛이를 위한 선물이에요.",
"Eunbit":"은빛이",
"Look for the pale tip on the smaller shark's fin. Eunbit scouts the path through the ice, then turns to see who is following.":"조금 작은 은빛이는 지느러미 끝이 하얘요. 얼음 사이로 먼저 길을 찾다가, 가족이 잘 따라오는지 꼭 돌아보죠.",
"UNDER THE ICE / B1":"얼음 아래 / 지하 1층",
"↑ Snow":"↑ 눈밭",
"AFTER HOURS / 001":"문 닫은 뒤 / 001",
"Too precious":"버리기엔",
"to throw away.":"너무 아까워서.",
"SEVEN BOXES · SEVEN ROOMS · TWO SHARKS":"상자 일곱 · 방 일곱 · 상어 둘",
"THE BOX TOWER":"상자 탑",
"ORBIT CONTROL":"돌려 보기",
"◎ RESET":"◎ 처음",
"Drag to spin":"끌어서 돌리기",
"Tap a box to go in":"상자를 누르면 들어가요",
"The Last Song":"마지막 노래",
"Last Song":"마지막 노래",
"Someone Is Watching":"누군가 보고 있다",
"Shark Cam":"상어 감시실",
"The Shark Lab":"상어 연구소",
"Shark Lab":"상어 연구소",
"One Minute Before Dawn":"동트기 1분 전",
"Before Dawn":"동트기 전",
"The Frozen Film":"얼어붙은 필름",
"Frozen Film":"얼어붙은 필름",
"Between Sleep and Waking":"잠과 깨어남 사이",
"Sleep & Wake":"잠과 깨어남",
"Do Not Open":"열지 마시오",
"07 ROOMS":"방 일곱 개",
"A small stage in 3D":"3D로 만든 작은 무대",
"A small room in 3D":"3D로 만든 작은 방",
"AFTER THE LAST GUEST":"마지막 손님이 떠난 뒤",
"THE SEVEN WORLDS / 01":"일곱 개의 세상 / 01",
"The Last":"마지막",
"Song.":"노래.",
"The hall is empty. She sings anyway.":"객석은 비었지만, 소녀는 노래해요.",
"MIC":"마이크",
"EMPTY SEAT":"빈자리",
"RECORD":"음반",
"This browser cannot show the 3D room.":"이 브라우저에서는 3D 방을 볼 수 없어요.",
"01 / THE EMPTY STAGE":"01 / 빈 무대",
"The singer":"노래하는 소녀",
"Empty seat":"빈자리",
"Record":"음반",
"Lights on":"불 켜기",
"Lights off":"불 끄기",
"Whole room":"방 전체",
"One singer, one microphone, no audience. Drag to look around.":"가수 하나, 마이크 하나, 관객은 없음. 끌어서 둘러보세요.",
"One singer, one microphone, no audience.":"가수 하나, 마이크 하나, 관객은 없음.",
"She always looks at the microphone first, as if it were an old friend.":"소녀는 늘 마이크부터 바라봐요. 오랜 친구를 보듯이.",
"The best seat in the house. Tonight it is yours.":"이 극장에서 제일 좋은 자리예요. 오늘 밤은 당신 자리고요.",
"Three songs were cut in the ice. Pick one below.":"얼음에 새긴 노래 세 곡이에요. 아래에서 골라 보세요.",
"Choose a song and she will sing it.":"노래를 고르면 소녀가 불러 드려요.",
"Northern Light":"Northern Light",
"Tap the play button.":"재생 단추를 눌러 주세요.",
"00 / OVERVIEW":"00 / 둘러보기",
"A line before dawn":"동트기 전에 한 줄",
"Leave a line before dawn. It melts when you go.":"동트기 전에 한 줄 남겨 보세요. 나가면 녹아 없어져요.",
"One Minute Before Dawn.":"동트기 1분 전.",
"The last stitch is always sewn at 4:59.":"마지막 한 땀은 언제나 4시 59분에.",
"The window":"창문",
"Sewing notes":"바느질 공책",
"Walk to the sea":"바다로 걸어가기",
"When the sewing is done, she always goes to the water.":"바느질이 끝나면 소녀는 늘 바다로 가요.",
"She has been up all night. The skirt is almost finished.":"밤을 꼬박 새웠어요. 치마가 거의 다 됐네요.",
"The Frozen Film.":"얼어붙은 필름.",
"Found in the ice, in black and white. Then she took a step.":"얼음 속에서 나온 흑백 필름. 그런데 소녀가 한 걸음 내디뎠어요.",
"The screen":"영사막",
"Projector":"영사기",
"Loose reels":"흩어진 필름",
"Play the lost reel":"잃어버린 필름 틀기",
"Watch the color arrive. The big screen is playing it too.":"색이 물드는 순간을 보세요. 큰 화면에서도 나오고 있어요.",
"One seat is always kept for a shark.":"한 자리는 언제나 상어를 위해 비워 둬요.",
"Someone Is Watching.":"누군가 보고 있다.",
"Twelve screens. Two very large smiles.":"화면 열두 개. 아주 커다란 미소 둘.",
"Shark wall":"상어 화면",
"Console":"조종대",
"The camera":"카메라",
"City cam":"도시 카메라",
"City cam. He was told to act natural.":"도시 카메라. 자연스럽게 있으라고 했는데 말이죠.",
"Igloo cam":"이글루 카메라",
"Igloo cam. She lets them off the chain.":"이글루 카메라. 소녀가 상어들을 풀어 줘요.",
"Meokbit never blinks. Eunbit pretends not to look.":"먹빛이는 눈 한 번 안 깜빡여요. 은빛이는 안 보는 척하고요.",
"Between Sleep & Waking.":"잠과 깨어남 사이.",
"A hundred years apart, by the look of it.":"둘 사이에 백 년은 흐른 것 같아요.",
"Asleep":"잠든 소녀",
"Awake":"깨어난 소녀",
"Hourglass":"모래시계",
"Wake her":"소녀 깨우기",
"The first thing she saw was a very small shark.":"눈을 뜨자마자 본 것은 아주 작은 상어였어요.",
"Turn her in 360°":"360°로 돌려 보기",
"She kept the flowers the whole time.":"소녀는 내내 꽃을 쥐고 있었어요.",
"The Shark Lab.":"상어 연구소.",
"Nothing here is useful. Everything here is fun.":"쓸모 있는 건 하나도 없어요. 재미없는 것도 하나도 없고요.",
"Orbit":"궤도",
"Glowing tubes":"빛나는 유리관",
"Game machine":"오락기",
"Two games run on this machine. Neither has ever been tested by an adult.":"이 오락기에는 게임이 두 개 있어요. 어른이 해 본 적은 없답니다.",
"Do Not Open.":"열지 마시오.",
"Something inside just moved.":"방금 안에서 뭔가 움직였어요.",
"The drawer":"서랍",
"Keyhole":"열쇠 구멍",
"The light":"불빛",
"Knock, knock":"똑똑",
"Tiny sharks. They have been giggling in there all day.":"꼬마 상어들이네요. 하루 종일 저 안에서 키득거렸어요.",
"Go on. Knock first. It is only polite.":"자, 노크부터 하세요. 그게 예의니까요.",
"Drag to look around.":"끌어서 둘러보세요.",
"ICE PASSAGE / 00":"얼음 길 / 00",
"01 / THE FROZEN LAND":"01 / 얼어붙은 땅",
"Swipe up to walk":"위로 밀면 걸어가요",
"sideways to look":"옆으로 밀면 둘러봐요",
"Walk closer":"가까이 가기",
"Auto walk":"저절로 걷기",
"Start over":"처음부터",
"SNOWFIELD":"눈밭",
"MEMORY":"기억",
"This browser cannot run WebGL.":"이 브라우저에서는 3D를 볼 수 없어요.",
"Please open it in Chrome.":"크롬으로 열어 주세요.",
"A house":"얼음으로",
"of ice.":"지은 집.",
"Built one block at a time.":"한 장 한 장 쌓아 올렸어요.",
"Go to the door":"문 앞으로",
"On the":"문턱에",
"threshold.":"서서.",
"Warm light behind a cold wall.":"차가운 벽 너머로 따뜻한 불빛이 보여요.",
"Go inside":"안으로 들어가기",
"at last.":"왔어요.",
"Every path in the snow leads here.":"눈밭의 모든 길은 여기로 이어져요.",
"HOME":"집",
"HANBOK 360":"한복 360",
"PLAYROOM":"놀이방",
"GARDEN":"정원",
"UNDER THE ICE":"얼음 아래",
"BEYOND":"얼음 너머",
"IGLOO":"이글루",
"MUSIC":"음악",
"WINDOW":"창문",
"DIARY":"공책",
"CLOCK":"시계",
"SCREEN":"영사막",
"PROJECTOR":"영사기",
"REELS":"필름",
"SHARK WALL":"상어 화면",
"CONSOLE":"조종대",
"CAMERA":"카메라",
"ASLEEP":"잠든 소녀",
"AWAKE":"깨어난 소녀",
"HOURGLASS":"모래시계",
"ORBIT":"궤도",
"TUBES":"유리관",
"MACHINE":"오락기",
"DRAWER":"서랍",
"KEYHOLE":"열쇠 구멍",
"LIGHT":"불빛",
"COVER":"첫 화면",
"Follow the light. The sharks know the way.":"빛을 따라가요. 길은 상어들이 알아요.",
"Prisoner? Who, me? 037 has left the building.":"죄수라니, 제가요? 037, 방금 건물을 떠났습니다.",
"A fine black hat and a very hungry dog.":"근사한 검은 갓 하나와 몹시 배고픈 강아지.",
"Ten":"열 개의",
"Ten doors to try.":"열 개의 문이 기다려요.",
"Ice Run":"아이스 런",
"Save Cub in 30 seconds.":"30초 안에 꾸벅이를 구해 주세요.",
"02 / THE ICE HOUSE":"02 / 얼음집",
"03 / THE THRESHOLD":"03 / 문턱",
"04 / THE MEMORY":"04 / 기억"
};

const norm=s=>s.replace(/[\s\u00a0]+/g,' ').trim().replace(/[\u2019]/g,"'");
const has=k=>Object.prototype.hasOwnProperty.call(T,k);
const memo=new Map(),back=new Map();
for(const k in T)if(!back.has(T[k]))back.set(T[k],k);
function look(k){
 if(has(k))return T[k];
 let m;
 if(m=k.match(/^(.+) Drag to look around\.$/))return look(m[1])&&look(m[1])+' 끌어서 둘러보세요.';
 if(m=k.match(/^Now singing: (.+)$/))return '지금 부르는 노래: '+(look(m[1])||m[1]);
 if(m=k.match(/^(.+), (play|walk here)$/)){const a=look(m[1])||m[1];return a+(m[2]==='play'?', 재생':', 여기로 걸어가기')}
 if(m=k.match(/^(Play|Open|Next song|Previous song|Watch) (.+)$/)){const a=look(m[2])||m[2];return {Play:a+' 재생',Open:a+' 열기',Watch:a+' 보기','Next song':'다음 노래 '+a,'Previous song':'이전 노래 '+a}[m[1]]}
 if(m=k.match(/^(.+) on YouTube$/))return '유튜브에서 '+(look(m[1])||m[1])+' 보기';
 if(m=k.match(/^(.+) (select|Open case|Close case|Play|Pause)$/)){const a=look(m[1])||m[1];return a+({select:' 고르기'}[m[2]]||', '+T[m[2]])}
 if(m=k.match(/^THE SEVEN WORLDS \/ (\d+)$/))return '일곱 개의 세상 / '+m[1];
 if((m=k.match(/^HANBOK \/ (.+)$/))&&has(m[1]))return 'HANBOK / '+T[m[1]];
 if(m=k.match(/^(.+) in a new tab$/))return (look(m[1])||m[1])+' (새 창)';
 if(m=k.match(/^Shelf (\d+)$/))return '음반장 '+m[1];
 if(m=k.match(/^(West Lane|East Lane) (.+)$/))return T[m[1]]+' '+m[2];
 if(m=k.match(/^Lighting the lamps (.+)$/))return T['Lighting the lamps']+' '+m[1];
 if(/ · /.test(k)){let hit=0;const r=k.split(' · ').map(x=>{const y=look(x.trim());if(y){hit=1;return y}return x});return hit?r.join(' · '):''}
 return ''
}
function tr(s){
 if(!s||!/[A-Za-z]{2}/.test(s))return '';
 if(memo.has(s))return memo.get(s);
 const k=norm(s),v=k.length<600?look(k):'';
 const out=v&&v!==k?s.match(/^[\s\u00a0]*/)[0]+v+s.match(/[\s\u00a0]*$/)[0]:'';
 if(memo.size>3000)memo.clear();
 memo.set(s,out);return out
}
window.hwsText=s=>ko&&tr(String(s))||s;

const css=document.createElement('style');
css.textContent='html[lang=ko] body{word-break:keep-all}html[lang=ko] :is(h1,h2,h3){letter-spacing:-.045em;line-height:1.16}html[lang=ko] .eyebrow{letter-spacing:.06em}';
(document.head||root).append(css);

/* 사이트의 원래 프로그램이 글자를 다시 읽을 때는 영어 원문을 돌려준다 */
const was=new WeakMap(),had=new WeakMap(),desc=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
const origin=n=>{const o=was.get(n);return o&&o[1]===n.data?o[0]:null};
Object.defineProperty(Node.prototype,'textContent',{configurable:true,enumerable:desc.enumerable,set:desc.set,get(){
 const t=this.nodeType===3?this:this.nodeType===1&&this.childNodes.length===1&&this.firstChild.nodeType===3?this.firstChild:null;
 if(t){const o=origin(t);if(o!==null)return o}
 return desc.get.call(this)
}});
const skip=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/,attrs=['aria-label','title','alt','placeholder'];
function text(n){
 const p=n.parentNode;if(!p||skip.test(p.nodeName))return;
 const o=origin(n);
 if(!ko){const b=o!==null?o:back.get(n.data.trim());if(b!==undefined&&!p.closest('#lang70')){was.delete(n);n.data=b}return}
 if(o!==null)return;
 let v=tr(n.data);
 if(norm(n.data)==='Home'&&p.id==='title')v='드디어';
 if(v){was.set(n,[n.data,v]);n.data=v}
}
function mark(e){
 const m=had.get(e)||{};
 for(const a of attrs){
  const s=e.getAttribute(a);if(!s)continue;
  if(!ko){const b=m[a]&&m[a][1]===s?m[a][0]:back.get(s);delete m[a];if(b)e.setAttribute(a,b);continue}
  if(m[a]&&m[a][1]===s)continue;
  const v=tr(s);if(v){m[a]=[s,v];had.set(e,m);e.setAttribute(a,v)}
 }
}
function walk(n){
 if(n.nodeType===3)return text(n);
 if(n.nodeType!==1||skip.test(n.nodeName))return;
 mark(n);
 const w=document.createTreeWalker(n,5);
 while(w.nextNode()){const c=w.currentNode;c.nodeType===3?text(c):mark(c)}
}
const eye=new MutationObserver(list=>{for(const m of list){
 if(m.type==='childList')m.addedNodes.forEach(walk);
 else if(m.type==='characterData')text(m.target);
 else mark(m.target)
}});
const HOME_GAME='maru-037-ice-run.appreciativeberyl16.chatgpt.site';
/* 다른 주소에 있는 게임에도 고른 언어를 알려 준다 */
function links(){document.querySelectorAll('a[href*="'+HOME_GAME+'"]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',lang);if(a.href!==u.href)a.href=u.href})}
function apply(){
 root.lang=lang;window.HWS_LANG=lang;
 if(ko)eye.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
 else{eye.takeRecords();eye.disconnect()}
 walk(root)
}
if(ko)apply();
document.addEventListener('click',links,true);
document.addEventListener('DOMContentLoaded',links);

/* 첫 화면 소개 문장 아래의 한국어 / English 단추 · 화면은 그대로 두고 글자만 바꾼다 */
document.addEventListener('DOMContentLoaded',()=>{
 const p=document.querySelector('#cover .cover-copy p');if(!p)return;
 const st=document.createElement('style');
 st.textContent='#lang70{display:inline-flex;margin-top:14px;padding:3px;border-radius:999px;background:#ffffff8c;border:1px solid #14333c2e;pointer-events:auto;position:relative;z-index:3}#lang70 button{min-width:84px;height:38px;padding:0 14px;border:0;border-radius:999px;background:none;color:#14333c;font:700 14.5px system-ui,sans-serif;letter-spacing:0;cursor:pointer}#lang70 button[aria-pressed=true]{background:#14333c;color:#f3f9fb}';
 document.head.append(st);
 const box=document.createElement('div');box.id='lang70';box.setAttribute('role','group');box.setAttribute('aria-label','English / 한국어');
 const show=()=>[...box.children].forEach(b=>b.setAttribute('aria-pressed',String(b.lang===lang)));
 for(const [k,t] of [['en','English'],['ko','한국어']]){
  const b=document.createElement('button');b.type='button';b.lang=k;b.textContent=t;
  b.onclick=e=>{
   e.stopPropagation();if(k===lang)return;
   lang=k;ko=k==='ko';
   try{sessionStorage.setItem(KEY,k)}catch{}
   try{const u=new URL(location.href);u.searchParams.set('lang',k);u.hash='';history.replaceState(history.state,'',u)}catch{}
   apply();links();show()
  };
  box.append(b)
 }
 show();p.after(box)
})
})();
