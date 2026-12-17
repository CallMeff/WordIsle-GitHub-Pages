/* Sailing board: shared word cargo, separate voyages and one-use wind cards. */
(()=>{
  'use strict';
  const games=window.Games=window.Games||{};
  const names=['Otters','Foxes'];
  const svg=(view,body,cls='')=>`<svg viewBox="${view}" class="${cls}" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const coin=svg('0 0 36 36',`<path d="M10 3h16l8 15-8 15H10L2 18Z" fill="#ffbf47" stroke="#ffef9a" stroke-width="2"/><path d="M12 7h12l6 11-6 11H12L6 18Z" fill="#db821c"/><path d="m20 7-10 13h7l-2 9 11-14h-7Z" fill="#fff7b0"/>`,'sv-coin');
  const wind=svg('0 0 36 36',`<path d="M3 13h16C28 13 24 2 18 6M3 19h24c9 0 7-12 0-8M9 25h11c7 0 4 10-1 6" stroke="currentColor" stroke-width="3.3" stroke-linecap="round"/>`,'sv-wind');
  const anchor=svg('0 0 32 32',`<path d="m5 27 10-24h2l10 24-11-6Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 5v15" stroke="currentColor" stroke-width="2.4"/>`,'sv-anchor');
  function face(i) {
    const coat=i?'#ff9045':'#b97648',ink='#543138';
    return `<g stroke="${ink}" stroke-width="2.4" stroke-linejoin="round">
      ${i?'<path fill="#ff9045" d="M15 36 11 6Q9 1 16 4L41 19 67 4Q72 1 71 8L66 38Z"/><path fill="#ffd3be" stroke="none" d="m16 10 4 19 11-10m35-9-4 19-11-10"/>':'<g fill="#b97648"><circle cx="15" cy="24" r="11"/><circle cx="66" cy="24" r="11"/></g><g fill="#79472e" stroke="none"><circle cx="15" cy="24" r="6"/><circle cx="66" cy="24" r="6"/></g>'}
      <path d="M10 43Q8 13 40 13T71 43Q72 65 41 66T10 43Z" fill="${coat}"/>
      <path fill="#fff2da" stroke="none" d="M11 38q14-5 29 8 15-13 30-8Q72 63 41 65T11 38Z"/>
      <g stroke="none" fill="#382038"><ellipse cx="27" cy="36" rx="3.8" ry="5"/><ellipse cx="54" cy="36" rx="3.8" ry="5"/><ellipse cx="40" cy="43" rx="5" ry="3.5"/></g>
      <path stroke-linecap="round" d="M40 44v4m-7 0q3 6 7 0 4 6 7 0" fill="none"/>
      <path stroke="#fb9c85" stroke-width="3" d="M17 45h7m32 0h7"/>
      <path d="M6 35Q4 8 40 6T75 34" stroke="#b7eeff" stroke-width="5" fill="none"/>
      <path d="M11 35Q13 9 41 11T69 34Q61 25 43 25T11 35Z" fill="#102b55" stroke="#183456"/>
      <path d="M24 21h30" stroke="${i?'#ffb15f':'#5ae5ff'}" stroke-width="3" stroke-linecap="round"/>
      <g fill="#193354" stroke="#a8dbfb"><rect x="3" y="28" width="11" height="22" rx="5"/><rect x="66" y="28" width="11" height="22" rx="5"/></g>
      <path d="M72 46Q70 56 56 56" stroke="#122c4f" fill="none" stroke-width="3"/><rect x="50" y="53" width="10" height="5" rx="2.5" fill="#83f1ff" stroke="#122c4f" stroke-width="1.6"/>
    </g>`
  }
  const boat=i=>{
    const neon=i?'#ffb165':'#6af5ff',core=i?'#f06938':'#416eff',shell=i?'#fff4d8':'#e4f7ff';
    return svg('0 0 188 137',`
      <ellipse cx="97" cy="122" rx="79" ry="9" fill="#0a2249" opacity=".62"/>
      <g class="sv-wake" stroke-linecap="round" stroke="${neon}" stroke-width="3"><path d="m3 109 51-4M17 118l38-4m-21 10 62-3m14 4h51" opacity=".8"/><path d="m5 97 46-3" stroke="white"/></g>
      <g class="sv-float" stroke="#102645" stroke-width="3" stroke-linejoin="round">
        <path d="M46 84 19 46l26 8 29 33Z" fill="${core}"/><path d="m28 53 11 4 16 19Z" fill="${neon}" stroke="none"/>
        <path d="m31 76 31-2 13 33-41-3-9-18Z" fill="#1d3969"/>
        <path d="M32 81 44 99M36 81l12 18" stroke="${neon}" stroke-width="3"/>
        <path d="M46 79Q45 22 99 18q53 0 58 60" stroke="#9de8ff" stroke-width="2" fill="#b3eaff" fill-opacity=".17"/>
        <g transform="translate(60 12) scale(1.08)">${face(i)}</g>
        <path fill="${shell}" d="m39 74 39 10 39-3 52-14 12 10-18 21-45 19H72l-24-13Z"/>
        <path fill="${core}" d="m53 94 51 3 66-18-11 17-41 17-49-1Z" stroke="none"/>
        <path fill="#12345d" d="m53 99 50 7 56-15-14 16-32 12-45-1Z"/>
        <path d="m72 112 34 1 33-8" stroke="${neon}" stroke-width="4" stroke-linecap="round"/>
        <path fill="${shell}" d="m24 88 55 2 17 13-29 11-36-13Z"/><path fill="${core}" stroke="none" d="m30 91 44 3 12 8-22 7-30-10Z"/>
        <path d="M38 97h23m68-12 33-10" stroke="${neon}" stroke-width="4" stroke-linecap="round"/>
        <path d="m140 75 16-24 9 5 1 14Z" fill="#8bf1ff" fill-opacity=".6" stroke="#afefff" stroke-width="2"/>
      </g>`,'sv-vessel')
  };
  const chest=svg('0 0 140 134',`
    <g stroke="#66ddff" stroke-width="2">
      <ellipse cx="70" cy="109" rx="62" ry="17" fill="#0850a6" fill-opacity=".23" stroke-dasharray="13 6"/>
      <ellipse cx="70" cy="105" rx="49" ry="13" fill="#0d284d"/><ellipse cx="70" cy="100" rx="41" ry="10" fill="#175596"/>
      <path d="M33 102V40h74v62Q70 113 33 102Z" fill="#5de7ff" fill-opacity=".1" stroke="none"/>
    </g>
    <g stroke="#0b2146" stroke-width="3" stroke-linejoin="round">
      <path d="M27 60h86v22L98 98H42L27 82Z" fill="#244172"/>
      <path d="M31 65h78v9l-12 16H44L31 77Z" fill="#3f6495"/>
      <path stroke="#62ecff" stroke-width="4" d="M29 70h21l8 9h24l8-9h22"/>
      <path fill="#d0e6f8" d="m27 70 14 5 9 13h41l8-13 14-5v13L99 98H41L27 83Z"/>
      <g class="sv-lid"><path fill="#e4fbff" d="M26 58 42 35h56l16 23v8H26Z"/>
        <path fill="#2a5688" d="M38 54 48 39h44l10 15Z"/>
        <path d="M52 45h36" stroke="#8af9ff" stroke-width="4" stroke-linecap="round"/></g>
      <path fill="#fcbd32" d="M58 49h24l9 16-9 16H58l-9-16Z"/><path d="m73 53-13 15h8l-1 9 13-15h-9Z" fill="#fff8be" stroke="none"/>
    </g>
    <path d="M23 10v15M16 17h14m79 6V10m-6 7h12" stroke="#c8faff" stroke-width="3" stroke-linecap="round"/>`,'sv-treasure');
  const gull=svg('0 0 80 28','<path d="m5 9 27 4 8 7 8-7 27-4-33 15h-4Z" fill="#c5f7ff"/><path d="M36 16h8" stroke="#59f5ff" stroke-width="3"/>','sv-gull');
  function track(i,n) {
    const size=620,step=size/n;
    let d='M0 40';
    for(let j=1;j<=n;j++){
      const bend=(j%2?1:-1)*(i?1:-1);
      d+=` q${step*.5} ${bend*Math.min(step*.54,43)} ${step} 0`
    }
    return svg('0 0 620 80',`<path d="${d}" stroke="var(--ship)" stroke-width="7" opacity=".34"/><path d="${d}" stroke="var(--ship)" stroke-width="2.7" stroke-linecap="round" stroke-dasharray="10 7"/>`,'sv-route').replace('viewBox=','preserveAspectRatio="none" viewBox=')
  }
  games.board=ctx=>{
    const {root,words,rounds,esc,shuffle}=ctx,make=window.IsleBattle.create(ctx);
    const at=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
    const scores=[0,0],distance=[0,0],windLeft=[true,true],streak=[0,0];
    let turn=0,p=0,q,remaining=[],last='',playingWind=false,phase='ready',drag=null,stopped=false;
    const button=(key,label,cls='',attr='')=>`<button type="button" data-sea="${key}" class="${cls}" ${attr}>${label}</button>`;
    const speed=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?5:850;
    const lane=i=>`<div class="sv-lane sv-p${i}" data-lane="${i}">
      ${track(i,rounds)}
      ${Array.from({length:rounds+1},(_,j)=>`<span style="left:${100*j/rounds}%" class="sv-buoy ${j&&j%3===0?'sv-gold':''}"></span>`).join('')}
      <div class="sv-boat">${boat(i)}</div>
    </div>`;
    const sign=i=>`<div class="sv-score sv-p${i}">${svg('-1 -3 83 73',face(i),'sv-face')}<strong>${names[i]}</strong>${coin}<b>0</b></div>`;
    root.innerHTML=`<section class="sv-game" lang="en" aria-label="Treasure voyage">
      <div class="sv-world" data-berth>
        <div class="sv-sky" aria-hidden="true">${gull}${gull}${gull}</div>
        <div class="sv-head">${sign(0)}<div class="sv-round"></div>${sign(1)}</div>
        <div class="sv-chart" aria-hidden="true">${lane(0)}${lane(1)}${chest}</div>
        <div class="sv-alert" role="status" aria-live="polite"></div>
      </div>
      <div class="sv-quay">
        <div class="sv-scroll" data-berth></div>
        <div class="sv-rail"></div>
        <div class="sv-stock"></div>
      </div>
    </section>`;
    const game=at('.sv-game'),scroll=at('.sv-scroll'),rail=at('.sv-rail'),stock=at('.sv-stock'),alert=at('.sv-alert');
    function redrawScores(){
      at('.sv-round').textContent=`Round ${Math.floor(turn/2)+1} / ${rounds}`;
      for(let i=0;i<2;i++){
        const score=at('.sv-score.sv-p'+i),lane=at('.sv-lane.sv-p'+i);
        score.classList.toggle('sv-current',i===p);
        score.querySelector('b').textContent=scores[i];
        score.setAttribute('aria-label',`${names[i]}, ${scores[i]} coins, ${distance[i]} of ${rounds} stops`);
        lane.classList.toggle('sv-current',i===p);
        lane.querySelector('.sv-boat').style.left=100*distance[i]/rounds+'%';
        lane.querySelectorAll('.sv-buoy').forEach((b,j)=>b.classList.toggle('sv-sailed',j<=distance[i]));
      }
      at('.sv-chart').classList.toggle('sv-found',distance.some(v=>v===rounds))
    }
    function windBar(){
      const available=windLeft[p];
      rail.innerHTML=`<div class="sv-order">${anchor}<strong>${names[p]}</strong><span>Drag or tap a word</span></div>${button('wind',wind+(playingWind?'Wind on':available?'Wind +5':'Wind used'),'sv-power',`aria-pressed="${playingWind}" title="Play once. Gain 5 extra coins if correct." ${available?'':'disabled'}`)}`;
      game.classList.toggle('sv-powered',playingWind)
    }
    function begin(){
      if(stopped)return;
      p=turn%2;playingWind=false;
      if(!remaining.length){
        remaining=shuffle(words);
        if(remaining.length>1&&remaining[0].en===last)remaining.reverse()
      }
      const w=remaining.shift();last=w.en;q=make(w,turn,6);
      game.dataset.crew=p;phase='play';
      redrawScores();windBar();
      game.classList.remove('sv-hit','sv-miss');
      alert.innerHTML='';
      scroll.innerHTML=q.card('data-sea="repeat"');
      stock.style.setProperty('--sv-total',q.options.length);
      stock.innerHTML=q.options.map((o,j)=>button('load',`<kbd>${j+1}</kbd><strong>${esc(o.en)}</strong>`,'sv-tile'+(o.en.length>11?' sv-long':'')+(o.en.length>20?' sv-wide':''),`data-n="${j}" style="--sv-index:${j}" aria-label="${j+1} ${esc(o.en)}"`)).join('');
      ctx.prompt(q.cue)
    }

    function load(n){
      if(!canPlay()||!q.options[n])return;
      phase='result';ctx.stopVoice();clearDrag();
      const ok=n===q.right;
      if(playingWind)windLeft[p]=false;
      const treasure=ok&&(distance[p]+1===rounds||(distance[p]+1)%3===0);
      const bonus=(treasure?5:0)+(playingWind?5:0);
      const paid=ok?10+bonus:0;
      if(ok){distance[p]++;scores[p]+=paid;streak[p]++}else streak[p]=0;
      ctx.answer(ok,q.word,paid);
      game.classList.remove('sv-powered');
      game.classList.add(ok?'sv-hit':'sv-miss');
      redrawScores();
      const selected=at('.sv-lane.sv-p'+p+' .sv-boat');
      if(ok){
        selected.classList.add('sv-sailing');
        ctx.later(()=>selected.classList.remove('sv-sailing'),speed())
      }
      all('.sv-tile').forEach((t,j)=>{
        t.disabled=true;
        if(j===q.right)t.classList.add('sv-right');
        else if(j===n)t.classList.add('sv-wrong')
      });
      const solution=esc(q.word.en);
      alert.innerHTML=ok?`${coin}<b>+${paid}</b> ${treasure?'Treasure!':playingWind?'Tailwind!':streak[p]>=2?'On a roll!':'All aboard!'}`:`<strong>${solution}</strong>`;
      const gap=scroll.querySelector('.iq-gap');
      if(gap)gap.textContent=q.word.en;
      const final=turn+1===rounds*2;
      rail.innerHTML=`<div class="sv-verdict">${ok?'Loaded':'Answer'}<b>${solution}</b></div>${button('next',final?'See results':names[1-p]+"' turn",'sv-next')}`;
      ctx.autoNext('[data-sea=next]',3200);
      ctx.later(()=>{if(!stopped&&phase==='result'&&q.spoken)ctx.read(q.spoken)},320)
    }
    function proceed(){
      if(phase!=='result'||stopped||ctx.suspended)return;
      clearDrag();ctx.stopVoice();
      if(++turn>=rounds*2){
        phase='done';
        const win=scores[0]===scores[1]?'A tie!':names[+(scores[1]>scores[0])]+' win!';
        ctx.finish(`${win} Otters ${scores[0]} · Foxes ${scores[1]} coins`);
        return
      }
      begin()
    }
    const canPlay=()=>!stopped&&!ctx.suspended&&!ctx.reading&&phase==='play';
    function useWind(){
      if(!canPlay()||!windLeft[p]||drag)return;
      playingWind=!playingWind;windBar();
      alert.innerHTML=playingWind?wind+'One use. Get it right for 5 extra coins!':''
    }
    function act(e){
      if(stopped||ctx.suspended||ctx.reading||drag)return;
      const b=e.target.closest('[data-sea]');
      if(!b||!root.contains(b)||b.disabled)return;
      switch(b.dataset.sea){
        case 'repeat':ctx.say(phase==='result'?(q.spoken||q.cue):q.cue);break;
        case 'load':if(e.detail===0||!window.PointerEvent)load(+b.dataset.n);break;
        case 'wind':useWind();break;
        case 'next':proceed();break
      }
    }
    function clearDrag(){
      const d=drag;if(!d)return;
      drag=null;d.ghost?.remove();
      d.card.classList.remove('sv-picked');
      game.classList.remove('sv-inflight','sv-hover');
      if(d.card.hasPointerCapture?.(d.id))d.card.releasePointerCapture(d.id)
    }
    function berth(x,y){
      return all('[data-berth]').some(a=>{
        const r=a.getBoundingClientRect();
        return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom+8
      })
    }
    function down(e){
      if(e.button!==0||!canPlay()||drag)return;
      const card=e.target.closest('.sv-tile');if(!card||card.disabled)return;
      e.preventDefault();
      drag={x:e.clientX,y:e.clientY,id:e.pointerId,n:+card.dataset.n,card};
      try{card.setPointerCapture(e.pointerId)}catch{}
      card.classList.add('sv-picked')
    }
    function move(e){
      if(!drag||drag.id!==e.pointerId)return;
      if(!canPlay()){clearDrag();return}
      const d=drag;
      if(!d.ghost){
        if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return;
        const r=d.card.getBoundingClientRect();
        d.ghost=d.card.cloneNode(true);
        d.ghost.classList.remove('sv-picked');
        d.ghost.classList.add('sv-ghost');
        d.ghost.setAttribute('aria-hidden','true');d.ghost.tabIndex=-1;
        d.ghost.removeAttribute('data-sea');
        d.ghost.style.width=Math.min(r.width,210)+'px';
        d.ghost.style.height=r.height+'px';
        game.append(d.ghost);game.classList.add('sv-inflight')
      }
      const rect=game.getBoundingClientRect();
      d.ghost.style.left=e.clientX-rect.left+'px';
      d.ghost.style.top=e.clientY-rect.top-12+'px';
      game.classList.toggle('sv-hover',berth(e.clientX,e.clientY))
    }
    function up(e){
      if(!drag||drag.id!==e.pointerId)return;
      const d=drag,valid=Math.hypot(e.clientX-d.x,e.clientY-d.y)<8||berth(e.clientX,e.clientY);
      clearDrag();
      if(valid)load(d.n)
    }
    const cancel=e=>{if(drag&&drag.id===e.pointerId)clearDrag()};
    function keyboard(e){
      if(stopped||e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey||ctx.suspended||ctx.reading||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
      if(drag)return;
      if(/^[1-6]$/.test(e.key)&&canPlay()){e.preventDefault();load(+e.key-1)}
      if(e.key.toLowerCase()==='w'&&canPlay()){e.preventDefault();useWind()}
    }
    const handlers={click:act,pointerdown:down,pointermove:move,pointerup:up,pointercancel:cancel,lostpointercapture:cancel};
    for(const [event,fn] of Object.entries(handlers))root.addEventListener(event,fn);
    document.addEventListener('keydown',keyboard);window.addEventListener('blur',clearDrag);
    ctx.onCleanup(()=>{
      stopped=true;clearDrag();
      for(const [event,fn] of Object.entries(handlers))root.removeEventListener(event,fn);
      document.removeEventListener('keydown',keyboard);window.removeEventListener('blur',clearDrag)
    });
    begin()
  }
})();
