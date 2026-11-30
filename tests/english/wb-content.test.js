'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./wb-load');

const WB = load().WB;
const sets = WB.allSets();
const lc = (s) => s.toLowerCase();

test('there is content, and ids are unique', () => {
  assert.ok(sets.length > 0, 'no sets loaded');
  const ids = new Set();
  for (const s of sets) {
    assert.match(s.id, /^\d\.\d-\d$/, s.id);
    assert.ok(!ids.has(s.id), 'duplicate id ' + s.id);
    ids.add(s.id);
    for (const i of s.items) {
      // not necessarily 01..NN: a reworded sentence with a new answer gets a new number, ids are never reused
      assert.ok(i.id.startsWith(s.id + '-') && /^\d\d$/.test(i.id.slice(s.id.length + 1)), 'item id ' + i.id);
      assert.ok(!ids.has(i.id), 'duplicate id ' + i.id);
      ids.add(i.id);
    }
  }
});

test('every set follows the content rules', () => {
  for (const s of sets) {
    assert.ok(s.items.length >= 8 && s.items.length <= 10, s.id + ' item count ' + s.items.length);
    const answers = s.items.map((i) => lc(i.answer));
    assert.equal(new Set(answers).size, answers.length, s.id + ' duplicate answers');
    const bank = WB.bankOf(s);
    assert.equal(new Set(bank.map(lc)).size, bank.length, s.id + ' duplicate bank words');
    const extra = bank.length - s.items.length;
    assert.ok(extra >= 3 && extra <= 6, s.id + ' bank size ' + bank.length + ' for ' + s.items.length + ' items');
    const others = s.items.filter((i) => i.other).map((i) => lc(i.other));
    for (const e of s.extra || []) {
      assert.ok(!answers.includes(lc(e)) && !others.includes(lc(e)), s.id + ' extra overlaps: ' + e);
    }
    assert.ok(s.items.filter((i) => i.other).length >= 3, s.id + ' needs 3 items with other');
    for (const i of s.items) {
      assert.equal(i.text.split('___').length, 2, i.id + ' needs exactly one gap');
      assert.ok(i.text.indexOf('___') > 0, i.id + ' gap at the start');
      assert.ok(!i.text.includes('<'), i.id + ' has <');
      assert.ok(!/\b(a|an)\s+___/i.test(i.text), i.id + ' a/an before the gap');
      if (i.other) assert.notEqual(lc(i.other), lc(i.answer), i.id + ' other equals answer');
    }
  }
});

test('every section in scope is covered', () => {
  const covered = new Set(sets.flatMap((s) => s.sections));
  for (const sec of WB.SECTIONS) assert.ok(covered.has(sec), 'no set covers ' + sec);
});
