'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SITE = path.join(__dirname, '..', '..', 'site');
const DIR = path.join(SITE, 'physchem');
const read = (f) => fs.readFileSync(f, 'utf8');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const page = read(path.join(DIR, 'index.html'));
const csp = (html) => (html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/) || [])[1];

test('the policy and referrer tags are identical to the home page', () => {
  assert.ok(csp(page), 'policy present');
  assert.equal(csp(page), csp(read(path.join(SITE, 'index.html'))));
  assert.ok(page.includes('<meta name="referrer" content="no-referrer">'));
});

test('no inline script bodies, styles, style attributes or handlers', () => {
  assert.equal(/<script(?![^>]*\bsrc=)/i.test(page), false, 'inline script');
  for (const m of page.matchAll(/<script\b[^>]*>([^]*?)<\/script>/gi)) assert.equal(m[1].trim(), '', 'script body');
  assert.equal(/<style[\s>]/i.test(page), false, '<style>');
  assert.equal(/\sstyle\s*=/i.test(page), false, 'style attribute');
  assert.equal(/\son[a-z]+\s*=/i.test(page), false, 'inline handler');
});

test('the trainer page contract', () => {
  assert.ok(page.includes('<html lang="lt">'));
  assert.ok(page.includes('<body data-trainer="physchem">'));
  assert.match(page, /<body[^>]*>\s*<div id="sitebar"><\/div>/, 'the bar is the first element of the body');
  assert.ok(page.includes('<link rel="stylesheet" href="../shared/site.css">'));
  assert.ok(/<script src="..\/shared\/site.js" defer><\/script>/.test(page));
  for (const id of ['title', 'lead', 'tabs', 'langs', 'score', 'extra', 'card', 'hint']) assert.ok(page.includes(`id="${id}"`), id);
  assert.equal((page.match(/data-lang="(lt|en)"/g) || []).length, 2);
  assert.equal((page.match(/data-m="(test|rec|calc)"/g) || []).length, 3);
});

test('every local script and stylesheet exists; scripts load in dependency order', () => {
  const targets = [...page.matchAll(/<(?:link|script)\b[^>]*?(?:href|src)="([^"]+)"/g)].map((m) => m[1]).filter((x) => !/^https?:/.test(x) && !x.startsWith('data:'));
  assert.ok(targets.length >= 8);
  for (const t of targets) assert.ok(fs.existsSync(path.join(DIR, t)), 'missing ' + t);
  const scripts = [...page.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(scripts, ['js/engine.js', 'js/data-lt.js', 'js/data-en.js', 'js/calc.js', 'js/gen.js', 'js/ui.js']);
  const onDisk = fs.readdirSync(path.join(DIR, 'js')).map((f) => 'js/' + f).sort();
  assert.deepEqual(onDisk, [...scripts].sort(), 'every script in js/ is loaded');
});

test('the trainer is listed with the agreed texts and static rows', () => {
  const data = JSON.parse(read(path.join(SITE, 'trainers.json')));
  const t = data.trainers.find((x) => x.id === 'physchem');
  assert.ok(t);
  assert.equal(t.path, 'physchem/');
  assert.deepEqual(t.name, { lt: 'Fizikinė chemija', en: 'Physical chemistry' });
  assert.equal(t.summary.lt, 'Termodinamika, entropija, Gibso energija ir pusiausvyra, elektrochemija ir membranos: teorijos testas, formulės atpažinimas ir skaičiavimo uždaviniai.');
  assert.equal(t.summary.en, 'Thermodynamics, entropy, Gibbs energy and equilibrium, electrochemistry and membranes: a theory test, formula recognition and calculation problems.');
  assert.equal(t.note.lt, 'Pagal VU GMC Bendrosios ir fizikinės chemijos kurso II koliokviumo temas · LT / EN');
  assert.equal(t.note.en, 'Based on the second-colloquium topics of the VU GMC General and Physical Chemistry course · LT / EN');
  for (const [file, prefix] of [['index.html', ''], ['404.html', '/']]) {
    const html = read(path.join(SITE, file));
    const m = html.match(new RegExp(`<li>\\s*<a class="row" href="${prefix}physchem/">[^]*?</li>`));
    assert.ok(m, file);
    assert.match(m[0], /<span class="no">04<\/span>/);
    assert.ok(m[0].includes('<h2 class="name">Fizikinė chemija</h2>'));
    assert.ok(m[0].includes('<span class="open" data-i18n="open">Atverti →</span>'));
    assert.ok(m[0].includes(`<p class="sum">${t.summary.lt}</p>`) && m[0].includes(`<p class="note">${t.note.lt}</p>`));
  }
  assert.ok(page.includes(`<meta name="description" content="${t.summary.lt}">`));
});

test('the source never builds HTML from strings, never styles by attribute, has no network or storage but the site language', () => {
  for (const f of walk(DIR).filter((x) => /\.(js|html)$/.test(x))) {
    const src = read(f);
    assert.equal(/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(src), false, 'html from strings: ' + f);
    assert.equal(/setAttribute\(\s*['"]style['"]/.test(src), false, 'style attribute: ' + f);
    assert.equal(/\beval\s*\(|new Function\s*\(/.test(src), false, 'eval: ' + f);
    assert.equal(/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|document\.cookie|sessionStorage|indexedDB/.test(src), false, 'network or storage: ' + f);
    if (path.basename(f) !== 'ui.js') assert.equal(/localStorage/.test(src), false, 'storage: ' + f);
  }
  const ui = read(path.join(DIR, 'js', 'ui.js'));
  assert.deepEqual([...new Set([...ui.matchAll(/(?:get|set)Item\(\s*([A-Za-z_'"-]+)/g)].map((m) => m[1]))], ['LANG_KEY']);
  assert.ok(ui.includes("'beagle-lang'"));
  assert.equal(/beagle-physchem/.test(ui), false);
});

test('the stylesheet has no remote imports, handles dark mode and reduced motion', () => {
  const css = read(path.join(DIR, 'trainer.css'));
  assert.equal(/@import|url\(\s*['"]?https?:/.test(css), false);
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
  assert.ok(css.includes('prefers-color-scheme: dark'));
});
