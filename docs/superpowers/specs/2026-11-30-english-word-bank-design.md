# English trainer: "Word bank" for the final test (design)

Date: 2026-11-30. Branch: `english-word-bank` (from `main`).

## Why

The user is preparing for the **final test** of the course *English for Academic Purposes* (Molecular Biology subgroup). The test covers vocabulary from Allison, *Fundamental Molecular Biology*:

| Chapter | Sections |
|---|---|
| 2 The Structure of DNA | 2.1, 2.2, 2.3, 2.5 |
| 3 The Versatility of RNA | 3.1, 3.2, 3.3 |
| 4 Protein Structure and Folding | 4.1, 4.2, 4.3 |
| 5 Genome Organization and Evolution | 5.1, 5.2, 5.3, 5.6 |
| 8 Recombinant DNA Technology | 8.3, 8.4 (pp. 195–200 only), 8.7 |

The exercise type is gap-fill: sentences with one gap each, filled from a shared word bank. Part of the challenge is **singular and plural**: the bank holds both forms of some words (bacterium / bacteria), and the sentence decides which form fits.

## Goals

- **Word bank** becomes the main lesson of the English trainer, at `site/english/` (beagle.lt/english/).
- The existing lesson **Clone a gene** stays reachable but steps aside (see Pages).
- Fixed, prepared **sets**: 8–10 sentences, one shared bank, each bank word used at most once. Sentence order and bank order are shuffled on every play.
- Every set plays on singular/plural (see Content rules).
- Progress is saved in the browser: best first-try score per set, and the sentences the user got wrong, which can be replayed in a **Review mistakes** round.
- Works well on a phone and a laptop.

## Non-goals

- No randomly drawn sets and no automatically built banks: a random mix can put two gaps side by side where either word fits (user chose fixed sets).
- No typing of answers: words are picked from the bank, as in the test format.
- No accounts, no server, nothing sent anywhere.
- No Lithuanian. The English trainer is English only (CLAUDE.md exception of 2026-11-23); that covers this lesson too.
- No changes to the Clone a gene lesson beyond moving its page and adding one link.

## Anti-goals

- **No wrong biology.** Every sentence must be true according to the listed sections of the book. No facts from outside those sections.
- **No ambiguous gaps.** In every set, each gap must accept exactly one word of that set's bank. Being marked wrong for a defensible answer would ruin test practice.
- **No copied book text.** The site is public, so sentences are written fresh in our own words (see Content rules). Terms and names stay exactly as the book spells them.
- No grammar giveaways that make the bank trivial (see Content rules on articles).

## Constraints (CLAUDE.md, README)

- Plain HTML/CSS/JS, no dependencies, no build step.
- Both pages follow the trainer contract: `data-trainer="english"`, `<div id="sitebar"></div>` first in body, `../shared/site.css` and `../shared/site.js`, the exact CSP and referrer meta tags of `site/index.html`, `<html lang="en">`.
- No inline scripts, handlers or `style="…"` attributes. All text goes on the page with `textContent`; no `innerHTML`.
- Storage key `beagle-english-v1` (the only key this trainer writes). The trainer does not read or write `beagle-lang`.
- `npm test` must pass; new tests go under `tests/english/`.
- Work on the branch, open a pull request; never commit to `main`.

## Approaches considered

- **Fixed sets (chosen by the user).** Sets written and checked by hand: each gap has exactly one fitting bank word. Downside: after many replays the sentences become familiar; long sections get two or three sets to offset that.
- Random sets from a sentence pool. More variety, but random draws can create gaps where two bank words both fit; preventing that needs an extra layer of checks. Rejected.
- One sentence at a time with 4–5 options. Quicker to drill, but further from the test's shared-bank format. Rejected (user chose shared bank).

## Pages

