'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./wb-load');

const ENG = load({ content: false });
const WB = ENG.WB;
const plain = load.plain;

// Small seeded random generator, so shuffles are repeatable.
function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// A fixture set (not the real content). A and B are a singular/plural pair of answers.
function fixture() {
  return {
    id: '9.9-1', sections: ['8.3'], title: 'Fixture',
    items: [
      { id: '9.9-1-01', text: 'One ___ is here.', answer: 'bacterium', other: 'bacteria' },
      { id: '9.9-1-02', text: 'Many ___ are here.', answer: 'bacteria', other: 'bacterium' },
      { id: '9.9-1-03', text: 'The ___ cuts DNA.', answer: 'enzyme', other: 'enzymes' },
      { id: '9.9-1-04', text: 'The ___ joins DNA.', answer: 'ligase' }
    ],
    extra: ['enzymes', 'primer', 'vector']
  };
}
const setWith = (chapters) => { WB.chapters.length = 0; chapters.forEach((c) => WB.chapters.push(c)); };
const round = (seed) => WB.newRound(fixture(), undefined, seeded(seed || 1));
const fillRight = (r) => { for (const i of r.items) WB.place(r, i.id, i.answer); };
const everyWordOnce = (r) => {
  const used = r.items.map((i) => r.slots[i.id].word).filter((w) => w !== null);
  const all = used.concat(WB.available(r));
  assert.equal(new Set(all).size, all.length, 'a word appears twice');
  assert.deepEqual([...all].sort(), [...r.bank].sort(), 'a word was lost');
};

test('bankOf: answers, others, extras, no duplicates (case-insensitive)', () => {
  const s = fixture();
  s.extra.push('Bacteria', 'Primer');
  assert.deepEqual(plain(WB.bankOf(s)), ['bacterium', 'bacteria', 'enzyme', 'ligase', 'enzymes', 'primer', 'vector']);
});

test('placing into a filled gap returns the old word; no word is lost or doubled', () => {
  const r = round();
  const [a, b] = r.items;
  assert.equal(WB.place(r, a.id, 'enzyme'), true);
  everyWordOnce(r);
  assert.equal(WB.available(r).includes('enzyme'), false);
  assert.equal(WB.place(r, a.id, 'vector'), true);
  assert.equal(WB.available(r).includes('enzyme'), true);
  assert.equal(r.slots[a.id].word, 'vector');
  everyWordOnce(r);
  // a word already sitting in another gap cannot be placed a second time
  assert.equal(WB.place(r, b.id, 'vector'), false);
  assert.equal(WB.place(r, b.id, 'not in the bank'), false);
  assert.equal(WB.place(r, 'no-such-id', 'enzyme'), false);
  assert.equal(WB.place(r, '__proto__', 'enzyme'), false);
  everyWordOnce(r);
  assert.equal(WB.unplace(r, a.id), true);
  assert.equal(WB.unplace(r, a.id), false);
  everyWordOnce(r);
});

test('check before every gap is filled does nothing', () => {
  const r = round();
  WB.place(r, r.items[0].id, r.items[0].answer);
  assert.equal(WB.allFilled(r), false);
  assert.equal(WB.check(r), false);
  assert.equal(r.checks, 0);
  assert.equal(r.slots[r.items[0].id].state, 'filled');
});

test('check: right gaps lock, wrong ones empty with the right note', () => {
  const r = round();
  const by = (id) => r.items.find((i) => i.id === id);
  WB.place(r, '9.9-1-01', 'bacteria');   // the other form of its answer
  WB.place(r, '9.9-1-02', 'bacterium');  // also the other form (swapped)
  WB.place(r, '9.9-1-03', 'vector');     // plain wrong
  WB.place(r, '9.9-1-04', 'ligase');     // right
  assert.equal(WB.allFilled(r), true);
  assert.equal(WB.check(r), true);
  assert.equal(r.checks, 1);
  assert.deepEqual(plain(r.slots['9.9-1-01']), { word: null, state: 'wrong', note: 'wrong-form' });
  assert.deepEqual(plain(r.slots['9.9-1-02']), { word: null, state: 'wrong', note: 'wrong-form' });
  assert.deepEqual(plain(r.slots['9.9-1-03']), { word: null, state: 'wrong', note: 'wrong' });
  assert.deepEqual(plain(r.slots['9.9-1-04']), { word: 'ligase', state: 'right', note: null });
  assert.equal(WB.unplace(r, '9.9-1-04'), false, 'right gap cannot be emptied');
  assert.equal(WB.place(r, '9.9-1-04', 'vector'), false, 'right gap cannot be replaced');
  assert.equal(WB.available(r).includes('vector'), true);
  assert.equal(WB.available(r).includes('bacteria'), true);
  assert.ok(by('9.9-1-01'));
  everyWordOnce(r);
});

