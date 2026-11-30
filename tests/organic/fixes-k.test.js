'use strict';
// Regression tests for the second fact-check, Task K: u08 (alk), u09, u10, u11, u12, u13, u14 (plan 2026-12-01).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const load = require('./load.js');

const ORG = load();
const C = ORG.check;
const dir = path.join(__dirname, '..', '..', 'site', 'organic', 'units');
const U = {};
const unit = (id) => U[id] || (U[id] = load.unit(path.join(dir, id + '.js')));
const type = (u, id) => unit(u).types.find((x) => x.id === id);
const src = (u) => fs.readFileSync(path.join(dir, u + '.js'), 'utf8');
const txt = (x) => JSON.stringify(x);
// every generated problem of a type for seeds 1..n
function each(u, id, n, fn) {
  const ty = type(u, id);
  for (let seed = 1; seed <= n; seed++) fn(C.makeProblem(ty, seed), seed);
}
const noteText = (u) => txt(unit(u).notes) + txt(unit(u).summary);
const firstScheme = (p) => p.q.filter((b) => b.scheme)[0].scheme;

// ---- u08.alk / u10.sn2 / u11.chain: no beta-branched primary halide with a strong base ------------
test('K1 u08.alk: the haloalkane of a correct route is never isobutyl', () => {
  let multi = 0;
  each('u08', 'u08.alk', 1000, (p, seed) => {
    const st = p.steps[0];
    const good = Array.isArray(st.answer) ? st.answer : [st.answer];
    good.forEach((i) => {
      const smis = st.options[i].scheme.items.filter((x) => x.smi).map((x) => x.smi);
      smis.forEach((s) => assert.ok(!/^(Cl|Br|I)CC\(C\)C$/.test(s) && !/^CC\(C\)C(Cl|Br|I)$/.test(s), 'seed ' + seed + ': ' + s));
    });
    if (good.length > 1) multi++;
  });
  assert.ok(multi > 20, 'several-route problems still occur (' + multi + ')');
});

test('K2 u10.sn2: no isobutyl halide (beta-branched primary) among the substrates', () => {
  const seen = new Set();
  each('u10', 'u10.sn2', 800, (p, seed) => {
    const s = firstScheme(p).items[0].smi;
    seen.add(s);
    assert.ok(!/^CC\(C\)C(Cl|Br|I)$/.test(s), 'seed ' + seed + ': ' + s);
  });
  assert.ok(seen.size >= 15, 'many substrates still occur (' + seen.size + ')');
});

test('K3 u11.chain: the haloalkane start is never a beta-branched primary halide', () => {
  const bad = /^(CC\(C\)CBr|CCC\(C\)CBr|BrCC1CCCCC1|BrCC1CCCC1)$/;
  let hal = 0;
  each('u11', 'u11.chain', 800, (p, seed) => {
    const first = firstScheme(p).items[0].smi;
    assert.ok(!bad.test(first), 'seed ' + seed + ': ' + first);
    if (/Br|Cl|I/.test(first)) hal++;
  });
  assert.ok(hal > 100, 'haloalkane starts still occur (' + hal + ')');
});

// ---- u09.rate -----------------------------------------------------------------------------------
test('K4 u09.rate never compares benzonitrile with (trifluoromethyl)- or (trichloromethyl)benzene', () => {
  let n = 0;
  each('u09', 'u09.rate', 800, (p, seed) => {
    const mol = p.q.filter((b) => b.mol)[0].mol;
    const caps = mol.map((m) => txt(m.caption));
    const cn = caps.some((c) => /benzenkarbonitrilas/.test(c));
    const cx = caps.some((c) => /trifluormetilbenzenas|trichlormetilbenzenas/.test(c));
    assert.ok(!(cn && cx), 'seed ' + seed + ': ' + caps.join(' | '));
    if (cn || cx) n++;
  });
  assert.ok(n > 50, 'both substituents are still used separately (' + n + ')');
});

// ---- u10.compete --------------------------------------------------------------------------------
test('K5 u10.compete: hydroxide on secondary/tertiary halides is KOH in ethanol with heating, never mixed NaOH / water / ethanol', () => {
  let ko = 0, na = 0;
  each('u10', 'u10.compete', 800, (p, seed) => {
    const arrow = firstScheme(p).items.filter((x) => x.arrow)[0];
    const cond = txt(arrow);
    assert.ok(!/H2O, C2H5OH/.test(cond), 'seed ' + seed + ': ' + cond);
    const cls = /secondary/.test(txt(p.q[0])) ? 's' : /tertiary/.test(txt(p.q[0])) ? 't' : 'p';
    if (/KOH/.test(cond)) { ko++; assert.ok(cls !== 'p' && /C2H5OH/.test(cond), 'seed ' + seed + ': ' + cond); }
    if (/NaOH/.test(cond)) { na++; assert.ok(cls === 'p' && /H2O/.test(cond) && !/C2H5OH/.test(cond), 'seed ' + seed + ': ' + cond); }
  });
  assert.ok(ko > 30 && na > 10, 'both conditions occur (' + ko + ', ' + na + ')');
});

