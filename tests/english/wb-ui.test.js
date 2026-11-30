'use strict';
// Plays the Word bank through the real wb-ui.js against a fake DOM and a fake storage.
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./wb-load');
const { boot, findAll } = require('./fakedom');

const JS = load.bankFiles().map((f) => 'bank/' + f).concat(['wb-engine.js', 'wb-ui.js']);
const cls = (c) => (e) => e.classList.contains(c);
const btnText = (app, text) => findAll(app, (e) => e.localName === 'button' && e.textContent === text)[0];
const rows = (app) => findAll(app, cls('setrow'));
const gaps = (app) => findAll(app, cls('gap'));
const bankWords = (app) => findAll(app, cls('word'));
const wordBtn = (app, w) => bankWords(app).find((b) => b.textContent === w);
const notes = (app) => findAll(app, cls('note')).map((n) => n.textContent);
// Items of the round on screen, in screen order: [{ gap, item }]
function screen(t) {
  const lis = findAll(t.app, cls('item'));
  const WB = t.ENG.WB;
  return lis.map((li) => {
    const gap = findAll(li, cls('gap'))[0];
    const p = findAll(li, cls('sentence'))[0];
    const full = p.textContent.replace(/^\d+\.\s/, '');
    const item = WB.allSets().flatMap((s) => s.items).find((i) => {
      const [a, b] = i.text.split('___');
      return full.startsWith(a) && full.endsWith(b) && full.length === a.length + b.length + gap.textContent.length;
    });
    return { gap, item, li };
  });
}
const fillAll = (t, except) => {
  for (const { gap, item } of screen(t)) {
    if (except && except.has(item.id)) continue;
    wordBtn(t.app, item.answer).click();
    gap.click();
  }
};

const start = (opts) => boot(JS, Object.assign({ confirm: () => true }, opts));
const open = (t, setId) => rows(t.app)[t.ENG.WB.allSets().findIndex((s) => s.id === setId)].click();
// a set with an item whose other form is a pure decoy (not the answer of another gap)
function formSet(WB) {
  for (const s of WB.allSets()) {
    const answers = s.items.map((i) => i.answer);
    const item = s.items.find((i) => i.other && !answers.includes(i.other));
    if (item) return { set: s, item };
  }
  return null;
}

test('the start screen lists every set under chapter headings, with no review button at first', () => {
  const t = start();
  const WB = t.ENG.WB;
  assert.equal(t.doc.documentElement.lang, 'en');
  assert.equal(rows(t.app).length, WB.allSets().length);
  assert.equal(findAll(t.app, (e) => e.localName === 'h2').length, WB.chapters.length);
  assert.ok(t.app.textContent.includes('Chapter ' + WB.allSets()[0].id.slice(0, 1)));
  assert.ok(findAll(t.app, cls('best')).every((e) => e.textContent === 'new'));
  assert.equal(findAll(t.app, cls('rev')).length, 0);
  const a = findAll(t.app, (e) => e.localName === 'a')[0];
  assert.equal(a.getAttribute('href'), 'clone.html');
  assert.ok(btnText(t.app, 'Clear my progress'));
  assert.equal(Object.keys(t.store).length, 0, 'nothing stored yet');
});

test('placing: word then gap, gap then word, tapping a filled gap returns the word; Check waits for all gaps', () => {
  const t = start();
  open(t, t.ENG.WB.allSets()[0].id);
  const s = screen(t);
  const n = s.length;
  const total = bankWords(t.app).length;
  const check = btnText(t.app, 'Check');
  assert.equal(check.disabled, true);
  const w1 = s[0].item.answer;
  wordBtn(t.app, w1).click();                          // word first
  s[0].gap.click();
  assert.equal(bankWords(t.app).length, total - 1);
  assert.equal(screen(t)[0].gap.textContent, w1);
  assert.equal(screen(t)[0].gap.getAttribute('aria-label'), 'Gap 1: ' + w1);
  assert.equal(screen(t)[1].gap.getAttribute('aria-label'), 'Gap 2, empty');
  const w2 = s[1].item.answer;
  screen(t)[1].gap.click();                            // gap first
  wordBtn(t.app, w2).click();
  assert.equal(screen(t)[1].gap.textContent, w2);
  screen(t)[0].gap.click();                            // tap a filled gap: word back to the bank
  assert.equal(screen(t)[0].gap.textContent, '');
  assert.ok(wordBtn(t.app, w1));
  // selecting a word twice unselects it; Esc clears a selection
  wordBtn(t.app, w1).click();
  assert.ok(wordBtn(t.app, w1).classList.contains('sel'));
  wordBtn(t.app, w1).click();
  assert.equal(wordBtn(t.app, w1).classList.contains('sel'), false);
  wordBtn(t.app, w1).click();
  t.doc.key('Escape');
  assert.equal(wordBtn(t.app, w1).classList.contains('sel'), false);
  // placing over a filled gap returns the old word
  wordBtn(t.app, w1).click();
  screen(t)[1].gap.click();
  assert.equal(screen(t)[1].gap.textContent, w1);
  assert.ok(wordBtn(t.app, w2));
  assert.equal(bankWords(t.app).length, total - 1);
  assert.equal(btnText(t.app, 'Check').disabled, true);
  assert.equal(n >= 8, true);
});

