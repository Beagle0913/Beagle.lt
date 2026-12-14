/* Maths trainer: English exercise types, topics 10-13 (Task A). Top-level names start with t3.
   Each generator is written once as t3<id>(T) and takes a table of texts T; the Lithuanian table is in lt3.js,
   so both languages draw random numbers in exactly the same order. */
const t3X = I('x');
const t3Q = (n, d = 1) => new Q(n, d);
const t3a = c => terms([[c, t3X]]);                                       // 3x, −x, 3/2 x
const t3tr = (name, c) => { const a = t3a(c); return a.startsWith(MIN) ? `${name}(${a})` : `${name} ${a}`; };   // sin 3x, sin(−2x)
const t3cf = c => c === 1 ? '' : c === -1 ? MIN : H(c);                  // coefficient in front of a symbol
const t3sg = (a, rest) => `${a < 0 ? '−' : '+'} ${rest}`;
const t3mul = (...f) => f.map((s, i) => (i && s.startsWith(MIN)) ? `(${s})` : s).join('·');
const t3fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
function t3lin(list) {                    // [[coefficient, html], …]; a minus sign at the start of html moves to the coefficient
  let out = '';
  for (let [c, s] of list) {
    if (!c) continue;
    if (s.startsWith(MIN)) { s = s.slice(1); c = -c; }
    const neg = c < 0, a = Math.abs(c);
    const body = a === 1 ? s : H(a) + (s.startsWith('<i>') || s.startsWith('(') ? '' : '·') + s;
    out += out ? (neg ? ' − ' : ' + ') + body : (neg ? MIN : '') + body;
  }
  return out || '0';
}
function t3chain(c, np, dp) {             // c·(np[0]·np[1]…)/(dp[0]·…) as HTML; c is a Q
  const neg = c.n < 0, n = Math.abs(c.n), d = c.d, dot = s => (s.startsWith('<i>') || s.startsWith('(') ? '' : '·');
  const top = np.length ? ((n !== 1 ? H(n) + dot(np[0]) : '') + np.join('·')) : String(n);
  if (!dp.length && d === 1) return (neg ? MIN : '') + top;
  const bot = dp.length ? ((d !== 1 ? H(d) + dot(dp[0]) : '') + dp.join('·')) : String(d);
  return (neg ? MIN : '') + big(top, bot);
}
const t3sep = (gs, pts, tol = 1e-4) => gs.every((g, i) => gs.every((h, j) => j <= i || pts.some(p => Math.abs(g(p) - h(p)) > tol * Math.max(1, Math.abs(g(p))))));
function t3mix(items, goods) {            // items[0] is the right one; returns the shuffled list, the index of the right one and the permutation
  const order = shuffle(items.map((_, i) => i));
  return { opts: order.map(i => items[i]), ans: order.indexOf(0), order };
}
const t3form1 = '1<sup>∞</sup>', t3formE = [t3form1, '0/0', '∞/∞', '0·∞'];

/* ---------- topic 10: sin x / x ---------- */
function t3limsin(T) {
  const kind = ri(0, 6), a = nz(-5, 5); let b; do { b = nz(-5, 5); } while (kind === 1 && b === a);
  const c = nz(-4, 4), ax = t3a(a), bx = t3a(b), sa = t3tr('sin', a), sb = t3tr('sin', b), z = limOf('x', 0, '');
  let f, std, num_, L, pre = '';
  if (kind === 0) { f = big(sa, bx); std = big(sa, ax); num_ = t3Q(a, b); }
  else if (kind === 1) { f = big(sa, sb); std = `${big(sa, ax)}·${big(bx, sb)}`; num_ = t3Q(a, b); }
  else if (kind === 2) { f = big(t3tr('tg', a), bx); std = `${big(sa, ax)}·${FR(1, t3tr('cos', a))}`; num_ = t3Q(a, b); }
  else if (kind === 3) { f = big(t3tr('arcsin', a), bx); std = big(t3tr('arcsin', a), ax); num_ = t3Q(a, b); }
  else if (kind === 4) {
    const half = t3Q(a, 2), sh = t3tr('sin', half);
    f = big(`1 − ${t3tr('cos', a)}`, terms([[b, pw('x', 2)]])); std = `(${big(sh, t3a(half))})<sup>2</sup>`; num_ = t3Q(a * a, 2 * b);
    pre = `1 − ${t3tr('cos', a)} = 2sin<sup>2</sup>(${t3a(half)}); `;
  }
  else if (kind === 5) { f = `${I('x')}·${t3tr('ctg', a)}`; std = `${big(ax, sa)}·${t3tr('cos', a)}`; num_ = t3Q(1, a); }
  else { const lin1 = terms([[b, t3X], [c, '']]); f = big(sa, terms([[b, pw('x', 2)], [c, t3X]])); std = `${big(sa, ax)}·${FR(1, lin1)}`; num_ = t3Q(a); pre = `${terms([[b, pw('x', 2)], [c, t3X]])} = ${I('x')}(${lin1}); `; }
  L = kind === 6 ? t3Q(a, c) : num_;
  const fin = kind === 6 ? `${H(num_)}·1·${FR(1, H(c))} = ${H(L)}` : `${H(num_)}·1 = ${H(L)}`;
  return { v: { kind, a, b, c }, q: T.find(limOf('x', 0, f)),
    steps: [
      st(T.ls1q, [choice(T.formsS)], [kind === 5 ? 2 : 0], T.ls1h, kind === 5 ? T.s0inf : T.s00),
      st(T.ls2q(f, std), [num(T.number, { w: 5 })], [num_], T.ls2h[kind], `${pre}${f} = ${P(num_)}·${std}`),
      st(T.ls3q, [num(T.limit, { w: 5 })], [L], T.ls3h, fin)
    ] };
}
const t3EN = {
  find: s => `Find ${s}.`, number: 'number =', limit: 'limit =', limE: 'limit = e^', wh: 'where',
  formsS: ['0/0', '∞/∞', '0·∞', t3form1, 'a number'],
  ls1q: `Substituting ${I('x')} = 0 into the expression gives the form:`, ls1h: 'Which parts of the expression tend to 0, which to ∞?',
  s00: 'Numerator and denominator both tend to 0: the form 0/0.', s0inf: `${I('x')} → 0 and ctg → ∞: the form 0·∞.`,
  ls2q: (f, std) => `Rewrite ${f} = (number)·${std}, using standard limits. The number in front is:`,
  ls2h: ['Make the denominator equal to the sine’s argument: multiply and divide by suitable numbers.',
    'Pull out numbers so that sin(ax)/(ax) and (bx)/sin(bx) appear; both standard limits equal 1.',
    'tg = sin/cos. Create sin(ax)/(ax); cos(ax) → 1.',
    'Put t = arcsin(ax). Then ax = sin t and t → 0, so arcsin(ax)/(ax) = t/sin t → 1.',
    'Use 1 − cos u = 2 sin²(u/2), then create sin(ax/2)/(ax/2), squared.',
    'ctg = cos/sin. Create (ax)/sin(ax); cos(ax) → 1.',
    'Take x out of the denominator, then create sin(ax)/(ax).'],
  ls3q: 'The limit is:', ls3h: 'Every standard factor tends to 1; substitute x = 0 into what is left.',
  le1q: 'Substituting (x → the given value) gives the form:', le1h: 'What does the base tend to, and the exponent?', le1s: 'The base tends to 1 and the exponent to ∞: the form 1<sup>∞</sup>.',
  le1sB: 'Both the numerator and the denominator tend to 0: the form 0/0.',
  le2q: `Write the base as 1 + 1/${I('t')}, so that the expression becomes ((1 + 1/${I('t')})<sup>${I('t')}</sup>)<sup>${I('k')}</sup> with ${I('t')} → ∞. Then the limit is e<sup>${I('k')}</sup>. Find ${I('k')}.`,
  le2h: ['Put t = x/a, so that a/x = 1/t, and write the exponent with t.', 'Put t = 1/(ax); the exponent b/x must be written with t.', 'Write (x + c)/(x + d) = 1 + (c − d)/(x + d) and t = (x + d)/(c − d).', 'Write 1 − a/x = 1 + 1/t with t = −x/a.'],
  le3q: 'Use the equivalence of small quantities: for small u, e<sup>u</sup> − 1 and ln(1 + u) both behave like u. The limit is:',
  le3h: ['Replace e<sup>ax</sup> − 1 by its standard limit (e<sup>u</sup> − 1)/u → 1 with u = ax.', 'Replace ln(1 + ax) by its standard limit ln(1 + u)/u → 1 with u = ax.']
};
reg('limsin', 10, 'sin x / x and its relatives', 'Riba sin x / x ir giminingos',
  'The standard limit is sin u / u → 1 when u → 0. Make the expression look like it: the argument of the sine must also stand in the denominator. Pull the leftover numbers in front; the standard factors tend to 1.',
  () => t3limsin(t3EN));