test('a second check changes nothing; first-try score counts only the first check', () => {
  const r = round();
  WB.place(r, '9.9-1-01', 'bacteria');
  WB.place(r, '9.9-1-02', 'bacterium');
  WB.place(r, '9.9-1-03', 'enzyme');
  WB.place(r, '9.9-1-04', 'ligase');
  WB.check(r);
  assert.equal(WB.firstTryScore(r), 2);
  WB.place(r, '9.9-1-01', 'bacterium');
  WB.place(r, '9.9-1-02', 'bacteria');
  assert.equal(WB.check(r), true);
  assert.equal(WB.isDone(r), true);
  assert.equal(WB.firstTryScore(r), 2);
  const before = JSON.stringify(r);
  assert.equal(WB.check(r), false, 'nothing left to check');
  assert.equal(JSON.stringify(r), before);
});

test('showAnswers fills the rest as shown, ends the round and counts as wrong', () => {
  const r = round();
  fillRight(r);
  WB.place(r, '9.9-1-03', 'vector');
  WB.check(r);                             // 03 is wrong now (emptied)
  WB.place(r, '9.9-1-03', 'enzymes');      // half-filled gap, not yet checked
  WB.showAnswers(r);
  assert.equal(WB.isDone(r), true);
  assert.equal(r.slots['9.9-1-03'].state, 'shown');
  assert.equal(r.slots['9.9-1-03'].word, 'enzyme');
  assert.equal(WB.firstTryScore(r), 3);
  everyWordOnce(r);
  assert.equal(WB.place(r, '9.9-1-03', 'vector'), false);
});

test('recordRound: best keeps the max; review leaves it; missed follows the first check', () => {
  setWith([{ ch: 9, title: 'F', sets: [fixture()] }]);
  const set = WB.allSets()[0];
  let p = { best: {}, missed: [] };
  // play 1: 03 wrong at first check, fixed later
  let r = WB.newRound(set, undefined, seeded(2));
  fillRight(r);
  WB.place(r, '9.9-1-03', 'vector');
  WB.check(r);
  WB.place(r, '9.9-1-03', 'enzyme');
  WB.check(r);
  assert.equal(WB.isDone(r), true);
  p = WB.recordRound(p, r);
  assert.deepEqual(plain(p), { best: { '9.9-1': 3 }, missed: ['9.9-1-03'] });
  // play 2: worse score does not lower the best
  r = WB.newRound(set, undefined, seeded(3));
  WB.place(r, '9.9-1-01', 'bacteria'); WB.place(r, '9.9-1-02', 'bacterium'); WB.place(r, '9.9-1-03', 'enzyme'); WB.place(r, '9.9-1-04', 'vector');
  WB.check(r);
  WB.showAnswers(r);
  p = WB.recordRound(p, r);
  assert.equal(p.best['9.9-1'], 3);
  assert.deepEqual(plain(p.missed).sort(), ['9.9-1-01', '9.9-1-02', '9.9-1-04']);
  assert.equal(p.missed.includes('9.9-1-03'), false, 'right at the first check: leaves missed');
  // a review round never touches best, and clears what was right first time
  const groups = WB.reviewGroups(p);
  assert.equal(groups.length, 1);
  r = WB.newRound(groups[0].set, groups[0].items, seeded(4), true);
  assert.equal(r.items.length, 3);
  assert.equal(r.bank.length, WB.bankOf(set).length, 'review uses the full bank');
  for (const i of r.items) WB.place(r, i.id, i.answer);
  WB.check(r);
  p = WB.recordRound(p, r);
  assert.deepEqual(plain(p), { best: { '9.9-1': 3 }, missed: [] });
});