test('a wrong-form word is marked, comes back, and the set can be finished; progress is saved', () => {
  const t = start();
  const WB = t.ENG.WB;
  const { set, item } = formSet(WB);
  open(t, set.id);
  assert.ok(findAll(t.app, cls('settitle'))[0].textContent.includes(set.title));
  const rest = new Set([item.id]);
  fillAll(t, rest);
  const bad = screen(t).find((x) => x.item.id === item.id);
  wordBtn(t.app, item.other).click();
  bad.gap.click();
  assert.equal(btnText(t.app, 'Check').disabled, false);
  assert.equal(btnText(t.app, 'Show answers'), undefined, 'not before the first Check');
  btnText(t.app, 'Check').click();
  assert.deepEqual(notes(t.app), ['Right word, wrong form']);
  assert.ok(wordBtn(t.app, item.other), 'the wrong word is back in the bank');
  assert.equal(screen(t).find((x) => x.item.id === item.id).gap.textContent, '');
  assert.ok(btnText(t.app, 'Show answers'));
  // right gaps are locked: tapping one changes nothing
  const lockedGap = screen(t).find((x) => x.item.id !== item.id).gap;
  const label = lockedGap.getAttribute('aria-label');
  lockedGap.click();
  assert.equal(lockedGap.getAttribute('aria-label'), label);
  assert.ok(lockedGap.classList.contains('right'));
  // fix it
  const again = screen(t).find((x) => x.item.id === item.id);
  wordBtn(t.app, item.answer).click();
  again.gap.click();
  btnText(t.app, 'Check').click();
  const m = set.items.length;
  assert.ok(t.app.textContent.includes('First try: ' + (m - 1) + ' / ' + m));
  assert.ok(btnText(t.app, 'Again') && btnText(t.app, 'All sets'));
  const isLast = WB.allSets().indexOf(set) === WB.allSets().length - 1;
  assert.equal(!!btnText(t.app, 'Next set'), !isLast);
  const answersShown = findAll(t.app, (e) => e.localName === 'b' && cls('ans')(e)).map((e) => e.textContent);
  assert.deepEqual(answersShown.sort(), load.plain(set.items.map((i) => i.answer)).sort());
  assert.deepEqual(JSON.parse(t.store['beagle-english-v1']), { best: { [set.id]: m - 1 }, missed: [item.id] });
  btnText(t.app, 'All sets').click();
  assert.ok(findAll(t.app, cls('has'))[0].textContent === (m - 1) + '/' + m);
  assert.ok(btnText(t.app, 'Review mistakes (1)'));
});

test('the last set has no Next set; Next set on another set goes on to the following one', () => {
  const t = start();
  const WB = t.ENG.WB;
  const all = WB.allSets();
  open(t, all[all.length - 1].id);
  fillAll(t);
  btnText(t.app, 'Check').click();
  assert.equal(btnText(t.app, 'Next set'), undefined);
  assert.ok(t.app.textContent.includes('First try: ' + all[all.length - 1].items.length + ' / '));
  if (all.length > 1) {
    btnText(t.app, 'All sets').click();
    open(t, all[0].id);
    fillAll(t);
    btnText(t.app, 'Check').click();
    btnText(t.app, 'Next set').click();
    assert.ok(findAll(t.app, cls('settitle'))[0].textContent.includes(all[1].title));
  }
});

