'use strict';
// Plays the trainer through the real ui.js against a small fake DOM (see fakedom.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot, findAll } = require('./fakedom');
const load = require('./load');
const PC0 = load();
const E0 = PC0.engine;

const strip = (s) => s.replace(/<\/?(sub|sup|b)>/g, '');
const cls = (n, c) => n.classList.contains(c);
const opts = (t) => findAll(t.card, (e) => e.localName === 'button' && cls(e, 'opt'));
const btn = (t, text) => findAll(t.card, (e) => e.localName === 'button' && e.textContent === text)[0];
const tab = (t, m) => t.tabs.children.find((b) => b.dataset.m === m);
const langBtn = (t, l) => t.langs.children.find((b) => b.dataset.lang === l);
const qText = (t) => findAll(t.card, (e) => cls(e, 'q'))[0].textContent;
const exp = (t) => findAll(t.card, (e) => cls(e, 'exp'));
const input = (t) => findAll(t.card, (e) => e.localName === 'input')[0];
const form = (t) => findAll(t.card, (e) => e.localName === 'form')[0];
const select = (t) => findAll(t.extra, (e) => e.localName === 'select')[0];
const submit = (t, text) => { input(t).value = text; return form(t).fire('submit', {}); };
const theoryItem = (t, lang) => PC0.data[lang].test.find((q) => strip(q[0]) === qText(t));
const pressed = (b) => b.getAttribute('aria-pressed');

function pickType(t, i) { const s = select(t); s.value = String(i); s.fire('change', {}); }

test('starts in Lithuanian on the theory test with an unanswered card', () => {
  const t = boot();
  assert.equal(t.doc.documentElement.lang, 'lt');
  assert.equal(t.doc.title, 'Fizikinė chemija');
  assert.equal(t.score.textContent, '0 teisingai iš 0');
  assert.equal(t.extra.textContent, '48 klausimai');
  assert.equal(opts(t).length, 4);
  assert.ok(theoryItem(t, 'lt'), 'question is from the Lithuanian set');
  assert.deepEqual(t.tabs.children.map(pressed), ['true', 'false', 'false']);
  assert.deepEqual(t.langs.children.map(pressed), ['true', 'false']);
  assert.equal(exp(t).length, 0);
  assert.deepEqual(t.tabs.children.map((b) => b.textContent), ['Teorijos testas', 'Kuri formulė?', 'Uždaviniai']);
});

test('theory test: right answer, wrong answer, explanation, counter, wrong item returns 4 places later', () => {
  const t = boot({ rand: E0.seeded(11) });
  let item = theoryItem(t, 'lt');
  opts(t).find((b) => b.textContent === strip(item[1][item[2]])).click();
  assert.ok(cls(opts(t).find((b) => b.textContent === strip(item[1][item[2]])), 'good'));
  assert.ok(opts(t).every((b) => b.disabled));
  assert.equal(t.score.textContent, '1 teisingai iš 1');
  assert.ok(exp(t)[0].textContent.startsWith('Teisingai.'));
  assert.ok(exp(t)[0].textContent.includes(strip(item[3])));
  opts(t)[0].click();   // clicking after the answer does nothing
  assert.equal(t.score.textContent, '1 teisingai iš 1');
  btn(t, 'Kitas').click();

  item = theoryItem(t, 'lt');
  const rightText = strip(item[1][item[2]]);
  const wrong = opts(t).find((b) => b.textContent !== rightText);
  const wrongText = wrong.textContent;
  wrong.click();
  assert.ok(cls(opts(t).find((b) => b.textContent === wrongText), 'wrong'));
  assert.ok(cls(opts(t).find((b) => b.textContent === rightText), 'good'));
  assert.equal(t.score.textContent, '1 teisingai iš 2');
  assert.ok(exp(t)[0].textContent.startsWith('Neteisingai.'));
  const missed = qText(t);
  const seen = [];
  for (let k = 0; k < 5; k++) {
    btn(t, 'Kitas').click();
    seen.push(qText(t));
    opts(t)[0].click();
  }
  assert.equal(seen.indexOf(missed), 4, 'the missed question is the fifth one after it');
});