test('reviewGroups: list order, each with its own set', () => {
  const s1 = fixture();
  const s2 = Object.assign(fixture(), { id: '9.9-2' });
  s2.items = s2.items.map((i) => Object.assign({}, i, { id: i.id.replace('9.9-1', '9.9-2') }));
  setWith([{ ch: 9, title: 'F', sets: [s1, s2] }]);
  const groups = WB.reviewGroups({ best: {}, missed: ['9.9-2-02', '9.9-1-04', '9.9-1-01'] });
  assert.deepEqual(plain(groups.map((g) => [g.set.id, g.items.map((i) => i.id)])), [['9.9-1', ['9.9-1-01', '9.9-1-04']], ['9.9-2', ['9.9-2-02']]]);
  assert.equal(WB.bankOf(groups[0].set).length, 7);
});

test('loadProgress survives junk, unknown ids and blocked storage', () => {
  setWith([{ ch: 2, title: 'F', sets: [Object.assign(fixture(), { id: '2.3-1', items: fixture().items.map((i) => Object.assign({}, i, { id: i.id.replace('9.9-1', '2.3-1') })) })] }]);
  const store = (v) => ({ getItem: () => v });
  assert.deepEqual(plain(WB.loadProgress(null)), { best: {}, missed: [] });
  assert.deepEqual(plain(WB.loadProgress({ getItem() { throw new Error('blocked'); } })), { best: {}, missed: [] });
  assert.deepEqual(plain(WB.loadProgress(store('not json'))), { best: {}, missed: [] });
  assert.deepEqual(plain(WB.loadProgress(store('[1]'))), { best: {}, missed: [] });
  assert.deepEqual(plain(WB.loadProgress(store(null))), { best: {}, missed: [] });
  const junk = JSON.stringify({ best: { 'x.y-9': 5, '2.3-1': 'a' }, missed: ['gone', 42] });
  assert.deepEqual(plain(WB.loadProgress(store(junk))), { best: {}, missed: [] });
  const mixed = JSON.stringify({ best: { '2.3-1': 3, 'x.y-9': 5 }, missed: ['gone', '2.3-1-02', '2.3-1-02', 42] });
  assert.deepEqual(plain(WB.loadProgress(store(mixed))), { best: { '2.3-1': 3 }, missed: ['2.3-1-02'] });
  const tooBig = JSON.stringify({ best: { '2.3-1': 99 }, missed: [] });
  assert.deepEqual(plain(WB.loadProgress(store(tooBig))), { best: {}, missed: [] });
});

test('saveProgress and clearProgress never throw; they use the one key', () => {
  const calls = [];
  const ok = { setItem: (k, v) => calls.push(['set', k, v]), removeItem: (k) => calls.push(['remove', k]) };
  WB.saveProgress(ok, { best: { a: 1 }, missed: ['b'] });
  WB.clearProgress(ok);
  assert.deepEqual(calls, [['set', 'beagle-english-v1', '{"best":{"a":1},"missed":["b"]}'], ['remove', 'beagle-english-v1']]);
  const bad = { setItem() { throw new Error('full'); }, removeItem() { throw new Error('blocked'); } };
  WB.saveProgress(bad, { best: {}, missed: [] });
  WB.clearProgress(bad);
  WB.saveProgress(null, { best: {}, missed: [] });
  WB.clearProgress(null);
});

/* ---------- the final test (real content, its own engine instance) ---------- */
const REAL = load().WB;
const fillTestRight = (t) => { for (const p of t.parts) for (const i of p.items) REAL.place(p, i.id, i.answer); };

