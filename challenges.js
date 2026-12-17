(() => {
 'use strict';
 const clues=window.IsleClues;
 const fold=t=>t.toLowerCase();
 const alphabet=[...'abcdefghijklmnopqrstuvwxyz'];
 function create(ctx){
  const known=new Set([...Object.keys(clues),...ctx.words.map(w=>fold(w.en))]);
  return (word,turn=0,count=4)=>{
   const lower=fold(word.en), info=clues[lower], e=ctx.esc;
   const expr=word.en.replace(/[^a-z -]/gi,c=>'\\'+c);
   let hits=0, sentence='';
   if(/^[\x20-\x7e\u2018\u2019]+$/.test(word.sentence||'')&&!word.sentence.includes('___')){
    const example=word.sentence.replace(new RegExp('(^|[^a-z])('+expr+')(?=[^a-z]|$)','gi'),(_,lead)=>{hits++;return lead+'___'});
    if(hits===1&&example.replace('___','').trim().length>=8)sentence=example;
   }
   sentence=(ctx.curriculum&&word.gap)||(ctx.custom&&sentence)||info?.[1]||sentence;
   let mode=ctx.focus||'context';
   if(mode==='riddle'&&(ctx.curriculum||!info))mode=sentence?'context':'missing';
   if(mode==='context'&&!sentence)mode=info?'riddle':'missing';
   let answer=word.en, cue=word.en, spoken=word.en, title, body, options;
   if(mode==='missing'||mode==='spelling'){
    const chars=[...lower], positions=chars.flatMap((c,i)=>alphabet.includes(c)?[i]:[]);
    const i=ctx.shuffle(positions.length>3?positions.slice(1,-1):positions)[0];
    const before=lower.slice(0,i), after=lower.slice(i+1);
    const variants=ctx.shuffle(alphabet.filter(c=>c!==chars[i]&&!known.has(before+c+after)));
    if(mode==='missing'&&variants.length){
     title='Find the missing letter'; answer=chars[i];options=variants.slice(0,count-1);
     body=e(before)+'<b class="iq-gap">?</b>'+e(after);
    }else{
     title='Find the correct spelling';answer=lower;body=e(info?.[0]||'Listen for the word.');
     options=[...variants.map(c=>before+c+after),...alphabet.map(c=>c+lower).filter(s=>!known.has(s))].slice(0,count-1);
    }
   }else{
    title=mode==='riddle'?'What am I?':'Complete the sentence';
    const prompt=mode==='riddle'?info[0]:sentence;
    cue=ctx.curriculum?(word.sentence||word.en):mode==='riddle'?prompt+' What is it?':prompt.replace('___',' blank ');
    if(mode==='context')spoken=ctx.custom?sentence.replace('___',word.en):word.en;
    body=e(prompt).replace('___','<b class="iq-gap" aria-label="blank">___</b>');
    options=ctx.shuffle(ctx.words.filter(w=>fold(w.en)!==lower)).slice(0,count-1).map(w=>w.en);
   }
   options=ctx.shuffle([answer,...options]);
   return {word,cue,spoken,answer,right:options.indexOf(answer),options:options.map(en=>({en})),
    card:(action='data-ig="hear"')=>'<div class="iq-card" lang="en"><div class="iq-label">'+title+'<button type="button" class="iq-hear" '+action+' aria-label="Listen again"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zm13-1q3 4 0 8m3-11q6 7 0 14"/></svg></button></div><div class="iq-prompt">'+body+'</div></div>'};
  };
 }
 window.IsleBattle={create};
})();

