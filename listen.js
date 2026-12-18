/* Original listening activities for Word Isle. */
(() => {
  'use strict';
  const games = window.Games = window.Games || {};
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const svg=(box,body,cls='')=>`<svg class="${cls}" viewBox="0 0 ${box}" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const icon=body=>svg('24 24',`<g stroke="currentColor" stroke-width="2.1">${body}</g>`,'ls-glyph');
  const hear=icon('<path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>');
  const eye=icon('<path d="M2 12C7 3 17 3 22 12 17 21 7 21 2 12Z"/><circle cx="12" cy="12" r="3"/>');
  const undo=icon('<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12"/>');
  const dish=icon('<path d="M2 18h20M4 15a8 8 0 0 1 16 0ZM12 7V4m-2 0h4"/>');
  const clouds=`<g fill="#fff"><path d="M0 54C-3 35 18 17 42 25 52-7 106-10 119 27 141 15 169 34 166 54Z"/></g>`;
  const skyline=svg('1100 375',`
    <defs><linearGradient id="ls-mountains" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#78d6d2"/><stop offset="1" stop-color="#b1eada"/></linearGradient></defs>
    <circle cx="1001" cy="55" r="88" fill="#fff" opacity=".18"/><circle cx="1001" cy="55" r="66" fill="#fff" opacity=".37"/><circle cx="1001" cy="55" r="49" fill="#fff1a2"/>
    <g class="ls-clouds" opacity=".75"><g transform="translate(17 44) scale(1.35)">${clouds}</g><g transform="translate(462 16) scale(.65)">${clouds}</g><g transform="translate(787 82) scale(.78)">${clouds}</g></g>
    <g opacity=".8"><g transform="translate(300 174) scale(1.25)">${clouds}</g><g transform="translate(642 110) scale(.6)">${clouds}</g><g transform="translate(930 178) scale(1.55)">${clouds}</g><g transform="translate(-67 185) scale(1.45)">${clouds}</g></g>
    <path fill="url(#ls-mountains)" d="M0 232Q90 152 204 217T446 260Q515 190 593 233T780 270Q900 145 1100 217V375H0Z"/>
    <path fill="#8adcb6" d="M0 257Q143 203 312 283Q460 303 675 243 820 207 982 297L1100 280V375H0Z"/>
    <path fill="#c4ec77" d="M0 288Q127 251 332 306T730 315Q881 265 1100 236V375H0Z"/>
    <path fill="#93d864" d="M0 303Q145 262 312 337Q521 409 770 319T1100 255V375H0Z"/>
    <path fill="#66bd73" d="M0 337Q203 292 494 373Q711 307 1100 323V375H0Z"/>
    ${[26,54,84,129,333,375,727,763,821,989,1030,1082].map((x,i)=>`<g transform="translate(${x} ${322+i%4*9}) scale(${.68+i%3*.25})"><path d="M0 0v-34" stroke="#527e4b" stroke-width="7"/><path d="M-18-19Q-23-36-6-68Q0-78 7-68Q32-18 14-14Q-4-10-18-19Z" fill="#2eab71"/><path d="M-12-36Q-5-61 0-61" stroke="#79dc7e" stroke-width="6"/></g>`).join('')}
    <g stroke="#fff" stroke-width="4" opacity=".95"><path d="M299 52q9-8 20 5 8-14 19-10m18 21q6-5 13 4 6-10 14-6M733 27q8-6 14 3 9-12 21-6"/></g>`,'ls-sky').replace('<svg ','<svg preserveAspectRatio="none" ');
  const balloonColors=[['#ffbd95','#fc605d','#c83456'],['#88f7d7','#0ac3aa','#03878d'],['#ffeb8f','#ffb228','#ef692f'],['#d4aefc','#9b6ef7','#6444cc']];
  function airship(i){
    const [light,base,dark]=balloonColors[i];
    return svg('190 219',`
      <defs><radialGradient id="ls-b${i}" cx=".31" cy=".21" r=".79"><stop stop-color="${light}"/><stop offset=".62" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/></radialGradient><linearGradient id="ls-o${i}" x1=".3" x2=".5" y1=".3" y2="1"><stop stop-color="#fffef1"/><stop offset="1" stop-color="#ffdd9e"/></linearGradient></defs>
      <path d="M64 138 77 187H113L126 138M95 145V177" stroke="#83513b" stroke-width="4"/>
      <path d="M94 152Q70 178 93 184Q112 181 101 166L97 169Z" fill="#fc8656"/><path d="M95 168q-10 16 0 16 10 0 0-16" fill="#ffed80"/>
      <path d="M69 177H121L116 200Q115 209 107 210H83Q74 210 73 200Z" fill="#d98b42" stroke="#965334" stroke-width="3"/>
      <path d="M76 192H115M78 200H112M87 186V206M103 186V206" stroke="#fab960" stroke-width="3"/>
      <rect x="66" y="174" width="58" height="12" rx="6" fill="#ffd677" stroke="#ad623d" stroke-width="3"/>
      <path d="M95 6C46 6 10 36 10 79Q10 119 70 157H120Q180 119 180 79C180 36 144 6 95 6Z" fill="url(#ls-b${i})" stroke="${dark}" stroke-width="3"/>
      <path d="M95 6C33 8-5 93 76 155H85C40 94 54 19 95 6ZM95 6C157 8 195 93 114 155H105C150 94 136 19 95 6Z" fill="url(#ls-o${i})"/>
      <path d="M11 74q11 14 24 0 13 14 26 0 14 14 34 0 20 14 34 0 13 14 26 0 13 14 24 0" stroke="#fff" stroke-width="3"/>
      <path d="M20 45Q39 18 67 15" stroke="#fff" stroke-width="8" opacity=".6"/>
      <path d="M90 33 95 21 100 33 114 35 104 44 107 57 95 50 83 57 86 44 76 35Z" fill="#ffef8b" stroke="#fff8dd" stroke-width="3"/>
      <rect x="68" y="150" width="54" height="13" rx="6.5" fill="${base}" stroke="${dark}" stroke-width="3"/><path d="M76 153H104" stroke="${light}" stroke-width="3"/>`,'ls-airship')
  }
  const bear=svg('160 157',`
    <g stroke="#88452a" stroke-width="4">
      <circle cx="32" cy="63" r="22" fill="#b76a34"/><circle cx="128" cy="63" r="22" fill="#b76a34"/>
      <circle cx="32" cy="63" r="11" fill="#fdc7a3"/><circle cx="128" cy="63" r="11" fill="#fdc7a3"/>
      <path d="M26 90C24 27 136 27 134 90Q136 135 80 135T26 90Z" fill="#e9954d"/>
      <path d="M48 57 45 39Q20 34 35 15Q45 5 59 12 80-6 101 12 119 4 129 19 138 37 115 40L112 57Q80 48 48 57Z" fill="#fff9e9"/>
      <path d="M48 46Q77 37 113 46M66 40l-3-12M96 40l3-12" stroke="#e6c6aa"/>
      <path d="M51 133Q23 111 15 134T51 144ZM109 133Q137 111 145 134T109 144Z" fill="#e9954d"/>
    </g>
    <ellipse cx="80" cy="104" rx="26" ry="21" fill="#fff2d1"/>
    <path d="M72 95Q80 90 88 95Q89 100 80 104 71 100 72 95Z" fill="#543023"/>
    <g fill="#453029" class="ls-eyes"><ellipse cx="55" cy="84" rx="5" ry="7"/><ellipse cx="105" cy="84" rx="5" ry="7"/><circle cx="54" cy="81" r="1.7" fill="#fff"/><circle cx="104" cy="81" r="1.7" fill="#fff"/></g>
    <g fill="#ff9c83"><ellipse cx="44" cy="98" rx="10" ry="6"/><ellipse cx="116" cy="98" rx="10" ry="6"/></g>
    <path class="ls-mouth" d="M70 107Q80 112 90 107Q80 126 70 107Z" stroke="#593427" stroke-width="3" fill="#f98877"/>
    <path d="M80 139C46 112 47 165 80 143 113 165 114 112 80 139Z" fill="#fe5948" stroke="#b7333a" stroke-width="3"/><circle cx="80" cy="141" r="8" fill="#ffbd4a" stroke="#b7333a" stroke-width="3"/>`,'ls-bear');
  const recipes=[
    ['apple','苹果','an apple',`<path d="M49 34C27 14 8 34 14 57 21 87 32 93 50 85 68 93 80 87 86 57 92 34 73 14 49 34Z" fill="#ff514c"/><path d="M50 37q0-16-9-23" stroke-width="6"/><path d="M51 25Q53 6 78 11 73 30 51 25Z" fill="#8bd757"/><path d="M27 52q1-12 10-13" stroke="#ffd6bd" stroke-width="7"/>`],
    ['sandwich','三明治','a sandwich',`<path d="M7 60 64 29 93 60 88 77 12 81Z" fill="#e8913f"/><path d="M9 63Q3 74 25 69T43 71Q56 79 66 69T92 70L89 56 14 48Z" fill="#73c849"/><path d="M6 54 86 52 90 62 67 62 54 73 40 64 9 65Z" fill="#ffcd47"/><path d="M6 50 60 14 94 49 92 57 9 60Z" fill="#ffd278"/><path d="M18 47 59 23 81 45Z" fill="#fff7cf" stroke="none"/>`],
    ['milk','牛奶','a glass of milk',`<path d="M20 15H80L74 85Q49 93 26 85Z" fill="#bcf1ff"/><path d="M27 35H73L69 80Q50 86 31 80Z" fill="#fff" stroke="none"/><path d="M28 26l4 42" stroke="#fff" stroke-width="5"/><ellipse cx="50" cy="15" rx="30" ry="5" fill="#dcfaff"/><path d="M27 35q22-7 46 0" stroke="#fff"/>`],
    ['banana','香蕉','a banana',`<path d="M12 60Q47 79 71 30L68 15 78 12 86 30C99 72 41 106 10 70Z" fill="#ffda42"/><path d="M17 67Q53 87 79 37" stroke="#fffca1" stroke-width="5"/><path d="M11 65l4 4M71 16l6-2" stroke-width="7"/>`],
    ['egg','鸡蛋','an egg',`<path d="M40 18C72-1 73 23 85 35 103 53 87 77 70 80 47 96 36 78 20 78 1 76 5 44 23 37Z" fill="#fffdf8"/><circle cx="51" cy="50" r="22" fill="#ffc42e" stroke="#f39726"/><path d="M39 47q2-9 9-10" stroke="#fff2ac" stroke-width="6"/>`],
    ['carrot','胡萝卜','a carrot',`<path d="M62 34Q54 9 67 10L71 21Q85 3 88 14L78 27Q95 23 94 33Q89 40 67 40Z" fill="#60cb58"/><path d="M9 89Q19 56 45 30C56 20 82 43 72 55Q46 79 9 89Z" fill="#ff912d"/><path d="M49 38l8 8M26 62l7 6m13-5 4 5" stroke="#ca6121"/><path d="M36 48l6-7" stroke="#ffed9e" stroke-width="6"/>`],
    ['cookie','曲奇','a cookie',`<circle cx="50" cy="50" r="40" fill="#db893f"/><circle cx="48" cy="47" r="36" fill="#f8c471" stroke="none"/><path d="M24 38q3-13 18-15" stroke="#ffdf9b" stroke-width="6"/>${[[28,48],[38,71],[65,65],[50,42],[69,33],[39,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" stroke="none" fill="#82462b"/>`).join('')}`],
    ['cake','蛋糕','a slice of cake',`<path d="M12 44 61 27 88 42V81Q61 90 12 80Z" fill="#ffbd71"/><path d="M12 62q45 6 76 0" stroke="#fff2cf" stroke-width="9"/><path d="M12 44 57 19Q87 25 88 42V56Q79 61 69 51 51 69 38 51 26 61 12 55Z" fill="#fff3dc"/><circle cx="52" cy="24" r="12" fill="#ff565b"/><path d="M51 11q10-9 18 0" stroke="#53a043"/>`],
    ['pizza','披萨','a slice of pizza',`<path d="M10 27Q46 0 90 26L48 90Z" fill="#ffc33b"/><path d="M13 27Q51 5 87 26" stroke="#f58e39" stroke-width="13"/><path d="M8 27Q8 17 21 14 54-1 89 19Q97 24 90 30" stroke-width="4"/><g fill="#f45638" stroke="#ba4127"><circle cx="39" cy="38" r="9"/><circle cx="62" cy="32" r="8"/><circle cx="50" cy="61" r="8"/></g>`],
    ['ice cream','冰淇淋','an ice cream cone',`<path d="M24 40H76L50 92Z" fill="#f7b660"/><path d="M39 51l16 19M61 51 44 69" stroke="#cb7632"/><path d="M24 35C24-1 76-1 76 35 90 52 71 60 61 50 52 63 42 56 39 50 17 65 10 43 24 35Z" fill="#ffa9cf"/><path d="M34 27q4-12 17-12" stroke="#ffe4f4" stroke-width="6"/><path d="M37 36l4 3m8-13 4-4m7 11 5 2" stroke="#a95c51" stroke-width="5"/>`],
    ['hamburger','汉堡','a hamburger',`<rect x="11" y="54" width="78" height="29" rx="14" fill="#ef9a3f"/><rect x="9" y="49" width="82" height="20" rx="10" fill="#985333"/><path d="M11 46 92 47 84 57H67L55 66 39 57H12Z" fill="#ffd13a"/><path d="M11 41Q-1 49 16 54L31 48Q41 57 53 50T75 51Q100 59 88 39Z" fill="#83cf46"/><path d="M10 42C10 0 90 0 90 42Z" fill="#ffbc58"/><path d="M28 29l5-3m13-6 5 3m10 8 6-2" stroke="#fff1b4" stroke-width="5"/>`],
    ['juice','果汁','a glass of juice',`<path d="M21 26H79L71 88H29Z" fill="#ffdb6c"/><path d="M27 37H73L67 83H33Z" fill="#ff9f21" stroke="none"/><path d="M54 61 66 11 86 7" stroke="#ef7451" stroke-width="7"/><path d="M33 47l3 23" stroke="#ffffb9" stroke-width="5"/><circle cx="28" cy="24" r="17" fill="#ffbf39" stroke="#ed8f1c"/><path d="M28 10v28M14 24h28M18 14l20 20M38 14 18 34" stroke="#fff3a5" stroke-width="3"/>`]
  ].map(([en,zh,phrase,art])=>({en,zh,phrase,art:svg('100 100',`<ellipse cx="50" cy="89" rx="36" ry="5" fill="#76351c" opacity=".13"/><g stroke="#834729" stroke-width="3.3">${art}</g>`,'ls-food')}));
  const word=f=>({en:f.en,zh:f.zh,sentence:`I'd like ${f.phrase}, please.`,cn:`请给我一份${f.zh}。`});
  const control=(job,label,cls='',other='')=>`<button type="button" class="ls-btn ${cls}" data-ls="${job}" ${other}>${label}</button>`;
  const indexes=n=>Array.from({length:n},(_,i)=>i);
  const faces=repeat(9,i=>`<i style="--i:${i}"></i>`);
  function mount(ctx,cafe){
    const {root,rounds,shuffle,esc}=ctx;
    const sweet = new Set(['apple','banana','cookie','cake','ice cream','juice']);
    const menu = ctx.specialty ? recipes.filter(item => sweet.has(item.en) === (ctx.specialty === 'sweet')) : recipes;
    let round=0,alive=true,phase='start',ticket=0,revealed=false,correct=0,selected=[],queue=[],goal=[],options=[],phrase='';
    const q=selector=>root.querySelector(selector);
    const handlers={};
    const click=event=>{
      const b=event.target.closest('[data-ls]');
      if(!alive||!b||b.disabled||!root.contains(b))return;
      handlers[b.dataset.ls]?.(+b.dataset.index)
    };
    const key=event=>{
      if(!alive||event.repeat||event.altKey||event.ctrlKey||event.metaKey||event.defaultPrevented||
        event.target.closest?.('dialog,input,textarea,[contenteditable=true],select')||document.querySelector('dialog[open]'))return;
      const k=event.key.toLowerCase();
      let action='';
      if(k==='r')action='listen';
      else if(/^[1-6]$/.test(k))action='pick';
      else if(k==='backspace'&&cafe)action='undo';
      else if(k==='enter'&&!event.target.closest?.('button'))action=phase==='result'?'next':cafe?'serve':'';
      if(!action||!handlers[action])return;
      event.preventDefault();handlers[action](+k-1);
    };
    const stop=()=>{ticket++;ctx.stopVoice?.()};
    function updateControls(){
      const playing=phase==='listen',ready=phase==='ready';
      q('.ls-game').classList.toggle('ls-speaking',playing);
      q('.ls-prompt').innerHTML=revealed?`<span lang="en">${esc(phrase)}</span>`:`<span class="ls-wave" aria-hidden="true">${faces}</span><span>${playing?'请听英语…':cafe?'按听到的顺序选餐':'选出听到的单词释义'}</span>`;
      q('[data-ls="show"]').innerHTML=eye+(revealed?'隐藏原文':playing?'跳过听音':'看原文');
      q('[data-ls="listen"]').disabled=phase==='result'||phase==='done';
      q('[data-ls="show"]').disabled=phase==='result'||phase==='done';
      if(cafe){
        q('.ls-tray').innerHTML=goal.map((f,i)=>`<div class="ls-slot ${selected[i]!=null?'ls-loaded':''}">${selected[i]!=null?options[selected[i]].art:i+1}</div>`).join('');
        q('[data-ls="serve"]').disabled=!ready||selected.length!==goal.length;
        q('[data-ls="undo"]').disabled=!ready||!selected.length;
      }
      options.forEach((f,i)=>{
        const b=q(`[data-ls="pick"][data-index="${i}"]`);
        b.disabled=!ready||(cafe&&(selected.includes(i)||selected.length===goal.length));
        b.classList.toggle('ls-used',cafe&&selected.includes(i))
      });
    }
    async function listen(manual=false){
      if(!alive||!['ready','listen','start'].includes(phase))return;
      stop();
      const token=ticket;
      phase='listen';revealed=false;updateControls();
      let ok=false;
      try{ok=await (manual?ctx.say:ctx.read)(phrase)}catch{}
      if(!alive||token!==ticket)return;
      phase='ready';revealed=!ok;updateControls()
    }
    function show(){
      if(!alive||!['ready','listen'].includes(phase))return;
      stop();phase='ready';revealed=!revealed;updateControls()
    }

    function draw(){
      if(!alive)return;
      selected=[];revealed=false;phase='start';
      if(cafe){
        const count=(round%3===2||round>=Math.ceil(rounds*.55))?3:2;
        options=shuffle(menu).slice(0,6);goal=shuffle(options).slice(0,count);
        const items=goal.map(f=>f.phrase);
        phrase=`I'd like ${items.slice(0,-1).join(', ')} and ${items[items.length-1]}, please.`;
      }else{
        if(!queue.length)queue=shuffle(ctx.words);
        const w=queue.pop();goal=[w];phrase=w.en;
        options=shuffle([w,...shuffle(ctx.words.filter(x=>x.zh!==w.zh&&x.en!==w.en)).slice(0,3)])
      }
      const choices=options.map((f,i)=>{
        const inside=cafe?`${f.art}<span>${f.zh}</span>`:`<span class="ls-drift">${airship(i)}<span class="ls-translation ${f.zh.length>7?'ls-long':''}">${esc(f.zh)}</span></span>`;
        return control('pick',`${inside}<kbd>${i+1}</kbd>`,cafe?'ls-menu':'ls-balloon',`data-index="${i}" style="--i:${i}" aria-label="${i+1} ${esc(f.zh)}" disabled`)
      }).join('');
      const stage=cafe?`<div class="ls-shop">
        <div class="ls-counter"><div class="ls-stick"></div>${bear}<div class="ls-tray" aria-label="点餐托盘"></div><div class="ls-hangers" aria-hidden="true"><i></i><i></i><i></i></div></div>
        <div class="ls-menu-grid">${choices}</div>
        <div class="ls-actions">${control('undo',undo+'撤回','','disabled')+control('serve',dish+'上菜','ls-strong','disabled')}</div>
      </div>`:`<div class="ls-scene">${skyline}<div class="ls-port">${choices}</div></div>`;
      root.innerHTML=`<section class="ls-game ${cafe?'ls-cafe':'ls-trip'}">
        <div class="ls-top"><b>第 ${round+1} / ${rounds} 题</b><strong>${cafe?`听订单，按顺序选出 ${goal.length} 份餐点`:'听英语，点选对应的热气球'}</strong><div class="ls-tally"><i style="width:${round/rounds*100}%"></i></div></div>
        <div class="ls-reader">${control('listen',hear+'重听','ls-listen','title="按 R 键重听"')}<div class="ls-prompt" aria-live="polite"></div>${control('show',eye+'看原文','ls-show')}</div>
        ${stage}<div class="ls-feedback" role="status"></div>
      </section>`;
      listen()
    }
    function answer(){
      if(phase!=='ready'||selected.length!==goal.length)return;
      phase='result';revealed=true;stop();updateControls();
      const missed=goal.filter((f,i)=>f!==options[selected[i]]),ok=!missed.length;
      if(ok)correct++;
      q('.ls-game').classList.add(ok?'ls-win':'ls-fail');
      q('.ls-tally i').style.width=(round+1)/rounds*100+'%';
      if(!cafe){
        q(`[data-ls="pick"][data-index="${options.indexOf(goal[0])}"]`).classList.add('ls-good');
        if(!ok)q(`[data-ls="pick"][data-index="${selected[0]}"]`).classList.add('ls-bad')
      }else{
        const tray=q('.ls-tray');
        tray.innerHTML=goal.map((f,i)=>`<div class="ls-slot ls-loaded ${options[selected[i]]===f?'ls-good':'ls-bad'}">${options[selected[i]].art}</div>`).join('');
      }
      const caption=ok?(cafe?'上菜成功！':'起飞啦！'):(cafe?'正确顺序':'正确答案');
      const correctAnswer=cafe?goal.map(f=>`${f.en} · ${f.zh}`).join(' ／ '):`${esc(phrase)} · ${esc(goal[0].zh)}`;
      q('.ls-feedback').innerHTML=`<div><strong>${caption}</strong> <span>${correctAnswer}</span></div>${control('next',round+1===rounds?'查看成绩':'下一题','ls-strong')}`;
      ctx.answer(ok,cafe?word(missed[0]||goal[0]):goal[0]);
      missed.slice(1).forEach(f=>ctx.miss?.(word(f)));
      ctx.autoNext('[data-ls=next]',ok?2050:3100)
    }
    handlers.listen=()=>listen(true);
    handlers.show=show;
    handlers.pick=i=>{
      if(phase!=='ready'||!options[i]||selected.includes(i)||selected.length>=goal.length)return;
      selected.push(i);
      if(cafe)updateControls();else answer()
    };
    handlers.undo=()=>{if(phase==='ready'&&cafe&&selected.length){selected.pop();updateControls()}};
    handlers.serve=()=>{if(cafe)answer()};
    handlers.next=()=>{
      if(phase!=='result'||!alive)return;
      phase='done';ticket++;
      if(++round>=rounds){ctx.finish(cafe?`成功送出 ${correct} 份订单`:`成功放飞 ${correct} 个热气球`);return}
      draw()
    };
    ctx.onCleanup(()=>{alive=false;stop();root.removeEventListener('click',click);document.removeEventListener('keydown',key)});
    root.addEventListener('click',click);document.addEventListener('keydown',key);draw()
  }
  games.balloon=ctx=>mount(ctx,false);
  games.cafe=ctx=>mount(ctx,true);
})();