test('newTest: 5 parts for chapters 2, 3, 4, 5, 8; 6 distinct items of one set; the set\'s full bank; seeds differ', () => {
  const t = REAL.newTest(seeded(7));
  assert.equal(t.parts.length, 5);
  assert.equal(t.submitted, false);
  assert.deepEqual(plain(t.parts.map((p) => p.ch)), [2, 3, 4, 5, 8]);
  for (const p of t.parts) {
    assert.equal(p.items.length, 6);
    assert.equal(new Set(p.items.map((i) => i.id)).size, 6);
    assert.ok(p.items.every((i) => p.set.items.includes(i)));
    assert.ok(REAL.chapters.find((c) => c.ch === p.ch).sets.includes(p.set));
    assert.deepEqual(plain([...p.bank].sort()), plain([...REAL.bankOf(p.set)].sort()));
  }
  const sig = (x) => x.parts.map((p) => p.set.id + ':' + p.items.map((i) => i.id).join(',')).join('|');
  assert.notEqual(sig(REAL.newTest(seeded(1))), sig(REAL.newTest(seeded(2))));
});

test('submitTest: all right is 30 / 30; empty and other-form gaps are wrong; a second call changes nothing', () => {
  const t = REAL.newTest(seeded(3));
  fillTestRight(t);
  const r = REAL.submitTest(t);
  assert.equal(r.score, 30);
  assert.equal(r.total, 30);
  assert.deepEqual(plain(r.chapters.map((c) => [c.ch, c.score, c.total])), [[2, 6, 6], [3, 6, 6], [4, 6, 6], [5, 6, 6], [8, 6, 6]]);

  const u = REAL.newTest(seeded(3));
  fillTestRight(u);
  const [a, b] = u.parts[0].items.filter((i) => i.other).slice(0, 2);
  REAL.unplace(u.parts[0], a.id);
  REAL.unplace(u.parts[0], b.id);
  // a's answer may now be free; put b's other form into b (if it is free)
  assert.equal(REAL.place(u.parts[0], b.id, b.other), true);
  const res = REAL.submitTest(u);
  assert.equal(res.score, 28);
  assert.equal(res.wrong.length, 2);
  const wa = res.wrong.find((w) => w.item.id === a.id);
  const wb = res.wrong.find((w) => w.item.id === b.id);
  assert.equal(wa.given, null);
  assert.equal(wa.wrongForm, false);
  assert.equal(wb.given, b.other);
  assert.equal(wb.wrongForm, true);
  assert.ok(u.parts.every((p) => p.items.every((i) => p.slots[i.id].state === 'right' || p.slots[i.id].state === 'wrong')));
  assert.ok(u.parts.every((p) => p.items.every((i) => i.id in p.firstRight)));
  const again = REAL.submitTest(u);
  assert.equal(again, res);
  assert.equal(again.score, 28);
});

test('recordTest: testBest keeps the max, wrong items join missed, right ones leave it, set best untouched', () => {
  const t = REAL.newTest(seeded(5));
  fillTestRight(t);
  const [a, b] = t.parts[1].items;
  REAL.unplace(t.parts[1], a.id);
  REAL.unplace(t.parts[1], b.id);
  const right = t.parts[0].items[0];
  const p0 = { best: { [t.parts[0].set.id]: 4 }, missed: [right.id, 'other-id'], testBest: 29 };
  const p1 = REAL.recordTest(p0, t);
  assert.equal(p1.testBest, 29);
  assert.ok(p1.missed.includes(a.id) && p1.missed.includes(b.id));
  assert.ok(!p1.missed.includes(right.id));
  assert.deepEqual(plain(p1.best), plain(p0.best));
  const p2 = REAL.recordTest({ best: {}, missed: [] }, t);
  assert.equal(p2.testBest, 28);
});

test('loadProgress keeps a numeric testBest and drops anything else; saveProgress writes it', () => {
  const store = (v) => ({ getItem: () => JSON.stringify(v) });
  assert.equal(REAL.loadProgress(store({ testBest: 24 })).testBest, 24);
  assert.equal(REAL.loadProgress(store({ testBest: 'x' })).testBest, undefined);
  assert.equal(REAL.loadProgress(store({ testBest: -1 })).testBest, undefined);
  assert.equal(REAL.loadProgress(store({ best: {} })).testBest, undefined);
  let saved;
  REAL.saveProgress({ setItem: (k, v) => { saved = JSON.parse(v); } }, { best: {}, missed: [], testBest: 12 });
  assert.equal(saved.testBest, 12);
});
