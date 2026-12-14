/* Maths trainer: exercise types of topics 12-13 (differential, L'Hôpital, graphs of functions).
   Each type has ONE generator function t4<name>(g) used by both languages: g = 0 English, g = 1 Lithuanian.
   Every text is written as T(english, lithuanian) right next to its twin, and the random numbers are drawn
   in one place, so the two languages cannot drift apart. gen4.js registers the English side, lt4.js the Lithuanian side. */

/* ---------- helpers shared by gen4.js and lt4.js (all names start with t4) ---------- */
const t4T = g => (en, lt) => g ? lt : en;
const t4r4 = x => Math.round(x * 1e4) / 1e4;
const t4pow = (x, n) => { let r = new Q(1); for (let i = 0; i < n; i++) r = r.mul(x); return r; };
const t4ev = (c, x) => c.reduceRight((s, k) => s.mul(x).add(k), new Q(0));       // polynomial c[0] + c[1]x + … at a fraction x
const t4co = c => c === 1 ? '' : c === -1 ? MIN : H(c);                          // coefficient in front of a bracket
const t4fin = d => { while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };   // does 1/d end as a decimal?
const t4dec = x => (x instanceof Q && t4fin(x.d)) ? H(x.v) : H(x);              // shown as a decimal when it ends, else as a fraction
const t4fld = x => (x instanceof Q && !t4fin(x.d)) ? { tol: 0.001 } : {};        // a fraction that does not end may be typed as a rounded decimal
const t4OPT = ['+∞', '−∞', '0'];
const t4X = I('x');
const t4ax = c => terms([[c, t4X]]);
const t4e = c => `e<sup>${t4ax(c)}</sup>`;
const t4sgnQ = x => x > 0 ? '+' : '−';
const t4two = (a, b, msg) => v => ((close(v[0], a) && close(v[1], b)) || (close(v[1], a) && close(v[0], b))) ? true : msg;   // two answers in any order

/* a sign chart of y′ in plain text: pts = [{ t: text, ex: excluded point }], sg = signs of y′ on the intervals */
function t4chart(pts, sg, T) {
  let a = 'y′: ', b = 'y: ';
  for (let i = 0; i < sg.length; i++) {
    a += sg[i]; b += sg[i] === '+' ? '↗' : '↘';
    if (i < pts.length) {
      const p = pts[i], nx = sg[i + 1];
      a += p.ex ? ` ‖${p.t}‖ ` : ` (${p.t}) `;
      b += p.ex ? ' ‖ ' : sg[i] === nx ? ' ' : sg[i] === '+' ? ` ${T('max', 'maks.')} ` : ` ${T('min', 'min.')} `;
    }
  }
  return `${a}<br>${b}`;
}

