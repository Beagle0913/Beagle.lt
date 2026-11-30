/* Word bank engine: rounds, placing, checking, scoring and saved progress. No DOM. */
(function (ENG) {
  'use strict';
  const WB = ENG.WB = ENG.WB || { chapters: [] };

  WB.KEY = 'beagle-english-v1';
  WB.SECTIONS = ['2.1', '2.2', '2.3', '2.5', '3.1', '3.2', '3.3', '4.1', '4.2', '4.3', '5.1', '5.2', '5.3', '5.6', '8.3', '8.4', '8.7'];

  // Fisher-Yates on a copy; rand() returns a number in [0, 1).
  function shuffle(arr, rand) {
    const r = rand || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  /* ---------- content lookups ---------- */
  function allSets() {
    const out = [];
    const chapters = WB.chapters.slice().sort((a, b) => a.ch - b.ch);
    for (const c of chapters) for (const s of c.sets) out.push(s);
    return out;
  }
  function findSet(id) {
    return allSets().find((s) => s.id === id) || null;
  }
  function findItem(id) {
    for (const set of allSets()) {
      const item = set.items.find((i) => i.id === id);
      if (item) return { set, item };
    }
    return null;
  }
  function bankOf(set) {
    const seen = new Set();
    const out = [];
    const add = (w) => {
      if (typeof w !== 'string') return;
      const k = w.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      out.push(w);
    };
    for (const i of set.items) add(i.answer);
    for (const i of set.items) add(i.other);
    for (const w of set.extra || []) add(w);
    return out;
  }

  /* ---------- a round ---------- */
  function newRound(set, items, rand, review) {
    const list = shuffle(items || set.items, rand);
    const slots = {};
    const firstRight = {};
    for (const i of list) {
      slots[i.id] = { word: null, state: 'empty', note: null };
      firstRight[i.id] = false;
    }
    return { set, review: !!review, items: list, bank: shuffle(bankOf(set), rand), slots, checks: 0, firstRight };
  }
  const slotList = (round) => round.items.map((i) => round.slots[i.id]);

  function available(round) {
    const used = new Set(slotList(round).map((s) => s.word).filter((w) => w !== null));
    return round.bank.filter((w) => !used.has(w));
  }
  function place(round, itemId, word) {
    const slot = has(round.slots, itemId) ? round.slots[itemId] : null;
    if (!slot || slot.state === 'right' || slot.state === 'shown') return false;
    if (slot.word === word) return true;
    if (available(round).indexOf(word) === -1) return false;
    slot.word = word;
    slot.state = 'filled';
    slot.note = null;
    return true;
  }
  function unplace(round, itemId) {
    const slot = has(round.slots, itemId) ? round.slots[itemId] : null;
    if (!slot || slot.state !== 'filled') return false;
    slot.word = null;
    slot.state = 'empty';
    slot.note = null;
    return true;
  }
  function allFilled(round) {
    return slotList(round).every((s) => s.word !== null);
  }
  function check(round) {
    if (!allFilled(round)) return false;
    if (!slotList(round).some((s) => s.state === 'filled')) return false;
    const first = round.checks === 0;
    for (const item of round.items) {
      const s = round.slots[item.id];
      if (s.state !== 'filled') continue;
      if (s.word === item.answer) {
        s.state = 'right';
        s.note = null;
        if (first) round.firstRight[item.id] = true;
      } else {
        s.note = item.other && s.word === item.other ? 'wrong-form' : 'wrong';
        s.state = 'wrong';
        s.word = null;
      }
    }
    round.checks += 1;
    return true;
  }
  function showAnswers(round) {
    if (round.checks === 0) return;
    // empty any half-filled gaps first, so no answer is ever shown twice
    for (const item of round.items) {
      const s = round.slots[item.id];
      if (s.state === 'filled') { s.word = null; s.state = 'empty'; }
    }
    for (const item of round.items) {
      const s = round.slots[item.id];
      if (s.state === 'right') continue;
      s.word = item.answer;
      s.state = 'shown';
      s.note = null;
    }
  }
  function isDone(round) {
    return slotList(round).every((s) => s.state === 'right' || s.state === 'shown');
  }
  function firstTryScore(round) {
    return round.items.filter((i) => round.firstRight[i.id]).length;
  }

  /* ---------- saved progress ---------- */
  function loadProgress(storage) {
    const out = { best: {}, missed: [] };
    let data = null;
    try {
      const raw = storage && storage.getItem(WB.KEY);
      if (typeof raw === 'string') data = JSON.parse(raw);
    } catch (e) { return out; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return out;
    const best = data.best;
    if (best && typeof best === 'object' && !Array.isArray(best)) {
      for (const set of allSets()) {
        if (!has(best, set.id)) continue;
        const n = best[set.id];
        if (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= set.items.length) out.best[set.id] = n;
      }
    }
    if (typeof data.testBest === 'number' && Number.isFinite(data.testBest) && data.testBest >= 0) out.testBest = data.testBest;
    if (Array.isArray(data.missed)) {
      const seen = new Set();
      for (const id of data.missed) {
        if (typeof id !== 'string' || seen.has(id) || !findItem(id)) continue;
        seen.add(id);
        out.missed.push(id);
      }
    }
    return out;
  }
  function saveProgress(storage, p) {
    try { if (storage) storage.setItem(WB.KEY, JSON.stringify(typeof p.testBest === 'number' ? { best: p.best, missed: p.missed, testBest: p.testBest } : { best: p.best, missed: p.missed })); } catch (e) { /* storage blocked: carry on */ }
  }
  function clearProgress(storage) {
    try { if (storage) storage.removeItem(WB.KEY); } catch (e) { /* ignore */ }
  }
  function recordRound(p, round) {
    const best = Object.assign({}, p.best);
    if (!round.review) best[round.set.id] = Math.max(best[round.set.id] || 0, firstTryScore(round));
    const missed = new Set(p.missed);
    for (const item of round.items) {
      if (round.firstRight[item.id]) missed.delete(item.id); else missed.add(item.id);
    }
    const out = { best, missed: [...missed] };
    if (typeof p.testBest === 'number') out.testBest = p.testBest;
    return out;
  }
  function reviewGroups(p) {
    const miss = new Set(p.missed);
    const out = [];
    for (const set of allSets()) {
      const items = set.items.filter((i) => miss.has(i.id));
      if (items.length) out.push({ set, items });
    }
    return out;
  }

  /* ---------- the final test: one part per chapter ---------- */
  const TEST_ITEMS = 6;
  function newTest(rand) {
    const r = rand || Math.random;
    const parts = [];
    const chapters = WB.chapters.slice().sort((a, b) => a.ch - b.ch);
    for (const c of chapters) {
      if (!c.sets.length) continue;
      const set = c.sets[Math.floor(r() * c.sets.length)];
      const items = shuffle(set.items, r).slice(0, TEST_ITEMS);
      const part = newRound(set, items, r, false);
      part.ch = c.ch;
      part.chTitle = c.title;
      parts.push(part);
    }
    return { parts, submitted: false, result: null };
  }
  function submitTest(test) {
    if (test.submitted && test.result) return test.result;
    const result = { score: 0, total: 0, chapters: [], wrong: [] };
    for (const part of test.parts) {
      let score = 0;
      for (const item of part.items) {
        const slot = part.slots[item.id];
        const given = slot.word;
        result.total += 1;
        if (given === item.answer) {
          slot.state = 'right';
          part.firstRight[item.id] = true;
          score += 1;
        } else {
          slot.state = 'wrong';
          part.firstRight[item.id] = false;
          result.wrong.push({ item, set: part.set, given, wrongForm: given !== null && !!item.other && given === item.other });
        }
      }
      result.score += score;
      result.chapters.push({ ch: part.ch, title: part.chTitle, score, total: part.items.length });
    }
    test.submitted = true;
    test.result = result;
    return result;
  }
  function recordTest(p, test) {
    const result = submitTest(test);
    const missed = new Set(p.missed);
    for (const part of test.parts) {
      for (const item of part.items) {
        if (part.firstRight[item.id]) missed.delete(item.id); else missed.add(item.id);
      }
    }
    return { best: Object.assign({}, p.best), missed: [...missed], testBest: Math.max(typeof p.testBest === 'number' ? p.testBest : 0, result.score) };
  }

  Object.assign(WB, { newTest, submitTest, recordTest, shuffle, allSets, findSet, findItem, bankOf, newRound, available, place, unplace, allFilled, check, showAnswers, isDone, firstTryScore, loadProgress, saveProgress, clearProgress, recordRound, reviewGroups });
})(globalThis.ENG = globalThis.ENG || {});
