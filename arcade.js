/* Seven self-contained classroom activities. The host owns scoring, speech and navigation. */
(() => {
  'use strict';
  const games = window.Games = window.Games || {};
  const svg = (vb, body, cls = '') => `<svg class="ia-svg ${cls}" viewBox="0 0 ${vb}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const range = n => Array.from({length:n}, (_, i) => i);
  const icon = {
    sound:'<path d="M3 9v6h4l5 4V5L7 9H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',
    left:'<path d="m15 5-7 7 7 7"/>', right:'<path d="m9 5 7 7-7 7"/>',
    back:'<path d="M9 5 3 11l6 6m-6-6h12a5 5 0 0 1 0 10h-3"/>',
    lens:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    star:'<path fill="#ffde51" stroke="#f1971b" stroke-width="1.5" d="m12 2 3 6.4 7 .9-5.1 5 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.3l7-.9Z"/>',
    check:'<path d="m5 12 5 5 9-10"/>', cross:'<path d="m6 6 12 12M6 18 18 6"/>'
  };
  const ico = name => svg('24 24', `<g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${icon[name]}</g>`, 'ia-ico');
  const face = (x,y,scale=1) => `<g transform="translate(${x},${y}) scale(${scale})"><g fill="#38253b"><ellipse cx="-14" rx="3.2" ry="5.2"/><ellipse cx="14" rx="3.2" ry="5.2"/></g><path d="M-5 5q5 10 10 0" stroke="#38253b" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="#f76473" opacity=".7"><ellipse cx="-23" cy="6" rx="6" ry="3.5"/><ellipse cx="23" cy="6" rx="6" ry="3.5"/></g></g>`;
  const cloud = '<path d="M0 29Q0 18 13 17C18 -6 50 -5 57 13Q78 6 84 24Q103 24 99 34H7Q0 34 0 29" fill="white"/>';
  const tree = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-72" stroke="#9d6c49" stroke-width="11"/><path d="M-34-30Q-48-49-27-68C-27-111 25-108 26-69Q48-54 35-31Q23-16 0-22Q-19-14-34-30" fill="#39af78"/><path d="M-36-45Q-40-59-24-70C-23-112 25-99 23-70Q33-45 0-40Q-23-33-36-45" fill="#68d674"/><ellipse cx="-10" cy="-78" rx="9" ry="5" fill="#b0e97d" transform="rotate(-28 -10 -78)"/><g fill="#ff7955"><circle cx="-20" cy="-47" r="6"/><circle cx="12" cy="-70" r="7"/><circle cx="23" cy="-41" r="6"/></g></g>`;
  function sky(type='') {
    const trees = type === 'orchard' || type === 'garden';
    return `<div class="ia-scenery ia-${type}" aria-hidden="true"><div class="ia-clouds">${[0,1,2,3].map(i => svg('103 36',cloud,'ia-cloud')).join('')}</div><svg viewBox="0 0 1100 350" preserveAspectRatio="none" class="ia-bg"><path fill="#8adfc7" d="M0 147Q170 3 392 180T870 150Q995 53 1100 89V350H0"/><path fill="#72cb93" d="M0 202Q230 265 445 159Q680 62 825 170Q999 273 1100 140V350H0"/><path fill="#b4eb6e" d="M0 214Q150 165 421 221T1100 192V350H0"/>${trees ? tree(47,240,1.75)+tree(141,229,.93)+tree(943,227,1.1)+tree(1062,230,1.88):''}<path fill="#8fd65a" d="M0 274Q270 225 513 269T1100 237V350H0"/><path d="M0 337Q220 286 526 324T1100 311V350H0" fill="#7dca58"/>${range(22).map(i=>`<path d="M${(i*181)%1100} ${258+(i*41)%90}q4-10 8 0q6-6 9 0" fill="none" stroke="#daf885" stroke-width="3.5" stroke-linecap="round"/>`).join('')}</svg></div>`;
  }
  function launch(ctx, id, setup) {
    const {root, words, rounds, esc, shuffle} = ctx;
    const $ = s => root.querySelector(s), all = s => [...root.querySelectorAll(s)];
    const unique = (w,k) => String(w[k] || '').trim().toLowerCase();
    let serial = 0, dead = false, index = 0, locked = false, handler = null, keys = null;
    let deck = words.slice(), current = deck[0], narration;
    const local = {
      ctx, $, all, esc, shuffle, rounds, id,
      get word(){return current}, get n(){return index}, get locked(){return locked},
      prompt(text){narration=text;return ctx.prompt(text)},
      wait(fn, ms) {
        const ticket = serial;
        return ctx.later(() => { if(!dead && serial===ticket) fn() },ms);
      },
      choices(count=3, field='en') {
        const other = [], seen = new Set([unique(current,field)]);
        for (const word of shuffle(words)) {
          if (unique(word,'en')===unique(current,'en') || unique(word,'zh')===unique(current,'zh') || seen.has(unique(word,field))) continue;
          seen.add(unique(word,field)); other.push(word);
          if(other.length >= count-1) break;
        }
        return shuffle([current,...other]);
      },
      panel({title, help, stage, controls='', tag='', speak=false}) {
        root.innerHTML = `<div class="ia-game ia-game-${id}"><div class="ia-bar"><b class="ia-tag">${tag||`第 ${index+1} / ${rounds} 题`}</b><div class="ia-caption"><strong>${title}</strong>${speak?local.voice():''}</div><span class="ia-help">${help}</span></div><div class="ia-stage">${stage}</div>${controls?`<div class="ia-controls">${controls}</div>`:''}<div class="ia-feedback" role="status" aria-live="polite"></div></div>`;
        narration=typeof speak==='string'?speak:current.en;
        if(speak)return ctx.prompt(narration);
      },
      voice(){return `<button type="button" class="ia-speak" data-ia="voice" aria-label="朗读英语">${ico('sound')}</button>`},
      bind(fn,keyfn){handler=fn; keys=keyfn},
      lock(){if(locked || dead) return false; locked = true; return true},
      result(ok, delay=1350, extra={}) {
        if(dead) return;
        locked = true;
        handler = keys = null;
        const msg = $('.ia-feedback'), assessed = extra.assessed || current;
        if(msg) {
          msg.className = `ia-feedback ia-visible ${ok?'ia-success':'ia-fail'}`;
          msg.innerHTML = `${ico(ok?'check':'cross')}<span>${esc(assessed.en)} · ${esc(assessed.zh)}</span>`;
        }
        ctx.answer(ok,assessed,extra.points ?? 10);
        if(!ok)ctx.read(assessed.en);
        local.wait(() => {
          index++;
          if(index >= (extra.max||rounds) || extra.finish) {
            serial++;
            ctx.finish(extra.summary||'');
          } else {
            if(index % words.length===0) {
              deck=shuffle(words);
              if(deck.length>1 && deck[0]===current) deck.push(deck.shift());
            }
            current=deck[index%words.length];
            serial++; locked=false;
            render();
          }
        },delay);
      }
    };
    const click = e => {
      const btn = e.target.closest('[data-ia]');
      if(dead || locked || !btn || btn.disabled || !root.contains(btn)) return;
      if(btn.dataset.ia==='voice') return ctx.say(narration);
      handler?.(btn.dataset.ia, Number(btn.dataset.i),btn);
    };
    const keydown = e => {
      if(dead || locked || !keys || e.ctrlKey || e.altKey || e.metaKey || e.repeat || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable) return;
      if(!root.isConnected || !root.getClientRects().length || (document.querySelector('dialog[open]') && !root.closest('dialog[open]'))) return;
      if(keys(e.key)) e.preventDefault();
    };
    root.addEventListener('click',click);
    document.addEventListener('keydown',keydown);
    ctx.onCleanup(() => {
      dead=true; serial++; handler=keys=null;
      root.removeEventListener('click',click);
      document.removeEventListener('keydown',keydown);
    });
    const render = setup(local);
    render();
  }
  function numberKeys(g,sel,after=null) {
    return key => {
      if(/^[1-9]$/.test(key)) {
        const target = g.all(sel)[Number(key)-1];
        if(target){target.click(); return true}
      }
      return after ? after(key) : false;
    };
  }
  function toy(i) {
    const [color,shade]=[['#ffb64b','#f68a4a'],['#9f94ff','#7562df'],['#62dfd3','#25b9c4'],['#ff96b8','#e066a2']][i%4];
    const ears = [
      '<path d="M22 49 20 13Q24 6 47 29M76 27Q98 3 102 14L98 50"/>',
      '<path d="M33 44Q3 5 23 2Q39-3 54 40M66 40Q82-3 97 2Q117 5 87 44"/>',
      '<path d="M48 40Q40 8 25 13Q11 17 19 42M72 40Q80 8 95 13Q109 17 101 42"/>',
      '<path d="M16 58Q-7 33 11 26Q34 18 36 43M104 58Q127 33 109 26Q86 18 84 43"/>'
    ][i%4];
    return svg('120 115',`<g fill="${color}" stroke="${shade}" stroke-width="3">${ears}<ellipse cx="38" cy="100" rx="16" ry="10"/><ellipse cx="82" cy="100" rx="16" ry="10"/><path d="M15 66Q15 23 60 24Q105 23 105 66Q105 102 60 102T15 66Z"/></g><ellipse cx="60" cy="75" rx="36" ry="23" fill="#fff6e1"/><path stroke="white" stroke-linecap="round" stroke-width="6" fill="none" opacity=".54" d="M31 49q6-11 18-12"/>${face(60,68,1.18)}<path d="M45 95q0-6 15 1q15-7 15-1v11q0 5-15-2q-15 7-15 2Z" fill="${shade}"/><circle fill="#ffe381" cx="60" cy="100" r="5"/>`);
  }
  // The toy itself is the picture cue. Only use an animal picture for its own word.
  const animalColors={
    cat:['#ffd194','#f59a53'],dog:['#ffda9f','#c88861'],rabbit:['#fff4f6','#eb9aba'],panda:['#fff','#463d5e'],
    lion:['#ffda69','#da743a'],tiger:['#ffa654','#824739'],elephant:['#b8cef5','#7289c2'],monkey:['#d59664','#995a42'],
    giraffe:['#ffdb7b','#c6783a'],zebra:['#fff','#41405b'],bear:['#cc8957','#945234'],fox:['#ffa16d','#bf553f'],
    duck:['#ffe575','#f4b841'],chicken:['#fff9dd','#efad67'],cow:['#fff','#4f4657'],horse:['#d59a6e','#875444'],
    sheep:['#fffbec','#c8ac94'],frog:['#9de382','#4da464'],turtle:['#98d978','#39865f'],dolphin:['#83d2fc','#518bd7']
  };
  const gift=svg('120 115','<rect x="15" y="37" width="90" height="70" rx="13" fill="#9975e2" stroke="#795ac6" stroke-width="3"/><path d="M60 38C8 31 29-8 60 26 91-8 112 31 60 38" fill="none" stroke="#ff8298" stroke-width="10"/><rect x="8" y="32" width="104" height="24" rx="8" fill="#bea1ff" stroke="#7655bb" stroke-width="3"/><path d="M60 32V107" stroke="#ffafbc" stroke-width="18"/><g transform="translate(60 68) scale(1.4)"><path d="m0-14 5 9 10 1-7 8 1 10-9-5-9 5 1-10-7-8 10-1Z" fill="#ffe183" stroke="#dd8d31" stroke-width="2"/></g>');
  function pictureToy(i,w){
    const name=w.en.toLowerCase();
    if(!Object.hasOwn(animalColors,name)){
      if(window.DECKS?.find(d=>d.id==='fruits')?.words.some(f=>f.en===name))return fruit(i,name);
      return toy(i)
    }
    const [main,edge]=animalColors[name],ink='#392f44';
    const pair=s=>s+'<g transform="translate(120 0) scale(-1 1)">'+s+'</g>';
    const path=(d,fill,stroke='none',width=2.5)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const oval=(x,y,rx,ry,fill,stroke='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
    const point=path('M17 50Q9-1 28 13L52 34Z',main,edge)+path('M24 39 21 21 39 34Z','#ffabb8');
    const ear=oval(26,37,16,17,name==='panda'?edge:main,edge)+(name==='panda'?'':oval(26,38,9,10,'#ffb1b0'));
    const equine=path('M30 40Q7-3 30 10Q42 16 43 37Z',main,edge)+path('M29 19 34 31','none','#ec9095',6);
    let back='',marks='',muzzle=oval(60,79,23,15,'#fff2d7'),nose=oval(60,72,5,3.5,ink),mouth=path('M53 79q7 8 14 0','none',ink,2.8);
    let eyesY=62;
    switch(name){
      case 'cat':case 'fox':
        back=pair(point);
        marks=name==='fox'?pair(path('M19 63Q33 54 60 80L60 96Q27 95 19 63','#fff4e4')):pair(path('M11 73l19 2M15 85l15-4','none','#794c49',2));break;
      case 'dog':
        back=pair(path('M41 38C5-23-8 85 22 72Z',edge,edge));
        marks=oval(40,60,15,17,'#d99561');mouth+=path('M56 83q4 16 8 0','#ff8f99','#b95169',1.5);break;
      case 'rabbit':
        back=pair(path('M34 46C-6-10 40-18 51 35Z',main,edge)+path('M27 12 40 36','none','#ffb3c4',8));nose=oval(60,72,5,3,'#d86a8b');break;
      case 'panda':case 'bear':case 'tiger':
        back=pair(ear);
        if(name==='panda')marks=pair(oval(40,61,15,16,edge));
        if(name==='tiger')marks=pair(path('M18 54 32 59 18 62M18 66 30 70 21 74M39 28 48 42 47 27Z',edge))+path('M54 26 60 43 66 26Z',edge);break;
      case 'monkey':
        back=pair(oval(20,58,18,20,main,edge)+oval(20,57,12,13,'#ffc496'));
        marks=pair(oval(45,64,22,23,'#ffddac'));muzzle=oval(60,80,29,15,'#ffddac');break;
      case 'lion':
        back=Array.from({length:12},(_,k)=>`<g transform="rotate(${30*k} 60 59)">${oval(60,18,16,13,'#ed8a3d',edge)}</g>`).join('')+pair(ear);break;
      case 'elephant':
        back=pair(oval(21,60,19,29,main,edge)+oval(21,61,13,20,'#f8b7c2'));
        muzzle=pair(path('M38 74q-9 18 13 9','#fff'));nose=path('M52 70q-14 38 17 39 19 1 17-14l-10-3Q63 105 68 70',main,edge);
        mouth=path('M55 80h9m-11 8h10','none',edge);break;
      case 'zebra':case 'horse':
        back=pair(equine)+path('M48 36Q32 0 69 7l-5 7q20-4 16 23Z',edge);
        if(name==='zebra')marks=pair(path('M19 52 34 57 20 62 18 67 32 71 22 75M31 38 51 45 39 31M48 28 60 44 60 26Z',edge));
        else marks=path('M34 33Q72 10 87 41L64 32 47 47 48 38Z',edge);
        muzzle=oval(60,80,30,17,'#ffdaab');nose=pair(oval(49,74,3,3,edge));break;
      case 'giraffe':case 'cow':
        back=pair(path('M34 52Q-14 17 33 28Z',main,edge)+path('M43 37 37 13','none','#d29959',7)+oval(36,13,7,7,'#955435'));
        marks=name==='cow'?path('M22 48Q42 12 63 29L52 47Q43 58 22 48',edge):pair(oval(27,56,6,9,edge)+oval(45,37,8,7,edge));
        muzzle=oval(60,81,27,16,name==='cow'?'#ffc0c1':'#ffeabe');nose=pair(oval(50,76,3,3,'#a66e63'));break;
      case 'sheep':
        back=pair(oval(23,50,18,12,'#ffd5ba',edge));marks=oval(60,67,33,28,'#f6cda8')+pair(oval(38,38,15,12,'#fffef5'))+oval(60,33,17,15,'#fffef5');break;
      case 'chicken':case 'duck':
        back=name==='chicken'?path('M44 32C25 0 55 9 56 20Q70-12 71 18Q99 7 77 32Z','#fb6969'):path('M54 35Q28 6 57 21Q82 3 68 32',main,edge);
        muzzle=name==='duck'?oval(60,76,24,10,'#ffa53d','#ee8328'):path('M45 74 60 66 75 74 60 86Z','#ffa43d','#e8802e');nose='';mouth=path('M47 75q13 4 26 0','none','#d45d25');break;
      case 'frog':
        back=pair(oval(34,37,20,20,main,edge));marks=pair(oval(40,42,12,14,'white'));eyesY=42;muzzle='';nose='';mouth=path('M40 69Q60 86 80 69','none',ink,3);break;
      case 'turtle':
        back=oval(60,64,56,46,'#40805a','#286849')+pair(path('M60 19 27 31 9 52 13 83 34 98 60 108 60 18Z','#59ad63','#a6dd87'));
        nose='';marks=pair(oval(38,43,6,4,'#639f65'));muzzle=oval(60,81,29,12,'#d5f7a4');break;
      case 'dolphin':
        return svg('120 115',path('M49 34Q76-6 80 17L74 35M85 78Q111 66 116 78L101 90Q104 105 80 101Z',main,edge)+path('M15 63Q19 21 60 26 91 28 96 61 97 91 106 96Q43 111 17 82 0 77 4 69Q7 64 15 63Z',main,edge)+path('M9 73Q28 79 53 67 68 66 84 97Q25 99 9 73Z','#e6faff')+oval(35,55,6,9,ink)+oval(33,52,2.5,3,'white')+oval(46,65,6,3,'#fa91ac')+path('M28 73Q38 80 47 72','none',ink)+path('M69 64Q83 71 78 90L60 77',main,edge))
    }
    const eyes=pair(oval(40,eyesY,6.2,8.5,ink)+oval(38,eyesY-3,2.6,2.6,'#fff')+oval(42,eyesY+3,1.4,1.4,'#ffdfb2'));
    return svg('120 115',back+pair(oval(39,99,14,9,main,edge))+path('M17 64C15 16 105 12 103 64Q105 101 60 100T17 64Z',main,edge)+marks+pair(oval(30,74,7,3.7,'#fb8a9baa'))+muzzle+eyes+nose+mouth+path('M28 48q3-7 10-10','none','#ffffff7f',4))
  }
  // On the fruit deck the shape itself is a vocabulary cue. Match plurals too.
  function fruit(i,label) {
    const name=label.trim().toLowerCase().replace(/ies$/,'y').replace(/s$/,'').replace(/^mangoe$/,'mango');
    const fixed=['apple','orange','pear','strawberry'].indexOf(name);
    if(fixed!==-1)i=fixed;
    const draw=(body,x=70,y=80,s=1.1)=>svg('140 141',body+face(x,y,s));
    const leaf='<path d="M70 46Q74 9 45 9" fill="none" stroke="#7a573e" stroke-width="7" stroke-linecap="round"/><path d="M70 32Q79 0 114 8Q104 37 70 32" fill="#30b875"/><path d="M70 32Q80 4 114 8Q87 15 70 32" fill="#85e653"/>';
    const gloss='<path stroke="white" stroke-opacity=".62" stroke-width="8" stroke-linecap="round" fill="none" d="M37 65q3-12 12-15"/>';
    if(name==='grape')return draw(leaf+[[69,112],[48,83],[90,83],[34,51],[106,51],[70,46],[69,75]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="24" fill="#8051d8"/><circle cy="-4" r="22" fill="#ac78f7"/><ellipse cx="-9" cy="-14" rx="6" ry="3" fill="#e0caff"/></g>`).join(''),70,68);
    if(name==='banana')return draw('<path d="m95 20 10-13 13 5-5 18Q141 92 69 120Q26 134 8 102L14 92Q90 87 95 20Z" fill="#ffdd4b" stroke="#efa63e" stroke-width="5" stroke-linejoin="round"/><path d="M20 100Q94 95 102 33" fill="none" stroke="#fff4ad" stroke-width="6" stroke-linecap="round"/><path d="M97 18 105 7 118 12 114 24M15 95 9 101 15 107" fill="#94613d"/>',91,80,.95);
    if(name==='watermelon')return draw('<path d="M5 64 61 12Q70 4 79 12L135 64A65 65 0 0 1 5 64Z" fill="#2bae76"/><path d="M8 62 61 12Q70 4 79 12L132 62A62 56 0 0 1 8 62Z" fill="#d4f992"/><path d="M9 61 61 12Q70 4 79 12L131 61A61 48 0 0 1 9 61Z" fill="#ff6471"/><path d="M54 40l-2 5m20-19v5m17 11 3 5M36 59l-2 5m76-4 2 4M91 90l2 3m-42-3-2 4" stroke="#8d3948" stroke-width="4" stroke-linecap="round"/>',70,65);
    if(name==='pineapple')return draw('<path d="M65 58Q58 39 31 16Q53 17 63 27L70 2Q79 8 80 27L108 16Q89 37 86 58Z" fill="#4ecf77" stroke="#28a872" stroke-width="4"/><rect x="24" y="37" width="92" height="97" rx="40" fill="#ffda54" stroke="#ed9c3f" stroke-width="5"/><path d="m46 43 66 61M28 61l68 65m-64-34 43 39M95 43l-65 61m81-43-68 65m65-34-43 39" opacity=".45" stroke="#ec933b" stroke-width="4"/>'+gloss);
    if(name==='cherry')return draw(leaf+'<path d="M39 91Q66 57 70 23Q76 57 100 91" fill="none" stroke="#529746" stroke-width="6"/><circle cx="102" cy="96" r="32" fill="#ee3860" stroke="#bd2350" stroke-width="4"/><circle cx="44" cy="85" r="38" fill="#fc4667" stroke="#c92b52" stroke-width="4"/><path d="M20 74q3-9 11-12m57 20 6-6" stroke="#ffb6c9" stroke-width="6" stroke-linecap="round"/>',44,86,.95);
    if(name==='kiwi')return draw('<ellipse cx="70" cy="74" rx="54" ry="58" fill="#a7d949" stroke="#ab7240" stroke-width="10"/><ellipse cx="70" cy="74" rx="22" ry="29" fill="#f4fac2"/><ellipse cx="70" cy="74" rx="34" ry="39" fill="none" stroke="#597528" stroke-width="6" stroke-dasharray="3 9"/>',70,72,.88);
    if(name==='coconut')return draw('<circle cx="70" cy="78" r="54" fill="#b9754d" stroke="#905638" stroke-width="5"/><ellipse cx="70" cy="48" rx="44" ry="24" fill="#fff8e7"/><ellipse cx="70" cy="45" rx="33" ry="17" fill="#b7f2fa"/><path d="M78 48 100 10H122" stroke="#f76688" stroke-width="8" stroke-linejoin="round" fill="none"/>',70,97);
    const special=[
      ['mango','#ffbf46','#f18a2c','M70 27Q120 19 119 65Q113 122 36 129Q7 129 23 93Q33 81 32 66Q32 34 70 27'],
      ['lemon','#ffe23c','#e8a82c','M39 39Q67 25 103 41Q119 49 126 69Q146 79 125 89Q108 127 70 126Q26 125 14 89Q-6 79 14 69Q18 53 39 39'],
      ['peach','#ffabb0','#f66982','M69 37C-3 4-4 108 70 130C144 108 147 7 69 37'],
      ['plum','#ab79e9','#7944b9'],['blueberry','#779bf8','#496acd'],['melon','#b2e778','#78bd61'],
      ['lychee','#ff7880','#dd4b62'],['apricot','#ffbf75','#f89758'],
      ['papaya','#ffae4c','#eb8637','M70 24Q39 22 36 65C1 157 139 157 104 65Q101 22 70 24']
    ].find(entry=>entry[0]===name);
    if(special) {
      const [,fill,stroke,d='M122 78A52 52 0 1 1 18 78A52 52 0 1 1 122 78']=special;
      const detail=name==='blueberry'?'<path d="m70 39 9-6-1 11 11 5-13 3-6 9-5-9-13-3 10-6-1-9Z" fill="#38488c"/>':
        name==='melon'?'<ellipse cx="70" cy="78" rx="29" ry="51" stroke="#80c256" stroke-width="6" fill="none"/>':
        name==='peach'||name==='apricot'?'<path d="M70 36q13 11 8 24" stroke="#ffffff80" stroke-width="5" fill="none" stroke-linecap="round"/>':'';
      return draw(leaf+`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`+detail+gloss);
    }
    const colors=[['#ff534f','#cc3152'],['#ffbd2f','#f28b28'],['#c1e652','#84c43b'],['#ff6987','#e13459']][i%4];
    const shape=[
      'M70 35C29 11 7 43 16 83S45 131 70 123C95 132 113 121 124 83S111 11 70 35',
      'M128 78A58 53 0 1 1 12 78A58 53 0 1 1 128 78',
      'M69 21Q46 18 39 51C34 64 14 72 16 97C20 141 120 142 124 97C126 72 106 64 101 51Q94 18 69 21',
      'M70 30Q4 19 20 74Q28 106 62 128Q70 134 79 127Q116 99 122 63Q125 17 70 30'
    ][i%4];
    return svg('140 141',`<path d="${shape}" fill="${colors[1]}" transform="translate(0 5)"/><path d="${shape}" fill="${colors[0]}"/><path stroke="white" stroke-opacity=".62" stroke-width="9" stroke-linecap="round" fill="none" d="${i%4===2?'M36 88q0-6 8-12':'M32 61q3-13 14-15'}"/><path stroke="#77553e" stroke-width="6" stroke-linecap="round" fill="none" d="M70 33Q70 12 59 7"/><path d="M70 26Q72 2 110 5Q101 29 70 26" fill="#249963"/><path d="M71 24Q75 3 110 5Q79 17 71 24" fill="#75d74b"/>${i%4===3?'<path d="M34 28Q51 18 67 27L79 14L81 25Q102 17 108 30L86 31L76 44L64 33Q52 46 43 45L50 33Z" fill="#29ad61"/><path stroke="#ffeb8a" stroke-linecap="round" stroke-width="4" d="M52 101v3m19 7v3m18-16v3M32 76v2m74-20v3M61 52v3"/>':''}${face(70,79,1.22)}`);
  }
  // Capture only actual drags. Ordinary taps, keyboard clicks and assistive controls stay native.
  function dragOn(g, surface, begin) {
    let current;
    const blocked=()=>g.locked || g.ctx.reading || g.ctx.suspended;
    surface.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0 || blocked())return;
      const action=begin(e);
      current=action && {id:e.pointerId, x:e.clientX,y:e.clientY,action};
    });
    surface.addEventListener('pointermove',e=>{
      if(current?.id!==e.pointerId || blocked() || !(e.buttons&1))return;
      if(!current.dragging) {
        if(Math.hypot(e.clientX-current.x,e.clientY-current.y)<7)return;
        current.dragging=true;
        surface.setPointerCapture(e.pointerId);
      }
      current.action.move(e);
    });
    function finish(e) {
      if(current?.id!==e.pointerId)return;
      const gesture=current;
      current=null;
      if(gesture.dragging)gesture.action.end(e,e.type==='pointerup'&&!blocked());
    }
    surface.addEventListener('pointerup',finish);
    surface.addEventListener('pointercancel',finish);
    surface.addEventListener('lostpointercapture',e=>{if(e.target===surface)finish(e)});
  }
  function bump(g,button) {
    button.classList.add('ia-bad');
    g.wait(()=>button.classList.remove('ia-bad'),460);
  }
  const hintButton=label=>`<button type="button" class="ia-clue" data-ia="hint" aria-label="${label}">${ico('lens')} 提示</button>`;
  games.fruit = ctx => launch(ctx,'fruit',g => {
    let streak=0, deliveries=0, picked=0;
    return ()=>{
      const {word,esc}=g, advanced=streak>=2;
      const options=g.choices(advanced?6:4);
      const order=g.shuffle([word,...options.filter(w=>w!==word).slice(0,advanced?2:1)]);
      const names=order.map(w=>w.en);
      const prompt=names.length===1 ? word.en :
        names.length===2 ? `First, find "${names[0]}". Then, bring me "${names[1]}".` :
        `First, find "${names[0]}". Next, find "${names[1]}". Last, find "${names[2]}".`;
      let at=0, strikes=0, coached=false, busy=false;
      const narration=g.panel({
        title:'Picnic time!',speak:prompt,help:'听清顺序，拖进果篮或点摘',
        stage:sky('orchard')+`
        <div class="ia-picnic-top">
          <span>${ico('star')} ${deliveries} 单</span>
          <strong>${advanced?'加长订单':'野餐订单'} · <span class="ia-pick-count">0</span> / ${names.length}</strong>
          ${hintButton('提示下一颗水果')}
        </div>
        <div class="ia-fruits" style="--count:${options.length};--small:${Math.min(options.length,options.length>4?3:2)}">
          ${options.map((item,i)=>`<button type="button" class="ia-fruit" data-ia="pick" data-i="${i}" style="--i:${i}">
            <span>${fruit(g.n+i,item.en)}<b lang="en">${esc(item.en)}</b></span><small>${i+1}</small>
          </button>`).join('')}
        </div>
        <div class="ia-basket">
          <div class="ia-guest">${toy(g.n)}</div>
          <div class="ia-order" aria-live="polite" style="--size:${names.length}">
            ${names.map((_,i)=>`<div class="ia-item${i?'':' ia-waiting'}">${i+1}</div>`).join('')}
          </div>
        </div>`
      });
      const fruits=g.all('.ia-fruit'), slots=g.all('.ia-item'), basket=g.$('.ia-basket');
      // Keep the task playable with auto-read disabled or a missing custom recording.
      narration?.then(ok=>{
        if(ok===false)slots.forEach((slot,i)=>{if(i>=at)slot.textContent=names[i]});
      });
      function hint() {
        coached=true;
        slots[at].textContent=names[at];
        fruits[options.indexOf(order[at])].classList.add('ia-right');
      }
      function pick(index) {
        const button=fruits[index], target=order[at], slot=slots[at];
        if(busy || g.locked || !button || button.disabled)return;
        if(options[index]!==target) {
          bump(g,button);
          ctx.miss?.(target);
          hint();
          if(++strikes>=2) {
            slots.forEach((s,i)=>{if(i>=at)s.textContent=names[i]});
            streak=0;
            g.result(false,2150,{assessed:target});
          } else {
            busy=true;
            ctx.read(target.en);
            g.wait(()=>busy=false,440);
          }
          return;
        }
        busy=true;
        const from=button.getBoundingClientRect(),to=slot.getBoundingClientRect();
        button.style.setProperty('--dropX',`${to.left+to.width/2-from.left-from.width/2}px`);
        button.style.setProperty('--dropY',`${to.top+to.height/2-from.top-from.height/2}px`);
        button.disabled=true;
        button.classList.remove('ia-right');
        button.classList.add('ia-picked');
        picked++;
        at++;
        g.wait(()=>{
          slot.className='ia-item ia-packed';
          slot.innerHTML=`${fruit(g.n+index,target.en)}<span>${esc(target.en)}</span>`;
          g.$('.ia-pick-count').textContent=at;
          if(at<names.length) {
            slots[at].classList.add('ia-waiting');
            busy=false;
            return;
          }
          deliveries++;
          streak=coached?0:streak+1;
          basket.classList.add('ia-caught');
          g.result(true,1450,{points:coached?6:5+5*names.length,summary:`送达 ${deliveries} 份野餐订单，摘到 ${picked} 颗水果`});
        },360);
      }
      g.bind((action,i)=>{
        if(busy)return;
        if(action==='pick')pick(i);
        if(action==='hint') {hint(); ctx.read(order[at].en)}
      },numberKeys(g,'.ia-fruit'));
      dragOn(g,g.$('.ia-stage'),start=>{
        const button=start.target.closest('.ia-fruit');
        if(!button || button.disabled || busy)return;
        function inside(e) {
          const box=basket.getBoundingClientRect();
          return e.clientX>=box.left-14 && e.clientX<=box.right+14 && e.clientY>=box.top-18 && e.clientY<=box.bottom+14;
        }
        return {
          move(e) {
            button.classList.add('ia-carry');
            button.style.translate=`${e.clientX-start.clientX}px ${e.clientY-start.clientY}px`;
            basket.classList.toggle('ia-ready',inside(e));
          },
          end(e,valid) {
            const deliver=valid&&inside(e);
            button.classList.remove('ia-carry');
            basket.classList.remove('ia-ready');
            if(deliver)pick(Number(button.dataset.i));
            if(!button.classList.contains('ia-picked'))button.style.translate='';
          }
        };
      });
    };
  });

  const rocket=svg('152 105','<g stroke-linejoin="round"><path d="M53 40Q12 52 9 90L57 74M99 40Q140 52 143 90L95 74" fill="#fb6674" stroke="#cf3e74" stroke-width="4"/><path d="M47 81Q34 32 76 2Q118 32 105 81Z" fill="#edfaff" stroke="#83b6fa" stroke-width="4"/><path d="M53 27Q62 10 76 2Q90 10 99 27Z" fill="#ff7e6e"/><circle cx="76" cy="49" r="16" fill="#5c68bd"/><circle cx="76" cy="49" r="11" fill="#5ad7fc"/><path d="M72 44l6-2" stroke="white" stroke-linecap="round" stroke-width="4"/><path d="M55 84h42" stroke-linecap="round" stroke="#738bd5" stroke-width="10"/><path d="M64 90Q76 119 88 90Z" fill="#ffd94f"/></g>');
  const starBody=svg('116 112','<path d="M50 9Q58-2 66 9L79 32 105 37Q116 39 109 50L91 70 95 96Q95 109 83 104L58 92 33 104Q21 109 21 96L25 70 7 50Q0 39 11 37L37 32Z" fill="currentColor" stroke="#fffad0" stroke-width="4"/><path d="M49 26 56 14M19 46l11-1" stroke="white" stroke-width="6" stroke-linecap="round" opacity=".88"/>');
  games.meteor=ctx=>launch(ctx,'meteor',g=>{
    let landed=0, best=0, streak=0;
    return ()=>{
      const {esc,word}=g;
      const spelling=Array.from(word.en.trim());
      const positions=range(spelling.length).filter(i=>/[a-z0-9]/i.test(spelling[i]));
      if(!positions.length)positions.push(...range(spelling.length).filter(i=>spelling[i].trim()));
      const letters=positions.map(i=>spelling[i].toLowerCase());
      const cloudSize=6, clouds=Math.ceil(letters.length/cloudSize);
      let at=0, cloud=0, misses=0, helped=false, shifting=false, nodes=[], route=[];
      const narration=g.panel({
        title:'Star trail',speak:`Can you spell "${word.en}"?`,help:'按拼写顺序划过星星，也可点选或打字',
        stage:`<div class="ia-stars">${range(42).map(i=>`<i style="left:${i*31%99}%;top:${i*71%97}%;--i:${i%6}"></i>`).join('')}</div>
          <div class="ia-planet"></div>
          <div class="ia-orbit">
            <span class="ia-course"></span>
            <div class="ia-transcript" lang="en" aria-live="polite">
              ${spelling.map((c,i)=>positions.includes(i)?'<b>_</b>':`<span>${esc(c)}</span>`).join('')}
            </div>
            ${hintButton('点亮下一颗字母星')}
          </div>
          <div class="ia-sky-map">
            <svg class="ia-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points="" vector-effect="non-scaling-stroke"/><line vector-effect="non-scaling-stroke"/>
            </svg>
            <div class="ia-sky-nodes"></div>
            <div class="ia-ship">${rocket}</div>
          </div>`
      });
      const map=g.$('.ia-sky-map'), slots=g.all('.ia-transcript b'), ship=g.$('.ia-ship');
      const path=g.$('.ia-path polyline'), lead=g.$('.ia-path line');
      const course=g.$('.ia-course');
      const pushPoint=(x,y)=>{
        route.push([x,y]);
        path.setAttribute('points',route.map(p=>p.join(',')).join(' '));
        ship.style.left=`${x}%`;
        ship.style.top=`${y}%`;
        lead.setAttribute('x1',x);lead.setAttribute('y1',y);
      };
      function populate() {
        const batch=letters.slice(at,at+cloudSize);
        const pool=batch.every(c=>/\d/.test(c))?'0123456789':'abcdefghijklmnopqrstuvwxyz';
        const extras=g.shuffle([...pool]).filter(c=>!batch.includes(c)).slice(0,Math.max(4-batch.length,streak>=2?2:1));
        const tiles=g.shuffle([...batch,...extras]);
        const columns=Math.ceil(tiles.length/2);
        route=[];
        pushPoint(50,93);
        course.innerHTML=clouds>1 ? `${cloud+1} / ${clouds} 段` : `${ico('star')} × ${streak}`;
        slots[at].classList.add('ia-next-letter');
        nodes=tiles.map((letter,i)=>{
          const col=i%columns, top=i<columns;
          const x=(col+.5)*100/(top?columns:tiles.length-columns);
          return {x,y:(top?20:63)+((i+cloud)%2?4:-4),letter};
        });
        g.$('.ia-sky-nodes').innerHTML=nodes.map(({x,y,letter},i)=>`
          <button type="button" class="ia-star-key" data-ia="light" data-i="${i}" style="left:${x}%;top:${y}%;--i:${i}">
            ${starBody}<b lang="en">${esc(letter)}</b>
          </button>`).join('');
        g.all('.ia-star-key').forEach((button,i)=>nodes[i].button=button);
        shifting=false;
      }
      populate();
      const heading=g.$('.ia-caption strong');
      narration?.then(ok=>{
        if(ok===false && heading.isConnected)heading.textContent=word.zh||word.en;
      });
      function lightHint() {
        helped=true;
        slots[at].textContent=spelling[positions[at]];
        for(const n of nodes)if(!n.button.disabled && n.letter===letters[at])n.button.classList.add('ia-guide');
      }
      function collect(node) {
        if(g.locked || shifting || node.button.disabled)return;
        if(node.letter!==letters[at]) {
          bump(g,node.button);
          lightHint();
          if(++misses===2) {
            streak=0;
            slots.forEach((slot,i)=>{
              if(i>=at){slot.className='ia-unfilled';slot.textContent=spelling[positions[i]]}
            });
            g.result(false,2100);
          } else ctx.read(letters[at]);
          return;
        }
        for(const n of nodes)n.button.classList.remove('ia-guide');
        node.button.disabled=true;
        pushPoint(node.x,node.y);
        slots[at].className='ia-formed';
        slots[at].textContent=spelling[positions[at]];
        at++;
        if(at===letters.length) {
          landed++;
          streak=helped?0:streak+1;
          best=Math.max(streak,best);
          ship.classList.add('ia-launch');
          map.classList.add('ia-complete');
          g.result(true,1600,{points:helped?6:10+Math.min(streak-1,5),summary:`完成 ${landed} 条航线，最长连续独立拼写 ${best} 词`});
          return;
        }
        if(at%cloudSize===0) {
          shifting=true;
          cloud++;
          g.wait(populate,480);
        } else slots[at].classList.add('ia-next-letter');
      }
      g.bind((action,i)=>{
        if(shifting)return;
        if(action==='light')collect(nodes[i]);
        if(action==='hint'){lightHint();ctx.read(letters[at])}
      },key=>{
        if(shifting || key.length!==1)return false;
        const node=nodes.find(n=>!n.button.disabled&&n.letter===key.toLowerCase());
        if(node)collect(node);
        return !!node;
      });
      // One continuous swipe can weave across several stars. Passing over a
      // distractor is safe, only a deliberate tap or drop submits a wrong star.
      dragOn(g,map,start=>{
        if(shifting)return;
        const wave=cloud;
        let previous=start;
        const bounds=map.getBoundingClientRect();
        const stars=nodes.map(n=>{
          const box=n.button.getBoundingClientRect();
          return {node:n,cx:box.left+box.width/2,cy:box.top+box.height/2,radius:box.width*.44};
        });
        function trace(e) {
          if(wave!==cloud || shifting || g.locked)return;
          const dx=e.clientX-previous.clientX,dy=e.clientY-previous.clientY;
          const crossed=[];
          for(const star of stars) {
            const {node,cx,cy,radius}=star;
            if(node.button.disabled)continue;
            const t=Math.min(1,Math.max(0,((cx-previous.clientX)*dx+(cy-previous.clientY)*dy)/(dx*dx+dy*dy||1)));
            if(Math.hypot(previous.clientX+t*dx-cx,previous.clientY+t*dy-cy)<radius)crossed.push({node,t});
          }
          for(const {node} of crossed.sort((a,b)=>a.t-b.t))if(node.letter===letters[at])collect(node);
          previous=e;
          lead.setAttribute('x2',(e.clientX-bounds.left)*100/bounds.width);
          lead.setAttribute('y2',(e.clientY-bounds.top)*100/bounds.height);
          lead.style.opacity=shifting||g.locked?'0':'1';
        }
        return {
          move:trace,
          end(e,valid) {
            if(valid && wave===cloud && !shifting) {
              trace(e);
              const hit=stars.find(s=>Math.hypot(e.clientX-s.cx,e.clientY-s.cy)<s.radius);
              if(hit)collect(hit.node);
            }
            lead.style.opacity='0';
          }
        };
      });
    };
  });

  const grabber=svg('124 100','<path d="M52 22 17 53 36 90M72 22 107 53 88 90" stroke="#5261a2" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M52 20 17 51 36 88M72 20 107 51 88 88" stroke="#d0eaff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="38" y="4" width="48" height="33" rx="13" fill="#814eaa"/><rect x="38" y="1" width="48" height="29" rx="13" fill="#ff8caa"/><circle cx="62" cy="15" r="7" fill="#ffed95"/>');
  games.claw=ctx=>launch(ctx,'claw',g=>{
    const prizes=[];
    return ()=>{
    const opts=g.choices(3), {word,esc}=g;
    let position=Math.floor(opts.length/2),assisted=false,memorizing=g.n%3===2;
    const entry=!ctx.custom&&Object.hasOwn(window.IsleClues,word.en.toLowerCase())?window.IsleClues[word.en.toLowerCase()]:null;
    const riddle=g.n%3===1&&entry?.[0],memory=g.n%3===2;
    const title=riddle|| (memory?'Remember the toys!':'Listen & catch!');
    const spoken=memory?window.IsleOpenings.chase:riddle?riddle+' What is it?':word.en;
    const audio=g.panel({title:esc(title),speak:spoken,help:memory?'记住词牌，遮住后凭记忆抓取':'左右拖动爪子，向下拉松手抓取',stage:
      `<div class="ia-cabinet"><div class="ia-rail"></div><div class="ia-rig" style="width:${100/opts.length}%"><div><i></i>${grabber}</div></div><div class="ia-shelf">${opts.map((w,i)=>`<button type="button" class="ia-plush" data-ia="aim" data-i="${i}">${pictureToy((g.n+i)%4,w)}${memory?gift:""}<b>${esc(w.en)}</b></button>`).join('')}</div></div>`,
      controls:`<button type="button" class="ia-btn" data-ia="prev" aria-label="向左移动">${ico('left')}</button><button type="button" class="ia-btn ia-pink" data-ia="grab">抓取</button><button type="button" class="ia-btn" data-ia="next" aria-label="向右移动">${ico('right')}</button>`});
    const cabinet=g.$('.ia-cabinet'),rig=g.$('.ia-rig'),label=g.$('.ia-caption strong');
    if(riddle)label.classList.add('ia-riddle');
    const offer=hintButton('查看提示');
    g.$('.ia-controls').insertAdjacentHTML('beforeend',offer);
    const trophy=document.createElement('div');
    trophy.className='ia-prizes';
    g.$('.ia-game').append(trophy);
    function displayPrizes(){
      trophy.innerHTML=`<span>已抓到 ${prizes.length} 个</span>`+prizes.slice(-4).map(({kind,w})=>`<span>${pictureToy(kind,w)}<b>${esc(w.en)}</b></span>`).join('')
    }
    displayPrizes();
    if(memory)g.$('.ia-controls').inert=true;
    audio.then(ok=>{
      if(!cabinet.isConnected||g.locked)return;
      if(!ok&&!riddle&&!memory)label.textContent=word.zh;
      if(memory)g.wait(async()=>{
        if(g.locked)return;
        cabinet.classList.add('ia-covered');label.textContent='Where is it?';
        const heard=await g.prompt(word.en);
        if(!cabinet.isConnected)return;
        if(!heard)label.textContent=word.zh;
        g.$('.ia-controls').inert=false;
        memorizing=false
      },ok?2200:4000)
    });
    function move(i) {
      position=(i+opts.length)%opts.length;
      g.$('.ia-rig').style.transform=`translateX(${position*100}%)`;
      g.all('.ia-plush').forEach((b,n)=>{b.classList.toggle('ia-aim',position===n); b.setAttribute('aria-pressed',String(position===n))});
    }
    move(position);
    dragOn(g,cabinet,start=>{
      if(memorizing)return;
      const box=cabinet.getBoundingClientRect();
      let armed=false;
      function follow(ev){
        const n=Math.min(opts.length-1,Math.max(0,Math.floor((ev.clientX-box.left)*opts.length/box.width)));
        if(position!==n){move(n);window.IsleMusic.tone([480+n*110],.05)}
        const pull=Math.min(56,Math.max(0,ev.clientY-start.clientY));
        armed=pull>=32;
        cabinet.classList.add('ia-steering');
        cabinet.classList.toggle('ia-armed',armed);
        rig.style.setProperty('--pull',pull+'px');
      }
      return {
        move:follow,
        end(ev,valid){
          if(valid)follow(ev);
          cabinet.classList.remove('ia-steering','ia-armed');
          rig.style.removeProperty('--pull');
          if(valid&&armed&&ev.clientX>=box.left&&ev.clientX<=box.right&&ev.clientY<=box.bottom+18)grab();
        }
      }
    });
    function grab() {
      if(!g.lock()) return;
      cabinet.classList.remove('ia-covered');
      const rig=g.$('.ia-rig>div'), chosen=g.all('.ia-plush')[position], paw=rig.querySelector('svg');
      const toyBox=chosen.querySelector('svg').getBoundingClientRect(), clamp=paw.getBoundingClientRect();
      const depth=Math.max(0,toyBox.top-clamp.top+toyBox.height*.23-clamp.height*.44);
      rig.style.transform=`translateY(${depth}px)`;
      g.wait(()=>{
        rig.classList.add('ia-close');
        g.wait(()=>{
          rig.style.transform='translateY(0)';
          chosen.style.transform=`translateY(${-depth}px)`;
          const ok=opts[position]===word;
          g.wait(()=>{
            if(!ok){
              chosen.style.transform='translateY(0)';
              chosen.classList.add('ia-bad-toy');
              g.all('.ia-plush')[opts.indexOf(word)].classList.add('ia-right');
            } else {
              chosen.classList.add('ia-right');
              prizes.push({kind:(g.n+position)%4,w:word});displayPrizes();ctx.read(word.en);
            }
            g.result(ok,ok?1550:1900,{points:assisted?6:riddle||memory?15:10,summary:`抓到了 ${prizes.length} 个单词玩偶`});
          },510);
        },180);
      },530);
    }
    function hit(action,i) {
      if(memorizing)return;
      if(action==='hint'){
        assisted=true;cabinet.classList.remove('ia-covered');label.textContent=word.zh;
        ctx.say(word.en);return
      }
      if(action==='aim') move(i);
      if(action==='prev'||action==='next') move(position+(action==='prev'?-1:1));
      if(action==='grab') grab();
    }
    g.bind(hit,numberKeys(g,'.ia-plush',key=>{
      const action=({'ArrowLeft':'prev','ArrowRight':'next','ArrowDown':'grab'})[key];
      if(action){hit(action); return true}
      return false;
    }));
    };
  });

  function kart(i) {
    const body = i?'#ff8062':'#27c3ed', shadow=i?'#de4d50':'#1f72bf';
    return svg('160 91',`<ellipse cx="82" cy="81" rx="73" ry="7" fill="#273a65" opacity=".4"/><path d="M22 43Q39 8 74 8Q97 4 117 39" fill="${body}" stroke="${shadow}" stroke-width="5"/><path d="M37 37Q44 18 69 15V37M77 15Q96 16 109 37H77" fill="#e8fcff"/><path d="M12 29 4 21H33L31 28H21L25 45H12Z" fill="${shadow}"/><path d="M6 51Q9 37 23 37L118 36Q162 36 154 67Q153 74 131 74H15Q3 71 6 51" fill="${shadow}"/><path d="M6 50Q9 36 23 36L118 35Q148 35 153 52Q155 63 142 64H16Q4 64 6 50" fill="${body}"/><path d="M12 45H45M53 48H67" stroke="#fff" stroke-opacity=".72" stroke-linecap="round" stroke-width="6"/><ellipse cx="144" cy="47" rx="8" ry="6" fill="#fff6c0"/>${[37,120].map(x=>`<circle cx="${x}" cy="68" r="20" fill="#253554"/><circle cx="${x}" cy="68" r="12" fill="#a8c3e0"/><circle cx="${x}" cy="68" r="5" fill="#f1f6ff"/>`).join('')}<path d="m86 37-14 17h10l-3 12 18-19H86l6-10Z" fill="#fff892"/>`);
  }
  games.race=ctx=>launch(ctx,'race',g=>{
    const progress=[0,0];
    let streak=0;
    return ()=>{
      const opts=g.choices(3,'zh'), {esc,word}=g;
      g.panel({title:esc(word.en),speak:true,help:'选对中文让蓝车加速，连对有加成',stage:sky('track')+
        `<div class="ia-race-info"><b>我的蓝车 · ${progress[0]} 米</b><b>橙车 · ${progress[1]} 米</b></div><div class="ia-trackway">${progress.map((p,i)=>`<div class="ia-road"><div class="ia-car" style="left:${100*p/(g.rounds*30)}%"><span></span>${kart(i)}</div></div>`).join('')}<div class="ia-finishline"></div></div>`,
        controls:opts.map((w,i)=>`<button type="button" class="ia-btn ia-gear" data-ia="gas" data-i="${i}"><span>${i+1}</span>${esc(w.zh)}</button>`).join('')});
      const cars=g.all('.ia-car');
      g.bind((action,i,btn)=>{
        if(action!=='gas'||!g.lock()) return;
        const ok=opts[i]===word;
        streak=ok?streak+1:0;
        const gain=ok?Math.min(30,18+streak*4):4;
        progress[0]+=gain;
        progress[1]+=15+((g.n*3)%5);
        btn.classList.add(ok?'ia-positive':'ia-negative');
        g.all('.ia-gear')[opts.indexOf(word)].classList.add('ia-positive');
        const goal=g.rounds*30;
        const over=g.n===g.rounds-1;
        const distances=g.all('.ia-race-info b');
        distances[0].textContent=`蓝车 +${gain} 米${streak>1?' · 连击 '+streak:''}`;
        distances[1].textContent=`橙车 · ${progress[1]} 米`;
        cars.forEach((car,j)=>{
          car.classList.add('ia-vroom');
          car.style.left=`${100*progress[j]/(over?Math.max(...progress):goal)}%`;
        });
        const summary=(progress[0]===progress[1]?'两车并列！':progress[0]>progress[1]?'蓝车获胜！':'橙车领先！')+`蓝车 ${progress[0]} 米，橙车 ${progress[1]} 米`;
        g.result(ok,over?2200:1550,{summary});
      },numberKeys(g,'.ia-gear'));
    };
  });

  function monster(n) {
    const palette=['#ff8daa','#a294ff','#54dfc5','#ffbe47'];
    return svg('140 128',`<path d="M48 51Q22 41 23 8Q27 19 56 25M92 51Q118 41 117 8Q113 19 84 25" fill="#ffdd7a" stroke="#e69236" stroke-width="4"/><path d="M13 108Q-1 22 70 22Q141 22 127 108L119 120Q106 107 94 120Q82 107 70 120Q58 107 46 120Q34 107 21 120Z" fill="${palette[n%4]}"/><path d="M28 55q6-14 18-16" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="8" stroke-linecap="round"/>${[50,90].map(x=>`<circle cx="${x}" cy="69" r="20" fill="white"/><ellipse cx="${x+4}" cy="68" rx="10" ry="13" fill="#41354b"/><circle cx="${x+7}" cy="63" r="4" fill="white"/>`).join('')}<path d="M59 93Q70 111 81 93Z" fill="#713257"/><path d="M61 93h8l-4 6Z" fill="#fff"/>`);
  }
  games.chase=ctx=>launch(ctx,'chase',g=>()=>{
    const opts=g.choices(4), {esc,word}=g;
    let memorizing=true, phase=0;
    const prompt=()=>`<strong>谁躲在哪里？</strong>`;
    g.panel({title:'谁躲在哪里？',help:'先记单词，再找出藏起来的小怪兽',stage:sky('town')+
      `<div class="ia-houses" style="--count:${opts.length}">${opts.map((w,i)=>`<button type="button" class="ia-house" data-ia="seek" data-i="${i}" style="--i:${i}" disabled><span class="ia-window">${monster((g.n+i)%4)}<b>${esc(w.en)}</b><span class="ia-door">${i+1}</span></span></button>`).join('')}</div>`,
      controls:`<button type="button" class="ia-btn ia-primary" data-ia="hide">记住了，开始找</button><button type="button" class="ia-btn" data-ia="peek" hidden>${ico('lens')} 再看一次</button>`});
    const doors=g.all('.ia-house'), preview=g.$('[data-ia="peek"]'), start=g.$('[data-ia="hide"]'), caption=g.$('.ia-caption');
    function close() {
      if(!memorizing) return;
      memorizing=false; phase++;
      g.$('.ia-houses').classList.add('ia-hidden');
      caption.innerHTML=`<strong>找到「${esc(word.zh)}」</strong>${g.voice()}`;
      doors.forEach((btn,i)=>{btn.disabled=false;btn.setAttribute('aria-label',`${i+1} 号房`)});
      start.hidden=true; preview.hidden=false;ctx.prompt(word.en);
    }
    function open() {
      memorizing=true;
      const ticket=++phase;
      g.$('.ia-houses').classList.remove('ia-hidden');
      caption.innerHTML=prompt();
      start.hidden=false; preview.hidden=true;
      doors.forEach(btn=>{btn.disabled=true;btn.removeAttribute('aria-label')});
      ctx.prompt(window.IsleOpenings.chase,false);
      g.wait(()=>{if(ticket===phase) close()},6500);
    }
    open();
    g.bind((action,i,btn)=>{
      if(action==='hide') close();
      if(action==='peek'&&!memorizing) open();
      if(action!=='seek'||memorizing||!g.lock()) return;
      const ok=opts[i]===word;
      btn.classList.add('ia-found',ok?'ia-correct-house':'ia-wrong-house');
      if(!ok) g.wait(()=>doors[opts.indexOf(word)].classList.add('ia-found','ia-correct-house'),400);
      g.result(ok,ok?1530:2100);
    },numberKeys(g,'.ia-house'));
  });

  function flower(i,open) {
    const colors=['#ffa04a','#fb789d','#b39aff','#fff2c1','#fc8a7c'];
    return svg('100 130',`<path d="M50 126V45" stroke="#289860" stroke-width="7" stroke-linecap="round"/><path d="M50 109Q14 109 10 79Q42 78 50 109M50 113Q92 107 89 77Q58 80 50 113" fill="#45bd66" stroke="#26995e" stroke-width="3"/>${open?`<g class="ia-petals">${range(7).map(n=>`<ellipse transform="rotate(${n*360/7} 50 46)" cx="50" cy="21" rx="16" ry="20" fill="${colors[i%5]}" stroke="#ffffff" stroke-opacity=".45" stroke-width="2"/>`).join('')}<circle cx="50" cy="46" r="23" fill="#ffdc54" stroke="#f49b34" stroke-width="3"/>${face(50,45,.6)}</g>`:'<path d="M50 66Q21 48 36 31Q50 18 64 31Q79 48 50 66" fill="#b1ed6d" stroke="#47ba66" stroke-width="4"/><path d="M50 64Q47 45 28 43Q30 64 50 66Q70 64 72 43Q53 45 50 64" fill="#39af66"/>'}`);
  }
  games.garden=ctx=>launch(ctx,'garden',g=>{
    let blooms=0;
    return ()=>{
      const {word,esc}=g;
      const letters=Array.from(word.en);
      let positions=range(letters.length).filter(i=>/[a-zA-Z]/.test(letters[i]));
      if(!positions.length) positions=range(letters.length).filter(i=>letters[i].trim());
      const holes=g.shuffle(positions).slice(0,Math.max(1,Math.min(3,Math.ceil(positions.length*.39)))).sort((a,b)=>a-b);
      const seeds=holes.map(i=>letters[i]);
      let distractors=g.shuffle(Array.from('abcdefghijklmnopqrstuvwxyz')).filter(c=>!seeds.some(x=>x.toLowerCase()===c)).slice(0,2);
      if(seeds.every(c=>c===c.toUpperCase())) distractors=distractors.map(c=>c.toUpperCase());
      const options=g.shuffle(seeds.concat(distractors)), filled=[];
      g.panel({title:esc(word.zh),speak:true,help:'依次选字母补全单词，浇水让花开放',stage:sky('garden')+
        `<div class="ia-wordtray" lang="en">${letters.map((c,i)=>holes.includes(i)?'<b class="ia-hole">_</b>':`<span>${esc(c)}</span>`).join('')}</div><div class="ia-flowers">${range(5).map(i=>`<div>${flower(i,i<blooms%5)}</div>`).join('')}</div><div class="ia-blooms">${ico('star')} 已开花 ${blooms} 朵</div>`,
        controls:`<div class="ia-seeds">${options.map((c,i)=>`<button type="button" class="ia-seed" data-ia="seed" data-i="${i}">${esc(c)}</button>`).join('')}</div><div class="ia-actions"><button type="button" class="ia-btn" data-ia="undo" disabled>${ico('back')} 撤回</button><button type="button" class="ia-btn ia-primary" data-ia="water" disabled>浇水</button></div>`});
      const slots=g.all('.ia-hole'), pads=g.all('.ia-seed'), undo=g.$('[data-ia="undo"]'), water=g.$('[data-ia="water"]');
      function paint() {
        slots.forEach((s,n)=>{s.textContent=options[filled[n]]||'_';s.classList.toggle('ia-filled',n<filled.length)});
        pads.forEach((btn,n)=>{btn.disabled=filled.includes(n)||filled.length===holes.length;btn.classList.toggle('ia-used',filled.includes(n))});
        undo.disabled=!filled.length;
        water.disabled=filled.length!==holes.length;
      }
      function act(action,i) {
        if(action==='seed'&&!filled.includes(i)&&filled.length<holes.length) filled.push(i);
        if(action==='undo') filled.pop();
        paint();
        if(action!=='water'||filled.length!==holes.length||!g.lock()) return;
        const ok=filled.every((v,j)=>options[v]===seeds[j]);
        if(ok) {
          const pot=g.all('.ia-flowers>div')[blooms%5];
          pot.innerHTML=flower(blooms,true);
          pot.classList.add('ia-sprout');
          blooms++;
          g.$('.ia-blooms').innerHTML=ico('star')+` 已开花 ${blooms} 朵`;
        } else {
          slots.forEach((s,n)=>{s.textContent=seeds[n];s.classList.toggle('ia-miss',options[filled[n]]!==seeds[n])});
        }
        g.result(ok,ok?1500:2150,{summary:`你的花园开了 ${blooms} 朵花`});
      }
      g.bind(act,key=>{
        if(key==='Backspace'){act('undo');return true}
        if(key.length!==1) return false;
        const i=options.findIndex((v,j)=>v.toLowerCase()===key.toLowerCase()&&!filled.includes(j));
        if(i<0) return false;
        act('seed',i);return true;
      });
    };
  });

  function fort(color) {
    const tone=['#7f8fa9','#3174f4','#ff745b'][color];
    const trim=['#566b89','#2352b6','#cf4d43'][color];
    return svg('154 148',`<path d="M77 44V5" stroke="#384972" stroke-width="4"/><path d="M79 5q18-7 37 2l-6 7 6 7q-21-9-37-2Z" fill="${tone}"/><path fill="#ffe7af" stroke="#c47b51" stroke-width="3" d="M48 66H106V133H48Z"/><path fill="${tone}" stroke="${trim}" stroke-width="3" stroke-linejoin="round" d="M38 68 77 30 116 68Z"/>${[10,107].map(x=>`<path d="M${x} 86h37v47h-37Z" fill="#ffdf96" stroke="#bb7854" stroke-width="3"/><path d="M${x-5} 88l24-35 24 35Z" fill="${tone}" stroke="${trim}" stroke-width="3" stroke-linejoin="round"/><rect x="${x+14}" y="95" width="9" height="16" rx="4" fill="${trim}"/>`).join('')}<path d="M61 133V110a16 16 0 0 1 32 0v23" fill="${trim}"/><rect x="71" y="74" width="12" height="13" rx="5" fill="${tone}"/><rect x="4" y="128" width="146" height="13" rx="6" fill="#e1a56e"/>`);
  }
  games.castle=ctx=>launch(ctx,'castle',g=>{
    const owners=[0,0,0,0,0], values=[1,2,3,2,1], names=['未占领','蓝队','红队'];
    let shield=-1;
    const score=team=>owners.reduce((s,v,i)=>s+(v===team?values[i]:0),0);
    return ()=>{
      const team=g.n%2+1, round=Math.floor(g.n/2)+1;
      let choice=-1, opts=[];
      const canClaim=i=>owners[i]!==team&&i!==shield;
      if(!owners.some((v,i)=>canClaim(i))) shield=-1;
      g.panel({tag:`第 ${round} / ${g.rounds} 回合`,title:`<span class="ia-team${team}">${names[team]} 选一座城堡</span>`,help:'答对插旗，刚占领的城堡保护一轮',stage:sky('kingdom')+
        `<div class="ia-scoreboard"><b class="ia-team1">蓝队 ${score(1)} 星</b><b class="ia-team2">红队 ${score(2)} 星</b></div><div class="ia-forts">${owners.map((owner,i)=>`<button type="button" class="ia-fort ia-owner${owner}" data-ia="claim" data-i="${i}" ${canClaim(i)?'':'disabled'} aria-label="${i+1}号城堡，${names[owner]}，价值${values[i]}星">${fort(owner)}<span>${ico('star')}${values[i]}</span><b>${i===shield?'保护中':names[owner]}</b></button>`).join('')}</div>`,
        controls:'<span class="ia-tip">轮流答题，每队各答一题为一回合。星星多的队伍获胜。</span>'});
      const buttons=g.all('.ia-fort');
      function select(i) {
        if(choice!==-1 || !canClaim(i)) return;
        choice=i;
        buttons.forEach((btn,j)=>{btn.disabled=true;btn.classList.toggle('ia-strategy',i===j)});
        opts=g.choices(owners[i]?4:3,'zh');
        g.$('.ia-caption').innerHTML=`<strong class="ia-team${team}">${names[team]} · ${g.esc(g.word.en)}</strong>${g.voice()}`;
        g.$('.ia-help').textContent='选出正确的中文释义';ctx.prompt(g.word.en);
        g.$('.ia-controls').innerHTML=opts.map((w,j)=>`<button type="button" class="ia-btn ia-gear" data-ia="flag" data-i="${j}">${g.esc(w.zh)}</button>`).join('');
      }
      g.bind((action,i,btn)=>{
        if(action==='claim') return select(i);
        if(action!=='flag'||choice===-1||!g.lock()) return;
        const ok=opts[i]===g.word;
        btn.classList.add(ok?'ia-positive':'ia-negative');
        g.all('.ia-gear')[opts.indexOf(g.word)].classList.add('ia-positive');
        shield=ok?choice:-1;
        if(ok) {
          owners[choice]=team;
          const castle=buttons[choice];
          castle.querySelector('svg').outerHTML=fort(team);
          castle.querySelector('b').textContent=names[team];
          castle.className=`ia-fort ia-owner${team} ia-raised`;
          g.$('.ia-scoreboard .ia-team'+team).textContent=`${names[team]} ${score(team)} 星`;
        }
        const a=score(1), b=score(2);
        const summary=`蓝队 ${a} 星，红队 ${b} 星。 ${a===b?'平局！':a>b?'蓝队获胜！':'红队获胜！'}`;
        g.result(ok,1700,{max:g.rounds*2,finish:owners.every(x=>x===team),summary});
      },key=>numberKeys(g,choice<0?'.ia-fort':'.ia-gear')(key));
    };
  });
})();

