'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SITE = path.join(__dirname, '..', '..', 'site');
const DIR = path.join(SITE, 'english');
const read = (f) => fs.readFileSync(f, 'utf8');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

test('the English trainer is listed and its page follows the contract', () => {
  const data = JSON.parse(read(path.join(SITE, 'trainers.json')));
  const t = data.trainers.find((x) => x.id === 'english');
  assert.ok(t, 'listed');
  assert.equal(t.path, 'english/');
  assert.deepEqual(t.name, { lt: 'English', en: 'English' });
  assert.equal(t.summary.lt, t.summary.en);
  assert.equal(t.note.lt, t.note.en);
  assert.equal(t.summary.en, 'Molecular biology vocabulary in English for the final test: DNA and RNA structure, proteins, genome organization, recombinant DNA.');
  assert.equal(t.note.en, 'Based on L. A. Allison, Fundamental Molecular Biology, Ch 2–5 and 8');
  for (const [file, prefix] of [['index.html', ''], ['404.html', '/']]) {
    const html = read(path.join(SITE, file));
    assert.ok(html.includes(`<a class="row" href="${prefix}english/">`), file);
    assert.ok(html.includes(`<p class="sum">${t.summary.lt}</p>`) && html.includes(`<p class="note">${t.note.lt}</p>`), file);
  }
  const bank = read(path.join(DIR, 'index.html'));
  const clone = read(path.join(DIR, 'clone.html'));
  for (const [name, page] of [['index.html', bank], ['clone.html', clone]]) {
    assert.ok(page.includes('<html lang="en">'), name);
    assert.ok(page.includes('This trainer needs JavaScript.'), name);
    assert.ok(page.includes('<body data-trainer="english">'), name);
    assert.match(page, /<body[^>]*>\s*<div id="sitebar"><\/div>/, name);
    assert.ok(page.includes('href="../shared/site.css"'), name);
    assert.ok(/<script[^>]*src="..\/shared\/site.js"/.test(page), name);
    assert.equal(/\sstyle\s*=/i.test(page), false, 'no style attributes: ' + name);
    assert.equal(page.includes('data-lang'), false, 'no language buttons: ' + name);
    assert.equal(page.includes('id="langs"'), false, name);
  }
  const scriptsOf = (page) => [...page.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]).filter((x) => x.startsWith('js/'));
  // Clone a gene
  assert.ok(clone.includes('<title>Clone a gene · English</title>'));
  assert.ok(clone.includes('href="trainer.css"'));
  assert.ok(/<header class="top">[^]*<a class="back" href=".\/">← Word bank<\/a>[^]*<\/header>/.test(clone), 'link back to the Word bank');
  assert.deepEqual(scriptsOf(clone), ['js/lesson.js', 'js/strings.js', 'js/engine.js', 'js/scenes.js', 'js/ui.js']);
  // Word bank
  assert.ok(bank.includes('<title>Word bank · English</title>'));
  assert.ok(bank.includes('href="wordbank.css"'));
  assert.ok(bank.includes(`<meta name="description" content="${t.summary.en}">`));
  const chapters = fs.readdirSync(path.join(DIR, 'js', 'bank')).filter((f) => /^ch\d+\.js$/.test(f)).sort().map((f) => 'js/bank/' + f);
  const loaded = scriptsOf(bank);
  assert.deepEqual(loaded, loaded.filter((x) => x.startsWith('js/bank/')).concat(['js/wb-engine.js', 'js/wb-ui.js']), 'content, then engine, then ui');
  for (const f of chapters) assert.ok(loaded.includes(f), 'index.html does not load ' + f);
  for (const f of loaded) assert.ok(fs.existsSync(path.join(DIR, f)), 'missing script ' + f);
  assert.ok(read(path.join(DIR, 'js', 'wb-ui.js')).includes('clone.html'), 'wb-ui.js links to clone.html');
});

test('the English trainer source never builds HTML from strings and never styles by attribute', () => {
  for (const f of walk(DIR).filter((x) => /\.(js|html)$/.test(x))) {
    const src = read(f);
    assert.equal(/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(src), false, 'html from strings: ' + f);
    assert.equal(/setAttribute\(\s*['"]style['"]/.test(src), false, 'style attribute: ' + f);
    assert.equal(/\beval\s*\(|new Function\s*\(/.test(src), false, 'eval: ' + f);
    if (path.basename(f) !== 'wb-ui.js') assert.equal(/localStorage/.test(src), false, 'storage: ' + f);
    assert.equal(/beagle-lang/.test(src), false, 'beagle-lang: ' + f);
  }
});

test('no Lithuanian anywhere in the English trainer or its listings', () => {
  const lt = /[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]|Pradėti|Toliau|Atgal|Kalba|Žodžių/;
  for (const f of walk(DIR)) assert.equal(lt.test(read(f)), false, f);
  const data = JSON.parse(read(path.join(SITE, 'trainers.json')));
  assert.equal(lt.test(JSON.stringify(data.trainers.find((x) => x.id === 'english'))), false, 'trainers.json');
  for (const file of ['index.html', '404.html']) {
    const html = read(path.join(SITE, file));
    const row = html.slice(html.indexOf('href="' + (file === '404.html' ? '/' : '') + 'english/"'));
    assert.equal(lt.test(row.slice(0, row.indexOf('</a>'))), false, file);
  }
});

test('the stylesheets have no remote imports and respect reduced motion', () => {
  for (const f of ['trainer.css', 'wordbank.css']) {
    const css = read(path.join(DIR, f));
    assert.equal(/@import|url\(\s*['"]?https?:/.test(css), false, f);
    assert.ok(css.includes('prefers-reduced-motion: reduce'), f);
  }
});
