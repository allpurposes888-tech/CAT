import { TIU_BANK } from './tiuBank';
import {
  generateProceduralTiuQuestions,
  PROCEDURAL_TIU_TOPICS,
} from './tiuProcedural';
import { TKP_BANK } from './tkpBank';
import { TWK_BANK } from './twkBank';
import type { DifficultyFilter, DifficultyLevel, Question, Subtest } from '../types/skd';

export const FULL_QUESTION_BANK: Question[] = [
  ...TWK_BANK,
  ...TIU_BANK,
  ...TKP_BANK,
];

export const TOPICS_BY_SUBTEST: Record<Subtest, string[]> = {
  TWK: Array.from(new Set(TWK_BANK.map((q) => q.topic))),
  TIU: Array.from(new Set(TIU_BANK.map((q) => q.topic))),
  TKP: Array.from(new Set(TKP_BANK.map((q) => q.topic))),
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function matchesDifficulty(q: Question, difficulty: DifficultyFilter): boolean {
  if (difficulty === 'ALL') return true;
  return (q.difficulty ?? 'normal') === difficulty;
}

function resolveProceduralDifficulty(difficulty: DifficultyFilter): DifficultyLevel {
  return difficulty === 'ALL' ? 'hard' : difficulty;
}

function pickSubtestQuestions(
  bank: Question[],
  count: number,
  seenSet: Set<string>,
  shuffle: boolean,
  difficulty: DifficultyFilter,
  allowProceduralTiu = false
): Question[] {
  const filtered = bank.filter((q) => matchesDifficulty(q, difficulty));
  const unseen = filtered.filter((q) => !seenSet.has(q.id));
  const seen = filtered.filter((q) => seenSet.has(q.id));
  const orderedUnseen = shuffle ? shuffleArray(unseen) : unseen;

  if (orderedUnseen.length >= count) {
    return orderedUnseen.slice(0, count);
  }

  const picked: Question[] = [...orderedUnseen];
  const pickedIds = new Set(picked.map((q) => q.id));

  if (allowProceduralTiu && picked.length < count) {
    const needed = count - picked.length;
    const exclude = new Set<string>([...seenSet, ...pickedIds]);
    const proc = generateProceduralTiuQuestions({
      count: needed,
      topic: 'ALL',
      difficulty: resolveProceduralDifficulty(difficulty),
      excludeIds: exclude,
    });
    for (const q of proc) {
      if (picked.length >= count) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  const orderedSeen = shuffle ? shuffleArray(seen) : seen;
  for (const q of orderedSeen) {
    if (picked.length >= count) break;
    if (!pickedIds.has(q.id)) {
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  return picked;
}

export interface DrillPoolStats {
  totalInPool: number;
  unseenInPool: number;
  seenInPool: number;
  supportsProceduralTiu: boolean;
}

export function getDrillPoolStats(
  subtest: Subtest,
  topic: string | 'ALL',
  seenIds: string[] = [],
  difficulty: DifficultyFilter = 'ALL'
): DrillPoolStats {
  const seenSet = new Set(seenIds);
  const pool = FULL_QUESTION_BANK.filter((q) => {
    if (q.subtest !== subtest) return false;
    if (topic !== 'ALL' && q.topic !== topic) return false;
    if (!matchesDifficulty(q, difficulty)) return false;
    return true;
  });
  const unseenInPool = pool.filter((q) => !seenSet.has(q.id)).length;
  const supportsProceduralTiu =
    subtest === 'TIU' &&
    (topic === 'ALL' || (PROCEDURAL_TIU_TOPICS as readonly string[]).includes(topic));

  return {
    totalInPool: pool.length,
    unseenInPool,
    seenInPool: pool.length - unseenInPool,
    supportsProceduralTiu,
  };
}

export function getCatPoolStats(
  seenIds: string[] = [],
  difficulty: DifficultyFilter = 'normal'
): {
  totalCuratedAll: number;
  totalInDifficulty: number;
  unseenInDifficulty: number;
} {
  const seenSet = new Set(seenIds);
  const inDiff = FULL_QUESTION_BANK.filter((q) => matchesDifficulty(q, difficulty));
  const unseen = inDiff.filter((q) => !seenSet.has(q.id)).length;
  return {
    totalCuratedAll: FULL_QUESTION_BANK.length,
    totalInDifficulty: inDiff.length,
    unseenInDifficulty: unseen,
  };
}

export function buildFullCatQuestions(
  shuffleWithinSubtest: boolean = false,
  seenIds: string[] = [],
  difficulty: DifficultyFilter = 'normal'
): Question[] {
  const seenSet = new Set(seenIds);
  return [
    ...pickSubtestQuestions(TWK_BANK, 30, seenSet, shuffleWithinSubtest, difficulty, false),
    ...pickSubtestQuestions(TIU_BANK, 35, seenSet, shuffleWithinSubtest, difficulty, true),
    ...pickSubtestQuestions(TKP_BANK, 45, seenSet, shuffleWithinSubtest, difficulty, false),
  ];
}

export function buildDrillingQuestions(
  subtest: Subtest,
  topic: string | 'ALL',
  count: number,
  seenIds: string[] = [],
  difficulty: DifficultyFilter = 'normal'
): Question[] {
  const seenSet = new Set(seenIds);
  const topicPool = FULL_QUESTION_BANK.filter((q) => {
    if (q.subtest !== subtest) return false;
    if (topic !== 'ALL' && q.topic !== topic) return false;
    if (!matchesDifficulty(q, difficulty)) return false;
    return true;
  });

  const unseenTopic = shuffleArray(topicPool.filter((q) => !seenSet.has(q.id)));
  if (unseenTopic.length >= count) {
    return unseenTopic.slice(0, count);
  }

  const picked: Question[] = [...unseenTopic];
  const pickedIds = new Set(picked.map((q) => q.id));

  // If TIU unseen curated runs out on a supported procedural topic (or ALL), generate fresh dynamic variants before repeating seen questions
  if (
    subtest === 'TIU' &&
    picked.length < count &&
    (topic === 'ALL' || (PROCEDURAL_TIU_TOPICS as readonly string[]).includes(topic))
  ) {
    const exclude = new Set<string>([...seenSet, ...pickedIds]);
    const proc = generateProceduralTiuQuestions({
      count: count - picked.length,
      topic,
      difficulty: resolveProceduralDifficulty(difficulty),
      excludeIds: exclude,
    });
    for (const q of proc) {
      if (picked.length >= count) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  // Fallback 1: seen questions matching exact topic & difficulty
  if (picked.length < count) {
    const seenTopic = shuffleArray(
      topicPool.filter((q) => seenSet.has(q.id) && !pickedIds.has(q.id))
    );
    for (const q of seenTopic) {
      if (picked.length >= count) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  // Fallback 2: other questions in the same subtest & difficulty
  if (picked.length < count) {
    const otherUnseen = shuffleArray(
      FULL_QUESTION_BANK.filter(
        (q) =>
          q.subtest === subtest &&
          matchesDifficulty(q, difficulty) &&
          !pickedIds.has(q.id) &&
          !seenSet.has(q.id)
      )
    );
    const otherSeen = shuffleArray(
      FULL_QUESTION_BANK.filter(
        (q) =>
          q.subtest === subtest &&
          matchesDifficulty(q, difficulty) &&
          !pickedIds.has(q.id) &&
          seenSet.has(q.id)
      )
    );
    for (const q of [...otherUnseen, ...otherSeen]) {
      if (picked.length >= count) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  // Fallback 3: if still short (e.g., high count on narrow topic), fill from same subtest any difficulty
  if (picked.length < count) {
    const anyDiffUnseen = shuffleArray(
      FULL_QUESTION_BANK.filter(
        (q) => q.subtest === subtest && !pickedIds.has(q.id) && !seenSet.has(q.id)
      )
    );
    const anyDiffSeen = shuffleArray(
      FULL_QUESTION_BANK.filter(
        (q) => q.subtest === subtest && !pickedIds.has(q.id) && seenSet.has(q.id)
      )
    );
    for (const q of [...anyDiffUnseen, ...anyDiffSeen]) {
      if (picked.length >= count) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  return picked;
}