/* ================= TOPIC 12 — the differential ================= */
const t4DX = [0.1, 0.2, 0.3, 0.5];
function t4dydiff(g) {
  const T = t4T(g), kind = pick(['f', 'f', 'f', 'w', 'w', 'c', 'c']), x0t = `${t4X}<sub>0</sub>`;
  let tx;
  if (kind === 'f') {
    const fi = ri(0, 5);
    let x0, dx, F, dyq, d1, dxq, delta, tolCase;
    do {
      const sg = pick([1, 1, -1]);
      dx = sg * pick(t4DX); dxq = fr(dx);
      let ex, yp, f, d, val, fx;                // ex: expression, yp: derivative text, f: function, d: y'(x0) as Q, val: exact change or a float
      if (fi === 0) { x0 = nz(-4, 6); ex = `${t4X}<sup>2</sup>`; yp = `2${t4X}`; f = x => x * x; d = new Q(2 * x0); val = t4pow(new Q(x0).add(dxq), 2).sub(x0 * x0); }
      else if (fi === 1) { x0 = nz(-3, 5); ex = `${t4X}<sup>3</sup>`; yp = `3${t4X}<sup>2</sup>`; f = x => x * x * x; d = new Q(3 * x0 * x0); val = t4pow(new Q(x0).add(dxq), 3).sub(x0 * x0 * x0); }
      else if (fi === 2) { const r = ri(1, 5); x0 = r * r; ex = root(t4X); yp = FR(1, `2${root(t4X)}`); f = Math.sqrt; d = new Q(1, 2 * r); val = Math.sqrt(x0 + dx) - r; }
      else if (fi === 3) { x0 = ri(0, 3); ex = `ln(1 + ${t4X})`; yp = FR(1, `1 + ${t4X}`); f = x => Math.log1p(x); d = new Q(1, 1 + x0); val = Math.log((1 + x0 + dx) / (1 + x0)); }
      else if (fi === 4) { x0 = nz(-4, 5); ex = FR(1, t4X); yp = MIN + FR(1, `${t4X}<sup>2</sup>`); f = x => 1 / x; d = new Q(-1, x0 * x0); val = new Q(1).div(new Q(x0).add(dxq)).sub(new Q(1, x0)); }
      else { const a = nz(-3, 3), b = ri(-4, 4), c = ri(-5, 5); x0 = ri(-3, 4); ex = poly([c, b, a], 'x'); yp = poly([b, 2 * a], 'x'); f = x => a * x * x + b * x + c; d = new Q(2 * a * x0 + b); val = dxq.mul(dxq).mul(a).add(new Q(2 * a * x0 + b).mul(dxq)); }
      F = { ex, yp, f, d }; delta = val; dyq = d.mul(dxq);
      tolCase = !(val instanceof Q) || !t4fin(val.d);
      if (tolCase && Math.abs(val.v !== undefined ? val.v - dyq.v : val - dyq.v) <= 0.003) continue;
      break;
    } while (true);
    const dyS = dyq, dlt = delta;
    const exact = dlt instanceof Q;
    const dlv = exact ? dlt.v : dlt;
    const dlAns = exact ? dlt : dlv;
    const dlShow = exact ? t4dec(dlt) : H(t4r4(dlv));
    return {
      v: { kind: 'f', f: F.f, x0, dx },
      q: T(`Let y = ${F.ex}. At ${x0t} = ${H(x0)} the argument changes by Δ${t4X} = ${H(dx)}. Find y′(${x0t}), the differential dy and the exact change Δy.`,
        `Duota funkcija y = ${F.ex}. Kai ${x0t} = ${H(x0)}, argumento pokytis Δ${t4X} = ${H(dx)}. Raskite y′(${x0t}), diferencialą dy ir tikslų pokytį Δy.`),
      steps: [
        st(T(`Differentiate and substitute ${x0t} = ${H(x0)}: y′(${x0t}) =`, `Diferencijuokite ir įstatykite ${x0t} = ${H(x0)}: y′(${x0t}) =`), [num('y′ =', t4fld(F.d))], [F.d],
          T('Take the derivative of y with the table rules, then put in x₀. A fraction or a decimal is fine.', 'Raskite y išvestinę pagal lentelės taisykles, tada įstatykite x₀. Tinka trupmena arba dešimtainė trupmena.'),
          `y′ = ${F.yp} ⇒ y′(${H(x0)}) = ${t4dec(F.d)}`),
        st(T('The differential dy = y′(x₀)·Δx =', 'Diferencialas dy = y′(x₀)·Δx ='), [num('dy =', t4fld(dyS))], [dyS],
          T('dy = y′(x₀)·Δx: multiply the number from step 1 by the change of x.', 'dy = y′(x₀)·Δx: pirmo žingsnio skaičių padauginkite iš x pokyčio.'),
          `dy = ${P(t4dec(F.d))}·${P(dx)} = ${t4dec(dyS)}`),
        st(T(`The exact change Δy = y(${x0t} + Δx) − y(${x0t}). ${exact && t4fin(dlt.d) ? 'Give the exact value.' : 'Use a calculator and give at least 3 decimals.'}`,
          `Tikslus pokytis Δy = y(${x0t} + Δx) − y(${x0t}). ${exact && t4fin(dlt.d) ? 'Parašykite tikslią reikšmę.' : 'Naudokite skaičiuotuvą ir parašykite bent 3 skaitmenis po kablelio.'}`),
        [num('Δy =', exact ? t4fld(dlt) : { tol: 0.001 })], [dlAns],
          T('Compute y at the new point and at x₀ and subtract. Δy is close to dy but not equal to it.', 'Apskaičiuokite y naujame taške ir taške x₀ ir atimkite. Δy artimas dy, bet jam nelygus.'),
          `Δy = y(${H(Math.round((x0 + dx) * 1e6) / 1e6)}) − y(${H(x0)}) ${exact && t4fin(dlt.d) ? '=' : '≈'} ${dlShow}`)
      ]
    };
  }
  if (kind === 'w') {
    const shape = ri(0, 3), r0 = ri(2, 10), dx = pick(t4DX), dxq = fr(dx), r0q = new Q(r0), nr = r0q.add(dxq);
    const names = [['V', 'x', T('cube', 'kubas'), x => x * x * x], ['S', 'x', T('square', 'kvadratas'), x => x * x], ['S', 'r', T('circle', 'skritulys'), x => PI * x * x], ['V', 'r', T('sphere', 'rutulys'), x => 4 / 3 * PI * x * x * x]][shape];
    const [Y, w, , f] = names, w0 = `${I(w)}<sub>0</sub>`;
    let d, dif, exa, fn, qtxt, sol1, formula;
    if (shape === 0) { d = new Q(3 * r0 * r0); dif = d.mul(dxq); exa = t4pow(nr, 3).sub(r0 * r0 * r0); fn = Q => Q; formula = `${I(Y)} = ${I(w)}<sup>3</sup>, ${I(Y)}′ = 3${I(w)}<sup>2</sup>`; qtxt = T(`The edge of a cube is ${H(r0)} cm and it grows by ${H(dx)} cm. Using the differential, find approximately how much the volume grows (dV), and find the exact increase ΔV.`, `Kubo briaunos ilgis yra ${H(r0)} cm ir padidėja ${H(dx)} cm. Naudodami diferencialą, raskite apytikslį tūrio padidėjimą (dV) ir tikslų padidėjimą ΔV.`); }
    else if (shape === 1) { d = new Q(2 * r0); dif = d.mul(dxq); exa = t4pow(nr, 2).sub(r0 * r0); fn = Q => Q; formula = `${I(Y)} = ${I(w)}<sup>2</sup>, ${I(Y)}′ = 2${I(w)}`; qtxt = T(`The side of a square is ${H(r0)} cm and it grows by ${H(dx)} cm. Using the differential, find approximately how much the area grows (dS), and find the exact increase ΔS.`, `Kvadrato kraštinės ilgis yra ${H(r0)} cm ir padidėja ${H(dx)} cm. Naudodami diferencialą, raskite apytikslį ploto padidėjimą (dS) ir tikslų padidėjimą ΔS.`); }
    else if (shape === 2) { d = new Q(2 * r0); dif = d.mul(dxq); exa = t4pow(nr, 2).sub(r0 * r0); fn = q => ang(q); formula = `${I(Y)} = π${I(w)}<sup>2</sup>, ${I(Y)}′ = 2π${I(w)}`; qtxt = T(`The radius of a circle is ${H(r0)} cm and it grows by ${H(dx)} cm. Using the differential, find approximately how much the area grows (dS), and find the exact increase ΔS. Give answers in terms of π (type pi).`, `Skritulio spindulys yra ${H(r0)} cm ir padidėja ${H(dx)} cm. Naudodami diferencialą, raskite apytikslį ploto padidėjimą (dS) ir tikslų padidėjimą ΔS. Atsakymus rašykite per π (rašykite pi).`); }
    else { d = new Q(4 * r0 * r0); dif = d.mul(dxq); exa = t4pow(nr, 3).sub(r0 * r0 * r0).mul(new Q(4, 3)); fn = q => ang(q); formula = `${I(Y)} = ${FR(4, 3)}π${I(w)}<sup>3</sup>, ${I(Y)}′ = 4π${I(w)}<sup>2</sup>`; qtxt = T(`The radius of a sphere is ${H(r0)} cm and it grows by ${H(dx)} cm. Using the differential, find approximately how much the volume grows (dV), and find the exact increase ΔV. Give answers in terms of π (type pi).`, `Rutulio spindulys yra ${H(r0)} cm ir padidėja ${H(dx)} cm. Naudodami diferencialą, raskite apytikslį tūrio padidėjimą (dV) ir tikslų padidėjimą ΔV. Atsakymus rašykite per π (rašykite pi).`); }
    const pi = shape >= 2, pit = pi ? 'π' : '', A1 = fn(d), A2 = fn(dif), A3 = fn(exa), hh = x => pi ? A_h(x) : t4dec(x);
    function A_h(x) { const q = x.q; return t4dec(q) + 'π'; }
    return {
      v: { kind: 'w', f, x0: r0, dx },
      q: qtxt,
      steps: [
        st(T(`Write the ${Y === 'V' ? 'volume' : 'area'} as a function of ${I(w)} and differentiate. Value of ${I(Y)}′(${w0}) with ${w0} = ${H(r0)}:`, `Užrašykite ${Y === 'V' ? 'tūrį' : 'plotą'} kaip ${I(w)} funkciją ir diferencijuokite. ${I(Y)}′(${w0}) reikšmė, kai ${w0} = ${H(r0)}:`), [num(`${I(Y)}′ =`)], [A1],
          T('Differentiate the formula and substitute. The unit is cm² per cm (or cm³ per cm).', 'Diferencijuokite formulę ir įstatykite. Matavimo vienetas cm² / cm (arba cm³ / cm).'),
          `${formula}; ${I(Y)}′(${H(r0)}) = ${hh(pi ? A1 : d)}`),
        st(T(`The differential d${Y} = ${Y}′(${w0})·Δ${I(w)} (approximate increase):`, `Diferencialas d${Y} = ${Y}′(${w0})·Δ${I(w)} (apytikslis padidėjimas):`), [num(`d${Y} =`, pi ? {} : t4fld(dif))], [A2],
          T(`d${Y} = ${Y}′·Δ${w}: multiply by the change ${H(dx)}.`, `d${Y} = ${Y}′·Δ${w}: padauginkite iš pokyčio ${H(dx)}.`),
          `d${Y} = ${hh(pi ? A1 : d)}·${P(dx)} = ${hh(pi ? A2 : dif)}`),
        st(T(`The exact increase Δ${Y} = ${Y}(${w0} + Δ${I(w)}) − ${Y}(${w0}):`, `Tikslus padidėjimas Δ${Y} = ${Y}(${w0} + Δ${I(w)}) − ${Y}(${w0}):`), [num(`Δ${Y} =`, pi ? {} : t4fld(exa))], [A3],
          T(`Use the formula at ${I(w)} = ${H(r0 + dx)} and at ${I(w)} = ${H(r0)} and subtract${pi ? ' (take π outside the bracket)' : ''}.`, `Naudokite formulę, kai ${I(w)} = ${H(r0 + dx)} ir kai ${I(w)} = ${H(r0)}, ir atimkite${pi ? ' (π iškelkite prieš skliaustus)' : ''}.`),
          `Δ${Y} = ${Y}(${H(Math.round((r0 + dx) * 1e6) / 1e6)}) − ${Y}(${H(r0)}) = ${hh(pi ? A3 : exa)}`)
      ]
    };
  }
  /* kind c: approximate a value with the differential */
  const ci = ri(0, 3);
  let x0, dxq, dx, f, d, ex, tgt, base, label, fx0;
  if (ci === 0) { const a = ri(3, 10); dx = nz(-3, 3); x0 = a * a; f = Math.sqrt; d = new Q(1, 2 * a); fx0 = a; base = a; tgt = root(H(x0 + dx)); ex = root(t4X); label = `y = ${root(t4X)}, ${x0t} = ${x0}, Δ${t4X} = ${H(dx)}`; }
  else if (ci === 1) { const a = ri(2, 5); dx = nz(-3, 3); x0 = a * a * a; f = Math.cbrt; d = new Q(1, 3 * a * a); fx0 = a; base = a; tgt = root(H(x0 + dx), 3); ex = root(t4X, 3); label = `y = ${root(t4X, 3)}, ${x0t} = ${x0}, Δ${t4X} = ${H(dx)}`; }
  else if (ci === 2) { dx = pick([0.1, 0.05, -0.1, 0.02, -0.05, 0.2]); x0 = 0; f = x => Math.log1p(x); d = new Q(1); fx0 = 0; base = 0; tgt = `ln ${H(Math.round((1 + dx) * 1e6) / 1e6)}`; ex = `ln(1 + ${t4X})`; label = `y = ln(1 + ${t4X}), ${x0t} = 0, Δ${t4X} = ${H(dx)}`; }
  else { const n = ri(3, 10); dx = pick([0.01, 0.02, 0.03, -0.01, -0.02, 0.05]); x0 = 1; f = x => Math.pow(x, n); d = new Q(n); fx0 = 1; base = 1; tgt = `${H(Math.round((1 + dx) * 1e6) / 1e6)}<sup>${n}</sup>`; ex = `${t4X}<sup>${n}</sup>`; label = `y = ${t4X}<sup>${n}</sup>, ${x0t} = 1, Δ${t4X} = ${H(dx)}`; }
  dxq = fr(dx);
  const dyq = d.mul(dxq), ap = new Q(base).add(dyq), ypt = ci === 0 ? FR(1, `2${root(t4X)}`) : ci === 1 ? FR(1, `3${root(t4X, 3)}<sup>2</sup>`) : ci === 2 ? FR(1, `1 + ${t4X}`) : `${(ex.match(/<sup>(\d+)/) || [])[1]}${t4X}<sup>${(ex.match(/<sup>(\d+)/) || [0, 2])[1] - 1 || ''}</sup>`.replace('<sup></sup>', '');
  return {
    v: { kind: 'c', f, x0, dx, fx0 },
    q: T(`Use the differential to find an approximate value of ${tgt}. Take ${label}.`, `Naudodami diferencialą, apskaičiuokite apytikslę reikšmę ${tgt}. Imkite ${label}.`),
    steps: [
      st(T(`y′(${x0t}) =`, `y′(${x0t}) =`), [num('y′ =', t4fld(d))], [d], T('Differentiate y and put in x₀.', 'Diferencijuokite y ir įstatykite x₀.'), `y′ = ${ypt}; y′(${H(x0)}) = ${t4dec(d)}`),
      st(T('The differential dy = y′(x₀)·Δx =', 'Diferencialas dy = y′(x₀)·Δx ='), [num('dy =', t4fld(dyq))], [dyq], T('Multiply y′(x₀) by Δx.', 'y′(x₀) padauginkite iš Δx.'), `dy = ${P(t4dec(d))}·${P(dx)} = ${t4dec(dyq)}`),
      st(T(`The value is approximately y(${x0t}) + dy = ${H(base)} + dy =`, `Reikšmė apytiksliai lygi y(${x0t}) + dy = ${H(base)} + dy =`), [num('≈', t4fld(ap))], [ap], T('Δy ≈ dy, so y(x₀ + Δx) ≈ y(x₀) + dy.', 'Δy ≈ dy, todėl y(x₀ + Δx) ≈ y(x₀) + dy.'), `${H(base)} ${dyq.v < 0 ? '−' : '+'} ${t4dec(dyq.mul(dyq.v < 0 ? -1 : 1))} = ${t4dec(ap)}`)
    ]
  };
}

