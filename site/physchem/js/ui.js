/* Interface of the physical chemistry trainer: tabs, cards, answer form, language buttons.
   Everything on the page is built with createElement / textContent; no HTML is ever set from
   a string. The content markup (<sub>, <sup>, <b>) is turned into elements by rich().
   The only thing read or written in browser storage is the shared site language, beagle-lang. */
(function (PC) {
  'use strict';
  const doc = document;
  const E = PC.engine, G = PC.gen;
  const LANG_KEY = 'beagle-lang';
  const rand = () => Math.random();
  const $ = id => doc.getElementById(id);

  let lang = 'lt';
  let mode = 'test';
  let ctype = -1;          // -1: all problem types at random
  let cur = null;          // the item on screen
  let inputEl = null;
  const state = E.newState();

  const D = () => PC.data[lang];
  const UI = () => PC.data[lang].ui;

  /* ---------- storage: the site language only ---------- */
  function readLang() {
    try { return window.localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'lt'; } catch (e) { return 'lt'; }
  }
  function writeLang(l) {
    try { window.localStorage.setItem(LANG_KEY, l); } catch (e) { /* blocked storage: ignore */ }
  }

  /* ---------- small DOM helpers ---------- */
  function el(tag, cls, text) {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }

  // Puts a content string into `parent` as text plus <sub>/<sup>/<b> elements.
  function rich(parent, str) {
    const stack = [parent];
    for (const t of E.tokens(str)) {
      const top = stack[stack.length - 1];
      if (t.text !== undefined) top.appendChild(doc.createTextNode(t.text));
      else if (!t.close) { const n = el(t.tag); top.appendChild(n); stack.push(n); }
      else if (stack.length > 1) stack.pop();
    }
    return parent;
  }

  /* ---------- page text ---------- */
  function updateScore() {
    $('score').textContent = UI().score(state.ok[mode], state.n[mode]);
  }

  function drawBar() {
    const ui = UI();
    for (const b of $('tabs').children) b.setAttribute('aria-pressed', String(b.dataset.m === mode));
    const extra = clear($('extra'));
    if (mode === 'calc') {
      const s = el('select');
      s.setAttribute('aria-label', ui.typeLabel);
      const all = el('option', '', ui.allTypes);
      all.value = '-1';
      s.appendChild(all);
      for (let i = 0; i < G.count; i++) {
        const o = el('option', '', G.title(i, lang));
        o.value = String(i);
        s.appendChild(o);
      }
      s.value = String(ctype);
      s.addEventListener('change', () => { ctype = +s.value; next(); });
      extra.appendChild(s);
    } else {
      extra.textContent = mode === 'test' ? ui.countTest(D().test.length) : ui.countRec(D().rec.length);
    }
    $('hint').textContent = mode === 'calc' ? ui.hintCalc : mode === 'rec' ? ui.hintRec : '';
    updateScore();
  }

  function applyLang(l) {
    lang = l === 'en' ? 'en' : 'lt';
    const ui = UI();
    doc.documentElement.lang = lang;
    doc.title = ui.title;
    $('title').textContent = ui.title;
    $('lead').textContent = ui.lead;
    $('tabs').setAttribute('aria-label', ui.tabsLabel);
    for (const b of $('tabs').children) b.textContent = ui.tabs[b.dataset.m];
    $('langs').setAttribute('aria-label', ui.langLabel);
    for (const b of $('langs').children) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    if (cur && cur.kind === 'calc' && inputEl) cur.typed = inputEl.value;
    drawBar();
    render(false);
  }

  /* ---------- multiple choice (theory test, which formula) ---------- */
  function newChoice() {
    const total = mode === 'test' ? D().test.length : D().rec.length;
    const i = E.takeNext(state, mode, total, rand);
    const opts = mode === 'test'
      ? E.shuffle(D().test[i][1].map((_, k) => k), rand)
      : E.formulaOptions(D().rec[i][1], Object.keys(D().formulas), rand);
    cur = { kind: 'mc', mode, i, opts, chosen: null };
  }

  function renderChoice(focusNext) {
    const ui = UI(), d = D();
    const card = clear($('card'));
    const isTest = cur.mode === 'test';
    const item = isTest ? d.test[cur.i] : d.rec[cur.i];
    const right = isTest ? item[2] : item[1];
    card.appendChild(el('div', 'tag', isTest ? ui.tagTest : ui.tagRec));
    card.appendChild(rich(el('p', 'q'), item[0]));
    const answered = cur.chosen !== null;
    cur.opts.forEach((o, k) => {
      const b = el('button', 'opt' + (isTest ? '' : ' fm'));
      b.type = 'button';
      rich(b, isTest ? item[1][o] : d.formulas[o]);
      if (answered) {
        b.disabled = true;
        if (o === right) b.classList.add('good');
        else if (k === cur.chosen) b.classList.add('wrong');
      } else {
        b.addEventListener('click', () => choose(k));
      }
      card.appendChild(b);
    });
    if (answered) {
      const good = cur.opts[cur.chosen] === right;
      const exp = el('div', 'exp');
      exp.appendChild(el('b', 'v', good ? ui.right : ui.wrong));
      rich(exp, isTest ? item[3] : item[2]);
      card.appendChild(exp);
      const row = el('div', 'row');
      const nb = el('button', 'btn', ui.next);
      nb.type = 'button';
      nb.addEventListener('click', next);
      row.appendChild(nb);
      card.appendChild(row);
      if (focusNext) nb.focus();
    }
  }

  function choose(k) {
    if (!cur || cur.kind !== 'mc' || cur.chosen !== null) return;
    cur.chosen = k;
    const item = cur.mode === 'test' ? D().test[cur.i] : D().rec[cur.i];
    const right = cur.mode === 'test' ? item[2] : item[1];
    E.record(state, cur.mode, cur.i, cur.opts[k] === right);
    updateScore();
    render(true);
  }

  /* ---------- calculation problems ---------- */
  function newCalc() {
    const gi = ctype >= 0 ? ctype : G.randomType(rand);
    cur = { kind: 'calc', gi, params: G.draw(gi, rand), result: null, typed: '', needNumber: false };
  }

  function renderCalc() {
    const ui = UI();
    const p = G.render(cur.gi, lang, cur.params);
    const card = clear($('card'));
    card.appendChild(el('div', 'tag', p.tag));
    card.appendChild(rich(el('p', 'q'), p.q));

    const form = el('form', 'row');
    const input = el('input');
    input.type = 'text';
    input.value = cur.typed;
    input.setAttribute('inputmode', 'text');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('aria-label', ui.answer);
    input.setAttribute('placeholder', ui.answer + (p.u ? ' (' + p.u + ')' : ''));
    inputEl = input;
    const check = el('button', 'btn', ui.check);
    check.type = 'submit';
    const show = el('button', 'btn sec', ui.show);
    show.type = 'button';
    form.append(input, check, show);
    card.appendChild(form);
    const res = el('div', 'res');
    res.setAttribute('aria-live', 'polite');
    card.appendChild(res);

    const reveal = (focus) => {
      clear(res);
      const verdict = { right: ui.right, sign: ui.signOnly, wrong: ui.wrong, shown: ui.solution }[cur.result];
      const exp = el('div', 'exp');
      exp.appendChild(el('b', 'v', verdict));
      rich(exp, ui.answerIs + ' <b>' + E.fmt(p.a, 3, lang) + (p.u ? ' ' + p.u : '') + '</b>');
      const ol = el('ol', 'st');
      for (const s of p.s) ol.appendChild(rich(el('li'), s));
      exp.appendChild(ol);
      res.appendChild(exp);
      const row = el('div', 'row');
      const nb = el('button', 'btn', ui.nextCalc);
      nb.type = 'button';
      nb.addEventListener('click', next);
      row.appendChild(nb);
      res.appendChild(row);
      if (focus) nb.focus();
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (cur.result) return;
      cur.typed = input.value;
      const v = E.parse(input.value);
      if (v === null) {
        clear(res);
        res.appendChild(el('div', 'exp', ui.enterNumber));
        cur.needNumber = true;
        return;
      }
      cur.needNumber = false;
      cur.result = E.judge(v, p.a, p.tol, p.abs);
      E.record(state, 'calc', cur.gi, cur.result === 'right');
      updateScore();
      reveal(true);
    });
    show.addEventListener('click', () => {
      if (cur.result) return;
      cur.typed = input.value;
      cur.result = 'shown';
      E.record(state, 'calc', cur.gi, false);
      updateScore();
      reveal(true);
    });

    if (cur.result) reveal(false);
    else if (cur.needNumber) res.appendChild(el('div', 'exp', ui.enterNumber));
  }

  /* ---------- flow ---------- */
  function render(focus) {
    if (!cur) return;
    if (cur.kind === 'calc') { renderCalc(); if (focus === 'new' && !cur.result) inputEl.focus(); }
    else renderChoice(focus === true);
  }

  function next() {
    if (mode === 'calc') newCalc(); else newChoice();
    updateScore();
    render('new');
  }

  function setMode(m) {
    mode = m;
    drawBar();
    next();
  }

  function start() {
    for (const b of $('tabs').children) b.addEventListener('click', () => setMode(b.dataset.m));
    for (const b of $('langs').children) {
      b.addEventListener('click', () => {
        if (b.dataset.lang === lang) return;
        writeLang(b.dataset.lang);
        applyLang(b.dataset.lang);
      });
    }
    lang = readLang();
    applyLang(lang);
    setMode('test');
  }

  PC.ui = { start };
  start();
})(globalThis.PC = globalThis.PC || {});
