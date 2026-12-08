export type Subtest = 'TWK' | 'TIU' | 'TKP';

export type RegimeYear = '2026' | '2024';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type ExamMode = 'CAT_FULL' | 'DRILLING';

export type FeedbackPolicy = 'END_ONLY' | 'ON_DEMAND_PER_QUESTION';

export type TutorStyle = 'Alfaiz' | 'Sang Tutor' | 'Viracun' | 'BKN Resmi';

export type DifficultyLevel = 'normal' | 'hard' | 'extreme';

export type DifficultyFilter = DifficultyLevel | 'ALL';

export type FiguralShape =
  | 'circle'
  | 'triangle'
  | 'square'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'star'
  | 'arrow'
  | 'cross'
  | 'empty';

export interface FiguralLayer {
  shape: FiguralShape;
  fill?: 'none' | 'solid' | 'striped' | 'blue';
  rotation?: number; // degrees
  scale?: number; // 0.35..1
  count?: number; // 1..4 dots or small shapes
  dotPosition?: 'center' | 'top' | 'right' | 'bottom' | 'left';
}

export interface FiguralCell {
  layers: FiguralLayer[];
  label?: string;
}

export interface FiguralVisual {
  kind: 'matrix3x3' | 'serial' | 'analogy' | 'odd_one_out';
  promptCells: FiguralCell[];
  caption?: string;
}

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
  tkpScore?: number; // 1..5 for TKP
  figural?: FiguralCell;
}

export interface Question {
  id: string;
  subtest: Subtest;
  topic: string;
  prompt: string;
  figuralVisual?: FiguralVisual;
  options: QuestionOption[];
  correctOption?: OptionLetter; // TWK and TIU
  explanation: string;
  tutorTrick: string;
  tutorStyle?: TutorStyle;
  regimeTag?: RegimeYear | 'ALL';
  difficulty?: DifficultyLevel;
}

export interface AnswerRecord {
  selected?: OptionLetter;
  flagged: boolean;
  revealedExplanation?: boolean;
}

export interface ExamSession {
  id: string;
  title: string;
  mode: ExamMode;
  regime: RegimeYear;
  difficulty?: DifficultyFilter;
  feedbackPolicy: FeedbackPolicy;
  createdAt: number;
  endsAt: number;
  durationMinutes: number;
  status: 'in_progress' | 'completed';
  completedAt?: number;
  currentIndex: number;
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  isAiGenerated?: boolean;
  generationProgress?: {
    loaded: number;
    target: number;
    status: 'idle' | 'loading' | 'done' | 'error';
    errorMessage?: string;
  };
}

export interface SubtestScoreSummary {
  subtest: Subtest;
  questionCount: number;
  answeredCount: number;
  correctOrMaxCount: number;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
}

export interface TopicBreakdown {
  subtest: Subtest;
  topic: string;
  totalQuestions: number;
  answeredQuestions: number;
  score: number;
  maxScore: number;
  accuracyPercent: number;
}

export interface ExamResult {
  twk: SubtestScoreSummary;
  tiu: SubtestScoreSummary;
  tkp: SubtestScoreSummary;
  totalScore: number;
  totalMaxScore: number;
  totalPassingGrade: number;
  passedOverall: boolean;
  answeredCount: number;
  unansweredCount: number;
  flaggedCount: number;
  topicBreakdown: TopicBreakdown[];
}

export interface ExamHistoryEntry {
  id: string;
  title: string;
  mode: ExamMode;
  regime: RegimeYear;
  createdAt: number;
  completedAt: number;
  durationUsedSeconds: number;
  durationMinutes: number;
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  result: ExamResult;
}
