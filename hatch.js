/* A three-pass practice route shared by the lobby, the pupils' collection and game reports. */
(()=>{
 'use strict';
 const friends=[
  ['Pip','奶糖兔','#ffedf3','#f5a6c2','#cf719d'],
  ['Mochi','薄荷龙','#d8ffed','#6ed3b6','#2ba59c'],
  ['Sunny','布丁鸡','#fff7bb','#ffc05e','#ef8e37'],
  ['Maple','枫糖狐','#ffdf9e','#ff9867','#e26049'],
  ['Blue','蓝莓熊','#e2f5ff','#96bbf6','#6787d9'],
  ['Luna','星星猫','#eee5ff','#b5a6f6','#875bc9']
 ];
 let serial=0;
 const star='<path d="m0-9 2.7 5.6 6.2.9-4.5 4.4 1.1 6.2L0 5.2-5.6 8l1.1-6.1-4.5-4.4 6.2-.9Z" fill="#ffe172" stroke="#e9902e" stroke-width="1" stroke-linejoin="round"/>';
 function portrait(index,egg=false,cracks=0){
  const k=++serial,[name,,light,mid,deep]=friends[index],body=`url(#nest-color-${k})`;
  const ears=[
   '<ellipse cx="34" cy="30" rx="14" ry="27" transform="rotate(-18 34 30)"/><ellipse cx="34" cy="31" rx="6" ry="20" transform="rotate(-18 34 31)" fill="#ffa4b7" stroke="none"/>',
   '<path d="M35 50Q4 14 4 31q-1 7 10 15Q0 42 4 53q1 6 11 7-15 10 0 13l20-7" fill="#ffadad" stroke="#ed837e"/><path d="M37 40Q21 1 41 15L51 38Z"/>',
   '<path d="M58 35Q26 5 54 14L65 25" fill="#ff9563" stroke="none"/>',
   '<path d="M17 55Q6 1 23 12L55 35Z"/><path d="m24 46-3-24 23 14" fill="#ffe5d6" stroke="none"/>',
   '<circle cx="27" cy="38" r="18"/><circle cx="27" cy="38" r="10" fill="#ffc9cc" stroke="none"/>',
   '<path d="M18 50q-6-53 15-33l18 18Z"/><path d="m26 43-1-20 15 15" fill="#ffbabb" stroke="none"/>'
  ][index];
  const mirror=shape=>shape+'<g transform="translate(120 0) scale(-1 1)">'+shape+'</g>';
  const shell=`<path d="M60 10C32 10 15 56 17 79c3 45 83 45 86 0C105 56 88 10 60 10Z" fill="${body}" stroke="${deep}" stroke-width="3"/>
   <path d="M19 68q12 18 22 3 10 21 20 4 11 17 21-3 11 12 19-4" fill="none" stroke="#fff8dd" stroke-width="9"/>
   <ellipse cx="42" cy="34" rx="7" ry="13" transform="rotate(33 42 34)" fill="white" opacity=".84"/>
   <circle cx="83" cy="52" r="6" fill="${deep}" opacity=".5"/><circle cx="40" cy="91" r="5" fill="#fff9"/>
   <g transform="translate(57 58) rotate(9) scale(1.5)">${star}</g>
   ${cracks?'<path d="M67 12 55 29l15 2-6 13'+(cracks>1?'m-46 37 14-10-5-8 13-5':'')+'" fill="none" stroke="#774763" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>':''}`;
  const face=`<g fill="${body}" stroke="${deep}" stroke-width="2.6">${mirror(ears)}
   <path d="M15 73C12 47 32 29 60 29s48 18 45 44c-2 43-88 43-90 0Z"/></g>
   ${index===3?'<path d="M16 71q22-6 44 11 20-17 44-11c-1 43-85 44-88 0" fill="#fff5df"/>':''}
   <g>${mirror('<ellipse cx="31" cy="81" rx="9" ry="5" fill="#ff879b" opacity=".72"/><ellipse cx="41" cy="68" rx="8" ry="10" fill="#382942"/><circle cx="39" cy="64" r="3.4" fill="white"/><circle cx="44" cy="72" r="1.8" fill="white"/>')}</g>
   ${index===2?'<path d="m50 78 10-6 10 6-10 7Z" fill="#fa9155" stroke="#cf703b" stroke-width="2"/>':'<path d="M53 80q4 7 7-1 3 8 7 1" fill="none" stroke="#52344a" stroke-linecap="round" stroke-width="3"/><ellipse cx="60" cy="76" rx="4.4" ry="3" fill="#653746"/>'}
   <path d="M32 100Q61 112 88 100l-1 9q-28 10-54 0Z" fill="${deep}"/><g transform="translate(73 107)">${star}</g>
   ${index===5?'<g transform="translate(83 40) rotate(18)">'+star+'</g>':''}`;
  return `<svg class="nest-art" viewBox="0 0 120 124" role="img" aria-label="${egg?'彩蛋':name}"><defs><radialGradient id="nest-color-${k}" cx=".36" cy=".29" r=".85"><stop stop-color="${light}"/><stop offset=".66" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/></radialGradient></defs>${egg?shell:face}</svg>`
 }
 const collection=album=>friends.filter((_,i)=>album?.[i]).length;
 const invite=(album,next)=>`${portrait(next??collection(album)%6,true)}<span>云岛孵化记<small>我的伙伴 ${collection(album)} / 6</small></span>`;
 const prize=i=>`<div class="nest-prize">${portrait(i)}<strong>${friends[i][0]} · ${friends[i][1]}</strong></div>`;
 const recap=(words,e,icon)=>`<div class="nest-recap">${words.map(w=>`<button type="button" data-do="nestHear" data-value="${e(w.en)}" lang="en">${icon('sound',16)} ${e(w.en)}<small lang="zh-CN">${e(w.zh)}</small></button>`).join('')}</div>`;
 function album(saved,next){
  const found=collection(saved);
  return `<div class="nest-guide">${portrait(next??found%6,true)}<div><strong>${found===6?'和 '+friends[next||0][0]+' 一起收集新词':'3 个单词，孵出 1 位伙伴'}</strong><p>拨云找词、转动字母锁、弹射泡泡。<br>双人可以轮流闯关，一起孵蛋。</p></div></div>
   <div class="nest-label">伙伴图鉴 <b>${found} / 6</b></div>
   <div class="nest-pets">${friends.map(([name],i)=>`<button data-do="nestPet" data-value="${i}" ${saved?.[i]?'aria-pressed="false"':'disabled'}>${portrait(i,!saved?.[i])}${saved?.[i]?name:'?'}</button>`).join('')}</div>
   <div id="nest-inspect">${found?'点小伙伴，听它收藏的单词。':'完成 9 次挑战，第一颗彩蛋就会破壳。'}</div>`
 }
 function inspect(modal,saved,i,e,icon){
  if(!saved?.[i])return;
  modal.querySelectorAll('[data-do=nestPet]:enabled').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.value===i)));
  modal.querySelector('#nest-inspect').innerHTML=recap(saved[i],e,icon)
 }
 const key=w=>w.en.toLowerCase();
 function eligible(words=[]){
  const seen=new Set();
  return words.filter(w=>{
   if(!w?.en||!w.zh||w.en.length>28||!/^[a-z]+(?:[ '-][a-z]+)*$/i.test(w.en)||seen.has(key(w)))return false;
   seen.add(key(w));return true
  })
 }
 function plan(ctx,opts){
  const familiar=new Set(Object.values(opts.album||{}).flat().map(key));
  const needs=new Set(opts.wrong.filter(w=>w?.en).map(key));
  const rank=w=>needs.has(key(w))?0:familiar.has(key(w))?2:1;
  const pool=eligible([...opts.rescue,...ctx.words.slice().sort((a,b)=>rank(a)-rank(b))]);
  const targets=pool.slice(0,3);
  // A rare non-alphabetic class list can still play using island words.
  if(targets.length<3){
   const extras=eligible([...pool,...window.DECKS[0].words]).slice(pool.length,3);
   targets.push(...extras);pool.push(...extras)
  }
  const queue=[...targets];
  for(let stage=1;stage<3;stage++){
   const next=ctx.shuffle(targets);
   if(next[0]===queue.at(-1))next.push(next.shift());
   queue.push(...next)
  }
  const friend=opts.next??collection(opts.album)%6;
  return {queue,pool,targets,friend}
 }
 function tumblers(word,shuffle,count){
  const letters=[...word.en],chars=letters.map((ch,i)=>/[a-z]/i.test(ch)?i:-1).filter(i=>i>=0);
  const slots=shuffle(chars).slice(0,Math.min(count,Math.max(1,chars.length-1)));
  return letters.map((hit,i)=>{
   if(!slots.includes(i))return {hit,options:[hit],pos:0};
   const set=[...('aeiou'.includes(hit.toLowerCase())?'aeiou':'bcdfghjklmnpqrstvwxyz')].filter(c=>c!==hit.toLowerCase());
   const other=shuffle(set).slice(0,2).map(c=>hit===hit.toUpperCase()?c.toUpperCase():c);
   const options=shuffle([hit,...other]);
   return {hit,options,pos:options.indexOf(other[0])}
  })
 }
 const stages=['雾海寻踪','云端密锁','泡泡弹射'];
 const openings=['Brush away the clouds. Listen for the word!','Spin the letters to open the lock!','Take aim and pop the right bubble!'];
 const cheers=['You found the egg!','Great spelling! The lock is open!','Look! Our new friend is here!'];
 const directions=['滑过云团或点一下拨开它，再点听到的单词','上下滑动彩色字母或点箭头，拼好后开锁','从星星拖向泡泡，松手发射，也可以直接点泡泡'];
 function play(ctx,opts){
  const {root,esc:e,shuffle}=ctx,{icon,chime}=opts;
  const {queue,pool,targets,friend}=plan(ctx,opts);
  const $=sel=>root.querySelector(sel);
  const all=sel=>Array.from(root.querySelectorAll(sel));
  let index=0,stage,word,cue,clue,cards,dials,hand,incorrect,hinted,locked=true,dead=false,scene=0;
  let solved=[],unassisted=new Map();
  const ready=()=>!locked&&!dead&&!ctx.suspended&&!ctx.reading;
  const progress=()=>`<div class="nh-journey">${stages.map((s,i)=>`<span class="${i===stage?'here':i<stage?'passed':''}">${i<stage?icon('tick',17):(i+1)} ${s}</span>`).join('')}</div>`;
  const blanks=()=>word.en.replace(/[a-z]/gi,'_ ');
  const delay=ms=>new Promise(resolve=>ctx.later(resolve,ms));
  const egg=()=>portrait(friend,true,stage);
  const animate=(el,frames,ms)=>{if(el&&matchMedia('(prefers-reduced-motion: no-preference)').matches)el.animate?.(frames,{duration:ms,easing:'ease-out'})};
  const getClue=()=>{
   const riddles=window.IsleClues;
   const info=!ctx.custom&&Object.hasOwn(riddles,key(word))?riddles[key(word)]:null;
   if(word.gap&&word.sentence)return [word.gap,word.sentence];
   if(info?.[0])return [info[0],info[0]+' What is it?'];
   if(word.sentence&&word.sentence.toLowerCase().includes(key(word))){
    return [word.sentence.replace(new RegExp('\\b'+word.en+'\\b','ig'),'___'),word.sentence]
   }
   return [word.zh,word.en]
  };
  function cloudBoard(){
   return `<div class="nh-clouds">${cards.map((w,i)=>`<button data-cloud="${i}" aria-label="拨开云团 ${i+1}" style="--d:${-i*.73}s">
    <b lang="en">${e(w.en)}</b><span aria-hidden="true"><svg viewBox="0 0 164 87"><path d="M33 79C-2 75-4 34 27 30 36-2 82 0 92 21 112 7 131 25 132 37 167 34 170 78 140 79Z" fill="#d5eafa" stroke="white" stroke-width="4"/><path d="M33 70C3 68 2 36 30 33 40 6 77 4 90 27 109 12 129 31 127 41 160 39 164 69 139 70Z" fill="#fff"/><circle cx="68" cy="49" r="4" fill="#546989"/><circle cx="98" cy="49" r="4" fill="#546989"/><path d="M78 51q5 7 10 0" fill="none" stroke="#546989" stroke-width="3" stroke-linecap="round"/><path d="M56 56h6m42 0h6" stroke="#ffb7be" stroke-width="6" stroke-linecap="round"/></svg></span></button>`).join('')}</div>`
  }
  function lockBoard(){
   return `<div class="nh-lock"><div class="nh-letters">${dials.map(({hit,options,pos},i)=>options.length===1?`<span>${hit===' '?'&nbsp;':e(hit)}</span>`:
    `<div data-dial="${i}"><button data-step="1" aria-label="第 ${i+1} 位上一个字母">${icon('down',23)}</button><button data-step="1" class="nh-char" aria-label="切换第 ${i+1} 位字母">${e(options[pos])}</button><button data-step="-1" aria-label="第 ${i+1} 位下一个字母">${icon('down',23)}</button></div>`).join('')}</div>
    <button class="nh-check" data-check>${icon('tick')} 开锁</button></div>`
  }
  function popBoard(){
   return `<div class="nh-pops">${cards.map((w,i)=>`<button lang="en" data-pop="${i}" style="--i:${i}">${e(w.en)}</button>`).join('')}</div><div class="nh-beam" hidden></div><button data-launch aria-label="拖动星星瞄准"><svg viewBox="-12 -12 24 24">${star}</svg></button>`
  }
  async function show(){
   const token=++scene;
   stage=Math.floor(index/3);word=queue[index];
   hand=null;incorrect=false;hinted=false;locked=true;
   const [label,spoken]=getClue();
   clue=stage===0?'Listen & find':stage===1?word.zh:label;
   cue=stage===0?word.en:stage===1?`How do you spell “${word.en}”?`:spoken;
   const open=pool.filter(w=>key(w)!==key(word));
   const choices=shuffle(open).sort((a,b)=>Number(targets.includes(b))-Number(targets.includes(a)));
   cards=shuffle([word,...choices.slice(0,stage===0?5:2)]);
   dials=tumblers(word,shuffle,1+index%3);
   root.innerHTML=`<section class="nh-play" data-stage="${stage}">
    <header>${progress()}<strong>${opts.players===2?`<em>${index%2?'橙队':'蓝队'}接力</em>`:''} ${index+1} / 9</strong></header>
    <div class="nh-scene"><div class="nh-top"><div class="nh-nest">${egg()}</div><div class="nh-script">
    <strong>${e(clue)}</strong><small>${directions[stage]}</small></div>
    <div class="nh-help"><button data-listen aria-label="再听一次">${icon('sound')}<span>再听</span></button><button data-hint aria-label="提示">${icon('star')}<span>提示</span></button></div></div>
    <div class="nh-board">${[cloudBoard,lockBoard,popBoard][stage]()}</div>
    <div class="nh-caption" role="status">${index%3===0?'准备出发…':'仔细听一听…'}</div></div></section>`;
   $('.nh-scene').style.setProperty('--nest-scene','url("'+opts.scenes[stage]+'")');
   if(index%3===0)await ctx.prompt(openings[stage]);
   if(dead||token!==scene)return;
   const heard=await ctx.prompt(cue);
   if(dead||token!==scene)return;
   if(!heard&&stage===0)$('.nh-script strong').textContent=word.en;
   $('.nh-caption').textContent=['找到它，点一下！','Listen & spell','Ready, aim, pop!'][stage];
   locked=false
  }
  function uncover(b){
   if(!b||b.classList.contains('clear'))return;
   b.classList.add('clear');b.setAttribute('aria-label',cards[+b.dataset.cloud].en);chime([600+Number(b.dataset.cloud)*55],.05)
  }
  function rotate(b,n){
   const d=dials[+b.dataset.dial];d.pos=(d.pos+n+d.options.length)%d.options.length;
   const char=b.querySelector('.nh-char');char.textContent=d.options[d.pos];b.classList.remove('try');
   animate(char,[{translate:'0 '+(n>0?10:-10)+'px',opacity:.4},{translate:'0 0',opacity:1}],155);chime([420+90*d.pos],.06)
  }
  function hint(){
   hinted=true;
   if(stage===0){
    all('[data-cloud]').forEach(uncover);
    $('.nh-script strong').textContent=word.en[0]+' '+blanks().slice(2)
   }
   if(stage===1){
    const button=all('[data-dial]').find(b=>{const d=dials[+b.dataset.dial];return d.options[d.pos]!==d.hit});
    if(button){
     const d=dials[+button.dataset.dial];rotate(button,d.options.indexOf(d.hit)-d.pos);button.classList.add('fixed')
    }
   }
   if(stage===2)$('.nh-script small').textContent=word.zh+' · '+word.en[0]+'…';
   $('.nh-caption').textContent=stage===1?'试着读一读，再开锁。':word.zh+' · '+word.en;
   ctx.say(word.en)
  }
  function tryAgain(el){
   incorrect=true;locked=true;
   ctx.miss(word);chime([320,250],.1);
   animate(el,[{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(-5px)'},{transform:'none'}],320);
   if(stage===1){
    all('[data-dial]').forEach(b=>{const d=dials[+b.dataset.dial];b.classList.toggle('try',d.options[d.pos]!==d.hit);b.classList.toggle('fixed',d.options[d.pos]===d.hit)});
    $('.nh-caption').textContent='再看看粉色的字母，其他位置已经对啦！'
   }else{
    el.classList.add('try');el.disabled=true;
    const wrong=cards[+(el.dataset.cloud??el.dataset.pop)];
    $('.nh-caption').textContent=wrong.en+' · '+wrong.zh+'　再听听要找哪个词'
   }
   ctx.prompt(word.en).then(()=>{if(!dead)ctx.later(()=>{locked=false},180)})
  }
  async function solve(el){
   locked=true;
   const clean=!incorrect&&!hinted;
   if(clean)unassisted.set(key(word),(unassisted.get(key(word))||0)+1);
   if(stage===1)solved.push(clean?key(word):'');
   if(!clean)ctx.miss(word);
   ctx.answer(!incorrect,word,hinted?6:10,incorrect);
   if(incorrect)chime([520,660,790],.105);
   el.classList.add('found');
   $('.nh-nest').classList.add('hop');
   $('.nh-caption').classList.add('yes');
   $('.nh-caption').textContent=(clean?'Great!  ':'Nice work!  ')+word.en+'  ·  '+word.zh;
   const end=index===8,transition=index%3===2;
   if(end){
    $('.nh-board').innerHTML=prize(friend);
    $('.nh-script strong').textContent='Hello, '+friends[friend][0]+'!';
    $('.nh-script small').textContent='你的新伙伴破壳啦！';
    $('.nh-nest').innerHTML=portrait(friend)
   }
   const example=stage===2&&word.sentence&&Object.hasOwn(window.IsleVoicePack||{},word.sentence.toLowerCase())?word.sentence:word.en;
   await Promise.all([delay(end?1600:1050),ctx.read(example)]);
   if(dead)return;
   if(transition)await ctx.read(cheers[stage]);
   if(dead)return;
   await delay(160);
   if(dead)return;
   if(end){
    const mastered=solved.filter(w=>w&&unassisted.get(w)>=2);
    opts.reward({friend,words:targets,mastered});
    ctx.finish(`${opts.players===2?'双人接力':'单人探险'} · 孵出 ${friends[friend][0]} · ${mastered.length?'独立拼对并认出 '+mastered.length+' 个词':'跟着提示完成了全部挑战'}`)
   }else{index++;show()}
  }
  function shoot(b){
   const launcher=$('[data-launch]'),r=launcher.getBoundingClientRect(),t=b.getBoundingClientRect();
   locked=true;
   animate(launcher,[{transform:'scale(.85)'},{transform:`translate(${t.left+t.width/2-r.left-r.width/2}px,${t.top+t.height/2-r.top-r.height/2}px) rotate(320deg) scale(.55)`}],280);
   chime([500,750],.08);
   ctx.later(()=>{if(cards[+b.dataset.pop]===word)solve(b);else tryAgain(b)},290)
  }
  function tap(b){
   if(!ready()||!b||b.disabled)return;
   if(b.hasAttribute('data-hint'))return hint();
   if(b.hasAttribute('data-listen'))return ctx.say(cue);
   if(b.hasAttribute('data-cloud')){
    if(!b.classList.contains('clear'))return uncover(b);
    if(cards[+b.dataset.cloud]===word)solve(b);else tryAgain(b)
   }else if(b.hasAttribute('data-step'))rotate(b.closest('[data-dial]'),+b.dataset.step);
   else if(b.hasAttribute('data-check')){
    if(dials.every(d=>d.hit===d.options[d.pos]))solve($('.nh-letters'));else tryAgain($('.nh-lock'))
   }else if(b.hasAttribute('data-pop'))shoot(b)
  }
  const aimed=(x,y)=>{
   const valid=all('[data-pop]:enabled');
   valid.forEach(b=>b.classList.remove('aim'));
   const b=document.elementFromPoint(x,y)?.closest('[data-pop]:enabled');
   if(b&&valid.includes(b)){b.classList.add('aim');return b}
  };
  function down(ev){
   if(!ready()||hand||ev.button!==0)return;
   const el=ev.target.closest('[data-cloud],[data-dial],[data-launch],.nh-clouds');
   if(!el)return;
   ev.preventDefault();
   hand={el,id:ev.pointerId,x:ev.clientX,y:ev.clientY,origin:ev.target.closest('button'),moved:false};
   el.setPointerCapture?.(ev.pointerId)
  }
  function move(ev){
   if(!hand||hand.id!==ev.pointerId||!ready())return;
   const {el,x,y}=hand,xx=ev.clientX,yy=ev.clientY;
   if(!hand.moved&&Math.hypot(xx-x,yy-y)<8)return;
   hand.moved=true;
   if(stage===0){
    uncover(hand.origin);
    const n=Math.ceil(Math.hypot(xx-x,yy-y)/24);
    for(let i=1;i<=n;i++)uncover(document.elementFromPoint(x+(xx-x)*i/n,y+(yy-y)*i/n)?.closest('[data-cloud]'));
    hand.x=xx;hand.y=yy
   }else if(stage===1){
    if(Math.abs(yy-y)>26){rotate(el,yy>y?-1:1);hand.y=yy;hand.spun=true}
   }else{
    const beam=$('.nh-beam'),r=el.getBoundingClientRect();
    const dx=xx-r.left-r.width*.5,dy=yy-r.top-r.height*.5;
    beam.hidden=false;beam.style.width=Math.hypot(dx,dy)+'px';beam.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
    aimed(xx,yy)
   }
  }
  function up(ev){
   if(!hand||hand.id!==ev.pointerId)return;
   const h=hand;hand=null;
   if(stage===2){$('.nh-beam').hidden=true;all('.aim').forEach(b=>b.classList.remove('aim'))}
   if(ev.type!=='pointerup'||!ready())return;
   if(!h.moved)tap(h.origin);
   else if(stage===1&&!h.spun)rotate(h.el,ev.clientY>h.y?-1:1);
   else if(stage===2){
    const b=aimed(ev.clientX,ev.clientY);
    if(b){b.classList.remove('aim');shoot(b)}
   }
  }
  function click(ev){
   const b=ev.target.closest('button');
   if(!b||ev.detail&&b.closest('[data-cloud],[data-dial],[data-launch]'))return;
   tap(b)
  }
  const listeners={click,pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up};
  for(const [event,fn] of Object.entries(listeners))root.addEventListener(event,fn);
  ctx.onCleanup(()=>{dead=true;scene++;hand=null;for(const [event,fn] of Object.entries(listeners))root.removeEventListener(event,fn)});
  show()
 }
 window.IsleHatch={invite,album,recap,inspect,prize,eligible,play,plan,tumblers}
})();