- `site/english/index.html`: **Word bank** (new). Title "Word bank · English".
- `site/english/clone.html`: **Clone a gene**, the current `index.html` moved as is (same folder, so `trainer.css`, `js/…` and `../shared/…` paths keep working). Its title becomes "Clone a gene · English". Its start screen gets one small link back: "← Word bank" to `./`.
- The Word bank start screen links to Clone a gene: "Clone a gene: the Ch 8 lab story" → `clone.html`.
- `site/trainers.json` (`lt` = `en`, as now): summary "Molecular biology vocabulary in English for the final test: DNA and RNA structure, proteins, genome organization, recombinant DNA."; note "Based on L. A. Allison, Fundamental Molecular Biology, Ch 2–5 and 8". The static rows in `site/index.html` and `site/404.html` show the same English text. The page's meta description matches the summary.

## Screens

**1. Start**

```
 Word bank
 Final test practice · Allison, Fundamental Molecular Biology
 Fill each gap with a word from the bank. Watch singular and plural.

 [ Review mistakes (7) ]                 (only when there are any)

 Chapter 2 · The Structure of DNA
   2.1–2.2  Primary structure · set 1        8/10
   2.1–2.2  Primary structure · set 2        new
   2.3      Secondary structure of DNA · 1   10/10
   …
 Chapter 8 · Recombinant DNA Technology
   …
 Clone a gene: the Ch 8 lab story →
 Clear my progress                        (asks to confirm)
```

Each set row is a button showing its section number(s), short section title, set number (when the section has more than one) and the best first-try score, or "new".

**2. Set**

```
 ← All sets        2.3 Secondary structure of DNA · set 1
 ┌ Bank ─────────────────────────────────────────────┐
 │ helix  helices  groove  grooves  base pair  …     │  (stays visible while scrolling)
 └───────────────────────────────────────────────────┘
 1. B-DNA is a right-handed double [ ________ ].
 2. The two strands are held together by hydrogen bonds between each [ ____ ].
 …
                                          [ Check ]
```

- **Placing words.** Tap a bank word to select it, then tap a gap; or tap a gap first, then a word. The word leaves the bank and sits in the gap. Tapping a filled gap returns its word to the bank. Selecting the same thing again unselects it; `Esc` clears the selection. Gaps and bank words are real buttons, so Tab/Enter work; each gap has an accessible name such as "Gap 3, empty" / "Gap 3: helices".
- **Check** is enabled once every gap is filled.
- **After Check:** right gaps turn green and lock. Wrong gaps turn red; their words go back to the bank and the gap empties. If the wrong word was the other number form of the answer (e.g. *helix* for *helices*), the gap says "Right word, wrong form". Otherwise just "Not this one". The user fixes the red gaps and checks again, until all are right.
- **Show answers** appears after the first Check. It fills the remaining gaps with their answers (marked as shown, in a third colour) and ends the set.
- **End of set:** "First try: 8 / 10", the list of sentences with the answer words in bold (all shown with `textContent` in separate elements), buttons **Again** (reshuffles), **Next set** (the next set in list order; hidden on the last one) and **All sets**.

**3. Review mistakes**

Plays the missed sentences grouped by their original set, one group per round, using **that set's full bank** (so every gap still has exactly one fitting word; leftover words are just extra decoys). Header "Review mistakes · 1 of 3 · from 2.3 set 1". After the last group, back to Start.

## Scoring and saved progress

- First-try score of a set = gaps right at the first Check. Shown answers count as wrong.
- The best first-try score per set is saved (the highest over all plays, **Again** included). Review rounds do not change best scores.
- A sentence joins **missed** when it is not right at its first Check (in a set, an Again, or a review), even if it is fixed at a later Check. It leaves missed when it is right at its first Check in a later play (set or review).
- "Right word, wrong form" shows whenever the placed word equals the item's `other`, whether that word is a decoy or the answer of another gap.
- Saved ids that no longer exist in the content are ignored everywhere, so the Review mistakes count is the number of valid missed ids.
- Storage `beagle-english-v1`: `{ "best": { "<set id>": <number> }, "missed": ["<sentence id>", …] }`. Read defensively: unknown set or sentence ids, wrong types and broken JSON are ignored. If storage is blocked, everything still works without saving.
- **Clear my progress** asks for confirmation, then removes the key.

