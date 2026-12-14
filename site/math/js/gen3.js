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
