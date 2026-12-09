'use strict';
// A very small fake DOM, just enough to run the physical chemistry trainer's ui.js in node.
// It is not a browser: it records what the scripts build so tests can look at it. Real Enter-key
// submission of a form is a browser behaviour; here a form's "submit" event is fired directly.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class FakeText {
  constructor(t) { this.nodeType = 3; this.textContent = String(t); this.parentNode = null; }
}

class FakeEl {
  constructor(tag, doc) {
    this.nodeType = 1;
    this.localName = String(tag);
    this.tagName = this.localName.toUpperCase();
    this.ownerDocument = doc;
    this.children = [];
    this.parentNode = null;
    this.attrs = {};
    this.listeners = {};
    this.dataset = {};
    this.disabled = false;
    this.value = '';
    this.type = '';
    this._text = '';
    const self = this;
    this.classList = {
      add(c) { const s = new Set((self.attrs['class'] || '').split(/\s+/).filter(Boolean)); s.add(c); self.attrs['class'] = [...s].join(' '); },
      remove(c) { const s = new Set((self.attrs['class'] || '').split(/\s+/).filter(Boolean)); s.delete(c); self.attrs['class'] = [...s].join(' '); },
      contains(c) { return (self.attrs['class'] || '').split(/\s+/).includes(c); }
    };
  }
  get className() { return this.attrs['class'] || ''; }
  set className(v) { this.attrs['class'] = v; }
  get firstChild() { return this.children[0] || null; }
  get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children.forEach((c) => { c.parentNode = null; }); this.children = []; this._text = String(v); }
  setAttribute(k, v) {
    this.attrs[k] = String(v);
    if (k.startsWith('data-')) this.dataset[k.slice(5)] = String(v);
    if (k === 'style') this.ownerDocument.styleWrites.push([this, 'style-attribute']);
  }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  appendChild(n) { n.parentNode = this; this.children.push(n); return n; }
  append(...ns) { for (const n of ns) this.appendChild(typeof n === 'string' ? new FakeText(n) : n); }
  removeChild(n) { this.children = this.children.filter((c) => c !== n); n.parentNode = null; return n; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  focus() { this.ownerDocument.active = this; }
  click() { this.fire('click', {}); }
  fire(type, ev) {
    if (this.disabled && type === 'click') return;
    const e = Object.assign({ type, target: this, key: '', defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }, ev);
    for (const fn of this.listeners[type] || []) fn(e);
    return e;
  }
}

function makeDocument() {
  const doc = {
    styleWrites: [], active: null, title: '', ids: {},
    createElement(t) { return new FakeEl(t, doc); },
    createTextNode(t) { return new FakeText(t); },
    getElementById(id) { return doc.ids[id] || null; }
  };
  doc.documentElement = new FakeEl('html', doc);
  doc.documentElement.lang = 'lt';
  doc.body = new FakeEl('body', doc);
  return doc;
}

function walk(n, fn) { fn(n); for (const c of n.children || []) walk(c, fn); }
function findAll(root, pred) { const out = []; walk(root, (n) => { if (n.nodeType === 1 && pred(n)) out.push(n); }); return out; }

// Builds the page skeleton of index.html (ids, tabs, language buttons), then runs the scripts.
function boot(opts) {
  opts = opts || {};
  const doc = makeDocument();
  const mk = (tag, id, parent) => { const e = doc.createElement(tag); if (id) { e.setAttribute('id', id); doc.ids[id] = e; } (parent || doc.body).appendChild(e); return e; };
  mk('h1', 'title'); mk('p', 'lead');
  const tabs = mk('div', 'tabs');
  for (const m of ['test', 'rec', 'calc']) { const b = doc.createElement('button'); b.setAttribute('data-m', m); b.setAttribute('aria-pressed', 'false'); tabs.appendChild(b); }
  const langs = mk('div', 'langs');
  for (const l of ['lt', 'en']) { const b = doc.createElement('button'); b.setAttribute('data-lang', l); b.setAttribute('aria-pressed', 'false'); b.textContent = l.toUpperCase(); langs.appendChild(b); }
  for (const id of ['score', 'extra', 'card', 'hint']) mk(id === 'card' ? 'div' : 'span', id);

  const store = Object.assign({}, opts.stored);
  const ls = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
  const ctx = vm.createContext({ console, document: doc, __rand: opts.rand || Math.random });
  ctx.window = { localStorage: opts.noStorage ? { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } } : ls, document: doc };
  vm.runInContext('Math.random = () => __rand();', ctx);
  const dir = path.join(__dirname, '..', '..', 'site', 'physchem', 'js');
  for (const f of ['engine.js', 'data-lt.js', 'data-en.js', 'calc.js', 'gen.js', 'ui.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
  return { doc, ctx, store, PC: vm.runInContext('globalThis.PC', ctx), tabs, langs, card: doc.ids.card, score: doc.ids.score, extra: doc.ids.extra, hint: doc.ids.hint };
}

module.exports = { boot, findAll, walk };
