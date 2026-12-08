import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDrillingQuestions,
  buildFullCatQuestions,
  FULL_QUESTION_BANK,
  getCatPoolStats,
  getDrillPoolStats,
} from './questionBank';
import {
  generateProceduralTiuQuestions,
  PROCEDURAL_TIU_TOPICS,
} from './tiuProcedural';
import type { DifficultyLevel } from '../types/skd';

test('curated question bank contains 330 unique HOTS questions (110 Normal, 110 Hard, 110 Extreme)', () => {
  assert.equal(FULL_QUESTION_BANK.length, 330);
  assert.equal(FULL_QUESTION_BANK.filter((q) => q.subtest === 'TWK').length, 90);
  assert.equal(FULL_QUESTION_BANK.filter((q) => q.subtest === 'TIU').length, 105);
  assert.equal(FULL_QUESTION_BANK.filter((q) => q.subtest === 'TKP').length, 135);

  const levels: DifficultyLevel[] = ['normal', 'hard', 'extreme'];
  const allCatIds: string[] = [];

  for (const level of levels) {
    const levelPool = FULL_QUESTION_BANK.filter((q) => q.difficulty === level);
    assert.equal(levelPool.length, 110, `Difficulty ${level} must have 110 questions`);
    assert.equal(levelPool.filter((q) => q.subtest === 'TWK').length, 30);
    assert.equal(levelPool.filter((q) => q.subtest === 'TIU').length, 35);
    assert.equal(levelPool.filter((q) => q.subtest === 'TKP').length, 45);

    const cat = buildFullCatQuestions(false, allCatIds, level);
    assert.equal(cat.length, 110);
    assert.ok(cat.every((q) => q.difficulty === level));
    for (const q of cat) {
      assert.equal(allCatIds.includes(q.id), false, `Overlap across levels on ${q.id}`);
      allCatIds.push(q.id);
    }
  }

  assert.equal(new Set(allCatIds).size, 330);

  const statsAll = getCatPoolStats(allCatIds.slice(0, 110), 'ALL');
  assert.equal(statsAll.totalCuratedAll, 330);
  assert.equal(statsAll.unseenInDifficulty, 220);
});

test('every curated question has unique id, difficulty, 5 distinct options A-E, and valid key or TKP 1-5 weights', () => {
  const seenIds = new Set<string>();
  const expectedLetters = ['A', 'B', 'C', 'D', 'E'];

  for (const q of FULL_QUESTION_BANK) {
    assert.equal(seenIds.has(q.id), false, `Duplicate ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(
      q.difficulty === 'normal' || q.difficulty === 'hard' || q.difficulty === 'extreme',
      `Question ${q.id} missing valid difficulty`
    );
    assert.equal(q.options.length, 5, `Question ${q.id} must have 5 options`);
    assert.deepEqual(
      q.options.map((o) => o.letter),
      expectedLetters,
      `Question ${q.id} options must be A..E`
    );
    const optTexts = new Set(q.options.map((o) => o.text));
    assert.equal(optTexts.size, 5, `Question ${q.id} has duplicate option text`);

    if (q.subtest === 'TKP') {
      const weights = q.options.map((o) => o.tkpScore).sort((a, b) => (a ?? 0) - (b ?? 0));
      assert.deepEqual(weights, [1, 2, 3, 4, 5], `TKP ${q.id} must use exact weights 1..5`);
    } else {
      assert.ok(
        q.correctOption && expectedLetters.includes(q.correctOption),
        `Question ${q.id} missing valid correctOption`
      );
    }
  }
});

test('buildDrillingQuestions honors difficulty filter and uses procedural TIU before repeating seen items', () => {
  const seenTwkExtreme: string[] = [];
  for (let round = 0; round < 3; round++) {
    const batch = buildDrillingQuestions('TWK', 'ALL', 10, seenTwkExtreme, 'extreme');
    assert.equal(batch.length, 10);
    assert.ok(batch.every((q) => q.subtest === 'TWK' && q.difficulty === 'extreme'));
    for (const q of batch) {
      assert.equal(seenTwkExtreme.includes(q.id), false, `Unexpected repeat ${q.id}`);
      seenTwkExtreme.push(q.id);
    }
  }
  assert.equal(new Set(seenTwkExtreme).size, 30);

  const statsAfter = getDrillPoolStats('TWK', 'ALL', seenTwkExtreme, 'extreme');
  assert.equal(statsAfter.totalInPool, 30);
  assert.equal(statsAfter.unseenInPool, 0);

  // Exhaust all 35 normal TIU curated items, then drill 10 more normal TIU -> must supply procedural items instead of repeating!
  const normalTiuIds = FULL_QUESTION_BANK.filter(
    (q) => q.subtest === 'TIU' && q.difficulty === 'normal'
  ).map((q) => q.id);
  assert.equal(normalTiuIds.length, 35);

  const freshBatch = buildDrillingQuestions('TIU', 'ALL', 10, normalTiuIds, 'normal');
  assert.equal(freshBatch.length, 10);
  assert.ok(freshBatch.every((q) => q.difficulty === 'normal'));
  assert.ok(freshBatch.every((q) => !normalTiuIds.includes(q.id)));
  assert.ok(freshBatch.every((q) => q.id.startsWith('proc-tiu-normal-')));
});

test('procedural TIU generator produces valid unique questions across all 3 levels and 6 topics', () => {
  const levels: DifficultyLevel[] = ['normal', 'hard', 'extreme'];
  const expectedLetters = ['A', 'B', 'C', 'D', 'E'];

  for (const level of levels) {
    for (const topic of PROCEDURAL_TIU_TOPICS) {
      const batch = generateProceduralTiuQuestions({
        count: 6,
        topic,
        difficulty: level,
        seed: 123456,
      });
      assert.equal(batch.length, 6, `Failed count for ${level} / ${topic}`);
      const ids = new Set(batch.map((q) => q.id));
      assert.equal(ids.size, 6, `Duplicate IDs in ${level} / ${topic}`);

      for (const q of batch) {
        assert.equal(q.subtest, 'TIU');
        assert.equal(q.topic, topic);
        assert.equal(q.difficulty, level);
        assert.deepEqual(
          q.options.map((o) => o.letter),
          expectedLetters
        );
        assert.equal(new Set(q.options.map((o) => o.text)).size, 5, `Duplicate option in ${q.id}`);
        assert.ok(q.correctOption && expectedLetters.includes(q.correctOption));

        if (topic === 'Figural Serial' || topic === 'Penalaran Matriks') {
          assert.ok(q.figuralVisual, `Missing figuralVisual on ${q.id}`);
          assert.ok(q.options.every((o) => Boolean(o.figural)), `Missing option figural on ${q.id}`);
        }
      }
    }
  }
});
