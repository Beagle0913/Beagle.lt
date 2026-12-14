/* Independent verifiers for the Task A exercise types. h = { A_, eq, ok, limOK, Nn } from test.js. */
module.exports = h => {
  const { A_, eq, ok } = h;

  const cd = (f, x, hh = 1e-5) => (f(x + hh) - f(x - hh)) / (2 * hh);                 // central difference, error ~1e-10
  const near = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
  const choiceCheck = (v, s, k) => {                                                  // only the chosen option matches y' at three points
    ok(v.g.length === 4, 'four options');
    const num = v.pts.map(p => cd(v.y, p));
    v.g.forEach((g, i) => { const all = v.pts.every((p, j) => near(g(p), num[j])); ok(all === (i === A_(s, k)), 'option ' + i + (all ? ' matches' : ' does not match')); });
  };
  const hi = (f, x, n) => {                                                          // numerical n-th derivative, n = 2, 3, 4
    if (n === 2) { const e = 1e-3; return (f(x + e) - 2 * f(x) + f(x - e)) / (e * e); }
    if (n === 3) { const e = 2e-3; return (f(x + 2 * e) - 2 * f(x + e) + 2 * f(x - e) - f(x - 2 * e)) / (2 * e ** 3); }
    const e = 1e-2; return (f(x + 2 * e) - 4 * f(x + e) + 6 * f(x) - 4 * f(x - e) + f(x - 2 * e)) / e ** 4;
  };
  const tolN = { 2: 1e-4, 3: 1e-3, 4: 1e-2 };
  return {
    dtable: (v, s) => { choiceCheck(v, s, 0); const d = cd(v.y, v.x0), want = A_(s, 1); ok(v.exact ? near(d, want) : Math.abs(d - want) <= 1e-3, 'y′(x0) ' + d + ' vs ' + want); },
    dchain: (v, s) => { choiceCheck(v, s, 0); const d = cd(v.y, v.x0), want = A_(s, 1); ok(near(d, want), 'y′(x0) ' + d + ' vs ' + want); },
    dhigher: (v, s) => {
      const { kind, a, b, m, x0 } = v;
      const y = [x => Math.log(a * x), x => 1 / (x + a), x => Math.exp(a * x), x => Math.sin(a * x), x => Math.cos(a * x), x => Math.pow(a * x + b, m), x => x * Math.exp(a * x)][kind];
      const sc = (d, w, t) => Math.abs(d - w) <= t * Math.max(1, Math.abs(w));
      ok(sc(hi(y, x0, 2), A_(s, 0), 1e-4), 'y″(x0) ' + hi(y, x0, 2) + ' vs ' + A_(s, 0));
      ok(sc(hi(y, x0, 3), A_(s, 1), 1e-3), 'y‴(x0) ' + hi(y, x0, 3) + ' vs ' + A_(s, 1));
      v.g.forEach((g, i) => { const all = [2, 3, 4].every(n => v.xs.every(x => sc(hi(y, x, n), g(n, x), tolN[n]))); ok(all === (i === A_(s, 2)), 'formula ' + i + (all ? ' matches' : ' does not match')); });
    },
    lhopform: (v, s) => {
      const { kind, c, k, a, b } = v;
      const f = [x => (c - x) * Math.tan(Math.PI * x / (2 * c)), x => (Math.PI - x) * Math.tan(x / 2), x => Math.pow(x, k) * Math.log(x), x => x * Math.sin(a / x),
        x => Math.pow(x, b / (1 - x)), x => Math.pow(x, b / (x - 1)), x => Math.pow(x, x), x => Math.pow(Math.cos(a * x), b / (x * x))][kind];
      const at = [c, Math.PI, 0, Infinity, 1, 1, 0, 0][kind], want = A_(s, 2), lg = kind >= 4 && kind !== 6, tgt = lg ? Math.exp(want) : want;
      let got;
      if (at === Infinity) got = f(1e8); else if (kind === 2 || kind === 6) got = f(1e-8); else { const e = kind === 7 ? 1e-3 : 1e-6; got = (f(at + e) + f(at - e)) / 2; }
      ok(Math.abs(got - tgt) <= (kind === 7 ? 1e-4 : 2e-4) * Math.max(1, Math.abs(tgt)), 'limit ' + got + ' vs ' + tgt);
      ok(A_(s, 0) === [0, 0, 0, 0, 1, 1, 2, 1][kind], 'form');
      const t = [c - 0.3, 2.3, 0.4, 3.1, 0.6, 1.4, 0.5, 0.35][kind]; ok(near(v.rw(t), f(t)), 'rewrite equals the expression');
    },
    limsin: (v, s) => {
      const { kind, a, b, c } = v, sg = Math.sign;
      const f = [x => Math.sin(a * x) / (b * x), x => Math.sin(a * x) / Math.sin(b * x), x => Math.tan(a * x) / (b * x), x => Math.asin(a * x) / (b * x),
        x => (1 - Math.cos(a * x)) / (b * x * x), x => x / Math.tan(a * x), x => Math.sin(a * x) / (b * x * x + c * x)][kind];
      const hh = kind === 4 ? 1e-3 : 1e-6, want = A_(s, 2);
      const lm = (f(hh) + f(-hh)) / 2;
      ok(Math.abs(lm - want) <= (kind === 4 ? 1e-4 : 2e-4) * Math.max(1, Math.abs(want)), 'limit ' + lm + ' vs ' + want);
      ok(A_(s, 0) === (kind === 5 ? 2 : 0), 'form');
      const fac = kind === 6 ? a : want; ok(eq(A_(s, 1), fac), 'factor');
    },
    lime: (v, s) => {
      const { kind, a, b, c, d } = v, H1 = 1e-6, X = 1e6;
      if (kind >= 4) {
        const g = kind === 4 ? x => Math.expm1(a * x) / (b * x) : x => Math.log1p(a * x) / (b * x);
        ok(Math.abs(g(H1) - A_(s, 1)) < 1e-4 && Math.abs(g(-H1) - A_(s, 1)) < 1e-4, 'companion limit');
        ok(A_(s, 0) === 1, 'form'); return;
      }
      const lg = [() => b * X * Math.log1p(a / X), () => (b / H1) * Math.log1p(a * H1), () => b * X * Math.log1p((c - d) / (X + d)), () => X * Math.log1p(-a / X)][kind]();
      ok(Math.abs(lg - A_(s, 1)) < 1e-4 * Math.max(1, Math.abs(lg)), 'exponent ' + lg + ' vs ' + A_(s, 1));
      ok(A_(s, 0) === 0, 'form');
    }
  };
};
