'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load');
const PC = load();
const LANGS = ['lt', 'en'];

test('48 theory questions per language, each well formed', () => {
  for (const l of LANGS) {
    const t = PC.data[l].test;
    assert.equal(t.length, 48, l);
    t.forEach((q, i) => {
      const where = l + ' #' + (i + 1);
      assert.equal(typeof q[0], 'string', where);
      assert.ok(q[0].trim(), where);
      assert.equal(q[1].length, 4, where + ' options');
      assert.equal(new Set(q[1]).size, 4, where + ' distinct options');
      for (const o of q[1]) assert.ok(typeof o === 'string' && o.trim(), where + ' option');
      assert.ok(Number.isInteger(q[2]) && q[2] >= 0 && q[2] < 4, where + ' correct index');
      assert.ok(typeof q[3] === 'string' && q[3].trim(), where + ' explanation');
    });
  }
});

test('both languages agree on the right option index of every question', () => {
  PC.data.lt.test.forEach((q, i) => assert.equal(PC.data.en.test[i][2], q[2], '#' + (i + 1)));
});

test('20 recognition items per language, each pointing at an existing formula', () => {
  for (const l of LANGS) {
    const { rec, formulas } = PC.data[l];
    assert.equal(rec.length, 20, l);
    rec.forEach((r, i) => {
      assert.ok(r[0].trim() && r[2].trim(), l + ' #' + (i + 1));
      assert.ok(Object.prototype.hasOwnProperty.call(formulas, r[1]), l + ' #' + (i + 1) + ' key ' + r[1]);
    });
  }
  assert.deepEqual(PC.data.lt.rec.map((r) => r[1]), PC.data.en.rec.map((r) => r[1]));
});

test('the formula maps have identical keys in both languages', () => {
  assert.deepEqual(Object.keys(PC.data.lt.formulas).sort(), Object.keys(PC.data.en.formulas).sort());
  assert.equal(Object.keys(PC.data.lt.formulas).length, 20);
  for (const l of LANGS) for (const v of Object.values(PC.data[l].formulas)) assert.ok(v.trim());
});

test('there are 24 generators with titles in both languages', () => {
  assert.equal(PC.calc.count, 24);
  assert.equal(PC.calc.defs.length, 24);
  assert.equal(PC.gen.count, 24);
  for (let i = 0; i < 24; i++) for (const l of LANGS) assert.ok(PC.gen.title(i, l).trim());
});

test('both interface string sets have the same keys', () => {
  assert.deepEqual(Object.keys(PC.data.lt.ui).sort(), Object.keys(PC.data.en.ui).sort());
  for (const l of LANGS) {
    const ui = PC.data[l].ui;
    for (const [k, v] of Object.entries(ui)) {
      if (k === 'tabs') assert.deepEqual(Object.keys(v).sort(), ['calc', 'rec', 'test']);
      else assert.ok(typeof v === 'function' || (typeof v === 'string' && v.trim()), l + ' ' + k);
    }
  }
});

test('content markup is only <sub>, <sup>, <b>, balanced', () => {
  const all = [];
  for (const l of LANGS) {
    const d = PC.data[l];
    for (const q of d.test) all.push(q[0], ...q[1], q[3]);
    for (const r of d.rec) all.push(r[0], r[2]);
    all.push(...Object.values(d.formulas));
  }
  for (const s of all) {
    const tags = [...s.matchAll(/<(\/?)([a-z]+)>/gi)];
    let depth = 0;
    for (const m of tags) {
      assert.ok(['sub', 'sup', 'b'].includes(m[2]), 'tag ' + m[2] + ' in ' + s);
      depth += m[1] ? -1 : 1;
      assert.ok(depth >= 0, s);
    }
    assert.equal(depth, 0, s);
    assert.equal(/<[a-z!/]/i.test(s.replace(/<\/?(sub|sup|b)>/g, '')), false, 'stray tag in ' + s);
  }
});

test('English content uses English phase labels and a decimal point', () => {
  const en = JSON.stringify(PC.data.en);
  assert.equal(/\((k|d)\)/.test(en), false, 'Lithuanian phase labels (k)/(d)');
  assert.equal(/\d,\d/.test(JSON.stringify(PC.data.en.test)), false, 'decimal comma in English theory');
});