test('Show answers ends the set, counts the shown gaps as wrong, and Again starts a fresh round', () => {
  const t = start();
  const WB = t.ENG.WB;
  const set = WB.allSets()[0];
  open(t, set.id);
  fillAll(t, new Set([set.items[0].id, set.items[1].id]));
  // fill the two remaining gaps with wrong words
  const wrongWords = WB.bankOf(set).filter((w) => !set.items.some((i) => i.answer === w));
  const rest = screen(t).filter((x) => x.gap.textContent === '');
  assert.equal(rest.length, 2);
  rest.forEach((x, k) => { wordBtn(t.app, wrongWords[k]).click(); x.gap.click(); });
  btnText(t.app, 'Check').click();
  assert.deepEqual(notes(t.app), ['Not this one', 'Not this one']);
  btnText(t.app, 'Show answers').click();
  const m = set.items.length;
  assert.ok(t.app.textContent.includes('First try: ' + (m - 2) + ' / ' + m));
  assert.equal(findAll(t.app, cls('missed')).length, 2);
  btnText(t.app, 'Again').click();
  assert.equal(bankWords(t.app).length, WB.bankOf(set).length);
  assert.equal(btnText(t.app, 'Check').disabled, true);
});

test('Review mistakes plays the missed sentences with the full bank, then returns to the start', () => {
  const t = start();
  const WB = t.ENG.WB;
  const set = WB.allSets()[0];
  open(t, set.id);
  const target = set.items[0];
  fillAll(t, new Set([target.id]));
  const wrongWord = WB.bankOf(set).find((w) => !set.items.some((i) => i.answer === w));
  const x = screen(t).find((s) => s.item.id === target.id);
  wordBtn(t.app, wrongWord).click();
  x.gap.click();
  btnText(t.app, 'Check').click();
  btnText(t.app, 'Show answers').click();
  btnText(t.app, 'All sets').click();
  btnText(t.app, 'Review mistakes (1)').click();
  assert.ok(findAll(t.app, cls('settitle'))[0].textContent.startsWith('Review mistakes · 1 of 1 · from '));
  assert.equal(screen(t).length, 1);
  assert.equal(bankWords(t.app).length, WB.bankOf(set).length);
  wordBtn(t.app, target.answer).click();
  screen(t)[0].gap.click();
  btnText(t.app, 'Check').click();
  assert.ok(t.app.textContent.includes('First try: 1 / 1'));
  btnText(t.app, 'Finish').click();
  assert.equal(findAll(t.app, cls('rev')).length, 0, 'the mistake is gone');
  assert.ok(findAll(t.app, cls('has'))[0].textContent.endsWith('/' + set.items.length), 'best unchanged by review');
  const saved = JSON.parse(t.store['beagle-english-v1']);
  assert.deepEqual(saved.missed, []);
  assert.equal(saved.best[set.id], set.items.length - 1);
});

test('saved progress is read at load; unknown ids are ignored', () => {
  const WB = start().ENG.WB;
  const set = WB.allSets()[0];
  const raw = JSON.stringify({ best: { [set.id]: 5, 'gone-1': 3 }, missed: [set.items[2].id, 'gone-1-01'] });
  const t = start({ stored: { 'beagle-english-v1': raw } });
  assert.equal(findAll(t.app, cls('has'))[0].textContent, '5/' + set.items.length);
  assert.ok(btnText(t.app, 'Review mistakes (1)'));
});

test('Clear my progress asks first; when confirmed it removes the key and the review button', () => {
  const WB = start().ENG.WB;
  const set = WB.allSets()[0];
  const raw = JSON.stringify({ best: { [set.id]: 5 }, missed: [set.items[2].id] });
  const asked = [];
  let answer = false;
  const t = boot(JS, { stored: { 'beagle-english-v1': raw }, confirm: (msg) => { asked.push(msg); return answer; } });
  btnText(t.app, 'Clear my progress').click();
  assert.equal(asked.length, 1);
  assert.equal(t.store['beagle-english-v1'], raw, 'declined: nothing removed');
  assert.ok(btnText(t.app, 'Review mistakes (1)'));
  answer = true;
  btnText(t.app, 'Clear my progress').click();
  assert.equal(t.store['beagle-english-v1'], undefined);
  assert.equal(findAll(t.app, cls('rev')).length, 0);
  assert.equal(findAll(t.app, cls('has')).length, 0);
});

test('broken saved data and no gaps in the way: the page still starts', () => {
  const t = start({ stored: { 'beagle-english-v1': '{not json' } });
  assert.ok(rows(t.app).length > 0);
  assert.equal(findAll(t.app, cls('rev')).length, 0);
});

