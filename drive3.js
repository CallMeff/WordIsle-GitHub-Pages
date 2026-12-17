/* Neon Circuit · an original three-lane listening racer. */
(() => {
  'use strict';
  const games=window.Games=window.Games||{};
  const icon=path=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const speaker=icon('<path d="M3 9v6h4l5 4V5L7 9H3Zm13-1q4 4 0 8m3-11q7 7 0 14"/>');
  const pause=icon('<path d="M8 5v14M16 5v14" stroke-width="5"/>');
  const eye=icon('<path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>');
  const flag=icon('<path d="M4 21V4h16l-3 5 3 5H4"/><path fill="currentColor" stroke="none" d="M5 4h4v5H5zm4 5h5v5H9zm5-5h4v5h-4z"/>');
  // Pearl-metal bodywork, smoked glass and a continuous light bar.
  const car=`<svg class="dr-car" aria-hidden="true" viewBox="0 0 400 198" xmlns="http://www.w3.org/2000/svg">
   <defs>
    <linearGradient id="dr-pearl" x2=".08" y2="1"><stop stop-color="#eafaff"/><stop offset=".2" stop-color="#8297c2"/><stop offset=".38" stop-color="#526293"/><stop offset=".52" stop-color="#aac2d4"/><stop offset=".68" stop-color="#edfaff"/><stop offset=".8" stop-color="#9ab5dc"/><stop offset="1" stop-color="#374668"/></linearGradient>
    <linearGradient id="dr-visor" x2=".16" y2="1"><stop stop-color="#4a64ad"/><stop offset=".34" stop-color="#12182d"/><stop offset=".7" stop-color="#212e4b"/><stop offset="1" stop-color="#060a16"/></linearGradient>
    <linearGradient id="dr-storm" x2="1" y2=".35"><stop stop-color="#121a38"/><stop offset=".37" stop-color="#4c668b"/><stop offset=".72" stop-color="#adaff8"/><stop offset="1" stop-color="#f7faff"/></linearGradient>
    <linearGradient id="dr-gold" x2="0" y2="1"><stop stop-color="#fff3a4"/><stop offset=".33" stop-color="#ffba37"/><stop offset="1" stop-color="#e8590d"/></linearGradient>
    <radialGradient id="dr-ion"><stop stop-color="#8bffff" stop-opacity=".92"/><stop offset=".42" stop-color="#2dceff" stop-opacity=".38"/><stop offset="1" stop-color="#2959ff" stop-opacity="0"/></radialGradient>
    <pattern id="dr-grid" width="9" height="5" patternUnits="userSpaceOnUse"><path stroke="#627598" opacity=".4" fill="none" d="M0 0l3 5h3l3-5"/></pattern>
   </defs>
   <ellipse cx="200" cy="173" rx="189" ry="21" fill="#010617" opacity=".87"/>
   <ellipse cx="200" cy="179" rx="178" ry="22" fill="url(#dr-ion)"/>
   <path d="M38 82 62 70 114 23Q126 9 200 9T286 23L338 70 362 82 373 144 337 166H63L27 144Z" fill="url(#dr-pearl)" stroke="#52668c" stroke-width="2"/>
   <path d="M84 66 123 25Q131 16 200 16T277 25L316 66Z" fill="url(#dr-visor)" stroke="#121932" stroke-width="3"/>
   <path d="M123 25Q137 16 200 16T277 25L285 34Q249 22 202 23T113 35Z" fill="#a2d2fb" opacity=".27"/>
   <path d="m146 22-27 36h19l25-39zm26-2-26 38h7l25-38Z" fill="#c1eeff" opacity=".12"/>
   <path d="M96 56Q200 45 304 56L321 74H79Z" fill="#111b32" stroke="#606d97"/>
   <path d="M106 59H294M100 65H300" stroke="#52658b" stroke-width="2"/>
   <path d="M49 91 352 91 338 166 62 166Z" fill="#0a1022"/>
   ${[0,1].map(i=>`<g transform="translate(${i?400:0} 0) scale(${i?-1:1},1)">
    <rect x="28" y="103" width="62" height="78" rx="11" fill="#070915"/>
    <path d="M33 144V173L37 176M84 137V176" stroke="#374060" stroke-width="2" fill="none"/>
    <path d="M80 65 54 52 15 51 4 58 17 65 49 62 66 75Z" fill="url(#dr-storm)" stroke="#13233f" stroke-width="2"/>
    <path d="M8 59 28 57 50 59 21 62Z" fill="#6bf5ff"/>
    <path d="M19 98 27 75 45 66 95 62 131 72H202V99L114 112Z" fill="url(#dr-pearl)"/>
    <path d="M27 76 52 69 96 67 140 78 98 76 42 84Z" fill="white" opacity=".84"/>
    <path d="M135 78 166 65H201V85Z" fill="#586481"/>
    <path d="M104 62 128 29 143 24 122 62Z" fill="url(#dr-gold)"/>
    <path d="M58 74 70 68 104 71 82 73Z" fill="#fff9d9"/>
    <path d="M20 91 64 90 113 107 201 105V136L95 150 22 139Z" fill="#0d1328" stroke="#192037" stroke-width="2"/>
    <path d="M67 109 94 119 197 115V138L88 143Z" fill="url(#dr-grid)"/>
    <path d="M25 109 33 122 77 133 100 143 160 140 177 153 95 160 31 149 20 132Z" fill="url(#dr-storm)"/>
    <path d="M24 113 41 153 28 143 21 130Z" fill="url(#dr-gold)"/>
    <path d="M33 148 88 152 101 164 171 159 191 168 189 175 110 175 76 162 37 160Z" fill="#111529" stroke="#4e6085" stroke-width="2"/>
    <path d="M36 160 78 163 109 176H197" fill="none" stroke="#47deff" stroke-width="2"/>
    <path d="M70 133 105 138 123 158 81 151 63 139Z" fill="#030815" stroke="#9cb7dc" stroke-width="2"/>
    <path d="M73 138 103 142 108 148 82 145Z" fill="#65eaff"/>
    <path d="M110 160 124 163 122 177 115 177ZM135 157 147 157 144 178H137ZM162 154 170 155 170 178H164Z" fill="#080c19" stroke="#394562"/>
    <path d="M17 80 54 78 114 87 200 89 200 97 116 96 50 87 18 89Z" fill="#090f22" stroke="#8291ad"/>
    <path d="M19 80 27 81 21 87 13 88Z" fill="#ffc554"/>
    <path d="M30 96 73 98 105 109H201" fill="none" stroke="#ff2146" stroke-width="10" opacity=".32"/>
    <path d="M30 96 73 98 105 109H201L104 113 73 105 44 104 54 113 41 109Z" fill="#ff2146"/>
    <path d="M35 98 73 100 105 110H201" fill="none" stroke="#ffced1" stroke-width="2.5"/>
   </g>`).join('')}
   <path d="M170 122H230L225 141H175Z" fill="#0b1328" stroke="#606c8b"/>
   <path d="m186 128 8 8 6-8 6 8 8-8" stroke="#bcf5ff" stroke-width="2.4" fill="none"/>
   <rect x="188" y="148" width="24" height="9" rx="1.5" fill="#f8335b"/><path d="M190 152H210" stroke="#ffe4d4" stroke-width="2"/>
  </svg>`;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const TAU=Math.PI*2;
  const fallback=['race','road','blue','shell','kite','tiger','star','beach','boat','wave','palm','fish','sun','hop'];
  const aliases=['two too to','one won','sea see','sun son','four for','red read reed','pair pear','buy by bye','ate eight','blue blew','hear here','right write','no know','new knew','dear deer','night knight','where wear','hour our','flour flower','hi high','there their theyre','tail tale','bear bare','i eye','plain plane','way weigh','bee be'];
  const sound=new Map(aliases.flatMap(g=>g.split(' ').map(w=>[w,g])));
  const norm=s=>s.toLowerCase().replace(/[^a-z]/g,'');
  const soundOf=s=>sound.get(norm(s))||norm(s);
  games.race=ctx=>{
    const {root,rounds,shuffle}=ctx;
    root.innerHTML=`<section class="dr-game" lang="en" aria-label="Neon Circuit">
      <div class="dr-sky"></div>
      <canvas class="dr-world" aria-hidden="true"></canvas>
      <div class="dr-driver">${car}</div>
      <div class="dr-hud">
       <div class="dr-stats"><div>${flag}<b class="dr-count"></b></div><div><i class="dr-token"></i><b class="dr-coins">0</b></div></div>
       <div class="dr-tools">
        <button type="button" data-dr="listen" title="Replay (R)" aria-label="Replay word (R)">${speaker}</button>
        <button type="button" data-dr="hint" title="Show word (H)" aria-label="Show word (H)">${eye}</button>
        <button type="button" data-dr="pause" title="Pause (P)" aria-label="Pause (P)">${pause}</button>
       </div>
      </div>
      <div class="dr-cue" role="status"></div>
      <div class="dr-progress"><i></i></div>
      <div class="dr-dash" aria-hidden="true"><b>0</b><small>KM/H</small><i></i></div>
      <div class="dr-tip">Drag to steer · Catch the word</div>
      <div class="dr-toast" role="status"></div>
      <div class="dr-pause" hidden><div><strong>Paused</strong><p>Drag or use ← → to steer.<br>Catch the word you hear. Collect coins!</p><button type="button" data-dr="resume">Resume</button></div></div>
    </section>`;
    const $=s=>root.querySelector('.dr-'+s);
    const game=$('game'),canvas=$('world'),c=canvas.getContext('2d'),driver=$('driver'),cue=$('cue'),tip=$('tip'),toast=$('toast'),meter=$('dash').querySelector('b'),progress=$('progress').querySelector('i');
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const mix=window.IsleMusic;
    const events=[];
    function on(el,k,fn){el.addEventListener(k,fn);events.push(()=>el.removeEventListener(k,fn))}
    let width,height,dpr,unit,carWidth,roadTop,clock=0,dist=0,prev=0,raf,dead=false,paused=false,epoch=0;
    let bag=[],target,previousLane=0,heading=0,steer=0,drag=null,round=0,hits=0,coins=0,pocket=0,boost=0,slow=0;
    let phase='start',time=0,said=false,reading=false,retryVoice=false,displayWord=false,until=0,velocity=0,toastUntil=0;
    let pickups=[],bits=[],lastSpeed=-1,travel=0,firstDrag=false;
    const HIT=.737;
    const half=q=>width*(.047+.575*q);
    const y=q=>roadTop+(height-roadTop)*q;
    const bend=q=>width*(.5+(1-q)*(1-q)*(.13*Math.sin(dist*.72)+.036*Math.sin(dist*1.61)));
    const laneX=(lane,q)=>bend(q)+lane*half(q)*.664;
    function resize(){
      const box=game.getBoundingClientRect();
      width=Math.max(1,box.width);height=Math.max(1,box.height);
      dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(3400000/(width*height)));
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      c.setTransform(dpr,0,0,dpr,0,0);
      unit=Math.min(width,height*1.8);
      roadTop=height*(width<550?.38:.362);carWidth=Math.min(width*(width<550?.285:.191),height*.392);
      driver.style.width=carWidth+'px';draw();
    }
    const setCue=(text,kind='')=>{cue.textContent=text;cue.dataset.kind=kind};
    function refresh(){
      if(phase!=='hunt')return;
      setCue(reading?'Listen…':displayWord||!said?target.en:'Catch the word!',reading?'listen':displayWord||!said?'word':'go');
    }
    function notify(text,duration=.8){
      toast.textContent=text;toastUntil=clock+duration;toast.hidden=false;
    }
    function voice(manual=false){
      if(dead||phase!=='hunt'||paused||ctx.suspended)return;
      const id=++epoch;
      ctx.stopVoice();reading=true;retryVoice=manual;refresh();
      Promise.resolve().then(()=>(dead||id!==epoch)?false:(manual?ctx.say:ctx.read)(target.en)).catch(()=>false).then(ok=>{
        if(dead||id!==epoch)return;
        reading=false;said=!!ok;refresh();
      });
    }
    function hint(){
      if(phase!=='hunt')return;
      epoch++;ctx.stopVoice();reading=false;displayWord=true;refresh()
    }
    function pauseGame(active){
      if(dead||paused===active||ctx.suspended)return;
      paused=active;drag=null;prev=0;
      $('pause').hidden=!paused;
      game.classList.toggle('dr-still',paused);
      mix?.pause?.(paused);
      if(paused){
        if(reading){epoch++;ctx.stopVoice()}
        $('pause').querySelector('button').focus({preventScroll:true});
      }else if(reading)voice(retryVoice);
    }
    function begin(){
      if(!bag.length)bag=shuffle(ctx.words);
      target=bag.pop();phase='hunt';time=0;said=false;displayWord=false;pocket=0;
      $('count').textContent=(round+1)+' / '+rounds;
      const common=new Set([soundOf(target.en)]);
      const other=[];
      for(const en of [...shuffle(ctx.words).map(w=>w.en),...shuffle(fallback)]){
        const key=soundOf(en);if(!key||common.has(key))continue;
        common.add(key);other.push(en);if(other.length===2)break;
      }
      // Separate arrivals in time and space: each capsule is a moving world object.
      const lanes=shuffle([-1,0,1]),goal=lanes.find(l=>l!==previousLane);
      previousLane=goal;
      const slot=shuffle([0,1,2])[0],pace=width<520?.48:0;
      until=4.8+slot*.91+pace+Math.max(0,target.en.length-9)*.075;
      const places=shuffle(lanes.filter(l=>l!==goal));
      pickups=[{lane:goal,at:until,en:target.en,goal:true}];
      for(let j=0;j<2;j++){
        const at=[3.35,4.74,6.2][j>=slot?j+1:j]+pace;
        pickups.push({lane:places[j],at,en:other[j]});
      }
      for(let k=0;k<3;k++){
        const lane=shuffle([-1,0,1])[0];
        for(let j=0;j<3;j++){
          const at=1.15+k*1.9+j*.38;
          if(at<until-.38&&!pickups.some(o=>o.en&&o.lane===lane&&Math.abs(o.at-at)<.65))pickups.push({lane,at});
        }
      }
      voice();
    }
    function burst(px,py,color,n=9){
      if(reduced)return;
      for(let i=0;i<n;i++)bits.push({x:px,y:py,vx:(Math.random()-.5)*unit*.46,vy:-(.08+Math.random()*.36)*unit,age:0,life:.36+Math.random()*.42,color:i%3?color:'#fff'});
    }
    function settle(ok){
      phase='coast';epoch++;ctx.stopVoice();time=0;round++;pickups=[];reading=false;
      const points=ok?10+Math.min(pocket,6):0;
      if(ok){hits++;boost=1.65;slow=0;burst(laneX(heading,HIT),y(HIT)-carWidth*.35,'#ffdf38',26)}
      else{slow=.7}
      setCue((ok?'Got it!  ':'Missed:  ')+target.en,ok?'good':'miss');
      notify(ok?'TURBO  +'+points:'Keep racing!',1.1);
      ctx.answer(ok,target,points);
      progress.style.transform='scaleX('+(round/rounds)+')';
    }
    function hit(o){
      o.gone=true;
      const close=Math.abs(heading-o.lane)<.52;
      if(o.goal){settle(close);return}
      if(!close)return;
      const px=laneX(o.lane,HIT);
      if(o.en){
        if(coins){coins--;if(pocket)pocket--;notify('−1 coin')}
        else notify('Watch out!');
        slow=.44;burst(px,y(HIT),'#ff8b6b');
      }else{
        coins++;pocket++;burst(px,y(HIT),'#ffda44');
        mix?.tone?.([890,1240],.045);
        if(coins%3===0){boost=1.05;notify('TURBO!')}
      }
      $('coins').textContent=coins;
    }
    function tick(dt){
      clock+=dt;
      const delta=steer-heading;
      heading+=clamp(delta*(1-Math.exp(-dt*15)),-dt*5.4,dt*5.4);
      if(Math.abs(heading-steer)<.001)heading=steer;
      boost=Math.max(0,boost-dt);slow=Math.max(0,slow-dt);
      const speed=phase==='finish'?1.84:slow?.68:boost?1.56:1;
      velocity+=(speed-velocity)*(1-Math.exp(-dt*5));
      dist+=dt*velocity;travel+=dt*velocity*.46;
      const km=Math.round(velocity*112);
      if(km!==lastSpeed){meter.textContent=km;lastSpeed=km;game.style.setProperty?.('--dr-speed',Math.min(1,km/205))}
      if(clock>toastUntil)toast.hidden=true;
      tip.hidden=firstDrag||clock>4.2;
      if(phase==='hunt'){
        if(!reading){
          // Extra speed changes the scenery, never shortens a child's listening window.
          time+=dt;
          for(const o of pickups)if(!o.gone&&time>=o.at){hit(o);if(phase!=='hunt')break}
        }
      }else if(phase==='coast'&&(time+=dt)>1.45){
        if(round<rounds)begin();
        else{phase='finish';time=0;setCue('Finish!','good');boost=3;notify(hits+' / '+rounds+' words',2.6)}
      }else if(phase==='finish'){
        time+=dt;
        if(time>1.1&&time<1.8&&Math.random()<.38)burst(width*Math.random(),height*.44,'#ffe248',6);
        if(time>2.45){phase='done';ctx.finish(hits+' / '+rounds+' words · '+coins+' coins');return}
      }
      for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=unit*.8*dt;b.age+=dt}
      bits=bits.filter(b=>b.age<b.life);
    }
    function poly(color,...p){
      c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1]);
      for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
      c.closePath();c.fill();
    }
    function oval(x,v,a,b,col){
      c.fillStyle=col;c.beginPath();c.ellipse(x,v,a,b,0,0,TAU);c.fill()
    }
    function strip(q,r,a,b,color){
      const x1=bend(q),x2=bend(r),h1=half(q),h2=half(r);
      poly(color,x1+h1*a,y(q),x1+h1*b,y(q),x2+h2*b,y(r)+.65,x2+h2*a,y(r)+.65);
    }
    // Sweep a curved ribbon between two offsets. Each uninterrupted lane is
    // one path, so there are no hairline seams between perspective slices.
    function ribbon(a,b,col){
      c.fillStyle=col;c.beginPath();
      for(let i=0;i<=28;i++){const q=i/28;c.lineTo(bend(q)+half(q)*a,y(q))}
      for(let i=28;i>=0;i--){const q=i/28;c.lineTo(bend(q)+half(q)*b,y(q))}
      c.closePath();c.fill();
    }
    function track(){
      ribbon(-1.18,1.18,'#0b1127');
      ribbon(-1.12,1.12,'#25315b');
      ribbon(-1,1,'#11182e');
      ribbon(-.94,.94,'#192442');
      ribbon(-.315,.315,'#1d2848');
      for(const side of [-1,1]){
        const tint=side===-1?'#53eaff':'#b590ff';
        ribbon(1.105*side,1.14*side,'#6470b4');
        ribbon(1.095*side,1.109*side,tint);
        ribbon(1.015*side,1.05*side,'#111637');
        ribbon(.887*side,1.013*side,side===-1?'#267bb049':'#7b5dee4d');
        ribbon(.938*side,.981*side,side===-1?'#19c9ef':'#9d70fc');
        ribbon(.944*side,.955*side,'#e7fbff');
        ribbon(.32*side,.347*side,'#273956');
        for(const lane of [.19,.47,.8])ribbon(lane*side,(lane+.008)*side,'#6f8ad721');
      }
      // Moving joints and twin reflective lane guides provide optic flow.
      for(let i=0;i<13;i++){
        const a=(i+travel*3.9%1)/13,q=a*a,r=(a+.003)* (a+.003);
        strip(q,r,-.934,.934,'#94b6fd1c');
        for(const side of [-1,1]){
          strip(q,(a+.03)**2,side*1.112,side*1.164,i%3?'#8591cb':'#ffc06a');
        }
      }
      for(let i=0;i<9;i++){
        const a=(i+travel*2.7%1)/9,b=a+.061;
        for(const side of [-1,1])strip(a*a,b*b,side*.323,side*.343,'#ccdbfa');
      }
      for(let i=0;i<6;i++){
        const a=(i+travel*1.8%1)/6,q=a*a;
        for(const side of [-1,1]){
          const x=bend(q)+side*half(q)*1.15;
          if(x<-unit*.18||x>width+unit*.18)continue;
          const s=unit*(.017+.181*q);
          pylon(x,y(q),s,side);
        }
      }
    }
    function pylon(x,v,s,side){
      c.save();c.translate(x,v);c.scale(s*side,s);
      const tint=side<0?'#45efff':'#b69aff';
      poly('#0b132b',-.045,0,.066,0,.157,-.71,.073,-1.12,-.043,-1.12,.052,-.68);
      poly('#53648d',-.045,0,.022,0,.098,-.69,-.015,-1.12,-.048,-1.12,.052,-.68);
      poly(tint,-.033,-.07,-.012,-.07,.079,-.68,-.029,-1.08,-.044,-1.08,.06,-.68);
      poly('#172647',-.04,-1.12,.076,-1.12,.067,-1.16,-.26,-1.15,-.22,-1.115);
      poly('#ecffff',-.046,-1.107,-.223,-1.115,-.257,-1.147,-.058,-1.129);
      poly(side<0?'#44e8ff17':'#a992ff1a',-.04,-1.1,-.21,-1.11,-.62,-.26,-.1,-.33);
      poly('#080f26',-.08,-.04,.071,-.04,.061,-.29,-.052,-.29);
      for(const y of [-.25,-.19,-.13])poly('#ffae54',-.045,y,.055,y,.055,y+.035,-.047,y+.035);
      c.restore()
    }
    function coin(x,v,s,spin){
      c.save();c.translate(x,v);c.scale(s*(.81+.19*Math.cos(spin)),s);
      oval(0,0,1.32,1.32,'#ffac251c');oval(0,0,1.15,1.15,'#ffbd382e');
      oval(0,0,1,1,'#ffaf25');oval(0,-.1,.94,.94,'#fff2b5');oval(0,-.09,.81,.81,'#f78a13');
      oval(0,-.04,.72,.72,'#331f30');
      poly('#ffd26a',.025,-.61,-.44,.04,-.108,.03,-.146,.51,.44,-.17,.09,-.16,.22,-.61);
      c.restore()
    }
    function label(text,x,v,q){
      const maxW=width*(width<550?.31:.282),base=Math.max(13,Math.min(unit*.031,38));
      let size=base*(.79+q*.33),lines=[text];
      const font=()=>{c.font='900 '+size+'px Arial, sans-serif'};
      font();
      const bound=maxW*.89;
      const measure=t=>c.measureText(t).width;
      if(measure(text)>bound){
        let split=Math.ceil(text.length/2),gap=text.indexOf(' ');
        while(gap>0){
          if(Math.abs(gap-text.length/2)<=text.length*.23){split=gap;break}
          gap=text.indexOf(' ',gap+1);
        }
        lines=[text.slice(0,split).trim(),text.slice(split).trim()];
        size=Math.min(size,bound*size/Math.max(...lines.map(measure)));font();
      }
      const pad=Math.min(17,width*.019),w=Math.min(maxW,Math.max(...lines.map(measure))+pad*2),h=size*1.13*lines.length+pad*1.45;
      x=clamp(x,w/2+3,width-w/2-3);
      const gap=unit*(.009+.034*q),top=v-h-gap;
      c.save();c.translate(x,top);
      c.fillStyle='#06102999';c.beginPath();c.roundRect(-w/2,h*.075,w,h,Math.min(h*.22,12));c.fill();
      poly('#65e9ff',-h*.18,h*.97,0,h+gap*.66,h*.18,h*.97);
      c.fillStyle='#07182ff5';c.strokeStyle='#67e9ff';c.lineWidth=clamp(unit*.0022,1.5,3);
      c.beginPath();c.roundRect(-w/2,0,w,h,Math.min(h*.22,12));c.fill();c.stroke();
      c.textBaseline='middle';c.textAlign='center';c.fillStyle='#f1fcff';
      lines.forEach((txt,i)=>c.fillText(txt,0,h*.52+(i-(lines.length-1)*.5)*size*1.13,w-pad*1.15));c.restore();
    }
    function objects(){
      const list=pickups.filter(o=>!o.gone&&o.at-time<4.1).sort((a,b)=>b.at-a.at);
      for(const o of list){
        const t=clamp(1-(o.at-time)/4.1,0,1),q=HIT*(.19*t+.81*t*t),x=laneX(o.lane,q),v=y(q);
        const s=unit*(.004+q*.033);
        c.globalAlpha=Math.min(1,t*5);
        oval(x,v,s*1.18,s*.29,'#16254760');
        if(o.en){
          oval(x,v,s*1.33,s*.21,'#9ffeff');
          label(o.en,x,v,q)
        }else coin(x,v-s*1.47,s,dist*5+o.at);
        c.globalAlpha=1;
      }
    }
    function checker(){
      const q=Math.pow(time/1.36,2)*HIT;
      if(q>1.3)return;
      for(let i=0;i<18;i++)for(let j=0;j<3;j++)strip(q+j*.028,q+(j+1)*.028,i/9-1,(i+1)/9-1,(i+j)%2?'#192941':'#fff');
      const v=y(q),s=Math.min(unit*.195,half(q)*.69),w=half(q)*.963;
      for(const side of [-1,1]){
        c.fillStyle='#1a4385';c.fillRect(bend(q)+side*w-s*.033,v-s,s*.066,s);
      }
      if(s>14){
        c.fillStyle='#703cdb';c.fillRect(bend(q)-w,v-s,w*2,s*.26);
        c.font='900 italic '+s*.21+'px Arial';c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';
        c.fillText('FINISH',bend(q),v-s*.853,w*1.8)
      }
    }
    function draw(){
      c.clearRect(0,0,width,height);
      track();if(phase==='finish')checker();
      const cx=laneX(heading,HIT),cy=y(HIT),tilt=clamp((steer-heading)*-10,-11,11);
      if(!reduced)for(const side of [-1,1]){
        const x=cx+side*carWidth*.32,v=cy+carWidth*.133,s=carWidth*.12;
        poly('#fc26552e',x-s,v,x+s,v,x+side*s*1.5+s*.5,height,x+side*s*1.5-s*.5,height);
        poly('#ff617739',x-s*.35,v,x+s*.35,v,x+side*s*1.5,height);
      }
      if(boost>0&&!reduced){
        for(const side of [-1,1]){
          const x=cx+side*carWidth*.27,v=cy+carWidth*.119,s=carWidth*(.38+.06*Math.sin(clock*48));
          poly('#506bff88',x-s*.23,v,x+side*s*.16,v+s*1.27,x+s*.23,v);
          poly('#18dcffd9',x-s*.14,v,x+side*s*.11,v+s,x+s*.14,v);
          poly('#cbfaff',x-s*.085,v,x+side*s*.07,v+s*.68,x+s*.085,v);
        }
        for(let i=0;i<18;i++){
          const q=((clock*1.8+i*.316)%1),r=q+.105,side=(i%2?1:-1);
          strip(q,r,side*(.8+i*.04),side*(.804+i*.04),'#fff9');
        }
      }
      driver.style.transform='translate3d('+cx+'px,'+(cy+(reduced?0:Math.sin(clock*19)*.8))+'px,0) translate(-50%,-50%) rotate('+tilt+'deg)';
      objects();
      for(const b of bits){
        c.globalAlpha=Math.max(0,1-b.age/b.life);
        oval(b.x,b.y,unit*.005,unit*.005,b.color);
      }
      c.globalAlpha=1;
    }
    function frame(now){
      if(dead)return;
      if(!paused&&!ctx.suspended){
        const dt=prev?Math.min(.055,(now-prev)/1000):0;prev=now;
        tick(dt);if(dead||phase==='done')return;
        draw()
      }else prev=0;
      raf=requestAnimationFrame(frame);
    }
    const steering=e=>{
      if(phase==='done'||dead||paused||ctx.suspended)return;
      const rect=game.getBoundingClientRect(),px=e.clientX-rect.left;
      steer=clamp((px-bend(HIT))/(half(HIT)*.664),-1,1);
      firstDrag=true;
    };
    on(game,'pointerdown',e=>{
      if(e.button!==0||drag!==null||paused||ctx.suspended||e.target.closest('button'))return;
      drag=e.pointerId;game.setPointerCapture?.(drag);steering(e);
    });
    on(game,'pointermove',e=>{if(drag===e.pointerId)steering(e)});
    function release(e){if(drag===e.pointerId){drag=null;steer=Math.round(steer)}}
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(game,ev,release);
    on(game,'click',e=>{
      const b=e.target.closest('[data-dr]');if(!b||ctx.suspended)return;
      switch(b.dataset.dr){
        case 'pause':pauseGame(true);break;
        case 'resume':pauseGame(false);break;
        case 'listen':if(!paused)voice(true);break;
        case 'hint':if(!paused)hint();break;
      }
    });
    on(document,'keydown',e=>{
      if(dead||ctx.suspended||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('input,select,textarea,dialog,[contenteditable="true"]'))return;
      const k=e.key.toLowerCase();
      if(!['arrowleft','arrowright','a','d','p','r','h'].includes(k))return;
      e.preventDefault();if(e.repeat)return;
      if(k==='p'){pauseGame(!paused);return}
      if(paused)return;
      if(k==='r'){voice(true);return}
      if(k==='h'){hint();return}
      drag=null;firstDrag=true;steer=clamp(Math.round(steer)+(k==='a'||k==='arrowleft'?-1:1),-1,1);
    });
    on(document,'visibilitychange',()=>{prev=0;drag=null});
    const observer=new ResizeObserver(resize);observer.observe(game);
    ctx.onCleanup(()=>{
      dead=true;epoch++;ctx.stopVoice();cancelAnimationFrame(raf);observer.disconnect();events.forEach(off=>off());
      if(paused)mix?.pause?.(false)
    });
    resize();begin();raf=requestAnimationFrame(frame);
  };
})();