/* ================= TOPIC 12 — L'Hôpital: 0/0 and ∞/∞ ================= */
function t4lhop(g) {
  const T = t4T(g), k = ri(0, 9), X = t4X;
  let at, atS, fn, fd, expr, chain, ans, again, form = 0;
  if (k === 0) { const a = nz(-5, 5), b = nz(-4, 4); at = 0; atS = '0'; fn = x => Math.sin(a * x); fd = x => Math.expm1(b * x); expr = big(`sin(${t4ax(a)})`, `${t4e(b)} − 1`); chain = [big(terms([[a, `cos(${t4ax(a)})`]]), terms([[b, t4e(b)]]))]; ans = new Q(a, b); again = 0; }
  else if (k === 1) { const a = pick([1, 2, 3, -1, -2]); at = 0; atS = '0'; fn = x => a * x - Math.sin(a * x); fd = x => x * x * x; expr = big(`${t4ax(a)} − sin(${t4ax(a)})`, `${X}<sup>3</sup>`); chain = [big(terms([[a, ''], [-a, `cos(${t4ax(a)})`]]), `3${X}<sup>2</sup>`), big(terms([[a * a, `sin(${t4ax(a)})`]]), `6${X}`), big(terms([[a * a * a, `cos(${t4ax(a)})`]]), 6)]; ans = new Q(a * a * a, 6); again = 1; }
  else if (k === 2) { const a = nz(-3, 3); at = 0; atS = '0'; fn = x => Math.expm1(a * x) - a * x; fd = x => x * x; expr = big(terms([[1, t4e(a)], [-1, ''], [-a, X]]), `${X}<sup>2</sup>`); chain = [big(terms([[a, t4e(a)], [-a, '']]), `2${X}`), big(terms([[a * a, t4e(a)]]), 2)]; ans = new Q(a * a, 2); again = 1; }
  else if (k === 3) { const a = nz(-4, 4); at = 0; atS = '0'; fn = x => 1 - Math.cos(a * x); fd = x => x * x; expr = big(`1 − cos(${t4ax(a)})`, `${X}<sup>2</sup>`); chain = [big(terms([[a, `sin(${t4ax(a)})`]]), `2${X}`), big(terms([[a * a, `cos(${t4ax(a)})`]]), 2)]; ans = new Q(a * a, 2); again = 1; }
  else if (k === 4) { const n = ri(3, 5), c = nz(-3, 3); at = c; atS = H(c); fn = x => Math.pow(x, n) - Math.pow(c, n); fd = x => x - c; expr = big(terms([[1, pw('x', n)], [-Math.pow(c, n), '']]), lin(c)); chain = [terms([[n, pw('x', n - 1)]])]; ans = new Q(n * Math.pow(c, n - 1)); again = 0; }
  else if (k === 5) { const m = ri(1, 3); at = 1; atS = '1'; fn = Math.log; fd = x => Math.pow(x, m) - 1; expr = big(`ln ${X}`, terms([[1, pw('x', m)], [-1, '']])); chain = [big(1, terms([[m, pw('x', m)]]))]; ans = new Q(1, m); again = 0; }
  else if (k === 6) { const a = nz(-4, 4), b = nz(-4, 4); at = 0; atS = '0'; fn = x => Math.log1p(a * x); fd = x => Math.expm1(b * x); expr = big(`ln(${terms([[1, ''], [a, X]])})`, `${t4e(b)} − 1`); chain = [big(H(a), `(${terms([[1, ''], [a, X]])})·${b === 1 ? '' : P(b) + '·'}${t4e(b)}`)]; ans = new Q(a, b); again = 0; }
  else if (k === 7) { const m = ri(1, 3); at = Infinity; atS = '+∞'; form = 1; fn = Math.log; fd = x => Math.pow(x, m); expr = big(`ln ${X}`, terms([[1, pw('x', m)]])); chain = [big(1, terms([[m, pw('x', m)]]))]; ans = 0; again = 0; }
  else if (k === 8) { const n = ri(2, 4), a = ri(1, 3); at = Infinity; atS = '+∞'; form = 1; fn = x => Math.pow(x, n); fd = x => Math.exp(a * x); let fact = 1; for (let i = 2; i <= n; i++) fact *= i; expr = big(pw('x', n), t4e(a)); chain = [big(terms([[n, pw('x', n - 1)]]), terms([[a, t4e(a)]])), ...(n > 2 ? ['…'] : []), big(fact, terms([[Math.pow(a, n), t4e(a)]]))]; ans = 0; again = 2; }
  else { const n = ri(1, 4), a = ri(1, 3); at = Infinity; atS = '+∞'; form = 1; fn = x => Math.exp(a * x); fd = x => Math.pow(x, n); let fact = 1; for (let i = 2; i <= n; i++) fact *= i; expr = big(t4e(a), pw('x', n)); chain = n === 1 ? [terms([[a, t4e(a)]])] : [big(terms([[a, t4e(a)]]), terms([[n, pw('x', n - 1)]])), ...(n > 2 ? ['…'] : []), big(terms([[Math.pow(a, n), t4e(a)]]), fact)]; ans = Infinity; again = n === 1 ? 0 : 2; }
  const OF = [T('0/0', '0/0'), T('∞/∞', '∞/∞'), T('not indeterminate: just substitute', 'ne neapibrėžtumas: tiesiog įstatome')];
  const OA = [T('no longer indeterminate: the limit can be read off', 'neapibrėžtumo nebėra: ribą galima nustatyti'), T('0/0 again: differentiate once more', '0/0 dar kartą: diferencijuojame dar kartą'), T('∞/∞ again: differentiate once more', '∞/∞ dar kartą: diferencijuojame dar kartą')];
  const FN = at === Infinity ? '∞' : '0';
  return {
    v: { fn, fd, at, ans, form, again },
    q: T(`Find ${limOf('x', atS, expr)}.`, `Apskaičiuokite ribą ${limOf('x', atS, expr)}.`),
    steps: [
      st(T(`Let ${I('x')} → ${atS}. What indeterminate form do the top and the bottom give?`, `Kai ${I('x')} → ${atS}, kokį neapibrėžtumą duoda skaitiklis ir vardiklis?`), [choice(OF)], [form],
        T('Substitute the limit value (or think about what each part does for very large x) separately in the top and the bottom.', 'Atskirai skaitiklyje ir vardiklyje įstatykite ribos reikšmę (arba pagalvokite, kas vyksta, kai x labai didelis).'),
        T(`Top → ${FN}, bottom → ${FN}: the form is ${FN}/${FN}, so L'Hôpital's rule applies.`, `Skaitiklis → ${FN}, vardiklis → ${FN}: neapibrėžtumas ${FN}/${FN}, todėl galima taikyti Liopitalio taisyklę.`)),
      st(T(`Differentiate the top and the bottom separately (one L'Hôpital step: f′/g′) and substitute again. What do you get?`, `Atskirai diferencijuokite skaitiklį ir vardiklį (vienas Liopitalio žingsnis: f′/g′) ir vėl įstatykite. Ką gauname?`), [choice(OA)], [again],
        T("Do not use the quotient rule: differentiate the top and the bottom on their own.", 'Netaikykite dalmens išvestinės taisyklės: skaitiklį ir vardiklį diferencijuokite atskirai.'),
        `${expr} ⟶ ${chain[0]}${again === 0 ? '' : again === 1 ? T(': still 0/0', ': vėl 0/0') : T(': still ∞/∞', ': vėl ∞/∞')}`),
      st(T('The limit:', 'Riba:'), [num('=', INF)], [ans],
        T(`Repeat the step until the form disappears. Type +∞ as inf.`, 'Kartokite žingsnį, kol neapibrėžtumas išnyks. +∞ rašykite kaip inf.'),
        `${expr} = ${chain.join(' = ')} = ${H(ans)}`)
    ]
  };
}

