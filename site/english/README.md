# English trainer

Vocabulary practice in English for molecular biology students, with the whole interface in English only (no Lithuanian). Plain HTML, CSS and JavaScript; no build step, no dependencies. It does not use the site language setting. The only thing it stores in the browser is the Word bank progress, under the key `beagle-english-v1` (best first-try score per set, and the sentences missed).

## What it covers

Two lessons, both from Allison, *Fundamental Molecular Biology*:

- **Word bank** (`index.html`, the main page): final test practice. Gap-fill sets of 8-10 sentences with one shared word bank; the bank holds singular and plural forms, so the sentence decides which one fits. Covers 2.1-2.3, 2.5, 3.1-3.3, 4.1-4.3, 5.1-5.3, 5.6, 8.3, 8.4 (to the end of p. 200) and 8.7. Check shows what is right; a wrong word that is the other number form is marked "Right word, wrong form". **Review mistakes** replays the sentences missed, grouped by set, with each set's full bank. **Final test** has 5 parts, one per chapter (2, 3, 4, 5, 8): 6 random sentences from a random set of that chapter, with that set's full bank, and no feedback until **Submit test** (empty gaps count as wrong). The result shows the score out of 30, a line per chapter and every wrong gap; the best score is saved as `testBest` next to `best` and `missed`, and test sentences follow the same missed rule.
- **Clone a gene** (`clone.html`): one lab story in 6 scenes and 25 steps (Ch 8: cut, carrier, join, into bacteria, grow and pick, read the sequence). Stores nothing. Keys for the presenter: `1`-`4` pick a word, `->` or `Enter` next, `<-` back.

## Layout

```
index.html          Word bank page
clone.html          Clone a gene page
wordbank.css        Word bank styles
trainer.css         Clone a gene styles, picture colours and animations
js/bank/ch*.js      Word bank content, one file per chapter (2, 3, 4, 5, 8)
js/wb-engine.js     Word bank rounds, checking, scoring, saved progress (no DOM)
js/wb-ui.js         Word bank screens and input
js/lesson.js        Clone a gene: scenes, steps, word list (the content)
js/strings.js       Clone a gene: interface texts
js/engine.js        Clone a gene: game state, answer checking, score (no DOM)
js/scenes.js        Clone a gene: the SVG pictures, drawn for any state
js/ui.js            Clone a gene: screens, keyboard
```

Adding a set: add it to the chapter file in `js/bank/` (the content rules are in `docs/superpowers/specs/2026-11-30-english-word-bank-design.md`); `tests/english/wb-content.test.js` checks the shape. Keep ids stable: they are saved in the progress.

## Tests

From the repository root, `npm test` runs `tests/english/`: the Word bank content, engine and interface, the Clone a gene lesson content, engine, pictures and interface, and the page contract. The interface tests run against a small fake DOM (`tests/english/fakedom.js`).
