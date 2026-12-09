'use strict';
// Loads the physical chemistry trainer's DOM-free scripts into one vm context and returns PC.
// Objects made inside the context belong to another realm: use assert.deepEqual or load.plain.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const JS = path.join(__dirname, '..', '..', 'site', 'physchem', 'js');
const ORDER = ['engine.js', 'data-lt.js', 'data-en.js', 'calc.js', 'gen.js'];

function load() {
  const ctx = vm.createContext({ console });
  for (const f of ORDER) vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), ctx, { filename: f });
  return vm.runInContext('globalThis.PC', ctx);
}
load.plain = (x) => JSON.parse(JSON.stringify(x));
load.JS = JS;
module.exports = load;