/* ================= TOPIC 13 — graph of a function ================= */
function t4gpoly(g) {
  const T = t4T(g);
  let c, r1, r2;
  if (Math.random() < 0.65) {
    const p = ri(-3, 2), q = ri(p + 1, 3), d = ri(-4, 5), s = Math.random() < 0.5 ? 1 : -1;
    c = [d, 6 * p * q, -3 * (p + q), 2].map(x => s * x + 0); r1 = new Q(p); r2 = new Q(q);
  } else {
    const b = pick([3, -3, 6, -6, 4, -4]), z = new Q(-2 * b, 3);
    c = [0, 0, b, 1]; r1 = z.v < 0 ? z : new Q(0); r2 = z.v < 0 ? new Q(0) : z;
  }
  const lead = Math.sign(c[3]), xi = new Q(-c[2], 3 * c[3]), xmax = lead > 0 ? r1 : r2, xmin = lead > 0 ? r2 : r1;
  const ymax = t4ev(c, xmax), ymin = t4ev(c, xmin), yi = t4ev(c, xi), dc = [c[1], 2 * c[2], 3 * c[3]], d2 = [2 * c[2], 6 * c[3]];
  const chart = t4chart([{ t: H(r1) }, { t: H(r2) }], lead > 0 ? ['+', '−', '+'] : ['−', '+', '−'], T);
  const f = x => c[0] + c[1] * x + c[2] * x * x + c[3] * x * x * x, Y = `y = ${poly(c, 'x')}`;
  const lm = (to) => lead > 0 === (to > 0) ? 0 : 1;
  return {
    v: { kind: 'poly', f, c },
    q: T(`Investigate the function ${Y}: domain, extrema, inflection point and the limits at the ends.`, `Ištirkite funkciją ${Y}: apibrėžimo sritį, ekstremumus, vingio tašką ir ribas galuose.`),
    steps: [
      st(T('The domain D(y):', 'Apibrėžimo sritis D(y):'), [choice(['ℝ', 'ℝ \\ {0}', '(0; +∞)', '[0; +∞)'])], [0],
        T('Is there any x for which the formula cannot be evaluated (division by zero, root or logarithm of a negative number)?', 'Ar yra x, su kuriuo formulės apskaičiuoti negalima (dalyba iš nulio, šaknis ar logaritmas iš neigiamo skaičiaus)?'),
        T('A polynomial has no division, root or logarithm, so D(y) = ℝ.', 'Daugianaris neturi dalybos, šaknies ar logaritmo, todėl D(y) = ℝ.')),
      st(T('Critical points: solve y′ = 0. Enter the two x values in either order:', 'Kritiniai taškai: išspręskite y′ = 0. Įrašykite abi x reikšmes bet kokia tvarka:'), [num('x<sub>1</sub> ='), num('x<sub>2</sub> =')], [r1, r2],
        T('Differentiate y; y′ is a quadratic. Solve it (factor it or use the discriminant).', 'Raskite y′ – tai kvadratinis trinaris. Išspręskite jį (skaidykite daugikliais arba naudokite diskriminantą).'),
        `y′ = ${poly(dc, 'x')} = 0 ⇒ x = ${H(r1)}, x = ${H(r2)}`, { val: t4two(r1.v, r2.v, T('Solve y′ = 0 and give both roots.', 'Išspręskite y′ = 0 ir parašykite abi šaknis.')) }),
      st(T('The sign of y′ on both sides of each critical point (+ to − is a maximum, − to + a minimum). x of the maximum and x of the minimum:', 'y′ ženklas kiekvieno kritinio taško kairėje ir dešinėje (iš + į − – maksimumas, iš − į + – minimumas). Maksimumo x ir minimumo x:'), [num('x<sub>max</sub> ='), num('x<sub>min</sub> =')], [xmax, xmin],
        T('Pick a number in each of the three intervals and see whether y′ is positive or negative there.', 'Iš kiekvieno iš trijų intervalų pasirinkite po skaičių ir pažiūrėkite, ar y′ ten teigiama, ar neigiama.'), chart),
      st(T('The values of y at the extrema:', 'y reikšmės ekstremumo taškuose:'), [num('y<sub>max</sub> ='), num('y<sub>min</sub> =')], [ymax, ymin],
        T('Substitute each x into y itself, not into y′.', 'Kiekvieną x įstatykite į pačią y, o ne į y′.'),
        `y(${H(xmax)}) = ${H(ymax)}, y(${H(xmin)}) = ${H(ymin)}  ⇒  max (${H(xmax)}; ${H(ymax)}), min (${H(xmin)}; ${H(ymin)})`),
      st(T('The inflection point (x; y): solve y″ = 0.', 'Vingio taškas (x; y): išspręskite y″ = 0.'), [num('x ='), num('y =')], [xi, yi],
        T('Differentiate y′ once more, solve y″ = 0, check that y″ changes sign, then find y at that x.', 'Dar kartą diferencijuokite y′, išspręskite y″ = 0, patikrinkite, ar y″ keičia ženklą, ir raskite y su tuo x.'),
        `y″ = ${poly(d2, 'x')} = 0 ⇒ x = ${H(xi)}; y″: ${lead > 0 ? '− (' + H(xi) + ') +' : '+ (' + H(xi) + ') −'}  ${lead > 0 ? T('concave down', 'iškila aukštyn') + ' ⌢ ⌣ ' + T('concave up', 'iškila žemyn') : T('concave up', 'iškila žemyn') + ' ⌣ ⌢ ' + T('concave down', 'iškila aukštyn')}. ${T('Inflection point', 'Vingio taškas')} (${H(xi)}; ${H(yi)}).`),
      st(T(`Limit at the left end of the domain: ${limOf('x', MIN + '∞', 'y')} is`, `Riba kairiajame srities gale: ${limOf('x', MIN + '∞', 'y')} lygi`), [choice(t4OPT)], [lm(-1)],
        T('For large |x| the highest power dominates. Which sign does it have for negative x?', 'Kai |x| didelis, vyrauja aukščiausias laipsnis. Kokį ženklą jis turi, kai x neigiamas?'),
        T(`The leading term ${terms([[c[3], pw('x', 3)]])} decides: as x → −∞, y → ${lm(-1) ? '−∞' : '+∞'}.`, `Sprendžia vyriausiasis narys ${terms([[c[3], pw('x', 3)]])}: kai x → −∞, y → ${lm(-1) ? '−∞' : '+∞'}.`)),
      st(T(`Limit at the right end: ${limOf('x', '+∞', 'y')} is`, `Riba dešiniajame gale: ${limOf('x', '+∞', 'y')} lygi`), [choice(t4OPT)], [lm(1)],
        T('The highest power dominates again.', 'Vėl vyrauja aukščiausias laipsnis.'),
        T(`${terms([[c[3], pw('x', 3)]])} → ${lm(1) ? '−∞' : '+∞'} as x → +∞.`, `${terms([[c[3], pw('x', 3)]])} → ${lm(1) ? '−∞' : '+∞'}, kai x → +∞.`))
    ]
  };
}

