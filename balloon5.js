(() => {
 'use strict';
 const teams=['Mint','Peach'];
 const keys=['asdf','jkl;'];
 const speaker='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zm12-.9q3 4 0 7.8m3-10q5 6.1 0 12.2"/></svg>';
 const button=(action,html,attrs='')=>'<button type="button" data-bf="'+action+'" '+attrs+'>'+html+'</button>';
 window.Games.balloon=ctx=>{
  const {root,esc,words,rounds,shuffle}=ctx;
  const sides=ctx.players===2?2:1, seconds=[10,15,20].includes(ctx.seconds)?ctx.seconds:0;
  const tally=Array(sides).fill(0), correct=Array(sides).fill(0), drags=new Map(), blocked=new WeakSet();
  let deck=[], round=0, question, lastWord='', boards=[], stage='listen', serial=0, time=seconds*1000, stamp=performance.now(), disposed=false;
  const $=s=>root.querySelector(s);
  const active=()=>!disposed&&!ctx.suspended;
  const panel=i=>$('[data-bf-team="'+i+'"]');
  const canPick=i=>active()&&stage==='play'&&boards[i]&&!boards[i].done;
  root.innerHTML='<section class="bf-game" lang="en"><header class="bf-top"><div><h1>Balloon Delivery</h1><span data-bf-round></span><div class="bf-route" aria-label="Mission route"></div></div><div class="bf-time" role="timer" hidden><strong></strong><div><i></i></div></div></header><div class="bf-sky"><div class="bf-prompt" aria-live="polite"></div></div><div class="bf-teams" data-sides="'+sides+'"></div><footer class="bf-next"></footer></section>';
  function nextWord(){
   if(!deck.length){
    deck=shuffle(words);
    if(deck.length>1&&deck[0].en===lastWord)deck.push(deck.shift());
   }
   const w=deck.shift();lastWord=w.en;return w;
  }
  function getChoices(word){
   const clean=w=>w.en.trim().toLowerCase();
   const target=clean(word);
   const candidates=shuffle(words.filter(w=>clean(w)!==target));
   candidates.sort((a,b)=>Math.abs(clean(a).length-target.length)-Math.abs(clean(b).length-target.length));
   return [word,...candidates.slice(0,3)];
  }
  const missions=['Island pickup','Lost and found','Cargo relay'];
  const mission=()=>round%3;
  let cargo=[], instruction='';
  function getMission(){
   question=nextWord();
   const options=shuffle(getChoices(question)), kind=mission();
   const extra=shuffle(options.filter(w=>w!==question));
   cargo=[question,...extra.slice(0,kind===2?Math.min(round>=5?2:1,extra.length):0)];
   if(kind===2){
    const [first,second,third]=cargo;
    instruction=third?`First, find ${label(first)}. Next, find ${label(second)}. Last, find ${label(third)}.`:
      `First, find ${label(first)}. Then, bring me ${label(second)}.`;
   }else if(kind===1){
    const clue=Object.hasOwn(window.IsleClues,question.en.toLowerCase())?window.IsleClues[question.en.toLowerCase()][0]:'';
    instruction=clue?clue+' What is it?':`Find the card that says ${label(question)}.`;
   }else instruction=`Ready for takeoff? Find the word ${label(question)} and bring it aboard.`;
   return options;
  }
  const label=w=>`“${w.en}”`;
  function drawBoards(){
   $('.bf-teams').innerHTML=boards.map((b,i)=>`<section class="bf-team bf-team${i}" data-bf-team="${i}" aria-label="${sides===2?teams[i]+' team':'Your board'}">
    <div class="bf-score"><strong>${sides===2?teams[i]+' team':'Your board'}</strong><span data-points>★ ${tally[i]}</span></div>
    <div class="bf-drop" data-bf-drop><span class="bf-balloon" aria-hidden="true"></span><strong>${cargo.length>1?'Load the cards in order':'Drag a word here'}</strong><div class="bf-cargo" aria-label="Cargo slots">${cargo.map((_,n)=>`<span>${n+1}</span>`).join('')}</div></div>
    <div class="bf-cards">${b.options.map((w,j)=>button('card',`<kbd>${keys[i][j].toUpperCase()}</kbd><strong>${esc(w.en)}</strong>`,`data-card="${j}" aria-label="${esc(w.en)}" disabled`)).join('')}</div>
    <p class="bf-message" role="status">Listen first</p></section>`).join('');
  }
  function setPrompt(reveal=false){
   const title=stage==='listen'?'Listen to the mission':stage==='play'?(reveal?esc(instruction):missions[mission()]):cargo.map(w=>esc(w.en)).join(' → ');
   const controls=stage==='listen'?button('skip','Show mission'):button('hear',speaker+' Listen again')+(stage==='play'&&!reveal?button('reveal','Show mission'):'');
   $('.bf-prompt').innerHTML='<strong>'+title+'</strong><div>'+controls+'</div>';
  }
  function updateTime(){
   const timer=$('.bf-time');
   timer.hidden=!seconds;
   if(!seconds)return;
   timer.querySelector('strong').textContent=Math.ceil(time/1000)+'s';
   timer.querySelector('i').style.transform='scaleX('+time/(seconds*1000)+')';
   timer.classList.toggle('bf-urgent',time<=3000);
  }
  function unlock(show){
   stage='play';stamp=performance.now();setPrompt(show);
   boards.forEach((b,i)=>{
    panel(i).querySelectorAll('[data-card]').forEach((el,n)=>{el.disabled=b.done||b.loaded.includes(b.options[n])});
    if(!b.done&&!b.loaded.length)panel(i).querySelector('.bf-message').textContent=cargo.length>1?'Load '+cargo.length+' cards in the right order':'Drag or tap a card';
   });
   updateTime();
  }
  function read(manual=false){
   const token=++serial;
   stage='listen';setPrompt();stamp=performance.now();
   boards.forEach((b,i)=>panel(i).querySelectorAll('[data-card]').forEach(el=>{el.disabled=true}));
   (manual?ctx.say:ctx.read)(instruction).then(heard=>{
    if(!disposed&&token===serial&&stage==='listen')unlock(!heard);
   });
  }
  function begin(){
   const options=getMission();
   boards=Array.from({length:sides},(_,i)=>({done:false,loaded:[],options:i?options.slice(1).concat(options[0]):options}));
   time=seconds*1000;stamp=performance.now();
   $('[data-bf-round]').textContent='Round '+(round+1)+' / '+rounds;
   $('.bf-route').innerHTML=missions.map((m,i)=>'<span'+(i===mission()?' aria-current="step"':'')+'>'+m+'</span>').join('');
   $('.bf-next').innerHTML='';drawBoards();updateTime();read();
  }
  function effect(i,ok){
   const zone=panel(i).querySelector('[data-bf-drop]');
   zone.dataset.feedback=ok?'yes':'no';
   if(!ok)return;
   const petals=['#72c9ae','#f2a594','#ac9be0','#efcb73'];
   for(let n=0;n<12;n++){
    const dot=document.createElement('i'),angle=n*Math.PI/6;
    dot.className='bf-dot';
    dot.style.setProperty('--dx',Math.cos(angle)*(54+n%3*19)+'px');
    dot.style.setProperty('--dy',Math.sin(angle)*(44+n%3*17)+'px');
    dot.style.background=petals[n%4];zone.append(dot);
   }
  }
  function choose(i,j){
   if(!canPick(i))return;
   const b=boards[i],w=b.options[j],expected=cargo[b.loaded.length];
   if(w&&b.loaded.includes(w))return;
   const ok=w===expected,el=panel(i);
   if(ok){
    b.loaded.push(w);
    const slot=el.querySelectorAll('.bf-cargo span')[b.loaded.length-1];
    slot.textContent=w.en;slot.classList.add('bf-filled');
    el.querySelector('[data-card="'+j+'"]').disabled=true;
    if(b.loaded.length<cargo.length){
     el.querySelector('.bf-message').textContent=b.loaded.length+' / '+cargo.length+' aboard';
     return;
    }
   }
   const points=ok?(sides===2&&!boards.some(other=>other.ok)?12:10):0;
   b.done=true;b.ok=ok;b.chosen=j;b.points=points;
   if(ok){correct[i]++;tally[i]+=points}
   ctx.answer(ok,ok?question:expected,points);
   el.querySelector('[data-points]').textContent='★ '+tally[i];
   el.querySelectorAll('[data-card]').forEach(x=>{x.disabled=true});
   el.querySelector('[data-bf-drop] strong').textContent=ok?'Up, up and away!':w?'Try again next round':'Time is up';
   el.querySelector('.bf-message').textContent=ok?'+'+points+' points':w?'Card returned':'No card delivered';
   effect(i,ok);
   if(!boards.every(x=>x.done))return;
   stage='result';++serial;ctx.stopVoice();setPrompt();
   boards.forEach((side,n)=>panel(n).querySelectorAll('[data-card]').forEach((node,k)=>{
    if(cargo.includes(side.options[k]))node.classList.add('bf-correct');
    else if(k===side.chosen)node.classList.add('bf-incorrect');
   }));
   $('.bf-next').innerHTML=button('next',round+1===rounds?'See results':'Next round');
   ctx.autoNext('[data-bf=next]',2500);
  }
  ctx.every(()=>{
   const now=performance.now(),delta=now-stamp;stamp=now;
   if(!seconds||!active()||stage!=='play')return;
   time=Math.max(0,time-delta);updateTime();
   if(!time)for(let i=0;i<sides;i++)if(!boards[i].done)choose(i,-1);
  },90);
  function click(event){
   const b=event.target.closest('[data-bf]');
   if(!b||b.disabled||!active()||blocked.has(b))return;
   const action=b.dataset.bf;
   if(action==='card')choose(+b.closest('[data-bf-team]').dataset.bfTeam,+b.dataset.card);
   if(action==='skip'&&stage==='listen'){++serial;ctx.stopVoice();unlock(true)}
   if(action==='reveal'&&stage==='play')setPrompt(true);
   if(action==='hear'&&stage==='play')read(true);
   if(action==='hear'&&stage==='result')ctx.say(instruction);
   if(action==='next'&&stage==='result'){
    if(++round<rounds){begin();return}
    stage='done';
    const summary=sides===1?correct[0]+' of '+rounds+' words delivered':(tally[0]===tally[1]?'Draw':teams[tally[0]>tally[1]?0:1]+' wins')+' · Mint '+tally[0]+' / Peach '+tally[1];
    ctx.finish(summary);
   }
  }
  const down=e=>{
   const b=e.target.closest('[data-card]');
   if(!b||b.disabled||e.button!==0)return;
   const i=+b.closest('[data-bf-team]').dataset.bfTeam;
   if(!canPick(i)||[...drags.values()].some(d=>d.i===i))return;
   drags.set(e.pointerId,{b,i,x:e.clientX,y:e.clientY,moved:false});
   b.setPointerCapture?.(e.pointerId);
  };
  const move=e=>{
   const d=drags.get(e.pointerId);if(!d)return;
   const x=e.clientX-d.x,y=e.clientY-d.y;
   if(!d.moved&&Math.hypot(x,y)<6)return;
   d.moved=true;d.b.classList.add('bf-drag');
   d.b.style.translate=x+'px '+y+'px';
  };
  const up=e=>{
   const d=drags.get(e.pointerId);if(!d)return;
   drags.delete(e.pointerId);d.b.classList.remove('bf-drag');d.b.style.translate='';
   if(!d.moved)return;
   blocked.add(d.b);setTimeout(()=>blocked.delete(d.b),0);
   if(e.type==='pointercancel'||!canPick(d.i))return;
   const hit=panel(d.i).querySelector('[data-bf-drop]').getBoundingClientRect();
   if(e.clientX>=hit.left&&e.clientX<=hit.right&&e.clientY>=hit.top&&e.clientY<=hit.bottom)choose(d.i,+d.b.dataset.card);
   else if(d.b.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.b.animate([{translate:(e.clientX-d.x)+'px '+(e.clientY-d.y)+'px'},{translate:'0px 0px'}],{duration:220,easing:'ease-out'});
  };
  function key(e){
   if(e.repeat||e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||!active()||e.target.closest?.('input, textarea, select,[contenteditable]'))return;
   for(let i=0;i<sides;i++){
    const j=keys[i].indexOf(e.key.toLowerCase());
    if(j>=0&&canPick(i)){e.preventDefault();choose(i,j);return}
   }
  }
  const events={click,pointerdown:down,pointermove:move,pointerup:up,pointercancel:up};
  for(const [event,fn] of Object.entries(events))root.addEventListener(event,fn);
  document.addEventListener('keydown',key);
  ctx.onCleanup(()=>{
   disposed=true;++serial;drags.clear();
   for(const [event,fn] of Object.entries(events))root.removeEventListener(event,fn);
   document.removeEventListener('keydown',key);
  });
  begin();
 };
})();

