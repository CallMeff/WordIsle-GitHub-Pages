(() => {
 'use strict';
 const games=window.Games;
 const colors=['Blue','Coral'];
 games.castle=ctx=>{
  const {root,esc,words,shuffle}=ctx;
  const make=window.IsleBattle.create(ctx);
  const size=5, cells=Array(size*size).fill(-1);
  const total=ctx.rounds*2;
  const cards=[['Shield','Protect this sector until your next turn'],['Boost','Earn 5 extra points on success']];
  const stocks=[[1,1],[1,1]], shields=[-1,-1], bonuses=[0,0];
  let turn=0, target=-1, choice=-1, selected=-1, q, phase='map', live=true, bag=[];
  const from=i=>[Math.floor(i/size),i%size];
  const nextWord=()=>{if(!bag.length)bag=shuffle(words);return bag.pop()};
  const btn=(key,label,n='',extra='')=>'<'+'button type="button" data-zone="'+key+'" data-n="'+n+'" '+extra+'>'+label+'</button>';
  const counts=()=>colors.map((_,n)=>cells.filter(v=>v===n).length);
  function render(){
   const team=turn%2, tally=counts();
   root.innerHTML=`<section class="zone" lang="en">
    <header class="zone-head"><div><strong>Sky Citadel</strong><span>Turn ${Math.min(turn+1,total)} / ${total}</span></div>
    <div class="zone-score"><b>Blue · ${tally[0]}</b><b>Coral · ${tally[1]}</b></div></header>
    <div class="zone-layout"><div class="zone-map" aria-label="Territory map">${cells.map((v,i)=>{
     const [r,c]=from(i);
     const lock=shields[1-team]===i;
     return btn('sector',v<0?(i===12?'CORE':String.fromCharCode(65+r)+(c+1)):colors[v],i,`class="zone-sector z${v} ${i===target?'zt':''}" aria-label="Sector ${r+1}, ${c+1}: ${v<0?'unclaimed':colors[v]}${lock?', protected':''}" ${phase!=='map'||v===team||lock?'disabled':''}`)
    }).join('')}</div>
    <div class="zone-side"><h2>${colors[team]} team</h2>
    ${phase==='map'?`<p>Pick a sector. Claim a line of four or hold the most territory.</p><div class="zone-hand">${cards.map(([name,note],i)=>btn('power',`<strong>${name}</strong><small>${note}</small>`,i,`aria-pressed="${choice===i}" ${stocks[team][i]?'':'disabled'}`)).join('')}</div>`:
     `${q.card('data-zone="listen"')}<div class="zone-words">${q.options.map(({en},i)=>btn('word',esc(en),i,`${phase==='result'?'disabled':''} class="${phase==='result'&&i===q.right?'zone-win':''} ${phase==='result'&&i===selected&&i!==q.right?'zone-miss':''}"`)).join('')}</div>
     <p role="status">${phase==='result'?(selected===q.right?'Sector captured!':'Correct word: '+esc(q.answer)):'Drag the correct word onto the highlighted sector, or tap the word.'}</p>
     ${phase==='result'?btn('next','Continue'):''}`}</div></div></section>`;
  }
  function line(team){
   return cells.some((v,i)=>{
    if(v!==team)return false;
    const [r,c]=from(i);
    return [[0,1],[1,0],[1,1],[1,-1]].some(([dr,dc])=>[1,2,3].every(j=>{
     const y=r+j*dr,x=c+j*dc;
     return y<size&&x>=0&&x<size&&cells[y*size+x]===team;
    }));
   });
  }
  function useWord(i){
   if(phase!=='word'||ctx.reading||ctx.suspended||!q.options[i])return;
   const team=turn%2,ok=i===q.right;
   selected=i;phase='result';ctx.stopVoice();
   if(ok){
    cells[target]=team;
    if(choice>=0)stocks[team][choice]--;
    if(choice===0)shields[team]=target;
    if(choice===1)bonuses[team]+=5;
   }
   ctx.answer(ok,q.word,10+(choice===1?5:0));render();
   ctx.autoNext('[data-zone=next]',2400);
  }
  let drag;
  const down=e=>{
   const b=e.target.closest('[data-zone="word"]');
   if(!b||b.disabled||phase!=='word'||ctx.reading||ctx.suspended||drag||e.button!==0)return;
   drag={id:e.pointerId,b,x:e.clientX,y:e.clientY};
   b.setPointerCapture?.(e.pointerId);
  };
  const move=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)drag.moved=true;
   if(drag.moved)drag.b.style.translate=(e.clientX-drag.x)+'px '+(e.clientY-drag.y)+'px';
  };
  let clickBlocked=false;
  const up=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const d=drag;drag=null;d.b.style.translate='';
   if(!d.moved)return;
   clickBlocked=true;
   setTimeout(()=>{clickBlocked=false},0);
   if(e.type==='pointercancel')return;
   const dest=root.querySelector('.zone-sector.zt')?.getBoundingClientRect();
   if(dest&&e.clientX>=dest.left&&e.clientX<=dest.right&&e.clientY>=dest.top&&e.clientY<=dest.bottom)useWord(+d.b.dataset.n);
  };
  const click=e=>{
   const b=e.target.closest('[data-zone]');if(!live||!b||b.disabled||ctx.suspended||ctx.reading)return;
   const action=b.dataset.zone,i=+b.dataset.n,team=turn%2;
   if(action==='power'&&phase==='map'){choice=choice===i?-1:i;render()}
   if(action==='sector'&&phase==='map'){
    target=i;shields[team]=-1;phase='word';q=make(nextWord(),turn,5);render();ctx.prompt(q.cue)
   }
   if(action==='listen')ctx.say(phase==='result'?q.spoken:q.cue);
   if(action==='word'&&!clickBlocked)useWord(i);
   if(action==='next'&&phase==='result'){
    const tally=counts();
    if(line(team))return ctx.finish(colors[team]+' wins with four linked sectors.');
    if(++turn>=total||cells.every(v=>v===team)){
     const order=tally[0]-tally[1]||bonuses[0]-bonuses[1];
     return ctx.finish((order===0?'Draw':colors[order>0?0:1]+' wins')+' · Blue '+tally[0]+' / Coral '+tally[1]);
    }
    phase='map';choice=target=selected=-1;render();ctx.prompt(window.IsleOpenings.castle,false);
   }
  };
  root.addEventListener('click',click);
  root.addEventListener('pointerdown',down);
  root.addEventListener('pointermove',move);
  root.addEventListener('pointerup',up);
  root.addEventListener('pointercancel',up);
  ctx.onCleanup(()=>{live=false;for(const [event,fn] of [['click',click],['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up]])root.removeEventListener(event,fn)});
  render();
 };
})();

