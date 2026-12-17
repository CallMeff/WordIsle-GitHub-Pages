/* Original score and sound effects for Word Isle. No audio files or network calls. */
(() => {
  'use strict';
  const Audio = window.AudioContext || window.webkitAudioContext;
  const hz = midi => 440 * 2 ** ((midi - 69) / 12);
  const volume = n => Number.isFinite(+n) ? Math.max(0, Math.min(1, +n)) : 0;
  const quiet = .0001;
  let ac, out, noise, music, effects, timer = null;
  let track = null, beatIndex = 0, nextAt = 0, paused = false, speaking = false;
  let musicLevel = .45, effectLevel = .75;

  // Voicings: low bass note followed by the notes of a close upper chord.
  const harmony = {
    C: [36,55,60,64], C9:[36,55,62,64], F:[41,57,60,65], F7:[41,57,60,64],
    G:[43,55,59,62], G6:[43,55,59,64], Am:[45,57,60,64], Dm:[38,53,57,62],
    D:[38,54,57,62], Em:[40,55,59,64], Bm:[47,54,59,62], A:[45,57,61,64],
    Bb:[46,58,62,65], Eb:[39,55,58,63], Cm:[36,55,60,63], Gm:[43,55,58,62]
  };
  // Each motif uses pairs of sixteenth-note onset and MIDI pitch. A second pass
  // leaves space between phrases so that the score does not compete with speech.
  const scores = {
    dance: {
      bpm:120, chords:'C9 Am F7 G C Am Dm G'.split(' '),
      lead:[[2,76,5,79,10,81,14,79],[3,76,8,72,11,76],[2,77,5,81,10,79,14,76],[4,74,7,71,10,74],
            [2,76,5,79,8,84,14,83],[3,81,6,76,12,72],[2,74,5,77,10,81],[0,79,6,74,11,71,14,74]],
      kick:[0,4,8,12], snare:[4,12], hats:[2,6,10,14], bass:[0,3,7,10,14], comp:[2,6,11,14]
    },
    sprint: {
      bpm:132, chords:'D A Bm G D Em G A'.split(' '),
      lead:[[0,74,3,78,6,81,12,78],[2,76,6,73,9,76],[0,78,3,81,6,83,12,81],[2,79,8,74,11,71],
            [0,74,3,78,6,81,9,86,14,81],[2,83,6,79,12,76],[0,79,3,83,9,81,12,79],[2,76,6,73,12,69]],
      kick:[0,6,8,11], snare:[4,12], hats:[0,2,6,8,10,14], bass:[0,3,6,8,11,14], comp:[0,6,10]
    },
    lagoon: {
      bpm:92, chords:'Bb Gm Eb F Bb Dm Cm F'.split(' '),
      lead:[[0,74,6,77,11,72],[3,70,10,74],[0,75,6,79],[2,77,8,72,14,69],
            [0,70,6,74,11,77],[4,81,10,77],[0,75,6,72,11,70],[2,69,10,72]],
      kick:[0,10], snare:[4,12], hats:[2,6,14], bass:[0,10], comp:[3,8,14]
    },
    voyage: {
      bpm:110, chords:'G D Em C G Bm Am D'.split(' '),
      lead:[[0,71,5,74,8,79,14,76],[2,74,8,69,12,74],[0,76,5,79,8,83,14,79],[3,76,10,72],
            [0,71,5,74,8,79,14,81],[2,83,6,78,12,74],[0,72,5,76,8,81,14,76],[3,74,8,69,12,66]],
      kick:[0,6,10], snare:[4,12], hats:[2,6,10,14], bass:[0,6,10], comp:[2,7,12]
    }
  };
  const arrangements = new Map([
    ['beat','dance'], ['duel','dance'], ['race','sprint'], ['quick','sprint'],
    ['chase','sprint'], ['verbs','sprint'], ['board','lagoon'], ['bingo','lagoon'],
    ['castle','voyage'], ['meteor','voyage'], ['buzz','voyage'], ['hatch','lagoon']
  ]);

  function init() {
    if (ac && ac.state !== 'closed') return true;
    if (!Audio) return false;
    try {
      ac = new Audio();
      out = ac.createGain();
      out.gain.value = .9;
      out.connect(ac.destination);
      // A reusable, deterministic noise grain for soft shakers and brush snares.
      noise = ac.createBuffer(1, Math.ceil(ac.sampleRate * .17), ac.sampleRate);
      const data = noise.getChannelData(0);
      let seed = 901;
      for (let i = 0; i < data.length; i++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        data[i] = seed / 2147483648 - 1;
      }
      ac.onstatechange = () => {
        if (ac.state === 'running') sync();
        else { silenceMusic(); retire(effects); effects = null; }
      };
      return true;
    } catch {
      try { ac?.close?.()?.catch?.(() => {}); } catch {}
      ac = null;
      return false;
    }
  }
  function unlock() {
    if (!init()) return false;
    if (ac.state && ac.state !== 'running') {
      try { ac.resume().then(sync).catch(() => {}); } catch {}
    }
    return true;
  }
  function group(level) {
    const bus = ac.createGain();
    bus.gain.value = level;
    bus.connect(out);
    return {bus, voices:new Set(), retired:false};
  }
  function fade(g, value, tau) {
    if (!g || g.retired) return;
    // Sequential setTargetAtTime events start from the instantaneous value of
    // the previous curve, including rapid changes of the classroom sliders.
    g.bus.gain.setTargetAtTime(value, ac.currentTime, tau);
  }
  function retire(g) {
    if (!g || g.retired) return;
    const end = ac.currentTime + .045;
    fade(g, 0, .007);
    g.retired = true;
    for (const v of g.voices) {
      try { v.stop(Math.min(end, v.endTime)); } catch {}
    }
    if (!g.voices.size || ac.state === 'closed' || ac.state === 'suspended') g.bus.disconnect();
  }

  // One short-lived oscillator or filtered noise grain. Every source has a
  // scheduled stop and is disconnected on completion, including early exits.
  function voice(g, type, freq, t, length, peak, attack = .007, glide = 0) {
    if (!g || g.retired || g.voices.size > 72 || !Number.isFinite(freq)) return;
    const env = ac.createGain(), end = t + length;
    let v, filter;
    if (type === 'noise') {
      v = ac.createBufferSource();
      v.buffer = noise;
      filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = .72;
      v.connect(filter); filter.connect(env);
    } else {
      v = ac.createOscillator();
      v.type = type;
      v.frequency.setValueAtTime(freq, t);
      if (glide) v.frequency.exponentialRampToValueAtTime(glide, t + length * .65);
      v.connect(env);
    }
    env.gain.setValueAtTime(quiet, t);
    env.gain.linearRampToValueAtTime(peak, t + attack);
    env.gain.exponentialRampToValueAtTime(quiet, end);
    env.connect(g.bus);
    g.voices.add(v);
    v.endTime = end + .008;
    v.onended = () => {
      g.voices.delete(v);
      v.disconnect(); filter?.disconnect(); env.disconnect();
      if (g.retired && !g.voices.size) g.bus.disconnect();
    };
    v.start(t); v.stop(v.endTime);
  }
  function bell(g, pitch, at, len, peak) {
    const f = hz(pitch);
    voice(g,'sine',f,at,len,peak,.009);
    voice(g,'sine',f * 2.008,at,len * .43,peak * .23,.004);
    voice(g,'sine',f * 3.01,at,len * .21,peak * .08,.003);
  }
  function playStep(g, song, position, at, unit) {
    const bar = Math.floor(position / 16) % 8, step = position % 16;
    const soft = song === scores.lagoon, fast = song === scores.sprint;
    const second = position >= 128, chord = harmony[song.chords[bar]];
    const t = at + (soft && step % 4 === 2 ? unit * .22 : 0);
    if (song.kick.includes(step)) {
      voice(g,'sine',soft ? 114 : 151,t,soft ? .18 : .23,soft ? .13 : .21,.004,soft ? 61 : 49);
    }
    if (song.snare.includes(step)) {
      voice(g,'noise',soft ? 1560 : 2360,t,.115,soft ? .048 : .096,.003);
      voice(g,'triangle',soft ? 419 : 211,t,.09,.042,.003,soft ? 275 : 148);
    }
    if (song.hats.includes(step) || (!soft && bar % 4 === 3 && step === 15)) {
      voice(g,'noise',7250,t,step === 14 ? .1 : .055,step % 4 ? .036 : .022,.003);
    }
    if (song.bass.includes(step)) {
      const jump = step === 6 || step === 10 || step === 11;
      const bass = hz(chord[0] + (jump ? (fast ? 12 : 7) : 0));
      voice(g,'triangle',bass,t,unit * (soft ? 4.6 : 2.65),.13,.012);
      voice(g,'sine',bass*2,t,unit * 1.5,.047,.007);
    }
    if (song.comp.includes(step)) {
      const len = (soft ? 3.9 : fast ? 2.5 : 2.1) * unit;
      for (let j = 1; j < chord.length; j++) {
        voice(g,soft ? 'sine' : 'triangle',hz(chord[j]),t + j * .008,len,.044,.014);
      }
    }
    const phrase = song.lead[bar];
    for (let j=0; j<phrase.length; j+=2) {
      if (step !== phrase[j] || (second && bar % 2 === 1 && bar !== 7)) continue;
      const pitch = phrase[j+1] - (second && bar % 4 === 2 ? 12 : 0);
      if (fast) {
        voice(g,'triangle',hz(pitch),t,unit * 3.1,.067,.01);
        voice(g,'sine',hz(pitch + 12),t,.11,.016);
      } else bell(g,pitch,t,unit * (soft ? 4.4 : 3.3),soft ? .088 : .072);
    }
    if (bar === 7 && (step === 13 || step === 15) && !soft) {
      voice(g,'noise',1750,t,.075,.055,.003);
    }
  }
  const target = () => musicLevel * (speaking ? .15 : 1);
  function pump() {
    if (!music || !track || !ac || (ac.state && ac.state !== 'running')) return;
    const now = ac.currentTime, unit = 15 / track.bpm;
    if (nextAt < now) {
      // Keep phase after a busy rendering frame, never replay overdue notes.
      const late = Math.ceil((now - nextAt) / unit);
      beatIndex = (beatIndex + late) % 256;
      nextAt += late * unit;
    }
    while (nextAt < now + .155) {
      playStep(music, track, beatIndex, nextAt, unit);
      nextAt += unit;
      beatIndex = (beatIndex + 1) % 256;
    }
  }
  function silenceMusic() {
    if (timer !== null) clearInterval(timer);
    timer = null;
    retire(music); music = null;
  }
  function sync() {
    if (!track || paused || document.hidden || !musicLevel || !ac || (ac.state && ac.state !== 'running')) {
      silenceMusic(); return;
    }
    if (!music) {
      music = group(0);
      nextAt = ac.currentTime + .035;
      fade(music, target(), .05);
      pump();
      timer = setInterval(pump, 45);
    } else fade(music, target(), speaking ? .018 : .13);
  }
  function start(gameId) {
    silenceMusic();
    track = scores[arrangements.get(gameId)] || null;
    beatIndex = 0;
    if (track && musicLevel) unlock();
    sync();
  }
  function stop() {
    track = null;
    beatIndex = 0;
    speaking = false;
    retire(effects);effects=null;
    silenceMusic();
  }
  function pause(flag) { paused = !!flag; sync(); }
  function duck(flag) {
    speaking = !!flag;
    fade(music,target(),speaking ? .015 : .135);
  }
  function setMusic(n) {
    musicLevel = volume(n);
    if (track && musicLevel && !music) unlock();
    sync();
  }
  function setEffects(n) {
    effectLevel = volume(n);
    if (!effectLevel) { retire(effects); effects = null; }
    else fade(effects,effectLevel,.012);
  }
  function effect(fn) {
    if (!effectLevel || document.hidden || !unlock()) return;
    if (!effects) effects = group(effectLevel);
    fn(effects,ac.currentTime + .008);
  }
  function correct(streak=1) {
    effect((g,t) => {
      const chain = Math.max(1, Math.floor(Number(streak) || 1));
      const high = chain >= 3, bonus = chain % 5 === 0;
      const motif = bonus ? [76,79,83,86,91] : high ? [72,76,79,86] : chain === 2 ? [71,74,81] : [67,74,79];
      const dt = high ? .057 : .071;
      motif.forEach((p,i) => bell(g,p,t+dt*i,i+1 === motif.length ? .39 : .21,.118-i*.007));
      voice(g,'sine',340,t,.102,.082,.004,676);
      if (bonus) voice(g,'noise',6400,t+.16,.155,.042,.032);
    });
  }
  function wrong() {
    effect((g,t) => {
      voice(g,'sine',349,t,.18,.1,.012,311);
      voice(g,'sine',294,t+.102,.24,.09,.014,262);
    });
  }
  function finish() {
    effect((g,t) => {
      [65,69,72,77,76,79,84].forEach((p,i) => bell(g,p,t+[0,.092,.184,.3,.485,.575,.69][i],i<6?.32:.76,.11));
      [48,52,55,60].forEach((p,i)=>voice(g,'triangle',hz(p),t+.69+i*.011,.87,.064,.018));
      voice(g,'noise',6300,t+.69,.16,.042,.012);
    });
  }
  function tone(notes=[560,830], duration=.12) {
    const len = Math.min(1,Math.max(.035,Number(duration)||.12));
    effect((g,t)=>notes.slice(0,12).forEach((f,i)=>{
      if (+f > 0 && +f < 16000) voice(g,'sine',+f,t+i*len*.7,len+.09,.095,.008);
    }));
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { retire(effects); effects=null; }
    sync();
  });
  window.IsleMusic = Object.freeze({unlock,start,stop,duck,setMusic,setEffects,pause,correct,wrong,finish,tone,get voiceContext(){return ac}});
})();