## Content

### Data

One file per chapter, so chapters can be written in parallel: `site/english/js/bank/ch2.js`, `ch3.js`, `ch4.js`, `ch5.js`, `ch8.js`. Each pushes one chapter onto a shared list:

```js
ENG.WB.chapters.push({
  ch: 2,
  title: 'The Structure of DNA',
  sets: [
    {
      id: '2.3-1',                      // stable: saved in progress
      sections: ['2.3'],                // e.g. ['2.1', '2.2'] when an introduction is merged
      title: 'Secondary structure of DNA',
      items: [
        { id: '2.3-1-01', text: 'B-DNA is a right-handed double ___.', answer: 'helix', other: 'helices' },
        { id: '2.3-1-02', text: '…', answer: 'major groove' }
      ],
      extra: ['minor groove', 'base pairs']   // decoys that are not answers
    }
  ]
});
```

- **Bank** = every `answer` + every `other` + every `extra`. No word appears twice in a bank (compare case-insensitively).
- `other` = the other number form of the answer (singular ↔ plural), present in the bank as a decoy unless it is itself the answer of another sentence in the set (both forms as answers is the best play: *bacterium* in one gap, *bacteria* in another; then each item names the other as `other`).
- `text` contains `___` exactly once. Plain text, no HTML.
- Bank size = number of items + 3 to 6.
- Chapter file order and set order in the file are the list order on the Start screen.

### Content rules (for the writers)

- **Source.** Only the listed sections. 8.4 stops at the end of page 200. Every fact must be in that text. The writers get the text of their sections as plain-text files extracted from the user's copy of the book. Those files stay outside the repo (the book is copyrighted and the repo is public).
- **Sets.** 8–10 items each. One set per section, two or three for long sections, so that the section's key terms are covered. A short "Introduction" section (2.1, 3.1, 4.1, 5.1) may be merged into the first set of the next section (`sections: ['2.1', '2.2']`). Expect about 22–28 sets in total.
- **What goes in the gap.** A key term of the section: a noun or noun phrase of one to three words (*nucleotide*, *phosphodiester bond*, *major groove*, *restriction endonuclease*). Occasionally a key adjective or verb when the section turns on it (*antiparallel*, *anneal*), at most two per set. Spelled exactly as the book does.
- **Singular and plural.** Every set has at least three items with an `other` form. Prefer irregular and Latin/Greek plurals where the section has them (*helix/helices*, *nucleus/nuclei*, *bacterium/bacteria*, *mitochondrion/mitochondria*, *archaeon/archaea*, *locus/loci*, *nucleolus/nucleoli*, *virus/viruses*…), then ordinary ones (*nucleotide/nucleotides*, *codon/codons*). The sentence must make the number unambiguous through agreement: verb (*is/are*), determiner (*this/these, each, many, two*), or pronoun later in the sentence. Use only forms the book uses or that are standard English.
- **Uniqueness.** For every gap, check every bank word: exactly one must fit, both grammatically and scientifically. Rewrite any sentence where a second word could be defended.
- **Articles.** Do not put *a* or *an* directly before a gap when it alone decides between bank words. Prefer *the*, *this*, *each*, *one*, or rephrase.
- **Own words.** Write each sentence fresh. No run of 8 or more consecutive words identical to the book. Names, terms, numbers and short set phrases stay as in the book.
- **Sentence shape.** One sentence (two at most), 10–30 words, academic register, the gap not at the start (so case never gives it away). Each sentence should test understanding of the term, not just recall of a phrase.
- **Ids.** `<first section>-<set n>` for sets, `<set id>-<two-digit n>` for items. A sentence reworded later keeps its id as long as its answer stays the same; a new answer gets a new id. Never reuse an id for different content.

