# English Word bank Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A gap-fill "Word bank" lesson for final-test practice becomes the main page of the English trainer (`site/english/`), with Clone a gene moved to `site/english/clone.html`.

**Architecture:** Content lives in one data file per chapter (`js/bank/chN.js`), each pushing onto `ENG.WB.chapters`. A DOM-free engine (`js/wb-engine.js`) owns rounds, checking, scoring and saved progress; `js/wb-ui.js` draws the screens. The existing Clone a gene scripts are untouched and load only on `clone.html`.

**Tech Stack:** Plain HTML/CSS/JS, no dependencies; tests with `node --test` and the existing fake DOM (`tests/english/fakedom.js`).

**Spec:** `docs/superpowers/specs/2026-11-30-english-word-bank-design.md` (read it first; this plan does not repeat it).

## Global Constraints

- English only: no Lithuanian anywhere in this trainer; `<html lang="en">`; never read or write `beagle-lang`.
- Exact CSP and referrer meta tags of `site/index.html` on every page; no inline scripts, handlers or `style="…"` attributes.
- All text on the page via `textContent`; no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`.
- The only storage key is `beagle-english-v1`, shape `{ "best": { "<set id>": n }, "missed": ["<item id>", …] }`.
- Sections in scope: 2.1, 2.2, 2.3, 2.5, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 5.1, 5.2, 5.3, 5.6, 8.3, 8.4 (to the end of p. 200), 8.7.
- Content rules: the spec's "Content rules (for the writers)" section, all of it.
- Book text never goes into the repo. It lives in the scratchpad (paths below).
- Work on branch `english-word-bank`; run `npm test` before every commit that touches `site/` or `tests/`.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Agents run side by side in one working folder: stage only your own files by explicit path (never `git add -A` or `git add .`). Content files (`js/bank/`) are committed by the main session only.

**Paths outside the repo** (`SP` = `C:/Users/dziug/AppData/Local/Temp/claude/99697653d5e20a0a/85e1418a-a550-443e-a832-f839348b5ba6/scratchpad`):
- Book text of the in-scope sections: `SP/book/ch2.txt`, `ch3.txt`, `ch4.txt`, `ch5.txt`, `ch8.txt` (sections separated by `=====`).
- Content checker: `node SP/validate-bank.js site/english/js/bank/chN.js SP/book/chN.txt` (structure rules + 8-word copy check; exit 0 = pass). Node is at `/c/Program Files/nodejs` (add to PATH in Git Bash).

## Review Focus

1. Placing a word into a gap that already holds one: the old word goes back to the bank; no word is ever lost or shown twice.
2. Browser storage blocked (throws) or holding junk: the trainer runs normally, saves nothing, never crashes.
3. Saved ids that no longer exist in the content: ignored; the Review mistakes count only counts valid ids.
4. A 360×640 phone with long terms ("restriction endonuclease"): bank words wrap, and the bank that stays visible while scrolling never covers more than about 40% of the screen height (cap its height and let it scroll).
5. Clicking Check twice, or tapping a locked (right) gap: nothing changes the second time; a right gap cannot be emptied.

---

### Task 1: Content, one agent per chapter group (three agents in parallel)

Agent A: `ch2.js`, `ch3.js`. Agent B: `ch4.js`, `ch5.js`. Agent C: `ch8.js`. Agents do **not** commit (the main session commits after the checker passes).

**Files:**
- Create: `site/english/js/bank/ch2.js` … `ch8.js` (only your own)

**Interfaces:**
- Produces: each file is
  ```js
  /* Word bank content: Ch N <title> (Allison, Fundamental Molecular Biology). No DOM. */
  (function (ENG) {
    'use strict';
    ENG.WB = ENG.WB || { chapters: [] };
    ENG.WB.chapters.push({ ch: N, title: '<chapter title>', sets: [ /* spec's Data shape */ ] });
  })(globalThis.ENG = globalThis.ENG || {});
  ```
  Chapter titles: 2 `The Structure of DNA`, 3 `The Versatility of RNA`, 4 `Protein Structure and Folding`, 5 `Genome Organization and Evolution`, 8 `Recombinant DNA Technology`. Set `title` = the section's book title, shortened when long (e.g. `Primary structure: amino acids and the genetic code`).

- [ ] **Step 1:** Read the spec's Content section, then your chapter's book text in full.
- [ ] **Step 2:** List the section's key terms and the singular/plural pairs the text offers; plan the sets (8–10 items each; the spec says how many per section).
- [ ] **Step 3:** Write the file. For every item, try every other word of its set's bank in the gap and confirm it fails grammatically or scientifically; rewrite until only the answer fits.
- [ ] **Step 4:** Run the checker for each of your files. Expected: `0 errors`. Warnings about length: fix where reasonable.
- [ ] **Step 5:** Report: sets per section, item count, the singular/plural pairs used, any sentence you were unsure of.

### Task 2: Word bank engine, pages and UI (one agent, after Task 1 lands)

**Files:**
- Move: `site/english/index.html` → `site/english/clone.html` (`git mv`); title `Clone a gene · English`; add `<a class="back" href="./">← Word bank</a>` inside its `<header class="top">`.
- Create: `site/english/index.html` (Word bank page; title `Word bank · English`; meta description = the new summary; loads `js/bank/ch2.js`, `ch3.js`, `ch4.js`, `ch5.js`, `ch8.js`, `js/wb-engine.js`, `js/wb-ui.js`; `wordbank.css` plus `../shared/site.css`; same font links as now).
- Create: `site/english/js/wb-engine.js`, `site/english/js/wb-ui.js`, `site/english/wordbank.css`
- Modify: `site/trainers.json`, `site/index.html`, `site/404.html` (the English row), `site/english/README.md`, `README.md` (the test paragraph, if it names the English tests)
- Modify: existing `tests/english/*.test.js` that read `index.html` for Clone a gene → `clone.html`
- Create: `tests/english/wb-load.js`, `tests/english/wb-content.test.js`, `tests/english/wb-engine.test.js`, `tests/english/wb-ui.test.js`

**Interfaces:**
- Consumes: `ENG.WB.chapters` from Task 1.
- Produces, all on `ENG.WB` (no DOM in `wb-engine.js`):
  - `KEY = 'beagle-english-v1'`, `SECTIONS` = the 17 section ids in order.
  - `allSets() -> Set[]`: chapters sorted by `ch`, sets in file order.
  - `findSet(id) -> Set|null`, `findItem(id) -> { set, item }|null`.
  - `bankOf(set) -> string[]`: answers, then `other`s, then `extra`, deduplicated case-insensitively.
  - `newRound(set, items = set.items, rand = Math.random, review = false) -> Round`; `Round = { set, review, items /* shuffled */, bank /* shuffled bankOf(set) */, slots: { [itemId]: { word: string|null, state: 'empty'|'filled'|'right'|'wrong'|'shown', note: null|'wrong-form'|'wrong' } }, checks: number, firstRight: { [itemId]: boolean } }`.
  - `available(round) -> string[]` (bank words not in any slot, bank order).
  - `place(round, itemId, word) -> boolean`, `unplace(round, itemId) -> boolean` (both refuse on `right`/`shown` slots and unknown ids; placing into a filled slot returns its word).
  - `allFilled(round) -> boolean`, `check(round) -> boolean` (false and no change unless `allFilled`), `showAnswers(round)`, `isDone(round) -> boolean`, `firstTryScore(round) -> number`.
  - `loadProgress(storage) -> { best, missed }` (sanitised: unknown ids, bad types, broken JSON dropped; `storage` may be null or throw), `saveProgress(storage, p)`, `clearProgress(storage)`, `recordRound(p, round) -> p` (best = max unless `round.review`; missed per the spec), `reviewGroups(p) -> [{ set, items }]` in list order.

- [ ] **Step 1: Loader and content test.** `wb-load.js` loads `js/bank/*.js` and `wb-engine.js` into one vm context (pattern of `tests/english/load.js`). `wb-content.test.js` asserts, for every set: id `^\d\.\d-\d$` and item ids `<set id>-NN`, all ids unique; 8–10 items; exactly one `___`, not at the start; no `<`; answers unique (case-insensitive); `extra` overlaps no answer or `other`; `bankOf(set).length - items.length` in 3..6; at least 3 items with `other`; `other` ≠ `answer`; no `a`/`an` directly before `___`; and that every id in `SECTIONS` appears in some set's `sections`. Run: `node --test tests/english/wb-content.test.js`. Expected: FAIL (no engine yet).
- [ ] **Step 2: Engine tests** in `wb-engine.test.js` with a seeded `rand` and a small fixture set built in the test (not the real content) where item A's answer is `bacterium` with `other: 'bacteria'` and item B's answer is `bacteria` with `other: 'bacterium'`:
  - `place` into a filled slot returns the old word to `available`; no word appears twice across `available` and slots.
  - `check` before all filled → `false`, `checks` stays 0.
  - after `check`: right slots `right` and locked (`unplace` → false); a slot holding `bacteria` where `bacterium` is wanted → state `wrong`, word `null`, note `wrong-form`; another wrong word → note `wrong`.
  - second `check` after fixing does not change `firstRight`; `firstTryScore` counts only first-check rights; `showAnswers` sets remaining slots `shown` with their answers, `isDone` true, shown items count as wrong.
  - `recordRound`: best keeps the max over plays; a review round leaves best unchanged; an item wrong at first check joins `missed` even if fixed later; an item right at first check in a later round leaves `missed`.
  - `loadProgress` with: `null` storage; a storage whose `getItem` throws; `'not json'`; `{ best: { 'x.y-9': 5, '2.3-1': 'a' }, missed: ['gone', 42] }` → `{ best: {}, missed: [] }`. `saveProgress` with a throwing `setItem` does not throw.
  - `reviewGroups` returns groups in list order, each with its own set (so `bankOf(set)` is the full bank).
  Run: `node --test tests/english/wb-engine.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement `wb-engine.js`** to the interface above. Shuffle: Fisher–Yates on a copy, as in `js/engine.js`.
- [ ] **Step 4:** Run steps 1–2 tests. Expected: PASS. Run `npm test`. Commit: `English Word bank: engine and content tests`.
- [ ] **Step 5: Pages.** `git mv` and the new `index.html` as listed under Files. `trainers.json` English entry, `lt` = `en`: summary `Molecular biology vocabulary in English for the final test: DNA and RNA structure, proteins, genome organization, recombinant DNA.`, note `Based on L. A. Allison, Fundamental Molecular Biology, Ch 2–5 and 8`. Same text in the static rows of `site/index.html` and `site/404.html`. Update existing English tests to read `clone.html` where they test Clone a gene, and add to `tests/english/page.test.js`: `clone.html` has the CSP, `data-trainer="english"`, the sitebar, `lang="en"`, and an `href="./"` link; `index.html` loads every `js/bank/ch*.js` file that exists and `href="clone.html"` appears in `wb-ui.js`. Run `npm test`. Expected: PASS. Commit: `English trainer: Clone a gene moves to clone.html`.
- [ ] **Step 6: UI tests** in `wb-ui.test.js` with the fake DOM and a fake storage (a Map behind getItem/setItem/removeItem):
  - start screen lists one button per set from `allSets()`, grouped under chapter headings, shows `new` for unplayed sets; no Review button when `missed` is empty; a link to `clone.html`.
  - playing a set: selecting a bank word then a gap places it (word leaves the bank); gap first then word works too; tapping a filled gap returns the word; Check is disabled until all gaps are filled.
  - after a Check with one wrong-form word: that gap shows `Right word, wrong form`, the word is back in the bank; Show answers appears; finishing shows `First try: n / m`, Again, Next set (absent on the last set), All sets; the start screen then shows the best score and `Review mistakes (1)`.
  - review: plays only missed items with the full bank; header says `Review mistakes · 1 of N`.
  - Clear my progress (with `confirm` stubbed to true) removes the key and the Review button.
  - gap buttons have `aria-label` `Gap 1, empty` / `Gap 1: <word>`.
  Run: `node --test tests/english/wb-ui.test.js`. Expected: FAIL.
- [ ] **Step 7: Implement `wb-ui.js` and `wordbank.css`** to the spec's Screens section. Interface strings are constants at the top of `wb-ui.js`. `window.confirm` for Clear my progress. `Esc` clears the selection. The bank sits in a sticky container with a capped height (Review Focus 4). Light and dark colours as in `trainer.css`; green right, red wrong, a third colour for shown.
- [ ] **Step 8:** Run `npm test`. Expected: PASS. Run `npm run preview`, open `http://localhost:8000/english/` and `/english/clone.html` and play one set by hand. Update `site/english/README.md` (what it covers, layout, tests) and the root `README.md` test line if needed. Commit: `English Word bank: screens`.

### Task 3: Content review (two Sonnet agents in parallel, with Task 2)

Agent R1: `ch2.js`, `ch3.js`. Agent R2: `ch4.js`, `ch5.js`, `ch8.js`. Reviewers edit only content files and do not commit.

- [ ] **Step 1:** For every item, check against the book text: the sentence is true, and the answer is the book's term in the right number.
- [ ] **Step 2:** For every gap, try every other bank word of its set; if any could be defended, rewrite the sentence (keep the id if the answer stays the same).
- [ ] **Step 3:** Check grammar, natural academic English, and that the sentence's number cue (verb, determiner, pronoun) is clear.
- [ ] **Step 4:** Run the checker on each file. Expected: `0 errors`.
- [ ] **Step 5:** Report every change as `id: what was wrong → what changed`.

### Task 4: Finish (main session)

- [ ] **Step 1:** Checker on all five files: `0 errors`. `npm test`: pass.
- [ ] **Step 2:** Browser check: play a set to the end on desktop and at 360×640; check Clone a gene still plays.
- [ ] **Step 3:** Commit content; push; open the pull request.

### Task 5: Final test (one agent)

Spec: the section "Change 2026-11-30: Final test". Global Constraints above still apply.

**Files:**
- Modify: `site/english/js/wb-engine.js`, `site/english/js/wb-ui.js`, `site/english/wordbank.css`, `site/english/README.md`
- Test: `tests/english/wb-engine.test.js`, `tests/english/wb-ui.test.js`

**Interfaces** (on `ENG.WB`, no DOM in the engine):
- `newTest(rand = Math.random) -> Test`; `Test = { parts: Round[] /* 5 rounds, one per chapter in allSets() order, each newRound(set, 6 items, rand) with the full bank */, submitted: boolean }`.
- `submitTest(test) -> Result`, once (a second call returns the same result and changes nothing); `Result = { score, total, chapters: [{ ch, title, score, total }], wrong: [{ item, set, given /* word or null */, wrongForm: boolean }] }`. Slots end `right` or `wrong`; `firstRight` is set for every item.
- `recordTest(p, test) -> p`: `p.testBest` = max; missed per the spec; set `best` untouched. `loadProgress` keeps a numeric `testBest` (0..total of any test, i.e. a finite number ≥ 0) and drops anything else.

- [ ] **Step 1: Engine tests** (`wb-engine.test.js`, seeded `rand`, real content via `wb-load.js`): `newTest` gives 5 parts with `ch` 2, 3, 4, 5, 8 in order; each part has 6 distinct items all from one set and a bank equal (as a set) to `bankOf(thatSet)`; two different seeds give different tests. `submitTest` with all-right answers → 30 / 30; with one gap empty and one gap holding the item's `other` → 28, the `wrong` list has both, `wrongForm` true only for the second; a second `submitTest` call changes nothing. `recordTest`: `testBest` keeps the max; the two wrong items join `missed`; a right item that was in `missed` leaves it; set `best` unchanged. `loadProgress` with `testBest: 'x'` or `-1` drops it. Run `node --test tests/english/wb-engine.test.js`. Expected: FAIL.
- [ ] **Step 2: Implement** the engine part. Run the test. Expected: PASS. Run `npm test`. Commit: `English Word bank: final test engine`.
- [ ] **Step 3: UI tests** (`wb-ui.test.js`): the Start screen has a `Final test` button above `Review mistakes`; a test shows `Final test · Part 1 of 5` and a bank with as many words as `bankOf` of its set; an answer placed in part 1 is still there after Next and Previous; there is no Check button in a test; Submit on part 5 with empty gaps calls `confirm` (stubbed) and, when confirmed, shows `Score: n / 30` and five chapter lines; leaving mid-test calls `confirm`; after a submitted test the Start screen shows `best n / 30`. Run: Expected FAIL.
- [ ] **Step 4: Implement** the screens in `wb-ui.js` (strings at the top, as before) and any styles in `wordbank.css` (results: right word in the green style, the placed wrong word struck through). Run `npm test`. Expected: PASS. Update `site/english/README.md`. Commit: `English Word bank: final test screens`.
