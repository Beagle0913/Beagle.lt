'use strict';
// Regression tests for the second fact-check, Task J (u01 to u07 and u16; plan 2026-12-01).
const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const load = require('./load.js');

const ORG = load();
const { chem, check: C } = ORG;
const units = {};
const unit = (id) => units[id] || (units[id] = load.unit(path.join(__dirname, '..', '..', 'site', 'organic', 'units', id + '.js')));
const J = (x) => JSON.stringify(x);
const type = (u, id) => unit(u).types.find((x) => x.id === id);
const bankItem = (u, t, id) => type(u, t).bank.find((b) => b.id === id);

// the centre of a drawn radical or cation (the neutral or positive bracket carbon with fewer than 3 H):
// its kind ('benzylic', 'allylic', 'alkyl') and its degree (number of carbon neighbours)
function centre(smi) {
  const m = chem.parse(smi);
  const i = m.atoms.findIndex((a) => a.bracket && a.el === 'C' && !a.aromatic && a.charge >= 0);
  assert.ok(i >= 0, 'centre of ' + smi);
  const nb = m.nbr[i];
  const dbl = (j) => m.bonds.some((b) => b.order === 2 && (b.a === j || b.b === j) && !m.atoms[j].aromatic);
  const kind = nb.some((j) => m.atoms[j].aromatic) ? 'benzylic' : nb.some((j) => dbl(j)) ? 'allylic' : 'alkyl';
  return { kind, deg: nb.filter((j) => m.atoms[j].el === 'C').length, cation: m.atoms[i].charge === 1 };
}

test('u01: citric acid systematic name and "iš benzeno ir tolueno"', () => {
  const s = J(unit('u01'));
  assert.ok(s.indexOf('2-hidroksi-1,2,3-propantrikarboksirūgštis') >= 0);
  assert.ok(s.indexOf('2-hidroksipropan-1,2,3-trikarboksirūgštis') < 0);
  assert.ok(s.indexOf('iš benzeno ir tolueno') >= 0 && s.indexOf('toluenų') < 0);
});

test('u02.nohyb.8: the 3d explanation is the course explanation; sulfoxide valence sentence', () => {
  const it = bankItem('u02', 'u02.nohyb', 'u02.nohyb.8');
  assert.ok(it.steps[1].options[0].text.lt.indexOf('Pagal kurso aiškinimą') === 0);
  assert.ok(/By the course/.test(it.steps[1].options[0].text.en));
  assert.ok(/Pagal kurso aiškinimą/.test(it.steps[1].solution.lt) && /By the course/.test(it.steps[1].solution.en));
  assert.ok(/Pagal kurso aiškinimą/.test(it.why.lt) && /By the course/.test(it.why.en));
  assert.ok(J(it).indexOf('sulfokside du viengubieji ryšiai su $C$ ir dvigubasis $S=O$ ryšys, iš viso 4') >= 0);
});

test('u03.stab: a radical list never holds an allylic and a benzylic radical', () => {
  const ty = type('u03', 'u03.stab');
  let radicals = 0, cations = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const p = C.makeProblem(ty, seed);
    const smis = p.steps[0].options.map((o) => o.mol.smi);
    if (smis.some((x) => /-\]/.test(x))) continue; // carbanions
    const cs = smis.map(centre);
    if (cs[0].cation) { cations++; continue; }
    radicals++;
    const ks = cs.map((c) => c.kind);
    assert.ok(!(ks.includes('allylic') && ks.includes('benzylic')), 'seed ' + seed + ': ' + J(p.steps[0].options));
  }
  assert.ok(radicals > 50 && cations > 50, 'both kinds were generated (' + radicals + ', ' + cations + ')');
});

test('u03: notes give benzyl = allyl for radicals; LT 1,3-butadieno', () => {
  const s = J(unit('u03'));
  assert.ok(s.indexOf('radikalai: benzilo = alilo') >= 0 && s.indexOf('radicals: benzyl = allyl') >= 0);
  assert.ok(s.indexOf('1,3-Butadiene $p$') < 0 && s.indexOf('1,3-butadieno $p$ orbitalės') >= 0);
});

test('u04: chloroform caption, 2,4-pentandiono, acetic acid Ka sentence', () => {
  const s = J(unit('u04'));
  assert.ok(s.indexOf('tikrasis chloroformo pKa didesnis') < 0 && s.indexOf('the real pKa of chloroform is higher') < 0);
  assert.ok(/chloroformo pKa vandenyje apie 15,7, DMSO apie 24/.test(s) && /about 15\.7 in water and about 24 in DMSO/.test(s));
  assert.ok(!/[Pp]entan-2,4-dion/.test(s) && s.indexOf('2,4-pentandiono') >= 0);
  assert.ok(s.indexOf('Acto rūgšties $Ka = 1,75·10^−5^$: Ka maža, ') >= 0);
});