function t4grat(g) {
  const T = t4T(g), kind = pick([0, 0, 1, 2, 3]), a = nz(-6, 6), MM = [T('maximum', 'maksimumas'), T('minimum', 'minimumas'), T('neither', 'nei vienas')];
  const ref = 'ℝ';
  if (kind < 2) {
    let p, q;
    if (kind === 0) { const c = nz(-4, 4); p = Math.min(0, c); q = Math.max(0, c); } else { p = ri(-3, 2); q = ri(p + 1, 3); }
    const expanded = kind === 0 && Math.random() < 0.5, side = Math.random() < 0.5 ? 0 : 1;
    const P0 = side ? q : p, m = new Q(p + q, 2), ym = new Q(-4 * a, (q - p) * (q - p)), gm = new Q(-(q - p) * (q - p), 4);
    const den = expanded ? poly([p * q, -(p + q), 1], 'x') : p === 0 ? `${t4X}(${lin(q)})` : q === 0 ? `${t4X}(${lin(p)})` : `(${lin(p)})(${lin(q)})`;
    const gtxt = terms([[1, pw('x', 2)], [-(p + q), t4X], [p * q, '']]), gp = terms([[2, t4X], [-(p + q), '']]), yy = big(H(a), den);
    const f = x => a / ((x - p) * (x - q)), mx = a > 0;
    const chart = t4chart([{ t: H(p), ex: true }, { t: H(m) }, { t: H(q), ex: true }], mx ? ['+', '+', '−', '−'] : ['−', '−', '+', '+'], T);
    const gl = side ? -1 : 1, left = Math.sign(a) * gl, right = -left, ex0 = (s) => s > 0 ? 0 : 1;
    const limSt = (isRight) => {
      const s = isRight ? right : left, to = `${H(P0)}<sup>${isRight ? '+' : '−'}</sup>`;
      return st(T(`One-sided limit at the point x = ${H(P0)} where y is not defined: ${limOf('x', to, 'y')} is`, `Vienpusė riba taške x = ${H(P0)}, kuriame y neapibrėžta: ${limOf('x', to, 'y')} lygi`), [choice(t4OPT)], [ex0(s)],
        T(`x is just ${isRight ? 'right' : 'left'} of ${H(P0)}: find the sign of each factor of the denominator, then of the whole fraction.`, `x yra ką tik ${isRight ? 'dešiniau' : 'kairiau'} už ${H(P0)}: nustatykite kiekvieno vardiklio daugiklio ženklą, tada visos trupmenos ženklą.`),
        T(`Near ${H(P0)} from the ${isRight ? 'right' : 'left'} the denominator is a tiny ${s * Math.sign(a) > 0 ? 'positive' : 'negative'} number and the numerator ${H(a)} is ${a > 0 ? 'positive' : 'negative'}: y → ${s > 0 ? '+∞' : '−∞'}.`, `Prie ${H(P0)} ${isRight ? 'iš dešinės' : 'iš kairės'} vardiklis yra labai mažas ${s * Math.sign(a) > 0 ? 'teigiamas' : 'neigiamas'} skaičius, o skaitiklis ${H(a)} yra ${a > 0 ? 'teigiamas' : 'neigiamas'}: y → ${s > 0 ? '+∞' : '−∞'}.`));
    };
    return {
      v: { kind: 'rat', f, p, q, a, P0, m: m.v },
      q: T(`Investigate the function y = ${yy}: where it is not defined, extrema, and the limits at the points where it is not defined and at ±∞.`, `Ištirkite funkciją y = ${yy}: kur ji neapibrėžta, ekstremumus ir ribas neapibrėžtumo taškuose bei kai x → ±∞.`),
      steps: [
        st(T('The domain D(y) = ℝ \\ {…}. The two x values that are not in D(y), in either order:', 'Apibrėžimo sritis D(y) = ℝ \\ {…}. Abi x reikšmės, nepriklausančios D(y), bet kokia tvarka:'), [num('x<sub>1</sub> ='), num('x<sub>2</sub> =')], [new Q(p), new Q(q)],
          T('The denominator must not be 0. Solve (denominator) = 0.', 'Vardiklis negali būti 0. Išspręskite (vardiklis) = 0.'), `${den} = 0 ⇒ x = ${H(p)}, x = ${H(q)}; D(y) = ℝ \\ {${H(p)}; ${H(q)}}`, { val: t4two(p, q, T('Solve (denominator) = 0 and give both roots.', 'Išspręskite (vardiklis) = 0 ir parašykite abi šaknis.')) }),
        st(T('Critical point: solve y′ = 0. x =', 'Kritinis taškas: išspręskite y′ = 0. x ='), [num('x =')], [m],
          T('y = a/g, so y′ = −a·g′/g². The numerator must be 0.', 'y = a/g, todėl y′ = −a·g′/g². Skaitiklis turi būti lygus 0.'),
          `y′ = ${big(`${t4co(-a)}(${gp})`, `(${gtxt})<sup>2</sup>`)} = 0 ⇒ ${gp} = 0 ⇒ x = ${H(m)}`),
        st(T(`What is at x = ${H(m)}? (the sign of y′ on both sides)`, `Kas yra taške x = ${H(m)}? (y′ ženklas iš abiejų pusių)`), [choice(MM)], [mx ? 0 : 1],
          T('The numerator −a(2x − …) changes sign at the critical point; the denominator is a square, so it is positive. + to − is a maximum.', 'Skaitiklis −a(2x − …) keičia ženklą kritiniame taške; vardiklis yra kvadratas, todėl teigiamas. Iš + į − – maksimumas.'), chart),
        st(T('The value of y at the extremum:', 'y reikšmė ekstremumo taške:'), [num('y =')], [ym], T('Substitute the critical x into y.', 'Kritinį x įstatykite į y.'),
          `y(${H(m)}) = ${big(H(a), H(gm))} = ${H(ym)}; ${mx ? T('max', 'maks.') : T('min', 'min.')} (${H(m)}; ${H(ym)})`),
        limSt(false), limSt(true),
        st(T(`${limOf('x', '±∞', 'y')} =`, `${limOf('x', '±∞', 'y')} =`), [num('=', INF)], [0], T('The denominator grows like x², the numerator stays a constant.', 'Vardiklis auga kaip x², skaitiklis lieka pastovus.'), T('number/∞ = 0: the line y = 0 is a horizontal asymptote.', 'skaičius/∞ = 0: tiesė y = 0 yra horizontalioji asimptotė.'))
      ]
    };
  }
  const k = ri(1, 3), k2 = k * k, kk = `${pw('x', 2)} + ${k2}`;
  if (kind === 2) {
    const f = x => a * x / (x * x + k2), ymx = new Q(Math.abs(a), 2 * k), xmx = a > 0 ? k : -k, xmn = -xmx, yy = big(terms([[a, t4X]]), kk);
    const chart = t4chart([{ t: H(-k) }, { t: H(k) }], a > 0 ? ['−', '+', '−'] : ['+', '−', '+'], T);
    return {
      v: { kind: 'rat2', f, a, k },
      q: T(`Investigate the function y = ${yy}: domain, extrema and the limit at ±∞.`, `Ištirkite funkciją y = ${yy}: apibrėžimo sritį, ekstremumus ir ribą, kai x → ±∞.`),
      steps: [
        st(T('The domain D(y):', 'Apibrėžimo sritis D(y):'), [choice([ref, 'ℝ \\ {0}', `ℝ \\ {${k}}`, `ℝ \\ {${MIN}${k}; ${k}}`])], [0], T('Can the denominator be 0?', 'Ar vardiklis gali būti lygus 0?'), T(`${kk} ≥ ${k2} > 0, so the denominator is never 0 and D(y) = ℝ.`, `${kk} ≥ ${k2} > 0, todėl vardiklis niekada nelygus 0 ir D(y) = ℝ.`)),
        st(T('Critical points: solve y′ = 0, the two x values in either order:', 'Kritiniai taškai: išspręskite y′ = 0, abi x reikšmės bet kokia tvarka:'), [num('x<sub>1</sub> ='), num('x<sub>2</sub> =')], [new Q(-k), new Q(k)],
          T('Quotient rule; the denominator is positive, so only the numerator matters.', 'Dalmens išvestinė; vardiklis teigiamas, todėl svarbus tik skaitiklis.'),
          `y′ = ${big(`${H(a)}(${k2} − ${pw('x', 2)})`, `(${kk})<sup>2</sup>`)} = 0 ⇒ x² = ${k2} ⇒ x = ${H(-k)}, x = ${H(k)}`, { val: t4two(-k, k, T('Solve y′ = 0 and give both roots.', 'Išspręskite y′ = 0 ir parašykite abi šaknis.')) }),
        st(T('x of the maximum and x of the minimum:', 'Maksimumo x ir minimumo x:'), [num('x<sub>max</sub> ='), num('x<sub>min</sub> =')], [new Q(xmx), new Q(xmn)],
          T('Look at the sign of y′ in the three intervals: + to − is a maximum.', 'Pažiūrėkite į y′ ženklą trijuose intervaluose: iš + į − – maksimumas.'), chart),
        st(T('y at the maximum and at the minimum:', 'y maksimume ir minimume:'), [num('y<sub>max</sub> ='), num('y<sub>min</sub> =')], [ymx, ymx.mul(-1)], T('Substitute the two x values into y.', 'Abi x reikšmes įstatykite į y.'),
          `y(${H(xmx)}) = ${H(ymx)}, y(${H(xmn)}) = ${H(ymx.mul(-1))}`),
        st(T(`${limOf('x', '±∞', 'y')} =`, `${limOf('x', '±∞', 'y')} =`), [num('=', INF)], [0], T('Compare the degrees of the top and the bottom.', 'Palyginkite skaitiklio ir vardiklio laipsnius.'), T('Degree of the top 1 < degree of the bottom 2, so the limit is 0 (the horizontal asymptote y = 0).', 'Skaitiklio laipsnis 1 < vardiklio laipsnio 2, todėl riba 0 (horizontalioji asimptotė y = 0).'))
      ]
    };
  }
  const f = x => a / (x * x + k2), mx = a > 0, y0 = new Q(a, k2), yy = big(H(a), kk);
  const chart = t4chart([{ t: '0' }], mx ? ['+', '−'] : ['−', '+'], T);
  return {
    v: { kind: 'rat3', f, a, k },
    q: T(`Investigate the function y = ${yy}: domain, extremum and the limit at ±∞.`, `Ištirkite funkciją y = ${yy}: apibrėžimo sritį, ekstremumą ir ribą, kai x → ±∞.`),
    steps: [
      st(T('The domain D(y):', 'Apibrėžimo sritis D(y):'), [choice([ref, 'ℝ \\ {0}', `ℝ \\ {${k}}`, `ℝ \\ {${MIN}${k}; ${k}}`])], [0], T('Can the denominator be 0?', 'Ar vardiklis gali būti lygus 0?'), T(`${kk} ≥ ${k2} > 0, so D(y) = ℝ.`, `${kk} ≥ ${k2} > 0, todėl D(y) = ℝ.`)),
      st(T('Critical point: solve y′ = 0. x =', 'Kritinis taškas: išspręskite y′ = 0. x ='), [num('x =')], [new Q(0)], T('y′ = −a·(2x)/(…)². When is the numerator 0?', 'y′ = −a·(2x)/(…)². Kada skaitiklis lygus 0?'), `y′ = ${big(`${t4co(-2 * a)}${t4X}`, `(${kk})<sup>2</sup>`)} = 0 ⇒ x = 0`),
      st(T('What is at x = 0?', 'Kas yra taške x = 0?'), [choice(MM)], [mx ? 0 : 1], T('Check the sign of y′ just left and just right of 0.', 'Patikrinkite y′ ženklą kairėje ir dešinėje nuo 0.'), chart),
      st(T('The value of y at the extremum:', 'y reikšmė ekstremumo taške:'), [num('y =')], [y0], T('Substitute x = 0 into y.', 'Įstatykite x = 0 į y.'), `y(0) = ${H(y0)}`),
      st(T(`${limOf('x', '±∞', 'y')} =`, `${limOf('x', '±∞', 'y')} =`), [num('=', INF)], [0], T('A constant divided by something huge.', 'Pastovus skaičius, padalytas iš labai didelio.'), T('number/∞ = 0: the line y = 0 is a horizontal asymptote.', 'skaičius/∞ = 0: tiesė y = 0 yra horizontalioji asimptotė.'))
    ]
  };
}

