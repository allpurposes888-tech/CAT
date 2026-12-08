import type {
  AnswerRecord,
  ExamHistoryEntry,
  ExamResult,
  OptionLetter,
  Question,
  Subtest,
  SubtestScoreSummary,
  TopicBreakdown,
} from '../types/skd';

export const PASSING_GRADE = {
  TWK: 65,
  TIU: 80,
  TKP: 166,
  TOTAL_MIN: 311,
  MAX: {
    TWK: 150,
    TIU: 175,
    TKP: 225,
    TOTAL: 550,
  },
} as const;

export const FULL_CAT_COUNTS: Record<Subtest, number> = {
  TWK: 30,
  TIU: 35,
  TKP: 45,
};

export const FULL_CAT_DURATION_MINUTES = 100;

export function scoreQuestion(
  question: Question,
  selected?: OptionLetter
): { points: number; maxPoints: number; isOptimal: boolean } {
  const maxPoints = 5;
  if (!selected) {
    return { points: 0, maxPoints, isOptimal: false };
  }

  if (question.subtest === 'TKP') {
    const matched = question.options.find((opt) => opt.letter === selected);
    const points = matched?.tkpScore ?? 0;
    return {
      points,
      maxPoints,
      isOptimal: points === 5,
    };
  }

  const isCorrect = question.correctOption === selected;
  return {
    points: isCorrect ? 5 : 0,
    maxPoints,
    isOptimal: isCorrect,
  };
}

function getTargetPassingGrade(subtest: Subtest, questionCount: number, isFullCat: boolean): number {
  if (questionCount === 0) return 0;
  if (isFullCat) {
    return PASSING_GRADE[subtest];
  }
  const ratio = questionCount / FULL_CAT_COUNTS[subtest];
  return Math.ceil(PASSING_GRADE[subtest] * ratio);
}

export function calculateExamResult(
  questions: Question[],
  answers: Record<string, AnswerRecord>,
  isFullCat: boolean
): ExamResult {
  const buckets: Record<
    Subtest,
    {
      count: number;
      answered: number;
      optimal: number;
      score: number;
      maxScore: number;
    }
  > = {
    TWK: { count: 0, answered: 0, optimal: 0, score: 0, maxScore: 0 },
    TIU: { count: 0, answered: 0, optimal: 0, score: 0, maxScore: 0 },
    TKP: { count: 0, answered: 0, optimal: 0, score: 0, maxScore: 0 },
  };

  const topicMap = new Map<
    string,
    {
      subtest: Subtest;
      topic: string;
      totalQuestions: number;
      answeredQuestions: number;
      score: number;
      maxScore: number;
    }
  >();

  let flaggedCount = 0;
  let answeredCount = 0;

  for (const question of questions) {
    const record = answers[question.id];
    const selected = record?.selected;
    if (record?.flagged) flaggedCount += 1;
    if (selected) answeredCount += 1;

    const { points, maxPoints, isOptimal } = scoreQuestion(question, selected);

    const bucket = buckets[question.subtest];
    bucket.count += 1;
    if (selected) bucket.answered += 1;
    if (isOptimal) bucket.optimal += 1;
    bucket.score += points;
    bucket.maxScore += maxPoints;

    const topicKey = `${question.subtest}::${question.topic}`;
    const existing = topicMap.get(topicKey) ?? {
      subtest: question.subtest,
      topic: question.topic,
      totalQuestions: 0,
      answeredQuestions: 0,
      score: 0,
      maxScore: 0,
    };
    existing.totalQuestions += 1;
    if (selected) existing.answeredQuestions += 1;
    existing.score += points;
    existing.maxScore += maxPoints;
    topicMap.set(topicKey, existing);
  }

  const buildSummary = (subtest: Subtest): SubtestScoreSummary => {
    const b = buckets[subtest];
    const passingGrade = getTargetPassingGrade(subtest, b.count, isFullCat);
    const passed = b.count === 0 ? true : b.score >= passingGrade;
    return {
      subtest,
      questionCount: b.count,
      answeredCount: b.answered,
      correctOrMaxCount: b.optimal,
      score: b.score,
      maxScore: b.maxScore,
      passingGrade,
      passed,
    };
  };

  const twk = buildSummary('TWK');
  const tiu = buildSummary('TIU');
  const tkp = buildSummary('TKP');

  const totalScore = twk.score + tiu.score + tkp.score;
  const totalMaxScore = twk.maxScore + tiu.maxScore + tkp.maxScore;
  const totalPassingGrade = isFullCat
    ? PASSING_GRADE.TOTAL_MIN
    : twk.passingGrade + tiu.passingGrade + tkp.passingGrade;

  const passedOverall =
    twk.passed && tiu.passed && tkp.passed && totalScore >= totalPassingGrade;

  const topicBreakdown: TopicBreakdown[] = Array.from(topicMap.values())
    .map((item) => ({
      ...item,
      accuracyPercent:
        item.maxScore > 0 ? Math.round((item.score / item.maxScore) * 100) : 0,
    }))
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  return {
    twk,
    tiu,
    tkp,
    totalScore,
    totalMaxScore,
    totalPassingGrade,
    passedOverall,
    answeredCount,
    unansweredCount: Math.max(0, questions.length - answeredCount),
    flaggedCount,
    topicBreakdown,
  };
}

export function computeRemainingSeconds(endsAt: number, nowMs: number = Date.now()): number {
  return Math.max(0, Math.ceil((endsAt - nowMs) / 1000));
}

export function formatRemainingTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

export function formatDurationUsed(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} dtk`;
  return `${mins} mnt ${secs} dtk`;
}

export function validateBackupPayload(raw: unknown): ExamHistoryEntry[] | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = Array.isArray(raw)
    ? raw
    : (raw as { history?: unknown }).history;
  if (!Array.isArray(candidate)) return null;

  const valid: ExamHistoryEntry[] = [];
  for (const item of candidate) {
    if (!item || typeof item !== 'object') continue;
    const entry = item as Partial<ExamHistoryEntry>;
    if (
      typeof entry.id === 'string' &&
      typeof entry.title === 'string' &&
      typeof entry.completedAt === 'number' &&
      Array.isArray(entry.questions) &&
      entry.answers &&
      typeof entry.answers === 'object' &&
      entry.result &&
      typeof entry.result.totalScore === 'number'
    ) {
      valid.push(entry as ExamHistoryEntry);
    }
  }
  return valid.length > 0 || candidate.length === 0 ? valid : null;
}