/* ---------- topic 10: the number e ---------- */
function t3lime(T) {
  const kind = ri(0, 5);
  if (kind >= 4) {
    const a = nz(-4, 4), b = nz(-4, 4), ax = t3a(a), L = t3Q(a, b);
    const f = kind === 4 ? big(`e<sup>${ax}</sup> − 1`, t3a(b)) : big(`ln(1 + ${ax})`.replace('+ −', '− '), t3a(b)), std = kind === 4 ? big(`e<sup>${ax}</sup> − 1`, ax) : big(`ln(1 + ${ax})`.replace('+ −', '− '), ax);
    return { v: { kind, a, b }, q: T.find(limOf('x', 0, f)),
      steps: [
        st(T.le1q, [choice(t3formE)], [1], T.le1h, T.le1sB),
        st(T.le3q, [num(T.limit, { w: 5 })], [L], T.le3h[kind - 4], `${f} = ${P(L)}·${std} → ${P(L)}·1 = ${H(L)}`)
      ] };
  }
  let a, b, c = 0, d = 0, k, f, to = '+∞', sol;
  const tt = `(1 + ${FR(1, I('t'))})<sup>${I('t')}</sup>`;
  if (kind === 0) {
    a = nz(-3, 3); b = nz(-3, 3); k = a * b; f = `(1 ${t3sg(a, FR(Math.abs(a), t3X))})<sup>${t3a(b)}</sup>`;
    sol = `${f} = (${tt})<sup>${k}</sup> → e<sup>${k}</sup>, ${T.wh} ${I('t')} = ${FR('x', H(a))}`;
  } else if (kind === 1) {
    a = nz(-3, 3); b = nz(-3, 3); k = a * b; to = 0; f = `(${terms([[1, ''], [a, t3X]])})<sup>${FR(H(b), t3X)}</sup>`;
    sol = `${f} = (${tt})<sup>${k}</sup> → e<sup>${k}</sup>, ${T.wh} ${I('t')} = ${FR(1, t3a(a))}`;
  } else if (kind === 2) {
    b = nz(-3, 3); do { c = ri(-3, 4); d = ri(-3, 4); } while (c === d); k = b * (c - d);
    f = `(${big(terms([[1, t3X], [c, '']]), terms([[1, t3X], [d, '']]))})<sup>${t3a(b)}</sup>`;
    sol = `${big(terms([[1, t3X], [c, '']]), terms([[1, t3X], [d, '']]))} = 1 + ${FR(H(c - d), terms([[1, t3X], [d, '']]))}; ${T.wh} ${I('t')} = ${FR(terms([[1, t3X], [d, '']]), H(c - d))}, ${t3a(b)} = ${H(k)}·${I('t')}·${FR('x', terms([[1, t3X], [d, '']]))} → e<sup>${k}</sup>`;
  } else {
    a = ri(1, 5); k = -a; f = `(1 − ${FR(a, t3X)})<sup>${t3X}</sup>`;
    sol = `${f} = (${tt})<sup>${k}</sup> → e<sup>${k}</sup>, ${T.wh} ${I('t')} = ${FR(MIN + I('x'), a)}`;
  }
  return { v: { kind, a, b, c, d }, q: T.find(limOf('x', to, f)),
    steps: [
      st(T.le1q, [choice(t3formE)], [0], T.le1h, T.le1s),
      st(T.le2q, [num(T.limE, { w: 4 })], [k], T.le2h[kind], sol)
    ] };
}
reg('lime', 10, 'The number e and 1<sup>∞</sup>', 'Skaičius e ir neapibrėžtumas 1<sup>∞</sup>',
  'The form 1<sup>∞</sup> comes from the standard limit (1 + 1/t)<sup>t</sup> → e when t → ∞. Write the base as 1 + 1/t, then the exponent as k·t: the limit is e<sup>k</sup>. Near 0, e<sup>u</sup> − 1 and ln(1 + u) behave like u.',
  () => t3lime(t3EN));

