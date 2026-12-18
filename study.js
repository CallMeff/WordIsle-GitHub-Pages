/* Original classroom vocabulary and grammar challenges. */
(()=>{
'use strict';
const games=window.Games=window.Games||{};

/* Six time frames, each with unambiguous classroom examples. */
const tenses=[
  ['一般现在时','反复发生的习惯或稳定的事实，用动词原形，第三人称单数加 -s 或 -es。',[
    ['take','乘坐','My brother ___ the school bus every weekday.','takes|take|taking|is take','every weekday 表示每个上学日。主语是一个人 my brother，所以 take 要加 s。'],
    ['go','去','Nina usually ___ to the library after lunch.','goes|go|going|is go','usually 表示通常如此。Nina 是第三人称单数，go 的单三形式是 goes。'],
    ['freeze','结冰','Pure water ___ at 0°C under normal air pressure.','freezes|freeze|freezing|is freeze','这是科学常识。water 是不可数名词，作单数看待，freeze 的单三形式是 freezes。'],
    ['rise','升起','The sun ___ in the east.','rises|rise|rising|is rise','太阳东升是自然规律。The sun 是单数，rise 末尾已有 e，直接加 s。'],
    ['play','弹奏','We ___ the piano together every Saturday.','play|plays|playing|are play','every Saturday 表示固定习惯。We 是复数主语，所以用 play 的原形。'],
    ['study','学习','My best friend ___ English for twenty minutes each morning.','studies|study|studying|is study','each morning 表示每天早上。friend 是单数，study 以辅音字母加 y 结尾，要把 y 改成 i 再加 es。'],
    ['have','有','A triangle always ___ three sides.','has|have|having|is have','三角形有三条边是固定事实。主语 A triangle 为单数，have 的第三人称单数形式是 has。']
  ]],
  ['一般过去时','动作在过去某个明确的时间发生并结束，用动词过去式。',[
    ['visit','参观','We ___ the science museum yesterday afternoon.','visited|visit|will visit|have visited','yesterday afternoon 把参观限定在已结束的时间里。visit 是规则动词，词尾加 ed。'],
    ['eat','吃','I ___ two pancakes for breakfast last Sunday.','ate|eat|have eaten|will eat','last Sunday 指过去的某一天。eat 是不规则动词，过去式是 ate，过去分词才是 eaten。'],
    ['win','赢得','Our team ___ the final match two days ago.','won|wins|has won|will win','two days ago 表示两天前。win 的过去式是 won，不能写成 winned。'],
    ['find','找到','Leo ___ his missing key under the sofa last night.','found|finds|has found|will find','last night 已经结束，找到钥匙发生在昨晚。find 的过去式是 found。'],
    ['write','写','Mia ___ her first story in 2018.','wrote|writes|has written|will write','in 2018 给出了过去的具体年份。write 的过去式是 wrote，written 要和助动词搭配。'],
    ['buy','买','My parents ___ this table five years ago.','bought|buy|have bought|will buy','five years ago 是已经结束的过去时间。buy 的过去式是不规则的 bought。'],
    ['see','看见','I ___ a rainbow on my way home yesterday.','saw|see|will see|have seen','yesterday 表明看到彩虹这件事已发生。see 的过去式是 saw，过去分词是 seen。']
  ]],
  ['现在进行时','说话时正在发生的动作，用 am、is 或 are 加动词的 -ing 形式。',[
    ['read','阅读','Please be quiet. I ___ a story to the baby right now.','am reading|was reading|is reading|am read','right now 强调此刻正在读。主语是 I，用 am，read 加 ing 变成 reading。'],
    ['swim','游泳','Look at the dolphins! They ___ beside our boat right now.','are swimming|is swimming|were swimming|are swim','Look 和 right now 都指向眼前动作。They 搭配 are，swim 要双写 m 再加 ing。'],
    ['make','制作','Look! Ben ___ a paper plane at his desk right now.','is making|are making|was making|is make','Ben 指一个人，所以用 is。make 去掉不发音的 e，再加 ing。'],
    ['sing','唱歌','Listen! The children ___ a song in the hall right now.','are singing|is singing|were singing|are sing','Listen 提醒我们听正在发生的事情。children 是复数，配合 are singing。'],
    ['rain','下雨','Take an umbrella. It ___ outside right now.','is raining|are raining|was raining|is rain','right now 说明外面正在下雨。天气主语 it 搭配 is，rain 直接加 ing。'],
    ['dance','跳舞','Watch Zoe! She ___ on stage at this very moment.','is dancing|are dancing|was dancing|is dance','at this very moment 就是此时此刻。She 用 is，dance 去掉末尾的 e 再加 ing。'],
    ['run','奔跑','Look out of the window! Two dogs ___ across the field right now.','are running|is running|were running|are run','Two dogs 是复数，助动词用 are。run 末尾的 n 要双写，变成 running。']
  ]],
  ['一般将来时','预测以后会发生的事，或临时作出决定，可以用 will 加动词原形。',[
    ['live','居住','I think people ___ on Mars one day in the future.','will live|lived|have lived|were living','in the future 指将来，I think 引出预测。will 后面的 live 保持原形。'],
    ['carry','提，搬','That bag looks heavy. I ___ it for you in a moment.','will carry|carried|have carried|was carrying','看见沉重的包后主动提出帮忙，in a moment 表示马上就要做。will 后不加 s 或 ed。'],
    ['be','是','My little sister is nine now. She ___ ten next year.','will be|was|has been|were','next year 是明年。will 后面要用 be 的原形，不能说 will is。'],
    ['call','打电话','I promise I ___ you tomorrow morning.','will call|called|have called|was calling','tomorrow morning 还没有到，I promise 引出承诺。用 will call 表示届时会打电话。'],
    ['visit','拜访','If the weather is good tomorrow, we ___ Grandma.','will visit|visited|have visited|were visiting','if 从句用一般现在时表示将来条件，主句说条件满足后要做的事，所以用 will visit。'],
    ['finish','完成','I am sure we ___ the project by next Friday.','will finish|finished|were finishing|have finished','by next Friday 是将来的截止时间。I am sure 表明说话人对将来的完成情况有信心。'],
    ['snow','下雪','The weather report says it ___ tomorrow night.','will snow|snowed|has snowed|was snowing','天气预报预测明晚的情况。用 will snow，不需要再加 is。']
  ]],
  ['现在完成时','过去发生的事与现在仍有关联，或从过去持续到现在，用 have 或 has 加过去分词。',[
    ['know','认识','I ___ Emma since we were six, and we are still friends.','have known|know|am knowing|have knew','since 从句给出认识的起点，友谊延续至今。know 的过去分词是 known。'],
    ['live','居住','We ___ in this town since 2020. It is still our home.','have lived|live|are living|has lived','since 2020 表明从那一年持续至今。We 是复数，使用 have lived。'],
    ['read','阅读','So far, Maya ___ three books this month, and the month is not over.','has read|has reading|have read|is read','so far 表示截至目前。Maya 是单数，搭配 has。read 的过去分词拼写不变，读音与 red 相同。'],
    ['see','看过','This is the first time I ___ a real whale.','have seen|have saw|am seeing|has seen','This is the first time 引出截至现在的首次经历。I 用 have，see 的过去分词是 seen。'],
    ['own','拥有','Tom ___ this bike since his seventh birthday. He still rides it.','has owned|owns|is owning|have owned','since 表示拥有这辆车从七岁生日开始，一直持续到现在。Tom 是单数，所以用 has owned。'],
    ['write','写','So far this term, the twins ___ five stories together.','have written|have wrote|has written|are write','so far this term 统计本学期到现在的成果。主语 the twins 是复数，write 的过去分词是 written。'],
    ['be','在，处于','My aunt ___ a teacher here for ten years, and she still teaches here.','has been|is|have been|has be','for ten years 加上 still 表明状态一直延续。My aunt 是单数，be 的过去分词是 been。']
  ]],
  ['过去进行时','过去某一时刻正在发生的动作，用 was 或 were 加动词的 -ing 形式。',[
    ['sleep','睡觉','At midnight last night, I ___ soundly when the phone rang.','was sleeping|am sleeping|were sleeping|was sleep','昨晚午夜电话响起时，睡觉的动作正在进行。I 在此处搭配 was，后接 sleeping。'],
    ['play','踢，玩','At four yesterday afternoon, the boys ___ football when it started to rain.','were playing|are playing|was playing|were play','昨天四点下雨时，孩子们正在踢球。the boys 是复数，要用 were playing。'],
    ['cook','做饭','Mum ___ dinner when I got home yesterday evening.','was cooking|is cooking|were cooking|was cook','我昨天傍晚到家时，妈妈正在做晚饭。Mum 是单数，助动词用 was。'],
    ['watch','看','We ___ a film when the lights went out last night.','were watching|are watching|was watching|were watch','灯熄灭是过去发生的瞬间动作，观看电影是背景动作。We 搭配 were watching。'],
    ['ride','骑','At eight yesterday morning, Max ___ his bike to school.','was riding|is riding|were riding|was ride','at eight yesterday morning 给出了过去的具体时刻。Max 用 was，ride 去掉 e 再加 ing。'],
    ['draw','画','My sisters ___ pictures when the doorbell rang yesterday.','were drawing|are drawing|was drawing|were draw','昨天门铃响时，姐姐们正在画画。sisters 是复数，draw 直接加 ing。'],
    ['wait','等待','I ___ for the bus when I saw Jim yesterday morning.','was waiting|am waiting|were waiting|was wait','昨天看到 Jim 时，我正在等车。was waiting 描述当时持续进行的动作。']
  ]]
];
const lessons=tenses.flatMap(([name,rule,rows])=>rows.map(([en,zh,stem,raw,note])=>({word:{en,zh},stem,opts:raw.split('|'),note,name,rule})));

const verbBank=`begin 开始 began begun beginning
break 打破 broke broken breaking
bring 带来 brought brought bringing
buy 购买 bought bought buying
catch 接住 caught caught catching
choose 选择 chose chosen choosing
come 来 came come coming
do 做 did done doing
draw 画 drew drawn drawing
drink 喝 drank drunk drinking
drive 驾驶 drove driven driving
eat 吃 ate eaten eating
fall 落下 fell fallen falling
feel 感觉 felt felt feeling
find 发现 found found finding
fly 飞 flew flown flying
give 给 gave given giving
go 去 went gone going
grow 生长 grew grown growing
have 有 had had having
hear 听见 heard heard hearing
keep 保持 kept kept keeping
know 知道 knew known knowing
leave 离开 left left leaving
make 制作 made made making
meet 遇见 met met meeting
ride 骑 rode ridden riding
ring 响 rang rung ringing
rise 升起 rose risen rising
run 跑 ran run running
see 看见 saw seen seeing
sing 唱歌 sang sung singing
sit 坐 sat sat sitting
sleep 睡觉 slept slept sleeping
speak 说 spoke spoken speaking
stand 站立 stood stood standing
swim 游泳 swam swum swimming
take 拿 took taken taking
teach 教 taught taught teaching
think 思考 thought thought thinking
throw 扔 threw thrown throwing
wear 穿戴 wore worn wearing
win 赢 won won winning
write 写 wrote written writing
visit 参观 visited visited visiting
stop 停止 stopped stopped stopping
study 学习 studied studied studying
dance 跳舞 danced danced dancing`.split('\n').map(s=>{const [en,zh,...forms]=s.split(' ');return {en,zh,forms}});
const stages=['过去式','过去分词','现在分词'];
const svg=(body,view='0 0 100 100',cls='stg-art')=>`<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="${view}" aria-hidden="true">${body}</svg>`;
const bolt=svg(`<path d="M12 49A39 39 0 1 0 90 49A39 39 0 1 0 12 49" fill="#3f67f6" stroke="#a0deff" stroke-width="5"/><path d="M59 8 23 58h24l-8 35 39-52H55z" stroke="#ed9112" stroke-linejoin="round" stroke-width="6" fill="#ffc341"/><path d="M59 5 23 55h24l-8 35 39-52H55z" stroke="#fff" stroke-linejoin="round" stroke-width="3" fill="#ffdb50"/><path d="M10 22l6 4M86 17l5-7M82 78l8 6" stroke="#ffb533" stroke-width="5" stroke-linecap="round"/>`);
const clock=svg(`<path d="M10 46q-9-13 4-25t26-2M90 46q9-13-4-25T60 19" fill="#ffd961" stroke="#ffae39" stroke-width="4"/><path d="M23 81l-5 9M77 81l5 9" stroke="#2848ad" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="52" r="39" fill="#fff" stroke="#517de8" stroke-width="7"/>${Array.from({length:12},(_,i)=>`<circle cx="50" cy="24" r="2" fill="#9caee8" transform="rotate(${i*30} 50 52)"/>`).join('')}<path d="M50 52 37 40" stroke="#29488f" stroke-width="6" stroke-linecap="round"/><path class="stg-hand" d="M50 52V31" stroke="#ff7951" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="#ff7951"/>`);
const mascot=svg(`<g stroke-linejoin="round" stroke-linecap="round"><path d="M48 76Q31 73 20 61" stroke="#fff" stroke-width="15" fill="none"/><path d="M47 71 29 87 15 83M47 71 70 81 80 100" fill="none" stroke="#fff" stroke-width="13"/><path d="M10 76 15 85M78 101l11-3" fill="none" stroke="#fb7346" stroke-width="10"/>
<path d="M44 47 67 49 59 79Q38 82 28 70Z" fill="#2c5ce0"/><path d="M51 49Q43 30 15 18 7 10 15 5 26 3 49 21Q40 4 52 3 61 2 69 26" fill="#fff"/><path d="M23 11 42 25M54 10 60 25" stroke="#ffb7ab" stroke-width="6"/><path d="M44 26Q57 14 77 26 88 32 86 44 83 60 59 60 33 59 34 41 34 32 44 26Z" fill="#fff"/><path d="M35 31Q56 20 83 30" stroke="#ff6554" stroke-width="6" fill="none"/><path d="M35 31 15 29M35 31 21 38" stroke="#ff6554" stroke-width="5"/><ellipse cx="74" cy="39" rx="3" ry="4.5" fill="#274578"/><circle cx="63" cy="46" r="4.5" fill="#ffaca3"/><path d="M78 46Q80 50 83 47" stroke="#274578" stroke-width="2" fill="none"/><path d="M57 66Q74 77 83 60" fill="none" stroke="#fff" stroke-width="11"/><circle cx="29" cy="62" r="8" fill="#fff"/><path d="m46 57-6 7h5l-3 7 10-10h-6l4-4Z" fill="#ffd044"/></g>`,'0 0 100 112','stg-runner');
const scene=`<div class="stg-track">
${svg(`<rect width="840" height="195" fill="#8adbff"/><circle cx="725" cy="48" r="31" fill="#ffeb90"/><path d="M0 113 105 51 198 115 286 42 364 102 411 64 493 106 633 42 777 113 840 80V146H0" fill="#61c6ad"/><path d="m0 105Q133 68 250 115T476 108T682 105T840 95V167H0" fill="#7fda66"/><path d="M0 125Q119 106 303 124T600 111T840 121V175H0" fill="#4cbe72"/>
<g fill="white" opacity=".95"><path d="M61 47Q46 33 74 30C80 6 116 4 123 29Q154 24 149 47ZM448 69Q434 52 457 49C464 31 492 32 500 48Q524 40 531 69Z"/></g>
<g fill="#159c73">${[41,95,343,385,598,702,790].map((x,i)=>`<path d="M${x} 130l-20 0 12-16H${x-15}l15-${25+i*2} 15 ${25+i*2}h-7l12 16Z"/>`).join('')}</g>
<path fill="#fb9666" d="M0 142H840V195H0Z"/><path d="M0 144H840M0 161H840M0 184H840" stroke="#fff7d3" stroke-width="3"/><path d="M0 151H840M0 174H840" stroke="#eb7552" stroke-width="3" stroke-dasharray="40 30"/>`,'0 0 840 195','stg-country')}
<div class="stg-athlete">${mascot}</div>
${svg(`<path d="M10 59V15M60 59V15" stroke="#243f76" stroke-width="6"/><path d="M3 58H18M52 58H68" stroke="#182e54" stroke-width="6" stroke-linecap="round"/><rect x="2" y="2" width="66" height="16" rx="3" fill="#fff"/><path d="M2 18 11 2H22L13 18ZM24 18 33 2H44L35 18ZM46 18 55 2H66L57 18Z" fill="#f74844"/>`,'0 0 70 64','stg-hurdle')}
</div>`;

function make(ctx,id){
  const root=ctx.root, rounds=ctx.rounds;
  const esc=t=>ctx.esc(String(t??''));
  const $=s=>root.querySelector(s);
  const actions=Object.create(null);
  const bind=(b)=>{if(b&&!b.disabled&&root.contains(b))actions[b.dataset.stg]?.(b.dataset.v,b)};
  const click=ev=>bind(ev.target.closest('[data-stg]'));
  const key=ev=>{
    if(ev.repeat||ev.ctrlKey||ev.altKey||ev.metaKey||ev.defaultPrevented||ev.target.closest?.('input,select,textarea,[contenteditable="true"]'))return;
    const i='abcd'.indexOf(ev.key.toLowerCase()),k=i>=0?i:('1234'.indexOf(ev.key));
    if(k<0)return;
    const b=$(`[data-stg="answer"][data-v="${k}"]:not([disabled])`);
    if(b){ev.preventDefault();bind(b)}
  };
  root.addEventListener('click',click);document.addEventListener('keydown',key);
  ctx.onCleanup(()=>{root.removeEventListener('click',click);document.removeEventListener('keydown',key)});
  const btn=(action,html,v='',cls='')=>`<button type="button" class="stg-btn ${cls}" data-stg="${action}" data-v="${v}">${html}</button>`;
  const paint=html=>{root.innerHTML=`<section class="stg-root stg-${id}">${html}</section>`};
  const header=(n,text)=>`<div class="stg-head"><span>第 ${n+1} / ${rounds} 题</span><div class="stg-bar"><i style="width:${(n+1)/rounds*100}%"></i></div><strong>${text}</strong></div>`;
  const choices=opts=>`<div class="stg-opts ${opts.length===3?'stg-three':''}">${opts.map((o,i)=>btn('answer',`<kbd>${'ABCD'[i]}</kbd><span>${esc(o)}</span>`,i,'stg-option')).join('')}</div>`;
  const reveal=(opts,answer,chosen)=>{
    root.querySelectorAll('[data-stg="answer"]').forEach(b=>{
      b.disabled=true;
      if(opts[b.dataset.v]===answer)b.classList.add('stg-good');
      else if(+b.dataset.v===chosen)b.classList.add('stg-wrong');
    });
  };
  const next=(n)=>btn('next',n+1>=rounds?'查看成绩':'继续挑战');
  return {actions,rounds,esc,$,btn,paint,header,choices,reveal,next};
}

games.quick=ctx=>{
  const {rounds,actions,esc,$,btn,paint,header,choices,reveal,next}=make(ctx,'quick');
  let time=10,phase='setup',n=0,combo=0,best=0,word,opts,queue=[],left=0,stamp=0;
  const setup=()=>{
    paint(`<div class="stg-setup">${bolt}<h3>选择答题节奏</h3><p>看单词，选词义。每连对一题多得 2 分，单题最高 20 分。</p>
    <div class="stg-speeds">${[5,10,15,0].map(s=>btn('speed',s?s+' 秒':'不限时',s,s===time?'stg-selected':'')).join('')}</div>${btn('start','开始快答')}</div>`);
  };
  const tick=()=>{
    if(ctx.reading||ctx.suspended){stamp=performance.now();return}
    if(phase!=='play'||!time||document.hidden)return;
    const now=performance.now();left=Math.max(0,left-(now-stamp));stamp=now;
    const clock=$('.stg-digits');
    if(!clock)return;
    clock.textContent=(Math.ceil(left/100)/10).toFixed(1)+' s';
    const bar=$('.stg-fuse i');
    bar.style.transform='scaleX('+left/(time*1000)+')';
    if(left<=3000)bar.classList.add('stg-hot');
    if(left===0)submit(-1);
  };
  const visible=()=>{stamp=performance.now()};
  document.addEventListener('visibilitychange',visible);
  ctx.onCleanup(()=>document.removeEventListener('visibilitychange',visible));
  const play=()=>{
    if(!queue.length){
      queue=ctx.shuffle(ctx.words);
      if(queue.length>1&&queue[0].en===word?.en)queue.reverse();
    }
    word=queue.shift();
    const distractors=[...new Set(ctx.shuffle(ctx.words).filter(x=>x.zh!==word.zh&&x.en.toLowerCase()!==word.en.toLowerCase()).map(x=>x.zh))];
    opts=ctx.shuffle([word.zh,...distractors.slice(0,3)]);
    paint(`${header(n,`连击 × ${combo}`)}<div class="stg-arena">
    <div class="stg-speedtop">${bolt}<div class="stg-fuse"><i></i></div><span class="stg-digits">${time?time.toFixed(1)+' s':'不限时'}</span></div>
    <h3 class="stg-word" lang="en">${esc(word.en)}</h3>${btn('prompt','重听题目','','stg-listen')}
    ${choices(opts)}<div class="stg-result" aria-live="polite">选出单词的中文意思</div></div>`);
    phase='play';left=time*1000;stamp=performance.now();ctx.prompt(word.en);
  };
  function submit(i){
    if(phase!=='play')return;
    phase='feedback';
    const ok=opts[i]===word.zh;
    combo=ok?combo+1:0;best=Math.max(best,combo);
    const points=ok?Math.min(20,8+combo*2):0;
    reveal(opts,word.zh,i);
    $('.stg-head strong').textContent='连击 × '+combo;
    $('.stg-result').innerHTML=ok?`<strong>答对了！ +${points} 分</strong>`:
      `<strong>${i===-1?'时间到！':'再记一遍'} ${esc(word.en)} · ${esc(word.zh)}</strong>${next(n)}`;
    ctx.answer(ok,word,points);
    if(ok)ctx.later(advance,770);else {ctx.read(word.en);ctx.autoNext('[data-stg=next]',2600)}
  }
  function advance(){
    if(phase!=='feedback')return;
    phase='next';
    if(++n===rounds)return ctx.finish('最高连击 '+best+' 题');
    play();
  }
  actions.prompt=()=>ctx.say(word.en);
  actions.speed=v=>{if(phase==='setup'){time=+v;setup()}};
  actions.start=()=>{if(phase==='setup'){play();if(time)ctx.every(tick,50)}};
  actions.answer=v=>{tick();submit(+v)};
  actions.next=advance;
  setup();
};

games.tense=ctx=>{
  const {rounds,actions,esc,$,btn,paint,header,choices,reveal,next}=make(ctx,'tense');
  const selected=lessons.filter(lesson=>lesson.name===ctx.specialty);
  const deck=ctx.shuffle(ctx.lessons||(selected.length?selected:lessons)),types=new Set();
  let n=0,phase='play',lesson,opts,answer;
  const play=()=>{
    lesson=deck[n%deck.length];answer=lesson.opts[0];opts=ctx.shuffle(lesson.opts);
    const [left,right]=lesson.stem.split('___');
    paint(`${header(n,'时态时光机')}<div class="stg-arena">
      <div class="stg-context">${clock}<span>${ctx.lessons?'听题并选出最合适的填空':'根据时间线索，选出合适的动词形式'}</span></div>
      <div class="stg-sentence" lang="en">${esc(left)}<span class="stg-gap">___</span>${esc(right)}</div>${btn('prompt','重听题目','','stg-listen')}
      ${choices(opts)}<div class="stg-explain" aria-live="polite"></div></div>`);
    phase='play';ctx.prompt(lesson.stem.replace('___',' blank '));
  };
  actions.prompt=()=>ctx.say(lesson.stem.replace('___',phase==='play'?' blank ':answer));
  actions.answer=v=>{
    if(phase!=='play')return;
    phase='feedback'; const ok=opts[v]===answer;
    if(ok)types.add(lesson.name);
    reveal(opts,answer,+v);
    $('.stg-gap').textContent=answer;
    $('.stg-gap').classList.add('stg-filled');
    $('.stg-explain').innerHTML=`<div class="stg-note"><strong>${ok?'答对啦！':'正确答案是 '+esc(answer)+' · '}${lesson.name}</strong><p>${lesson.note}</p><p>${lesson.rule}</p></div>
    <div class="stg-controls">${btn('hear','朗读整句','','stg-minor')}${next(n)}</div>`;
    ctx.answer(ok,lesson.word);ctx.read(lesson.stem.replace('___',answer));
    ctx.autoNext('[data-stg=next]',4800);
  };
  actions.hear=()=>ctx.say(lesson.stem.replace('___',answer));
  actions.next=()=>{
    if(phase!=='feedback')return;
    phase='next';
    if(++n===Math.min(rounds,deck.length))return ctx.finish('掌握了 '+types.size+' 类知识点');
    play();
  };
  play();
};

games.verbs=ctx=>{
  const {rounds,actions,esc,$,btn,paint,header,choices,reveal,next}=make(ctx,'verbs');
  const selected=verbBank.filter(verb=>verb.forms[0].endsWith('ed')===(ctx.specialty==='regular'));
  const deck=ctx.shuffle(ctx.specialty&&selected.length?selected:verbBank);
  let n=0,phase='play',verb,opts,answer,leg,passed=0;
  const question=()=> 'Choose the '+['past tense','past participle','present participle'][leg]+' of '+verb.en+'.';
  const play=()=>{
    verb=deck[n%deck.length];leg=Math.floor(3*n/rounds);answer=verb.forms[leg];
    const pool=Array.from(new Set([verb.en,...verb.forms])).filter(x=>x!==answer);
    opts=ctx.shuffle([answer,...ctx.shuffle(pool).slice(0,2)]);
    paint(`${header(n,`已跨过 ${passed} 栏`)}<div class="stg-arena">
      <div class="stg-stages">${stages.map((s,i)=>`<span class="${i===leg?'stg-current':i<leg?'stg-done':''}">${s}</span>`).join('')}</div>
      ${scene}
      <div class="stg-prompt"><strong lang="en">${esc(verb.en)}</strong><span>${esc(verb.zh)}</span><span>选出<b>${stages[leg]}</b></span></div>${btn('prompt','重听题目','','stg-listen')}
      ${choices(opts)}<div class="stg-review" aria-live="polite"></div></div>`);
    phase='play';ctx.prompt(question());
  };
  actions.prompt=()=>ctx.say(question());
  actions.answer=v=>{
    if(phase!=='play')return;
    phase='feedback';const ok=opts[v]===answer;
    if(ok)passed++;
    reveal(opts,answer,+v);
    $('.stg-track').classList.add(ok?'stg-jump':'stg-stop');
    $('.stg-head strong').textContent='已跨过 '+passed+' 栏';
    $('.stg-review').innerHTML=`<div class="stg-forms">${stages.map((s,i)=>`<span class="${leg===i?'stg-active':''}">${s}<strong>${esc(verb.forms[i])}</strong></span>`).join('')}</div>
      <div class="stg-controls">${btn('hear','听读变形','','stg-minor')}${next(n)}</div>`;
    ctx.answer(ok,{en:verb.en,zh:verb.zh});
    ctx.read(answer);
    ctx.autoNext('[data-stg=next]',2800);
  };
  actions.hear=()=>ctx.say([verb.en,...verb.forms].join(', '));
  actions.next=()=>{
    if(phase!=='feedback')return;
    phase='next';
    if(++n===rounds)return ctx.finish('完成三段赛道，跨过 '+passed+' 栏！');
    play();
  };
  play();
};
})();
