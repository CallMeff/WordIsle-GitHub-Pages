/* Spell Sprint — two independent controls and one shared English prompt. */
(() => {
  'use strict';
  const keys=['QWEASDZXC','IOPJKLBNM'], teams=['Blue','Orange'];
  const alpha='abcdefghijklmnopqrstuvwxyz';
  const icon=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" aria-hidden="true">'+path+'</svg>';
  const audio=icon('<path d="M3 14v-2a9 9 0 1 1 18 0v2"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>');
  const star=icon('<path d="m12 2.8 3 5.8 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.9 3.1 1.1-6.5-4.7-4.6L9 8.6Z" fill="#ffcd4b" stroke="#cc7b15" stroke-width="1.6"/>');
  const paw=icon('<g stroke="none" fill="currentColor"><ellipse cx="4" cy="10" rx="2.5" ry="3.2" transform="rotate(-19 4 10)"/><ellipse cx="9" cy="5.5" rx="2.5" ry="3.3"/><ellipse cx="15.5" cy="5.5" rx="2.5" ry="3.3"/><ellipse cx="20" cy="10" rx="2.5" ry="3.2" transform="rotate(19 20 10)"/><path d="M5 17c0-3 4-7.1 7-7.1s7 4.1 7 7.1c0 5.6-4 3.4-7 3.4S5 22.6 5 17Z"/></g>');
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  // Balanced groups keep every letter reachable by a fixed set of six physical keys.
  function racks(letters,shuffle){
    const count=Math.ceil(letters.length/6);
    return Array.from({length:count},(_,i)=>{
      const start=Math.floor(i*letters.length/count),end=Math.floor((i+1)*letters.length/count);
      const part=letters.slice(start,end);
      const fill=shuffle([...alpha].filter(l=>!part.includes(l))).slice(0,6-part.length);
      const scramble=()=>{
        const pool=shuffle([...part,...fill]);
        if(pool.join('').startsWith(part)&&pool.some(l=>l!==part[0])){
          const j=pool.findIndex(l=>l!==part[0]); [pool[0],pool[j]]=[pool[j],pool[0]]
        }
        return pool
      };
      let a=scramble(), b=scramble();
      if(a.join('')===b.join('')){
        const j=b.findIndex((l,k)=>k>1&&l!==b[1]);
        if(j>1)[b[1],b[j]]=[b[j],b[1]];
        else b.reverse()
      }
      return {start,end,sets:[a,b]}
    })
  }
  window.Games=window.Games||{};
  window.Games.duel=ctx=>{
    const {root,rounds,esc,shuffle}=ctx;
    const pool=ctx.words.filter(w=>/[a-z]/i.test(w.en));
    if(!pool.length){ctx.finish('Add English words to play.');return}
    const find=s=>root.querySelector(s);
    const scores=[0,0],streaks=[0,0],drags=new Map();
    let bag=[],n=0,stars=0,serial=0,dead=false,phase='loading',word,letters,groups,players;
    const fresh=t=>!dead&&t===serial;
    root.innerHTML=`<section lang="en" class="sr-root">
      <div class="sr-top"><b></b><div class="sr-meter"><i></i></div><span>First +12 · Second +10</span><strong>${star}<span data-sr-stars></span></strong></div>
      <div class="sr-sky">
        ${repeat(2,i=>`<div class="sr-cat sr-p${i}" aria-hidden="true"><i></i></div>`)}
        <div class="sr-head"></div>
      </div>
      <div class="sr-players">${repeat(2,i=>`<section aria-label="${teams[i]} team" class="sr-player sr-p${i}">
        <div class="sr-label"><strong>${paw}${teams[i]}</strong><div class="sr-power"><i></i></div><b data-sr-score>0 pts</b></div>
        <div class="sr-slots" aria-label="Drop letters here"></div><div class="sr-note" aria-live="polite"></div>
        <div class="sr-keys">${repeat(6,k=>`<button type="button" data-sr="${i}${k}" disabled><kbd>${keys[i][k]}</kbd><strong></strong></button>`)}
          <svg class="sr-line" aria-hidden="true"><polyline/></svg>
        </div>
        <div class="sr-actions">${['Undo','Hint','Check'].map((name,j)=>`<button type="button" data-sr="${i}${j+6}" disabled><span>${name}</span><kbd>${keys[i][j+6]}</kbd></button>`).join('')}</div>
      </section>`)}</div></section>`;
    const panels=[0,1].map(i=>{
      const el=find('.sr-player.sr-p'+i),q=s=>el.querySelector(s);
      return {el,score:q('[data-sr-score]'),slots:q('.sr-slots'),note:q('.sr-note'),buttons:[...el.querySelectorAll('button')],
        power:q('.sr-power i'),keys:q('.sr-keys'),line:q('polyline'),cat:find('.sr-cat.sr-p'+i)}
    });
    const control=(action,text)=>`<button type="button" data-sr="${action}">${text}</button>`;
    function head(){
      const end=phase==='end',flash=phase==='flash',play=phase==='play';
      const title=end||flash?esc(word.en):play?'Spell the word':'Listen carefully';
      const clue=end?word.sentence||word.zh||'':flash?'Remember the spelling':play?'Swipe, tap or drag the letters':'Both teams hear the same word';
      const btn=flash?'':end?control('hear',audio+' Replay')+control('next',n+1===rounds?'Results':'Next round'):play?control('hear',audio+' Listen again'):control('flash','Flash word');
      find('.sr-sky').dataset.phase=phase;
      find('.sr-head').innerHTML=`<strong aria-live="polite">${title}</strong><small>${esc(clue)}</small><div>${btn}</div>`;
      find('[data-sr-stars]').textContent=`${stars} / ${2*rounds}`
    }
    const current=p=>groups.find(g=>p.picks.length<g.end)||groups[groups.length-1];
    const mismatch=p=>p.picks.findIndex((v,k)=>v.letter!==letters[k]);
    function note(i){
      const p=players[i],g=current(p),len=p.picks.length;
      if(phase==='end')return `${p.points===12?'First':'Great job'}! +${p.points}`+(streaks[i]>1?` · ${streaks[i]} in a row!`:'');
      if(phase!=='play')return 'Get ready!';
      if(p.lock)return p.sent?'Hint sent!':'Send a hint for a team star';
      if(p.gift&&!p.repair)return `${teams[1-i]}’s hint · ${word.en}`;
      if(p.repair)return 'Keep the green letters!';
      if(p.hint)return `Next letter · ${letters[len].toUpperCase()}`;
      if(len===letters.length)return 'Swap letters or check';
      if(groups.length>1)return `Part ${groups.indexOf(g)+1} of ${groups.length} · ${len}/${letters.length}`;
      return len?`${len} / ${letters.length} letters`:'Tap Hint for the next letter'
    }
    function paint(i){
      for(const d of drags.values())if(d.i===i)clearDrag(d);
      const p=players[i],ui=panels[i],g=current(p),len=p.picks.length,full=len===letters.length;
      const editing=phase==='play'&&!p.lock&&!p.repair,hide=p.lock&&phase!=='end',done=phase==='end';
      const state=p.lock?'hit':p.repair?'miss':p.gift?'gift':'';
      ui.score.textContent=scores[i]+' pts';
      ui.power.style.width=(len/letters.length*100)+'%';
      ui.el.dataset.status=ui.cat.dataset.status=state;
      ui.el.classList.toggle('sr-wait',hide);
      let j=0;
      ui.slots.innerHTML=Array.from(word.en,c=>{
        if(!/[a-z]/i.test(c))return `<span class="sr-fixed">${c===' '?'&nbsp;':esc(c)}</span>`;
        const k=j++,l=p.picks[k]?.letter,show=l&&/[A-Z]/.test(c)?l.toUpperCase():l;
        const kind=done?'match':p.repair?k<p.prefix?'match':'error':l?'filled':k===len&&editing?'cursor':'';
        return `<span ${l&&editing?`data-sr-picked="${i}-${k}"`:''} class="${kind}">${hide?'•':show?esc(show):''}</span>`
      }).join('');
      ui.slots.dataset.size=word.en.length>15?'small':word.en.length>7?'medium':'regular';
      ui.note.textContent=note(i);
      let marked=false;
      ui.buttons.forEach((b,k)=>{
        if(k<6){
          const used=p.picks.slice(g.start).some(v=>v.key===k),l=g.sets[i][k];
          b.querySelector('strong').textContent=hide?'•':l;
          b.classList.toggle('sr-used',used&&!hide);
          b.disabled=!editing||full||used;
          const hint=p.hint&&!marked&&!b.disabled&&l===letters[len];
          if(hint)marked=true;
          b.classList.toggle('sr-hint',hint)
        }else if(k===8){
          b.querySelector('span').textContent=hide?p.sent?'Sent!':'Send hint':'Check';
          b.disabled=hide?p.sent:!editing||!full
        }else b.disabled=!editing||(k===6?!len:p.hint||full)
      })
    }
    function render(){head();paint(0);paint(1)}
    function open(){phase='play';render()}
    function flash(){
      const t=++serial;ctx.stopVoice();phase='flash';render();
      ctx.later(()=>{if(fresh(t))open()},Math.min(5500,1500+letters.length*145))
    }
    function begin(){
      if(!bag.length){
        bag=shuffle(pool);
        if(bag.length>1&&bag[0].en===word?.en)bag.reverse()
      }
      word=bag.shift();letters=word.en.toLowerCase().replace(/[^a-z]/g,'');
      groups=racks(letters,shuffle);
      players=[0,1].map(()=>({picks:[],lock:false,points:0,misses:0}));
      find('.sr-top>span').textContent='First +12 · Second +10';
      phase='listen';find('.sr-top b').textContent=`Round ${n+1} / ${rounds}`;
      find('.sr-meter i').style.width=((n+1)/rounds*100)+'%';
      render();
      const t=++serial;
      const prompt=window.IsleVoicePack?.['can you spell']&&window.IsleVoicePack[word.en.toLowerCase()]?`Can you spell "${word.en}"?`:word.en;
      (async()=>{
        let ok=false;
        try{
          ok=await ctx.read(prompt);
          if(fresh(t)&&!ok&&prompt!==word.en)ok=await ctx.read(word.en)
        }catch{}
        if(!fresh(t)||phase!=='listen')return;
        if(ok)open();else flash()
      })()
    }
    function grade(){
      phase='end';const t=++serial;ctx.stopVoice();
      const bonus=players.some(p=>p.sent)||players.every(p=>!p.misses);
      stars+=bonus?2:1;
      render();
      find('.sr-top>span').textContent=bonus?'Team stars +2':'Team star +1';
      ctx.autoNext('[data-sr=next]',word.sentence?3700:2400);
      ctx.later(async()=>{
        if(!fresh(t)||phase!=='end')return;
        const played=await ctx.read(word.en);
        if(played&&fresh(t)&&word.sentence&&window.IsleVoicePack?.[word.sentence.toLowerCase()])await ctx.read(word.sentence)
      },350)
    }
    function hint(i){
      const p=players[i],k=mismatch(p);
      if(k>=0)p.picks.length=k;
      p.hint=true;p.repair=false;paint(i)
    }
    // Teammates may still be drawing a chain. Never repaint their board or break their pointer capture.
    function send(i){
      const target=players[1-i],ui=panels[1-i];
      players[i].sent=true;paint(i);
      target.gift=true;
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        const a=panels[i].buttons[8].getBoundingClientRect(),b=ui.note.getBoundingClientRect();
        const token=document.createElement('span');
        token.className='sr-token';token.innerHTML=star;root.append(token);
        const dx=b.x+b.width/2-a.x-a.width/2,dy=b.y+b.height/2-a.y-a.height/2;
        token.style.left=a.x+a.width/2+'px';token.style.top=a.y+a.height/2+'px';
        token.animate?.([{transform:'scale(.55)'},{transform:`translate(${dx/2}px,${dy*.8}px) rotate(140deg) scale(1.4)`},
          {transform:`translate(${dx}px,${dy}px) rotate(360deg) scale(.4)`,opacity:0}],{duration:620,fill:'forwards'});
        ctx.later(()=>token.remove(),650)
      }
      if(!target.repair){
        ui.el.dataset.status='gift';
        ui.note.textContent=note(1-i)
      }
      ctx.later(()=>{
        if(players[1-i]!==target||target.lock)return;
        target.gift=false;
        ui.el.dataset.status=target.repair?'miss':'';
        ui.note.textContent=note(1-i)
      },Math.min(4400,1800+letters.length*140))
    }
    function check(i){
      const p=players[i],other=players[1-i];
      const wrong=mismatch(p);
      if(wrong>=0){
        p.repair=true;p.prefix=wrong;p.gift=false;p.misses++;streaks[i]=0;
        ctx.answer(false,word,0);paint(i);
        ctx.later(()=>{if(!dead&&players[i]===p)hint(i)},850);
        return
      }
      p.lock=true;p.points=other.lock?10:12;
      if(!p.misses)streaks[i]++;
      scores[i]+=p.points;ctx.answer(true,word,p.points);
      if(other.lock)grade();else paint(i)
    }
    function press(i,k){
      const p=players[i];
      if(phase!=='play'||ctx.suspended||panels[i].buttons[k].disabled)return;
      if(p.lock){if(k===8&&!p.sent)send(i);return}
      if(k===7){hint(i);return}
      if(k===8){check(i);return}
      p.hint=false;
      if(k===6)p.picks.pop();
      else p.picks.push({key:k,letter:current(p).sets[i][k]});
      paint(i)
    }
    function action(b){
      if(dead||ctx.suspended||!b||b.disabled||!root.contains(b))return;
      const v=b.dataset.sr;
      if(/^[01][0-8]$/.test(v)){press(+v[0],+v[1]);return}
      if(v==='flash'&&phase==='listen'){flash();return}
      if(v==='hear'&&(phase==='play'||phase==='end')){
        const t=++serial;
        ctx.say(word.en).then(ok=>{if(!ok&&fresh(t)&&phase==='play')flash()});
        return
      }
      if(v!=='next'||phase!=='end')return;
      phase='loading';serial++;ctx.stopVoice();
      if(++n<rounds){begin();return}
      const outcome=scores[0]===scores[1]?'Tie!':teams[+(scores[1]>scores[0])]+' wins!';
      ctx.finish(`Blue ${scores[0]} · Orange ${scores[1]} · ${outcome} · Team stars ${stars}/${2*rounds}`)
    }
    function clearDrag(d){
      drags.delete(d.ptr);d.ghost?.remove();
      const ui=panels[d.i];
      ui.line.removeAttribute('points');
      for(const k of d.chain||[])delete ui.buttons[k].dataset.chain;
      ui.el.classList.remove('sr-drag','sr-over','sr-revert');
      if(ui.el.hasPointerCapture?.(d.ptr))ui.el.releasePointerCapture(d.ptr)
    }
    const within=(el,x,y)=>{
      const r=el.getBoundingClientRect();
      return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom
    };
    function down(e){
      if(e.button!==0||phase!=='play'||ctx.suspended)return;
      const b=e.target.closest('.sr-player button[data-sr],[data-sr-picked]');
      if(!b||b.disabled)return;
      const picked=b.dataset.srPicked;
      const i=+(picked||b.dataset.sr)[0],k=picked?+picked.slice(2):+b.dataset.sr[1];
      if([...drags.values()].some(d=>d.i===i))return;
      e.preventDefault();
      if(!picked&&k>=6){action(b);return}
      const d={ptr:e.pointerId,i,k,picked,b,x:e.clientX,y:e.clientY};
      if(!picked){
        d.chain=[k];
        d.room=current(players[i]).end-players[i].picks.length;
        d.rects=panels[i].buttons.slice(0,6).map(b=>b.getBoundingClientRect());
        d.board=panels[i].keys.getBoundingClientRect()
      }
      drags.set(d.ptr,d);panels[i].el.setPointerCapture?.(d.ptr)
    }
    function move(e){
      const d=drags.get(e.pointerId);if(!d)return;
      const x=e.clientX,y=e.clientY,ui=panels[d.i];
      if(!d.ghost){
        if(Math.hypot(x-d.x,y-d.y)<6)return;
        const g=d.ghost=document.createElement('div');
        g.className='sr-ghost sr-p'+d.i;
        g.textContent=d.picked?d.b.textContent:d.b.querySelector('strong').textContent;
        document.body.append(g);ui.el.classList.add(d.picked?'sr-revert':'sr-drag')
      }
      if(d.chain&&d.room>1){
        const k=d.rects.findIndex((r,index)=>!ui.buttons[index].disabled&&
          Math.abs(x-r.x-r.width/2)<r.width*.42&&Math.abs(y-r.y-r.height/2)<r.height*.44);
        if(k>=0&&d.chain.length<d.room&&!d.chain.includes(k))d.chain.push(k);
        if(d.chain.length>1){
          const points=d.chain.map((key,j)=>{
            const r=d.rects[key];
            ui.buttons[key].dataset.chain=j+1;
            return (r.x+r.width/2-d.board.x)+','+(r.y+r.height/2-d.board.y)
          });
          ui.line.setAttribute('points',points.join(' '));
          const chain=within(ui.keys,x,y);
          d.ghost.textContent=(chain?d.chain:[d.k]).map(key=>ui.buttons[key].querySelector('strong').textContent).join('');
          d.ghost.classList.toggle('sr-chain',chain)
        }
      }
      d.ghost.style.transform='translate3d('+(x-29)+'px,'+(y-53)+'px,0) rotate(-6deg)';
      ui.el.classList.toggle('sr-over',within(ui.slots,x,y))
    }
    function up(e){
      const d=drags.get(e.pointerId);if(!d)return;
      clearDrag(d);
      if(e.type!=='pointerup'||ctx.suspended||phase!=='play')return;
      const ui=panels[d.i],p=players[d.i],x=e.clientX,y=e.clientY;
      if(!d.picked){
        if(d.chain.length>1&&within(ui.keys,x,y)){
          const bank=current(p).sets[d.i];
          p.hint=false;
          for(const key of d.chain)p.picks.push({key,letter:bank[key]});
          paint(d.i)
        }else if(!d.ghost||within(ui.slots,x,y))press(d.i,d.k);
        return
      }
      if(!d.ghost||!within(ui.el,x,y))return;
      const g=groups.find(t=>d.k>=t.start&&d.k<t.end);
      if(within(ui.slots,x,y)){
        const dst=document.elementFromPoint(x,y)?.closest('[data-sr-picked]');
        if(!dst)return;
        const index=+dst.dataset.srPicked.slice(2);
        if(index<g.start||index>=g.end)return;
        [p.picks[index],p.picks[d.k]]=[p.picks[d.k],p.picks[index]]
      }else if(within(ui.el.querySelector('.sr-keys'),x,y)){
        if(p.picks.length>g.end)return;
        p.picks.splice(d.k,1)
      }else return;
      p.hint=false;paint(d.i)
    }
    function click(e){
      const b=e.target.closest('[data-sr]');
      if(e.detail&&window.PointerEvent&&b?.closest('.sr-player'))return;
      action(b)
    }
    function key(e){
      if(dead||ctx.suspended||phase!=='play'||e.repeat||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('input,select,textarea,dialog,[contenteditable="true"]'))return;
      const key=e.key.toUpperCase();if(key.length!==1)return;
      for(let i=0;i<2;i++){
        const k=keys[i].indexOf(key);
        if(k>=0){e.preventDefault();press(i,k);return}
      }
    }
    const dragHandlers={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up};
    for(const [type,handler] of Object.entries(dragHandlers))root.addEventListener(type,handler);
    root.addEventListener('click',click);document.addEventListener('keydown',key);
    ctx.onCleanup(()=>{dead=true;serial++;ctx.stopVoice();for(const d of drags.values())clearDrag(d);for(const [type,handler] of Object.entries(dragHandlers))root.removeEventListener(type,handler);root.removeEventListener('click',click);document.removeEventListener('keydown',key)});
    begin()
  }
})();
