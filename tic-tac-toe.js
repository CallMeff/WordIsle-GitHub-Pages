/* Two players share one board and take turns claiming cards. */
(() => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  const sides = ['X', 'O'];
  const squareCue = window.IsleOpenings.bingo;
  const key = word => word.en.trim().toLowerCase();
  const unique = words => [...new Map(words.map(word => [key(word), word])).values()];

  window.Games['tic-tac-toe'] = ctx => {
    const { root, esc, shuffle } = ctx;
    const directFlip = ctx.ticMode === 'flip';
    const words = unique(ctx.words);
    const board = Array(9).fill('');
    const revealed = Array(9).fill('');
    let deck = [], turn = 0, previous, active = -1, word, options, feedback, winning, result;

    function nextWord() {
      if (!deck.length) {
        deck = shuffle(words);
        if (deck.length > 1 && deck[0] === previous) deck.push(deck.shift());
      }
      previous = deck.shift();
      return previous;
    }

    function winningLine() {
      if (!winning) return '';
      const [a, , b] = winning;
      const dx = b % 3 - a % 3, dy = Math.floor(b / 3) - Math.floor(a / 3);
      return `<span class="tt-line" aria-hidden="true" style="--x:${(a % 3 + .5) * 100 / 3}%;--y:${(Math.floor(a / 3) + .5) * 100 / 3}%;--length:${Math.hypot(dx, dy) * 100 / 3}%;--angle:${Math.atan2(dy, dx)}rad"></span>`;
    }

    function question() {
      if (result) return `<h2>${result}</h2><p>${winning ? '三格连成一线！' : '九格都已占满。'}</p><button type="button" class="primary" data-tt="finish">查看成绩</button>`;
      if (feedback) return `<h2>${feedback.ok ? '占格成功！' : '这一格仍然空着'}</h2><strong class="tt-word" lang="en">${esc(word.en)}</strong>`;
      if (active < 0) return `<h2>翻开一张卡牌</h2><p>${directFlip ? '翻开就占一格。' : '答对占一格。'}横、竖或斜着连成三格就赢。</p>`;
      return `<h2>选出你听到的单词</h2><div class="tt-options">${options.map((choice, i) =>
        `<button type="button" data-tt="answer" data-index="${i}" lang="en">${esc(choice.en)}</button>`).join('')}</div>`;
    }

    function render() {
      root.innerHTML = `<section class="tt-stage" data-side="${sides[turn]}">
        <div class="tt-scenery" aria-hidden="true"></div>
        <div class="tt-teams" aria-label="对战双方">${sides.map((side, i) =>
          `<div class="tt-team" data-side="${side}" ${i === turn && !result ? 'data-turn' : ''}><b aria-hidden="true">${side}</b><span>玩家 ${side}<small>${i === turn && !result ? '当前回合' : (board.filter(mark => mark === side).length + ' 格')}</small></span></div>`).join('')}</div>
        <div class="tt-layout">
          <div class="tt-board" aria-label="九宫格棋盘">${board.map((mark, i) => {
            const flipped = i === active;
            return `<button type="button" class="tt-card${flipped ? ' tt-flipped' : ''}${winning?.includes(i) ? ' tt-winner' : ''}" aria-label="第 ${i + 1} 格${mark ? '，玩家 ' + mark : flipped ? '，已翻开' : '，可翻开'}${revealed[i] ? '，' + esc(revealed[i]) : ''}" data-tt="flip" data-index="${i}" data-mark="${mark}" ${mark || active >= 0 || result ? 'disabled' : ''}>
              <span aria-hidden="true"${mark || flipped ? '' : ' class="tt-leaf"'}>${mark || (flipped ? '♪' : '')}</span>${revealed[i] ? `<strong class="tt-card-word" lang="en">${esc(revealed[i])}</strong>` : ''}</button>`;
          }).join('')}${winningLine()}</div>
          <div class="tt-question" data-feedback="${feedback ? (feedback.ok ? 'correct' : 'retry') : ''}" role="region" aria-label="卡牌挑战"><div class="tt-prompt" aria-live="polite">${question()}</div></div>
        </div></section>`;
    }

    function score(ok) {
      feedback = { ok };
      if (!directFlip) ctx.answer(ok, word);
      if (ok) board[active] = sides[turn];
      winning = lines.find(line => line.every(i => board[i] === sides[turn]));
      if (winning) result = `玩家 ${sides[turn]} 获胜`;
      else if (board.every(Boolean)) result = '平局';
      render();
      if (result) root.querySelector('[data-tt=finish]').focus({ preventScroll: true });
      const model = directFlip || !ok ? ctx.prompt(word.en, false) : Promise.resolve();
      if (result) return;
      model.finally(() => ctx.later(() => {
        active = -1;
        feedback = null;
        turn = 1 - turn;
        render();
        root.querySelector('[data-tt=flip]:enabled')?.focus({ preventScroll: true });
      }, directFlip ? 400 : 1200));
    }

    root.addEventListener('click', event => {
      const button = event.target.closest('[data-tt]');
      if (!button || button.disabled || ctx.suspended) return;
      const index = Number(button.dataset.index);
      switch (button.dataset.tt) {
        case 'flip':
          if (active >= 0 || result || board[index]) return;
          active = index;
          word = nextWord();
          if (directFlip) {
            revealed[index] = word.en;
            score(true);
            return;
          }
          const others = shuffle(words.filter(choice => choice !== word));
          if (others.length < 2) {
            const fallback = unique([...words, ...window.DECKS[0].words]).filter(choice => !words.some(w => key(w) === key(choice)));
            others.push(...shuffle(fallback));
          }
          options = shuffle([word, ...others.slice(0, 2)]);
          render();
          ctx.prompt(word.en, false);
          root.querySelector('.tt-options button')?.focus({ preventScroll: true });
          break;
        case 'answer':
          if (active >= 0 && !feedback && !directFlip) score(options[index] === word);
          break;
        case 'finish':
          if (result) ctx.finish(result);
          break;
      }
    });
    render();
    ctx.prompt(squareCue, false);
  };
})();
