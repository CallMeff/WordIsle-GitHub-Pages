(() => {
  'use strict';
  const games = window.Games = window.Games || {};
  const abc = 'abcdefghijklmnopqrstuvwxyz';
  const clean = s => String(s ?? '').trim().replace(/\s+/g, ' ');
  const fold = s => clean(s).toLowerCase().replace(/[’‘]/g, "'");
  const speaker = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor" stroke="currentColor"/><path d="M21 11q5 5 0 10M25 7q9 9 0 18" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg>';
  const undo = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L3 10l6 5m-5-5h10a6 6 0 010 12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const engine = `<svg class="iw-engine" viewBox="0 0 142 100" aria-hidden="true">
    <g class="iw-steam" fill="#fff" stroke="#b4dbf9" stroke-width="2"><circle cx="34" cy="26" r="7"/><circle cx="47" cy="15" r="10"/><circle cx="62" cy="9" r="7"/></g>
    <path d="M26 33h17l-3 28H29z" fill="#1754b0"/><rect x="22" y="30" width="24" height="7" rx="3" fill="#fc765c"/>
    <rect x="71" y="25" width="49" height="51" rx="6" fill="#ffaa19"/><rect x="64" y="18" width="62" height="11" rx="5" fill="#f9574f"/>
    <rect x="81" y="36" width="29" height="22" rx="6" fill="#d2f4ff" stroke="#fff" stroke-width="4"/><path d="M88 50l7-8m0 11l8-9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <rect x="19" y="47" width="61" height="29" rx="13" fill="#21af83"/><path d="M62 48v26" stroke="#ffd753" stroke-width="6"/>
    <rect x="14" y="69" width="116" height="12" rx="5" fill="#fc7050"/>
    <circle cx="30" cy="55" r="22" fill="#ffcf52"/><circle cx="30" cy="55" r="19" fill="#91e3a7"/>
    <g fill="#233b54"><ellipse cx="21" cy="52" rx="3.5" ry="5"/><ellipse cx="38" cy="52" rx="3.5" ry="5"/><path d="M23 59q7 3 14 0a7 7 0 0 1-14 0"/></g>
    <g fill="white"><circle cx="20" cy="50" r="1.5"/><circle cx="37" cy="50" r="1.5"/></g>
    <path d="M16 60h3m21 0h3" stroke="#ff8e89" stroke-width="4" stroke-linecap="round"/>
    <path d="M15 76L3 89h24z" fill="#e94b46"/><path d="M127 77h15" stroke="#1b427b" stroke-width="7"/>
    <g fill="#fff" stroke="#20447f" stroke-width="7"><circle cx="39" cy="82" r="12"/><circle cx="72" cy="82" r="12"/><circle cx="107" cy="80" r="15"/></g>
    <path d="M39 82h33l35-2" stroke="#85aedf" stroke-width="6" stroke-linecap="round"/></svg>`;
  const soundBtn = (label='听发音') => `<button type="button" class="iw-audio" data-iw="say">${speaker}${label}</button>`;
  const btn = (act, label, cl='', disabled=false) => `<button type="button" class="iw-btn ${cl}" data-iw="${act}" ${disabled?'disabled':''}>${label}</button>`;
  const distinctShuffle = (a, shuffle) => {
    const mixed = shuffle(a);
    if (mixed.every((v,i) => v===a[i])) mixed.push(mixed.shift());
    return mixed;
  };
  function session(c, id, instructions) {
    const {root, esc} = c;
    const total = Math.max(1, +c.rounds || 5);
    const pool = c.words.filter(w => clean(w.en));
    let index = 0, stopped = false, count = 0, serial = 0;
    root.innerHTML = `<section class="iw iw-${id}">
      <div class="iw-meta"><p>${instructions}</p><div class="iw-progress"><span class="iw-tally"></span><div class="iw-track"><div></div></div></div></div>
      <div class="iw-main"></div><div class="iw-note" role="status" aria-live="polite"></div>
    </section>`;
    const el = root.querySelector('.iw');
    const $ = sel => el.querySelector(sel);
    const main = $('.iw-main'), note = $('.iw-note');
    const sub = (target, name, fn, options) => {
      target.addEventListener(name, fn, options);
      c.onCleanup(() => target.removeEventListener(name, fn, options));
    };
    const s = {el, $, main, note, esc, sub, total, pool, locked:false, act(){}, key(){}, draw(){},
      get count(){return count;},
      get word(){return pool[index % pool.length];},
      progress(n=count) {
        $('.iw-tally').textContent = `${n} / ${total}`;
        $('.iw-track div').style.width = (100*n/total)+'%';
      },
      later(fn, ms) {
        const at = serial;
        return c.later(() => { if (!stopped && at===serial) fn(); }, ms);
      },
      next() {
        if (stopped) return;
        ++serial;
        if (count >= total) { stopped = true; c.finish(); return; }
        index = count;
        s.locked = false;
        note.innerHTML='';
        note.className='iw-note';
        main.className='iw-main';
        s.progress();
        s.draw();
      },
      result(ok, answer, word = s.word, explanation = '', points=10) {
        if(s.locked || stopped) return;
        s.locked = true;
        c.answer(ok,word,points);
        count++;
        s.progress();
        main.classList.add(ok ? 'iw-right' : 'iw-wrong');
        note.className = 'iw-note '+(ok ? 'iw-ok' : 'iw-err');
        note.innerHTML = `<div><b>${ok ? '答对啦！' : '正确答案'} </b><strong lang="en">${esc(answer)}</strong>${explanation ? ' · '+esc(explanation) : ''}</div>
          ${btn('next', count===total ? '查看成绩' : '下一题','iw-cta')}`;
        c.autoNext('[data-iw=next]',ok?1500:2900);
      },
      pair(w) {
        c.answer(true,w);
        count++;
        s.progress();
      }
    };
    sub(el, 'click', e => {
      const b = e.target.closest('button[data-iw]');
      if (!b || b.disabled || stopped) return;
      const k=b.dataset.iw;
      if(k==='next' && s.locked) return s.next();
      if(k==='say') return c.say(s.word.en);
      if(!s.locked) s.act(k,b,e);
    });
    sub(document, 'keydown', e => {
      if (!el.isConnected || stopped || c.reading || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      if (e.target !== document.body && !el.contains(e.target)) return;
      const modal = document.querySelector('dialog[open], [aria-modal="true"]:not([hidden]):not([aria-hidden="true"])');
      if (modal && modal.getClientRects().length && !modal.contains(el)) return;
      if(e.key==='Enter' && e.target.closest('button')) return;
      if (s.locked){
        if (e.key==='Enter' && !e.repeat && $('.iw-note [data-iw="next"]')) {e.preventDefault(); s.next();}
        return;
      }
      s.key(e);
    });
    c.onCleanup(() => { stopped = true; serial++; });
    return s;
  }

  // Each slot refers to a physical piece, so swapping two identical letters is safe.
  function construction(c, mode) {
    const rail=mode==='train', memory=mode==='scramble';
    const s=session(c,mode,memory?'记住单词，再用字母补全空位。':rail?'听整句，拖动车厢排队。点车厢能取下，拖到另一节能换位。':'听单词，点击或拖放积木。点积木能取回，拖到另一块能换位。');
    const {esc, $, main}=s;
    let target, tokens, movable, bank, used, flash, history, secured, cursor, hinted, assisted, tries;
    let timer=0, drag=null, repair=false, distractors=0;
    const correct=i=>used[i]>=0 && fold(bank[used[i]])===fold(tokens[movable[i]]);
    const nextSpace=()=>used[cursor]===-1?cursor:used.indexOf(-1);
    const slot=i=>$(`.iw-slot[data-i="${i}"]`);
    const movablePiece=i=>$(`.iw-piece[data-i="${i}"]`);
    function sentence(w) {
      if (clean(w.sentence).split(' ').length>1) return [clean(w.sentence),clean(w.cn)||`关键词 · ${w.zh}`];
      const patterns = [
        ['How do you spell “'+clean(w.en)+'”?',`“${w.zh}”用英语怎么拼？`],
        ['Can you say “'+clean(w.en)+'”?',`你会说英语单词“${w.zh}”吗？`],
        ['Write “'+clean(w.en)+'” in your notebook.',`在笔记本上写下“${w.zh}”的英文。`],
        ['Please read “'+clean(w.en)+'” aloud.',`请大声读出“${w.zh}”的英文。`]
      ];
      return patterns[s.count%patterns.length];
    }
    s.draw=()=>{
      const w=s.word;
      let zh;
      [target, zh] = rail ? sentence(w):[clean(w.en),w.zh];
      tokens = rail ? target.split(' ') : Array.from(target);
      const playable = tokens.map((t,i)=>rail || /[a-z]/i.test(t)?i:-1).filter(i=>i>=0);
      if(!playable.length) playable.push(...tokens.map((_,i)=>i));
      movable = memory ? c.shuffle(playable).slice(0,Math.min(playable.length,Math.max(2,Math.ceil(playable.length*.50)))).sort((a,b)=>a-b) : playable;
      let pieces=movable.map(i=>tokens[i]);
      repair=!memory && s.count%3===2 && new Set(pieces.map(fold)).size>1;
      distractors=0;
      if(!rail && !repair){
        const extras=c.shuffle(Array.from(abc).filter(a=>!pieces.some(p=>fold(p)===a)));
        const n=memory||pieces.length===1 ? Math.min(3,Math.max(1,8-pieces.length)) : Math.min(s.count,2);
        distractors=Math.min(n,extras.length);
        pieces=pieces.concat(extras.slice(0,distractors));
      }
      bank=distinctShuffle(pieces,c.shuffle);
      used=movable.map(()=>-1);
      if(repair){
        used=movable.map((pos,i)=>i);
        // Shuffle can leave a duplicate in its original position. Guarantee a real repair.
        if(used.every((v,i)=>correct(i))){
          const other=bank.findIndex(v=>fold(v)!==fold(bank[0]));
          [used[0],used[other]]=[used[other],used[0]];
        }
      }
      flash=false; history=[]; secured=new Set(); cursor=-1; hinted=-1; tries=0; assisted=false;
      const mission=repair?'错位救援':rail?'车厢调度':distractors?'找出多余积木':'积木工坊';
      main.innerHTML = `<div class="iw-question">
          ${memory?'':`<div class="iw-mission">${mission}</div>`}
          <span lang="zh">${esc(zh)}</span>
          ${rail ? btn('sentence',speaker+' 听整句','iw-listen'):soundBtn()}
        </div>
        <div class="iw-work">
          <div class="iw-slots" aria-label="${rail?'车厢位置':'拼写区'}"></div>
          <div class="iw-guide" role="status" aria-live="polite"></div>
          <div class="iw-bank" aria-label="${rail?'可用车厢':'可选积木'}"></div>
          <div class="iw-controls">${btn('undo',undo+' 撤回','iw-lite',true)}${btn('hint',memory?'再看一次':'提示','iw-lite')}${btn('check',rail?'发车':memory?'确认答案':'拼好啦','iw-cta',true)}</div>
        </div>`;
      // The shell already loaded the game's illustration (also in the single-file edition).
      const cover=document.querySelector('.game-id img');
      if(!memory && cover) $('.iw-question').append(cover.cloneNode(false));
      if(memory) showFlash(); else drawTiles();
      c.prompt(target,!memory);
    };
    function showFlash(){
      if(flash || s.locked) return;
      flash=true;
      $('.iw-work').classList.add('iw-memorize');
      $('.iw-slots').innerHTML=`<div class="iw-flash"><small>记住这个单词</small><strong lang="en">${esc(target)}</strong><div><i></i></div>${btn('ready','记住了','iw-lite')}</div>`;
      $('.iw-bank').innerHTML='';
      const local=++timer;
      s.later(()=>{ if(local===timer && flash) hideFlash(); },3500);
    }
    function hideFlash() {
      ++timer; flash=false;
      $('.iw-work').classList.remove('iw-memorize');
      drawTiles();
    }
    function drawTiles(last=-1, message='') {
      const space=nextSpace(), ready=space<0;
      let html=rail?engine:'';
      tokens.forEach((ch,index)=>{
        const i=movable.indexOf(index);
        if(i<0) {
          html+=`<span class="iw-given ${ch===' '?'iw-space':''}">${esc(ch)}</span>`;
          return;
        }
        const placed=used[i]>=0, val=placed?bank[used[i]]:'', fixed=secured.has(i);
        const label=placed?`${i+1} · ${esc(val)} ${fixed?'已拼对':'点按取回'}`:`选择位置 ${i+1}`;
        html+=`<button type="button" lang="en" data-iw="take" data-i="${i}" style="--order:${i%12}" class="iw-block iw-slot ${placed?'iw-full iw-t'+used[i]%4:''} ${i===last?'iw-drop':''} ${i===space?'iw-next':''} ${fixed?'iw-safe':''}" ${fixed?'disabled':''} aria-label="${label}">${placed?esc(val):rail?i+1:''}</button>`;
      });
      $('.iw-slots').innerHTML=html;
      $('.iw-bank').innerHTML=bank.map((ch,i)=>`<button type="button" lang="en" class="iw-block iw-piece iw-t${i%4}" data-iw="add" data-i="${i}" ${used.includes(i)?'disabled':''}>${esc(ch)}</button>`).join('');
      $('[data-iw="check"]').disabled=!ready;
      $('[data-iw="undo"]').disabled=!history.length;
      const hint=$('[data-iw="hint"]');
      if(!memory) {
        hint.disabled=ready && used.every((v,i)=>correct(i));
        hint.textContent='提示';
      }
      const guide=$('.iw-guide');
      guide.className='iw-guide';
      const count=used.filter(v=>v<0).length;
      guide.textContent=message || (memory?'':repair && ready && !history.length ? '拖动互换，找回正确顺序' :
        ready ? rail?'车厢已连好，准备发车！':'积木到齐，检查一下吧！':
        tries && secured.size ? `绿色位置已锁定，还差 ${count} 个` :
        distractors ? `还差 ${count} 块，有 ${distractors} 块用不上哦` :
        rail?`还差 ${count} 节车厢`:`还差 ${count} 块积木`);
    }
    function move(piece,to,tip=false) {
      const from=used.indexOf(piece);
      if(from===to || secured.has(from) || secured.has(to) || (to<0 && from<0)) return;
      history.push(used.slice());
      if(history.length>60) history.shift();
      if(from>=0) used[from]=to<0?-1:used[to];
      if(to>=0) used[to]=piece;
      cursor=-1; hinted=-1;
      drawTiles(to,tip?'接着试试看！':'');
      if(from>=0 && to>=0 && used[from]>=0) slot(from).classList.add('iw-drop');
    }
    // First ask for a specific sound or position. The second press demonstrates the move.
    function hint() {
      if(memory) return showFlash();
      const i=used.findIndex((v,j)=>!correct(j));
      if(i<0) return;
      const need=tokens[movable[i]], piece=bank.findIndex((v,p)=>{
        const at=used.indexOf(p);
        return fold(v)===fold(need) && (at<0 || !correct(at));
      });
      if(piece<0) return;
      assisted=true;
      if(hinted===i) return move(piece,i,true);
      hinted=i;
      const at=used.indexOf(piece);
      const clue=rail ? (i===0?'听听句子从哪个词开始':`听听 ${tokens[movable[i-1]]} 后面接什么词`) :
        (i>0 && fold(need)===fold(tokens[movable[i]-1])?`两个 ${need} 要挨在一起`:
        /^[aeiou]$/i.test(need)?'这里需要一个元音字母':`找找字母 ${need}`);
      const g=$('.iw-guide');
      g.textContent=`第 ${i+1} 格 · ${clue}`;
      g.className='iw-guide iw-help';
      slot(i).classList.add('iw-light');
      (at>=0?slot(at):movablePiece(piece)).classList.add('iw-light');
      if(used[i]<0) {
        slot(nextSpace())?.classList.remove('iw-next');
        cursor=i;
        slot(i).classList.add('iw-next');
      }
      $('[data-iw="hint"]').textContent='帮我放';
      c.read(target);
    }
    function recap(){
      const w=s.word;
      const example=!rail && clean(w.sentence);
      const speech=example||target;
      const bankView=$('.iw-bank');
      bankView.classList.add('iw-recap');
      if(example){
        // Connect a spelling to its use in a real sentence, preserving original punctuation.
        const line=fold(example), key=fold(target);
        let at=line.indexOf(key);
        while(at>=0 && (/[a-z]/.test(line[at-1]||'') || /[a-z]/.test(line[at+key.length]||''))) {
          at=line.indexOf(key,at+1);
        }
        const end=at+target.length;
        const sentence=at<0 ? esc(example) :
          esc(example.slice(0,at))+'<mark>'+esc(example.slice(at,end))+'</mark>'+esc(example.slice(end));
        bankView.innerHTML=`<strong lang="en">${sentence}</strong><span>${esc(w.cn)}</span>`;
      } else if(rail){
        const rules=[
          [/^where\b/i,'询问地点'],[/^when\b/i,'询问时间'],[/^who\b/i,'询问人物'],
          [/^why\b/i,'询问原因'],[/^how many\b/i,'询问数量'],
          [/^how old\b/i,'询问年龄'],[/^what time\b/i,'询问时刻'],
          [/^there (?:is|are)\b/i,'表示某处有……'],[/^let[’']s\b/i,'提议一起做某事'],
          [/^can (?:you|we|I)\b/i,'用 Can 开头提问'],[/^please\b/i,'礼貌地提出请求']
        ];
        const rule=rules.find(([pattern])=>pattern.test(target));
        const phrase=rule?target.match(rule[0])[0]:w.en;
        bankView.innerHTML=`<strong lang="en">${esc(phrase)}</strong><span>${esc(rule?rule[1]:w.zh)}</span>`;
      } else {
        bankView.innerHTML=chunks(target).map(part=>`<strong lang="en">${esc(part)}</strong>`).join('');
      }
      c.read(speech);
    }
    function check(){
      if(used.includes(-1)) return;
      const wrong=used.map((v,i)=>i).filter(i=>!correct(i));
      if(memory) {
        s.result(!wrong.length,target);
        if(!wrong.length)c.read(target);
        return;
      }
      if(wrong.length){
        s.locked=true;
        tries++;
        if(tries===1) c.miss(s.word);
        used.forEach((v,i)=>{
          if(correct(i)) {secured.add(i);slot(i).classList.add('iw-safe');}
          else slot(i).classList.add('iw-misplaced');
        });
        $('.iw-guide').className='iw-guide iw-retry';
        $('.iw-guide').textContent=`有 ${wrong.length} 个位置需要调整，再听一次！`;
        if(tries===1) c.read(target);
        s.later(()=>{
          wrong.forEach(i=>{used[i]=-1;});
          history=[]; cursor=-1; hinted=-1; s.locked=false;
          drawTiles(-1,secured.size?'':`再试一次，先找第 1 格，点提示可以帮忙哦`);
          if(tries>1) hint();
        },750);
        return;
      }
      const points=tries?10:assisted?12:15;
      const award=tries?'修复成功':assisted?'合作成功':repair?'救援高手':'一次成功';
      if(rail) $('.iw-slots').classList.add('iw-depart');
      $('.iw-guide').className='iw-guide iw-award';
      $('.iw-guide').textContent=`★ ${award}  +${points}`;
      s.result(true,target,s.word,'',points);
      recap();
    }
    function act(k,b) {
      if(drag) return;
      if(k==='sentence') return c.say(target);
      if(k==='ready' && flash) return hideFlash();
      if(flash) return;
      const i=Number(b?.dataset.i);
      if(k==='add') {
        if(used.includes(i) || bank[i]===undefined || nextSpace()<0) return;
        move(i,nextSpace());
      } else if(k==='take') {
        if(secured.has(i)) return;
        if(used[i]>=0) return move(used[i],-1);
        cursor=i; hinted=-1;
        drawTiles(-1,`选择第 ${i+1} 格，再点下方的${rail?'车厢':'积木'}`);
      } else if(k==='undo') {
        if(!history.length)return;
        used=history.pop(); cursor=-1; hinted=-1;
        drawTiles();
      } else if(k==='hint') hint();
      else if(k==='check') check();
    }
    s.act=act;
    s.key=e=>{
      if(e.repeat || drag) return;
      if(e.key==='Enter'){e.preventDefault();act(flash?'ready':'check');}
      else if(e.key==='Backspace') {e.preventDefault();act('undo');}
      else if(!flash && ['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const d=e.key==='ArrowLeft'?-1:1;
        const src=e.target.closest('.iw-slot');
        const i=src?+src.dataset.i:nextSpace();
        let j=src?i+d:Math.max(0,i);
        while(secured.has(j)) j+=d;
        if(j<0 || j>=used.length)return;
        if(src && e.shiftKey && used[i]>=0) move(used[i],j);
        else if(used[j]<0) {cursor=j; hinted=-1; drawTiles();}
        slot(j).focus({preventScroll:true});
      } else if(!rail && /^[a-z]$/i.test(e.key)) {
        const i=bank.findIndex((v,n)=>!used.includes(n) && v.toLowerCase()===e.key.toLowerCase());
        if(i>=0) { e.preventDefault();act('add',{dataset:{i}}); }
      }
    };
    // Touch panels can omit the click after a drag. Handle touch taps on release.
    let swallow=false;
    function cancelDrag(){
      if(!drag)return;
      drag.source.classList.remove('iw-lift');
      drag.hover?.classList.remove('iw-hover');
      drag.ghost?.remove();
      drag=null;
    }
    function destination(e){
      const direct=document.elementFromPoint(e.clientX,e.clientY)?.closest('.iw-slot,.iw-bank');
      if(direct && main.contains(direct)) return direct.disabled?null:direct;
      let closest=null, range=16;
      for(const target of main.querySelectorAll('.iw-slot:not(:disabled)')){
        const r=target.getBoundingClientRect();
        const dist=Math.hypot(Math.max(0,r.left-e.clientX,e.clientX-r.right),Math.max(0,r.top-e.clientY,e.clientY-r.bottom));
        if(dist<range){range=dist;closest=target;}
      }
      return closest;
    }
    s.sub(main,'pointerdown',e=>{
      if(e.button!==0 || !e.isPrimary)return;
      swallow=false;
      if(s.locked || c.reading || c.suspended || flash || drag)return;
      const source=e.target.closest('.iw-piece:enabled,.iw-slot.iw-full:enabled');
      if(!source)return;
      const id=+source.dataset.i, piece=source.dataset.iw==='add'?id:used[id];
      drag={source,piece,id:e.pointerId,x:e.clientX,y:e.clientY};
      source.setPointerCapture?.(e.pointerId);
    });
    s.sub(main,'pointermove',e=>{
      if(!drag || e.pointerId!==drag.id)return;
      if(c.suspended || s.locked)return cancelDrag();
      if(!drag.ghost){
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
        swallow=true;
        const ghost=drag.ghost=document.createElement('div');
        ghost.className=`iw-block iw-piece iw-t${drag.piece%4} iw-ghost`;
        ghost.lang='en'; ghost.setAttribute('aria-hidden','true');
        ghost.textContent=bank[drag.piece];
        const r=drag.source.getBoundingClientRect();
        ghost.style.width=r.width+'px';
        ghost.style.height=r.height+'px';
        drag.source.classList.add('iw-lift');
        main.append(ghost);
      }
      const r=main.getBoundingClientRect();
      drag.ghost.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px) translate(-50%,-70%) rotate(-6deg) scale(1.08)`;
      drag.hover?.classList.remove('iw-hover');
      drag.hover=destination(e);
      drag.hover?.classList.add('iw-hover');
    });
    s.sub(main,'pointerup',e=>{
      if(!drag && e.pointerType!=='mouse' && e.isPrimary && !s.locked && !flash && !c.suspended && !c.reading) {
        const empty=e.target.closest('.iw-slot:not(.iw-full)');
        if(empty){
          swallow=true;
          act('take',empty);
        }
        return;
      }
      if(!drag || e.pointerId!==drag.id)return;
      const {piece,ghost,source}=drag, end=ghost && destination(e);
      cancelDrag();
      if(c.suspended || s.locked || c.reading)return;
      if(end)move(piece,end.dataset.iw==='take'?+end.dataset.i:-1);
      else if(!ghost && e.pointerType!=='mouse') {
        swallow=true;
        act(source.dataset.iw,source);
      }
    });
    for(const name of ['pointercancel','lostpointercapture']) s.sub(main,name,e=>{
      if(drag?.id===e.pointerId)cancelDrag();
    });
    s.sub(main,'click',e=>{
      if(swallow && e.detail){swallow=false; e.stopPropagation(); e.preventDefault();}
    },true);
    s.sub(window,'blur',cancelDrag);
    c.onCleanup(cancelDrag);
    s.next();
  }
  games.spell=c=>construction(c,'spell');
  games.train=c=>construction(c,'train');
  games.scramble=c=>construction(c,'scramble');

  games.dict = c => {
    const s=session(c,'dict','听一听，用屏幕或实体键盘写出单词。');
    const {main,esc,$}=s;
    let input, target, hints;
    const key = val => `<button type="button" class="iw-key" data-iw="key" data-value="${esc(val)}">${val===' '?'空格':esc(val)}</button>`;
    s.draw=()=>{
      target=clean(s.word.en); hints=0;
      const symbols=Array.from(new Set(Array.from(fold(target)).filter(v=>!/[a-z]/.test(v))));
      main.innerHTML=`<div class="iw-soundbox">
        <button type="button" class="iw-sound" data-iw="say" aria-label="播放单词">${speaker}</button>
        <div><div class="iw-bars" aria-hidden="true">${Array.from({length:25},(_,i)=>`<em style="--h:${20+Math.floor(70*Math.abs(Math.sin(i*.89)))}%;--delay:${-i*.083}s"></em>`).join('')}</div><div class="iw-clue">点击喇叭重听 · 共 ${Array.from(target).length} 个字符</div></div>
      </div>
      <div class="iw-inputbox"><input type="text" lang="en" autocapitalize="off" autocomplete="off" spellcheck="false" autocorrect="off" inputmode="none" placeholder="在这里输入英文" aria-label="听写答案" maxlength="${Math.max(90,target.length+10)}" /><button data-iw="erase" type="button" aria-label="退格">⌫</button></div>
      <div class="iw-board">${['qwertyuiop','asdfghjkl','zxcvbnm',symbols].map(row=>row.length?`<div>${Array.from(row).map(key).join('')}</div>`:'').join('')}</div>
      <div class="iw-controls">${btn('clue','查看提示','iw-lite')}${btn('skip','看答案','iw-lite')}${btn('check','确认答案','iw-cta',true)}</div>`;
      input=$('input');
      input.addEventListener('input',update);
      c.read(target);
      if(window.matchMedia('(pointer:fine)').matches) input.focus({preventScroll:true});
    };
    function update(){ $('[data-iw="check"]').disabled=!clean(input.value); }
    function insert(text) {
      const start=input.selectionStart??input.value.length, end=input.selectionEnd??start;
      if(start===end && text && input.value.length>=input.maxLength) return;
      input.setRangeText(text, start===end && !text ? Math.max(0,start-1) : start, end, 'end');
      input.focus({preventScroll:true});
      update();
    }
    s.act=(k,b)=>{
      if(k==='key') insert(b.dataset.value);
      if(k==='erase') insert('');
      if(k==='clue') {
        const chars=Array.from(target);
        $('.iw-clue').textContent=s.word.zh+' · '+chars.map((v,i)=>i<hints||v===' '?v:'＿').join('');
        if(hints>=chars.length-1) b.disabled=true;
        b.textContent='提示字母'; hints++;
      }
      if(k==='skip' || (k==='check' && clean(input.value))) {
        input.readOnly=true;
        s.result(k==='check' && fold(input.value)===fold(target),target,s.word,s.word.zh);
      }
    };
    s.key=e=>{
      if(e.key==='Enter' && !e.repeat) {e.preventDefault();s.act('check');}
      else if(e.target!==input && /^[a-z' -]$/i.test(e.key)) { e.preventDefault();insert(e.key); }
      else if(e.target!==input && e.key==='Backspace'){e.preventDefault();insert('');}
    };
    s.next();
  };

  const groupings = [
    ['igh','eigh','ai','ay','ie','ee','ea','ei','ey','oa','ow','oe','ue','oo','ou','oi','oy','au','aw','ew','ui','air','ear','are','ir','er','ar','ur','or'],
    ['tch','dge','ch','sh','th','wh','ph','ck','qu','kn','wr','ng','nk','gh','le'],
    ['st','sp','sk','sw','sn','sl','sm','sc','br','cr','dr','fr','gr','pr','tr','bl','cl','fl','gl','pl'],
    ['bb','cc','dd','ff','gg','ll','mm','nn','pp','rr','ss','tt','zz'],
    Array.from('aeiou'),Array.from('bcdfghjklmnpqrstvwxyz')
  ];
  const allChunks = groupings.flat().sort((a,b)=>b.length-a.length);
  function chunks(word) {
    const parts=[];
    for(let pos=0;pos<word.length;) {
      const rest=word.slice(pos).toLowerCase();
      const piece=allChunks.find(t=>rest.startsWith(t) && (t!=='le'||rest.length===2)) || String.fromCodePoint(word.codePointAt(pos));
      parts.push(word.slice(pos,pos+piece.length)); pos+=piece.length;
    }
    return parts;
  }
  games.phonics=c=>{
    const s=session(c,'phonics','听完整发音，选出缺少的字母或字母组合。');
    const {main,esc,$}=s;
    let answer, options, parts, slot;
    s.draw=()=>{
      const w=s.word;
      parts=chunks(clean(w.en));
      const ids=parts.map((_,i)=>i).filter(i=>/[a-z]/i.test(parts[i]));
      const groups=ids.filter(i=>parts[i].length>1);
      slot=c.shuffle(groups.length ? groups : ids)[0]??0;
      answer=parts[slot];
      const family=groupings.find(row=>row.includes(answer.toLowerCase()))||groupings[4];
      const distractors=c.shuffle(family.filter(v=>v!==answer.toLowerCase())).slice(0,3);
      options=c.shuffle([answer,...distractors.map(v=>/^[A-Z]/.test(answer)?v[0].toUpperCase()+v.slice(1):v)]);
      main.innerHTML=`<div class="iw-question"><span>${esc(w.zh)}</span>${soundBtn('听单词')}</div>
        <div class="iw-chunks" lang="en" aria-label="拆分拼读">${parts.map((p,i)=>`<span class="${i===slot?'iw-missing':p===' '?'iw-blank':''}">${i===slot?'?':esc(p)}</span>`).join('')}</div>
        <div class="iw-options">${options.map((v,i)=>`<button type="button" class="iw-opt iw-t${i}" data-iw="choose" data-i="${i}"><small>${i+1}</small><strong lang="en">${esc(v)}</strong></button>`).join('')}</div>
        <div class="iw-controls">${btn('reveal','看看完整拼写','iw-lite')}</div>`;
      c.prompt(w.en);
    };
    s.act=(k,b)=>{
      if(k!=='choose' && k!=='reveal')return;
      const correct=options.indexOf(answer);
      const ok=k==='choose' && +b.dataset.i===correct;
      const missing=$('.iw-missing');
      missing.textContent=answer;
      missing.classList.add('iw-found');
      const right=$(`[data-i="${correct}"]`);
      right.classList.add('iw-yep');
      if(k==='choose' && !ok) b.classList.add('iw-nope');
      s.result(ok, s.word.en, s.word, s.word.zh);
      c.read(s.word.en);
    };
    s.key=e=>{
      if(!e.repeat && /^[1-4]$/.test(e.key)) {e.preventDefault();s.act('choose',$(`[data-i="${+e.key-1}"]`));}
    };
    s.next();
  };

  const colors=['#1a9c83','#f28a32','#815be3','#e94d82','#3379f5'];
  function pairs(c, withLines) {
    const s=session(c,withLines?'link':'match',withLines?'点选或拖动连线，把英文和对应的中文连起来。':'依次点选一张英文卡和一张中文卡，配对就能消除。');
    const {main,esc,note,$,el}=s;
    let deck,active,done,links,drag,observer,blockClick=0;
    const tile = (id,side) => `<button type="button" class="iw-card iw-${side}" data-iw="pair" data-side="${side}" data-i="${id}" aria-pressed="false"><span lang="${side==='en'?'en':'zh'}">${esc(deck[id][side])}</span>${withLines?'<i></i>':''}</button>`;
    s.draw=()=>{
      const left=s.total-s.count;
      let n=Math.min(5,s.pool.length,left);
      if (left-n===1 && n>2) n--;
      deck=[];
      for(let i=0;i<s.pool.length && deck.length<n;i++) {
        const w=s.pool[(i+s.count)%s.pool.length];
        if(!deck.some(v=>fold(v.en)===fold(w.en)||clean(v.zh)===clean(w.zh))) deck.push(w);
      }
      for(let i=0;deck.length<n;i++) deck.push(s.pool[(s.count+i)%s.pool.length]);
      const ids=deck.map((_,i)=>i);
      active=null; done=0; links=[]; drag=null;
      if(withLines){
        const right=distinctShuffle(ids,c.shuffle);
        main.innerHTML=`<div class="iw-lineboard">
          <svg class="iw-threads" width="100%" height="100%" aria-hidden="true"></svg>
          <div class="iw-column">${ids.map(i=>tile(i,'en')).join('')}</div>
          <div class="iw-column">${right.map(i=>tile(i,'zh')).join('')}</div>
        </div>`;
        if(observer) {observer.disconnect();observer.observe($('.iw-lineboard'));}
      } else {
        const pieces=ids.flatMap(i=>[tile(i,'en'),tile(i,'zh')]);
        main.innerHTML=`<div class="iw-matrix" style="--n:${n}">${c.shuffle(pieces).join('')}</div>`;
      }
      c.prompt(deck.map(word=>word.en).join(', '));
    };
    function point(b,rect){
      const r=b.querySelector('i').getBoundingClientRect();
      return [r.left+r.width/2-rect.left,r.top+r.height/2-rect.top];
    }
    function redraw() {
      const layer=$('.iw-threads');
      if(!withLines || !layer) return;
      const rect=layer.getBoundingClientRect();
      const path=([x,y],[u,v],color,preview=false)=>{
        const mid=(x+u)/2;
        return `<path d="M${x} ${y} C${mid} ${y} ${mid} ${v} ${u} ${v}" stroke="${color}" fill="none" stroke-width="5" stroke-linecap="round" ${preview?'stroke-dasharray="5 9"':''}/>`;
      };
      layer.innerHTML=links.map(([a,b,color])=>path(point(a,rect),point(b,rect),color)).join('')+
        (drag?.moving ? path(point(drag.from,rect),[drag.x-rect.left,drag.y-rect.top],'#4f83ed',true) : '');
    }
    function mark(b,state) {
      if(!b)return;
      b.classList.toggle('iw-picked',state);
      b.setAttribute('aria-pressed',String(state));
    }
    function select(b) {
      if(!b || b.disabled || s.locked) return;
      note.innerHTML='';
      if(!active || b.dataset.side===active.dataset.side) {
        mark(active,false);
        active=active===b ? null:b;
        mark(active,true);
        if(active && b.dataset.side==='en') c.say(deck[+b.dataset.i].en);
        return;
      }
      const a=active; active=null;
      const [en,zh]=a.dataset.side==='en'?[a,b]:[b,a];
      const eid=+en.dataset.i, zid=+zh.dataset.i;
      let word=deck[eid];
      const ok=clean(word.zh)===clean(deck[zid].zh) || fold(word.en)===fold(deck[zid].en);
      mark(a,false);
      if(ok){
        // Equal labels can be exchanged without leaving an impossible final pair.
        if(eid!==zid) {
          const side=clean(word.zh)===clean(deck[zid].zh)?'zh':'en';
          const used=side==='zh'?zh:en;
          const desired=side==='zh'?eid:zid;
          const other=$(`[data-side="${side}"][data-i="${desired}"]:not([disabled])`);
          if(other){ other.dataset.i=used.dataset.i; used.dataset.i=String(desired); word=deck[desired]; }
        }
        const color=colors[done++];
        for (const t of [a,b]){
          t.disabled=true;
          t.style.setProperty('--cord',color);
          t.classList.add('iw-solved');
        }
        if(withLines){links.push([en,zh,color]);redraw();}
        c.read(word.en);
        s.pair(word);
        note.className='iw-note iw-ok'; note.textContent=word.en+'  ·  '+word.zh;
        if(done===deck.length){
          s.locked=true;
          s.later(s.next,1150);
        }
      } else {
        s.locked=true;
        c.answer(false,word);
        for(const t of [a,b]) t.classList.add('iw-miss');
        note.className='iw-note iw-err'; note.textContent='没配上，换一张试试';
        s.later(()=>{for(const t of [a,b]) t.classList.remove('iw-miss');s.locked=false;},610);
      }
    }
    s.act=(k,b,e)=>{ if(k==='pair' && (!e.detail || performance.now()>blockClick)) select(b); };
    if(withLines) {
      if('ResizeObserver' in window) {
        observer=new ResizeObserver(redraw);
        c.onCleanup(()=>observer.disconnect());
      } else s.sub(window,'resize',redraw);
      s.sub(el,'pointerdown',e=>{
        const from=e.target.closest('.iw-card');
        if(!e.isPrimary || e.button!==0 || !from || from.disabled || s.locked) return;
        drag={from,id:e.pointerId,origin:[e.clientX,e.clientY],moving:false};
        from.setPointerCapture(e.pointerId);
      });
      s.sub(el,'pointermove',e=>{
        if(!drag || drag.id!==e.pointerId) return;
        if(!drag.moving && Math.hypot(drag.origin[0]-e.clientX,drag.origin[1]-e.clientY)<9) return;
        drag.moving=true; drag.x=e.clientX;drag.y=e.clientY;
        drag.from.classList.add('iw-picked');
        redraw();
      });
      function drop(e){
        if(!drag || drag.id!==e.pointerId) return;
        const {from,moving}=drag;drag=null;
        if(!moving) return;
        blockClick=performance.now()+130;
        mark(from,false);mark(active,false);active=null;
        redraw();
        if(e.type!=='pointerup')return;
        const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.iw-card');
        if(target && el.contains(target) && !target.disabled && target.dataset.side!==from.dataset.side) {
          active=from;
          select(target);
        }
      }
      for(const ev of ['pointerup','pointercancel','lostpointercapture']) s.sub(el,ev,drop);
    }
    s.next();
  }
  games.match=c=>pairs(c,false);
  games.link=c=>pairs(c,true);
})();