test('u05: one term for strain, įtemptis', () => {
  const s = J(unit('u05'));
  ['įtempis', 'įtampa', 'įtampos', 'įtempį'].forEach((w) => assert.ok(s.indexOf(w) < 0, w));
  assert.ok(s.indexOf('didelė įtemptis') >= 0);
});

test('u06: steric factor is not a reason for stability; autoxidation; (chlormetil)', () => {
  const why8 = bankItem('u06', 'u06.why', 'u06.why.8');
  assert.ok(!/erdviškai|sterically/.test(J(why8.steps[0].options[0])));
  assert.ok(!/erdvini|steric/.test(J(why8.steps[0].solution)));
  const ty = type('u06', 'u06.rank');
  for (let seed = 1; seed <= 200; seed++) {
    const p = C.makeProblem(ty, seed);
    assert.ok(!/erdvini|steric hindrance/.test(J(p.steps[1].solution) + J(p.why)), 'seed ' + seed);
  }
  const s = J(unit('u06'));
  assert.ok(s.indexOf('•OOH') < 0, 'no R• + •OOH');
  assert.ok(/ROO•/.test(s) && /ROOH/.test(s));
  assert.ok(s.indexOf('3-chlormetilpentan') < 0 && s.indexOf('3-(chlormetil)pentanas') >= 0);
  assert.ok(/radikalo energijos nemažina/.test(s));
});

test('u07.cation: S1 over 3000 seeds', () => {
  const ty = type('u07', 'u07.cation');
  let withConj = 0, withParent = 0;
  for (let seed = 1; seed <= 3000; seed++) {
    const p = C.makeProblem(ty, seed);
    const smis = p.steps[0].options.map((o) => o.mol.smi);
    const info = smis.map(centre);
    const hasAlk23 = info.some((x) => x.kind === 'alkyl' && x.deg >= 2);
    const conj = info.filter((x) => x.kind !== 'alkyl');
    const parents = conj.filter((x) => x.deg === 1);
    if (conj.length) withConj++;
    if (parents.length) withParent++;
    if (hasAlk23) assert.ok(conj.every((x) => x.deg === 3), 'seed ' + seed + ': ' + smis.join(' '));
    assert.ok(!(conj.some((x) => x.kind === 'benzylic' && x.deg === 3) && conj.some((x) => x.kind === 'allylic' && x.deg === 3)), 'seed ' + seed + ': two tertiary conjugated');
    if (parents.length) assert.ok(/paprasčiausias benzilo katijonas yra tarp antrinio ir tretinio/.test(J(p.steps[0].solution)), 'seed ' + seed);
    assert.ok(/tos pačios klasės/.test(J(p.steps[1].prompt)) || !conj.length);
  }
  assert.ok(withConj > 300 && withParent > 100, 'conjugated cations are still drawn (' + withConj + ', ' + withParent + ')');
});

test('u07.radical: accusative after "per"; HNO3 removed; S1 sentence in the notes', () => {
  const ty = type('u07', 'u07.radical');
  let n = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const p = C.makeProblem(ty, seed);
    const sol = J(p.steps[0].solution);
    assert.ok(!/per (pirminis|antrinis|tretinis|benzilkatijonas)/.test(sol), 'seed ' + seed + ': ' + sol);
    if (/per (pirminį|antrinį|tretinį|benzilkatijoną)/.test(sol)) n++;
  }
  assert.ok(n > 10, 'the accusative form is used (' + n + ')');
  const s = J(unit('u07'));
  assert.ok(s.indexOf('HNO3') < 0);
  assert.ok(s.indexOf('Tai kurso eilė; paprasčiausias benzilo katijonas yra tarp antrinio ir tretinio') >= 0);
});

test('u16: pyridine sulfonation conditions, furan/thiophene texts, basicity wording', () => {
  const s = J(unit('u16'));
  assert.ok(!/H2SO4 \(konc\.\), t°/.test(s));
  assert.ok(/oleumas, HgSO4, ~230 °C/.test(s));
  assert.ok(/kaitinamas su oleumu/.test(s) && /oleum and \$HgSO4\$/.test(s));
  assert.ok(s.indexOf('silpnai rūgštiniu') >= 0 && s.indexOf('rūgštišku') < 0);
  assert.ok(s.indexOf('Pirolidido') < 0 && s.indexOf('Pirolidino anijono (amido anijono)') >= 0);
  const ty = type('u16', 'u16.sear');
  for (let seed = 1; seed <= 200; seed++) {
    const p = C.makeProblem(ty, seed);
    const sol = J(p.steps[1].solution) + J(p.steps[2].solution);
    assert.ok(/heteroatomas ir šoninė grandinė nereaguoja/.test(sol), 'seed ' + seed);
    assert.ok(/heteroatomo \(N, O, S\) laisvoji pora/.test(sol), 'seed ' + seed);
    assert.ok(!/azotas ir šoninė|nitrogen and the side/.test(sol), 'seed ' + seed);
  }
});