### Content checks (before merge)

- An n-gram check against the book text (main session, script outside the repo): no sentence shares 8+ consecutive words with the source.
- A review pass (a Sonnet reviewer, with the section text) for accuracy against the book and for gap uniqueness: for every gap, every other word of the bank is tried and must fail. The reviewer fixes what it finds in place and lists each fix; no second review round when the fixes are only rewordings.
- All five chapters ship in this one branch and pull request.

## Files (suggested; the split is the builder's call)

```
site/english/index.html       Word bank page (new)
site/english/clone.html       Clone a gene page (moved from index.html)
site/english/wordbank.css     Word bank styles (or a section in trainer.css)
site/english/js/bank/ch*.js   content, one file per chapter
site/english/js/wb-engine.js  set state, placing, checking, scoring, progress (no DOM)
site/english/js/wb-ui.js      screens and input
```

Existing `js/lesson.js`, `strings.js`, `engine.js`, `scenes.js`, `ui.js` stay as they are and load only on `clone.html`.

## Tests

- Existing `tests/english/` tests now load `clone.html` where they read the page.
- **Content:** ids unique and of the right shape; 8–10 items per set; exactly one `___` per text; no duplicate bank words (case-insensitive); bank size = items + 3..6; at least three items with `other` per set; `other` ≠ `answer`; no HTML-like `<` in text; every listed section (2.1, 2.2, 2.3, 2.5, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 5.1, 5.2, 5.3, 5.6, 8.3, 8.4, 8.7) appears in some set's `sections`.
- **Engine:** placing, returning, Check results, "wrong form" detection, first-try score, best-score and missed-list rules, review grouping with the full bank, storage that survives junk and blocked storage.
- **UI:** with the existing fake DOM: start list, a set played to the end with a wrong-form mistake, Show answers, review mistakes, clear progress, link to `clone.html`.
- Site tests keep passing (CSP, contract, static rows, no `innerHTML`).

## Left to the builder

The visual style (match Clone a gene and the site: IBM Plex fonts already loaded, light and dark), exact wording of interface strings (short, plain English), the file split, the shuffle routine, and how the bank stays visible while scrolling.

## Change 2026-11-30: Final test

The user asked for a test over the whole course and chose **parts from sets** (over new mixed papers, which would need about 90 new sentences and cross-chapter ambiguity checks).

- **Final test** button at the top of the Start screen, above Review mistakes, showing the best test score ("best 24 / 30") once there is one.
- A test has **5 parts**, one per chapter in list order (2, 3, 4, 5, 8). Each part takes **one random set** of that chapter and **6 random sentences** from it, with that set's **full bank** (shuffled). So every gap still has exactly one fitting word; the unused words are extra decoys. Every new test draws again.
- Parts are shown one at a time: header "Final test · Part 2 of 5 · Ch 3 The Versatility of RNA", the bank, 6 sentences, then **← Previous part** / **Next part →**. Answers are kept when moving between parts. Placing words works as in a set.
- **Exam rules:** no Check per part and no feedback before the end. The last part has **Submit test**. If gaps are still empty, it asks "n gaps are empty. Submit anyway?"; empty gaps count as wrong.
- **Results:** "Score: n / 30", a line per chapter ("Ch 2 The Structure of DNA: 5 / 6"), then every wrong or empty gap: the sentence with the right word, what was placed (or "empty"), and "wrong form" where the placed word was the item's `other`. Buttons **New test** and **All sets**.
- **Progress:** the best test score is saved as `testBest` (a number) in `beagle-english-v1`, next to `best` and `missed`. Each test sentence follows the missed rule: wrong or empty joins missed, right leaves missed. Set best scores do not change.
- Leaving a test before submitting (**← All sets**) asks "Leave the test? Your answers will be lost."
- No timer.
