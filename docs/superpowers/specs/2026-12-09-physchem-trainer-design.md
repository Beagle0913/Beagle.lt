# Physical chemistry trainer (`site/physchem/`)

Date: 2026-12-09

## What it is

A drill page for the physical chemistry part of the VU GMC general and physical chemistry course (second colloquium: thermodynamics, equilibrium, electrochemistry, membranes). It is a port of a single-file page written on 2026-12-08, with the same content and behaviour, rebuilt to this site's contract.

## Modes

1. **Theory test** – 48 multiple-choice questions, four options each, shuffled. After an answer: verdict, a one-line explanation, "Next". A wrongly answered question returns a few questions later.
2. **Which formula?** – 20 problem statements; pick the formula that solves it out of four (one right, three drawn at random from the other formulas).
3. **Problems** – 24 generators with random numbers. The visitor types a number; it is accepted within the generator's tolerance (default 2 % relative, some with an absolute floor); a right magnitude with the wrong sign gets its own verdict. The answer and numbered solution steps are shown after checking or on "Show solution". A selector locks the mode to one generator.

A counter shows "right out of attempted" per mode. Nothing is stored between visits.

## Site contract

- Folder `site/physchem/`: `index.html`, `trainer.css`, `js/…`, `README.md`.
- Same CSP and referrer meta tags as `site/index.html`; no inline script, style or handler. `../shared/site.css`, `../shared/site.js`, `<body data-trainer="physchem">`, `<div id="sitebar"></div>` first.
- Lithuanian (default) and English for every piece of text, content included. The page follows `beagle-lang` and has LT / EN buttons like the maths trainer; `<html lang>` is kept in step.
- Content strings are the trainer's own static data and contain `<sub>`/`<sup>` markup. They may be set as HTML. Nothing from `trainers.json`, storage or the visitor's input is set as HTML: the typed answer is only parsed as a number.
- Listed in `site/trainers.json`, with static rows in `site/index.html` and `site/404.html`.
- Tests in `tests/physchem/`, added to `npm test`.

## Tests

- Data shape: every theory question has four distinct options and an explanation in both languages; every "which formula" item points at an existing formula; both languages have the same number of items in every set.
- Every generator, 300 runs per language: finite answer, no `NaN`/`undefined` in the question or the steps, same numeric answer in both languages for the same random draw.
- Fixed-value checks of the formulas against hand-computed results (listed in the plan/agent brief).
- Answer parser: decimal comma, decimal point, Unicode minus, `1,2e-21`.
- Page: CSP tag identical to the home page, no inline script/style/handlers, contract elements present.
