(()=>{
'use strict';
const $=s=>document.querySelector(s), page=$('#page'), mast=$('#mast'), modal=$('#modal');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const copy=[...a];for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy};
const shapes={
  note:'<path d="M9 18V6l11-3v12M9 10l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 4.7c0-1.5 1.6-2.3 2.9-1.6l12 7.3a1.9 1.9 0 010 3.2l-12 7.3A1.9 1.9 0 016 19.3z"/>',
  games:'<path d="M8.5 5h7c4.4 0 5.4 5.2 6.2 10 .8 4.8-2.3 6.3-5.2 3L15 16.5H9L7.5 18c-2.9 3.3-6 1.8-5.2-3C3.1 10.2 4.1 5 8.5 5Z"/><path d="M6 11h4m-2-2v4m7-1.5v.1m2.7-2.1v.1"/>',
  book:'<path d="M12 6c-4-2-7-2-10-1v14c3-1 6-1 10 1 4-2 7-2 10-1V5c-3-1-6-1-10 1v14"/>',
  chart:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 16v-4m4 4V8m4 8v-6"/>',
  sound:'<path d="M3 9v6h4l5 4V5L7 9zm13-.8q3.3 3.8 0 7.6m3-10.6q6 6.8 0 13.6"/>',
  mute:'<path d="M3 9v6h4l5 4V5L7 9zm13.5.3 5 5m0-5-5 5"/>',
  full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  small:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
  help:'<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3.1 3.1 0 116 1c-.5 1.7-3 1.7-3 4m0 2.7v.1"/>',
  dice:'<g transform="rotate(-13 12 12)"><rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M8 8h.1m7.9 0h.1M12 12h.1M8 16h.1m7.9 0h.1"/></g>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
  pen:'<path d="M4 16 16 4c3-3 7 1 4 4L8 20l-5 1zm10-10 4 4M13 21h8"/>',
  ear:'<path d="M3 15v-3a9 9 0 0118 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',
  flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
  cup:'<path d="M6.5 3h11v5c0 9-11 9-11 0zM12 15v5m-5 1h10M6 5H2q0 7 6 7m10-7h4q0 7-6 7"/>',
  heart:'<path d="M12 20.7 3.8 13C-2 6.6 6 .2 12 6.3 18 .2 26 6.6 20.2 13z"/>',
  star:'<path d="m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7L12 18l-6.3 3.4 1.2-7-5.1-5 7.1-1Z"/>',
  user:'<circle cx="12" cy="7.4" r="4"/><path d="M4.7 21v-2c0-6.7 14.6-6.7 14.6 0v2"/>',
  users:'<circle cx="9" cy="8" r="3.7"/><path d="M2 20v-1c0-6.7 14-6.7 14 0v1m0-16c4 0 5 6 1 7m1 3q4 1 4 6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  tick:'<path d="m4 12 5 5L20 6"/>',
  add:'<path d="M5 12h14M12 5v14"/>',
  again:'<path d="M3 4v6h6M3.3 10a9 9 0 1 1 1.6 8"/>',
  save:'<path d="M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5"/>',
  card:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M7 2h10M8 11h8m-8 5h5"/>',
  home:'<path d="M3 10 12 3l9 7v10H15v-6H9v6H3z"/>',
  gear:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>'
};
const icon=(id,size=21)=>`<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true">${shapes[id]}</svg>`;
const cmd=(name,text,cls='',value='',other='')=>`<button type="button" class="${cls}" data-do="${name}" data-value="${esc(value)}" ${other}>${text}</button>`;
const round=(name,i,label,value='')=>cmd(name,icon(i),'circle',value,`aria-label="${label}" title="${label}"`);
const categories=[['grid','全部游戏'],['pen','拼写练习'],['ear','听说训练'],['flag','趣味闯关'],['cup','多人对战'],['book','语法专项'],['heart','我的收藏']];
const games=[
 ['balloon','听音热气球',2,'三种空岛任务。听调度指令装货、听英文线索认词，或按顺序投递两到三张词牌。','单人 / 双人'],
 ['cafe','小熊点餐厅',2,'听小熊用英语点餐，按顺序选择两到三份食物。核对托盘，再点上菜。'],
 ['reef','海豚会话湾',2,'听海豚用英语提问，选出最合适的英语回答，再听一遍完整回应。'],
 ['beat','节拍双人赛',4,'听英语，在节拍倒数后抢认单词。支持双人同屏和键盘。','双人'],
 ['spell','拼词积木',1,'听发音拖字母搭单词，找出混入的积木。遇到错位挑战时，交换积木修好单词。'],
 ['buzz','英文抢答赛',4,'先听英文谜语，再按铃猜单词。支持 2 至 4 队。','2–4 队'],
 ['race','海岸极速赛',3,'实时驾驶，左右拖动转向，收集听到的英文单词和金币。'],
 ['potion','星光药水铺',3,'记住星星瓶的位置，听英文配方选瓶。连续两轮独立调配成功，解锁双瓶配方。'],
 ['match','单词消消乐',1,'翻找互相对应的英文和中文卡片，依次点选配对，把它们全部消除。'],
 ['mic','单词小歌手',2,'跟着节拍读唱单词，也可开启麦克风观察音量变化。由老师或同学判断读音。'],
 ['duel','双人拼写竞赛',4,'两队同听一词，滑过字母连拼或拖到拼写框。先拼对得 12 分，随后拼对得 10 分，拼完还能送提示帮队友。','双人'],
 ['wheel','字母大转盘',1,'用手拨动转盘或等它自动转动。听字母，找出以它开头的词。转盘优先使用所选词库，缺少的字母用例词补充。'],
 ['garden','花园培育师',1,'根据中文补全单词，为种子浇水。看一看，这一轮能开出几朵花？'],
 ['chase','小镇捉迷藏',3,'记住单词和房子的位置，再根据提示找到藏起来的小怪兽。'],
 ['train','句子小火车',5,'听整句拖车厢排队，交换错位车厢，拼出完整句子让小火车发车。'],
 ['claw','单词抓抓机',3,'听单词、猜英文谜语，挑战记忆抓取。左右拖动机械爪，往下拉再松手，也可点选玩偶后按抓取键。'],
 ['dict','听音写单词',2,'听英语发音，用键盘或屏幕字母拼写。设备没有英语语音时，可以查看提示。'],
 ['quick','闪电快答',3,'在倒计时结束前选出正确词义。可选择不限时模式，连答连对有奖励。'],
 ['bingo','单词五子棋',4,'先选落子位置，补齐英文单词缺少的字母，先连成五子获胜。','双人'],
 ['tic-tac-toe','Tic Tac Toe',4,'双人轮流翻牌，听音或看卡选词。选对才落子，先连成三格获胜。','双人'],
 ['fruit','缤纷果园',3,'听小伙伴的英文订单，按顺序拖动或点摘水果，装满果篮。'],
 ['meteor','流星捕手',3,'听音后划过字母星星，连出单词航线。也能点选或敲键盘拼写。'],
 ['castle','空岛夺旗赛',4,'拼对单词可占领地图。用护盾守住领地，或抢先连成四格。','双队'],
 ['link','英汉连连看',1,'从英文词卡连到相应的中文释义，点击或拖动都可以。'],
 ['speak','句子广播站',2,'听例句，遮住关键词再复述。可以在本机录音回听，读完请老师或同伴评分。'],
 ['tense','时态时光机',5,'找到句子的时间线索，选出合适的动词形式，读一读每题的时态解析。'],
 ['board','环岛大冒险',4,'拖动英文词牌，推进队伍航路。每队可选择时机使用加分卡。','双队'],
 ['phonics','听音拼读屋',2,'听单词，再根据字母组合，选出空格里缺少的部分。'],
 ['verbs','动词跨栏赛',5,'依次挑战过去式、过去分词和现在分词。选对动词形式，帮助小选手越过栏杆。'],
 ['pick','幸运抽背',2,'设置学号范围，随机翻出词卡。回答后翻面核对，标记掌握情况。','全班'],
 ['scramble','记忆拼写赛',1,'仔细观察短暂出现的单词，记住拼写，再补全消失的字母。']
].map(([id,name,cat,info,mode='单人'])=>({id,name,cat,info,mode}));
const hatch=window.IsleHatch;
const byId=id=>id==='hatch'?{id,name:'云岛孵化记',cat:3}:games.find(g=>g.id===id);
const requestedGame=$('meta[name="wordisle-game"]')?.content;
const sharedGame=byId(requestedGame)?.id;
function gameLink(id){
 if(sharedGame===id)return location.href.split(/[?#]/,1)[0];
 const token=window.IsleSharePaths?.[id];
 return token&&/^https?:$/.test(window.location?.protocol)?new URL(`play/${token}/`,document.baseURI).href:'';
}
function openGamePage(id){
 const url=gameLink(id);
 if(url&&!sharedGame){location.assign(url);return}
 config(id)
}
const cover=id=>id==='hatch'?'art/archipelago.webp':id==='tic-tac-toe'?'art/tic-tac-toe-garden.webp':`art/${id}.webp`;
const defaults={voiceURI:'',balloonPlayers:1,balloonSeconds:0,balloonRounds:3,deck:'animals',rounds:5,sound:true,autoRead:true,music:true,musicLevel:40,effects:75,rate:.94,favs:[],custom:[],records:[],wrong:[]};
let state={...defaults},memory=false;
try{const raw=localStorage.getItem('wordisle.v1');if(raw)Object.assign(state,JSON.parse(raw))}catch{memory=true}
// Older copies silently kept a global mute across lessons. Reset it once on
// upgrade, then respect the teacher's explicit choice in this version.
if(state.readingPrefs!==1||typeof state.autoRead!=='boolean'){
 state.autoRead=true;
 state.readingPrefs=1
}
if(state.rate===.88||![.78,.94,1.06].includes(state.rate))state.rate=.94;
const save=()=>{try{localStorage.setItem('wordisle.v1',JSON.stringify(state))}catch{memory=true;toast('浏览器存储不可用，请导出需要保留的内容')}};
const topicDecks=()=>[...state.custom,...DECKS];
const decks=()=>[...topicDecks(),...window.IsleCurriculum,...window.IsleBookDecks];
const deck=(id=state.deck)=>decks().find(x=>x.id===id)||DECKS[0];
const bookQuestions=d=>window.IsleGradeQuestions.filter(q=>q.grade===d.grade&&(!d.semester||!q.semester||q.semester===d.semester));
const courseWords=d=>{
 const selected=state.courseSelections?.[d.id];
 const words=Array.isArray(selected)?d.words.filter(w=>selected.includes(w.en)):d.words;
 return words.length>=4?words:d.words;
};
let tab='lobby',cat=0,search='',active=null,lastScroll=0,toastId,session=null;
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(message){
 const el=$('#notice');el.textContent=message;el.classList.add('on');clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove('on'),2750)
}

const music=window.IsleMusic,voice=window.IsleVoice;
const tunes={hatch:'海湾漫步',beat:'鼓手派对',duel:'鼓手派对',race:'极速晴空',quick:'极速晴空',chase:'极速晴空',verbs:'极速晴空',board:'海湾漫步',bingo:'海湾漫步',castle:'扬帆起航',meteor:'扬帆起航',buzz:'扬帆起航'};
const chime=(notes,duration)=>music.tone(notes,duration);
const say=text=>voice.speak(text,state,true);
const read=text=>voice.speak(text,state);
const featured=['balloon','tic-tac-toe','duel','fruit','meteor','spell','train','board','race'];
const arenas={race:'circuit',duel:'orbit',board:'archipelago',castle:'citadel',beat:'orbit'};
const english={balloon:'Balloon Delivery',race:'Coastal Circuit',duel:'Spelling Sprint',board:'Treasure Voyage',castle:'Sky Citadel',beat:'Beat Battle',bingo:'Five in a Row',buzz:'Quiz Buzz'};
const scenery={balloon:'art/balloon.webp',circuit:'art/race.webp',orbit:'art/duel.webp',archipelago:'art/board.webp',citadel:'art/castle.webp','tic-tac-toe':cover('tic-tac-toe')};
function applyMix(){
 music.setEffects(state.sound?state.effects/100:0);
 music.setMusic(state.music?state.musicLevel/100:0)
}
applyMix();
const toolsBar=()=>`<div class="top-tools">${round('sound',state.sound||state.autoRead||state.music?'sound':'mute','声音设置')}${round('full',document.fullscreenElement?'small':'full',document.fullscreenElement?'退出全屏':'全屏显示')}${round('help','help','使用帮助')}</div>`;
let previewSong=false,missingNotified=false;
const soundToggle=(key,label)=>cmd('toggleMix','<i></i>','mix-toggle',key,`role="switch" aria-checked="${state[key]}" aria-label="${label}"`);
const autoChoice=()=>cmd('toggleMix',icon('ear',19)+'<strong>每题自动朗读</strong><span class="auto-state"></span><span class="mix-toggle"><i></i></span>','auto-choice','autoRead',`role="switch" aria-checked="${state.autoRead}" aria-label="每题自动朗读"`);
function syncReading(){
 const off=$('#autoReadOff');
 if(off)off.hidden=state.autoRead;
 modal.querySelector('[data-value="autoRead"]')?.setAttribute('aria-checked',String(state.autoRead))
}
function syncVoices(){
 const select=$('#usVoice'), hint=$('#ttsVoiceHint');
 if(!select||!hint)return;
 const builtIn=voice.hasPack();
 const options=builtIn?[voice.packVoice,...voice.available()]:voice.available();
 const natural=options.some(voice.quality);
 select.disabled=options.length===0;
 const automatic=builtIn?'自动选择 · 内置配音优先':!options.length?'未检测到美式英语声线':natural?'自动选择 · 优先自然语音':'自动选择 · 现有美式声线';
 const markup='<option value="">'+automatic+'</option>'+options.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)}${voice.quality(v)?' · 自然语音':''}${v===voice.packVoice?' · 离线可用':v.localService?' · 本机':''}</option>`).join('');
 if(select.innerHTML!==markup)select.innerHTML=markup;
 select.value=options.some(v=>v.voiceURI===state.voiceURI)?state.voiceURI:'';
 hint.textContent=builtIn?'内置配音断网也能用。没有配音的内容会尝试用设备的美式声线。':!options.length?'当前浏览器没有提供美式声线。请用 Edge 或 Chrome 打开，确认系统有英语（美国）语音后再试。':natural?'选一条声线试听完整句子。':'此浏览器只提供普通美式声线，试听可比较发音。';
}
window.speechSynthesis?.addEventListener?.('voiceschanged',syncVoices);
function soundPanel(){
 const volume=(key,name)=>`<label class="mix-range"><input type="range" min="0" max="100" step="5" aria-label="${name}" data-level="${key}" value="${state[key]}"><output>${state[key]}%</output></label>`;
 openBox('声音设置',`<div class="mixer">
  <div class="mix-group"><div class="mix-line">${icon('ear')}<strong>自动英语读题</strong>${soundToggle('autoRead','自动英语读题')}</div>
   <div class="segments">${[[.78,'慢速'],[.94,'标准'],[1.06,'稍快']].map(([n,t])=>cmd('rate',t,'',n,`aria-pressed="${n===state.rate}"`)).join('')}</div>
   <label class="field mix-voice">美式英语声线<div class="select"><select id="usVoice" aria-label="美式英语声线" aria-describedby="ttsVoiceHint"></select>${icon('down')}</div></label>
   <p id="ttsVoiceHint" class="hint" aria-live="polite"></p>
   <div class="mix-audition">${cmd('testVoice',icon('sound',17)+'试听英语','tone-link')}<span id="ttsStatus" role="status"></span></div>
  </div>
  <div class="mix-group"><div class="mix-line">${icon('star')}<strong>答题音效</strong>${cmd('testFx','试听','tone-link')}${soundToggle('sound','答题音效')}</div>${volume('effects','音效音量')}</div>
  <div class="mix-group"><div class="mix-line">${icon('note')}<strong>竞技背景音乐</strong>${cmd('testMusic',previewSong?'停止试听':'试听','tone-link')}${soundToggle('music','竞技背景音乐')}</div>
  ${volume('musicLevel','音乐音量')}<p>${tunes[active?.id]?'本局配乐《'+tunes[active.id]+'》':'11 款竞技游戏配有 4 首原创音乐'}，读题时自动调低音量。</p></div>
  ${cmd('close','完成','primary big')}
 </div>`,'sound-panel');syncVoices();
 // Some browsers populate voices after the first getVoices call.
 for(const delay of [350,1000,2400])setTimeout(()=>{if(modal.open&&$('#usVoice')?.disabled)syncVoices()},delay);
}
function stopPreview(){
 if(!previewSong)return;
 previewSong=false;music.stop();
 if(active&&session&&!session.closed)music.start(active.id)
}
modal.addEventListener('close',()=>{
 if(modal.open)return;
 stopPreview();music.pause(false);
 if(modal.classList.contains('sound-panel')){
  voice.stop();
  const s=session;
  if(s?.resumeReading){
   s.resumeReading=false;
   if(state.autoRead&&!s.closed&&s.heard&&!s.pending)s.narrate(s.heard)
  }
 }
 session?.syncLesson?.()
});
modal.addEventListener('input',e=>{
 const k=e.target.dataset.level;if(!k)return;
 const on=k==='effects'?'sound':'music';
 state[k]=e.target.valueAsNumber;state[on]=state[k]>0;
 if(on==='music'&&!state.music&&previewSong){stopPreview();music.pause(true);modal.querySelector('[data-do="testMusic"]').textContent='试听'}
 e.target.nextElementSibling.value=state[k]+'%';
 modal.querySelector(`[data-value="${on}"]`)?.setAttribute('aria-checked',String(state[on]));
 applyMix();toggleTools();save()
});
modal.addEventListener('change',e=>{
 if(e.target.dataset.level==='effects')music.correct(2);
 if(e.target.id==='usVoice'){state.voiceURI=e.target.value;save();say('Ready? First, pick up the kite. Then, bring it to the balloon.')}
});
document.addEventListener('isle-voice',e=>{
 const {status}=e.detail, indicator=$('#ttsStatus'),talk=['speaking','loading'].includes(status);
 mast.classList.toggle('talking',talk);
 if(indicator&&modal.open)indicator.textContent=({speaking:'正在播放英文示范',loading:'正在准备语音…',done:e.detail.voice?"试听完成 · "+e.detail.voice:"试听完成",missing:'这次语音未能播放，可以切换到「内置美式配音」再试听。',cancel:'已停止'})[status];
 if(status==='missing'&&!modal.open&&!missingNotified){missingNotified=true;toast('这次语音未能播放，可以重试或在声音设置中试听。')}
});
function mixAction(action,v,b){
 music.unlock();
 if(action==='sound'){soundPanel();return}
 if(action==='testVoice'){syncVoices();say('Hey, ready to fly? First, pick up the kite. Then, bring it to the balloon.');return}
 if(action==='rate'){
  state.rate=+v;
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));save();
  say('Welcome to Word Island!');return
 }
 if(action==='testMusic'&&previewSong){stopPreview();music.pause(true);b.textContent='试听';return}
 const key=action==='testMusic'?'music':action==='testFx'?'sound':v;
 state[key]=action==='toggleMix'?!state[key]:true;
 if(state[key]&&key==='music'&&!state.musicLevel)state.musicLevel=40;
 if(state[key]&&key==='sound'&&!state.effects)state.effects=75;
 if(key==='autoRead'){
  if(!state.autoRead)voice.stop();
  if(session&&modal.classList.contains('sound-panel'))session.resumeReading=state.autoRead;
  syncReading()
 }
 if(!state.music&&previewSong){stopPreview();music.pause(true);modal.querySelector('[data-do="testMusic"]').textContent='试听'}
 save();applyMix();toggleTools();
 modal.querySelector(`[data-value="${key}"]`)?.setAttribute('aria-checked',String(state[key]));
 modal.querySelectorAll('[data-level]').forEach(r=>{r.value=state[r.dataset.level];r.nextElementSibling.value=r.value+'%'});
 if(key==='sound'&&state.sound)music.correct(3);
 if(action==='testMusic'){
  previewSong=true;music.pause(false);music.start(tunes[active?.id]?active.id:'beat');b.textContent='停止试听'
 }
}
function promptVoice(s,text,block=true){
 if(text)s.heard=s.question=text;
 if(s.closed||!state.autoRead)return Promise.resolve(false);
 const serial=s.readId=(s.readId||0)+1,arena=$('#arena');
 if(block){
  s.reading=true;arena.inert=true;
  $('#voiceCue').hidden=false;
 }
 return s.narrate(text).finally(()=>{
  if(s.closed||serial!==s.readId)return;
  arena.inert=false;s.reading=false;
  $('#voiceCue').hidden=true
 })
}
function header(){
 mast.innerHTML=`<div class="wrap top">${cmd('go',`<img src="art/logo.webp" alt=""><b>单词奇遇岛</b>`,'brand','lobby')}<nav aria-label="主导航">${[['lobby','games','游戏大厅'],['library','book','我的词库'],['history','chart','课堂记录']].map(([id,i,t])=>cmd('go',icon(i,22)+t,tab===id?'nav-on':'',id,tab===id?'aria-current="page"':'')).join('')}</nav>${toolsBar()}</div>`
}
function show(which='lobby',restore=false){
 if(sharedGame){showShared();return}
 modal.close();cleanup();tab=which;active=null;document.body.classList.remove('playing');
 header();page.className='wrap';document.title='单词奇遇岛 · '+({lobby:'英语课堂游戏乐园',library:'我的词库',history:'课堂记录'}[which]);
 if(which==='lobby')lobby();else if(which==='library')library();else historyView();
 window.scrollTo(0,restore?lastScroll:0)
}
function showShared(){
 modal.close();cleanup();active=null;document.body.classList.remove('playing');
 const game=byId(sharedGame);
 page.className='wrap';
 document.title=game.name+' · 单词奇遇岛';
 mast.innerHTML=`<div class="wrap top"><div class="brand"><img src="art/logo.webp" alt=""><b>单词奇遇岛</b></div>${toolsBar()}</div>`;
 page.innerHTML=`<section class="empty shared-game"><img src="${cover(game.id)}" alt=""><h1>${esc(game.name)}</h1><p>${esc(game.info||'听词、翻牌和寻找彩蛋。')}</p><div class="actions">${cmd('config',icon('play',20)+'选择词库并开局','primary',game.id)}${cmd('copyGame','复制游戏链接','soft',game.id)}</div></section>`;
 window.scrollTo(0,0)
}
function lobby(){
 page.innerHTML=`<section class="hero" aria-label="英语课堂游戏乐园">
 <img src="art/sky.webp" class="sky" alt="">
 <div class="stardust" aria-hidden="true">${Array.from({length:13},(_,i)=>`<i style="left:${4+((17*i)%94)}%;top:${10+((37*i)%79)}%;animation-delay:${-i*.49}s"></i>`).join('')}</div>
 <div class="hero-copy"><h1><span>英语</span><em>游戏</em><span>乐园</span></h1>
 <p>${games.length} 款英语互动游戏，支持课堂白板同屏。</p>
 <div class="hero-actions">${cmd('random',icon('dice',23)+'随机开玩','gold')}${cmd('switch',icon('book',21)+`<span>${esc(deck().name)}</span>`+icon('down',17),'glass','','title="切换当前词库"')}</div></div>
 ${cmd('hatch',hatch.invite(state.nest,state.nestNext)+icon('play',16),'hatch-invite')}</section>
 <section class="filter"><div class="pills" role="group" aria-label="游戏类型">${categories.map(([i,t],index)=>cmd('category',icon(i,19)+t,'pill',index)).join('')}</div>
 <label class="search">${icon('search',20)}<input aria-label="搜索游戏" type="search" placeholder="搜索游戏" maxlength="32" value="${esc(search)}"></label></section>
 <h2 class="lobby-heading">游戏大厅 <small id="gameCount">${games.length} 款游戏</small></h2><section class="cards" aria-label="游戏列表"></section>`;
 $('.search input').oninput=e=>{search=e.target.value;cards()};cards();
 if(motion()&&matchMedia('(hover:hover)').matches){const hero=$('.hero');hero.onpointermove=e=>{let r=hero.getBoundingClientRect();hero.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*10+'px');hero.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*6+'px')};hero.onpointerleave=()=>{hero.style.removeProperty('--x');hero.style.removeProperty('--y')}}
}
const filtered=()=>games.filter(g=>(!cat||cat===g.cat||(cat===6&&state.favs.includes(g.id)))&&[g.name,g.info,g.mode,categories[g.cat][1]].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
function cards(){
 document.querySelectorAll('.pill').forEach((b,i)=>b.setAttribute('aria-pressed',String(cat===i)));
 const list=filtered().sort((a,b)=>(featured.includes(a.id)?featured.indexOf(a.id):99)-(featured.includes(b.id)?featured.indexOf(b.id):99));
 $("#gameCount").textContent=list.length+" 款游戏";
 $('.cards').innerHTML=list.map(({name,id,cat,mode},idx)=>`<article class="tile" style="--delay:${Math.min(idx,7)*32}ms">
  ${cmd('config',`<div class="cover">${featured.includes(id)?`<span class="fresh-game">${icon('games',15)} 白板推荐</span>`:''}<img src="${cover(id)}" alt="" ${idx>7?'loading="lazy"':''}></div><div class="tile-desc"><div><h2>${name}</h2><div class="meta">${icon(mode==='单人'?'user':'users',16)}${mode}<i></i>${categories[cat][1]}</div></div><span class="play-now">${icon('play',20)}</span></div>`,'launch',id)}
  ${favButton(id)}</article>`).join('')||empty(cat===6&&!search?'还没有收藏的游戏':'没有找到匹配的游戏',cat===6&&!search?'点击游戏封面的爱心，就能在这里快速找到它。':'换个名称试试，或查看全部游戏。',cmd('reset','查看全部游戏','primary'))
}
function favButton(id){const on=state.favs.includes(id),label=(on?'取消收藏':'收藏')+byId(id).name;return cmd('fav',icon('heart',19),'fav',id,`aria-label="${label}" title="${label}" aria-pressed="${on}"`)}
function empty(title,info,button){return `<div class="empty"><img src="art/logo.webp" alt=""><h2>${title}</h2><p>${info}</p>${button}</div>`}


function openBox(title,content,cls=''){
 music.pause(true);if(active&&voice.active)voice.stop();modal.className=cls;
 modal.innerHTML=`<div class="box-head"><h2 id="modalname">${esc(title)}</h2>${round('close','close','关闭')}</div>${content}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;session?.syncLesson?.()
}
function chooseDeck(){
 openBox('切换词库',`<div class="actions left">${cmd('textbooks','按教材选词','primary')}${cmd('go',icon('book')+'管理词库','light','library')}</div><h3>主题与自建词库</h3><div class="deck-choices">${topicDecks().map(d=>cmd('selectdeck',`<strong>${esc(d.name)}</strong><small>${d.words.length} 词</small>${d.id===state.deck?icon('tick'):''}`,d.id===state.deck?'chosen':'',d.id)).join('')}</div>`,'wide')
}
let textbookGame='',courseInModal=false,courseSelection;
const editionName=id=>window.IsleEditions.find(e=>e.id===id)?.name;
function courseBrowser(){
 const current=deck();
 courseSelection??={edition:current.edition||'pep',grade:current.grade||3,semester:current.semester||'a'};
 const {edition,semester}=courseSelection;
 const editionBooks=window.IsleBookDecks.filter(d=>d.edition===edition);
 const grades=[...new Set(editionBooks.map(d=>d.grade))];
 const grade=grades.includes(courseSelection.grade)?courseSelection.grade:grades[0];
 courseSelection.grade=grade;
 const books=editionBooks.filter(d=>d.grade===grade&&d.semester===semester);
 const units=books.filter(d=>d.unit),review=books.find(d=>d.reviewBook);
 const filter=(key,label,options)=>`<div class="course-filter"><strong>${label}</strong><div role="group" aria-label="${label}">${options.map(([value,name])=>cmd('courseFilter',esc(name),'course-chip',key+'|'+value,`aria-pressed="${String(courseSelection[key])===String(value)}"`)).join('')}</div></div>`;
 const cards=rows=>`<div class="course-unit-grid">${rows.map(d=>cmd('textbookWords',`<span>${d.unit?'Unit '+d.unit:''}</span><strong>${esc(d.name)}</strong><small>${d.words.length} 词${d.id===state.deck?' · 使用中':''}</small>`,'course-unit',d.id)).join('')}</div>`;
 return `<div class="course-filters">
 ${filter('edition','教材',window.IsleEditions.map(e=>[e.id,e.name]))}
 ${filter('grade','年级',grades.map(n=>[n,n+' 年级']))}
 ${filter('semester','册次',[['a','上册'],['b','下册']])}
 </div>
 <div class="course-book">
 <div><h3>${esc(editionName(edition))} · ${grade} 年级${review.term}</h3><p>${review.words.length} 个词与短语</p></div>
 ${cmd('textbookWords','整册混合练习','primary',review.id)}
 </div>
 ${units.length?`<h4>教材单元</h4>${cards(units)}`:''}
 <h4>${edition==='general'?'课标主题':'主题补充'}</h4>${cards(books.filter(d=>d.topic))}`
}
function textbooks(){
 courseInModal=true;
 openBox('小学英语教材',`<div data-course-browser>${courseBrowser()}</div>`,'wide course-dialog')
}
function filterCourse(button,value){
 const [key,selection]=value.split('|');
 courseSelection[key]=key==='grade'?Number(selection):selection;
 const region=button.closest('[data-course-browser]');
 region.innerHTML=courseBrowser();
 [...region.querySelectorAll('[data-do="courseFilter"]')].find(el=>el.dataset.value===value)?.focus({preventScroll:true})
}
function textbookWords(id){
 const d=deck(id),selected=new Set(courseWords(d).map(w=>w.en));
 openBox(d.name,`<div class="actions left">${cmd('courseBack','返回本册','light')}
 ${cmd('useCourseWords','使用所选词','primary',id)}${d.grade&&!textbookGame&&!sharedGame?cmd('course','练课标知识点','soft',id):''}</div>
 <p class="hint">共 ${d.words.length} 词。可以整组选用，也可以勾选课堂要练的词。每局至少 4 个词。</p><p id="courseError" role="alert"></p>${wordTable(d.words,false,selected)}`,'wide')
}
const fixedNames={tense:'时态例句',verbs:'动词变形',reef:'英语会话',cafe:'餐厅点单'};
const fixed=id=>!!fixedNames[id];
const specialties={
 cafe:[['savory','主食与轻餐'],['sweet','水果与甜点']],
 reef:[['people','个人与家庭'],['school','校园与日常'],['life','出行与生活']],
 tense:[['一般现在时','一般现在时'],['一般过去时','一般过去时'],['现在进行时','现在进行时'],['一般将来时','一般将来时'],['现在完成时','现在完成时'],['过去进行时','过去进行时']],
 verbs:[['irregular','不规则动词'],['regular','规则动词']]
};
function specialtyField(id){
 const choice=state.specialty?.[id]??(id==='tense'&&deck().grade?'grade':'');
 const gradeOptions=id==='tense'?[...new Set(window.IsleGradeQuestions.map(q=>q.grade))].sort((a,b)=>a-b).map(grade=>['grade-'+grade,grade+' 年级课标知识点']):[];
 const options=[['','全部'+fixedNames[id]],...specialties[id],...gradeOptions,...(id==='tense'&&deck().grade?[['grade',deck().grade+' 年级'+(deck().term||'')+'课标知识点']]:[])];
 return `<label class="field">专项词库<div class="select"><select id="specialtyDeck" data-game="${id}">${options.map(([key,label])=>`<option value="${esc(key)}" ${key===choice?'selected':''}>${esc(label)}</option>`).join('')}</select>${icon('down')}</div></label>`
}
const deckOptions=()=>[...new Set([deck(),...topicDecks()])].map(d=>`<option value="${d.id}" ${d.id===state.deck?'selected':''}>${esc(d.name)} · ${courseWords(d).length} 词</option>`).join('');
let rounds=state.rounds;
let rescueWords=[];
function hatchSetup(rescue=[]){
 rescueWords=hatch.eligible(rescue);
 const extra=rescueWords.length?`<p class="hint">本次优先复习 ${rescueWords.slice(0,3).map(w=>esc(w.en)).join(' · ')}，不足 3 个词时从当前词库补齐。</p>`:
 `<div class="nest-source"><label class="select"><select aria-label="探险词库" id="gameDeck">${deckOptions()}</select>${icon('down')}</label>${cmd('textbooks','按教材选词','soft','hatch')}</div>`;
 openBox('云岛孵化记',hatch.album(state.nest,state.nestNext)+extra+
 `<div class="segments nest-players">${[1,2].map(n=>cmd('nestSide',icon(n===1?'user':'users',18)+(n===1?'单人探险':'双人接力'),'',n,`aria-pressed="${n===(state.nestPlayers||1)}"`)).join('')}</div>`+
 autoChoice()+cmd('launchNest',icon('play')+'出发找彩蛋','primary big')+(gameLink('hatch')?cmd('copyGame','复制游戏链接','soft','hatch'):''),'setup nest-setup')
}
function config(id){
 if(id==='hatch')return hatchSetup();
 const g=byId(id);rounds=id==='balloon'?state.balloonRounds:state.rounds;
 const label=['duel','board','castle','beat'].includes(id)?'每方回合数':['match','link'].includes(id)?'配对数量':'本局题数';
 openBox(g.name,`<div class="preview"><img src="${cover(id)}" alt=""><p>${g.info}</p></div>
 ${fixed(id)?specialtyField(id):`<div class="setup-deck"><label class="field">游戏词库<div class="select"><select id="gameDeck">${deckOptions()}</select>${icon('down')}</div></label>${cmd('textbooks',id==='tic-tac-toe'?'选教材和单元':'按教材选词','soft',id)}</div>`}
 ${id==='balloon'?`<div class="setup-pair"><label class="field">游戏模式<div class="select"><select id="balloonPlayers"><option value="1" ${state.balloonPlayers===1?'selected':''}>单人练习</option><option value="2" ${state.balloonPlayers===2?'selected':''}>双人同屏 PK</option></select>${icon('down')}</div></label>
 <label class="field">每轮倒计时<div class="select"><select id="balloonSeconds">${[0,10,15,20].map(n=>`<option value="${n}" ${state.balloonSeconds===n?'selected':''}>${n?n+' 秒':'关闭'}</option>`).join('')}</select>${icon('down')}</div></label></div>`:''}
 ${id==='tic-tac-toe'?`<label class="field">翻牌玩法<div class="select"><select id="ticMode"><option value="listen">听音选词</option><option value="flip" ${['flip','speak'].includes(state.ticMode)?'selected':''}>看词卡选词</option></select>${icon('down')}</div></label>`:id==='bingo'?'<p class="hint">本局不限题数，连成五子或手动结束后结算。</p>':id==='tense'&&deck().grade?'':`<div class="field">${label}<div class="segments">${(id==='balloon'?[3,5,8]:[5,10,15]).map(n=>cmd('rounds',n,'',n,`aria-pressed="${n===rounds}"`)).join('')}</div></div>`}
 ${autoChoice()}${cmd('start',icon('play')+'开始游戏','primary big',id)}${gameLink(id)?cmd('copyGame','复制游戏链接','soft',id):''}`,'setup')
}
const themes=['chase','fruit','dict','wheel','duel','match','verbs','meteor','race','mic','garden','claw'];
function library(){
 page.innerHTML=`<div class="section-head"><div><h1>我的词库</h1><p>当前使用「${esc(deck().name)}」，共选用 ${courseWords(deck()).length} 个单词。</p></div>${cmd('edit',icon('add')+'新建词库','soft')}</div>
 <section class="course-entry"><h2>小学英语教材</h2><div data-course-browser>${courseBrowser()}</div></section>
 <h2 class="library-topics">主题与自建词库</h2>
 <div class="deck-grid">${topicDecks().map(d=>{
 const idx=DECKS.indexOf(d);return `<article class="deck-tile ${d.id===state.deck?'selected':''}"><img src="art/${themes[idx]||'spell'}.webp" alt=""><div><h2>${esc(d.name)}</h2><p>${d.words.length} 词 · ${idx<0?'自定义':'主题词库'}</p></div><div class="deck-act">${cmd('view','查看单词','light',d.id)}${d.id===state.deck?cmd('go',icon('tick',17)+'去玩','primary','lobby'):cmd('selectdeck','选用','soft',d.id)}</div></article>`
 }).join('')}</div><p class="footnote">自建词库与课堂记录保存在此浏览器中。换设备前，可在词库详情导出单词。</p>`
}
let viewing=[];
function wordTable(words,review=false,selected=null){
 viewing=words;
 return `<div class="word-table">${words.map((w,i)=>`<div class="word-row">${selected?`<input type="checkbox" name="courseWord" value="${i}" aria-label="选入 ${esc(w.en)}" ${selected.has(w.en)?'checked':''}>`:''}${round('hear','sound','朗读 '+esc(w.en),i)}<div><strong lang="en">${esc(w.en)}</strong>　${esc(w.zh)}${w.sentence?`<small lang="en">${esc(w.sentence)}</small><small>${esc(w.cn)}</small>`:''}</div>${review?cmd('master','已掌握','soft',i):w.sentence?cmd('hearSentence','听例句','soft',i):''}</div>`).join('')}</div>`
}
function view(id){
 const d=deck(id),custom=state.custom.includes(d);
 openBox(d.name,`<div class="actions left">${cmd('selectdeck','选用这套词','primary',id)}${cmd('export',icon('save',17)+'导出','light',id)}${custom?cmd('edit','编辑','light',id)+cmd('remove','删除','danger',id):''}</div>${wordTable(d.words)}`,'wide')
}
function edit(id){
 const d=state.custom.find(o=>o.id===id);
 openBox(d?'编辑词库':'新建词库',`<label class="field">词库名称<input id="deckName" maxlength="18" placeholder="例如 四年级第一单元" value="${esc(d?.name)}"></label>
 <label class="field">单词与释义<textarea id="raw" rows="8" placeholder="apple 苹果&#10;banana 香蕉&#10;pear 梨&#10;orange 橙子">${d?esc(serialize(d.words)):''}</textarea></label>
 <p class="hint">每行一组，英文与中文之间用空格、逗号或制表符分开。支持从表格粘贴 2 列或 4 列，后两列为英文例句和中文翻译。每套 4 至 300 词。</p>
 <div class="actions left"><label class="light file">导入 TXT / TSV / CSV<input type="file" id="file" accept=".txt,.tsv,.csv"></label>${cmd('saveDeck','保存并选用','primary',id)}</div><p id="formError" role="alert"></p>`,'wide');
 $('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  if(f.size>500000){$('#formError').textContent='文件过大，请分成更小的词库。';return}
  const target=$('#raw'),name=$('#deckName');
  try{target.value=(await f.text()).replace(/^\uFEFF/,'');if(!name.value)name.value=f.name.replace(/\.[^.]+$/,'').slice(0,18)}catch{if($('#formError'))$('#formError').textContent='读取失败，请直接粘贴内容。'}
 }
}
const serialize=words=>words.map(w=>[w.en,w.zh,w.sentence||'',w.cn||''].join('\t').trim()).join('\r\n');
function parseDeck(str){
 let words=[],enSet=new Set(),zhSet=new Set();
 for(const [j,line] of str.trim().split(/\r?\n/).entries()){
  const s=line.trim();if(!s)continue;
  let arr=s.includes('\t')?s.split('\t'):s.match(/[,，]/)?s.split(/[,，](?=(?:[^"]*"[^"]*")*[^"]*$)/):s.split(/\s+(?=[^\x00-\xff])/);
  if(arr.length===1)arr=s.split(/\s+/);
  let [en,zh,sentence='',cn='']=arr.map(a=>a.trim().replace(/^"(.*)"$/,'$1').replace(/""/g,'"').trim());
  if(!j&&/^(英文|英语|单词|en|word|english)$/i.test(en)&&/^(中文|释义|中文释义|zh|meaning|chinese)$/i.test(zh))continue;
  if(!en||!zh||[zh,sentence,cn].some(v=>/^[=+@-]/.test(v))||arr.length>4||!/^[a-z]+(?:[' -][a-z]+)*$/i.test(en)||en.length>28||zh.length>30||sentence.length>145||cn.length>120)throw Error(`请检查第 ${j+1} 行。英文限 28 字符，释义限 30 字，含逗号的例句请用制表符分列。`);
  if(enSet.has(en.toLowerCase())||zhSet.has(zh))throw Error(`第 ${j+1} 行单词或释义重复，配对游戏需要一一对应。`);
  enSet.add(en.toLowerCase());zhSet.add(zh);words.push({en,zh,sentence,cn})
 }
 if(words.length<4||words.length>300)throw Error('请至少填写 4 组不同的单词，每套最多 300 组。');
 return words
}
function saveDeck(id){
 try{
  const name=$('#deckName').value.trim();if(!name)throw Error('请填写词库名称。');
  if(/^[=+@-]/.test(name))throw Error('请用中文、字母或数字开头。');if(decks().some(d=>d.name===name&&d.id!==id))throw Error('词库名称已存在，请换一个。');
  const words=parseDeck($('#raw').value),item={id:id||'c'+Date.now(),name,words};
  state.custom=[item,...state.custom.filter(d=>d.id!==id)];state.deck=item.id;save();show('library');if(!memory)toast('已选用「'+name+'」')
 }catch(e){$('#formError').textContent=e.message}
}
function download(name,text){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));
 a.href=url;a.download=name;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
const date=ms=>new Date(ms).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
const duration=sec=>`${Math.floor(sec/60)} 分 ${sec%60} 秒`;
function historyView(){
 const r=state.records,wrong=state.wrong,count=r.reduce((a,b)=>a+b.total,0),right=r.reduce((a,b)=>a+b.correct,0);
 page.innerHTML=`<div class="section-head"><div><h1>课堂记录</h1><p>仅保留此浏览器里最近 100 局的成绩。</p></div>${r.length?cmd('logfile',icon('save')+'导出记录','light'):''}</div>
 <div class="stats">${[['游戏局数',r.length],['答题总数',count],['答对比例',count?Math.round(right/count*100)+'%':'—'],['待复习单词',wrong.length]].map(([t,v])=>`<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>
 ${wrong.length?`<section class="review"><div><h2>错词本</h2><p>${wrong.slice(0,5).map(w=>esc(w.en)).join('　')}</p></div><div class="actions">${cmd('wrong','查看错词','light')+cmd('retry','开始复习','primary')}</div></section>`:''}
 ${r.length?`<section class="history-list">${r.map((item,i)=>`<button class="log" data-do="record" data-value="${i}"><img src="${cover(item.id)}" alt=""><span><b>${byId(item.id).name}</b><small>${date(item.at)} · ${esc(item.deck)}</small></span><span><strong>${item.correct} / ${item.total} 答对</strong><small>${duration(item.seconds)}</small></span><b>${item.score} 分</b></button>`).join('')}</section>`:empty('还没有完成的游戏','完成一局后，就能在这里查看成绩和需要复习的单词。',cmd('go','去游戏大厅','primary','lobby'))}`
}
function report(item,live=false){
 openBox(live?'本局成绩':'课堂详情',`<div class="result">${item.friend!=null?hatch.prize(item.friend):`<img src="${cover(item.id)}" alt="">`}<h3>${byId(item.id).name} · ${esc(item.deck)}</h3><p>${esc(item.note)||'本局已完成'}　${duration(item.seconds)}</p>
 ${item.id==='tic-tac-toe'&&!item.total?'':`<div class="stats"><div><b>${item.score}</b><span>总积分</span></div><div><b>${item.correct}/${item.total}</b><span>答对</span></div><div><b>${item.total?Math.round(100*item.correct/item.total)+'%':'—'}</b><span>答对比例</span></div></div>`}</div>
 ${item.missed.length?english[item.id]&&live?`<h3>Review words</h3><p lang="en">${item.missed.map(w=>esc(w.en)).join(' · ')}</p>`:`<h3>再记一遍</h3>${wordTable(item.missed)}`:''}
 ${item.learned?.length?hatch.recap(item.learned,esc,icon):''}
 ${!sharedGame&&hatch.eligible(item.missed).length?cmd('rescue',icon('star')+'带上错词去孵蛋','soft big',state.records.indexOf(item)):item.friend!=null?cmd('hatch','查看我的伙伴','soft big'):''}
 <div class="actions">${live?cmd('back',sharedGame?'返回游戏设置':tab==='history'?'返回记录':'返回大厅','light')+cmd('restart','再玩一局','primary'):cmd('config','再玩这款','primary',item.id)}</div>`,'report')
}
function reviewList(){
 if(!state.wrong.length){modal.close();return}
 openBox('错词本',`<p class="hint">复习答对后会自动移出，也可以手动标记。</p>${hatch.eligible(state.wrong).length?cmd('nestWrong',icon('star')+'带上错词去孵蛋','soft'):''}${wordTable(state.wrong,true)}${cmd('retry','开始复习','primary big')}`,'wide')
}
function help(){
 openBox('课堂使用指南',`<div class="guide"><h3>开一局游戏</h3><p>点任意封面，选好词库和题数即可开始。用右上角的全屏按钮放大投影。点击爱心收藏常用游戏。</p>
 <h3>云岛孵化记</h3><p>在大厅点彩蛋，滑开云雾找词、转字母锁、瞄准泡泡。每局 3 个词，过完 9 关带回新伙伴。双人模式轮流操作，也可以在结算页带上错词出发。</p>
 <h3>用自己的单词</h3><p>在「我的词库」新建词库，可从表格粘贴英文、中文、例句和翻译。时态、动词变形、小熊点餐厅和海豚会话湾使用独立题库。</p>
 <h3>声音与口语</h3><p>点击右上角喇叭，分别调整自动读题、答题音效和竞技背景音乐。听力游戏可以重听或显示原文。麦克风按需开启，录音不会上传，也可以直接由老师判分。</p>

 <h3>课后复习</h3><p>结算后在「课堂记录」回看答题情况。数据只保存于本机浏览器，清除浏览数据会移除记录，请及时导出。</p></div>`)
}



function award(points,streak){
 if(!motion()||!Element.prototype.animate)return;
 const target=$('.score')?.getBoundingClientRect();if(!target)return;
 document.querySelectorAll('.streak-pop').forEach(previous=>previous.remove());
 if(active?.cat===4)streak=0;
 const el=document.createElement('div');
 el.className='streak-pop';
 el.innerHTML=`${icon('star',20)} +${Number(points)}${streak>=2?`<span>${streak} 连对</span>`:''}`;
 el.style.left=Math.min(innerWidth-77,Math.max(78,target.x+target.width/2))+'px';
 el.style.top=target.bottom+scrollY+5+'px';
 document.body.append(el);
 el.animate([{transform:'translate(-50%,-15px) scale(.42)',opacity:0},{transform:'translate(-50%,8px) scale(1.12)',opacity:1,offset:.19},{transform:'translate(-50%,3px) scale(1)',opacity:1,offset:.69},{transform:'translate(-50%,-14px) scale(.96)',opacity:0}],{duration:960,easing:'ease-out'}).onfinish=()=>el.remove()
}

function sparkle(big=false){
 if(!motion()||!Element.prototype.animate)return;
 const host=modal.open?modal:document.body;
 for(let i=0;i<(big?48:14);i++){
  const p=document.createElement('i'),a=Math.random()*Math.PI*2,r=(big?270:95)*(.4+Math.random());
  p.className='spark';p.style.background=['#ffc82e','#31a2ff','#ff738b','#26d3ac','#ad79fc'][i%5];
  p.style.left=big?'50%':'56%';p.style.top=big?'36%':'24%';host.appendChild(p);
  p.animate([{transform:'scale(.6)',opacity:0},{opacity:1,offset:.16},{transform:`translate(${r*Math.cos(a)}px,${r*Math.sin(a)+(big?120:28)}px) rotate(${Math.random()*480}deg)`,opacity:0}],{duration:(big?1200:620)+Math.random()*260,easing:'cubic-bezier(.13,.68,.39,1)'}).onfinish=()=>p.remove()
 }
}
function cleanup(){
 if(session){session.closed=true;for(const fn of session.cleanup){try{fn()}catch{}}session=null}
 voice.stop();music.stop();music.pause(false);mast.classList.remove("talking");document.querySelectorAll(".streak-pop").forEach(el=>el.remove())
}
function start(id,review=false){
 if(sharedGame&&id!==sharedGame)return;
 const g=byId(id);if(!active)lastScroll=scrollY;
 modal.close();cleanup();active=g;voice.prepare();music.start(id);
 const d=deck(),words=review?shuffle(state.wrong):shuffle(courseWords(d));
 if(review&&!words.length){show('history');toast('已经全部掌握！');return}
 const name=review||id==='hatch'&&rescueWords.length?'错词复习':(id==='tense'&&d.grade?d.grade+' 年级'+(d.term||'')+'知识点':fixedNames[id]||d.name);
 const s=session={closed:false,streak:0,cleanup:[],correct:0,total:0,score:0,missed:[],start:Date.now(),review};
 document.body.classList.add('playing');document.title=g.name+' · 单词奇遇岛';
 mast.innerHTML=`<div class="wrap game-top">${cmd('exit',icon('home')+'<span>退出</span>','exit','','aria-label="退出"')}<div class="game-id"><img src="${cover(id)}" alt=""><div><b>${english[id]||g.name}</b><small>${english[id]?"English play":esc(name)}</small></div></div><div class="score">${icon('star',21)}<b id="score">0</b></div>${round('hearAgain','ear','重听英文')}${round('replay','again','重新开始')}${toolsBar()}</div>`;
 page.innerHTML=`<div id="autoReadOff" ${state.autoRead?'hidden':''}>${icon('mute',18)} 自动读题已关闭 ${cmd('resumeRead','开启并读本题')}</div><div id="voiceCue" hidden>${icon('sound',18)} ${english[id]?'Listen':'正在读题'}<i></i>${cmd('skipRead',english[id]?'Skip':'跳过')}</div><div id="arena"></div>`;page.className="wrap play-page"+(arenas[id]?" forge":"");
 const scene=scenery[arenas[id]||id];
 if(scene)$('#arena').style.setProperty('--island-scenery','url("'+scene+'")');
 window.scrollTo(0,0);
 const timers=new Set(),intervals=new Set(),paused=()=>modal.open||document.hidden;
 function schedule(t){
  if(paused()||s.closed||t.handle!=null)return;
  t.since=performance.now();
  t.handle=setTimeout(()=>{
   t.handle=null;
   if(s.closed)return;
   if(paused()){t.left=0;return}
   timers.delete(t);t.fn()
  },t.left)
 }
 const later=(fn,ms)=>{const t={fn,left:ms,handle:null};timers.add(t);schedule(t);return t};
 const every=(fn,ms)=>{const h=setInterval(()=>{if(!s.closed)fn()},ms);intervals.add(h);return h};
 s.syncLesson=()=>{
  if(s.closed)return;
  for(const t of timers){
   if(!paused()){schedule(t);continue}
   if(t.handle==null)continue;
   clearTimeout(t.handle);t.handle=null;
   t.left=Math.max(0,t.left-(performance.now()-t.since))
  }
 };
 document.addEventListener('visibilitychange',s.syncLesson);
 s.cleanup.push(()=>{
  document.removeEventListener('visibilitychange',s.syncLesson);
  timers.forEach(t=>clearTimeout(t.handle));timers.clear();
  intervals.forEach(h=>clearInterval(h));intervals.clear()
 });
 let utteranceId=0;
 s.cancelRead=()=>{utteranceId++;s.pending=0;voice.stop()};
 // Interruptions keep the question locked. Resume the same prompt once the class returns.
 s.narrate=async(text,manual=false)=>{
  if(!manual&&text)s.heard=text;
  if(s.closed||!text||(!manual&&!state.autoRead))return false;
  const id=s.pending=++utteranceId;
  try{
   while(!s.closed&&id===utteranceId){
    if(paused()){
     await new Promise(resolve=>later(resolve,70));
     continue
    }
    const spoken=await (manual?say:read)(text);
    if(spoken||!paused())return spoken
   }
   return false
  }finally{if(s.pending===id)s.pending=0}
 };
 const miss=word=>{if(word?.en&&!s.missed.some(w=>w.en===word.en))s.missed.push(word)};
 const autoNext=(selector,delay=2300)=>{
  const button=$('#arena')?.querySelector(selector);
  if(!button)return;
  const advance=()=>{
   if(!button.isConnected||s.closed)return;
   if(voice.active){later(advance,180);return}
   if(!button.disabled)button.click()
  };
  later(advance,delay)
 };
 const ctx={autoNext,players:id==='balloon'?state.balloonPlayers:1,seconds:id==='balloon'?state.balloonSeconds:0,focus:{buzz:"riddle",bingo:"missing",castle:"spelling",board:"context"}[id],custom:state.custom.some(x=>x.id===d.id),miss,read:s.narrate,stopVoice:s.cancelRead,prompt:(text,block)=>promptVoice(s,text,block),get reading(){return !!s.reading},get suspended(){return modal.open||document.hidden},root:$('#arena'),words,esc,shuffle,say:text=>s.narrate(text,true),rounds:review?Math.min(words.length,15):id==='balloon'?state.balloonRounds:state.rounds,later,every,onCleanup:fn=>s.cleanup.push(fn),
 answer(ok,word,points=10,corrected=false){
  if(s.closed)return;s.total++;
  if(ok){
   s.correct++;s.score+=points;$('#score').textContent=s.score;music.correct(++s.streak);sparkle();award(points,s.streak);
   if(review){state.wrong=state.wrong.filter(w=>w.en!==word.en);save()}
   if(motion())$('.score').animate?.([{transform:'scale(1)'},{transform:'scale(1.2)'},{transform:'scale(1)'}],{duration:370});
  }else{
   miss(word);s.streak=0;if(!corrected)music.wrong()
  }
 },
 finish(note=''){
  if(s.closed)return;
  const item={id,at:Date.now(),seconds:Math.max(1,Math.round((Date.now()-s.start)/1000)),deck:name,missed:s.missed,correct:s.correct,total:s.total,score:s.score,note};
  if(s.reward){
   item.friend=s.reward.friend;item.learned=s.reward.words;
   state.nest={...state.nest,[item.friend]:item.learned};
   state.nestNext=(item.friend+1)%6;
   const clear=w=>s.reward.mastered.includes(w.en.toLowerCase());
   state.wrong=state.wrong.filter(w=>!clear(w));
   item.missed=item.missed.filter(w=>!clear(w))
  }
  cleanup();for(const w of item.missed)if(!state.wrong.some(x=>x.en===w.en))state.wrong.unshift(w);
  if(item.total){state.records.unshift(item);state.records.length=Math.min(100,state.records.length);save()}
  s.done=true;session=s;
  page.innerHTML='';modal.close();report(item,true);sparkle(true);music.finish()
 }};
 s.finish=ctx.finish;
 ctx.specialty=state.specialty?.[id]??(id==='tense'&&d.grade?'grade':'');
 const lessonGrade=/^grade-([1-6])$/.exec(ctx.specialty);
 ctx.lessons=id==='tense'&&!review?(lessonGrade?bookQuestions({grade:+lessonGrade[1]}):d.grade&&ctx.specialty==='grade'?bookQuestions(d):null):null;
 ctx.curriculum=!review&&Boolean(d.grade);
 if(id==='tic-tac-toe')ctx.ticMode=state.ticMode;
 if(id==='hatch'){
  hatch.play(ctx,{rescue:rescueWords,wrong:state.wrong,album:state.nest,next:state.nestNext,players:state.nestPlayers||1,icon,chime,
   scenes:['art/archipelago.webp','art/citadel.webp','art/archipelago.webp'],
   reward:r=>{s.reward=r}
  });
  return
 }
 Games[id](ctx);
 if(!s.heard&&!utteranceId)ctx.prompt(window.IsleOpenings[id],false)
}
function endDialog(replay){
 if(!session?.total){if(replay)start(active.id,session?.review);else back();return}
 openBox(replay?'重新开始？':'结束当前游戏？',`<p class="hint">${replay?'本局未结算的成绩将被重置。':'可以保存已完成的答题记录，或放弃本局。'}</p><div class="actions">${cmd('close','继续游戏','light')}${replay?cmd('restart','重新开始','primary'):cmd('back','放弃本局','danger')+cmd('settle','现在结算','primary')}</div>`)
}
function back(){const to=tab;show(to,true);if(sharedGame)config(sharedGame)}
function toggleTools(){
 const t=$('.top-tools');if(t)t.outerHTML=toolsBar()
}
document.addEventListener('fullscreenchange',toggleTools);
document.addEventListener('keydown',ev=>{if(modal.open){ev.stopPropagation();return}if(session?.reading&&ev.key!=='Escape'){ev.stopPropagation();if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();session.cancelRead()}return}if(ev.key==='Escape'&&active&&!document.fullscreenElement){ev.preventDefault();endDialog(false)}},true);
modal.addEventListener('cancel',e=>{if(session?.done){e.preventDefault();back()}});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeBox()}});
function closeBox(){if(session?.done)back();else modal.close()}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const v=b.dataset.value;
 switch(b.dataset.do){
  case 'go': if(v==='lobby'){cat=0;search=''}show(v);break;
  case 'category':cat=+v;cards();b.scrollIntoView({inline:'nearest',block:'nearest',behavior:'instant'});break;
  case 'reset':cat=0;search='';$('.search input').value='';cards();break;
  case 'fav':{
   const on=state.favs.includes(v);state.favs=on?state.favs.filter(id=>id!==v):[v,...state.favs];save();
   if(cat===6)cards();else {const parent=b.parentElement;b.outerHTML=favButton(v);if(!on&&motion())parent.querySelector('.fav').animate?.([{transform:'scale(.65)'},{transform:'scale(1.24)'},{transform:'scale(1)'}],{duration:350})}
   if(!on)chime([720,980],.095);break
  }
  case 'sound':case 'rate':case 'toggleMix':case 'testFx':case 'testMusic':case 'testVoice':mixAction(b.dataset.do,v,b);break;
  case 'skipRead':session?.cancelRead?.();break;
  case 'resumeRead':
   state.autoRead=true;save();syncReading();toggleTools();voice.prepare();
   if(session?.heard)session.narrate(session.heard);
   break;
  case 'hearAgain':if(session?.heard){voice.prepare();session.narrate(session.heard,true)}break;
  case 'full':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('当前浏览器不支持全屏，请使用浏览器的全屏功能')}break;
  case 'help':help();break;
  case 'switch':chooseDeck();break;
  case 'close':closeBox();break;
  case 'random':{
   const pool=filtered();const g=shuffle(pool.length?pool:games)[0];chime([490,700]);openGamePage(g.id);break
  }
  case 'config':openGamePage(v);break;
  case 'hatch':openGamePage('hatch');break;
  case 'copyGame':{
   const url=gameLink(v);if(!url)break;
   try{await navigator.clipboard.writeText(url);toast('已复制这款游戏的链接')}
   catch{window.prompt('复制这款游戏的链接',url)}
   break;
  }
  case 'nestWrong':hatchSetup(state.wrong);break;
  case 'rescue':hatchSetup(state.records[+v]?.missed);break;
  case 'nestSide':state.nestPlayers=+v;modal.querySelectorAll('[data-do=nestSide]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.value===+v)));break;
  case 'nestPet':hatch.inspect(modal,state.nest,+v,esc,icon);break;
  case 'nestHear':say(v);break;
  case 'launchNest':if($('#gameDeck'))state.deck=$('#gameDeck').value;save();start('hatch');break;
  case 'rounds':rounds=+v;modal.querySelectorAll('[data-do=rounds]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.value===rounds)));break;
  case 'start':
   if($('#gameDeck'))state.deck=$('#gameDeck').value;
   if($('#specialtyDeck'))state.specialty={...state.specialty,[v]:$('#specialtyDeck').value};
   if(v==='balloon'){state.balloonPlayers=Number($('#balloonPlayers').value);state.balloonSeconds=Number($('#balloonSeconds').value);state.balloonRounds=rounds}
   else if(v==='tic-tac-toe')state.ticMode=$('#ticMode').value;
   else state.rounds=rounds;
   save();start(v);break;
  case 'exit':endDialog(false);break;
  case 'back':back();break;
  case 'replay':endDialog(true);break;
  case 'restart':start(active.id,session?.review);break;
  case 'settle':session?.finish?.('提前结算');break;
  case 'selectdeck':state.deck=v;save();show(tab);toast('当前词库 · '+deck().name);break;
  case 'edit':edit(v);break;
  case 'saveDeck':saveDeck(v);break;
  case 'view':view(v);break;
  case 'hear':say(viewing[+v].en);break;
  case 'hearSentence':say(viewing[+v].sentence);break;
  case 'course':state.deck=v;save();config('tense');break;
  case 'textbooks':
   if(v==='tic-tac-toe')state.ticMode=$('#ticMode')?.value||state.ticMode;
   textbookGame=v;textbooks();break;
  case 'courseFilter':filterCourse(b,v);break;
  case 'courseBack':if(courseInModal)textbooks();else closeBox();break;
  case 'textbookWords':if(!modal.open){textbookGame='';courseInModal=false}textbookWords(v);break;
  case 'useCourseWords':{
   const words=[...modal.querySelectorAll('[name=courseWord]:checked')].map(input=>deck(v).words[+input.value].en);
   if(words.length<4){$('#courseError').textContent='请至少选 4 个词。';break}
   state.courseSelections={...state.courseSelections,[v]:words};state.deck=v;save();
   if(textbookGame)config(textbookGame);else{show(tab);toast('已选用 '+words.length+' 个词')}
   break;
  }
  case 'export':download(deck(v).name+'.tsv',serialize(deck(v).words));break;
  case 'remove':openBox('删除这套词库？',`<p class="hint">「${esc(deck(v).name)}」将从本机移除。已保存的课堂记录会保留。</p><div class="actions">${cmd('view','取消','light',v)}${cmd('delete','确认删除','danger',v)}</div>`);break;
  case 'delete':state.custom=state.custom.filter(d=>d.id!==v);if(state.deck===v)state.deck=DECKS[0].id;save();show('library');break;
  case 'logfile':download('单词奇遇岛-课堂记录.tsv','日期\t游戏\t词库\t用时（秒）\t答题\t答对\t积分\t需复习\r\n'+state.records.map(r=>[new Date(r.at).toLocaleString('zh-CN'),byId(r.id).name,r.deck,r.seconds,r.total,r.correct,r.score,r.missed.map(w=>w.en).join(', ')].map(n=>String(n).replace(/^[=+@-]/,"'$&").replace(/[\t\n\r]/g,' ')).join('\t')).join('\r\n'));break;
  case 'record':report(state.records[+v]);break;
  case 'wrong':reviewList();break;
  case 'master':state.wrong.splice(+v,1);save();historyView();reviewList();break;
  case 'retry':start('spell',true);break;
 }
});
window.addEventListener('pagehide',()=>{if(session&&!session.done)back()});
show();
if(sharedGame)config(sharedGame);
if(memory)toast('当前浏览器只支持临时保存，请及时导出。')
})();

