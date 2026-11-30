# Organic trainer: second fact-check, fixes (plan)

Date 2026-12-01. Written by the main session. The owner asked to "really be sure that the organic chemistry trainer is factually correct", with lean usage; only the Lithuanian text matters (keep English, fix it alongside, do not hunt English-only issues).

## What was checked

- Machine checks: every molecule shown anywhere (10,938 SMILES, generator seeds 1–300) cross-checked with RDKit (formula, stereocentres, E/Z); every shown or accepted English name (11,791 pairs) round-tripped through OPSIN. No real mismatch.
- Seven Sonnet reviewers read text packets of every unit (notes, summary, banks, generator seeds and distinct-problem tables), against the lecture, seminar, lab and course-book text. The main session re-checked every item below before listing it. Reviewer notes: scratchpad `findings/r1.md` … `r7.md` (path given in your task); an ID such as "u07 E1" refers to an entry there.

## Policy (same as the plan of 2026-11-25, which still holds)

1. A graded answer must be right by the course and by the literature. Where they disagree, avoid the contested comparison in exercises; the notes keep the course's version with one short neutral sentence. S1–S4 of the 2026-11-25 plan stand.
2. Generators: fix the cause, so no seed can give the wrong problem.
3. Smallest change that makes it right; no restyling.
4. Lithuanian first, using the course's Lithuanian terms; the English text of the same item is changed to say the same.
5. Regression tests in your own new file `tests/organic/fixes-<letter>.test.js` (style of `tests/organic/fixes-a.test.js`; generator checks over many seeds, under about 5 s).
6. Before you finish: `UNIT=<id> node --test tests/organic/content.test.js` for each unit you touched, your test file, then `npm test`.
7. No git commands that change state. Edit only your task's files. The main session reviews and commits.

## Items

Each item says FIX (do it) or DISMISS (checked, no change; listed for the record).

## r1 (u01, u02)
- FIX u01 C1: notes.trivial table6 citric acid LT systematic-name column → "2-hidroksi-1,2,3-propantrikarboksirūgštis" (course LT form, same as the first column).
- FIX u01 L1: notes.carbons table7 LT "iš benzeno ir toluenų" → "iš benzeno ir tolueno".
- FIX u02 C1: u02.nohyb.8 step 2 key option, solution and why: present the 3d-orbital answer as the course's explanation ("Pagal kurso aiškinimą: ..."), not as established fact; the notes already label it. Same in EN.
- FIX u02 L1: u02.nohyb.8 s1 solution LT → "... sulfokside du viengubieji ryšiai su $C$ ir dvigubasis $S=O$ ryšys, iš viso 4 ...".
- DISMISS u01 I1 (key not false), u01 I2 (seminar 1 task 12 draws butyl ethanoate for pears: checked the vector drawing, 4 C after O), u02 C2 (ungraded, already hedged), u02 I1 (EN only), u02 I2 (course value).

## r2 (u03, u06)
- FIX u03 C1 (graded): u03.stab must never rank an allylic radical against a benzylic radical (course L6 p16 and u06: benzyl = allyl for radicals; BDEs agree). Fix the generator cause. Summary list5 and notes.species rule10: "katijonai: benzilo > alilo; radikalai: benzilo = alilo" (EN to match). Cation lines stay (course order, S1 rules still apply).
- FIX u03 L1: notes.conjugation p5 LT: the English "1,3-Butadiene" → LT name ("1,3-butadienas", in the right case).
- FIX u06 I1 (graded, course vs literature): u06.why.8 key: drop "and it is sterically shielded" from the correct option (hyperconjugation stays the reason); u06.rank tertiary reason: drop "and steric hindrance". Notes list5 may keep the course's factor, with one neutral sentence: steric hindrance makes a radical slower to react (longer-lived), it does not lower its energy.
- FIX u06 I2: notes.oksid p8 / scheme9 / ox.5 hint: autoxidation goes R• + O2 → ROO•, then ROO• + RH → ROOH + R•. Do not show R• + •OOH.
- FIX u06 L1: LT "3-chlormetilpentanas" → "3-(chlormetil)pentanas" wherever it appears.
- DISMISS u03 I2 (CH3O− > HO− is the usual teaching), u03 I3 (heuristic), u06 I3 (low).