/* ---------- the final test ---------- */
const startTestBtn = (t) => btnText(t.app, 'Final test');
const heading = (t) => findAll(t.app, (e) => e.localName === 'h1')[0].textContent;

test('the Start screen has a Final test button above Review mistakes', () => {
  const WB = start().ENG.WB;
  const set = WB.allSets()[0];
  const raw = JSON.stringify({ best: {}, missed: [set.items[2].id] });
  const t = start({ stored: { 'beagle-english-v1': raw } });
  const btns = findAll(t.app, (e) => e.localName === 'button').map((b) => b.textContent);
  assert.ok(btns.indexOf('Final test') >= 0);
  assert.ok(btns.indexOf('Final test') < btns.indexOf('Review mistakes (1)'));
});

test('a test: part header, bank size, answers kept between parts, no Check, no feedback', () => {
  const t = start();
  const WB = t.ENG.WB;
  startTestBtn(t).click();
  assert.ok(heading(t).startsWith('Final test · Part 1 of 5'));
  assert.equal(btnText(t.app, 'Check'), undefined);
  assert.equal(btnText(t.app, 'Show answers'), undefined);
  assert.equal(btnText(t.app, '← Previous part'), undefined);
  const s = screen(t);
  assert.equal(s.length, 6);
  const set = WB.allSets().find((x) => x.items.includes(s[0].item));
  assert.equal(bankWords(t.app).length, WB.bankOf(set).length);
  const w = s[0].item.answer;
  wordBtn(t.app, w).click();
  s[0].gap.click();
  btnText(t.app, 'Next part →').click();
  assert.ok(heading(t).startsWith('Final test · Part 2 of 5'));
  assert.ok(heading(t).includes('Ch 3 '));
  btnText(t.app, '← Previous part').click();
  assert.ok(heading(t).startsWith('Final test · Part 1 of 5'));
  const again = screen(t).find((x) => x.item.id === s[0].item.id);
  assert.equal(again.gap.textContent, w);
  assert.equal(findAll(t.app, cls('right')).length + findAll(t.app, cls('wrong')).length, 0);
});

test('submitting: empty gaps ask first; the results show score, chapter lines; best is saved; Start shows it', () => {
  const asked = [];
  let answer = false;
  const t = start({ confirm: (m) => { asked.push(m); return answer; } });
  startTestBtn(t).click();
  for (let i = 0; i < 4; i++) { fillAll(t); btnText(t.app, 'Next part →').click(); }
  fillAll(t, new Set([screen(t)[0].item.id]));        // part 5: one gap left empty
  assert.equal(btnText(t.app, 'Next part →'), undefined);
  btnText(t.app, 'Submit test').click();
  assert.equal(asked.length, 1);
  assert.ok(asked[0].includes('1 gap is empty'));
  assert.equal(findAll(t.app, cls('score')).length, 0, 'declined: still in the test');
  answer = true;
  btnText(t.app, 'Submit test').click();
  assert.equal(findAll(t.app, cls('score'))[0].textContent, 'Score: 29 / 30');
  assert.equal(findAll(t.app, cls('chline')).length, 5);
  assert.equal(findAll(t.app, cls('chline'))[0].textContent.startsWith('Ch 2 '), true);
  assert.equal(findAll(t.app, cls('wronglist'))[0].children.length, 1);
  assert.ok(t.app.textContent.includes('empty'));
  assert.equal(JSON.parse(t.store['beagle-english-v1']).testBest, 29);
  btnText(t.app, 'All sets').click();
  assert.ok(t.app.textContent.includes('best 29 / 30'));
  // set best scores were not touched
  assert.deepEqual(JSON.parse(t.store['beagle-english-v1']).best, {});
});

test('leaving a test asks first', () => {
  const asked = [];
  let answer = false;
  const t = start({ confirm: (m) => { asked.push(m); return answer; } });
  startTestBtn(t).click();
  btnText(t.app, '← All sets').click();
  assert.equal(asked.length, 1);
  assert.equal(asked[0], 'Leave the test? Your answers will be lost.');
  assert.ok(heading(t).startsWith('Final test · Part 1'));
  answer = true;
  btnText(t.app, '← All sets').click();
  assert.equal(rows(t.app).length, t.ENG.WB.allSets().length);
});
