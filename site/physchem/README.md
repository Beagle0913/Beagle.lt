# Physical chemistry trainer

Practice for the thermodynamics, equilibrium, electrochemistry and membrane topics of the VU GMC General and Physical Chemistry course. Lithuanian (default) and English, following the site language `beagle-lang`; the page has its own LT / EN buttons. Nothing else is stored in the browser.

Three modes:

- **Theory test**: 48 multiple-choice questions. A wrong question returns about 4 places later.
- **Which formula?**: 20 problem statements; pick the formula out of four.
- **Problems**: 24 generators with random numbers. Answers accept a decimal comma or point, a Unicode minus and `1,2e-21`; about 2 % tolerance (some generators have their own); a right number with the wrong sign has its own verdict. Show solution counts as attempted, not right.

## Layout

```
index.html        the page
trainer.css       styles
js/engine.js      shuffle, queues, score, number format, answer parser and check (no DOM)
js/data-lt.js     Lithuanian questions, formula map, recognition items, interface texts
js/data-en.js     the same in English (same order, same keys)
js/calc.js        the maths of the 24 generators (shared by both languages)
js/gen.js         the wording of the generators in both languages
js/ui.js          the DOM
```

Content strings contain `<sub>`, `<sup>` and `<b>` only; `ui.js` turns them into elements and never sets HTML. Every random source takes a `rand()` argument so tests can seed it. A change to a generator's numbers goes in `calc.js`, a change to its text in both languages in `gen.js`.

## Tests

`tests/physchem/`: data shape, generators (300 seeded runs per language, equal answers across languages, fixed-value checks), parser and tolerance, page contract, and a play-through against a small fake DOM.
