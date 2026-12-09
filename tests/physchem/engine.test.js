'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load');
const PC = load();
const E = PC.engine;

test('parse: decimal comma and point, Unicode minus, exponent forms', () => {
  assert.equal(E.parse('1,5'), 1.5);
  assert.equal(E.parse('1.5'), 1.5);
  assert.equal(E.parse('−3.2'), -3.2);
  assert.equal(E.parse('-3,2'), -3.2);
  assert.equal(E.parse('1,23e-21'), 1.23e-21);
  assert.equal(E.parse('1,23e−21'), 1.23e-21);
  assert.equal(E.parse('1,2·10^-21'), 1.2e-21);
  assert.equal(E.parse('  1 234 '), 1234);
  assert.equal(E.parse('abc'), null);
  assert.equal(E.parse(''), null);
});

test('judge: right, wrong, sign only', () => {
  assert.equal(E.judge(100, 100), 'right');
  assert.equal(E.judge(101.9, 100), 'right');
  assert.equal(E.judge(103, 100), 'wrong');
  assert.equal(E.judge(-100, 100), 'sign');
  assert.equal(E.judge(100, -100), 'sign');
  assert.equal(E.judge(-103, 100), 'wrong');
  assert.equal(E.judge(0.1, 0, 0, 0.5), 'right');       // absolute floor
  assert.equal(E.judge(0.1, 0.4, 0, 0.5), 'right');
  assert.equal(E.judge(-0.5, 0.4, 0, 0.5), 'sign');
  assert.equal(E.judge(5, 0), 'wrong');                 // a = 0 has no "sign only"
  assert.equal(E.judge(1.04, 1, 0.05), 'right');
  assert.equal(E.judge(1.04, 1), 'wrong');
});

test('num and fmt follow the language', () => {
  assert.equal(E.num(2.5, 'lt'), '2,5');
  assert.equal(E.num(2.5, 'en'), '2.5');
  assert.equal(E.num(-0.5, 'lt'), '−0,5');
  assert.equal(E.num(298.15 + 0 * 1, 'en'), '298.15');
  assert.equal(E.num('0.00', 'lt'), '0,00');
  assert.equal(E.num(37 + 273.15, 'en'), '310.15');
  assert.equal(E.fmt(39.24, 3, 'lt'), '39,2');
  assert.equal(E.fmt(39.24, 3, 'en'), '39.2');
  assert.equal(E.fmt(-167.04, 3, 'en'), '−167');
  assert.equal(E.fmt(0, 3, 'lt'), '0');
  assert.equal(E.fmt(1.2253e-21, 3, 'lt'), '1,23·10<sup>−21</sup>');
  assert.equal(E.fmt(1.2253e-21, 3, 'en'), '1.23·10<sup>−21</sup>');
  assert.equal(E.fmt(138000, 3, 'en'), '1.38·10<sup>5</sup>');
  assert.equal(E.fmt(-148000, 4, 'lt'), '−1,480·10<sup>5</sup>');
  assert.equal(E.fmt(999999, 3, 'en'), '1.00·10<sup>6</sup>');
});

test('tokens split markup and keep other "<" as text', () => {
  assert.deepEqual(load.plain(E.tokens('ΔH < 0, H<sub>2</sub>O')),
    [{ text: 'ΔH < 0, H' }, { tag: 'sub', close: false }, { text: '2' }, { tag: 'sub', close: true }, { text: 'O' }]);
});

test('a wrong item comes back 4 places later; the queue reshuffles when empty', () => {
  const s = E.newState();
  const r = E.seeded(1);
  const first = E.takeNext(s, 'test', 10, r);
  assert.equal(s.queue.test.length, 9);
  E.record(s, 'test', first, false);
  assert.equal(s.queue.test.length, 10);
  assert.equal(s.queue.test[4], first);
  assert.deepEqual([s.n.test, s.ok.test], [1, 0]);
  const second = E.takeNext(s, 'test', 10, r);
  E.record(s, 'test', second, true);
  assert.deepEqual([s.n.test, s.ok.test], [2, 1]);
  // drain: every item appears, then it refills
  const seen = new Set();
  while (s.queue.test.length) seen.add(E.takeNext(s, 'test', 10, r));
  assert.equal(seen.size, 9);
  const again = E.takeNext(s, 'test', 10, r);
  assert.ok(again >= 0 && again < 10);
  assert.equal(s.queue.test.length, 9);
  // a short queue: the item goes to the end
  const t = E.newState();
  t.queue.rec = [3, 4];
  E.record(t, 'rec', 7, false);
  assert.deepEqual(t.queue.rec, [3, 4, 7]);
  // problems are never queued
  E.record(t, 'calc', 2, false);
  assert.equal(t.n.calc, 1);
});

test('formula options: the right one and three other distinct formulas', () => {
  const keys = Object.keys(PC.data.lt.formulas);
  for (let s = 0; s < 100; s++) {
    const o = E.formulaOptions('gib', keys, E.seeded(s));
    assert.equal(o.length, 4);
    assert.equal(new Set(o).size, 4);
    assert.ok(o.includes('gib'));
    for (const k of o) assert.ok(keys.includes(k));
  }
});

test('shuffle keeps the elements', () => {
  const a = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(E.shuffle(a, E.seeded(3)).sort(), a);
  assert.deepEqual(a, [1, 2, 3, 4, 5, 6]);
});