/* ---------- topic 11: table derivatives, sum, product, quotient ---------- */
const t3pwx = n => pw('x', n), t3Y1 = `${I('y')}′`;
function t3fn1(id, p) {          // s: the function, F: its values, k·m: the derivative (m without the number k), dF: its values; bk·bm / B: the classic wrong derivative
  const rx = root(t3X), sq = t3pwx(2);
  switch (id) {
    case 'pow': return { id, s: t3pwx(p), F: x => Math.pow(x, p), k: p, m: t3pwx(p - 1), dF: x => p * Math.pow(x, p - 1), bk: p, bm: t3pwx(p), B: x => p * Math.pow(x, p) };
    case 'sqrt': return { id, s: rx, F: Math.sqrt, k: 1, m: big(1, `2${rx}`), dF: x => 0.5 / Math.sqrt(x), bk: 1, bm: big(1, rx), B: x => 1 / Math.sqrt(x) };
    case 'cbrt': return { id, s: root(t3X, 3), F: Math.cbrt, k: 1, m: big(1, `3${root(sq, 3)}`), dF: x => 1 / (3 * Math.pow(Math.cbrt(x), 2)), bk: 1, bm: big(1, `3${root(t3X, 3)}`), B: x => 1 / (3 * Math.cbrt(x)) };
    case 'inv': return { id, s: FR(1, t3X), F: x => 1 / x, k: -1, m: FR(1, sq), dF: x => -1 / (x * x), bk: 1, bm: FR(1, sq), B: x => 1 / (x * x) };
    case 'sin': return { id, s: 'sin x', F: Math.sin, k: 1, m: 'cos x', dF: Math.cos, bk: -1, bm: 'cos x', B: x => -Math.cos(x) };
    case 'cos': return { id, s: 'cos x', F: Math.cos, k: -1, m: 'sin x', dF: x => -Math.sin(x), bk: 1, bm: 'sin x', B: Math.sin };
    case 'tg': return { id, s: 'tg x', F: Math.tan, k: 1, m: FR(1, 'cos<sup>2</sup> x'), dF: x => 1 / Math.pow(Math.cos(x), 2), bk: 1, bm: FR(1, 'sin<sup>2</sup> x'), B: x => 1 / Math.pow(Math.sin(x), 2) };
    case 'exp': return { id, s: 'e<sup>x</sup>', F: Math.exp, k: 1, m: 'e<sup>x</sup>', dF: Math.exp, bk: 1, bm: `${t3X}·e<sup>x − 1</sup>`, B: x => x * Math.exp(x - 1) };
    case 'aexp': return { id, s: `${p}<sup>x</sup>`, F: x => Math.pow(p, x), k: 1, m: `${p}<sup>x</sup>·ln ${p}`, dF: x => Math.pow(p, x) * Math.log(p), bk: 1, bm: `${p}<sup>x</sup>`, B: x => Math.pow(p, x) };
    case 'ln': return { id, s: 'ln x', F: Math.log, k: 1, m: FR(1, t3X), dF: x => 1 / x, bk: 1, bm: FR('ln x', t3X), B: x => Math.log(x) / x };
    case 'atg': return { id, s: 'arctg x', F: Math.atan, k: 1, m: FR(1, `1 + ${sq}`), dF: x => 1 / (1 + x * x), bk: 1, bm: FR(1, `1 − ${sq}`), B: x => 1 / (1 - x * x) };
    case 'asin': return { id, s: 'arcsin x', F: Math.asin, k: 1, m: FR(1, root(`1 − ${sq}`)), dF: x => 1 / Math.sqrt(1 - x * x), bk: -1, bm: FR(1, root(`1 − ${sq}`)), B: x => -1 / Math.sqrt(1 - x * x) };
    default: return { id, s: 'arccos x', F: Math.acos, k: -1, m: FR(1, root(`1 − ${sq}`)), dF: x => -1 / Math.sqrt(1 - x * x), bk: 1, bm: FR(1, root(`1 − ${sq}`)), B: x => 1 / Math.sqrt(1 - x * x) };
  }
}
const t3mk = id => t3fn1(id, id === 'pow' ? ri(2, 4) : id === 'aexp' ? pick([2, 3, 5]) : 0);
const t3D = (e, bad) => bad ? t3lin([[e.bk, e.bm]]) : t3lin([[e.k, e.m]]);
function t3dtable(T) {
  for (;;) {
    const grp = ri(0, 1), kind = pick([0, 0, 1, 2]), x0 = grp;
    const sums = grp ? ['pow', 'sqrt', 'cbrt', 'inv', 'ln'] : ['pow', 'sin', 'cos', 'tg', 'exp', 'atg', 'asin', 'acos', 'aexp'];
    const vals = grp ? sums : sums.filter(i => i !== 'acos');
    const f2ids = grp ? ['pow', 'sqrt', 'cbrt', 'inv'] : ['cos', 'exp', 'aexp'];
    let e1, e2, c1 = 1, c2 = 1, y, yv, G, H_, pts = grp ? [0.6, 1.3, 2.1] : [0.2, 0.45, 0.7], kindName;
    if (kind === 0) { e1 = t3mk(pick(sums)); e2 = t3mk(pick(sums)); c1 = nz(-4, 5); c2 = nz(-4, 5); }
    else if (kind === 1) { e1 = t3mk(pick(vals)); e2 = t3mk(pick(vals)); }
    else { e2 = t3mk(pick(f2ids)); e1 = t3mk(pick(vals.filter(i => !(i === 'cos' || i === 'exp' || i === 'aexp') || grp))); }
    if (e1.id === e2.id) continue;
    if (kind === 0) {
      y = t3lin([[c1, e1.s], [c2, e2.s]]); yv = x => c1 * e1.F(x) + c2 * e2.F(x);
      G = [x => c1 * e1.dF(x) + c2 * e2.dF(x), x => c1 * e1.B(x) + c2 * e2.dF(x), x => c1 * e1.dF(x) + c2 * e2.B(x), x => c1 * e1.dF(x) - c2 * e2.dF(x)];
      H_ = [t3lin([[c1 * e1.k, e1.m], [c2 * e2.k, e2.m]]), t3lin([[c1 * e1.bk, e1.bm], [c2 * e2.k, e2.m]]), t3lin([[c1 * e1.k, e1.m], [c2 * e2.bk, e2.bm]]), t3lin([[c1 * e1.k, e1.m], [-c2 * e2.k, e2.m]])];
    } else if (kind === 1) {
      const d1 = t3D(e1), d2 = t3D(e2), b1 = t3D(e1, 1);
      y = t3mul(e1.s, e2.s); yv = x => e1.F(x) * e2.F(x);
      G = [x => e1.dF(x) * e2.F(x) + e1.F(x) * e2.dF(x), x => e1.dF(x) * e2.dF(x), x => e1.dF(x) * e2.F(x) - e1.F(x) * e2.dF(x), x => e1.B(x) * e2.F(x) + e1.F(x) * e2.dF(x)];
      H_ = [t3lin([[1, t3mul(d1, e2.s)], [1, t3mul(e1.s, d2)]]), t3mul(d1, d2), t3lin([[1, t3mul(d1, e2.s)], [-1, t3mul(e1.s, d2)]]), t3lin([[1, t3mul(b1, e2.s)], [1, t3mul(e1.s, d2)]])];
    } else {
      const d1 = t3D(e1), d2 = t3D(e2), den = `(${e2.s})<sup>2</sup>`;
      y = big(e1.s, e2.s); yv = x => e1.F(x) / e2.F(x);
      G = [x => (e1.dF(x) * e2.F(x) - e1.F(x) * e2.dF(x)) / Math.pow(e2.F(x), 2), x => (e1.F(x) * e2.dF(x) - e1.dF(x) * e2.F(x)) / Math.pow(e2.F(x), 2), x => e1.dF(x) / e2.dF(x), x => (e1.dF(x) * e2.F(x) - e1.F(x) * e2.dF(x)) / e2.F(x)];
      H_ = [big(t3lin([[1, t3mul(d1, e2.s)], [-1, t3mul(e1.s, d2)]]), den), big(t3lin([[1, t3mul(e1.s, d2)], [-1, t3mul(d1, e2.s)]]), den), big(d1, d2), big(t3lin([[1, t3mul(d1, e2.s)], [-1, t3mul(e1.s, d2)]]), e2.s)];
    }
    const ans0 = fr(G[0](x0));
    if (!(typeof ans0 === 'number' ? isFinite(ans0) && Math.abs(ans0) > 1e-9 : ans0.n !== 0)) continue;
    if (!t3sep(G, pts)) continue;
    const mix = t3mix(H_), gs = mix.order.map(i => G[i]), hasLn = e1.id === 'aexp' || e2.id === 'aexp';
    const exact = ans0 instanceof Q;
    return { v: { y: yv, g: gs, ans: mix.ans, pts, x0, exact }, q: T.dtq(y),
      steps: [
        st(T.dt1q, [choice(mix.opts.map(o => `${t3Y1} = ${o}`))], [mix.ans], T.dt1h[kind], `${t3Y1} = ${H_[0]}`),
        st(T.dt2q(x0, !exact), [exact ? num(`${t3Y1}(${x0}) =`, { w: 5 }) : num(`${t3Y1}(${x0}) ≈`, { w: 5, tol: 0.001 })], [ans0], T.dt2h, `${t3Y1}(${x0}) = ${H(ans0)}`)
      ] };
  }
}
reg('dtable', 11, 'Table derivatives, sum, product and quotient', 'Išvestinių lentelė, sandauga ir dalmuo',
  'Use the table for each function, then the rules: (f + g)′ = f′ + g′, (fg)′ = f′g + fg′, (f/g)′ = (f′g − fg′)/g². Constants stay in front. Then substitute the point.',
  () => t3dtable(t3EN));