## r3 (u04, u16)
- FIX u04 I1: notes.factors table19 caption: the slide's 15.7 for CHCl3 matches the aqueous value (about 15.5–15.7, kinetic measurement); 24 is the DMSO value. Remove "the real pKa of chloroform is higher"; say the aqueous value is about 15.7 and in DMSO about 24, if a caption is needed at all.
- FIX u04 L1: notes.factors p6 LT "Pentan-2,4-dione" → "2,4-pentandiono" (use the unit's one LT form).
- FIX u04 L2: notes.pka p4 LT → "Acto rūgšties $Ka = 1,75·10^−5^$: Ka maža, ..." (keep the formatting conventions of the file).
- FIX u16 I1: u16.pyridine.4 and u16.nuc.4: pyridine sulfonation conditions → oleum (SO3 in H2SO4) with HgSO4, about 230 °C ("kaitinamas su oleumu, HgSO4, ~230 °C").
- FIX u16 L1: u16.sear solutions: for furan/thiophene the text must not mention nitrogen: "heteroatomas ir šoninė grandinė nereaguoja"; "heteroatomo (N, O, S) laisvoji pora". Build from the actual heteroatom if simple.
- FIX u16 L2: u16.basicity.2 why: "silpnai rūgštišku" → "silpnai rūgštiniu"; "pirolidido anijonas" → "pirolidino anijonas (amido anijonas)".
- DISMISS u04 I2 (protonation of the OH oxygen leads to NO2+: standard mechanism), u04 I3 (LT "radikalas" = group is normal Lithuanian usage), u04 I4 (seminar value, standard), u16 I2 (low).

## r4 (u05, u07, u08)
- FIX u07 E1 (graded, S1; missed by the last round): u07.cation (`u07.js` ~1009) puts the parent benzyl `[CH2+]c1ccccc1` and allyl `C=C[CH2+]` cations in lists with tertiary and secondary alkyl cations and keys them first. Apply S1 in the generator: a list may hold the parent benzyl and/or parent allyl cation only together with primary and methyl cations (parent benzyl > parent allyl is allowed: same class, and data agree). When a list holds tertiary or secondary alkyl cations, its conjugated cation (if any) must be a tertiary benzylic one (cumyl, `C[C+](C)c1ccccc1`) or a tertiary allylic one (`C=C[C+](C)C`), never both in one list. Build the step-1 solution from the classes actually drawn, and where it states the course order add the S1 sentence (short form): "Tai kurso eilė; paprasčiausias benzilo katijonas yra tarp antrinio ir tretinio, o alilo – maždaug kaip antrinis." Keep the step-2 reason texts (they are true for the lists S1 allows; check the prompt "Why are allyl and benzyl cations more stable than alkyl cations?" still fits: make it "than alkyl cations of the same class" / "nei tos pačios klasės alkilkatijonai"). Check u07 notes near L7 p9 for the same order: if stated without the S1 sentence, add it (as u03/u08/u10 have it). Test: 3000 seeds, no list contains a parent benzyl/allyl together with a 2°/3° alkyl cation, and no list contains both a tertiary benzylic and a tertiary allylic cation.
- FIX u07 L1: u07.radical s1 solution LT "per antrinis/tretinis karbokatijonas" → "per antrinį/tretinį karbokatijoną" (check the generator's case forms).
- FIX u07 I1: notes.reagents p11: drop "ar $HNO3$" (alkene hydration uses H2SO4 or H3PO4; the course book page does not show HNO3 in its text). EN too.
- FIX u05 L1: "didelė įtempis" → "didelė įtemptis" (course book term įtemptis); use one term for ring strain across u05 (įtemptis).
- DISMISS u05 I1 (escitalopram factor: sources give 30× to >100×; slide is an image), u07 I2 (key right; hint wording), u08 I1 (isobutyl is primary; Klein accepts), u08 I2 (course vs literature, low).

## r5 (u09, u10, u11)
- FIX u09 I1 (graded, contested): u09.rate must not compare benzonitrile with trifluoromethylbenzene (or CCl3-benzene): textbook classes (CF3 strong, CN moderate) and Hammett σ (CN more withdrawing) disagree. Remove those pairs from the pool.
- FIX u10 I1 + u11 I2 (+ u08.alk for consistency) (graded): β-branched primary halides (isobutyl, neopentyl-type) with strongly basic nucleophiles (HO−, CH3O−, C2H5O−, acetylide/alkynide, NH2−) give much E2 (isobutyl bromide + EtO− ≈ 60 % alkene), so an "SN2 product" key is not safe. In u10.sn2, u11.chain and u08.alk: pair β-branched primary halides only with weakly basic nucleophiles (I−, Br−, CN−, N3−, RS−/HS−, CH3COO−), or drop them from the pool. Methyl and unbranched primary halides stay with every nucleophile. Test: over 3000 seeds no problem pairs a β-branched primary halide with a strong base.
- FIX u10 I2 (graded): u10.compete "2-bromopropane, NaOH, H2O/C2H5OH" keys E2 only and marks propan-2-ol wrong, but with hydroxide in aqueous ethanol both form in comparable amounts. For secondary halides with HO−/RO− use the course's clear elimination conditions (KOH or NaOH in ethanol, heating: "KOH, etanolis, t°") when the key is E2; never list the substitution product as a wrong option under mixed conditions.
- FIX u10 C1 (graded, course vs literature): vinyl halide → alkyne needs a very strong base: NaNH2, or KOH fused/at about 200 °C. In notes.unreactive scheme6 and u10.unreact.4 change "koncentruotas šarmas / conc. NaOH" to "NaNH2 arba KOH (~200 °C)" (EN "NaNH2 or KOH at about 200 °C"). The product stays the alkyne.
- FIX u11 I1: where the notes say SOCl2 reacts by SN2 with inversion, write "SOCl2 (su piridinu)" / "SOCl2 (with pyridine)"; one short clause, no SNi lesson.

## r6 (u12, u13, u14)
- FIX u12 L1 (every seed): u12.acid s2 template "stipresnė rūgštis už <name>" leaves the name in the nominative. Use "nei": "stipresnė rūgštis nei <name>" (nominative is right after "nei"). Check the other u12.acid templates for the same pattern.
- FIX u12 I1: u12.chain s1 solution says "metilketoną" also when the alkyne is ethyne (key: etanalis). Build the word from the actual product (aldehyde for ethyne, methyl ketone otherwise).
- FIX u12 I2 (course vs literature, note only): u12.polyol.8 asks explicitly "pagal kursą", so the key stays. In its why (and notes.polyol rule6 if it states the same as fact) add one neutral sentence: "Iš tikrųjų su vandeniniu šarmu ir etanolis, ir etandiolis deprotonuojasi tik nedaug (pKa ~15–16 ir ~14–15); aiškiai juos atskiria $Cu(OH)2$." EN to match.
- FIX u13 L1: "pusacetalis" → "hemiacetalis" (course term, lecture 13 and the course book) everywhere in u13 LT.
- FIX u13 L2: u13.order.6 s2 garbled markup "$C=O^+^−H$" → the protonated carbonyl written the way the file writes it elsewhere (e.g. "$C=O^+^H$" / "$C=OH+$"; check how other items show it).
- FIX u14 I2: u14.hydroxy solution for the 5-carbon case mentions an ε-acid that is not among the shown compounds: drop or correct that mention so the text matches the set.
- DISMISS u12 I3 (1,2-dithiolanes exist, e.g. lipoic acid), u12 I4 (vague, not false), u13 I1 (number right; source tag only), u14 I1 (item labels it the seminar's scheme).

## Task split

- Task J (one agent): every FIX item for u01, u02, u03, u04, u05, u06, u07, u16. Test file `tests/organic/fixes-j.test.js`.
- Task K (one agent): every FIX item for u08 (only the β-branched rule in u08.alk), u09, u10, u11, u12, u13, u14. Test file `tests/organic/fixes-k.test.js`.
- Task L (later, one agent): u15 and the labs, from reviewer r7.

## r7 (u15, labs) — Task L

- FIX u15 I1: u15.scheme.3 says the nitrile "hidrolizuojamas rūgštyje" while the key (forced by C11H15NO) is the amide. Say partial hydrolysis to the amide ("dalinė hidrolizė iki amido" / "partial hydrolysis to the amide") in that item's question, hint and solution as needed. Check scheme.2 and example10 still read right (they give the acid).
- FIX l2 (from r7 l2 E1, re-judged): the note notes.purity rule3 is right and stays (acetone–water has a refractive-index maximum above pure acetone; decided in the 2026-11-25 plan, I1). In l2.prove.3 only: the solution's LT "kita atliekų sudedamoji dalis" → "kita mišinio sudedamoji dalis", and add that a lot of water lowers the index ("daug vandens rodiklį sumažina"); make the hint not suggest that any water lowers it (e.g. "Kurio skysčio rodiklis gerokai mažesnis už acetono?"). EN to match.
- FIX l6 I1: l6.order.8 presents anhydrous CuSO4 as giving absolute ethanol. Make it agree with the l6 notes, summary and l6.defence.3 (CuSO4 dries ethanol and shows water; it does not give absolute ethanol).
- FIX l6 I2: l6.apparatus.7 puts the foil on the phthalein-melt tube, but the lab sheet (LW6, ethene experiment, step 3) mentions foil only for the tube heated tilted against the hot plate in the ethene preparation. Move the question's setting to the ethene preparation; the key stays.
- FIX l5 L1: l5.apparatus.1 "Büchnerio piltuvėlis" → "Biuchnerio piltuvas" (the course's and the other lab units' form); check the other units for the same spelling.
- Test file `tests/organic/fixes-l.test.js`. Files: `site/organic/units/u15.js`, `l2.js`, `l5.js`, `l6.js` only.

## Result (main session, 2026-12-01)

- Tasks J (19 items), K (12 items, u12 I1 needed no change) and L (5 items) done; diffs reviewed item by item by the main session.
- Graded answers that were wrong or contested and are now fixed: u07.cation (S1 broken: parent benzyl/allyl ranked above 3°/2° cations), u03.stab (allylic vs benzylic radicals ranked although the course and the data make them equal), u10.compete (2-bromopropane + NaOH in aqueous ethanol keyed E2 only), u10.sn2 / u11.chain / u08.alk (β-branched primary halides with strong bases keyed SN2), u09.rate (CN vs CF3), u10.unreact.4 and u16 pyridine sulfonation (conditions), u06.why.8 (steric shielding as a stability reason), u02.nohyb.8 (3d orbitals presented as the course's explanation).
- Every other change is a note or Lithuanian wording fix.
- Tests: new `fixes-j`, `fixes-k`, `fixes-l`; `npm test` 590 tests, 0 failures (5 known-bug todos, unchanged).
