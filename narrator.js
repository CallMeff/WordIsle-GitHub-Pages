/* A single speaker for the whole classroom. Settle every request, including
   cancelled and never-started utterances, so a missing voice can't block play. */
(()=>{
 'use strict';
 const synth=window.speechSynthesis, music=window.IsleMusic;
 let current, player, voices=[], revision=0,prepared,previousEnd=-Infinity;
 function prepare(){
  // Called synchronously by Start. Keep the same output open for timed rounds.
  music.unlock();
  const context=music.voiceContext;
  if(!context||context.state==='closed'||(context===prepared&&context.state==='running'))return;
  try{
   const warmup=context.createBufferSource();
   warmup.buffer=context.createBuffer(1,Math.ceil(context.sampleRate*.14),context.sampleRate);
   warmup.connect(context.destination);
   warmup.onended=()=>warmup.disconnect();
   warmup.start();
   prepared=context
  }catch{}
 }
 function refresh(){
  try{voices=(synth?.getVoices()||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang))}
  catch{voices=[]}
 }
 refresh();synth?.addEventListener?.('voiceschanged',refresh);
 const quality=v=>/natural|neural|premium|enhanced/i.test(v.name);
 const packVoice={name:'内置美式配音',voiceURI:'isle-us',localService:true};
 const hasPack=()=>!!window.IsleVoicePack;
 const normalize=text=>text.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").trim().toLowerCase();
 function clipsFor(text){
  if(!hasPack())return [];
  const pack=window.IsleVoicePack,key=normalize(text);
  const lookup=k=>Object.hasOwn(pack,k)?pack[k]:null;
  if(lookup(key))return [lookup(key)];
  const pickup=key.match(/^ready for takeoff\? find the word "([^"]+)" and bring it aboard\.$/);
  const findCard=key.match(/^find the card that says "([^"]+)"\.$/);
  const cargo=key.match(/^first, find "([^"]+)"\. (?:then, bring me "([^"]+)"|next, find "([^"]+)"\. last, find "([^"]+)")\.$/);
  const order=key.match(/^i'd like (.+), please\.$/);
  const verb=key.match(/^(choose the (?:past tense|past participle|present participle) of) (.+)\.$/);
  const letter=key.match(/^(which word starts with the letter) ([a-z])\??$/);
  const classroom=key.match(/^(how do you spell|can you say|can you spell|write|please read) "([^"]+)"(\?| in your notebook\.| aloud\.)$/);
  const list=key.includes(', ')?key.split(', ').map(part=>part.replace(/\.$/,'')):[];
  const pieces=order?["i'd like",...order[1].split(/, | and /).flatMap((item,i)=>i===0?[item]:['and',item]),'please.']:
    verb?[verb[1],verb[2]]:letter?[letter[1],letter[2]]:classroom?[classroom[1],classroom[2],...(classroom[3]==='?'?[]:[classroom[3].trim()])]:pickup?['ready for takeoff?','first, find',pickup[1]]:findCard?['first, find',findCard[1]]:
    cargo?(cargo[2]?['first, find',cargo[1],'then, bring me',cargo[2]]:
      ['first, find',cargo[1],'next, find',cargo[3],'last, find',cargo[4]]):list;
  const clips=pieces.map(lookup);
  return clips.every(Boolean)?clips:[];
 }
 function playWithContext(clips,prefs,context){
  return new Promise(resolve=>{
   const req=current={};
   let source,timeout,watchdog;
   const show=status=>document.dispatchEvent(new CustomEvent('isle-voice',{detail:{status,voice:packVoice.name}}));
   req.end=(ok,status)=>{
    if(current!==req)return;
    current=null;clearTimeout(timeout);clearTimeout(watchdog);
    if(source){
     source.onended=null;
     try{source.stop()}catch{}
     source.disconnect()
    }
    music.duck(false);if(status)show(status);resolve(ok)
   };
   const fail=()=>req.end(false);
   async function play(){
    try{
     if(context.state!=='running'){
      timeout=setTimeout(fail,1050);
      await context.resume();
      if(current!==req)return;
      if(context.state!=='running'){fail();return}
      clearTimeout(timeout)
     }
     timeout=setTimeout(fail,3000);
     const buffers=await Promise.all(clips.map(clip=>context.decodeAudioData(Uint8Array.from(atob(clip),ch=>ch.charCodeAt(0)).buffer)));
     if(current!==req)return;
     clearTimeout(timeout);
     const rate=prefs.rate||1;
     let index=0;
     const start=context.currentTime;
     // Leave a short lead-in after idle time so the first consonant isn't clipped.
     const lead=performance.now()-previousEnd>2500 ? .17 : .035;
     function next(){
      if(current!==req)return;
      try{
       if(source){source.disconnect();source=null}
       if(index===buffers.length){previousEnd=performance.now();req.end(true,'done');return}
       source=context.createBufferSource();
       source.buffer=buffers[index++];
       source.playbackRate.value=rate;
       source.connect(context.destination);
       source.onended=next;
       source.start(index===1?start+lead:0)
      }catch{fail()}
     }
     timeout=setTimeout(fail,3000+1000*buffers.reduce((total,buffer)=>total+buffer.duration/rate,0));
     watchdog=setTimeout(()=>{if(current===req&&context.currentTime-start<.05)fail()},850);
     music.duck(true);next();if(current===req)show('speaking')
    }catch{fail()}
   }
   play()
  })
 }
 async function playPack(clips,prefs,systemFallback){
  const token=revision,context=music.voiceContext;
  if(context&&context.state!=='closed'){
   const spoken=await playWithContext(clips,prefs,context);
   if(spoken||revision!==token||document.hidden)return spoken
  }
  const heard=await playClips(clips,prefs).catch(()=>false);
  if(heard||revision!==token||document.hidden)return heard;
  // A suspended output can finish resuming while the media element is being
  // prepared. Retry once on that output before reporting a playback failure.
  if(music.voiceContext?.state==='running'){
   const retried=await playWithContext(clips,prefs,music.voiceContext);
   if(retried||revision!==token||document.hidden)return retried
  }
  if(systemFallback&&available().length)return speakSystem(systemFallback,prefs,false);
  document.dispatchEvent(new CustomEvent('isle-voice',{detail:{status:'missing'}}));
  return false
 }
 function playClips(clips,prefs){
  return new Promise(resolve=>{
   player??=new Audio();
   const req=current={};
   let timeout,index=0;
   function show(status){document.dispatchEvent(new CustomEvent('isle-voice',{detail:{status,voice:packVoice.name}}))}
   req.end=(ok,status)=>{
    if(current!==req)return;
    current=null;clearTimeout(timeout);player.onended=player.onerror=player.onplaying=null;
    player.pause();
    music.duck(false);show(status);resolve(ok)
   };
   const failed=()=>req.end(false,'cancel');
   function next(){
    if(current!==req)return;
    if(index===clips.length){req.end(true,'done');return}
    clearTimeout(timeout);
    timeout=setTimeout(failed,18000);
    player.src='data:audio/mpeg;base64,'+clips[index++];
    player.playbackRate=prefs.rate||1;
    player.play().catch(failed)
   }
   player.onplaying=()=>{if(current===req&&index===1)show('speaking')};
   player.onended=next;player.onerror=failed;
   music.duck(true);show('loading');next()
  })
 }
 function available(){
  refresh();
  const score=v=>(quality(v)?10:0)+(/aria|jenny|samantha|ava|google us english|allison|serena/i.test(v.name)?2:0)+(v.localService?1:0);
  return voices.filter(v=>/^en[-_]US(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>score(b)-score(a));
 }
 function preferred(prefs){
  const list=available();
  return list.find(v=>v.voiceURI===prefs?.voiceURI)||list[0];
 }
 function stop(){
  revision++;
  if(!current)return;
  const req=current;
  req.end(false,'cancel');
  if(req.utterance)try{synth.cancel()}catch{}
 }
 async function speak(text,prefs,manual=false){
  text=String(text||'').trim();
  if(!text||(!manual&&!prefs.autoRead)||document.hidden)return false;
  stop();
  const clips=clipsFor(text),token=revision;
  const explicitSystemVoice=available().some(v=>v.voiceURI===prefs.voiceURI);
  if(clips.length&&!explicitSystemVoice)return playPack(clips,prefs,text);
  const spoken=await speakSystem(text,prefs,clips.length>0);
  if(!spoken&&clips.length&&token===revision&&!document.hidden){
   return playPack(clips,prefs)
  }
  return spoken
 }
 function speakSystem(text,prefs,hasFallback){
  let chosen;
  function show(status){
   document.dispatchEvent(new CustomEvent('isle-voice',{detail:{status,voice:chosen?.name||''}}))
  }
  if(!synth||!window.SpeechSynthesisUtterance){show('missing');return Promise.resolve(false)}
  return new Promise(resolve=>{
   const req=current={};let startTimer,finishTimer,startedAt;
   req.end=(ok,why)=>{
    if(current!==req)return;
    current=null;clearTimeout(startTimer);clearTimeout(finishTimer);
    music.duck(false);if(why!=='missing'||!hasFallback)show(why);resolve(ok)
   };
   const failed=()=>{if(current===req){req.end(false,'missing');try{synth.cancel()}catch{}}};
   try{
    refresh();
    const u=req.utterance=new SpeechSynthesisUtterance(text);
    const voice=chosen=preferred(prefs);
    if(voice)u.voice=voice;
    else {req.end(false,'missing');return}
    u.lang=voice?.lang||'en-US';u.rate=prefs.rate;u.volume=1;u.pitch=1;
    u.onstart=()=>{
     if(req!==current)return;
     startedAt=performance.now();clearTimeout(startTimer);show('speaking');
     finishTimer=setTimeout(failed,Math.max(5000,Math.ceil(170*text.length/prefs.rate)+2400))
    };
    u.onerror=failed;
    // A voice provider sometimes signals "end" without speaking anything.
    u.onend=()=>{
     if(startedAt==null||performance.now()-startedAt<75){failed();return}
     req.end(true,'done')
    };
    startTimer=setTimeout(failed,3500);
    if(synth.paused)synth.resume();
    music.duck(true);show('loading');synth.speak(u)
   }catch{failed()}
  })
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.IsleVoice={speak,stop,prepare,available,quality,packVoice,hasPack,get active(){return !!current},get voice(){return preferred()?.name||''}};
})();

