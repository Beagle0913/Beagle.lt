/* Independent verifiers for the Task A exercise types. h = { A_, eq, ok, limOK, Nn } from test.js. */
module.exports = h => {
  const { A_, eq, ok } = h;
  return {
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
