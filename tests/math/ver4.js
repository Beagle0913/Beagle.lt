/* Independent verifiers for the Task B exercise types. h = { A_, eq, ok, limOK, Nn } from test.js.
   Everything is recomputed numerically from the raw problem data (closures in v):
   central differences (step stated per use), sampling around a point, and limits by evaluating far out / close in. */
module.exports = h => {
  const { A_, eq, ok } = h;
  const D1 = (f, x, e = 1e-5) => (f(x + e) - f(x - e)) / (2 * e);         // central difference, error ~ e² f‴/6
  const fin = x => Number.isFinite(x);
  // class of a limit from two sample points x1, x2 (x2 farther along): 0 = tends to 0, 1 = +inf, 2 = -inf (index in the +∞ / −∞ / 0 option list: 0,1,2)
  const cls = (f, x1, x2) => {
    const a = f(x1), b = f(x2);
    if (Math.abs(b) < 1e-3 && Math.abs(a) < 1e-2) return 2;
    if (Math.abs(b) > 100 && Math.abs(b) > 1.5 * Math.abs(a)) return b > 0 ? 0 : 1;
    return -1;
  };
  const isMax = (f, x, d = 0.02) => f(x) > f(x - d) && f(x) > f(x + d);
  const isMin = (f, x, d = 0.02) => f(x) < f(x - d) && f(x) < f(x + d);
  const dydiff = (v, s) => {
    const d1 = D1(v.f, v.x0, 1e-4);                                        // h = 1e-4: truncation ~1e-8, round-off ~1e-12
    ok(eq(A_(s, 0), d1, 1e-6), 'y′(x0) ' + A_(s, 0) + ' vs ' + d1);
    ok(eq(A_(s, 1), d1 * v.dx, 1e-6), 'dy');
    if (v.kind === 'c') {
      ok(eq(A_(s, 2), v.fx0 + A_(s, 1), 1e-9), 'approx = y(x0) + dy');
      const tr = v.f(v.x0 + v.dx); ok(Math.abs(A_(s, 2) - tr) < 0.1 * Math.abs(tr) + 0.02, 'approx close to the true value');
    } else {
      ok(eq(A_(s, 2), v.f(v.x0 + v.dx) - v.f(v.x0), 1e-9), 'Δy');
      ok(Math.abs(A_(s, 2) - A_(s, 1)) > 0, 'dy ≠ Δy');
    }
  };
  const lhop = (v, s) => {
    const f = x => v.fn(x) / v.fd(x), fin0 = v.at !== Infinity, e = 1e-4;
    // step 1: the form
    const form = fin0 ? (Math.abs(v.fn(v.at + 1e-7)) < 1e-3 && Math.abs(v.fd(v.at + 1e-7)) < 1e-3 ? 0 : -1) : (Math.abs(v.fn(60)) > Math.abs(v.fn(20)) && Math.abs(v.fn(20)) > 1 && Math.abs(v.fd(60)) > Math.abs(v.fd(20)) && Math.abs(v.fd(20)) > 1 ? 1 : -1);
    ok(form >= 0 && A_(s, 0) === form, 'form');
    // the limit itself
    const want = A_(s, 2);
    if (fin0) ok(eq((f(v.at + 1e-3) + f(v.at - 1e-3)) / 2, want, 1e-4), 'limit');   // average of both sides: error ~ h²
    else if (want === Infinity) ok(f(40) > 1e3 && f(60) > f(40), 'limit +inf');
    else ok(want === 0 && Math.abs(f(1e8)) < 2e-4 && Math.abs(f(1e4)) < 1e-2, 'limit 0');
    // step 2: after one L'Hôpital step
    const dn = x => D1(v.fn, x, 1e-6), dd = x => D1(v.fd, x, 1e-6), r = x => dn(x) / dd(x), c = A_(s, 1);
    if (fin0) {
      const x1 = v.at + 1e-5;
      const z = Math.abs(dn(x1)) < 1e-3 && Math.abs(dd(x1)) < 1e-3;
      ok((c === 1) === z, 'again 0/0 ' + z);
      if (c === 0) ok(Math.abs(dd(v.at)) > 1e-6 && eq((r(v.at + 1e-4) + r(v.at - 1e-4)) / 2, want, 1e-3), 'done after one step');
    } else {
      const grow = Math.abs(dn(200)) > Math.abs(dn(20)) && Math.abs(dd(200)) > Math.abs(dd(20)) && Math.abs(dn(20)) > 1 && Math.abs(dd(20)) > 1;
      ok((c === 2) === grow, 'again ∞/∞ ' + grow);
      if (c === 0) { if (want === Infinity) ok(r(40) > 1e3 && r(60) > r(40), 'done: +inf'); else ok(Math.abs(r(1e4)) < 1e-3, 'done: 0'); }
    }
    ok(c !== 2 || !fin0, 'consistent');
  };
  const gpoly = (v, s) => {
    const f = v.f, cr = [A_(s, 1, 0), A_(s, 1, 1)], xM = A_(s, 2, 0), xm = A_(s, 2, 1);
    ok(A_(s, 0) === 0 && [-3, -1, 0, 2.5, 100].every(x => fin(f(x))), 'domain R');
    cr.forEach(x => ok(Math.abs(D1(f, x)) < 1e-6, 'y′ = 0'));            // h = 1e-5, values O(1..100)
    ok(Math.abs(cr[0] - cr[1]) > 0.1, 'two distinct critical points');
    ok(new Set([xM, xm]).size === 2 && cr.some(x => eq(x, xM)) && cr.some(x => eq(x, xm)), 'extrema are the critical points');
    const gap = Math.abs(xM - xm), d = Math.min(0.02, gap / 10);
    ok(isMax(f, xM, d) && isMin(f, xm, d), 'max/min by sampling');
    // grid: no larger value just beside the maximum up to halfway to the minimum
    for (let t = 1; t <= 20; t++) { const x = xM + (xm - xM) * t / 40; ok(f(x) <= f(xM) + 1e-9, 'grid max'); const y = xm + (xM - xm) * t / 40; ok(f(y) >= f(xm) - 1e-9, 'grid min'); }
    ok(eq(A_(s, 3, 0), f(xM), 1e-9) && eq(A_(s, 3, 1), f(xm), 1e-9), 'extremum values');
    const xi = A_(s, 4, 0), d2 = x => (f(x + 1e-3) - 2 * f(x) + f(x - 1e-3)) / 1e-6;      // second difference, exact for a cubic up to round-off
    ok(Math.abs(d2(xi)) < 1e-4 && d2(xi - 0.1) * d2(xi + 0.1) < 0, 'y″ changes sign at x');
    ok(eq(A_(s, 4, 1), f(xi), 1e-9), 'inflection y');
    ok(A_(s, 5) === (f(-1e6) < 0 ? 1 : 0), 'limit −∞'); ok(A_(s, 6) === (f(1e6) < 0 ? 1 : 0), 'limit +∞');
  };
  const grat = (v, s) => {
    const f = v.f;
    if (v.kind === 'rat') {
      const ps = [A_(s, 0, 0), A_(s, 0, 1)];
      ps.forEach(x => ok(!fin(f(x)) || Math.abs(f(x + 1e-6)) > 1e4, 'pole')); ok(Math.abs(ps[0] - ps[1]) > 0.5, 'two poles');
      ok(fin(f(v.m)) && [v.p, v.q].every(x => ps.some(y => eq(x, y))), 'poles are p, q ' + JSON.stringify([v.p, v.q, ps, v.m]));
      const m = A_(s, 1); ok(Math.abs(D1(f, m)) < 1e-6, 'y′ = 0');
      const d = Math.abs(v.q - v.p) / 10, ismax = f(m) > f(m - d) && f(m) > f(m + d), ismin = f(m) < f(m - d) && f(m) < f(m + d);
      ok(ismax || ismin, 'extremum'); ok(A_(s, 2) === (ismax ? 0 : 1), 'max or min');
      for (let t = 1; t < 10; t++) { const x = v.p + (v.q - v.p) * t / 10; ok(ismax ? f(x) <= f(m) + 1e-9 : f(x) >= f(m) - 1e-9, 'grid'); }
      ok(eq(A_(s, 3), f(m), 1e-9), 'value');
      const cl = x => Math.abs(f(x)) > 1e3 ? (f(x) > 0 ? 0 : 1) : -1;
      ok(A_(s, 4) === cl(v.P0 - 1e-6) && A_(s, 5) === cl(v.P0 + 1e-6), 'one-sided limits');
      ok(A_(s, 6) === 0 && Math.abs(f(1e7)) < 1e-5 && Math.abs(f(-1e7)) < 1e-5, 'limit at ±∞');
    } else if (v.kind === 'rat2') {
      const cr = [A_(s, 1, 0), A_(s, 1, 1)], xM = A_(s, 2, 0), xm = A_(s, 2, 1);
      ok(A_(s, 0) === 0 && [-5, -1, 0, 1, 5].every(x => fin(f(x))), 'domain R');
      cr.forEach(x => ok(Math.abs(D1(f, x)) < 1e-6, 'y′ = 0')); ok(cr.some(x => eq(x, xM)) && cr.some(x => eq(x, xm)) && xM !== xm, 'critical points');
      ok(isMax(f, xM, 0.05) && isMin(f, xm, 0.05), 'max/min'); ok(eq(A_(s, 3, 0), f(xM), 1e-9) && eq(A_(s, 3, 1), f(xm), 1e-9), 'values');
      for (let x = -30; x <= 30; x += 0.25) ok(f(x) <= f(xM) + 1e-9 && f(x) >= f(xm) - 1e-9, 'global grid');
      ok(A_(s, 4) === 0 && Math.abs(f(1e7)) < 1e-5 && Math.abs(f(-1e7)) < 1e-5, 'limit at ±∞');
    } else {
      const x = A_(s, 1); ok(A_(s, 0) === 0 && [-5, 0, 5].every(t => fin(f(t))), 'domain R'); ok(Math.abs(D1(f, x)) < 1e-6, 'y′ = 0');
      const ismax = isMax(f, x, 0.05), ismin = isMin(f, x, 0.05); ok(ismax || ismin, 'extremum'); ok(A_(s, 2) === (ismax ? 0 : 1), 'max or min');
      ok(eq(A_(s, 3), f(x), 1e-9), 'value'); ok(A_(s, 4) === 0 && Math.abs(f(1e7)) < 1e-9, 'limit at ±∞');
    }
  };
  const gexpln = (v, s) => {
    const f = v.f, pts = v.dom === 0 ? [-3, -1, -0.5, 0, 0.5, 3] : v.dom === 1 ? [-3, -0.5, 0.5, 3] : [0.5, 3, 10];
    ok(pts.every(x => fin(f(x))), 'finite inside the domain');
    const bad = v.dom === 0 ? [] : v.dom === 1 ? [0] : [-1, -0.5, 0];
    ok(bad.every(x => !fin(f(x))), 'undefined outside the domain');
    ok(A_(s, 0) === v.dom, 'domain choice');
    const xs = v.xr, nl = v.lims.length;
    if (v.two) {
      const cr = [A_(s, 1, 0), A_(s, 1, 1)], xM = A_(s, 2, 0), xm = A_(s, 2, 1);
      cr.forEach(x => ok(Math.abs(D1(f, x)) < 1e-6, 'y′ = 0')); ok(cr.some(x => eq(x, xM)) && cr.some(x => eq(x, xm)) && xM !== xm, 'critical points');
      ok(isMax(f, xM) && isMin(f, xm), 'max/min'); ok(eq(A_(s, 3, 0), f(xM), 3e-4) && eq(A_(s, 3, 1), f(xm), 3e-4), 'values');
      for (let t = 1; t < 20; t++) { const x = xm + (xM - xm) * t / 20; ok(f(x) <= f(xM) + 1e-12 && f(x) >= f(xm) - 1e-12, 'grid'); }
    } else {
      const k = A_(s, 1), x = v.ek ? Math.exp(k) : k;
      ok(eq(x, xs[0], 1e-9), 'critical point'); ok(Math.abs(D1(f, x)) < 1e-6, 'y′ = 0 (h = 1e-5)');
      const ismax = isMax(f, x), ismin = isMin(f, x); ok(ismax || ismin, 'extremum'); ok(A_(s, 2) === (ismax ? 0 : 1) && (ismax ? 0 : 1) === v.type, 'max or min');
      ok(Math.abs(A_(s, 3) - f(x)) <= 5e-4, 'value within 0.0005 (3 decimals)'); ok(Math.abs(A_(s, 3) - f(x)) < 1e-9, 'stored value exact');
    }
    const base = v.two ? 4 : 4;
    v.lims.forEach((L, i) => ok(cls(f, L.pt[0], L.pt[1]) === A_(s, base + i) && A_(s, base + i) === L.a, 'limit ' + i + ' class ' + cls(f, L.pt[0], L.pt[1])));
    ok(s.length === base + nl, 'step count');
  };
  return { dydiff, lhop, gpoly, grational: grat, gexpln };
};
