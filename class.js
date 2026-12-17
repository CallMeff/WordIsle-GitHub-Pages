/* Classroom games. All listeners, animation deadlines and state belong to one round. */
(() => {
  'use strict';
  const games = window.Games = window.Games || {};
  const teams = ['蓝队', '橙队', '绿队', '紫队'];
  const colors = ['#316af3', '#fa7944', '#09af88', '#9863ee'];
  const wait = (ms) => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 50 : ms;
  const svg = (body, view='0 0 24 24', cls='ig-icon') =>
    `<svg aria-hidden="true" class="${cls}" viewBox="${view}" fill="none" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const audioIcon = svg('<path d="M4 9h3l5-4v14l-5-4H4z" fill="currentColor"/><path d="M15.5 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');
  const star = '<path d="m0-15 4.3 9.3 10.5 1.2-7.7 7.2 2 10.3L0 8l-9.1 5 2-10.3-7.7-7.2 10.5-1.2Z" fill="#ffdc56" stroke="#ffac36" stroke-width="1.5" stroke-linejoin="round"/>';
  function badge(i) {
    return svg(`<path fill="${colors[i]}" d="M9 17 7 3q0-2 3 0l13 7q8-2 16 0l12-7q3-2 2 3l-1 13q8 20-9 29-12 6-26 1Q0 42 9 17Z"/>
    <path fill="#fff" d="M11 31q0-12 10-12 6 0 10 5 4-5 10-5 11 0 10 12 0 14-20 15T11 31Z"/>
    <g fill="#193462"><ellipse cx="21" cy="31" rx="2.6" ry="3.6"/><ellipse cx="41" cy="31" rx="2.6" ry="3.6"/></g>
    <path d="M27 35q4 6 8 0" fill="none" stroke="#193462" stroke-width="2.5" stroke-linecap="round"/><path d="M14 36h4m26 0h4" stroke="#ffafa4" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(31 13) scale(.4)">${star}</g>`, '0 0 62 54', 'ig-badge');
  }
  function ui(ctx, game) {
    const root=ctx.root;
    const e=t=>ctx.esc(String(t ?? ''));
    const el=s=>root.querySelector(s);
    let alive=true;
    const keyIgnore='input,select,textarea,[contenteditable="true"]';
    const act={};
    const invoke=b=>{
      if(!alive || !b || b.disabled || !root.contains(b)) return;
      const fn=act[b.dataset.ig];
      if(typeof fn==='function') fn(b.dataset.v,b);
    };
    const click=ev=>{
      const b=ev.target.closest('[data-ig]');
      if(b?.dataset.instant && ev.detail!==0 && window.PointerEvent) return;
      invoke(b);
    };
    const press=ev=>{
      if(ev.button!==0) return;
      const b=ev.target.closest('[data-instant]');
      if(b) {ev.preventDefault(); invoke(b);}
    };
    const key=ev=>{
      if(ev.defaultPrevented||ev.ctrlKey||ev.metaKey||ev.altKey||ev.repeat||ev.target.closest?.(keyIgnore)) return;
      const k=ev.key.toLowerCase();
      if(!/^[a-z0-9]$/.test(k)) return;
      const b=el(`[data-igkey="${k}"]:not([disabled])`);
      if(b){ev.preventDefault(); invoke(b);}
    };
    root.addEventListener('click',click);
    root.addEventListener('pointerdown',press);
    document.addEventListener('keydown',key);
    ctx.onCleanup(()=>{
      alive=false; root.removeEventListener('click',click);
      root.removeEventListener('pointerdown',press); document.removeEventListener('keydown',key);
    });
    root.innerHTML=`<section class="ig-base ig-${game}"><div class="ig-top"></div><div class="ig-content"></div></section>`;
    const main=html=>{el('.ig-content').innerHTML=html};
    const top=(n,hint,total=ctx.rounds)=>{
      el('.ig-top').innerHTML=`<span class="ig-count">${typeof n==='number'?`第 ${n} / ${total} 题`:e(n)}</span><span>${e(hint)}</span>`;
    };
    const btn=(action,label,opt={})=>`<button type="button" class="ig-btn ${opt.cls||''}" data-ig="${action}" data-v="${e(opt.v)}"
      ${opt.key?`data-igkey="${opt.key}"`:''} ${opt.instant?'data-instant="yes"':''} ${opt.off?'disabled':''} ${opt.title?`aria-label="${e(opt.title)}"`:''}>${label}</button>`;
    const volume=(v='')=>btn('hear',audioIcon,{cls:'ig-speaker',title:'播放发音',v});
    const word=(text,sound=true,v='')=>`<div class="ig-word" lang="en"><strong>${e(text)}</strong>${sound?volume(v):''}</div>`;
    const unique=(arr,field)=>Array.from(new Map(arr.map(w=>[String(w[field]).trim().toLowerCase(),w])).values());
    const options=(target,field='zh',count=4,source=ctx.words)=>{
      const pool=unique(ctx.shuffle(source),field).filter(w=>w.en.toLowerCase()!==target.en.toLowerCase()&&w.zh!==target.zh);
      return ctx.shuffle([target,...pool.slice(0,count-1)]);
    };
    const choices=(items,field='zh',name='answer',keys='1234',instant=false)=>
      `<div class="ig-choices">${items.map((item,i)=>btn(name,
        `${keys[i]?`<kbd>${keys[i].toUpperCase()}</kbd>`:''}<span>${e(item[field])}</span>`,
        {v:i,key:keys[i],cls:'ig-choice',instant})).join('')}</div>`;
    const reveal=(name,correct,chosen)=>{
      root.querySelectorAll(`[data-ig="${name}"]`).forEach(b=>{
        b.disabled=true;
        if(+b.dataset.v===correct) b.classList.add('ig-ok');
        else if(+b.dataset.v===chosen) b.classList.add('ig-bad');
      });
    };
    const queue=[]; let last=null;
    const draw=()=>{
      if(!queue.length){
        queue.push(...ctx.shuffle(ctx.words));
        if(queue.length>1 && queue[0].en===last) queue.reverse();
      }
      const w=queue.shift();last=w.en;return w;
    };
    const caption=(scores,suffix='分')=>{
      const max=Math.max(...scores);
      const wins=teams.slice(0,scores.length).filter((_,i)=>scores[i]===max);
      return `${wins.length===scores.length?'平局':wins.join('、')+(wins.length>1?'并列第一':'获胜')}！${scores.map((s,i)=>teams[i]+' '+s+suffix).join(' · ')}`;
    };
    const score=(scores,turn=-1,suffix=' 分')=>`<div class="ig-scores">${scores.map((s,i)=>`<span style="--tm:${colors[i]}" class="${turn===i?'ig-active':''}">${badge(i)}${teams[i]} <b>${s}${suffix}</b></span>`).join('')}</div>`;
    return {root,act,el,main,top,btn,volume,word,options,choices,reveal,draw,score,caption,e,unique};
  }

  const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const examples='apple 苹果|book 书|cat 猫|dog 狗|egg 鸡蛋|fish 鱼|grape 葡萄|hat 帽子|ice 冰|juice 果汁|kite 风筝|lion 狮子|moon 月亮|nose 鼻子|orange 橙子|pear 梨|queen 女王|rabbit 兔子|sun 太阳|tree 树|umbrella 雨伞|violin 小提琴|water 水|xylophone 木琴|yellow 黄色|zebra 斑马'.split('|').map(pair=>{
    const [en,zh]=pair.split(' '); return {en,zh,sentence:'',cn:''};
  });
  const dial=()=>{
    const swatches=['#386aea','#1bc3a4','#ffb12e','#ff697a','#8857ed','#27b1ed'];
    const a=Math.PI/26, x=180*Math.sin(a), y=-180*Math.cos(a);
    const slice=[...abc].map((letter,i)=>`<g transform="rotate(${i*360/26})"><path fill="${swatches[i%6]}" stroke="#fff" stroke-width="2" d="M0 0L${-x} ${y}A180 180 0 0 1 ${x} ${y}Z"/><text x="0" y="-139" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="27" fill="#fff">${letter}</text><circle cy="-189" r="4.5" fill="#fff9c9"/></g>`).join('');
    return svg(`<g transform="translate(200 200)"><circle r="198" fill="#ffbc34"/><circle r="180" fill="#fff"/>${slice}<circle r="62" fill="#ffd558" stroke="#fff" stroke-width="5"/></g>`,'0 0 400 400','ig-dial');
  };
  games.wheel=ctx=>{
    const {main,top,act,btn,el,word,volume,choices,reveal,e}=ui(ctx,'wheel');
    let turn=0,angle=0,phase='ready',target,opts,indices=[],index,drag,retired=false;
    const available=[...new Set(ctx.words.map(w=>abc.indexOf(w.en.trim().charAt(0).toUpperCase())).filter(i=>i>=0))];
    const from=i=>ctx.shuffle(ctx.words.filter(w=>w.en.trim().charAt(0).toUpperCase()===abc[i]))[0]||examples[i];
    const update=()=>top(turn+1,'划动轮盘或等它自动转动，找出以指针字母开头的单词');
    update();
    main(`<div class="ig-split"><div class="ig-wheelbox">${dial()}<i class="ig-needle"></i>${btn('spin','转一转',{cls:'ig-spin'})}</div>
    <div class="ig-paper ig-wheelquiz" aria-live="polite"><div class="ig-abc">Aa<span>Bb</span><b>Cc</b></div><h3>字母大转盘</h3><p>点击转盘中心，看看今天会转到哪个字母。</p></div></div>`);
    const pane=html=>{el('.ig-wheelquiz').innerHTML=html};
    const wheel=el('.ig-dial'),box=el('.ig-wheelbox');
    const degrees=ev=>{const r=box.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI};
    box.style.touchAction='none';
    box.onpointerdown=ev=>{
      if(phase!=='ready'||ev.button!==0||drag||ev.target.closest('button'))return;
      drag={id:ev.pointerId,at:degrees(ev),distance:0};box.setPointerCapture(ev.pointerId);wheel.style.transition='none'
    };
    box.onpointermove=ev=>{
      if(drag?.id!==ev.pointerId)return;
      const at=degrees(ev),step=(at-drag.at+540)%360-180;
      drag.at=at;drag.distance+=step;angle+=step;wheel.style.transform=`rotate(${angle}deg)`
    };
    box.onpointercancel=box.onpointerup=box.onlostpointercapture=ev=>{
      if(drag?.id!==ev.pointerId)return;
      const force=drag.distance;drag=null;
      spin(force)
    };
    ctx.onCleanup(()=>{retired=true;drag=null});
    function auto(round){
      if(retired||phase!=='ready'||round!==turn)return;
      if(drag||window.IsleVoice.active){ctx.later(()=>auto(round),240);return}
      spin(0)
    }
    act.spin=()=>spin(0);
    function spin(force){
      if(retired||phase!=='ready'||drag)return;
      phase='spin'; update();
      if(!indices.length)indices=ctx.shuffle(available.length?available:Array.from({length:26},(_,i)=>i));
      index=indices.pop(); target=from(index);
      const direction=force<0?-1:1, circles=2+Math.min(3,Math.floor(Math.abs(force)/80));
      angle+=direction*(360*circles+(((-index*360/26-angle)*direction)%360+360)%360);
      wheel.getBoundingClientRect();
      wheel.style.transition='';wheel.style.transform=`rotate(${angle}deg)`;
      for(const ms of [0,110,245,425,695,1080,1610])ctx.later(()=>{if(phase==='spin')window.IsleMusic.tone([660+ms/5],.045)},wait(ms));
      el('.ig-spin').disabled=true;
      el('.ig-spin').textContent='GO!';
      pane('<div class="ig-abc ig-float">A<span>B</span><b>C</b></div><h3>猜猜是哪个字母？</h3>');
      ctx.later(()=>{
        phase='guess';
        el('.ig-spin').textContent=abc[index];
        const others=ctx.shuffle([...abc].map((_,i)=>i).filter(i=>i!==index)).slice(0,3);
        opts=ctx.shuffle([target,...others.map(from)]);
        pane(`<div class="ig-letter">${abc[index]}${abc[index].toLowerCase()}${volume()}</div><h3>哪个单词以 ${abc[index]} 开头？</h3>${choices(opts,'en')}`);
        ctx.prompt('Which word starts with the letter '+abc[index]+'?');
      },wait(2450));
    }
    ctx.prompt(window.IsleOpenings.wheel,false).then(()=>{if(!retired&&phase==='ready')ctx.later(()=>auto(0),1900)});
    act.hear=()=>ctx.say(phase==='guess'?'Which word starts with the letter '+abc[index]+'?':target.en);
    act.answer=v=>{
      if(phase!=='guess')return;
      phase='result';const ok=opts[v]===target;
      reveal('answer',opts.indexOf(target),+v);ctx.answer(ok,target);ctx.read(target.en);
      turn++;
      el('.ig-wheelquiz').insertAdjacentHTML('beforeend',`<div class="ig-feedback">${ok?'答对啦！':'记住这个词'} ${e(target.en)} · ${e(target.zh)}</div>`);
      if(turn===ctx.rounds)ctx.later(()=>ctx.finish(),1400);
      else {phase='ready'; el('.ig-spin').disabled=false;el('.ig-spin').textContent='再转一次';const round=turn;ctx.later(()=>auto(round),2400)}
    };
  };

  games.buzz=ctx=>{
    const make=window.IsleBattle.create(ctx), teamNames=["Blue","Coral","Mint","Violet"];
    const {main,top,act,btn,word,draw,choices,reveal,options,score,caption,el,e}=ui(ctx,'buzz');
    let scores=[0,0],turn=0,locked=false,owner=-1,out=[],target=draw(),q=make(target,turn),opts=q.options;
    const render=()=>{
      const keys=['','','al','agl','afjl'][scores.length];
      top('Round '+(turn+1)+' / '+ctx.rounds,'Listen to the riddle, then buzz in.');
      main(`<div class="ig-buzzbody">${turn===0&&!out.length&&owner===-1?`<div class="ig-tabs">${[2,3,4].map(n=>btn('teams',n+' teams',{cls:n===scores.length?'ig-sel':'',v:n})).join('')}</div>`:`<div class="ig-scores">${scores.map((n,i)=>`<span style="--tm:${colors[i]}">${teamNames[i]} <b>${n}</b></span>`).join("")}</div>`}
      <div class="ig-paper ig-question">${q.card()}<div class="ig-msg" aria-live="polite" style="color:${colors[owner]||'#4d6389'}">${owner===-1?(out.length?'Buzz again!':'Ready to buzz?'):`${teamNames[owner]} · Choose a word`}</div>
      ${owner===-1?`<div class="ig-bells" style="--count:${scores.length}">${scores.map((s,i)=>btn('buzz',`
      <span class="ig-bell" style="--tm:${colors[i]}">${badge(i)}</span><strong>${teamNames[i]} <kbd>${keys[i].toUpperCase()}</kbd></strong><small>${out.includes(i)?'Tried':s+' pts'}</small>`,
        {key:keys[i],v:i,instant:true,off:out.includes(i),cls:'ig-buzzer'})).join('')}</div>`:choices(opts,'en')}
      </div></div>`);
    };
    act.hear=()=>ctx.say(q.cue);
    act.teams=v=>{if(turn===0&&!out.length&&owner<0&&!locked){scores=Array(+v).fill(0);render();}};
    act.buzz=v=>{if(owner!==-1||locked||out.includes(+v))return; owner=+v;render()};
    act.answer=v=>{
      if(owner<0||locked)return;
      locked=true;const ok=+v===q.right;
      if(ok)scores[owner]+=10;else out.push(owner);
      ctx.answer(ok,target);
      if(!ok&&out.length<scores.length){
        el('.ig-msg').textContent='Try again, other teams!';
        el('.ig-choices').innerHTML='';
        ctx.later(()=>{owner=-1;locked=false;render();ctx.prompt(q.cue)},850);
      } else {
        reveal('answer',q.right,+v);ctx.read(target.en);
        el('.ig-msg').textContent=(ok?teamNames[owner]+' +10 · ':'The answer is ')+target.en;
        ctx.later(()=>{
          if(++turn>=ctx.rounds)return ctx.finish(scores.map((n,i)=>teamNames[i]+": "+n).join(" · "));
          target=draw();q=make(target,turn);opts=q.options;out=[];owner=-1;locked=false;render();ctx.prompt(q.cue);
        },1200);
      }
    };
    render();ctx.prompt(q.cue);
  };

  games.bingo=ctx=>{
    const make=window.IsleBattle.create(ctx), teamNames=["Blue","Coral","Mint","Violet"];
    const {main,top,btn,act,word,options,choices,reveal,el,draw,score,caption}=ui(ctx,'bingo');
    const n=9,cells=Array(n*n).fill(-1),scores=[0,0];
    let turn=0,pos=-1,target,q,opts,busy=false,line=[];
    const render=()=>{
      const p=turn%2;
      top('Turn '+(turn+1),'Choose a space and complete the word. Link five to win.');
      const stones=cells.map((v,i)=>btn('cell',v<0?i===pos?`<i class="ig-stone ig-ghost" style="--tm:${colors[p]}"></i>`:'':
        `<i class="ig-stone ${line.includes(i)?'ig-winning':''}" style="--tm:${colors[v]}"></i>`,{v:i,
        title:`Row ${Math.floor(i/n)+1}, column ${i%n+1}: ${v<0?"empty":teamNames[v]}`,
        cls:'ig-cell'+([20,24,40,56,60].includes(i)?' ig-dot':''),off:v!==-1||busy||pos!==-1})).join('');
      main(`<div class="ig-split"><div class="ig-wood"><div class="ig-grid">${stones}</div></div><div class="ig-paper ig-turn" style="--tm:${colors[p]}">
        <div class="ig-scores">${scores.map((n,i)=>`<span style="--tm:${colors[i]}">${teamNames[i]} <b>${n}</b></span>`).join("")}</div>
        ${line.length?`<h3>${teamNames[p]} links five!</h3>`:pos<0?`<div class="ig-mascot">${badge(p)}</div>
        <h3>${teamNames[p]} to play</h3><p>Pick an empty space to unlock a word.</p>
        ${turn>=2?btn('settle','End with current scores',{cls:'ig-textbtn'}):''}`:
        `<h3>${teamNames[p]} challenge</h3>${q.card()}${choices(opts,'en')}<div class="ig-msg" aria-live="polite"></div>`}
        </div></div>`);
    };
    act.cell=v=>{
      if(pos!==-1||cells[v]!==-1||busy)return;
      pos=+v;target=draw();q=make(target,turn);opts=q.options;render();ctx.prompt(q.cue);
    };
    act.hear=()=>ctx.say(q.cue);
    act.settle=()=>{
      if(turn>=2&&!busy&&pos<0){
        busy=true;el('.ig-textbtn').outerHTML=`<div class="ig-pair">${btn('resume','Keep playing',{cls:'ig-light'})}${btn('end','Confirm')}</div>`;
      }
    };
    act.resume=()=>{busy=false;render()};
    act.end=()=>ctx.finish(scores.map((n,i)=>teamNames[i]+": "+n).join(" · "));
    act.answer=v=>{
      if(busy||pos<0)return;
      busy=true;
      const ok=+v===q.right,p=turn%2;
      reveal('answer',q.right,+v);
      ctx.answer(ok,target);
      el('.ig-msg').textContent=ok?'Correct!':'Turn passes to '+teamNames[1-p];
      if(ok){cells[pos]=p;scores[p]++;line=winningLine(cells,n,pos);el('.ig-ghost')?.classList.remove('ig-ghost');}
      ctx.later(()=>{
        pos=-1;
        if(line.length){render();ctx.later(()=>ctx.finish(teamNames[p]+' wins with five in a row!'),1250);return;}
        if(!cells.includes(-1)){ctx.finish('The board is full. Draw!');return;}
        turn++;busy=false;render();ctx.prompt(window.IsleOpenings.bingo,false);
      },ok?700:1250);
    };
    render();
  };

  /* A continuous island trail. Tokens stop at every step, including the final cove. */
  function island(stops){
    const palm=`<path d="M-8 5Q0-20-10-58L-2-58Q9-29 6 3Z" fill="#b87444"/><path d="M-7-46L2-48M-4-34L4-36M-3-18L5-19" stroke="#7f512f" stroke-width="2"/>
    <g fill="#12966e"><path d="M-5-54Q-48-83-52-37Q-32-59-5-54M-5-54Q4-91 37-69Q14-70-5-54"/><path d="M-5-54Q-38-57-29-23Q-14-43-5-54M-5-54Q26-68 38-30Q20-48-5-54"/></g>
    <path d="M-5-54Q-25-87-47-74Q-30-99-5-79Q6-65-5-54M-5-54Q24-98 53-55Q25-69-5-54" fill="#53cd54"/><circle cx="-8" cy="-51" r="6" fill="#9d5035"/><circle cx="3" cy="-53" r="5" fill="#b36533"/>`;
    const places=Array.from({length:stops+1},(_,i)=>{
      const a=(i/stops*.89+.055)*2*Math.PI;
      return [310-254*Math.sin(a),225+176*Math.cos(a)];
    });
    const path=places.map(p=>p.join(',')).join(' ');
    const tiles=places.map(([x,y],i)=>`<g transform="translate(${x},${y})">
    <circle cy="4" r="20" fill="#b6783a"/><circle r="20" fill="${i===stops?'#f85c61':i===0?'#25ae86':i%3===0?'#ffce49':'#fffaf0'}" stroke="#fff" stroke-width="3"/>
    <text text-anchor="middle" y="7" fill="${!i||i===stops?'#fff':'#75492e'}" font-size="20" font-weight="900">${i===stops?'终':!i?'起':i}</text></g>`).join('');
    const waves=Array.from({length:8},(_,i)=>`<path transform="translate(-30 ${17+i*61})" d="M0 0${'q12 11 24 0t24 0'.repeat(15)}" stroke="#adf3fd" stroke-width="3" fill="none" opacity=".55"/>`).join('');
    const body=`<rect width="620" height="450" fill="#55ceec"/>${waves}
      <ellipse cx="310" cy="229" rx="288" ry="207" fill="#95eafa" stroke="#c9f8ff" stroke-width="6"/>
      <ellipse cx="310" cy="228" rx="281" ry="201" fill="#faaf50"/>
      <ellipse cx="310" cy="223" rx="281" ry="200" fill="#ffe293"/>
      <path fill="#8bd460" stroke="#f9ca74" stroke-width="6" d="M115 248Q72 188 153 142Q216 82 294 109Q378 81 453 141Q544 190 492 253Q510 322 393 334Q289 386 234 337Q122 343 115 248Z"/>
      <path d="M86 275Q235 226 291 324Q264 361 333 405" fill="none" stroke="#fbde8b" stroke-width="34"/>
      <path d="M57 277Q235 226 291 324Q264 361 333 410" fill="none" stroke="#67d6e9" stroke-width="23"/>
      <g fill="#58b55b"><ellipse cx="172" cy="212" rx="33" ry="8"/><ellipse cx="432" cy="312" rx="34" ry="9"/><ellipse cx="434" cy="174" rx="39" ry="7"/></g>
      <g transform="translate(173 211) scale(1.13)">${palm}</g><g transform="translate(432 310) scale(-.88 .88)">${palm}</g>
      <g transform="translate(435 168)"><path d="M-16 5L-9-55H11L18 5Z" fill="#fffdf0"/><path d="M-14-13L-12-27H14L16-13ZM-10-42L-9-55H11L12-42Z" fill="#ff7057"/><path d="M-15-52h31v-16h-31Z" fill="#ffdb5c" stroke="#26456e" stroke-width="4"/><path d="M-21-69L0-83L22-69Z" fill="#e5464e"/></g>
      <g transform="translate(176 297) rotate(-9)"><path d="M-25-10h53L18 3h-34Z" fill="#ba6645"/><path d="M0-48v38" stroke="#845737" stroke-width="4"/><path d="M-3-45v32h-19Z" fill="#fff"/><path d="M3-39v26h20Z" fill="#ff695a"/></g>
      <polyline points="${path}" stroke="#d09c57" stroke-dasharray="8 8" stroke-width="5" fill="none"/>${tiles}
      ${[0,1].map(i=>`<g class="ig-token ig-token${i}"><ellipse cy="1" rx="11" ry="4" fill="#503923" opacity=".35"/><path d="M0 0Q-19-22-19-31a19 19 0 0 1 38 0Q19-22 0 0Z" fill="${colors[i]}" stroke="white" stroke-width="3"/><text fill="white" x="0" y="-24" text-anchor="middle" font-size="22" font-weight="900">${i?'B':'A'}</text></g>`).join('')}`;
    return {map:svg(body,'0 0 620 450','ig-map'),places};
  }
  function die(n){
    const pattern=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][n-1];
    return svg(`<rect x="3" y="6" width="68" height="68" rx="16" fill="#ced7ed"/><rect x="3" y="1" width="68" height="68" rx="16" fill="white"/>
      ${pattern.map(i=>`<circle fill="${n===1?'#ff596c':'#2a4271'}" cx="${18+i%3*19}" cy="${16+Math.floor(i/3)*19}" r="${n===1?10:6}"/>`).join('')}`,'0 0 74 76','ig-die');
  }
  games.board=ctx=>{
    const {main,top,act,btn,el,word,options,choices,reveal,draw,score,caption}=ui(ctx,'board');
    const limit=ctx.rounds,stops=Math.min(24,limit*2+2),{map,places}=island(stops),positions=[0,0];
    let turn=0,target,opts,phase='start',steps=1;
    main(`<div class="ig-split ig-islands"><div class="ig-sea">${map}<div class="ig-roller">${die(1)}</div></div><div class="ig-paper ig-turn"></div></div>`);
    const move=()=>positions.forEach((pos,i)=>{
      const [x,y]=places[pos],offset=positions[0]===positions[1]?i?14:-14:0;
      el('.ig-token'+i).style.transform=`translate(${x+offset}px,${y-4}px)`;
    });
    const render=()=>{
      move();
      const p=turn%2,panel=el('.ig-turn');
      top(`第 ${Math.floor(turn/2)+1} / ${limit} 轮`,'掷骰子后答对即可前进。两队机会相同，走得远的队伍获胜');
      panel.style.setProperty('--tm',colors[p]);
      panel.innerHTML=`${score(positions,p,' 格')}<h3>轮到${teams[p]}</h3>
      ${phase==='start'?`<p>离终点还有 ${stops-positions[p]} 格</p>${btn('roll','掷骰子',{cls:'ig-tmbtn'})}`:
      `<p>答对前进 ${Math.min(steps,stops-positions[p])} 格</p>${word(target.en)}${choices(opts)}<div class="ig-msg" aria-live="polite"></div>`}`;
    };
    const advance=()=>{
      turn++;
      if(turn%2===0&&(positions.includes(stops)||turn>=limit*2))return ctx.finish(caption(positions,' 格'));
      phase='start';render();ctx.prompt(window.IsleOpenings.board,false);
    };
    act.roll=()=>{
      if(phase!=='start')return;
      phase='roll';steps=1+Math.floor(Math.random()*6);
      el('[data-ig="roll"]').disabled=true;
      const roller=el('.ig-roller');
      roller.classList.add('ig-rolling');
      for(let j=0;j<6;j++)ctx.later(()=>{roller.innerHTML=die((j+steps)%6+1)},wait(80*j));
      ctx.later(()=>{
        roller.innerHTML=die(steps);roller.classList.remove('ig-rolling');
        target=draw();opts=options(target);phase='quiz';render();ctx.prompt(target.en);
      },wait(560));
    };
    act.hear=()=>ctx.say(target.en);
    act.answer=v=>{
      if(phase!=='quiz')return;
      phase='move';
      const ok=target===opts[v],p=turn%2;
      reveal('answer',opts.indexOf(target),+v);ctx.answer(ok,target);
      el('.ig-msg').textContent=ok?'回答正确，出发！':'本轮原地休息';
      if(!ok){ctx.later(advance,1250);return;}
      const count=Math.min(steps,stops-positions[p]),interval=wait(240);
      for(let j=1;j<=count;j++)ctx.later(()=>{positions[p]++;move();},j*interval);
      ctx.later(advance,count*interval+650);
    };
    render();
  };
  const bottle=(i,cursed,hidden)=>{
    const shades=['#50edc2','#84b9ff','#ff9bc2','#ffb453','#89edff','#cea4ff'];
    const color=hidden?'#a083fc':cursed?'#9385ce':shades[i%6];
    const body=[
      'M35 23v16C-5 56 6 108 50 108s55-52 15-69V23Z',
      'M35 23v17L9 86Q0 107 25 107h50q25 0 16-21L65 40V23Z',
      'M35 23v12L15 51q-6 5-6 14l8 31q3 11 15 11h36q12 0 15-11l8-31q0-9-6-14L65 35V23Z'
    ][i%3];
    const symbol=hidden?'<text x="50" y="87" text-anchor="middle" font-family="georgia,serif" font-weight="bold" font-size="38" fill="white">?</text>':
    cursed?`<path d="M55 56a19 19 0 1 0 13 30A23 23 0 0 1 55 56Z" fill="#fff5de"/><path d="M39 77q4 5 8 0" fill="none" stroke="#7762a7" stroke-width="3" stroke-linecap="round"/>`:
    `<g transform="translate(50 75) scale(1.3)">${star}</g>`;
    return svg(`<ellipse cx="50" cy="108" rx="38" ry="6" fill="#201057" opacity=".3"/><rect x="35" y="4" width="30" height="18" rx="4" fill="#ffbd72" stroke="#bc693a" stroke-width="3"/>
      <path d="${body}" fill="#e4f0ff" stroke="#b2d8ff" stroke-width="4"/>
      <g clip-path="url(#ig-liquid${i})"><path d="M0 55Q25 46 50 54T100 55V112H0Z" fill="${color}"/>
      <path d="M0 89Q33 105 100 90V110H0Z" fill="#4d127d" opacity=".17"/>
      <path d="M26 58Q19 65 23 78M31 51l1-1" stroke="#fff" stroke-width="6" opacity=".65" stroke-linecap="round"/></g>
      <defs><clipPath id="ig-liquid${i}"><path d="${body}"/></clipPath></defs>
      <rect x="29" y="18" width="42" height="12" rx="6" fill="white" stroke="#b2d8ff" stroke-width="3"/>${symbol}`,'0 0 100 116','ig-flask');
  };
  games.potion=ctx=>{
    const {main,top,act,el,btn,draw,options,e}=ui(ctx,'potion');
    let n=0,target,cards,phase,hits=0,recipe,part,peeked,streak=0;
    const render=()=>{
      const showing=phase==='show',guessing=phase==='guess';
      top(n+1,recipe.length===1?'找出藏着星星的单词瓶，连续成功两次解锁双瓶配方':'双瓶配方 · 按听到的顺序找出两瓶星光药水');
      main(`<div class="ig-lab">
      <div class="ig-task" aria-live="polite">${showing?'记住星星瓶，避开月亮瓶':guessing?(recipe.length===2?'第 '+(part+1)+' 瓶':'找出星星瓶')+' · '+e(target.zh):phase==='win'?'调配成功！':'再看一眼正确的药水'}
      ${!guessing&&!showing?`<small>${e(target.en)} · ${e(target.zh)}</small>`:''}</div>
      <div class="ig-potions" style="--cols:${cards.length/2}">${cards.map((c,i)=>btn('flask',
        `${bottle(i,c.bad,guessing)}<span>${showing?'第 '+(i+1)+' 瓶':e(c.word.en)}</span>`,
        {v:i,off:!guessing||c.used,title:`第 ${i+1} 瓶，${showing||!guessing?c.bad?'月亮':'星星':'未知'}${showing?'':c.word.en}`,cls:'ig-bottle'+(c.used||!guessing&&!showing&&!c.bad&&c.word===target?' ig-brewed':'')})).join('')}</div>
      <div class="ig-labfoot">${showing?btn('cover','记住了，开始挑战',{cls:'ig-sun'}):guessing?btn('peek','再看一次',{cls:'ig-sun',off:peeked}):btn('next',n+1===ctx.rounds?'查看成绩':'下一轮',{cls:'ig-sun'})}</div></div>`);
    };
    const fresh=()=>{
      phase='show';target=draw();
      const bottles=options(target,'en',3);
      cards=ctx.shuffle(bottles.flatMap(word=>[{word,bad:true},{word,bad:false}]));
      recipe=[target];part=0;peeked=false;
      if(streak>=2&&bottles.length>1)recipe.push(bottles.find(w=>w!==target));
      render();
      ctx.prompt(window.IsleOpenings.potion);
      ctx.autoNext('[data-ig=cover]',5900)
    };
    act.cover=()=>{if(phase==='show'){
      phase='guess';render();
      ctx.prompt(recipe.length===2&&!part?`First, find "${target.en}". Then, bring me "${recipe[1].en}".`:target.en)
    }};
    act.peek=()=>{
      if(phase!=='guess'||peeked)return;
      peeked=true;phase='show';render();ctx.autoNext('[data-ig=cover]',2200)
    };
    act.flask=v=>{
      if(phase!=='guess')return;
      const c=cards[v], ok=!c.bad&&c.word===target;
      if(c.used)return;
      if(ok&&part+1<recipe.length){
        c.used=true;target=recipe[++part];window.IsleMusic.tone([620,780]);render();ctx.prompt(target.en);return
      }
      phase=ok?'win':'miss';if(ok)hits++;
      streak=ok&&!peeked?streak+1:0;
      ctx.answer(ok,target,peeked?6:recipe.length===2?15:10);ctx.read(target.en);render();
      if(!ok)el(`[data-ig="flask"][data-v="${v}"]`).classList.add('ig-spoiled');
      ctx.autoNext('[data-ig=next]',ok?1850:2800)
    };
    act.next=()=>{
      if(!['win','miss'].includes(phase))return;
      phase='end';if(++n>=ctx.rounds)return ctx.finish('成功调配了 '+hits+' 瓶星光药水！');
      fresh();
    };
    fresh();
  };

  const ticket=svg(`<circle cx="55" cy="55" r="50" fill="#ddecff"/><g fill="#fff" stroke-width="3"><rect transform="rotate(-16 55 55)" x="24" y="25" width="60" height="68" rx="8" stroke="#89b2fb"/><rect transform="rotate(10 55 55)" x="30" y="16" width="60" height="72" rx="8" stroke="#699afa"/></g>
    <g transform="translate(65 49) rotate(8) scale(1.4)">${star}</g><path d="M45 68l33 6" stroke="#96baff" stroke-width="4" stroke-linecap="round"/>`,'0 0 110 110','ig-ticket');
  games.pick=ctx=>{
    const {main,top,btn,draw,act,el,volume,e}=ui(ctx,'pick');
    let phase='form',lo,hi,students=[],number,n=0,direction='en',target,withNum=true,lastNo,mastered=0;
    top('随机抽背','可按学号点名。词卡和学号都会抽完一轮再重复');
    main(`<div class="ig-paper ig-pickform">${ticket}<h3>设置抽背方式</h3>
      <div class="ig-tabs">${btn('mode','看英文说中文',{cls:'ig-sel',v:'en'})}${btn('mode','看中文说英文',{v:'zh'})}</div>
      <label class="ig-check"><input type="checkbox" data-ig="roster" checked> 随机抽取学号</label>
      <div class="ig-range"><input type="number" min="1" max="9999" value="1" aria-label="起始学号"><span>到</span><input type="number" min="1" max="9999" value="40" aria-label="结束学号"><span>号</span></div>
      <div class="ig-warning" role="status"></div>${btn('begin','开始抽背')}</div>`);
    act.mode=(v,b)=>{
      direction=v;el('.ig-tabs .ig-sel')?.classList.remove('ig-sel');b.classList.add('ig-sel');
    };
    act.roster=(_,b)=>{withNum=b.checked;el('.ig-range').hidden=!withNum;el('.ig-warning').textContent=''};
    act.begin=()=>{
      const range=el('.ig-range').querySelectorAll('input');
      lo=+range[0].value;hi=+range[1].value;
      if(withNum&&(!Number.isInteger(lo)||!Number.isInteger(hi)||lo<1||hi>9999||lo>hi)){
        el('.ig-warning').textContent='请填写 1 到 9999 之间的整数，起始学号不能大于结束学号。';return;
      }
      next();
    };
    const next=()=>{
      target=draw();phase='drawing';
      if(withNum){
        if(!students.length){
          students=ctx.shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i));
          if(students.length>1&&students[students.length-1]===lastNo)students.reverse();
        }
        number=students.pop();lastNo=number;
      }
      top(n+1,direction==='en'?'说出单词的中文意思，再翻面检查':'说出对应的英文单词，再翻面检查');
      main(`<div class="ig-picking">${ticket}<strong>${withNum?'正在抽取学号':'正在抽取词卡'}</strong></div>`);
      if(withNum)for(let i=0;i<7;i++)ctx.later(()=>{el('.ig-picking strong').textContent=(lo+Math.floor(Math.random()*(hi-lo+1)))+' 号'},wait(75*i));
      ctx.later(()=>{
        phase='front';
        const other=direction==='en'?'zh':'en';
        main(`<div class="ig-drawn"><h3>${withNum?'请 '+number+' 号同学作答':'幸运词卡'}</h3>
          ${btn('flip',`<span class="ig-face"><small>题目</small><strong>${e(target[direction])}</strong><small>点击翻面</small></span><span class="ig-face ig-back" aria-hidden="true"><small>参考答案</small><strong>${e(target[other])}</strong><small>${e(target[direction])}</small></span>`,{cls:'ig-cardflip'})}
          <div class="ig-judge">${direction==='en'?volume():''}${btn('flip','翻开答案')}</div></div>`);
        ctx.prompt(direction==='en'?target.en:'Say it in English.');
      },wait(650));
    };
    act.hear=()=>ctx.say(target.en);
    act.flip=()=>{
      if(phase!=='front'&&phase!=='back')return;
      const open=phase==='front';phase=open?'back':'front';
      el('.ig-cardflip').classList.toggle('ig-flipped',open);
      el('.ig-face').setAttribute('aria-hidden',String(open));el('.ig-back').setAttribute('aria-hidden',String(!open));
      if(open)ctx.read(target.en);
      el('.ig-judge').innerHTML=open?`${volume()}${btn('mark','需复习',{v:0,cls:'ig-light'})}${btn('mark','已掌握',{v:1})}`:
        `${direction==='en'?volume():''}${btn('flip','翻开答案')}`;
    };
    act.mark=v=>{
      if(phase!=='back')return;
      phase='end';if(+v)mastered++;
      ctx.answer(!!+v,target);
      if(++n>=ctx.rounds)return ctx.finish(`已掌握 ${mastered} 个，需复习 ${n-mastered} 个`);
      next();
    };
  };
})();
