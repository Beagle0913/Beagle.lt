'use strict';
// Loads the Word bank content (js/bank/ch*.js) and wb-engine.js into one vm context and returns ENG.
// Objects made inside the context belong to another realm: compare with load.plain(x).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const JS = path.join(__dirname, '..', '..', 'site', 'english', 'js');
const bankFiles = () => fs.readdirSync(path.join(JS, 'bank')).filter((f) => /^ch\d+\.js$/.test(f)).sort();

// load({ content: false }) loads the engine only (no chapters).
function load(opts) {
  const o = opts || {};
  const names = (o.content === false ? [] : bankFiles().map((f) => 'bank/' + f)).concat(['wb-engine.js']);
  const ctx = vm.createContext({ console });
  for (const f of names) {
    const file = path.join(JS, f);
    vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  }
  return vm.runInContext('globalThis.ENG', ctx);
}
load.plain = (x) => JSON.parse(JSON.stringify(x));
load.bankFiles = bankFiles;
module.exports = load;
