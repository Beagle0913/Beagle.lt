'use strict';
// Regression tests for the fact-check fixes of u15 and the labs (plan 2026-12-01, Task L).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', '..', 'site', 'organic', 'units');
const src = (f) => fs.readFileSync(path.join(DIR, f + '.js'), 'utf8');
// text of one problem: from its id to the next problem id (or end of file)
const problem = (f, id) => {
  const s = src(f);
  const i = s.indexOf("id: '" + id + "'");
  assert.ok(i >= 0, id + ' exists');
  const rest = s.slice(i + 10);
  const m = rest.search(/\n\s*(?:\{\s*)?id: '/);
  return m < 0 ? rest : rest.slice(0, m);
};

test('u15.scheme.3: the nitrile is partially hydrolysed to the amide', () => {
  const p = problem('u15', 'u15.scheme.3');
  assert.ok(p.includes('dalinai hidrolizuojamas rūgštyje iki amido'));
  assert.ok(p.includes('partially hydrolysed in acid to the amide'));
  assert.ok(!/D hidrolizuojamas rūgštyje \(E\)/.test(p));
});

test('l2.prove.3: wording and hint', () => {
  const p = problem('l2', 'l2.prove.3');
  assert.ok(!p.includes('atliekų'));
  assert.ok(p.includes('kita mišinio sudedamoji dalis'));
  assert.ok(p.includes('daug vandens rodiklį sumažina'));
  assert.ok(p.includes('a lot of water brings the index down'));
  assert.ok(!p.includes('Kuris skystis turi mažesnį rodiklį'));
  assert.ok(p.includes('Kurio skysčio rodiklis gerokai mažesnis už acetono?'));
});

test('l6.order.8: anhydrous CuSO4 dries ethanol, it does not give absolute ethanol', () => {
  const p = problem('l6', 'l6.order.8');
  assert.ok(!p.includes('Gaunate absoliutų etanolį chemiškai'));
  assert.ok(!/You make absolute ethanol/.test(p));
  assert.ok(p.includes('absoliutaus etanolio negauname'));
  assert.ok(p.includes('does not give absolute ethanol'));
});

test('l6.apparatus.7: the foil belongs to the ethene preparation', () => {
  const p = problem('l6', 'l6.apparatus.7');
  assert.ok(p.includes('Eteno gavimo'));
  assert.ok(p.includes('ethene reaction mixture'));
  assert.ok(!/ftalio|phthalic/.test(p));
});

test('l5.apparatus.1: Biuchnerio piltuvas, no Büchnerio in Lithuanian text', () => {
  const s = src('l5');
  assert.ok(s.includes("'Biuchnerio piltuvas', 'Büchner funnel'"));
  assert.ok(!s.includes('Büchnerio'));
  for (const f of ['l1', 'l2', 'l3', 'l4', 'l6']) assert.ok(!src(f).includes('Büchnerio'), f);
});
