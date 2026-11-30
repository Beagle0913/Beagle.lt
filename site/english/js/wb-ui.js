/* Interface of the English "Word bank": start screen, a set, the end of a set, review rounds.
   Everything on the page is built with createElement / textContent: no HTML from strings. */
(function (ENG) {
  'use strict';
  const WB = ENG.WB;
  const doc = document;
  const app = doc.getElementById('app');
  doc.documentElement.lang = 'en';

  const T = {
    title: 'Word bank',
    kicker: 'Final test practice · Allison, Fundamental Molecular Biology',
    intro: 'Fill each gap with a word from the bank. Watch singular and plural.',
    review: 'Review mistakes',
    chapter: 'Chapter',
    isNew: 'new',
    clone: 'Clone a gene: the Ch 8 lab story →',
    clear: 'Clear my progress',
    clearAsk: 'Clear your best scores and mistakes on this device?',
    allSets: '← All sets',
    bank: 'Bank',
    bankDone: 'All words are placed.',
    check: 'Check',
    showAnswers: 'Show answers',
    wrongForm: 'Right word, wrong form',
    notThis: 'Not this one',
    firstTry: 'First try: {n} / {m}',
    setDone: 'Set finished',
    reviewDone: 'Review round finished',
    again: 'Again',
    nextSet: 'Next set',
    nextGroup: 'Next group',
    finish: 'Finish',
    keys: 'Tap a word, then a gap. Tap a filled gap to take its word back. Esc clears the selection.',
    redLeft: 'Not right yet: {n}. Fix the red gaps, then check again.',
    test: 'Final test',
    testBest: 'best {n} / {m}',
    testHead: 'Final test · Part {i} of {n}',
    prevPart: '← Previous part',
    nextPart: 'Next part →',
    submit: 'Submit test',
    emptyAsk: '{n} gaps are empty. Submit anyway?',
    emptyAsk1: '1 gap is empty. Submit anyway?',
    leaveAsk: 'Leave the test? Your answers will be lost.',
    testDone: 'Final test finished',
    score: 'Score: {n} / {m}',
    chapterLine: 'Ch {ch} {title}: {n} / {m}',
    mistakes: 'Mistakes',
    noMistakes: 'No mistakes. Well done!',
    empty: 'empty',
    youPut: 'You put:',
    wrongFormTag: 'wrong form',
    newTest: 'New test'
  };
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? String(o[k]) : m));

  const el = (tag, cls, txt) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const button = (cls, txt, fn) => { const b = el('button', cls, txt); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const clear = (n) => { while (n.firstChild) n.removeChild(n.firstChild); return n; };
  const focusSoon = (node) => { if (node && node.focus) { try { node.focus({ preventScroll: true }); } catch (e) { node.focus(); } } };
  const getStorage = () => { try { return window.localStorage || null; } catch (e) { return null; } };

  const store = getStorage();
  let progress = WB.loadProgress(store);
  let view = 'start';          // 'start' | 'set' | 'end' | 'test' | 'testend'
  let round = null;
  let sel = null;              // null | { kind: 'word', word } | { kind: 'gap', id }
  let test = null;             // null | a test from WB.newTest
let testIdx = 0;
let reviewRun = null;        // null | { groups, index }
  let els = { gaps: {}, words: {} };

  /* ---------- names ---------- */
  const secLabel = (set) => (set.sections.length > 1 ? set.sections[0] + '–' + set.sections[set.sections.length - 1] : set.sections[0]);
  const numbered = (set) => WB.allSets().filter((s) => s.sections.join() === set.sections.join()).length > 1;
  const setNo = (set) => set.id.split('-')[1];
  const shortName = (set) => secLabel(set) + (numbered(set) ? ' set ' + setNo(set) : '');
  const fullName = (set) => secLabel(set) + ' ' + set.title + (numbered(set) ? ' · set ' + setNo(set) : '');
  const missedCount = () => WB.reviewGroups(progress).reduce((n, g) => n + g.items.length, 0);

  /* ---------- start ---------- */
  function renderStart() {
    const box = el('section', 'hero');
    box.append(el('p', 'kicker', T.kicker));
    const h = el('h1', '', T.title);
    h.tabIndex = -1;
    box.append(h, el('p', 'intro', T.intro));
    const trow = el('div', 'testrow');
    trow.append(button('btn primary testbtn', T.test, startTest));
    if (typeof progress.testBest === 'number') trow.append(el('span', 'testbest', fmt(T.testBest, { n: progress.testBest, m: 30 })));
    box.append(trow);
    const n = missedCount();
    if (n > 0) box.append(button('btn primary rev', T.review + ' (' + n + ')', startReview));
    app.append(box);

    const chapters = WB.chapters.slice().sort((a, b) => a.ch - b.ch);
    for (const c of chapters) {
      const sec = el('section', 'chapter');
      sec.append(el('h2', '', T.chapter + ' ' + c.ch + ' · ' + c.title));
      const list = el('div', 'setlist');
      for (const set of c.sets) {
        const b = button('setrow', null, () => startSet(set, set.items, false));
        b.append(el('span', 'sec', secLabel(set)), doc.createTextNode(' '),
          el('span', 'name', set.title + (numbered(set) ? ' · set ' + setNo(set) : '')), doc.createTextNode(' '),
          el('span', progress.best[set.id] !== undefined ? 'best has' : 'best', progress.best[set.id] !== undefined ? progress.best[set.id] + '/' + set.items.length : T.isNew));
        list.append(b);
      }
      sec.append(list);
      app.append(sec);
    }
    const foot = el('div', 'startfoot');
    const a = el('a', 'clonelink', T.clone);
    a.setAttribute('href', 'clone.html');
    foot.append(a, button('btn quiet clearbtn', T.clear, clearAll));
    app.append(foot);
    return h;
  }

  function clearAll() {
    let ok = false;
    try { ok = !!window.confirm(T.clearAsk); } catch (e) { ok = false; }
    if (!ok) return;
    WB.clearProgress(store);
    progress = { best: {}, missed: [] };
    render();
  }

  /* ---------- the final test ---------- */
  function startTest() {
    test = WB.newTest(Math.random);
    testIdx = 0;
    round = test.parts[0];
    sel = null;
    view = 'test';
    render();
  }
  function goPart(i) {
    testIdx = i;
    round = test.parts[i];
    sel = null;
    render();
  }
  function leaveTest() {
    let ok = false;
    try { ok = !!window.confirm(T.leaveAsk); } catch (e) { ok = false; }
    if (!ok) return;
    test = null;
    round = null;
    sel = null;
    view = 'start';
    render();
  }
  function doSubmit() {
    if (!test) return;
    const empty = test.parts.reduce((n, p) => n + p.items.filter((i) => p.slots[i.id].word === null).length, 0);
    if (empty > 0) {
      let ok = false;
      try { ok = !!window.confirm(empty === 1 ? T.emptyAsk1 : fmt(T.emptyAsk, { n: empty })); } catch (e) { ok = false; }
      if (!ok) return;
    }
    WB.submitTest(test);
    progress = WB.recordTest(progress, test);
    WB.saveProgress(store, progress);
    sel = null;
    view = 'testend';
    render();
  }

  /* ---------- playing a set ---------- */
  function startSet(set, items, review) {
    round = WB.newRound(set, items, Math.random, review);
    sel = null;
    view = 'set';
    render();
  }
  function startReview() {
    const groups = WB.reviewGroups(progress);
    if (!groups.length) return;
    reviewRun = { groups, index: 0 };
    startSet(groups[0].set, groups[0].items, true);
  }

  function pickWord(word) {
    if (!round || WB.isDone(round)) return;
    if (sel && sel.kind === 'gap') {
      const id = sel.id;
      sel = null;
      WB.place(round, id, word);
      render({ gap: id });
    } else if (sel && sel.kind === 'word' && sel.word === word) {
      sel = null;
      render({ word });
    } else {
      sel = { kind: 'word', word };
      render({ word });
    }
  }
  function pickGap(id) {
    if (!round || WB.isDone(round)) return;
    const slot = round.slots[id];
    if (!slot || slot.state === 'right' || slot.state === 'shown') return;
    if (sel && sel.kind === 'word') {
      const word = sel.word;
      sel = null;
      WB.place(round, id, word);
      render({ gap: id });
    } else if (slot.state === 'filled') {
      sel = null;
      WB.unplace(round, id);
      render({ gap: id });
    } else if (sel && sel.kind === 'gap' && sel.id === id) {
      sel = null;
      render({ gap: id });
    } else {
      sel = { kind: 'gap', id };
      render({ gap: id });
    }
  }
  function doCheck() {
    if (!round || !WB.check(round)) return;
    sel = null;
    if (WB.isDone(round)) { finish(); return; }
    render({ firstWrong: true });
  }
  function doShow() {
    if (!round || round.checks === 0) return;
    WB.showAnswers(round);
    finish();
  }
  function finish() {
    progress = WB.recordRound(progress, round);
    WB.saveProgress(store, progress);
    sel = null;
    view = 'end';
    render();
  }

  function renderSet(opts) {
    const o = opts || {};
    els = { gaps: {}, words: {} };
    const head = el('div', 'sethead');
    const inTest = view === 'test';
    head.append(button('btn back', T.allSets, inTest ? leaveTest : () => { view = 'start'; sel = null; render(); }));
    let title;
    if (inTest) {
      title = fmt(T.testHead, { i: testIdx + 1, n: test.parts.length }) + ' · Ch ' + round.ch + ' ' + round.chTitle;
    } else if (round.review && reviewRun) {
      title = T.review + ' · ' + (reviewRun.index + 1) + ' of ' + reviewRun.groups.length + ' · from ' + shortName(round.set);
    } else {
      title = fullName(round.set);
    }
    const h = el('h1', 'settitle', title);
    h.tabIndex = -1;
    head.append(h);
    app.append(head);

    // the bank
    const bank = el('div', 'bank');
    bank.setAttribute('role', 'group');
    bank.setAttribute('aria-label', T.bank);
    const words = WB.available(round);
    for (const w of words) {
      const b = button('word' + (sel && sel.kind === 'word' && sel.word === w ? ' sel' : ''), w, () => pickWord(w));
      b.setAttribute('aria-pressed', sel && sel.kind === 'word' && sel.word === w ? 'true' : 'false');
      els.words[w] = b;
      bank.append(b);
    }
    if (!words.length) bank.append(el('span', 'bankdone', T.bankDone));
    app.append(bank);

    // the sentences
    const list = el('ol', 'items');
    round.items.forEach((item, idx) => {
      const slot = round.slots[item.id];
      const li = el('li', 'item');
      const parts = item.text.split('___');
      const g = el('button', 'gap ' + slot.state + (sel && sel.kind === 'gap' && sel.id === item.id ? ' sel' : ''), slot.word || '');
      g.type = 'button';
      const n = idx + 1;
      let label = slot.word ? 'Gap ' + n + ': ' + slot.word : 'Gap ' + n + ', empty';
      if (slot.state === 'right') label += ', right';
      if (slot.state === 'shown') label += ', shown';
      g.setAttribute('aria-label', label);
      g.setAttribute('aria-pressed', sel && sel.kind === 'gap' && sel.id === item.id ? 'true' : 'false');
      if (slot.state === 'right' || slot.state === 'shown') g.setAttribute('aria-disabled', 'true');
      g.addEventListener('click', () => pickGap(item.id));
      els.gaps[item.id] = g;
      const p = el('p', 'sentence');
      p.append(el('span', 'num', n + '. '), el('span', '', parts[0]), g, el('span', '', parts[1]));
      li.append(p);
      if (slot.note) li.append(el('p', 'note ' + slot.note, slot.note === 'wrong-form' ? T.wrongForm : T.notThis));
      list.append(li);
    });
    app.append(list);

    // actions
    const wrong = round.items.filter((i) => round.slots[i.id].state === 'wrong').length;
    const status = el('p', 'status', !inTest && round.checks > 0 && wrong > 0 ? fmt(T.redLeft, { n: wrong }) : '');
    status.setAttribute('role', 'status');
    const acts = el('div', 'actions');
    if (inTest) {
      if (testIdx > 0) acts.append(button('btn prev', T.prevPart, () => goPart(testIdx - 1)));
      if (testIdx < test.parts.length - 1) acts.append(button('btn primary next', T.nextPart, () => goPart(testIdx + 1)));
      else acts.append(button('btn primary submit', T.submit, doSubmit));
    } else {
      const chk = button('btn primary check', T.check, doCheck);
      const filledNow = round.items.some((i) => round.slots[i.id].state === 'filled');
      chk.disabled = !(WB.allFilled(round) && filledNow);
      acts.append(chk);
      if (round.checks > 0) acts.append(button('btn show', T.showAnswers, doShow));
    }
    app.append(status, acts, el('p', 'keys', T.keys));

    if (o.gap && els.gaps[o.gap]) return els.gaps[o.gap];
    if (o.word && els.words[o.word]) return els.words[o.word];
    if (o.firstWrong) {
      const first = round.items.find((i) => round.slots[i.id].state === 'wrong');
      if (first) return els.gaps[first.id];
    }
    return h;
  }

  /* ---------- end of a set ---------- */
  function renderEnd() {
    const box = el('section', 'hero');
    const h = el('h1', '', round.review ? T.reviewDone : T.setDone);
    h.tabIndex = -1;
    box.append(h, el('p', 'name', round.review ? shortName(round.set) : fullName(round.set)));
    box.append(el('p', 'score', fmt(T.firstTry, { n: WB.firstTryScore(round), m: round.items.length })));
    const list = el('ol', 'items done');
    round.items.forEach((item, idx) => {
      const parts = item.text.split('___');
      const p = el('p', 'sentence');
      p.append(el('span', 'num', (idx + 1) + '. '), el('span', '', parts[0]), el('b', 'ans' + (round.firstRight[item.id] ? '' : ' missed'), item.answer), el('span', '', parts[1]));
      const li = el('li', 'item');
      li.append(p);
      list.append(li);
    });
    box.append(list);
    const acts = el('div', 'actions');
    if (round.review && reviewRun) {
      const last = reviewRun.index >= reviewRun.groups.length - 1;
      if (last) {
        acts.append(button('btn primary', T.finish, () => { reviewRun = null; view = 'start'; render(); }));
      } else {
        acts.append(button('btn primary', T.nextGroup, () => {
          reviewRun.index += 1;
          const g = reviewRun.groups[reviewRun.index];
          startSet(g.set, g.items, true);
        }));
        acts.append(button('btn', T.allSets, () => { reviewRun = null; view = 'start'; render(); }));
      }
    } else {
      const all = WB.allSets();
      const next = all[all.indexOf(round.set) + 1];
      acts.append(button('btn primary', T.again, () => startSet(round.set, round.set.items, false)));
      if (next) acts.append(button('btn', T.nextSet, () => startSet(next, next.items, false)));
      acts.append(button('btn', T.allSets.replace('← ', ''), () => { view = 'start'; render(); }));
    }
    box.append(acts);
    app.append(box);
    return h;
  }

  /* ---------- end of the test ---------- */
  function renderTestEnd() {
    const res = WB.submitTest(test);
    const box = el('section', 'hero');
    const h = el('h1', '', T.testDone);
    h.tabIndex = -1;
    box.append(h, el('p', 'score', fmt(T.score, { n: res.score, m: res.total })));
    const lines = el('ul', 'chlines');
    for (const c of res.chapters) lines.append(el('li', 'chline', fmt(T.chapterLine, { ch: c.ch, title: c.title, n: c.score, m: c.total })));
    box.append(lines);
    box.append(el('h2', 'mistakes', res.wrong.length ? T.mistakes : T.noMistakes));
    const list = el('ol', 'items done wronglist');
    for (const w of res.wrong) {
      const parts = w.item.text.split('___');
      const p = el('p', 'sentence');
      p.append(el('span', '', parts[0]), el('b', 'ans', w.item.answer), el('span', '', parts[1]));
      const li = el('li', 'item');
      const given = el('p', 'given');
      given.append(doc.createTextNode(T.youPut + ' '));
      given.append(w.given === null ? el('span', 'gempty', T.empty) : el('s', 'gword', w.given));
      if (w.wrongForm) given.append(doc.createTextNode(' '), el('span', 'formtag', T.wrongFormTag));
      li.append(p, given);
      list.append(li);
    }
    box.append(list);
    const acts = el('div', 'actions');
    acts.append(button('btn primary', T.newTest, startTest), button('btn', T.allSets.replace('← ', ''), () => { test = null; round = null; view = 'start'; render(); }));
    box.append(acts);
    app.append(box);
    return h;
  }

  /* ---------- keyboard ---------- */
  doc.addEventListener('keydown', (ev) => {
    if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if (ev.key === 'Escape' && (view === 'set' || view === 'test') && sel) {
      sel = null;
      render({ keepScroll: true });
    }
  });

  /* ---------- render ---------- */
  function render(opts) {
    const o = opts || {};
    clear(app);
    let target;
    if (view === 'set' && !round) view = 'start';
    if (view === 'end' && !round) view = 'start';
    if ((view === 'test' || view === 'testend') && !test) view = 'start';
    if (view === 'test' && !round) view = 'start';
    if (view === 'start') target = renderStart();
    else if (view === 'end') target = renderEnd();
    else if (view === 'testend') target = renderTestEnd();
    else target = renderSet(o);
    if (target) focusSoon(target);
    const staying = (view === 'set' || view === 'test') && (o.gap || o.word || o.firstWrong || o.keepScroll);
    if (!staying) { try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } }
  }

  render();
})(globalThis.ENG = globalThis.ENG || {});