test('which formula: four formula options, the right one among them, own counter', () => {
  const t = boot({ rand: E0.seeded(5) });
  tab(t, 'rec').click();
  assert.deepEqual(t.tabs.children.map(pressed), ['false', 'true', 'false']);
  assert.equal(t.score.textContent, '0 teisingai iš 0');
  assert.equal(t.extra.textContent, '20 sąlygų');
  assert.ok(t.hint.textContent.startsWith('Čia nereikia skaičiuoti'));
  const o = opts(t);
  assert.equal(o.length, 4);
  assert.ok(o.every((b) => cls(b, 'fm')));
  const item = PC0.data.lt.rec.find((r) => strip(r[0]) === qText(t));
  const want = strip(PC0.data.lt.formulas[item[1]]);
  assert.equal(new Set(o.map((b) => b.textContent)).size, 4);
  o.find((b) => b.textContent === want).click();
  assert.equal(t.score.textContent, '1 teisingai iš 1');
  assert.ok(exp(t)[0].textContent.includes(strip(item[2])));
  tab(t, 'test').click();
  assert.equal(t.score.textContent, '0 teisingai iš 0', 'the test counter is separate');
  tab(t, 'rec').click();
  assert.equal(t.score.textContent, '1 teisingai iš 1', 'the formula counter was kept');
});

test('formula markup becomes elements, not text', () => {
  const t = boot({ rand: E0.seeded(5) });
  tab(t, 'rec').click();
  const subs = findAll(t.card, (e) => e.localName === 'sub' || e.localName === 'sup');
  assert.ok(subs.length > 0);
  assert.equal(t.card.textContent.includes('<sub>'), false);
});

test('problems: selector, wrong, right, sign only, number needed, show solution', () => {
  const t = boot({ rand: E0.seeded(2) });
  tab(t, 'calc').click();
  assert.equal(select(t).children.length, 25);
  assert.equal(select(t).children[0].textContent, 'Visi tipai atsitiktinai');
  assert.ok(t.hint.textContent.includes('1,2e-21'));

  pickType(t, 0);   // lifting
  const lift = () => { const m = qText(t).match(/(\d+) g masės.*?į (\d+) m/); return +m[1] / 1000 * 9.81 * +m[2]; };
  assert.equal(findAll(t.card, (e) => cls(e, 'tag'))[0].textContent, '1 · Kėlimo darbas');

  // not a number: nothing counted
  let ev = submit(t, 'abc');
  assert.equal(ev.defaultPrevented, true);
  assert.ok(exp(t)[0].textContent.includes('Įrašyk skaičių.'));
  assert.equal(t.score.textContent, '0 teisingai iš 0');

  // wrong
  submit(t, '1');
  assert.ok(exp(t)[0].textContent.startsWith('Neteisingai.'));
  assert.ok(exp(t)[0].textContent.includes('Atsakymas:'));
  assert.equal(findAll(t.card, (e) => e.localName === 'ol').length, 1);
  assert.ok(findAll(t.card, (e) => e.localName === 'li').length >= 2);
  assert.equal(t.score.textContent, '0 teisingai iš 1');
  submit(t, '1');   // a second check is ignored
  assert.equal(t.score.textContent, '0 teisingai iš 1');

  // right, typed with a decimal comma
  btn(t, 'Kitas uždavinys').click();
  submit(t, String(+lift().toFixed(3)).replace('.', ','));
  assert.ok(exp(t)[0].textContent.startsWith('Teisingai.'));
  assert.equal(t.score.textContent, '1 teisingai iš 2');

  // sign only (work at constant external pressure)
  pickType(t, 2);
  const m = qText(t).match(/padidėja (\S+) L.*? (\d+) kPa/);
  const a = +m[1].replace(',', '.') * +m[2];
  submit(t, String(a).replace('.', ','));
  assert.ok(exp(t)[0].textContent.startsWith('Skaičius geras, bet ženklas ne tas.'));
  assert.equal(t.score.textContent, '1 teisingai iš 3');

  // Unicode minus is accepted
  btn(t, 'Kitas uždavinys').click();
  const m2 = qText(t).match(/padidėja (\S+) L.*? (\d+) kPa/);
  submit(t, '−' + String(+m2[1].replace(',', '.') * +m2[2]).replace('.', ','));
  assert.ok(exp(t)[0].textContent.startsWith('Teisingai.'));
  assert.equal(t.score.textContent, '2 teisingai iš 4');

  // show solution: attempted, not right
  btn(t, 'Kitas uždavinys').click();
  btn(t, 'Rodyti sprendimą').click();
  assert.ok(exp(t)[0].textContent.startsWith('Sprendimas:'));
  assert.equal(t.score.textContent, '2 teisingai iš 5');
  btn(t, 'Rodyti sprendimą').click();
  assert.equal(t.score.textContent, '2 teisingai iš 5');

  // all types at random again
  pickType(t, -1);
  assert.equal(exp(t).length, 0);
});

