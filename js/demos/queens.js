'use strict';
/* ---------- Queens & Tango: the two searches from the Java app, recorded step by step so you can replay them ---------- */
DEMOS.queens = el => {
  const COLORS = window.LOOK?.queens ?? { A: '#f3a184', B: '#f3cb5c', C: '#9db4ea', D: '#ffffff', E: '#dd9db8', F: '#8fc7b5', G: '#c3a6e0', H: '#c9c2b4' };
  // Every puzzle has exactly one solution.
  const PUZZLES = {
    queens: ['AAABBACBBBACBBBACCDDCCEED', 'AABBCCAABBBCADDBBCAEEBCCAAEECCAEEFFC', 'AABBBBBCAABBBBCAAABBBCAAADDDCAEADFFCAEADGGAAEAGGG', 'AAABBBBBAACCBBBBACCBBBBDACCEBBBDAAAEBBBDAAFFBBBBAAFFGBBBAAFFGHHH'],
    // given cells (S sun, M moon), signs between columns, signs between rows
    tango: [['.M.....M.M......S..S................', '=..............x....x.......xx', '....xx...x.....=x.............'],
      ['...M.......S....M..........M..M.....', '......x.x.x..........x=.......', '.==............x..x..........x'],
      ['..........S......M....M.......S.....', '..=.x.x.....x......=..........', '.=.........x......x.x....x....']],
  };
  const CROWN = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 9l7 7 6-12 6 12 7-7-3 18H6z"/></svg>';
  const FACE = { S: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="#e58a2e"/></svg>', M: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M20.500 4.500A12 12 0 1 0 28 19.500 10 10 0 0 1 20.500 4.500z" fill="#4560ad"/></svg>', '.': '' };
  let spot = 0, game = 'queens', at = { queens: 0, tango: 0 }, n, R, given, H, V, cells; // cells: one of 'Q', 'S', 'M' or '.' per square
  let trace = null, step = 0, playing = 0, tries = 0, failed = false, editing = false, paintAs = 'A';
  const mine = {}, slot = () => `${game}${at[game]}`; // the visitor's attempt at each puzzle, kept while the solver runs
  const OWN = PUZZLES.queens.length, LIMIT = 6000; // OWN: where a board drawn by the visitor goes

  /* rules: which squares break one */
  const clash = (i, j) => i !== j && (i % n === j % n || (i / n | 0) === (j / n | 0) || R[i] === R[j] || (Math.abs(i % n - j % n) < 2 && Math.abs((i / n | 0) - (j / n | 0)) < 2));
  const lines = i => { const r = i / n | 0, c = i % n, k = [...Array(n).keys()]; return [[k.map(x => r * n + x), k.slice(1).map(x => H[r * 5 + x - 1])], [k.map(x => x * n + c), k.slice(1).map(x => V[(x - 1) * 6 + c])]]; };
  const lineErrors = ([ids, signs], g) => {
    const bad = new Set(), add = a => a.forEach(i => bad.add(i));
    for (const v of 'SM') { const same = ids.filter(i => g[i] === v); if (same.length > 3) add(same); }
    ids.forEach((i, k) => {
      if (k > 1 && g[i] !== '.' && g[i] === g[ids[k - 1]] && g[i] === g[ids[k - 2]]) add([i, ids[k - 1], ids[k - 2]]);
      if (k && g[i] !== '.' && g[ids[k - 1]] !== '.' && signs[k - 1] !== '.' && (signs[k - 1] === '=') !== (g[i] === g[ids[k - 1]])) add([i, ids[k - 1]]);
    });
    return bad;
  };
  const errors = g => {
    if (game === 'queens') { const q = g.flatMap((v, i) => (v === 'Q' ? [i] : [])); return new Set(q.filter(i => q.some(j => clash(i, j)))); }
    return new Set(g.flatMap((_, i) => (i % 7 ? [] : lines(i).flatMap(l => [...lineErrors(l, g)])))); // the diagonal touches every row and column once
  };

  /* the solver: same order as Solver.java. Queens goes color by color; Tango goes square by square, sun first. */
  const record = () => {
    const g = [...given], out = []; let count = 0;
    const log = (i, fits, undo) => { // one frame per try, and one each time the solver takes something back
      if (out.length >= LIMIT) throw out; if (!undo) count++;
      out.push({ g: [...g], i, fits, undo, count, depth: g.filter((v, k) => v !== '.' && given[k] === '.').length - (fits || undo ? 0 : 1) });
    };
    const queens = c => {
      if (c === n) return true;
      for (let i = 0; i < n * n; i++) {
        if (R[i] !== 'ABCDEFGH'[c]) continue;
        const fits = !g.some((v, j) => v === 'Q' && clash(i, j));
        g[i] = 'Q'; log(i, fits);
        if (fits && queens(c + 1)) return true;
        g[i] = '.'; if (fits) log(i, false, true);
      }
      return false;
    };
    const tango = () => {
      const i = g.indexOf('.'); if (i < 0) return true;
      for (const v of 'SM') {
        g[i] = v; const fits = lines(i).every(l => !lineErrors(l, g).size); log(i, fits);
        if (fits && tango()) return true;
        g[i] = '.'; if (fits) log(i, false, true);
      }
      return false;
    };
    failed = false; try { failed = !(game === 'queens' ? queens(0) : tango()); } catch (e) { if (e !== out) throw e; failed = 'limit'; }
    tries = count; return out;
  };

  const queenWhy = () => { // says which rule the first two queens in conflict break
    const q = cells.flatMap((v, i) => (v === 'Q' ? [i] : [])), i = q.find(a => q.some(b => clash(a, b))), j = q.find(b => clash(i, b));
    return (i / n | 0) === (j / n | 0) ? t('Two queens are in the same row.', 'Deux reines sont sur la même ligne.') : i % n === j % n ? t('Two queens are in the same column.', 'Deux reines sont dans la même colonne.')
      : R[i] === R[j] ? t('Two queens are on the same color.', 'Deux reines sont sur la même couleur.') : t('Two queens touch.', 'Deux reines se touchent.');
  };
  const tangoWhy = () => {
    for (let d = 0; d < 36; d += 7) for (const [ids, signs] of lines(d)) {
      const v = ids.map(i => cells[i]);
      for (let k = 1; k < 6; k++) if (v[k] !== '.' && v[k - 1] !== '.' && signs[k - 1] !== '.' && (signs[k - 1] === '=') !== (v[k] === v[k - 1])) return signs[k - 1] === '=' ? t('The = between them means they must be the same.', 'Le signe = entre les deux : ils doivent être identiques.') : t('The × between them means they must be different.', 'Le signe × entre les deux : ils doivent être différents.');
      for (let k = 2; k < 6; k++) if (v[k] !== '.' && v[k] === v[k - 1] && v[k] === v[k - 2]) return t('That makes three in a row.', 'Cela en fait trois à la suite.');
    }
    return t('A row or column can’t have more than three of the same.', 'Pas plus de trois symboles identiques par ligne ou par colonne.');
  };
  const words = () => {
    const q = game === 'queens';
    if (editing) return t('Pick a color and paint the board. Then see whether it can be solved.', 'Choisissez une couleur et peignez la grille. Voyez ensuite si elle a une solution.');
    if (trace) {
      const f = trace[step]; if (step === trace.length - 1) return failed === 'limit' ? t(`Stopped after ${tries} tries. This one is a long search.`, `Arrêté après ${tries} essais. La recherche serait longue.`) : failed ? t(`No solution. It tried everything: ${tries} squares.`, `Aucune solution. Tout a été essayé : ${tries} cases.`) : t(`Solved after trying ${tries} squares.`, `Résolu après ${tries} essais.`);
      return f.undo ? t('Stuck, so it backs up.', 'Bloqué : retour en arrière.') : t(`Try ${f.count} of ${tries}`, `Essai ${f.count} sur ${tries}`) + (f.fits ? '' : t(': doesn’t fit', ' : impossible'));
    }
    if (errors(cells).size) return q ? queenWhy() : tangoWhy();
    if (q ? cells.filter(v => v === 'Q').length === n : !cells.includes('.')) return t('Solved. No help needed.', 'Résolu, sans aide.');
    return q ? t('Tap a square to place a queen.', 'Choisissez une case pour y placer une reine.') : t('Tap a square: once for a sun, twice for a moon.', 'Touchez une case : une fois pour un soleil, deux pour une lune.');
  };
  const rules = () => (game === 'queens' ? t('One queen per row, column and color. Queens can’t touch, not even at the corners.', 'Une reine par ligne, colonne et couleur. Les reines ne peuvent pas se toucher, même par un coin.')
      : t('Three suns and three moons in every row and column, never three in a row. = means same, × means different.', 'Trois soleils et trois lunes par ligne et par colonne, jamais trois à la suite. = : identiques, × : différents.'));
  const paint = () => {
    const g = trace ? trace[step].g : cells, bad = trace ? new Set(trace[step].fits || trace[step].undo ? [] : [trace[step].i]) : errors(g);
    [...$('.board', el).querySelectorAll('button')].forEach((b, i) => {
      if (b.dataset.v !== g[i]) { b.dataset.v = g[i]; b.innerHTML = g[i] === 'Q' ? CROWN : FACE[g[i]]; }
      b.classList.toggle('bad', bad.has(i)); b.classList.toggle('undo', !!trace?.[step].undo && trace[step].i === i); b.tabIndex = i === spot ? 0 : -1;
      if (game === 'queens') b.style.background = COLORS[R[i]];
      const what = { Q: t(', queen', ', reine'), S: t(', sun', ', soleil'), M: t(', moon', ', lune'), '.': '' }[g[i]];
      b.setAttribute('aria-label', `${t('Row', 'Ligne')} ${(i / n | 0) + 1}, ${t('column', 'colonne')} ${i % n + 1}${game === 'queens' ? `, ${t('color', 'couleur')} ${R[i]}` : ''}${what}${given[i] !== '.' ? t(', given', ', donné') : ''}${bad.has(i) ? t(', conflict', ', conflit') : ''}`);
    });
    const m = $('#qm', el), w = words(); m.setAttribute('aria-live', playing ? 'off' : 'polite'); if (m.textContent !== w) m.textContent = w; // silent during the replay, spoken at the end
    $('[data-a=solve]', el).textContent = playing ? 'Pause' : !trace ? t('Watch it solve', 'Voir la résolution') : step === trace.length - 1 ? t('Watch again', 'Revoir') : calm ? t('Next step', 'Étape suivante') : t('Continue', 'Reprendre');
    $('[data-a=clear]', el).textContent = trace && cells.some((v, i) => v !== given[i]) ? t('Back to my try', 'Revenir à mon essai') : t('Clear', 'Effacer');
    const box = $('.search', el); box.classList.toggle('on', !!trace);
    if (trace) { $('#qs', el).value = step; $('#qclip', el).setAttribute('width', step + 1); } else $('#qclip', el)?.setAttribute('width', 0);
  };
  const chart = () => { // how many squares are filled at each step: the climbs and falls are the backtracking
    const T = trace.length, D = Math.max(...trace.map(s => s.depth)) + 0.3;
    const d = `M0 ${D}${trace.map((s, k) => `V${D - s.depth}H${k + 1}`).join('')}V${D}z`;
    $('.search', el).innerHTML = `<svg viewBox="0 0 ${T} ${D}" preserveAspectRatio="none" aria-hidden="true"><clipPath id="qc"><rect id="qclip" height="${D}" width="0"/></clipPath><path d="${d}" opacity=".18"/><path d="${d}" clip-path="url(#qc)"/></svg>
      <input type="range" id="qs" min="0" max="${T - 1}" value="${step}" aria-label="${t('Step of the search', 'Étape de la recherche')}"><p class="note">${game === 'queens' ? t('Each rise is a queen placed. Each drop is the solver backing up. <span class="drag">Drag to replay.</span>', 'Chaque montée est une reine placée, chaque chute un retour en arrière. <span class="drag">Faites glisser pour revoir.</span>') : t('Each rise is a square filled. Each drop is the solver backing up. <span class="drag">Drag to replay.</span>', 'Chaque montée est une case remplie, chaque chute un retour en arrière. <span class="drag">Faites glisser pour revoir.</span>')}</p>${window.LOOK?.calm && !calm ? `<label class="speed"><span>${t('Slower', 'Plus lent')}</span><input type="range" id="qv" min="-3" max="3" step="0.25" value="${speed}" aria-label="${t('Speed', 'Vitesse')}"><span>${t('Faster', 'Plus vite')}</span></label>` : ''}`;
  };
  const stop = () => { clearTimeout(playing); playing = 0; };
  let speed = 0; // the visitor's speed: 1 is twice as fast, -1 half as fast
  const play = () => {
    const pace = Math.max(4, Math.max(16, Math.min(320, 13000 / trace.length)) / 2 ** speed);
    const tick = () => { if (step >= trace.length - 1 || el.closest('dialog')?.open === false) { playing = 0; return paint(); } step++; playing = step < trace.length - 1 ? setTimeout(tick, trace[step].undo ? pace * 1.3 : trace[step].fits ? pace * 1.1 : pace * 0.8) : 0; paint(); };
    playing = setTimeout(tick, pace); paint();
  };
  const solve = () => {
    if (playing) { stop(); return paint(); }
    if (editing) { editing = false; draw(); refocus('[data-a=solve]'); }
    if (!trace) { trace = record(); step = 0; if (!trace.length) { trace = null; return paint(); } chart(); } else if (step === trace.length - 1) step = 0; else if (calm) step++;
    if (calm) return paint(); // no autoplay: the button and the slider move one step at a time
    play();
  };
  const leave = () => { stop(); trace = null; step = 0; }; // out of the replay, back to the visitor's attempt
  const reset = () => { leave(); cells = mine[slot()] = [...given]; };
  const load = () => {
    const p = PUZZLES[game][at[game]];
    if (game === 'queens') { R = [...p]; n = Math.sqrt(p.length); given = Array(n * n).fill('.'); } else { [given, H, V] = [[...p[0]], p[1], p[2]]; n = 6; }
    leave(); spot = 0; cells = mine[slot()] ||= [...given];
  };
  const signs = () => (game === 'queens' ? '' : [...H].map((s, k) => [s, k % 5 + 1, (k / 5 | 0) + 0.5]).concat([...V].map((s, k) => [s, k % 6 + 0.5, (k / 6 | 0) + 1])).filter(s => s[0] !== '.')
    .map(([s, x, y]) => `<svg class="sign" viewBox="0 0 20 20" style="left:${x / 6 * 100}%;top:${y / 6 * 100}%" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="${s === '=' ? 'M6 8h8M6 12.500h8' : 'M7 7l6 6M13 7l-6 6'}"/></svg>`).join(''));
  const signText = () => (game === 'queens' ? '' : `<p class="sr">${[...H].map((s, k) => [s, `${t('row', 'ligne')} ${(k / 5 | 0) + 1}, ${t('columns', 'colonnes')} ${k % 5 + 1}–${k % 5 + 2}`]).concat([...V].map((s, k) => [s, `${t('column', 'colonne')} ${k % 6 + 1}, ${t('rows', 'lignes')} ${(k / 6 | 0) + 1}–${(k / 6 | 0) + 2}`])).filter(s => s[0] !== '.').map(([s, w]) => `${w}: ${s === '=' ? t('same', 'identiques') : t('different', 'différents')}`).join('. ')}</p>`);
  const draw = () => {
    el.innerHTML = `<div class="qwrap"><div class="board ${game}${editing ? ' editing' : ''}" style="--n:${n}">${given.map((v, i) => `<button type="button" data-c="${i}" class="${v !== '.' ? 'given' : ''}"></button>`).join('')}${signs()}</div>${signText()}
      <div class="qside"><div class="tabs" role="group" aria-label="${t('Puzzle', 'Casse-tête')}">${['queens', 'tango'].map(g => `<button type="button" data-g="${g}" aria-pressed="${g === game}">${g === 'queens' ? 'Queens' : 'Tango'}</button>`).join('')}</div>
      <p class="rules">${rules()}</p><p id="qm"></p><div class="row"><button type="button" class="btn" data-a="solve"></button><button type="button" class="btn alt" data-a="clear">${t('Clear', 'Effacer')}</button><button type="button" class="btn alt" data-a="next">${t('Next puzzle', 'Grille suivante')}</button>${game === 'queens' ? `<button type="button" class="btn alt" data-a="edit" aria-pressed="${editing}">${editing ? t('Done painting', 'Terminer') : t('Draw your own', 'Dessiner la vôtre')}</button>` : ''}</div>${editing ? `<div class="palette" role="group" aria-label="${t('Color to paint with', 'Couleur du pinceau')}">${[...'ABCDEFGH'].slice(0, n).map(c => `<button type="button" data-p="${c}" aria-pressed="${c === paintAs}" aria-label="${t('Color', 'Couleur')} ${c}" style="background:${COLORS[c]}"></button>`).join('')}</div>` : ''}<div class="search"></div></div></div>`;
    if (trace) chart(); else if (window.LOOK?.preview && !editing) { trace = record(); step = 0; if (trace.length) chart(); trace = null; } // the whole search, faint, before it is played
    paint();
  };
  const refocus = s => $(s, el).focus({ preventScroll: true });
  const brush = i => { if (R[i] === paintAs) return; R[i] = paintAs; PUZZLES.queens[OWN] = [...R]; reset(); paint(); };
  const edit = () => { // starts from the board on screen, so there is never a blank page
    leave(); editing = !editing;
    if (editing && at.queens !== OWN) { PUZZLES.queens[OWN] = [...R]; at.queens = OWN; delete mine[slot()]; load(); }
    draw(); refocus('[data-a=edit]');
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const { a, g, c, p } = b.dataset;
    if (a === 'solve') return solve();
    if (a === 'edit') return edit();
    if (p) { paintAs = p; el.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x.dataset.p === p)); return; }
    if (g) { if (g !== game) { editing = false; game = g; load(); draw(); refocus(`[data-g=${g}]`); } return; }
    if (a === 'next') { editing = false; at[game] = (at[game] + 1) % PUZZLES[game].length; load(); draw(); return refocus('[data-a=next]'); }
    if (a === 'clear') { trace && cells.some((v, i) => v !== given[i]) ? leave() : reset(); return paint(); }
    spot = +c; if (editing) return brush(spot);
    if (trace) leave();
    if (given[c] === '.') cells[c] = game === 'queens' ? (cells[c] === 'Q' ? '.' : 'Q') : { '.': 'S', S: 'M', M: '.' }[cells[c]]; // same cycle as the app
    paint();
  });
  let painting = false;
  const under = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('#queens .board button');
  el.addEventListener('pointerdown', e => { const b = editing && e.target.closest('.board button'); if (b) { painting = true; b.releasePointerCapture?.(e.pointerId); brush(+b.dataset.c); } });
  el.addEventListener('pointermove', e => { const b = painting && under(e); if (b) brush(+b.dataset.c); });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { painting = false; });
  el.addEventListener('keydown', e => { // the board is one tab stop; arrows move around it
    const c = e.target.dataset.c, d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (c === undefined || !d) return;
    e.preventDefault(); const y = (c / n | 0) + d[0], x = c % n + d[1]; if (y < 0 || x < 0 || y >= n || x >= n) return;
    spot = y * n + x; paint(); refocus(`[data-c="${spot}"]`);
  });
  el.addEventListener('input', e => { if (e.target.id === 'qv') { speed = +e.target.value; if (playing) { stop(); play(); } }
    if (e.target.id === 'qs') { stop(); step = +e.target.value; paint(); } });
  load(); onLang(draw);
};