/* ---------- topic 11: chain rule ---------- */
const t3W = (s, e) => `${s}<sup>${e}</sup>`;
function t3F(id, p) {     // outer function F(u): s(u) HTML, F, dF values of u; derivative = k·np(u)/dp(u); b…: classic wrong derivative
  const pa = u => `(${u})`;
  switch (id) {
    case 'pow': return { id, req: 0, s: u => t3W(pa(u), p), F: u => Math.pow(u, p), dF: u => p * Math.pow(u, p - 1), k: Q.of(p), np: u => [p - 1 === 1 ? pa(u) : t3W(pa(u), p - 1)], dp: () => [], bk: Q.of(p), bnp: u => [t3W(pa(u), p)], bdp: () => [], B: u => p * Math.pow(u, p) };
    case 'sqrt': return { id, req: 3, s: u => root(u), F: Math.sqrt, dF: u => 0.5 / Math.sqrt(u), k: t3Q(1, 2), np: () => [], dp: u => [root(u)], bk: Q.of(1), bnp: () => [], bdp: u => [root(u)], B: u => 1 / Math.sqrt(u) };
    case 'sin': return { id, req: 1, s: u => `sin(${u})`, F: Math.sin, dF: Math.cos, k: Q.of(1), np: u => [`cos(${u})`], dp: () => [], bk: Q.of(1), bnp: u => [`sin(${u})`], bdp: () => [], B: Math.sin };
    case 'cos': return { id, req: 1, s: u => `cos(${u})`, F: Math.cos, dF: u => -Math.sin(u), k: Q.of(-1), np: u => [`sin(${u})`], dp: () => [], bk: Q.of(-1), bnp: u => [`cos(${u})`], bdp: () => [], B: u => -Math.cos(u) };
    case 'exp': return { id, req: 1, s: u => t3W('e', u), F: Math.exp, dF: Math.exp, k: Q.of(1), np: u => [t3W('e', u)], dp: () => [], bk: Q.of(1), bnp: u => [pa(u), t3W('e', `${u} − 1`)], bdp: () => [], B: u => u * Math.exp(u - 1) };
    case 'ln': return { id, req: 2, s: u => `ln(${u})`, F: Math.log, dF: u => 1 / u, k: Q.of(1), np: () => [], dp: u => [u], bk: Q.of(1), bnp: () => [], bdp: u => [t3W(pa(u), 2)], B: u => 1 / (u * u) };
    case 'tg': return { id, req: 1, s: u => `tg(${u})`, F: Math.tan, dF: u => 1 / Math.pow(Math.cos(u), 2), k: Q.of(1), np: () => [], dp: u => [`cos<sup>2</sup>(${u})`], bk: Q.of(1), bnp: () => [], bdp: u => [`sin<sup>2</sup>(${u})`], B: u => 1 / Math.pow(Math.sin(u), 2) };
    default: return { id, req: 0, s: u => `arctg(${u})`, F: Math.atan, dF: u => 1 / (1 + u * u), k: Q.of(1), np: () => [], dp: u => [`1 + ${t3W(pa(u), 2)}`], bk: Q.of(1), bnp: () => [], bdp: u => [`1 − ${t3W(pa(u), 2)}`], B: u => 1 / (1 - u * u) };
  }
}
function t3dchain(T) {
  const ids = ['pow', 'sqrt', 'sin', 'cos', 'exp', 'ln', 'tg', 'atg'];
  for (let tries = 0; tries < 2000; tries++) {
    const F = t3F(pick(ids), ri(2, 4)), c = pick([1, 1, 2, 3, -1, 5]), ukind = ri(0, 4), zero = F.req === 1;
    let u, du, s, uk, unp, x0, x0t;
    if (ukind === 0) { const a = pick([-4, -3, -2, 2, 3, 4]); x0 = ri(-2, 3); const b = zero ? -a * x0 : nz(-5, 5); u = x => a * x + b; du = () => a; s = terms([[a, t3X], [b, '']]); uk = Q.of(a); unp = []; x0t = String(x0); }
    else if (ukind === 1) { if (zero) continue; const a = nz(-3, 3); x0 = nz(-2, 2); u = x => a * x * x; du = x => 2 * a * x; s = terms([[a, t3pwx(2)]]); uk = Q.of(2 * a); unp = [t3X]; x0t = String(x0); }
    else if (ukind === 2) { x0 = zero ? pick([-2, -1, 1, 2]) : nz(-2, 2); const cc = zero ? -x0 * x0 : nz(-3, 5); u = x => x * x + cc; du = x => 2 * x; s = terms([[1, t3pwx(2)], [cc, '']]); uk = Q.of(2); unp = [t3X]; x0t = String(x0); }
    else if (ukind === 3) { if (!zero && F.req === 3) continue; x0 = pick([0, PI]); u = Math.sin; du = Math.cos; s = 'sin x'; uk = Q.of(1); unp = ['cos x']; x0t = x0 ? 'π' : '0'; }
    else { if (!zero) continue; x0 = PI / 2; u = Math.cos; du = x => -Math.sin(x); s = 'cos x'; uk = Q.of(-1); unp = ['sin x']; x0t = FR('π', 2); }
    const u0 = u(x0);
    if (F.req === 1 && Math.abs(u0) > 1e-9) continue;
    if (F.req === 2 && !(u0 > 1e-6)) continue;
    if (F.req === 3 && !(u0 > 1e-6 && Math.abs(Math.sqrt(u0) - Math.round(Math.sqrt(u0))) < 1e-12)) continue;
    const G = [x => c * F.dF(u(x)) * du(x), x => c * F.dF(u(x)), x => c * F.B(u(x)) * du(x), x => -c * F.dF(u(x)) * du(x)];
    const ans0 = fr(G[0](x0));
    if (!(ans0 instanceof Q) || ans0.n === 0) continue;
    const pts = [x0 + 0.07, x0 + 0.19, x0 - 0.11];
    if (!t3sep(G, pts)) continue;
    const cq = Q.of(c), H_ = [t3chain(cq.mul(F.k).mul(uk), [...F.np(s), ...unp], F.dp(s)), t3chain(cq.mul(F.k), F.np(s), F.dp(s)), t3chain(cq.mul(F.bk).mul(uk), [...F.bnp(s), ...unp], F.bdp(s)), t3chain(cq.mul(F.k).mul(uk).mul(-1), [...F.np(s), ...unp], F.dp(s))];
    const y = (c === 1 ? '' : c === -1 ? MIN : H(c) + (F.s(s).startsWith('(') ? '' : '·')) + F.s(s), mix = t3mix(H_);
    return { v: { y: x => c * F.F(u(x)), g: mix.order.map(i => G[i]), ans: mix.ans, pts, x0 }, q: T.dcq(y),
      steps: [
        st(T.dc1q, [choice(mix.opts.map(o => `${t3Y1} = ${o}`))], [mix.ans], T.dc1h, `${t3Y1} = ${H_[0]}`),
        st(T.dt2q(x0t, false), [num(`${t3Y1}(${x0t}) =`, { w: 5 })], [ans0], T.dc2h, `${t3Y1}(${x0t}) = ${H(ans0)}`)
      ] };
  }
  throw new Error('dchain: no problem found');
}
reg('dchain', 11, 'Chain rule', 'Sudėtinės funkcijos išvestinė',
  'For y = F(u(x)): y′ = F′(u)·u′. Differentiate the outer function, leaving the inner one untouched, then multiply by the derivative of the inner one.',
  () => t3dchain(t3EN));

