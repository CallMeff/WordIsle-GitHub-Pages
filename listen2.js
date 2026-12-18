/* Word Isle · original listening activities */
(() => {
  'use strict';
  const games = window.Games = window.Games || {};

  // Each distractor answers a different kind of question. The target phrase is
  // also a complete example for the shell's vocabulary review.
  const talks = [
    ['name','名字','What is your name?','你叫什么名字？','My name is Lily.','我叫莉莉。','I am nine years old.','I live near the park.','问名字时用 My name is… 介绍自己。'],
    ['birthday','生日','When is your birthday?','你的生日是什么时候？','It is on May fifth.','我的生日是五月五日。','My cake is round.','I am ten.','When 要求说出时间，具体日期前用 on。'],
    ['weather','天气','What is the weather like today?','今天天气怎么样？','It is cloudy and cool.','多云，天气凉爽。','It is Tuesday.','It is half past two.','询问天气时，用 cloudy、cool 等词描述天气。'],
    ['spell','拼写','How do you spell the word duck?','鸭子的英文单词怎么拼？','D, U, C, K.','按顺序读出四个字母。','It is a bird.','I see two ducks.','听见 spell，就要按顺序说出字母。'],
    ['backpack','双肩包','Whose backpack is this?','这是谁的双肩包？','It is mine.','是我的。','It is blue.','It is very heavy.','Whose 问物品属于谁，mine 表示我的。'],
    ['library','图书馆','Where is the library?','图书馆在哪里？','It is next to the gym.','在体育馆旁边。','It opens at nine.','I like reading stories.','Where 问位置，next to 表示在旁边。'],
    ['breakfast','早餐','What do you eat for breakfast?','你早餐吃什么？','I have eggs and toast.','我吃鸡蛋和吐司。','I get up at six.','My kitchen is small.','What do you eat 问吃的食物。'],
    ['school','学校','How do you get to school?','你怎么去学校？','I go by bus.','我坐公共汽车去。','I study math.','My class has thirty students.','How 在这里问交通方式，by bus 表示坐公共汽车。'],
    ['brothers','兄弟','How many brothers do you have?','你有几个兄弟？','I have two brothers.','我有两个兄弟。','His name is Ben.','We play outside.','How many 后接可数名词复数，回答数量。'],
    ['color','颜色','What color is your new bike?','你的新自行车是什么颜色？','It is bright yellow.','是亮黄色的。','It is beside the tree.','It has two wheels.','听到 what color 就找颜色。'],
    ['music','音乐','Which subject do you like best, music or math?','音乐和数学，你最喜欢哪一科？','I like music best.','我最喜欢音乐。','The bell rings at noon.','Our classroom is big.','Which 让人从给出的选项里做选择。'],
    ['tired','疲倦的','Why are you so tired?','你为什么这么累？','Because I ran a long way.','因为我跑了很远。','It is a red ball.','We are in the park.','Why 问原因，可以用 because 开头来回答。'],
    ['window','窗户','Could you open the window, please?','请你把窗户打开，好吗？','Sure, I will open it now.','当然，我这就打开。','The window is square.','I am ten years old.','Could you…? 在这里是礼貌地请人帮忙。'],
    ['time','时间','What time is it now?','现在几点了？','It is a quarter past six.','现在六点一刻。','It is Friday.','It is winter.','What time 问钟点，a quarter past 表示过了一刻钟。'],
    ['cost','价格为','How much does this kite cost?','这个风筝多少钱？','It costs five dollars.','五美元。','It flies very high.','It is shaped like a bird.','How much 和 cost 连用时询问价格。'],
    ['pencil','铅笔','May I borrow your pencil?','我可以借你的铅笔吗？','Of course. Here you are.','当然可以，给你。','My favorite sport is tennis.','It is Wednesday.','May I…? 表示请求允许，Here you are 表示递上物品。'],
    ['reading','阅读','What are you reading right now?','你现在正在读什么？','I am reading a story about whales.','我在读一个关于鲸鱼的故事。','I am seven years old.','I can run fast.','问题问正在读的内容，用 am reading 回答。'],
    ['weekend','周末','What did you do last weekend?','你上周末做了什么？','I visited my uncle.','我去看望了叔叔。','I will go swimming tomorrow.','I am doing homework now.','Last weekend 指过去，visited 是 visit 的过去式。'],
    ['tomorrow','明天','What will you do tomorrow?','你明天打算做什么？','I will plant a tree.','我要种一棵树。','I made a cake yesterday.','I am in class now.','Tomorrow 指未来，will 后跟动词原形。'],
    ['often','经常','How often do you play tennis?','你多久打一次网球？','Twice a week.','每周两次。','For two hours.','At the sports center.','How often 问频率，twice a week 表示每周两次。'],
    ['soup','汤','How does the soup taste?','汤尝起来怎么样？','It tastes a little salty.','有一点咸。','It is on the table.','This is my spoon.','Taste 后面可以接形容词，描述味道。'],
    ['picnic','野餐','Where shall we have our picnic?','我们去哪里野餐呢？','Let us go to the lake.','我们去湖边吧。','I brought some bread.','It is lunchtime.','Where 问地点，to the lake 表示去湖边。'],
    ['teacher','老师','Who is your English teacher?','谁是你的英语老师？','Miss Green teaches us English.','格林老师教我们英语。','I have English on Monday.','I like English songs.','Who 问的是人。'],
    ['family','家人','How many people are in your family?','你家有几口人？','There are five of us.','我们家有五口人。','We live in a small house.','My sister likes music.','How many people 问人数，five of us 表示我们五人。'],
    ['sleep','睡觉','Where does your cat sleep?','你的猫睡在哪里？','She sleeps in a basket.','它睡在篮子里。','She likes fish.','She is two years old.','Where 问睡觉的地点，in a basket 表示在篮子里。'],
    ['juice','果汁','Would you like milk or juice?','你想喝牛奶还是果汁？','Juice, please.','请给我果汁。','It is seven o’clock.','I have a blue cup.','两种饮品之间用 or 连接，回答时直接说想要的那一种。'],
    ['season','季节','Which season comes after spring?','春天之后是哪个季节？','Summer comes next.','接下来是夏天。','Winter comes next.','Autumn comes next.','After spring 是在春天之后，接下来就是夏天。'],
    ['socks','袜子','What are you wearing on your feet?','你脚上穿着什么？','I am wearing red socks.','我穿着红袜子。','I am wearing a hat.','I am wearing blue gloves.','On your feet 指脚上，socks 是袜子。'],
    ['ticket','票','Where can I buy a train ticket?','我在哪里可以买到火车票？','At the ticket office.','在售票处。','The train is very fast.','It leaves at eight.','Where 问购票地点，ticket office 是售票处。'],
    ['birthday','生日','What would you like for your birthday?','你过生日想要什么礼物？','I would like a new camera.','我想要一台新相机。','My birthday is in June.','I am eleven years old.','What would you like 询问想要什么。'],
    ['coat','外套','Why are you wearing a coat?','你为什么穿着外套？','Because it is cold outside.','因为外面很冷。','My shoes are new.','It is my coat.','Why 问原因，回答要解释穿外套的理由。'],
    ['swim','游泳','Can you swim across the pool?','你能游到泳池对面吗？','Yes, I can.','是的，我能。','I am twelve.','I have two towels.','Can you…? 问能力时，可以用 Yes, I can 回答。'],
    ['finish','结束','When does your art class finish?','你的美术课什么时候结束？','It ends at four.','四点结束。','We draw flowers.','Our art room is upstairs.','When 在这里问下课时间，finish 和 end 都表示结束。'],
    ['from','来自','Where are you from?','你来自哪里？','I am from China.','我来自中国。','My name is Leo.','I am reading now.','Where…from 问来自哪里，from 后面接地点。'],
    ['long','长的','How long is this ruler?','这把尺子有多长？','It is thirty centimeters long.','有三十厘米长。','It is on my desk.','It is made of wood.','How long 询问物体长度，要说出数字和长度单位。'],
    ['fruit','水果','Which fruit is yellow and sour, a lemon or a grape?','柠檬和葡萄，哪种水果又黄又酸？','A lemon.','柠檬。','A purple grape.','A red strawberry.','抓住 yellow 和 sour 两条线索，选出符合描述的水果。']
  ].map(([en,zh,q,cn,a,translation,b,c,tip])=>({word:{en,zh,sentence:q,cn},q,cn,a,translation,opts:[a,b,c],tip}));

  const svg=(cls,view,body)=>`<svg class="ib-${cls}" viewBox="0 0 ${view}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const line=body=>svg('ico','24 24',`<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none">${body}</g>`);
  const speaker=line('<path d="M3 9v6h4l5 4V5L7 9H3Zm13-1q4 4 0 8m3-11q7 7 0 14"/>');
  const eye=line('<path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>');
  const headphones=line('<path d="M3 17v-5a9 9 0 0 1 18 0v5"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>');
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const waves=`<span class="ib-wave" aria-hidden="true">${repeat(9,i=>`<i style="--ib-phase:${-i*.15}s"></i>`)}</span>`;

  const dolphin=svg('dolphin','280 190',`
    <defs><linearGradient id="ib-water" x2="0" y2="1"><stop stop-color="#83f7fc"/><stop offset=".4" stop-color="#46baf5"/><stop offset="1" stop-color="#2972ea"/></linearGradient></defs>
    <g stroke="#2062be" stroke-width="3.5" stroke-linejoin="round">
      <path d="M122 65Q95 25 66 37Q82 52 78 89" fill="#3195ed"/>
      <g class="ib-tail"><path d="M50 135Q8 145 13 103Q39 112 50 124Q41 96 67 88Q75 122 53 143Z" fill="url(#ib-water)"/></g>
      <path d="M45 132Q58 125 69 98C87 50 132 24 180 34Q223 44 231 85Q268 78 266 94C264 109 243 121 219 124Q188 162 130 143Q95 132 73 143Q56 149 45 132Z" fill="url(#ib-water)"/>
      <path d="M53 136Q80 140 111 118Q144 91 195 107Q214 113 236 105L260 96Q259 109 218 122Q189 158 130 141Q99 128 71 142Q59 145 53 136" fill="#f4ffff" stroke="none"/>
      <path d="M125 112Q148 151 96 168Q117 150 99 125" fill="url(#ib-water)"/>
      <path d="M176 103Q198 122 232 105" fill="none" stroke="#1a438d" stroke-linecap="round"/>
      <path d="M183 110Q201 142 216 111Q199 116 183 110Z" fill="#984075" stroke-width="2"/>
      <path d="M191 118Q199 114 209 120Q199 130 191 118Z" fill="#ff9696" stroke="none"/>
    </g>
    <ellipse cx="162" cy="100" rx="14" ry="7" fill="#ffa2b6"/><ellipse cx="178" cy="80" rx="11" ry="14" fill="#133e73"/>
    <circle cx="174" cy="75" r="4.6" fill="white"/><circle cx="182" cy="85" r="2.8" fill="#adf6fa"/>
    <path d="M118 56Q151 34 185 45" fill="none" stroke="#c7ffff" stroke-width="7" stroke-linecap="round"/>
    <circle cx="103" cy="68" r="5" fill="#c7ffff"/><circle cx="92" cy="79" r="3.5" fill="#c7ffff"/>
    <g transform="translate(197,23) rotate(12)" fill="#ffc941" stroke="#f78633" stroke-width="2.5"><path d="M0 0 6 10 18 11 10 20 12 31 0 26-11 31-9 20-17 11-5 10Z"/><path stroke="#fff4b3" d="M-8 14H-3L0 9" fill="none" stroke-linecap="round"/></g>`);
  const jelly=svg('jelly','135 165',`
    <defs><linearGradient id="ib-candy" x2="0" y2="1"><stop stop-color="#ffe3f2"/><stop offset=".45" stop-color="#ff9be3"/><stop offset="1" stop-color="#cc77f4"/></linearGradient></defs>
    <g class="ib-tendrils" fill="none" stroke-linecap="round" stroke-width="10">
      ${repeat(4,i=>`<path d="M${32+i*24} 75q-17 15 0 29t-4 ${26+(i%2)*13}" stroke="${i%2?'#ffb1e9':'#cda5ff'}"/>`)}
    </g>
    <path fill="url(#ib-candy)" stroke="#fff8" stroke-width="4" d="M9 77Q2 13 68 8Q128 12 125 74Q115 99 95 80Q83 98 68 81Q53 99 37 80Q21 99 9 77Z"/>
    <ellipse cx="47" cy="56" rx="5" ry="8" fill="#472b78"/><ellipse cx="86" cy="56" rx="5" ry="8" fill="#472b78"/>
    <path d="M59 64q8 10 16 0" fill="none" stroke="#472b78" stroke-width="4" stroke-linecap="round"/>
    <g fill="#fc79ae"><ellipse cx="34" cy="65" rx="9" ry="5"/><ellipse cx="100" cy="65" rx="9" ry="5"/></g>
    <path d="M28 43Q35 24 55 23" stroke="white" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="71" cy="23" r="4" fill="white"/>`);
  const floor=svg('ocean','1000 108',`
    <path d="M0 34Q95 80 204 69T450 82T710 68T1000 23V108H0" fill="#1472cb" opacity=".65"/>
    <path d="M0 91Q150 51 304 88T628 87T1000 68V108H0" fill="#0c62b7"/>
    ${[0,1].map(i=>`<g transform="translate(${i?995:5} 105) scale(${i?-1:1},1)"><path d="M32 5Q-12-39 9-62Q33-56 30-21Q20-78 42-92Q60-77 40-21Q54-58 72-47Q79-28 37 5" fill="#34e6bc"/><path d="M115 4Q83-68 105-62T122-15Q139-63 154-52T130 6" fill="#06a39f"/>
     <path d="M72 9V-66M72-23Q48-20 49-42M72-38Q92-33 91-56" stroke="#ff8c88" stroke-width="12" stroke-linecap="round" fill="none"/>
     <path d="m177-26 7 11 14 1-9 10 2 14-14-7-12 7 1-14-9-10 14-1Z" fill="#ffe364"/></g>`).join('')}`);
  const sea=`${floor}${dolphin}${jelly}<div class="ib-bubbles">${repeat(22,i=>`<i style="left:${(i*37)%98}%;width:${6+(i*13)%21}px;animation-delay:-${i*.87}s;animation-duration:${5+i%5}s"></i>`)}</div>`;
  // All four lamps and pulse rings share the 500 ms countdown beat.
  const spectrum=side=>`<div class="ib-spectrum ib-spectrum${side}" aria-hidden="true">
    <div class="ib-bars">${repeat(39,i=>`<i style="--peak:${Math.round(12+Math.sin(i/38*Math.PI)*(24+Math.pow(Math.cos(i*.38),2)*41+Math.cos(i*3.4)*15))}%;--delay:${-(i%12)/24}s"></i>`)}</div>
    <svg viewBox="0 0 420 120" preserveAspectRatio="none">
      ${repeat(4,i=>`<path d="M0 62 C54 62 85 ${32+i*12} 114 62 S165 ${138-i*15} 206 62 274 ${-39+i*24} 311 62 369 57 420 62" fill="none" stroke="currentColor" stroke-width="${i===0?2:1}" opacity="${1-i*.2}"/>`)}
    </svg>
  </div>`;
  const band=`<div class="ib-orbit" aria-hidden="true"></div>${spectrum(0)}${spectrum(1)}`;
  const dial=svg('disc','220 220',`
    <circle cx="110" cy="110" r="106" stroke="currentColor" stroke-width="1" stroke-opacity=".52" fill="none"/>
    <circle cx="110" cy="110" r="101" stroke="currentColor" stroke-dasharray="1.1 4.19" stroke-width="4" stroke-opacity=".57" fill="none"/>
    <circle cx="110" cy="110" r="95" stroke="currentColor" stroke-dasharray="55 10 25 60" stroke-width="2" fill="none"/>
    <circle cx="110" cy="110" r="89" stroke="currentColor" stroke-opacity=".35" stroke-width="1.4" fill="none"/>
    <path d="M90 19Q110 13 130 19M90 201Q110 207 130 201" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>
  `);
  const tempo=`<div class="ib-tempo"><div aria-hidden="true">${repeat(4,i=>`<i style="--delay:${i*.5}s"></i>`)}</div>120 BPM</div>`;
  const signal=svg('signal','38 26','<g fill="currentColor"><path d="M1 23 12 3h6L7 23zM11 23 22 3h6L17 23zM21 23 32 3h5L26 23z"/></g>');
  const keys=['ASD','JKL'],team=['Blue','Orange'];
  const spelling=en=>en.toLowerCase().replace(/[^a-z]/g,'');
  // Do not pit common homophones against each other in an audio-only round.
  const sameSound=new Map();
  for(const group of [
    'two to too','four for fore','won one','ate eight','bye buy by','see sea','son sun','eye i',
    'red read reed','blue blew','bear bare','deer dear','here hear','where wear ware','tail tale',
    'there their theyre','whos whose','your youre','right write rite','new knew','no know',
    'week weak','meet meat','plain plane','hour our','be bee','pair pear pare',
    'which witch','night knight','flower flour','whole hole','road rode','weight wait',
    'threw through','break brake','mail male','peace piece','rain reign rein','sell cell',
    'wood would','weather whether','board bored','fair fare','hi high',
    'way weigh','allowed aloud','stair stare','great grate','made maid','sail sale',
    'pale pail','so sew sow','toe tow','die dye','past passed','sonny sunny',
    'steel steal','ball bawl','flew flu','beach beech','morning mourning',
    'aunt ant','some sum','close clothes','rose rows','beet beat'
  ]) for(const item of group.split(' '))sameSound.set(spelling(item),group);
  const soundKey=en=>en.toLowerCase().trim().split(/[ -]+/).map(w=>sameSound.get(spelling(w))||spelling(w)).join('|');
  const neighbors=[
    'cat cap cut bat hat','dog dig log fog','bird bed bread beard','fish dish wish fin',
    'ship sheep shop chip','pig pin big pick','duck luck dark deck','mouse mouth house',
    'horse house hose','white light kite night','blue glue black','green three tree',
    'brown crown down','boat coat goat boot','rain train brain','rice nice ride ice',
    'look book cook lock','sun run fun sing','cold gold hold old','school cool pool',
    'apple purple orange','chair hair share','socks box fox','walk talk work',
    'play day stay','cake take lake','please peas cheese','snack snake snow',
    'glass grass class','pen ten hen pan','pear bear peach','shirt skirt short',
    'five fine fire','nine line mine','six sick fix','jump bump lamp','bag back bad',
    'window winter water','mother brother father','tiger timer bigger','rabbit carrot parrot'
  ].map(s=>s.split(' '));
  function beatChoices(word,pool,shuffle){
    const target=spelling(word.en),parts=word.en.trim().split(/[ -]+/).length;
    const seen=new Set([target]),heard=new Set([soundKey(word.en)]);
    const nearby=neighbors.filter(list=>list.includes(target)).flat();
    const extras=[...nearby,'star','bright','wave','rock','music','rainbow','ice cream','ice cube','green tea','school bus','play outside','basketball','playground','butterfly'];
    const rank=(w,bonus)=>{
      const key=spelling(w.en),delta=Math.abs(target.length-key.length);
      let first=0,last=0;
      while(first<3 && target[first] && target[first]===key[first])first++;
      while(last<3 && target.at(-1-last) && target.at(-1-last)===key.at(-1-last))last++;
      return bonus+first*3+last*2-Math.min(delta,10)*1.6+(parts===w.en.trim().split(/[ -]+/).length?4:0);
    };
    // Favor the selected deck, supplementing sparse decks with real English words.
    const options=shuffle([
      ...pool.map(w=>({w,rank:rank(w,4)})),
      ...extras.map(en=>({w:{en},rank:rank({en},nearby.includes(en)?3:0)}))
    ]).sort((a,b)=>b.rank-a.rank);
    const trio=[word];
    for(const {w} of options){
      const key=spelling(w.en),sound=soundKey(w.en);
      if(!key||seen.has(key)||heard.has(sound))continue;
      trio.push(w);seen.add(key);heard.add(sound);
      if(trio.length===3)break;
    }
    const left=shuffle(trio),shift=shuffle([1,2])[0];
    return [left,left.slice(shift).concat(left.slice(0,shift))];
  }
  function mount(ctx,duet){
    const {root,rounds,shuffle,esc}=ctx;
    const pick=s=>root.querySelector('.ib-'+s);
    const btn=(op,label,cls='',attrs='')=>`<button type="button" class="ib-btn ${cls}" data-ib="${op}" ${attrs}>${label}</button>`;
    const groups={
      people:new Set(['name','birthday','brothers','family','from','tired','teacher']),
      school:new Set(['spell','backpack','library','school','music','window','time','pencil','reading','finish','long']),
      life:new Set(['weather','breakfast','color','cost','weekend','tomorrow','often','soup','picnic','sleep','juice','season','socks','ticket','coat','swim','fruit'])
    };
    const group=groups[ctx.specialty];
    const pool=duet?ctx.words:group?talks.filter(entry=>group.has(entry.word.en)):talks;
    let bag=[],n=0,stopped=false,phase='loading',serial=0,word,question,choices,selected,countdown=0,showText=false;
    const scores=[0,0],hits=[0,0],gains=[0,0];
    const isActive=t=>!stopped && t===serial;
    root.innerHTML=`<section class="ib-shell ${duet?'ib-beat':'ib-reef'}" ${duet?'lang="en" aria-label="Beat Duel"':''}>
      <div class="ib-info">${duet?tempo:''}<b class="ib-round"></b><div class="ib-steps">${repeat(rounds,()=>'<i></i>')}</div>
      <span>${duet?'First correct +12 · Next correct +10':'听海豚提问，选一句合适的回答'}</span></div>
      <div class="ib-scene">${duet?band:sea}<div class="ib-mic"></div></div>
      <div class="ib-play"></div><div class="ib-note" aria-live="polite"></div>
    </section>`;
    function drawMic(){
      const reading=phase==='reading', counting=phase==='counting', done=phase==='done';
      const sentence=duet?word.en:question.q;
      if(duet){
        const memory=phase==='memory';
        const title=counting?`<span class="ib-number">${countdown}</span>`:
          memory||done?`<span class="ib-word">${esc(sentence)}</span>`:
          reading?`<span class="ib-listen">Listen</span>${waves}`:`${headphones} Hit the word`;
        const control=counting?'Get ready':memory?'Remember the word':
          (reading?'':btn('replay',speaker+'Replay'))+(done?'':btn('show',eye+'Show word'));
        pick('mic').innerHTML=`<div class="ib-prompt" aria-live="polite">${title}</div><div class="ib-options">${control}</div>`;
        return;
      }
      const title=showText||done?`<span lang="en">${esc(sentence)}</span>`:reading?waves:`${headphones} 你会怎么回答？`;
      pick('mic').innerHTML=`<div class="ib-prompt" aria-live="polite">${title}</div>
        <div class="ib-options">${reading?btn('show',eye+'跳过并看原文'):btn('replay',speaker+'重听问题')+(!done&&!showText?btn('show',eye+'看原文'):'')}</div>`;
    }
    function renderPads(){
      if(!duet){
        pick('play').innerHTML=`<div class="ib-sentences">${choices.map((a,i)=>btn('answer',`<kbd>${'ABC'[i]}</kbd><span lang="en">${esc(a)}</span>`,'ib-answer',`data-idx="${i}" disabled`)).join('')}</div>`;
      }else{
        pick('play').innerHTML=`<div class="ib-duet">${[0,1].map(p=>`<div class="ib-team ib-team${p}" role="group" aria-label="${team[p]} team">
          <div class="ib-teamtop"><b>${signal}${team[p]}</b><strong class="ib-score${p}">${scores[p]} pts</strong></div>
          <div class="ib-pad">${choices[p].map((w,i)=>btn('answer',`<i class="ib-skin" aria-hidden="true">${dial}</i><kbd>${keys[p][i]}</kbd><span></span>`,'ib-answer',`data-side="${p}" data-idx="${i}" data-width="${w.en.length>15?2:w.en.length>8?1:0}" aria-keyshortcuts="${keys[p][i]}" disabled`)).join('')}</div>
          <div class="ib-lock ib-lock${p}" role="status"></div></div>`).join('')}</div>`;
      }
    }
    function update(){
      drawMic();
      const done=phase==='done';
      pick('shell').dataset.phase=phase;
      root.querySelectorAll('.ib-answer').forEach(b=>{
        const i=+b.dataset.idx,p=+(b.dataset.side||0);
        const right=duet?choices[p][i]===word:choices[i]===question.a;
        if(duet){
          const visible=done||phase==='play';
          b.querySelector('span').textContent=visible?choices[p][i].en:'';
          b.setAttribute('aria-hidden',String(!visible));
        }
        b.disabled=phase!=='play'||selected[p]!=null;
        b.classList.toggle('ib-locked',!duet&&!done&&selected[p]===i);
        b.classList.toggle('ib-correct',done&&right);
        b.classList.toggle('ib-mistake',done&&!right&&selected[p]===i);
      });
      if(duet)for(let p=0;p<2;p++){
        pick('score'+p).textContent=scores[p]+' pts';
        pick('team'+p).classList.toggle('ib-submitted',!done&&selected[p]!=null);
        pick('lock'+p).textContent=done?(gains[p]===12?'First! +12':gains[p]?'Correct! +10':'Missed · +0'):selected[p]!=null?'Locked in':phase==='play'?`Tap or press ${keys[p].split('').join(' ')}`:'Get ready';
      }
    }
    const sendNext=()=>btn('next',duet?(n+1===rounds?'Results':'Next round'):(n+1===rounds?'查看成绩':'下一题'),'ib-next');
    function feedback(){
      const ok=gains[0]>0;
      const result=duet?`<strong>${gains[0]===gains[1]?'No points this round':team[+(gains[1]>gains[0])]+' wins the round!'}</strong>`:
        `<div class="ib-explain"><b>${ok?'答对啦！':'听听正确回答'}</b> ${esc(question.cn)}<p><strong lang="en">${esc(question.a)}</strong>　${esc(question.translation)}</p><small>${esc(question.tip)}</small></div>`;
      pick('note').innerHTML=`<div class="ib-feedback">${result}<div class="ib-actions">${duet?'':btn('response',speaker+'听回答','ib-model')}${sendNext()}</div></div>`;
      pick('steps').children[n].className=duet?gains.some(Boolean)?'ib-hit':'ib-miss':ok?'ib-hit':'ib-miss';
    }
    function choose(p,i){
      if(stopped||phase!=='play'||selected[p]!=null||i<0||i>2||(duet&&ctx.suspended))return;
      const right=duet?choices[p][i]===word:choices[i]===question.a;
      selected[p]=i;gains[p]=right?(duet&&!gains[1-p]?12:10):0;
      // A single submission must not disclose the answer through points, sound or color.
      if(duet&&selected[1-p]==null){
        window.IsleMusic?.tone?.([p?196:165],.065);
        update();return
      }
      phase='done';serial++;ctx.stopVoice();
      for(const side of duet?[1-p,p]:[0]){
        scores[side]+=gains[side];if(gains[side])hits[side]++;
        ctx.answer(gains[side]>0,word,gains[side]);
      }
      update();
      if(phase==='done'){
        feedback();
        ctx.autoNext('[data-ib=next]',duet?2250:3400);
        if(!duet){
          const t=serial;
          ctx.later(()=>{if(isActive(t))ctx.read(question.a).catch(()=>{})},390)
        }
      }
    }
    function openAnswers(t){
      if(!isActive(t))return;
      if(duet&&selected.every(i=>i==null)){
        phase='counting';countdown=3;
        function count(){
          if(!isActive(t))return;
          if(countdown===0){phase='play';update();return}
          window.IsleMusic?.tone?.([countdown===1?660:440],.045);
          update();countdown--;
          ctx.later(count,500)
        }
        count()
      }else{phase='play';update()}
    }
    function flashWord(t){
      if(!isActive(t))return;
      phase='memory';update();
      ctx.later(()=>openAnswers(t),Math.min(3200,1300+word.en.length*72));
    }
    async function read(manual=false){
      const t=++serial;
      ctx.stopVoice();
      phase='reading';update();
      let spoken=false;
      try{spoken=await (manual?ctx.say:ctx.read)(duet?word.en:question.q)}catch{}
      if(!isActive(t))return;
      if(duet&&!spoken){flashWord(t);return}
      if(!spoken)showText=true;
      openAnswers(t);
    }
    function begin(){
      if(!bag.length)bag=shuffle(pool);
      question=bag.pop();word=duet?question:question.word;
      choices=duet?beatChoices(word,pool,shuffle):shuffle(question.opts);
      selected=[null,null];gains.fill(0);showText=false;
      pick('round').textContent=duet?`Round ${n+1} / ${rounds}`:`第 ${n+1} / ${rounds} 题`;
      pick('steps').children[n].className='ib-now';
      pick('note').innerHTML='';renderPads();read();
    }
    function action(el){
      if(stopped||!el||el.disabled||!root.contains(el)||(duet&&ctx.suspended))return;
      const {ib,side,idx}=el.dataset;
      switch(ib){
        case 'show':
          if(phase!=='reading'&&phase!=='play')return;
          if(duet){++serial;ctx.stopVoice();flashWord(serial);return}
          showText=true;
          if(phase==='reading'){++serial;ctx.stopVoice();openAnswers(serial)}else drawMic();
          break;
        case 'replay':
          if(phase==='done'){serial++;ctx.say(duet?word.en:question.q)}
          else if(phase==='play')read(true);
          break;
        case 'response':if(!duet&&phase==='done'){serial++;ctx.say(question.a)}break;
        case 'answer':choose(+(side||0),+idx);break;
        case 'next':
          if(phase!=='done')return;
          ++serial;ctx.stopVoice();phase='loading';
          if(++n<rounds){begin();return}
          const note=duet?`Blue ${scores[0]} pts · Orange ${scores[1]} pts · ${scores[0]===scores[1]?"It's a tie!":team[+(scores[1]>scores[0])]+' wins!'}`:`听懂了 ${hits[0]} 组对话！`;
          ctx.finish(note);
      }
    }
    const click=e=>action(e.target.closest('[data-ib]'));
    const down=e=>{
      if(!duet||e.button!==0)return;
      const el=e.target.closest('[data-ib="answer"]');
      if(!el||el.disabled)return;
      e.preventDefault();action(el)
    };
    const keyboard=e=>{
      if(stopped||e.repeat||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,select,textarea,[contenteditable="true"],dialog')||document.querySelector('dialog[open]'))return;
      const k=e.key.toUpperCase();
      if(k.length!==1||phase!=='play')return;
      const labels=duet?keys:['ABC'];
      for(let p=0;p<labels.length;p++){const i=labels[p].indexOf(k);if(i!==-1){e.preventDefault();choose(p,i);return}}
    };
    root.addEventListener('click',click);root.addEventListener('pointerdown',down);document.addEventListener('keydown',keyboard);
    ctx.onCleanup(()=>{
      stopped=true;serial++;ctx.stopVoice();
      root.removeEventListener('click',click);root.removeEventListener('pointerdown',down);document.removeEventListener('keydown',keyboard)
    });
    begin();
  }
  games.reef=ctx=>mount(ctx,false);
  games.beat=ctx=>mount(ctx,true);
})();