function t4gexpln(g) {
  const T = t4T(g), ke = ri(0, 5), X = t4X, MM = [T('maximum', 'maksimumas'), T('minimum', 'minimumas'), T('neither', 'nei vienas')];
  const DS = ['ℝ', 'ℝ \\ {0}', '(0; +∞)', '[0; +∞)'], E = Math.E, EN = '+∞', LIMS = [];
  let f, ex, dom, crit, ek = false, type, vals, lims, chartC, solD, yp, xcs;
  const R3 = T('Calculator; round to 3 decimals:', 'Skaičiuotuvas; suapvalinkite iki 3 skaitmenų po kablelio:');
  if (ke === 0) {
    const a = pick([1, -1, 2, -2, 3, -3]); f = x => x * Math.exp(a * x); ex = `${X}·${t4e(a)}`; dom = 0; crit = [new Q(-1, a)]; type = a > 0 ? 1 : 0; vals = [-1 / (a * E)];
    lims = [{ to: MIN + '∞', a: a > 0 ? 2 : 1, pt: [-40, -60], why: a > 0 ? T(`${t4e(a)} → 0 faster than x grows`, `${t4e(a)} → 0 greičiau nei auga x`) : T(`x → −∞ and ${t4e(a)} → +∞`, `x → −∞, o ${t4e(a)} → +∞`) }, { to: '+∞', a: a > 0 ? 0 : 2, pt: [40, 60], why: a > 0 ? T(`x → +∞ and ${t4e(a)} → +∞`, `x → +∞, o ${t4e(a)} → +∞`) : T(`${t4e(a)} → 0 faster than x grows`, `${t4e(a)} → 0 greičiau nei auga x`) }];
    yp = `y′ = ${t4e(a)}(${terms([[1, ''], [a, t4X]])}) = 0 ⇒ x = ${H(crit[0])}`; chartC = t4chart([{ t: H(crit[0]) }], a > 0 ? ['−', '+'] : ['+', '−'], T);
  } else if (ke === 1) {
    const a = ri(1, 3); f = x => x * x * Math.exp(-a * x); ex = `${X}<sup>2</sup>·${t4e(-a)}`; dom = 0; crit = [new Q(0), new Q(2, a)]; type = 2; vals = [4 / (a * a) * Math.exp(-2), 0];
    lims = [{ to: MIN + '∞', a: 0, pt: [-40, -60], why: T('x² → +∞ and e^(−ax) → +∞', 'x² → +∞ ir e^(−ax) → +∞') }, { to: '+∞', a: 2, pt: [40, 60], why: T('e^(−ax) → 0 faster than x² grows', 'e^(−ax) → 0 greičiau nei auga x²') }];
    yp = `y′ = ${t4e(-a)}·${X}(2 − ${t4ax(a)}) = 0 ⇒ x = 0, x = ${H(crit[1])}`; chartC = t4chart([{ t: '0' }, { t: H(crit[1]) }], ['−', '+', '−'], T);
  } else if (ke === 2) {
    f = x => Math.log(x) / x; ex = big(`ln ${X}`, X); dom = 2; crit = [new Q(1)]; ek = true; type = 0; vals = [1 / E];
    lims = [{ to: '0<sup>+</sup>', a: 1, pt: [1e-4, 1e-8], why: T('ln x → −∞ and 1/x → +∞', 'ln x → −∞, o 1/x → +∞') }, { to: '+∞', a: 2, pt: [1e4, 1e8], why: T('ln x grows slower than x', 'ln x auga lėčiau nei x') }];
    yp = `y′ = ${big(`1 − ln ${X}`, `${X}<sup>2</sup>`)} = 0 ⇒ ln x = 1 ⇒ x = e<sup>1</sup>`; chartC = t4chart([{ t: 'e' }], ['+', '−'], T);
  } else if (ke === 3) {
    f = x => x * Math.log(x); ex = `${X} ln ${X}`; dom = 2; crit = [new Q(-1)]; ek = true; type = 1; vals = [-1 / E];
    lims = [{ to: '0<sup>+</sup>', a: 2, pt: [1e-4, 1e-8], why: T('x·ln x = ln x / (1/x) is ∞/∞; L’Hôpital gives (1/x)/(−1/x²) = −x → 0', 'x·ln x = ln x / (1/x) – neapibrėžtumas ∞/∞; pagal Liopitalį (1/x)/(−1/x²) = −x → 0') }, { to: '+∞', a: 0, pt: [1e4, 1e8], why: T('both factors → +∞', 'abu daugikliai → +∞') }];
    yp = `y′ = ln ${X} + 1 = 0 ⇒ ln x = −1 ⇒ x = e<sup>${MIN}1</sup>`; chartC = t4chart([{ t: `e<sup>${MIN}1</sup>` }], ['−', '+'], T);
  } else if (ke === 4) {
    const a = ri(1, 3); f = x => x - a * Math.log(x); ex = `${X} − ${a === 1 ? '' : a}ln ${X}`; dom = 2; crit = [new Q(a)]; type = 1; vals = [a - a * Math.log(a)];
    lims = [{ to: '0<sup>+</sup>', a: 0, pt: [1e-30, 1e-300], why: T(`${MIN}${a === 1 ? '' : a}ln x → +∞ while x → 0`, `${MIN}${a === 1 ? '' : a}ln x → +∞, o x → 0`) }, { to: '+∞', a: 0, pt: [1e8, 1e16], why: T(`x grows faster than ${a === 1 ? '' : a}ln x`, `x auga greičiau nei ${a === 1 ? '' : a}ln x`) }];
    yp = `y′ = 1 − ${a === 1 ? FR(1, X) : FR(a, X)} = 0 ⇒ x = ${a}`; chartC = t4chart([{ t: String(a) }], ['−', '+'], T);
  } else {
    f = x => Math.exp(x) / x; ex = big(`e<sup>${X}</sup>`, X); dom = 1; crit = [new Q(1)]; type = 1; vals = [E];
    lims = [{ to: '0<sup>' + MIN + '</sup>', a: 1, pt: [-1e-4, -1e-8], why: T('e^x → 1 and x → 0⁻, so the fraction is a huge negative number', 'e^x → 1, o x → 0⁻, todėl trupmena yra labai didelis neigiamas skaičius') }, { to: '0<sup>+</sup>', a: 0, pt: [1e-4, 1e-8], why: T('e^x → 1 and x → 0⁺, so the fraction is a huge positive number', 'e^x → 1, o x → 0⁺, todėl trupmena yra labai didelis teigiamas skaičius') }];
    yp = `y′ = ${big(`e<sup>${X}</sup>(${X} − 1)`, `${X}<sup>2</sup>`)} = 0 ⇒ x = 1`; chartC = t4chart([{ t: '0', ex: true }, { t: '1' }], ['−', '−', '+'], T);
  }
  const two = crit.length === 2, xr = ek ? crit.map(c => Math.exp(c.v)) : crit.map(c => c.v);
  const dsol = dom === 0 ? T('The formula has no division, root or logarithm: D(y) = ℝ.', 'Formulėje nėra dalybos, šaknies ar logaritmo: D(y) = ℝ.') : dom === 1 ? T('Division by x: x ≠ 0, D(y) = ℝ \\ {0}.', 'Dalyba iš x: x ≠ 0, D(y) = ℝ \\ {0}.') : T('ln x needs x > 0: D(y) = (0; +∞).', 'ln x apibrėžtas, kai x > 0: D(y) = (0; +∞).');
  const steps = [
    st(T('The domain D(y):', 'Apibrėžimo sritis D(y):'), [choice(DS)], [dom], T('Where can the formula not be evaluated: division by 0, logarithm of x ≤ 0?', 'Kur formulės apskaičiuoti negalima: dalyba iš 0, logaritmas iš x ≤ 0?'), dsol)
  ];
  if (two) {
    steps.push(st(T('Critical points: solve y′ = 0. The two x values in either order:', 'Kritiniai taškai: išspręskite y′ = 0. Abi x reikšmės bet kokia tvarka:'), [num('x<sub>1</sub> ='), num('x<sub>2</sub> =')], crit,
      T('Differentiate with the product rule and take the common factor out.', 'Diferencijuokite pagal sandaugos taisyklę ir iškelkite bendrą daugiklį.'), yp, { val: t4two(crit[0].v, crit[1].v, T('Solve y′ = 0 and give both roots.', 'Išspręskite y′ = 0 ir parašykite abi šaknis.')) }));
    steps.push(st(T('x of the maximum and x of the minimum (the sign of y′ on both sides: + to − is a maximum):', 'Maksimumo x ir minimumo x (y′ ženklas iš abiejų pusių: iš + į − – maksimumas):'), [num('x<sub>max</sub> ='), num('x<sub>min</sub> =')], [crit[1], crit[0]], T('Test the sign of y′ in the three intervals.', 'Patikrinkite y′ ženklą trijuose intervaluose.'), chartC));
    steps.push(st(T(`y at the maximum and at the minimum. ${R3}`, `y maksimume ir minimume. ${R3}`), [num('y<sub>max</sub> =', { tol: 0.001 }), num('y<sub>min</sub> =', { tol: 0.001 })], vals, T('Substitute the two x values into y.', 'Abi x reikšmes įstatykite į y.'),
      `y(${H(crit[1])}) = ${H(t4r4(vals[0]))}, y(0) = 0`));
  } else {
    steps.push(st(ek ? T('Critical point: solve y′ = 0. It has the form x = e<sup>k</sup>. k =', 'Kritinis taškas: išspręskite y′ = 0. Jis yra x = e<sup>k</sup>. k =') : T('Critical point: solve y′ = 0. x =', 'Kritinis taškas: išspręskite y′ = 0. x ='), [num(ek ? 'k =' : 'x =')], crit,
      T('Differentiate, set y′ = 0. For ln x = k, x = e^k.', 'Diferencijuokite ir prilyginkite y′ = 0. Jei ln x = k, tai x = e^k.'), yp));
    steps.push(st(T('What is at this point? (the sign of y′ on both sides)', 'Kas yra šiame taške? (y′ ženklas iš abiejų pusių)'), [choice(MM)], [type], T('+ to − is a maximum, − to + is a minimum. Test a point on each side.', 'Iš + į − – maksimumas, iš − į + – minimumas. Patikrinkite po tašką iš abiejų pusių.'), chartC));
    steps.push(st(T(`The value of y at the critical point. ${R3}`, `y reikšmė kritiniame taške. ${R3}`), [num('y =', { tol: 0.001 })], vals, T('Substitute the critical x into y.', 'Kritinį x įstatykite į y.'), `y = ${H(t4r4(vals[0]))}  ⇒  ${type === 0 ? T('max', 'maks.') : T('min', 'min.')}`));
  }
  for (const L of lims) steps.push(st(T(`${limOf('x', L.to, 'y')} is`, `${limOf('x', L.to, 'y')} lygi`), [choice(t4OPT)], [L.a], T('Which part of the expression wins? Compare how fast the factors grow or shrink.', 'Kuri išraiškos dalis nugali? Palyginkite, kaip greitai daugikliai auga ar mažėja.'), `${L.why}: ${H(L.a === 0 ? Infinity : L.a === 1 ? -Infinity : 0)}`));
  return {
    v: { kind: 'expln', f, dom, xr, type, two, lims: lims.map(L => ({ a: L.a, pt: L.pt })), ek },
    q: T(`Investigate the function y = ${ex}: domain, extremum, and the limits at the ends of the domain.`, `Ištirkite funkciją y = ${ex}: apibrėžimo sritį, ekstremumą ir ribas srities galuose.`),
    steps
  };
}