/* ---------- topic 11: higher-order derivatives ---------- */
function t3dhigher(T) {
  const kind = ri(0, 6), xs = [1.2, 2.1];
  let a = 0, b = 0, m = 0, x0 = 0, y, d1, d2, d3, D, opts;
  const aN = v => v < 0 ? `(${H(v)})<sup>n</sup>` : `${v}<sup>n</sup>`, ex = t3W('e', t3a(a)), nA = I('n'), xn = t3W(t3X, 'n');
  if (kind === 0) {
    a = ri(2, 5); x0 = 1; y = `ln(${a}${I('x')})`; d1 = FR(1, t3X); d2 = MIN + FR(1, t3pwx(2)); d3 = FR(2, t3pwx(3));
    D = (n, x) => n === 0 ? Math.log(a * x) : (n % 2 ? 1 : -1) * t3fact(n - 1) / Math.pow(x, n);
    const sup = (e) => `(−1)<sup>${e}</sup>`;
    opts = [[`${sup('n+1')}${FR('(n − 1)!', xn)}`, (n, x) => D(n, x)], [`${sup('n')}${FR('(n − 1)!', xn)}`, (n, x) => -D(n, x)], [`${sup('n+1')}${FR('n!', xn)}`, (n, x) => D(n, x) * n], [`${sup('n+1')}${FR(`${a}<sup>n</sup>(n − 1)!`, xn)}`, (n, x) => D(n, x) * Math.pow(a, n)]];
  } else if (kind === 1) {
    a = ri(0, 4); x0 = 1; const u = a ? `x + ${a}` : 'x', pu = e => a ? t3W(`(${u})`, e) : t3pwx(e); y = FR(1, u); d1 = MIN + FR(1, pu(2)); d2 = FR(2, pu(3)); d3 = MIN + FR(6, pu(4));
    D = (n, x) => (n % 2 ? -1 : 1) * t3fact(n) / Math.pow(x + a, n + 1);
    opts = [[`(−1)<sup>n</sup>${FR('n!', pu('n+1'))}`, (n, x) => D(n, x)], [`(−1)<sup>n+1</sup>${FR('n!', pu('n+1'))}`, (n, x) => -D(n, x)], [`(−1)<sup>n</sup>${FR('(n − 1)!', pu('n+1'))}`, (n, x) => D(n, x) / n], [`(−1)<sup>n</sup>${FR('n!', pu('n'))}`, (n, x) => D(n, x) * (x + a)]];
  } else if (kind === 2) {
    a = pick([-3, -2, 2, 3]); y = t3W('e', t3a(a)); const e2 = t3W('e', t3a(a)); d1 = `${H(a)}${e2}`; d2 = `${a * a}${e2}`; d3 = `${H(a ** 3)}${e2}`;
    D = (n, x) => Math.pow(a, n) * Math.exp(a * x);
    opts = [[`${aN(a)}${e2}`, (n, x) => D(n, x)], [e2, (n, x) => Math.exp(a * x)], [`n·${H(a)}${e2}`, (n, x) => n * a * Math.exp(a * x)], [`${a < 0 ? `(${H(a)})` : a}<sup>n−1</sup>${e2}`, (n, x) => Math.pow(a, n - 1) * Math.exp(a * x)]];
  } else if (kind === 3 || kind === 4) {
    const sn = kind === 3; a = pick([-3, -2, 2, 3]); const fn = sn ? 'sin' : 'cos', ot = sn ? 'cos' : 'sin', ax = t3a(a), f0 = sn ? Math.sin : Math.cos;
    y = t3tr(fn, a); const T1 = x => `${ot} ${ax}`.replace(`${ot} ${MIN}`, `${ot}(${MIN}`);
    const wrap = nm => t3tr(nm, a);
    d1 = t3lin([[sn ? a : -a, wrap(ot)]]); d2 = t3lin([[-a * a, wrap(fn)]]); d3 = t3lin([[sn ? -(a ** 3) : a ** 3, wrap(ot)]]);
    D = (n, x) => Math.pow(a, n) * f0(a * x + n * PI / 2);
    const ph = e => `(${ax} + ${e})`.replace('(' + ax, '(' + ax), arg = e => `${ax} + ${e}`;
    opts = [[`${aN(a)}${fn}(${arg(FR('nπ', 2))})`, (n, x) => D(n, x)], [`${fn}(${arg(FR('nπ', 2))})`, (n, x) => f0(a * x + n * PI / 2)], [`${aN(a)}${fn}(${arg('nπ')})`, (n, x) => Math.pow(a, n) * f0(a * x + n * PI)], [`${a < 0 ? `(${H(a)})` : a}<sup>n−1</sup>${fn}(${arg(FR('nπ', 2))})`, (n, x) => Math.pow(a, n - 1) * f0(a * x + n * PI / 2)]];
  } else if (kind === 5) {
    do { a = pick([-3, -2, 2, 3]); b = nz(-3, 4); m = ri(3, 5); x0 = ri(-1, 2); } while (a * x0 + b === 0);
    const L = terms([[a, t3X], [b, '']]), pl = e => e === 0 ? '' : e === 1 ? `(${L})` : t3W(`(${L})`, e), cf = (k, e) => `${k}${pl(e)}`.replace(/^(\d+)(?=\()/, '$1');
    y = t3W(`(${L})`, m); d1 = `${m * a}${pl(m - 1)}`; d2 = `${m * (m - 1) * a * a}${pl(m - 2)}`; d3 = `${m * (m - 1) * (m - 2) * a ** 3}${pl(m - 3)}`;
    const fall = n => { let r = 1; for (let j = 0; j < n; j++) r *= (m - j); return r; };
    D = (n, x) => n === 0 ? Math.pow(a * x + b, m) : fall(n) * Math.pow(a, n) * Math.pow(a * x + b, m - n);
    const F1 = FR(`${m}!`, `(${m} − n)!`), pe = e => t3W(`(${L})`, e);
    opts = [[`${F1}·${aN(a)}${pe(`${m} − n`)}`, (n, x) => D(n, x)], [`${F1}·${pe(`${m} − n`)}`, (n, x) => fall(n) * Math.pow(a * x + b, m - n)], [`${m}!·${aN(a)}${pe(`${m} − n`)}`, (n, x) => t3fact(m) * Math.pow(a, n) * Math.pow(a * x + b, m - n)], [`${F1}·${aN(a)}${pe(`${m} − n + 1`)}`, (n, x) => fall(n) * Math.pow(a, n) * Math.pow(a * x + b, m - n + 1)]];
  } else {
    a = pick([-3, -2, 2, 3]); x0 = 0; const e2 = t3W('e', t3a(a)), ax = t3a(a); y = `${I('x')}·${e2}`;
    d1 = `(${terms([[1, ''], [a, t3X]])})${e2}`; d2 = `${H(a)}(${terms([[2, ''], [a, t3X]])})${e2}`; d3 = `${a * a}(${terms([[3, ''], [a, t3X]])})${e2}`;
    D = (n, x) => n === 0 ? x * Math.exp(a * x) : (n * Math.pow(a, n - 1) + Math.pow(a, n) * x) * Math.exp(a * x);
    const ap = e => a < 0 ? `(${H(a)})<sup>${e}</sup>` : `${a}<sup>${e}</sup>`;
    opts = [[`${ap('n−1')}(n + ${ax})${e2}`.replace('+ −', '− '), (n, x) => D(n, x)], [`${ap('n')}${I('x')}${e2}`, (n, x) => Math.pow(a, n) * x * Math.exp(a * x)], [`n·${ap('n−1')}${e2}`, (n, x) => n * Math.pow(a, n - 1) * Math.exp(a * x)], [`${ap('n')}(n + ${I('x')})${e2}`, (n, x) => Math.pow(a, n) * (n + x) * Math.exp(a * x)]];
  }
  const G = opts.map(o => o[1]), grid = [2, 3].flatMap(n => xs.map(x => [n, x]));
  if (!grid.length || !G.every((g, i) => G.every((h2, j) => j <= i || grid.some(([n, x]) => Math.abs(g(n, x) - h2(n, x)) > 1e-3 * Math.max(1, Math.abs(g(n, x))))))) return t3dhigher(T);
  const mix = t3mix(opts.map(o => o[0])), v2 = fr(D(2, x0)), v3 = fr(D(3, x0));
  const x0t = String(x0), Y2 = `${I('y')}″`, Y3 = `${I('y')}‴`;
  return { v: { kind, a, b, m, x0, g: mix.order.map(i => G[i]), ans: mix.ans, xs }, q: T.dhq(y),
    steps: [
      st(T.dh1q, [num(`${Y2}(${x0t}) =`, { w: 5 })], [v2], T.dh1h, `${t3Y1} = ${d1}; ${Y2} = ${d2}; ${Y2}(${x0t}) = ${H(v2)}`),
      st(T.dh2q, [num(`${Y3}(${x0t}) =`, { w: 5 })], [v3], T.dh2h, `${Y3} = ${d3}; ${Y3}(${x0t}) = ${H(v3)}`),
      st(T.dh3q, [choice(mix.opts.map(o => `${I('y')}<sup>(n)</sup> = ${o}`))], [mix.ans], T.dh3h, `${I('y')}<sup>(n)</sup> = ${opts[0][0]}`)
    ] };
}
reg('dhigher', 11, 'Higher-order derivatives', 'Aukštesnės eilės išvestinės',
  'Differentiate again and again, keeping every derivative in a tidy form. After three steps look for the pattern: the sign, the factorial or product of numbers, the power of a.',
  () => t3dhigher(t3EN));

/* ---------- topic 12: 0·∞, 1^∞, 0^0 with L'Hôpital ---------- */
function t3lhopform(T) {
  const kind = ri(0, 7), pi_ = 'π', xx = t3X, lnx = 'ln x';
  let c = 0, k = 0, a = 0, b = 0, f, to, form, rights, ans, lab = T.limit, lf, sol, rw, ev;
  const e = s => t3W('e', s);
  if (kind <= 1) {
    c = kind === 0 ? ri(1, 3) : 0; const arg = kind === 0 ? FR(`π${I('x')}`, 2 * c) : FR(I('x'), 2), top = kind === 0 ? `${c} − x` : 'π − x', cc = kind === 0 ? c : PI, g = x => kind === 0 ? PI * x / (2 * c) : x / 2;
    f = `(${top})·tg ${arg}`; to = kind === 0 ? H(c) : 'π'; form = 0; ans = kind === 0 ? { v: 2 * c / PI, s: `${2 * c}/pi`, h: FR(2 * c, 'π') } : 2;
    rights = [big(top, `ctg ${arg}`), big(top, `tg ${arg}`), `${top} + tg ${arg}`]; rw = x => (cc - x) / (1 / Math.tan(g(x))); ev = 0;
    lf = `${top} → 0, tg ${arg} → ∞`;
    sol = kind === 0 ? `${T.lh} (${top})′ = −1, (ctg ${arg})′ = ${MIN}${FR('π', 2 * c)}·${FR(1, `sin<sup>2</sup> ${arg}`)}, sin → 1; ${big(MIN + '1', MIN + FR('π', 2 * c))} = ${H(ans)}` : `${T.lh} (π − x)′ = −1, (ctg ${arg})′ = ${MIN}${FR(1, `2sin<sup>2</sup> ${arg}`)}; ${big(MIN + '1', MIN + FR(1, 2))} = 2`;
  } else if (kind === 2) {
    k = ri(1, 3); f = `${t3pwx(k)}·ln x`; to = '0<sup>+</sup>'; form = 0; ans = 0; rights = [big(lnx, t3pwx(-k)), big(lnx, t3pwx(k)), `${t3pwx(k)} + ln x`]; rw = x => Math.log(x) / Math.pow(x, -k);
    lf = `${t3pwx(k)} → 0, ln x → ${MIN}∞`; sol = `${T.lh} ${big(FR(1, xx), terms([[-k, t3pwx(-k - 1)]]))} = ${FR(MIN + t3pwx(k), k)} → 0`;
  } else if (kind === 3) {
    a = nz(-4, 4); const fa = FR(H(a), xx); f = `${I('x')}·sin ${fa}`; to = '+∞'; form = 0; ans = a; rights = [big(`sin ${fa}`, FR(1, xx)), big(`sin ${fa}`, xx), `${I('x')} + sin ${fa}`]; rw = x => Math.sin(a / x) / (1 / x);
    lf = `${I('x')} → ∞, sin ${fa} → 0`; sol = `${T.lh} ${big(`cos ${fa}·${FR(H(-a), t3pwx(2))}`, MIN + FR(1, t3pwx(2)))} = ${H(a)}·cos ${fa} → ${H(a)}`;
  } else if (kind <= 5) {
    b = nz(-3, 3); const dn = kind === 4 ? '1 − x' : 'x − 1', ex_ = FR(H(b), dn); f = `${xx}<sup>${ex_}</sup>`; to = 1; form = 1; ans = kind === 4 ? -b : b; lab = T.limE;
    const ex2 = FR(`${t3cf(b)}ln x`, dn); rights = [e(ex2), ex2, e(FR(H(b), `(${dn})·ln x`))]; rw = x => Math.exp(b * Math.log(x) / (kind === 4 ? 1 - x : x - 1));
    lf = `${xx} → 1, ${ex_} → ∞`; sol = `${T.lh} ${ex2} → ${big(FR(H(b), xx), kind === 4 ? MIN + '1' : '1')} = ${H(ans)}, ${T.so} e<sup>${H(ans)}</sup>`;
  } else if (kind === 6) {
    f = `${xx}<sup>${xx}</sup>`; to = '0<sup>+</sup>'; form = 2; ans = 1; rights = [e(`${xx}·ln x`), `${xx}·ln x`, e(FR(xx, 'ln x'))]; rw = x => Math.exp(x * Math.log(x));
    lf = `${xx} → 0, ${xx} → 0`; sol = `${T.lh} x·ln x = ${big('ln x', FR(1, xx))} → ${big(FR(1, xx), MIN + FR(1, t3pwx(2)))} = ${MIN}x → 0, ${T.so} e<sup>0</sup> = 1`;
  } else {
    a = nz(-3, 3); b = nz(-3, 3); const ax = t3a(a), cs = t3tr('cos', a), ts = t3tr('tg', a), ex_ = FR(H(b), t3pwx(2)); f = `(${cs})<sup>${ex_}</sup>`; to = 0; form = 1; ans = t3Q(-a * a * b, 2); lab = T.limE;
    const lc = `ln(${cs})`, ex2 = FR(`${t3cf(b)}${lc}`, t3pwx(2)); rights = [e(ex2), ex2, e(FR(H(b), `${t3pwx(2)}·${lc}`))]; rw = x => Math.exp(b * Math.log(Math.cos(a * x)) / (x * x));
    lf = `${cs} → 1, ${ex_} → ∞`; sol = `${T.lh} ${ex2} → ${FR(`${H(-a * b)}·${ts}`, '2x')}; ${T.lh} → ${FR(`${H(-a * b)}·${H(a)}`, 2)} = ${H(ans)}`;
  }
  const mix = t3mix(rights), forms = ['0·∞', t3form1, '0<sup>0</sup>', '∞<sup>0</sup>'];
  return { v: { kind, c, k, a, b, rw, form, ans }, q: T.find(limOf('x', to, f)),
    steps: [
      st(T.lf1q, [choice(forms)], [form], T.lf1h, `${lf}: ${forms[form]}`),
      st(T.lf2q, [choice(mix.opts)], [mix.ans], T.lf2h, rights[0]),
      st(kind >= 4 && kind !== 6 ? T.lf3qE : T.lf3q, [num(lab, { w: 5 })], [ans], T.lf3h, sol)
    ] };
}
reg('lhopform', 12, '0·∞, 1<sup>∞</sup> and 0<sup>0</sup> with L’Hôpital', 'Neapibrėžtumai 0·∞, 1<sup>∞</sup>, 0<sup>0</sup>',
  'Turn the form into 0/0 or ∞/∞. A product f·g becomes f/(1/g). A power f<sup>g</sup> becomes e<sup>g·ln f</sup>, and you take the limit of the exponent. Then apply L’Hôpital’s rule: differentiate top and bottom.',
  () => t3lhopform(t3EN));
Object.assign(t3EN, {
  so: 'so', lh: 'L’Hôpital:',
  dtq: y => `Find the derivative of ${I('y')} = ${y}.`, dt1q: 'Which one is the derivative?',
  dt1h: ['Differentiate each term with the table; constants stay in front.', 'Product rule: (fg)′ = f′g + fg′.', 'Quotient rule: (f/g)′ = (f′g − fg′)/g².'],
  dt2q: (x0, ap) => `Find the value of the derivative at ${I('x')} = ${x0}.${ap ? ' Round to 3 decimals.' : ''}`, dt2h: 'Put the point into the formula you chose.',
  dcq: y => `Find the derivative of ${I('y')} = ${y}.`, dc1q: 'Which one is the derivative?',
  dc1h: 'Chain rule: (F(u))′ = F′(u)·u′. Differentiate the outer function, then multiply by the derivative of the inner one.', dc2h: 'Put the point into the formula, working from the inside out.',
  dhq: y => `Given ${I('y')} = ${y}.`, dh1q: 'Find the second derivative at the point:', dh1h: 'Differentiate twice; write the first derivative first.',
  dh2q: 'Find the third derivative at the point:', dh2h: 'Differentiate once more.',
  dh3q: 'Which formula gives the n-th derivative?', dh3h: 'Compare the first, second and third derivatives: signs, factorials, powers of the coefficient.',
  lfq: f => `Find ${f}.`, lf1q: 'What kind of indeterminate form is it?', lf1h: 'See what the base and the exponent (or each factor) tend to.',
  lf2q: 'Rewrite it so that L’Hôpital’s rule applies:', lf2h: 'A product f·g becomes a fraction f/(1/g). A power f<sup>g</sup> becomes e<sup>g·ln f</sup>.',
  lf3q: 'Apply L’Hôpital’s rule. The limit is:', lf3qE: 'Find the limit of the exponent with L’Hôpital’s rule; the limit of the expression is e<sup>k</sup>. Find k:',
  lf3h: 'Differentiate the numerator and the denominator separately.'
});