// ---- u10.unreact / notes: vinyl halide to alkyne needs a very strong base -------------------------
test('K6 u10: the vinyl halide to alkyne step names NaNH2 or KOH at about 200 C, not concentrated alkali', () => {
  const s = src('u10');
  assert.ok(!/koncentruotas šarmas|concentrated alkali|koncentruotu šarmų/.test(s));
  assert.ok(/NaNH2 arba KOH \(~200 °C\)/.test(s) && /NaNH2 or KOH at about 200 °C/.test(s));
  const b = txt(type('u10', 'u10.unreact').bank.filter((x) => x.id === 'u10.unreact.4'));
  assert.ok(/NaNH2/.test(b) && !/"NaOH"/.test(b) && /CC#C/.test(b));
});

// ---- u11: SOCl2 with pyridine ---------------------------------------------------------------------
test('K7 u11 notes: SN2 with inversion is stated for SOCl2 with pyridine', () => {
  const t = noteText('u11');
  assert.ok(/\$SOCl2\$ \(su piridinu\)/.test(t) && /\$SOCl2\$ \(with pyridine\)/.test(t));
  assert.ok(!/\$PBr3\$ ir \$SOCl2\$ pirminiai/.test(t) && !/\$PBr3\$ and \$SOCl2\$, primary/.test(t));
});

// ---- u12 ----------------------------------------------------------------------------------------
test('K8 u12.acid: the comparison uses "nei" with the nominative, never "uz"', () => {
  let n = 0;
  each('u12', 'u12.acid', 1000, (p, seed) => {
    const t = txt(p);
    const m = t.match(/Kodėl šioje eilėje [^"?]*\?/g) || [];
    m.forEach((x) => { n++; assert.ok(/ stipresnė rūgštis nei /.test(x) && !/ už /.test(x), 'seed ' + seed + ': ' + x); });
  });
  assert.ok(n > 300, 'the question was drawn ' + n + ' times');
});

test('K9 u12.chain: the carbonyl word matches the alkyne (aldehyde for ethyne, methyl ketone otherwise)', () => {
  let ald = 0, ket = 0;
  each('u12', 'u12.chain', 400, (p, seed) => {
    const t = txt(p.steps[0].solution);
    if (/etanal/.test(t)) { ald++; assert.ok(!/metilketon/.test(t), 'seed ' + seed); }
    else if (/metilketon/.test(t)) ket++;
  });
  assert.ok(ald > 5 && ket > 20, ald + ' / ' + ket);
});

test('K10 u12.polyol.8 and the polyol rule: the alkali claim carries the pKa sentence', () => {
  const t = txt(type('u12', 'u12.polyol').bank.filter((b) => b.id === 'u12.polyol.8')) + noteText('u12');
  const lt = (t.match(/aiškiai juos atskiria \$Cu\(OH\)2\$/g) || []).length;
  const en = (t.match(/only \$Cu\(OH\)2\$ separates them clearly/g) || []).length;
  assert.ok(lt >= 2 && en >= 2, lt + ' / ' + en);
});

// ---- u13 ----------------------------------------------------------------------------------------
test('K11 u13: hemiacetalis, not pusacetalis; the protonated carbonyl is written C=OH+', () => {
  const s = src('u13');
  assert.ok(!/pusacetal|pusketal/i.test(s));
  assert.ok(!/O\^\+\^−H/.test(s));
  const b = type('u13', 'u13.order').bank.find((x) => x.id === 'u13.order.6');
  assert.ok(/hemiacetalis/.test(txt(b.why)) && /\$C=OH\+\$/.test(txt(b.steps[1].solution)));
});

// ---- u14 ----------------------------------------------------------------------------------------
test('K12 u14.hydroxy: the closing sentence names only the acids that are in the set', () => {
  let eps = 0, noEps = 0;
  each('u14', 'u14.hydroxy', 600, (p, seed) => {
    if (p.steps.length !== 1) return;                      // the lactone-ring branch has more steps
    const sol = p.steps[0].solution;
    const lt = sol.lt || '', en = sol.en || '';
    const set = (lt.match(/padėtys: ([^.]*)\./) || [])[1] || '';
    const pos = (set.match(/\d+/g) || []).map(Number);
    const tail = lt.split('netinkamus žiedus:')[1] || '';
    const tailEn = en.split('unsuitable rings:')[1] || '';
    assert.ok(tail && tailEn, 'seed ' + seed + ': ' + lt);
    [[2, 'α'], [3, 'β'], [6, 'ε']].forEach(([k, g]) => {
      const has = pos.indexOf(k) >= 0;
      assert.strictEqual(tail.indexOf(g) >= 0, has, 'seed ' + seed + ' ' + g + ': ' + lt);
      assert.strictEqual(tailEn.indexOf(g) >= 0, has, 'seed ' + seed + ' EN ' + g);
    });
    if (pos.indexOf(6) >= 0) eps++; else noEps++;
  });
  assert.ok(eps > 10 && noEps > 10, eps + ' / ' + noEps);
});