test('the typed answer is never shown back on the page', () => {
  const t = boot({ rand: E0.seeded(2) });
  tab(t, 'calc').click();
  submit(t, '<b>zzz</b>');
  assert.equal(t.card.textContent.includes('zzz'), false);
  submit(t, '12345.678');
  assert.equal(t.card.textContent.includes('12345'), false);
});

test('language buttons switch the whole page, write beagle-lang and keep the item', () => {
  const t = boot({ rand: E0.seeded(7) });
  const item = theoryItem(t, 'lt');
  const idx = PC0.data.lt.test.indexOf(item);
  opts(t).find((b) => b.textContent === strip(item[1][item[2]])).click();
  langBtn(t, 'en').click();
  assert.equal(t.store['beagle-lang'], 'en');
  assert.equal(t.doc.documentElement.lang, 'en');
  assert.equal(t.doc.title, 'Physical chemistry');
  assert.equal(t.score.textContent, '1 right out of 1');
  assert.deepEqual(t.tabs.children.map((b) => b.textContent), ['Theory test', 'Which formula?', 'Problems']);
  assert.deepEqual(t.langs.children.map(pressed), ['false', 'true']);
  assert.equal(t.doc.ids.lead.textContent, 'Theory questions, formula recognition and calculation problems. Questions you get wrong come back later; the numbers in the problems change every time.');
  const en = PC0.data.en.test[idx];
  assert.equal(qText(t), strip(en[0]));
  assert.ok(cls(opts(t).find((b) => b.textContent === strip(en[1][en[2]])), 'good'), 'answered state kept');
  assert.ok(exp(t)[0].textContent.startsWith('Correct.'));
  assert.ok(exp(t)[0].textContent.includes(strip(en[3])));
  assert.equal(t.extra.textContent, '48 questions');
  // back to Lithuanian
  langBtn(t, 'lt').click();
  assert.equal(t.store['beagle-lang'], 'lt');
  assert.equal(t.doc.documentElement.lang, 'lt');
  assert.equal(qText(t), strip(item[0]));
});

test('problems keep their numbers when the language changes; English uses a decimal point', () => {
  const t = boot({ rand: E0.seeded(3) });
  tab(t, 'calc').click();
  pickType(t, 2);
  const lt = qText(t);
  const num = lt.match(/padidėja (\S+) L/)[1];
  langBtn(t, 'en').click();
  const en = qText(t);
  assert.ok(en.includes('A gas expands by ' + num.replace(',', '.') + ' L'), en);
  assert.equal(select(t).children[0].textContent, 'All types at random');
  assert.equal(select(t).value, '2');
  assert.ok(t.hint.textContent.includes('1.2e-21'));
  submit(t, '−' + String(+(+num.replace(',', '.') * +en.match(/of (\d+) kPa/)[1]).toFixed(3)));
  assert.ok(exp(t)[0].textContent.startsWith('Correct.'));
  assert.match(exp(t)[0].textContent, /Answer: −\d+(\.\d+)? J/);
  assert.equal(t.score.textContent, '1 right out of 1');
});

test('the saved site language is used at start; blocked storage falls back to Lithuanian', () => {
  const en = boot({ stored: { 'beagle-lang': 'en' } });
  assert.equal(en.doc.documentElement.lang, 'en');
  assert.equal(en.score.textContent, '0 right out of 0');
  assert.deepEqual(en.langs.children.map(pressed), ['false', 'true']);
  const junk = boot({ stored: { 'beagle-lang': '<b>' } });
  assert.equal(junk.doc.documentElement.lang, 'lt');
  const blocked = boot({ noStorage: true });
  assert.equal(blocked.doc.documentElement.lang, 'lt');
  langBtn(blocked, 'en').click();   // must not throw
  assert.equal(blocked.doc.documentElement.lang, 'en');
});

test('nothing but beagle-lang is ever written to storage', () => {
  const t = boot({ rand: E0.seeded(9) });
  opts(t)[0].click();
  tab(t, 'calc').click();
  submit(t, '5');
  langBtn(t, 'en').click();
  assert.deepEqual(Object.keys(t.store), ['beagle-lang']);
  assert.equal(t.doc.styleWrites.length, 0);
});
