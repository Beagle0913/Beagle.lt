'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load');
const PC = load();
const E = PC.engine;
const LANGS = ['lt', 'en'];
const N = 24;

const solve = (i, p) => PC.calc.defs[i].solve(p).a;
const near = (got, want, tol, msg) => assert.ok(Math.abs(got - want) <= tol, `${msg || ''} got ${got}, want ${want} ± ${tol}`);

test('every generator, 300 seeded runs per language: finite answer, clean text', () => {
  for (let i = 0; i < N; i++) {
    for (const l of LANGS) {
      for (let s = 1; s <= 300; s++) {
        const p = PC.gen.generate(i, l, E.seeded(s * 7919 + i));
        const where = `gen ${i} ${l} seed ${s}`;
        assert.ok(Number.isFinite(p.a), where + ' answer');
        assert.ok(p.q.trim() && p.tag.trim(), where);
        assert.ok(p.s.length >= 2, where + ' steps');
        for (const t of [p.q, p.tag, ...p.s, E.fmt(p.a, 3, l)]) {
          assert.equal(/NaN|undefined|Infinity|\[object/.test(t), false, where + ': ' + t);
        }
        if (l === 'en') assert.equal(/\d,\d/.test(p.q.replace(/\d{1,3}(,\d{3})/g, '')), false, where + ' decimal comma in English: ' + p.q);
      }
    }
  }
});

test('both languages give the same number for the same random draw', () => {
  for (let i = 0; i < N; i++) {
    for (let s = 1; s <= 300; s++) {
      const a = PC.gen.generate(i, 'lt', E.seeded(s + i * 1000));
      const b = PC.gen.generate(i, 'en', E.seeded(s + i * 1000));
      assert.equal(a.a, b.a, `gen ${i} seed ${s}`);
      assert.equal(a.u, b.u);
      assert.equal(a.tol, b.tol);
      assert.equal(a.abs, b.abs);
      assert.equal(a.s.length, b.s.length);
    }
  }
});

test('drawn numbers are language independent and render() is deterministic', () => {
  for (let i = 0; i < N; i++) {
    const p = PC.gen.draw(i, E.seeded(42));
    assert.deepEqual(load.plain(p), load.plain(PC.gen.draw(i, E.seeded(42))));
    assert.deepEqual(load.plain(PC.gen.render(i, 'lt', p)), load.plain(PC.gen.render(i, 'lt', p)));
  }
});

test('numbers in the text follow the language', () => {
  const p = { m: 250, h: 7.5 };
  assert.match(PC.gen.render(0, 'lt', p).q, /7,5 m/);
  assert.match(PC.gen.render(0, 'en', p).q, /7\.5 m/);
  assert.match(PC.gen.render(0, 'lt', p).s[1], /9,81/);
  assert.match(PC.gen.render(0, 'en', p).s[1], /9\.81/);
});

// A random source that returns the values that make rnd/pick produce the wanted numbers.
function scripted(calls) {
  const rs = calls.map((c) => {
    if (c[0] === 'rnd') { const [, a, b, s, v] = c; const n = Math.round((b - a) / s); return (Math.round((v - a) / s) + 0.5) / (n + 1); }
    const [, arr, v] = c; return (arr.indexOf(v) + 0.5) / arr.length;
  });
  let k = 0;
  return () => { assert.ok(k < rs.length, 'more random draws than scripted'); return rs[k++]; };
}

test('scripted draws reach the generators: lifting, Gibbs, Boltzmann, ice, threshold', () => {
  let p = PC.gen.generate(0, 'en', scripted([['rnd', 100, 900, 50, 200], ['rnd', 5, 50, 5, 20]]));
  near(p.a, 39.24, 1e-9);
  assert.match(p.q, /200 g bird/); assert.match(p.q, /20 m/);
  p = PC.gen.generate(18, 'lt', scripted([['rnd', -80, 80, 5, 40], ['rnd', -200, 200, 10, 120], ['pick', [25, 37], 25]]));
  near(p.a, 4.22, 0.03);
  p = PC.gen.generate(17, 'en', scripted([['pick', [16, 32, 64, 100, 128, 256], 64], ['pick', [2, 3, 4, 6], 4]]));
  near(p.a, 1.225e-21, 0.01e-21);
  p = PC.gen.generate(13, 'en', scripted([['pick', [-20, -15, -10, -5, 5, 10, 15, 20], -10]]));
  near(p.a, -0.70, 0.02);
  p = PC.gen.generate(19, 'lt', scripted([['rnd', 20, 80, 5, 40], ['rnd', 60, 200, 10, 120]]));
  near(p.a, 333.3, 0.05);
});

test('fixed values: work and heat', () => {
  near(solve(0, { m: 200, h: 20 }), 39.24, 1e-9, 'lifting');
  near(solve(2, { p: 30, dV: 3.3 }), -99, 1e-9, 'constant external pressure');
  near(solve(3, { gas: 0, M: 16.04, m: 4.5, T: 310, V1: 12.7, dV: 3.3 }), -167, 1, 'isothermal');
  near(solve(4, { m: 1.0, t: 20 }), -81.2, 0.5, 'combustion work');
  near(solve(6, { m: 100, q: 1.0 }), 2.39, 0.02, 'temperature change');
  near(solve(8, { P: 25, h: 1 }), 5.77, 0.02, 'glucose mass');
  near(solve(10, { A: -2808, B: -1344 }), -120, 1e-9, 'Hess');
  near(solve(11, { H: 21.8, a1: 177, b1: 79.9, c1: 187, d1: 75.3, t2: 60 }), 21.99, 0.01, 'Kirchhoff');
});

test('fixed values: entropy', () => {
  near(solve(12, { m: 100, t: 37 }), 5.03, 0.01, 'entropy at constant T');
  near(solve(13, { t: -10 }), -0.70, 0.02, 'ice -10');
  near(solve(13, { t: 10 }), 0.91, 0.02, 'ice +10');
  near(solve(14, { m: 100, t1: 20, t2: 37 }), 23.5, 0.2, 'heating entropy');
  near(solve(15, { tv: 75.5, H: 509, dC: 6.28, t: 25 }), 0.477, 0.002, 'transition entropy');
  near(solve(17, { N: 64, g: 4 }), 1.225e-21, 0.01e-21, 'Boltzmann');
});

test('fixed values: Gibbs energy, equilibrium, electrochemistry, membranes', () => {
  near(solve(18, { H: 40, S: 120, t: 25 }), 4.22, 0.03, 'Gibbs');
  near(solve(19, { H: 40, S: 120 }), 333.3, 0.05, 'threshold T');
  near(solve(20, { G: -30.5, T: 310 }), 1.38e5, 0.03e5, 'K');
  near(solve(21, { G: -30.5, Q: 1e-3, T: 310 }), -48.3, 0.1, 'ΔG with Q');
  near(solve(22, { cell: 0 }), -177.5, 0.5, 'EMF');
  near(solve(23, { ion: 0, cin: 100, cout: 10 }), -61.5, 0.2, 'membrane');
});

test('the other generators match hand calculations', () => {
  near(solve(1, { w: 500, q: 80 }), -580, 1e-9);
  near(solve(5, { m: 100, t1: 20, t2: 60 }), 16.72, 1e-9);
  near(solve(7, { m: 1000, dT: 50, P: 2000 }), 104.5, 1e-9);
  near(solve(9, { q: 4 }), 4000 / 44 * 18.02 / 1000, 1e-12);
  near(solve(16, {}), 6 * 213.74 + 6 * 69.91 - 6 * 205.91 - 212.1, 1e-9);
  assert.ok(solve(16, {}) > 254 && solve(16, {}) < 255);
});

test('each generator has a unit, and tolerances are sensible', () => {
  for (const d of PC.calc.defs) {
    assert.equal(typeof d.unit, 'string');
    if (d.tol !== undefined) assert.ok(d.tol > 0 && d.tol <= 0.05);
    if (d.abs !== undefined) assert.ok(d.abs > 0 && d.abs < 1);
  }
});

test('the answer shown is accepted by the checker for every generator', () => {
  for (let i = 0; i < N; i++) {
    for (let s = 1; s <= 50; s++) {
      const p = PC.gen.generate(i, 'en', E.seeded(s * 31 + i));
      assert.equal(E.judge(p.a, p.a, p.tol, p.abs), 'right', `gen ${i} seed ${s}`);
      // the typed rounded answer in both notations
      for (const l of LANGS) {
        const typed = E.fmt(p.a, 4, l).replace(/<sup>(.*)<\/sup>/, 'e$1').replace('·10', '').replace('−', '-');
        const v = E.parse(typed.replace(/e(-?\d)/, 'e$1'));
        assert.ok(v !== null, `gen ${i} typed ${typed}`);
        assert.equal(E.judge(v, p.a, p.tol, p.abs), 'right', `gen ${i} seed ${s} typed ${typed}`);
      }
    }
  }
});
