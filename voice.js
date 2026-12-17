/* Original sing-along and read-aloud activities. Microphone access is opt-in. */
(() => {
  'use strict';
  const games = window.Games = window.Games || {};
  let micOwner = null;
  const glyph = (shape, cls='') => `<svg class="iv-icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shape}</svg>`;
  const icons = {
    listen:glyph('<path d="M3 9v6h4l5 4V5L7 9H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>'),
    input:glyph('<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/>'),
    stop:glyph('<rect x="5" y="5" width="14" height="14" fill="currentColor" rx="2"/>'),
    play:glyph('<path d="M6 4v16l13-8Z" fill="currentColor"/>'),
    tick:glyph('<path d="m4 12 5 5L20 6"/>'),
    review:glyph('<path d="M3 6v6h6M4 11a8 8 0 1 1 1 6"/>'),
    mask:glyph('<path d="M4 4l16 16M3 12q2-4 5-5m4-2q6 0 10 7l-2 3M3 12q6 10 14 5"/>'),
    beat:glyph('<path d="M10 18V6l10-3v12M10 10l10-3"/><ellipse cx="7" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/>'),
    discard:glyph('<path d="M4 7h16M7 7l1 14h8l1-14M10 4h4M11 11v6m3-6v6"/>')
  };
  const draw = (bounds,body,cls) => `<svg class="iv-art ${cls}" viewBox="0 0 ${bounds}" aria-hidden="true" focusable="false">${body}</svg>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const singer = draw('192 204',`
    <ellipse cx="96" cy="192" rx="69" ry="10" fill="#2f227b" opacity=".33"/>
    <rect x="87" y="129" width="18" height="54" rx="8" fill="#ffc13d" stroke="#bf6a56" stroke-width="4"/>
    <path d="M38 188Q38 174 57 174H135Q154 174 154 188Z" fill="#e78c55" stroke="#9b4f64" stroke-width="4"/>
    <rect x="39" y="173" width="114" height="11" rx="6" fill="#fff290"/>
    <path d="M31 75v20q0 55 65 55t65-55V75" fill="none" stroke="#aa5478" stroke-width="18" stroke-linecap="round"/>
    <path d="M31 71v20q0 55 65 55t65-55V71" fill="none" stroke="#ffd34f" stroke-width="13" stroke-linecap="round"/>
    <rect x="44" y="7" width="104" height="126" rx="50" fill="#f5816a" stroke="#934366" stroke-width="4"/>
    <rect x="44" y="4" width="104" height="117" rx="50" fill="#ffe672"/>
    <path d="M59 44Q70 10 111 19" stroke="#fffcce" stroke-width="9" stroke-linecap="round" fill="none"/>
    ${repeat(3,i=>`<path d="M${48-i} ${44+i*14}H${68+3*i}M${144+i} ${44+i*14}H${124-3*i}" stroke="#a55b63" stroke-width="6" stroke-linecap="round"/>`)}
    <ellipse cx="81" cy="84" rx="4" ry="6" fill="#40275b"/><ellipse cx="111" cy="84" rx="4" ry="6" fill="#40275b"/>
    <ellipse cx="68" cy="91" rx="7" ry="4" fill="#ff9268"/><ellipse cx="124" cy="91" rx="7" ry="4" fill="#ff9268"/>
    <g class="iv-mouth"><ellipse cx="96" cy="97" rx="8" ry="6" fill="#632d56"/><ellipse cx="96" cy="100" rx="5" ry="3" fill="#ff8597"/></g>
    ${[31,161].map(x=>`<circle cx="${x}" cy="77" r="14" fill="#fff290" stroke="#be5a72" stroke-width="4"/><circle cx="${x}" cy="77" r="6" fill="#f9b23b"/>`).join('')}`,'iv-singer');
  const studio = draw('240 190',`
    <ellipse cx="120" cy="176" rx="101" ry="10" fill="#0d638c" opacity=".19"/>
    <path d="M193 64L84 13" stroke="#3b6490" stroke-width="7" stroke-linecap="round"/>
    <circle cx="83" cy="13" r="9" fill="#ff875b"/>
    <path d="M56 83Q56 43 83 43H157Q184 43 184 83" fill="none" stroke="#275173" stroke-width="13" stroke-linecap="round"/>
    <rect x="32" y="149" width="30" height="30" rx="6" fill="#305783"/><rect x="178" y="149" width="30" height="30" rx="6" fill="#305783"/>
    <rect x="11" y="65" width="218" height="106" rx="22" fill="#147c92" stroke="#235678" stroke-width="5"/>
    <rect x="10" y="59" width="220" height="103" rx="23" fill="#47d8bd" stroke="#235678" stroke-width="5"/>
    <path d="M25 85Q25 73 38 73h25" stroke="#bafbe3" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="68" cy="116" r="39" fill="#297a8e"/>
    <g class="iv-diaphragm">
    <circle cx="68" cy="113" r="35" fill="#fff0be" stroke="#275173" stroke-width="4"/>
    ${repeat(5,i=>`<path d="M${45+Math.abs(i-2)*4} ${97+8*i}h${46-Math.abs(i-2)*8}" stroke="#397193" stroke-linecap="round" stroke-width="4"/>`)}
    </g><rect x="119" y="80" width="91" height="36" rx="8" fill="#24597a"/>
    ${repeat(12,i=>`<path d="M${126+7*i} 89v${i%3?7:13}" stroke="#a0f2f5" stroke-width="2"/>`)}
    <path class="iv-pointer" d="M135 85v26" stroke="#ff9661" stroke-width="4"/>
    ${[137,190].map(x=>`<circle cx="${x}" cy="136" r="15" fill="#28798f"/><circle cx="${x}" cy="134" r="13" fill="#ffbd57" stroke="#275173" stroke-width="3"/><path d="M${x} 125v8" stroke="#f47734" stroke-width="4" stroke-linecap="round"/>`).join('')}`,'iv-radio');

  function tone(bytes,rate) {
    // Peak-normalized autocorrelation. Ignore quiet and non-periodic input.
    const count=900, step=Math.max(2, Math.floor(rate/1050)), end=Math.min(bytes.length-count-2, Math.ceil(rate/78));
    let best=.68, lag=0, prev=0, rising=false;
    for(let p=step; p<=end; p+=2) {
      let xx=0, yy=0, xy=0;
      for(let j=0;j<count;j+=3) {
        const a=bytes[j]-128, b=bytes[j+p]-128;
        xx+=a*a; yy+=b*b; xy+=a*b;
      }
      const corr=xy/Math.sqrt(xx*yy||1);
      if(corr<0) rising=true;
      if(rising && corr>best){best=corr;lag=p}
      if(lag && prev-corr>.03) break;
      prev=corr;
    }
    return lag ? Math.round(rate/lag) : 0;
  }
  function closeTracks(stream) {stream?.getTracks().forEach(track=>track.stop())}
  function start(ctx, isSong) {
    const {root,esc,words,rounds}=ctx;
    const q=sel=>root.querySelector(sel), each=sel=>[...root.querySelectorAll(sel)];
    const control=name=>q(`[data-iv="${name}"]`);
    let current=null, closed=false, n=0, deck=words.slice(), bpm=90;
    const active=s=>!closed&&current===s&&!s.scored;
    const update=(s,msg)=>{if(active(s))q('.iv-note').textContent=msg};
    const defaultNote=isSong?'可直接朗读或跟拍。开麦时仅在本机显示音量与估算音高，不录音。':'可直接跟读。录音只在本机临时保存，换题或退出即清除。';
    function playEnd(s) {
      const player=s.player;
      if(!player) return;
      player.onended=player.onerror=null;player.pause();player.removeAttribute('src');player.load();s.player=null;
      if(active(s)) sync(s);
    }
    function forgetClip(s) {
      playEnd(s);
      if(s.clip) URL.revokeObjectURL(s.clip);
      s.clip=null;
      if(active(s)) sync(s);
    }
    function stopAudio(s){
      playEnd(s);
      ctx.stopVoice();
    }
    function disposeInput(session) {
      if(!session || session.disposed) return;
      session.disposed=true;
      clearTimeout(session.timeout);
      if(session.frame) cancelAnimationFrame(session.frame);
      try {session.source?.disconnect()} catch {}
      try {session.analyser?.disconnect()} catch {}
      try {session.context?.close().catch(()=>{})} catch {}
      closeTracks(session.stream);
      if(!session.pending && micOwner===session) micOwner=null;
    }
    function release(s,save=false) {
      const m=s.mic;
      if(!m) return;
      const take=save && m.recorder && m.recorder.state!=='inactive';
      if(take) {
        m.phase='saving';
        try {m.recorder.stop()} catch {release(s);return}
        disposeInput(m);
        if(active(s)) sync(s);
        return;
      }
      s.mic=null;
      if(m.recorder){
        m.recorder.onstop=m.recorder.onerror=m.recorder.ondataavailable=null;
        if(m.recorder.state!=='inactive') try{m.recorder.stop()}catch{}
      }
      disposeInput(m);
      if(active(s))sync(s);
    }
    function clear(s) {
      if(!s)return;
      release(s);forgetClip(s);stopAudio(s);
    }
    function sync(s) {
      if(!active(s)) return;
      const m=s.mic, busy=!!m;
      const phase=m?.phase, live=phase==='live';
      const button=control('mic');
      button.innerHTML=(busy?icons.stop:icons.input)+(phase==='waiting'?'取消请求':phase==='saving'?'处理中…':live?(isSong?'停止收音':'完成录音'):(isSong?'打开麦克风':s.clip?'重新录音':'开始录音'));
      button.disabled=phase==='saving';
      button.classList.toggle('iv-hot',busy);
      control('sample').disabled=busy;
      q('.iv-game').classList.toggle('iv-live',live);
      q('.iv-game').classList.toggle('iv-playing',!!s.player);
      if(!live){
        q('.iv-game').style.setProperty('--energy','0');
        q('.iv-readout').textContent=isSong?'跟拍模式':s.clip?'录音就绪':'跟读模式';
        each('.iv-wave i').forEach(b=>b.style.removeProperty('transform'));
      }
      if(!isSong) {
        control('play').disabled=!s.clip||busy;
        control('play').innerHTML=s.player?icons.stop+'停止播放':icons.play+'我的录音';
        control('delete').hidden=!s.clip||busy;
        control('abort').hidden=phase!=='live';
      }
    }
    function visualise(s,m) {
      const analyser=m.analyser, bytes=new Uint8Array(2048), bands=new Uint8Array(1024);
      const canvas=q('.iv-game'), meters=each('.iv-wave i'), readout=q('.iv-readout');
      let last=0, nextPitch=0, hz=0;
      function cycle(stamp){
        if(!active(s)||s.mic!==m||m.phase!=='live')return;
        m.frame=requestAnimationFrame(cycle);
        if(stamp-last<45)return;
        last=stamp;
        const remaining=Math.max(0,Math.ceil((m.until-performance.now())/1000));
        let amplitude=0;
        if(analyser) {
          analyser.getByteTimeDomainData(bytes);
          analyser.getByteFrequencyData(bands);
          let power=0;
          for(let i=0;i<bytes.length;i+=2) power+=((bytes[i]-128)/128)**2;
          const rms=Math.sqrt(power/(bytes.length/2));
          amplitude=Math.min(1,rms*5);
          if(isSong&&stamp>nextPitch) {
            hz=rms>.016?tone(bytes,m.context.sampleRate):0;
            nextPitch=stamp+180;
          }
          meters.forEach((bar,i)=>{
            const bin=Math.floor(2+Math.pow(Math.abs(i-12),1.9)*1.5);
            bar.style.transform=`scaleY(${.07+.93*bands[bin]/255})`;
          });
          canvas.style.setProperty('--energy',String(amplitude));
        }
        readout.textContent=isSong?`音量 ${Math.round(amplitude*100)}% · ${hz?hz+' Hz':'音高 —'} · ${remaining}s`:`录音中 · 剩余 ${remaining}s`;
      }
      m.frame=requestAnimationFrame(cycle);
    }
    async function listen(s) {
      if(s.mic) {
        const wasLive=s.mic.phase==='live';
        release(s,!isSong&&wasLive);
        update(s,wasLive?(isSong?'收音已停止。可继续跟拍，或请老师评分。':'正在准备录音…'):'已取消。可直接朗读，浏览器的麦克风提示可关闭。');
        return;
      }
      if(micOwner){update(s,'上一次麦克风请求尚未结束。请先关闭浏览器提示，或直接朗读。');return}
      if(!navigator.mediaDevices?.getUserMedia || (!isSong&&!window.MediaRecorder)){
        update(s,'当前浏览器无法使用麦克风功能。请直接朗读，由同学或老师评分。');return;
      }
      stopAudio(s);
      const m={pending:true,phase:'waiting'};
      s.mic=m;micOwner=m;
      sync(s);
      update(s,'请在浏览器中允许使用麦克风，或取消后直接朗读。');
      try {
        const AudioEngine=window.AudioContext||window.webkitAudioContext;
        if(AudioEngine) {
          try {
            m.context=new AudioEngine();
            m.context.resume().catch(()=>{});
          }catch{}
        }
        if(isSong&&!m.context)throw Error('Web Audio unavailable');
        const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
        m.pending=false;
        if(!active(s)||s.mic!==m||m.disposed){
          closeTracks(stream); if(micOwner===m)micOwner=null;return;
        }
        m.stream=stream;
        if(m.context) {
          m.source=m.context.createMediaStreamSource(stream);
          m.analyser=m.context.createAnalyser();
          m.analyser.fftSize=2048;m.analyser.smoothingTimeConstant=.6;
          m.source.connect(m.analyser);
        }
        if(!isSong){
          const parts=[], rec=m.recorder=new MediaRecorder(stream);
          rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
          rec.onerror=()=>{
            if(!active(s)||s.mic!==m)return;
            release(s);update(s,'录音中断，请重新尝试或直接朗读。');
          };
          rec.onstop=()=>{
            if(!active(s)||s.mic!==m)return;
            s.mic=null;disposeInput(m);
            try {
              if(!parts.length)throw Error('Empty recording');
              const url=URL.createObjectURL(new Blob(parts,{type:rec.mimeType||parts[0].type}));
              forgetClip(s);s.clip=url;
              update(s,'录音已保留在本机。可以回放自己的声音，再听示范作比较。');
            }catch{update(s,'这次没有可回放的声音。请重新录音或直接朗读。')}
            sync(s);
          };
          rec.start();
        }
        const limit=isSong?30:20;
        m.phase='live';m.until=performance.now()+limit*1000;
        sync(s);visualise(s,m);
        update(s,isSong?'跟着节拍唱出单词，试试高低音！音量和音高只控制动画。':'正在本机录音，最长 20 秒。完成后可回放比较。');
        m.timeout=setTimeout(()=>{
          if(active(s)&&s.mic===m) {
            release(s,!isSong); if(isSong)update(s,'本轮收音结束。可再次开麦，或请老师评分。');
          }
        },limit*1000);
        stream.getAudioTracks().forEach(track=>track.addEventListener('ended',()=>{
          if(active(s)&&s.mic===m&&m.phase==='live'){
            release(s);update(s,'麦克风连接已断开。仍可直接朗读和评分。');
          }
        },{once:true}));
      } catch {
        m.pending=false;
        if(micOwner===m)micOwner=null;
        if(active(s)&&s.mic===m) {
          release(s);update(s,'麦克风暂不可用或未获授权。可直接朗读，由同学或老师评分。');
        }else disposeInput(m);
      }
    }
    function replay(s) {
      if(s.player) {playEnd(s);return}
      if(!s.clip||s.mic) return;
      stopAudio(s);
      try {
        const a=new Audio(s.clip);s.player=a;
        const error=()=>{
          if(!active(s)||s.player!==a)return;
          playEnd(s);update(s,'无法播放这段录音，请重新录制或直接跟读。');
        };
        a.onended=()=>{if(active(s)&&s.player===a)playEnd(s)};
        a.onerror=error;sync(s);a.play().catch(error);
      }catch{playEnd(s);update(s,'当前浏览器无法回放录音，请直接跟读。')}
    }
    function next() {
      const w=deck[n%deck.length], text=isSong?w.en:(w.sentence||`Can you spell “${w.en}”?`),zh=isSong?w.zh:(w.cn||`关键词 · ${w.zh}`);
      const s=current={w,text,scored:false,masked:false,clip:null,player:null,mic:null};
      const btn=(id,label,cls='')=>`<button class="iv-btn ${cls}" data-iv="${id}">${label}</button>`;
      root.innerHTML=`<section class="iv-game ${isSong?'iv-song':'iv-studio'}">
       <div class="iv-top"><b>第 ${n+1} / ${rounds} 题</b><span>${isSong?'跟着拍子读出单词':'听一听例句，试着自己说一遍'}</span></div>
       <div class="iv-stage"><div class="iv-star">${isSong?singer:studio}</div><div class="iv-wave">${repeat(25,i=>`<i style="--k:${i}"></i>`)}</div><span class="iv-readout"></span></div>
       <div class="iv-card"><h2 lang="en">${esc(text)}</h2><p>${esc(zh)}</p>
       <div class="iv-flex">${btn('sample',icons.listen+'听示范')+btn('mic','')+
       (isSong?btn('bpm',icons.beat+bpm+' BPM'):btn('play','')+btn('mask',icons.mask+'遮住单词')+btn('abort','放弃录音')+btn('delete',icons.discard+'删除录音'))}</div>
       <div class="iv-note" role="status">${defaultNote}</div></div>
       <div class="iv-flex">${btn('again',icons.review+'再练练','iv-later')+btn('right',icons.tick+'读对了','iv-correct')}</div></section>`;
      q('.iv-game').style.setProperty('--bpm',(60/bpm)+'s');sync(s);s.demonstrated=true;ctx.prompt(!isSong&&!w.sentence?w.en:s.text)
    }
    const click=e=>{
      const b=e.target.closest('[data-iv]'),s=current;if(!b||b.disabled||!active(s))return;
      switch(b.dataset.iv){
        case 'mic':listen(s);break;
        case 'sample':stopAudio(s);s.demonstrated=true;ctx.say(s.text);break;
        case 'bpm':bpm=bpm===120?60:bpm+30;b.innerHTML=icons.beat+bpm+' BPM';q('.iv-game').style.setProperty('--bpm',60/bpm+'s');break;
        case 'play':replay(s);break;
        case 'mask':s.masked=!s.masked;q('.iv-card h2').textContent=s.masked?s.text.replace(/[a-zA-Z]+/g,(v,i)=>i%2===0||v.toLowerCase()===s.w.en.toLowerCase()?'____':v).replace(/^([^_]+)$/,'____'):s.text;b.innerHTML=icons.mask+(s.masked?'显示例句':'遮住单词');break;
        case 'delete':forgetClip(s);update(s,'本次录音已删除。');break;
        case 'abort':release(s);update(s,'已放弃本次录音。');break;
        case 'right':case 'again':
          s.scored=true;clear(s);ctx.answer(b.dataset.iv==='right',s.w);n++;q('.iv-game').classList.add('iv-fade');
          ctx.later(()=>{if(n>=rounds)ctx.finish('朗读练习完成，成绩由师生评定');else next()},380);break
      }
    };
    root.addEventListener('click',click);
    ctx.onCleanup(()=>{closed=true;clear(current);root.removeEventListener('click',click)});
    next();
  }
  games.mic=ctx=>start(ctx,true);
  games.speak=ctx=>start(ctx,false);
})();

