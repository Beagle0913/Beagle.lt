/* Engine of the physical chemistry trainer: shuffling, queues, number formatting, answer parsing
   and checking. No DOM, so it runs in node tests. Every function that draws random numbers takes
   a rand() function (default Math.random). */
(function (PC) {
  'use strict';

  const defaultRand = () => Math.random();

  // Small seedable generator (mulberry32) for tests.
  function seeded(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rand) {
    const r = rand || defaultRand;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const pick = (arr, rand) => arr[Math.floor((rand || defaultRand)() * arr.length)];

  // A value from a, a+s, ... up to b (one random draw).
  function rnd(a, b, s, rand) {
    const n = Math.round((b - a) / s);
    return +(a + s * Math.floor((rand || defaultRand)() * (n + 1))).toFixed(6);
  }

  /* ---------- queues and score ---------- */
  const MODES = ['test', 'rec', 'calc'];

  function newState() {
    return { ok: { test: 0, rec: 0, calc: 0 }, n: { test: 0, rec: 0, calc: 0 }, queue: { test: [], rec: [] } };
  }

  // Next item index of a queued mode; reshuffles all `total` items when the queue is empty.
  function takeNext(state, mode, total, rand) {
    if (!state.queue[mode].length) {
      state.queue[mode] = shuffle(Array.from({ length: total }, (_, i) => i), rand);
    }
    return state.queue[mode].shift();
  }

  // Counts an attempt. A wrong queued item is put back about 4 places later.
  function record(state, mode, index, correct) {
    state.n[mode]++;
    if (correct) { state.ok[mode]++; return; }
    if (mode === 'calc') return;
    const q = state.queue[mode];
    q.splice(Math.min(q.length, 4), 0, index);
  }

  // Four formula keys: the right one and three random others, in random order.
  function formulaOptions(rightKey, keys, rand) {
    const others = shuffle(keys.filter(k => k !== rightKey), rand).slice(0, 3);
    return shuffle(others.concat(rightKey), rand);
  }

  /* ---------- numbers ---------- */
  const decimal = lang => (lang === 'en' ? '.' : ',');

  // Plain number as text: decimal comma (lt) or point (en), true minus sign.
  // Numbers are cleaned of floating point noise; strings are only localised.
  function num(x, lang) {
    const s = typeof x === 'number' ? String(+x.toFixed(6)) : String(x);
    return s.replace('.', decimal(lang)).replace(/^-/, '−');
  }

  // Significant-figure formatting. Large and small values get "m·10<sup>e</sup>".
  function fmt(x, sf, lang) {
    sf = sf || 3;
    if (x === 0) return '0';
    const dec = decimal(lang);
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) {
      let e = Math.floor(Math.log10(a));
      let m = (x / Math.pow(10, e)).toFixed(sf - 1);
      if (Math.abs(+m) >= 10) { e += 1; m = (x / Math.pow(10, e)).toFixed(sf - 1); }
      return (m.replace('.', dec) + '·10<sup>' + String(e).replace('-', '−') + '</sup>').replace(/^-/, '−');
    }
    const d = Math.max(0, sf - 1 - Math.floor(Math.log10(a)));
    return x.toFixed(d).replace('.', dec).replace(/^-/, '−');
  }

  // Typed answer to a number, or null. Accepts decimal comma or point, Unicode minus,
  // and "1,2e-21" or "1,2·10^-21" style.
  function parse(s) {
    s = String(s).trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/[·x×*]10\^?/i, 'e');
    const v = parseFloat(s);
    return isFinite(v) ? v : null;
  }

  // 'right' | 'sign' (right size, wrong sign) | 'wrong'
  function judge(v, a, tol, abs) {
    const t = tol || 0.02;
    const lim = Math.max(Math.abs(a) * t, abs || 0);
    if (Math.abs(v - a) <= lim) return 'right';
    if (a !== 0 && Math.abs(-v - a) <= lim) return 'sign';
    return 'wrong';
  }

  /* ---------- markup ---------- */
  // Splits a content string into text and <sub>/<sup>/<b> tokens. Any other "<" stays text,
  // so "ΔH < 0" is plain text. The page builds elements from these tokens; it never sets HTML.
  function tokens(str) {
    const out = [];
    const re = /<(\/?)(sub|sup|b)>/g;
    let last = 0, m;
    str = String(str);
    while ((m = re.exec(str))) {
      if (m.index > last) out.push({ text: str.slice(last, m.index) });
      out.push({ tag: m[2], close: m[1] === '/' });
      last = re.lastIndex;
    }
    if (last < str.length) out.push({ text: str.slice(last) });
    return out;
  }

  PC.engine = { seeded, shuffle, pick, rnd, MODES, newState, takeNext, record, formulaOptions, num, fmt, parse, judge, tokens };
})(globalThis.PC = globalThis.PC || {});