/* ---------- registration (English) ---------- */
reg('dydiff', 12, 'The differential dy and the change Δy', 'Diferencialas dy ir pokytis Δy',
  'dy = y′(x₀)·Δx is the change of the tangent line; it approximates the true change Δy = y(x₀ + Δx) − y(x₀) when Δx is small. To approximate a value, take y(x₀ + Δx) ≈ y(x₀) + dy with an x₀ where y is easy to compute.',
  () => t4dydiff(0));
reg('lhop', 12, "L'Hôpital's rule: 0/0 and ∞/∞", 'Liopitalio taisyklė: 0/0 ir ∞/∞',
  "If substituting gives 0/0 or ∞/∞, then lim f/g = lim f′/g′ (differentiate top and bottom separately, not as a quotient) provided the new limit exists. If the form is still 0/0 or ∞/∞, repeat. Check the form before every step.",
  () => t4lhop(0));
reg('gpoly', 13, 'Graph of a cubic', 'Kubinės funkcijos grafikas',
  'Course scheme: 1) D(y); 2) y′ = 0, sign chart of y′ (+ to − is a maximum, − to + a minimum); 3) y″ = 0, sign change of y″ gives an inflection point; 4) limits at the ends of the domain. Write the sign chart down: it decides everything.',
  () => t4gpoly(0));
reg('grational', 13, 'Graph of a rational function', 'Racionaliosios funkcijos grafikas',
  'Course scheme: D(y) (the denominator must not be 0); y′ = 0 and the sign chart (the excluded points also split the intervals); the values at the extrema; one-sided limits at the excluded points (vertical asymptotes) and limits at ±∞ (horizontal asymptote).',
  () => t4grat(0));
reg('gexpln', 13, 'Graphs with eˣ and ln x', 'Funkcijos su eˣ ir ln x',
  'Course scheme with the new derivatives: (eˣ)′ = eˣ and (ln x)′ = 1/x. Domain first (ln x needs x > 0, a fraction needs a non-zero denominator), then y′ = 0 and the sign chart, then the limits at the ends of the domain; e^x beats every power of x, every power of x beats ln x.',
  () => t4gexpln(0));
