import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateExamResult,
  computeRemainingSeconds,
  formatRemainingTime,
  PASSING_GRADE,
  scoreQuestion,
  validateBackupPayload,
} from './skdScoring';
import type { AnswerRecord, Question } from '../types/skd';

const sampleTwk: Question = {
  id: 'twk-1',
  subtest: 'TWK',
  topic: 'Nasionalisme',
  prompt: 'Contoh soal TWK',
  options: [
    { letter: 'A', text: 'Opsi A' },
    { letter: 'B', text: 'Opsi B' },
    { letter: 'C', text: 'Opsi C' },
    { letter: 'D', text: 'Opsi D' },
    { letter: 'E', text: 'Opsi E' },
  ],
  correctOption: 'B',
  explanation: 'Pembahasan',
  tutorTrick: 'Trik',
};

const sampleTkp: Question = {
  id: 'tkp-1',
  subtest: 'TKP',
  topic: 'Pelayanan Publik',
  prompt: 'Contoh soal TKP',
  options: [
    { letter: 'A', text: 'Opsi A', tkpScore: 2 },
    { letter: 'B', text: 'Opsi B', tkpScore: 5 },
    { letter: 'C', text: 'Opsi C', tkpScore: 4 },
    { letter: 'D', text: 'Opsi D', tkpScore: 1 },
    { letter: 'E', text: 'Opsi E', tkpScore: 3 },
  ],
  explanation: 'Pembahasan TKP',
  tutorTrick: 'Trik TKP',
};

test('scoreQuestion scores TWK/TIU +5 for correct and 0 for wrong or empty', () => {
  assert.deepEqual(scoreQuestion(sampleTwk, 'B'), { points: 5, maxPoints: 5, isOptimal: true });
  assert.deepEqual(scoreQuestion(sampleTwk, 'A'), { points: 0, maxPoints: 5, isOptimal: false });
  assert.deepEqual(scoreQuestion(sampleTwk, undefined), { points: 0, maxPoints: 5, isOptimal: false });
});

test('scoreQuestion scores TKP 1-5 according to option weights', () => {
  assert.deepEqual(scoreQuestion(sampleTkp, 'B'), { points: 5, maxPoints: 5, isOptimal: true });
  assert.deepEqual(scoreQuestion(sampleTkp, 'C'), { points: 4, maxPoints: 5, isOptimal: false });
  assert.deepEqual(scoreQuestion(sampleTkp, 'D'), { points: 1, maxPoints: 5, isOptimal: false });
  assert.deepEqual(scoreQuestion(sampleTkp, undefined), { points: 0, maxPoints: 5, isOptimal: false });
});

test('calculateExamResult evaluates full 110-question passing grade accurately', () => {
  const questions: Question[] = [];
  const answers: Record<string, AnswerRecord> = {};

  for (let i = 0; i < 30; i++) {
    const q: Question = { ...sampleTwk, id: `twk-${i}` };
    questions.push(q);
    // 13 correct * 5 = 65 (exact TWK passing grade)
    answers[q.id] = { selected: i < 13 ? 'B' : 'A', flagged: false };
  }
  for (let i = 0; i < 35; i++) {
    const q: Question = { ...sampleTwk, id: `tiu-${i}`, subtest: 'TIU', topic: 'Silogisme' };
    questions.push(q);
    // 16 correct * 5 = 80 (exact TIU passing grade)
    answers[q.id] = { selected: i < 16 ? 'B' : 'C', flagged: i === 0 };
  }
  for (let i = 0; i < 45; i++) {
    const q: Question = { ...sampleTkp, id: `tkp-${i}` };
    questions.push(q);
    // 30 * 5 + 15 * 2 = 180 (>= 166 passing grade)
    answers[q.id] = { selected: i < 30 ? 'B' : 'A', flagged: false };
  }

  const result = calculateExamResult(questions, answers, true);
  assert.equal(result.twk.score, PASSING_GRADE.TWK);
  assert.equal(result.tiu.score, PASSING_GRADE.TIU);
  assert.equal(result.tkp.score, 180);
  assert.equal(result.totalScore, 325);
  assert.equal(result.passedOverall, true);
  assert.equal(result.flaggedCount, 1);
  assert.equal(result.answeredCount, 110);
});

test('calculateExamResult fails overall when one subtest is below passing grade even if total >= 311', () => {
  const questions: Question[] = [];
  const answers: Record<string, AnswerRecord> = {};

  for (let i = 0; i < 30; i++) {
    const q: Question = { ...sampleTwk, id: `twk-${i}` };
    questions.push(q);
    // 12 correct = 60 (< 65 TWK passing grade)
    answers[q.id] = { selected: i < 12 ? 'B' : 'A', flagged: false };
  }
  for (let i = 0; i < 35; i++) {
    const q: Question = { ...sampleTwk, id: `tiu-${i}`, subtest: 'TIU', topic: 'Deret' };
    questions.push(q);
    answers[q.id] = { selected: 'B', flagged: false }; // 175
  }
  for (let i = 0; i < 45; i++) {
    const q: Question = { ...sampleTkp, id: `tkp-${i}` };
    questions.push(q);
    answers[q.id] = { selected: 'B', flagged: false }; // 225
  }

  const result = calculateExamResult(questions, answers, true);
  assert.equal(result.totalScore, 460);
  assert.equal(result.twk.passed, false);
  assert.equal(result.passedOverall, false);
});

test('timer helpers format HH:MM:SS and clamp remaining seconds at zero', () => {
  assert.equal(computeRemainingSeconds(10_000, 4_500), 6);
  assert.equal(computeRemainingSeconds(4_000, 10_000), 0);
  assert.equal(formatRemainingTime(6000), '01:40:00');
  assert.equal(formatRemainingTime(125), '02:05');
});

test('validateBackupPayload rejects malformed JSON and accepts valid history envelope', () => {
  assert.equal(validateBackupPayload(null), null);
  assert.equal(validateBackupPayload({ foo: 'bar' }), null);

  const valid = validateBackupPayload({
    history: [
      {
        id: 'h1',
        title: 'Tryout 1',
        mode: 'CAT_FULL',
        regime: '2026',
        createdAt: 1000,
        completedAt: 2000,
        durationUsedSeconds: 1000,
        durationMinutes: 100,
        questions: [],
        answers: {},
        result: { totalScore: 350 },
      },
    ],
  });
  assert.equal(valid?.length, 1);
});
