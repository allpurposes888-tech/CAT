import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  History,
  Home,
  Loader2,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { DrillingSetupView } from './components/DrillingSetupView';
import { ExamSessionView } from './components/ExamSessionView';
import { HistoryView } from './components/HistoryView';
import { PWAInstallModal } from './components/PWAInstallModal';
import { ResultReviewView } from './components/ResultReviewView';
import { buildDrillingQuestions, buildFullCatQuestions } from './data/questionBank';
import { usePWAInstall } from './hooks/usePWAInstall';
import type {
  DifficultyFilter,
  ExamHistoryEntry,
  ExamSession,
  FeedbackPolicy,
  OptionLetter,
  Question,
  RegimeYear,
  Subtest,
} from './types/skd';
import {
  calculateExamResult,
  FULL_CAT_DURATION_MINUTES,
} from './utils/skdScoring';
import {
  clearSeenQuestionIds,
  loadActiveSession,
  loadExamHistory,
  loadSeenQuestionIds,
  saveActiveSession,
  saveExamHistory,
  saveSeenQuestionIds,
} from './utils/storage';

type AppView = 'dashboard' | 'drilling' | 'exam' | 'result' | 'history';

function formatDifficultyLabel(difficulty: DifficultyFilter): string {
  switch (difficulty) {
    case 'normal':
      return 'Normal (Al Faiz)';
    case 'hard':
      return 'Hard';
    case 'extreme':
      return 'Extreme';
    default:
      return 'Campuran';
  }
}

async function fetchAiBatch(params: {
  subtest: Subtest;
  topic?: string;
  count: number;
  regime: RegimeYear;
  difficulty?: DifficultyFilter;
}): Promise<Question[]> {
  const res = await fetch('/api/questions/generate-batch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      difficulty: params.difficulty === 'ALL' ? 'hard' : params.difficulty ?? 'normal',
    }),
  });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Layanan AI Tutor belum aktif di hosting ini (atau GEMINI_API_KEY belum dipasang). Silakan gunakan Paket Instan 110 Soal.'
    );
  }
  const data = (await res.json()) as { questions?: Question[]; error?: string };
  if (!res.ok || !Array.isArray(data.questions)) {
    throw new Error(data.error || 'Gagal memuat soal dari server AI.');
  }
  return data.questions;
}

export default function App() {
  const [view, setView] = useState<AppView>('dashboard');
  const [activeSession, setActiveSession] = useState<ExamSession | null>(() =>
    loadActiveSession()
  );
  const [history, setHistory] = useState<ExamHistoryEntry[]>(() => loadExamHistory());
  const [seenQuestionIds, setSeenQuestionIds] = useState<string[]>(() => {
    const stored = loadSeenQuestionIds();
    const initialHistory = loadExamHistory();
    const initialActive = loadActiveSession();
    const combined = new Set<string>(stored);
    for (const entry of initialHistory) {
      for (const q of entry.questions) combined.add(q.id);
    }
    if (initialActive) {
      for (const q of initialActive.questions) combined.add(q.id);
    }
    return Array.from(combined);
  });
  const [selectedResult, setSelectedResult] = useState<ExamHistoryEntry | null>(null);
  const [drillingPreset, setDrillingPreset] = useState<{
    subtest: Subtest;
    topic: string;
  }>({ subtest: 'TIU', topic: 'ALL' });
  const [loadingOverlay, setLoadingOverlay] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [pwaModalOpen, setPwaModalOpen] = useState(false);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const aiAbortRef = useRef<boolean>(false);

  const markQuestionsSeen = useCallback((questions: Question[]) => {
    if (questions.length === 0) return;
    setSeenQuestionIds((prev) => {
      const next = Array.from(new Set([...prev, ...questions.map((q) => q.id)]));
      return next;
    });
  }, []);

  const handleResetSeenQuestions = useCallback(() => {
    clearSeenQuestionIds();
    setSeenQuestionIds([]);
  }, []);

  // Sync activeSession, history, and seenQuestionIds to localStorage
  useEffect(() => {
    saveActiveSession(activeSession);
  }, [activeSession]);

  useEffect(() => {
    saveExamHistory(history);
  }, [history]);

  useEffect(() => {
    saveSeenQuestionIds(seenQuestionIds);
  }, [seenQuestionIds]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  // Support ?autostart=1 query param for instant testing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && !activeSession) {
      const questions = buildFullCatQuestions(false);
      const now = Date.now();
      const session: ExamSession = {
        id: `cat-${now}`,
        title: 'Simulasi CAT SKD 110 Soal (Acuan 2026)',
        mode: 'CAT_FULL',
        regime: '2026',
        feedbackPolicy: 'END_ONLY',
        createdAt: now,
        endsAt: now + FULL_CAT_DURATION_MINUTES * 60 * 1000,
        durationMinutes: FULL_CAT_DURATION_MINUTES,
        status: 'in_progress',
        currentIndex: 0,
        questions,
        answers: {},
      };
      setActiveSession(session);
      setView('exam');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStartFullCat = async ({
    regime,
    useAi,
    shuffle,
    difficulty = 'normal',
  }: {
    regime: RegimeYear;
    useAi: boolean;
    shuffle: boolean;
    difficulty?: DifficultyFilter;
  }) => {
    setErrorBanner(null);
    aiAbortRef.current = false;
    const diffLabel = formatDifficultyLabel(difficulty);

    if (!useAi) {
      const questions = buildFullCatQuestions(shuffle, seenQuestionIds, difficulty);
      markQuestionsSeen(questions);
      const now = Date.now();
      const session: ExamSession = {
        id: `cat-${now}`,
        title: `Simulasi CAT SKD 110 Soal (${diffLabel} · Acuan ${regime})`,
        mode: 'CAT_FULL',
        regime,
        difficulty,
        feedbackPolicy: 'END_ONLY',
        createdAt: now,
        endsAt: now + FULL_CAT_DURATION_MINUTES * 60 * 1000,
        durationMinutes: FULL_CAT_DURATION_MINUTES,
        status: 'in_progress',
        currentIndex: 0,
        questions,
        answers: {},
      };
      setActiveSession(session);
      setView('exam');
      return;
    }

    // Staged AI generation: fetch first 15 TWK questions immediately so user starts fast,
    // then hydrate remaining batches (TWK 15, TIU 15+15+5, TKP 15+15+15) in background!
    try {
      setLoadingOverlay(`Menyiapkan paket awal 15 soal TWK (${diffLabel}) dengan AI Tutor...`);
      const firstBatch = await fetchAiBatch({ subtest: 'TWK', count: 15, regime, difficulty });
      const now = Date.now();
      const initialSession: ExamSession = {
        id: `cat-ai-${now}`,
        title: `Tryout CAT AI Tutor 110 Soal (${diffLabel} · Acuan ${regime})`,
        mode: 'CAT_FULL',
        regime,
        difficulty,
        feedbackPolicy: 'END_ONLY',
        createdAt: now,
        endsAt: now + FULL_CAT_DURATION_MINUTES * 60 * 1000,
        durationMinutes: FULL_CAT_DURATION_MINUTES,
        status: 'in_progress',
        currentIndex: 0,
        questions: firstBatch,
        answers: {},
        isAiGenerated: true,
        generationProgress: {
          loaded: firstBatch.length,
          target: 110,
          status: 'loading',
        },
      };
      setActiveSession(initialSession);
      setLoadingOverlay(null);
      setView('exam');

      // Background staged batches
      const batchPlan: Array<{ subtest: Subtest; count: number }> = [
        { subtest: 'TWK', count: 15 },
        { subtest: 'TIU', count: 15 },
        { subtest: 'TIU', count: 15 },
        { subtest: 'TIU', count: 5 },
        { subtest: 'TKP', count: 15 },
        { subtest: 'TKP', count: 15 },
        { subtest: 'TKP', count: 15 },
      ];

      for (const step of batchPlan) {
        if (aiAbortRef.current) break;
        try {
          const batch = await fetchAiBatch({
            subtest: step.subtest,
            count: step.count,
            regime,
            difficulty,
          });
          setActiveSession((prev) => {
            if (!prev || prev.id !== initialSession.id || prev.status !== 'in_progress') {
              return prev;
            }
            const nextQuestions = [...prev.questions, ...batch];
            const done = nextQuestions.length >= 110;
            return {
              ...prev,
              questions: nextQuestions,
              generationProgress: {
                loaded: nextQuestions.length,
                target: 110,
                status: done ? 'done' : 'loading',
              },
            };
          });
        } catch {
          // Graceful curated fallback for remaining slots if rate-limited mid-way
          const fallback = buildDrillingQuestions(
            step.subtest,
            'ALL',
            step.count,
            [],
            difficulty
          ).map((q, i) => ({ ...q, id: `${q.id}-fb-${Date.now()}-${i}` }));
          setActiveSession((prev) => {
            if (!prev || prev.id !== initialSession.id || prev.status !== 'in_progress') {
              return prev;
            }
            const nextQuestions = [...prev.questions, ...fallback];
            return {
              ...prev,
              questions: nextQuestions,
              generationProgress: {
                loaded: nextQuestions.length,
                target: 110,
                status: nextQuestions.length >= 110 ? 'done' : 'loading',
              },
            };
          });
        }
      }
    } catch (err) {
      setLoadingOverlay(null);
      setErrorBanner(
        err instanceof Error
          ? err.message
          : 'Gagal menghubungi AI Tutor. Kamu tetap bisa memakai Paket Instan 110 Soal.'
      );
    }
  };

  const handleStartDrilling = async (config: {
    subtest: Subtest;
    topic: string;
    count: number;
    regime: RegimeYear;
    feedbackPolicy: FeedbackPolicy;
    useAi: boolean;
    difficulty: DifficultyFilter;
  }) => {
    setErrorBanner(null);
    aiAbortRef.current = true;
    const diffLabel = formatDifficultyLabel(config.difficulty);

    let questions: Question[];
    if (config.useAi) {
      try {
        setLoadingOverlay(
          `Menyusun ${config.count} soal drilling ${config.subtest} (${diffLabel}) bersama AI Tutor...`
        );
        questions = await fetchAiBatch({
          subtest: config.subtest,
          topic: config.topic,
          count: config.count,
          regime: config.regime,
          difficulty: config.difficulty,
        });
        setLoadingOverlay(null);
      } catch (err) {
        setLoadingOverlay(null);
        setErrorBanner(
          err instanceof Error
            ? err.message
            : 'Gagal memuat soal AI Tutor. Silakan coba lagi atau gunakan Bank Soal Terkurasi.'
        );
        return;
      }
    } else {
      questions = buildDrillingQuestions(
        config.subtest,
        config.topic,
        config.count,
        seenQuestionIds,
        config.difficulty
      );
      markQuestionsSeen(questions);
    }

    const durationMinutes = Math.max(5, Math.round(config.count * (100 / 110)));
    const now = Date.now();
    const topicLabel = config.topic === 'ALL' ? 'Semua Materi' : config.topic;

    const session: ExamSession = {
      id: `drill-${now}`,
      title: `Drilling ${config.subtest} · ${topicLabel} (${diffLabel} · ${questions.length} Soal)`,
      mode: 'DRILLING',
      regime: config.regime,
      difficulty: config.difficulty,
      feedbackPolicy: config.feedbackPolicy,
      createdAt: now,
      endsAt: now + durationMinutes * 60 * 1000,
      durationMinutes,
      status: 'in_progress',
      currentIndex: 0,
      questions,
      answers: {},
      isAiGenerated: config.useAi,
    };
    setActiveSession(session);
    setView('exam');
  };

  const handleSelectAnswer = useCallback((questionId: string, letter: OptionLetter) => {
    setActiveSession((prev) => {
      if (!prev || prev.status !== 'in_progress') return prev;
      const existing = prev.answers[questionId] ?? { flagged: false };
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            ...existing,
            selected: letter,
          },
        },
      };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: string) => {
    setActiveSession((prev) => {
      if (!prev || prev.status !== 'in_progress') return prev;
      const existing = prev.answers[questionId] ?? { flagged: false };
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            ...existing,
            flagged: !existing.flagged,
          },
        },
      };
    });
  }, []);

  const handleRevealQuestionFeedback = useCallback((questionId: string) => {
    setActiveSession((prev) => {
      if (!prev || prev.status !== 'in_progress') return prev;
      const existing = prev.answers[questionId];
      if (!existing?.selected) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            ...existing,
            revealedExplanation: true,
          },
        },
      };
    });
  }, []);

  const handleNavigateIndex = useCallback((index: number) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const safeIndex = Math.max(0, Math.min(prev.questions.length - 1, index));
      return { ...prev, currentIndex: safeIndex };
    });
  }, []);

  const handleFinishExam = useCallback(() => {
    aiAbortRef.current = true;
    setActiveSession((prev) => {
      if (!prev) return null;
      const completedAt = Date.now();
      const durationUsedSeconds = Math.min(
        prev.durationMinutes * 60,
        Math.max(1, Math.round((completedAt - prev.createdAt) / 1000))
      );
      const isFullCat = prev.mode === 'CAT_FULL' && prev.questions.length >= 110;
      const result = calculateExamResult(prev.questions, prev.answers, isFullCat);

      const entry: ExamHistoryEntry = {
        id: prev.id,
        title: prev.title,
        mode: prev.mode,
        regime: prev.regime,
        createdAt: prev.createdAt,
        completedAt,
        durationUsedSeconds,
        durationMinutes: prev.durationMinutes,
        questions: prev.questions,
        answers: prev.answers,
        result,
      };

      setHistory((curr) => [entry, ...curr.filter((item) => item.id !== entry.id)]);
      setSelectedResult(entry);
      setView('result');
      return null;
    });
  }, []);

  const handleImportHistory = (entries: ExamHistoryEntry[]) => {
    setHistory((curr) => {
      const merged = new Map<string, ExamHistoryEntry>();
      for (const item of curr) merged.set(item.id, item);
      for (const item of entries) merged.set(item.id, item);
      return Array.from(merged.values()).sort((a, b) => b.completedAt - a.completedAt);
    });
  };

  if (view === 'exam' && activeSession) {
    return (
      <ExamSessionView
        session={activeSession}
        onSelectAnswer={handleSelectAnswer}
        onToggleFlag={handleToggleFlag}
        onRevealQuestionFeedback={handleRevealQuestionFeedback}
        onNavigateIndex={handleNavigateIndex}
        onFinishExam={handleFinishExam}
        onExitToDashboard={() => setView('dashboard')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar Contract (Desktop) & Compact Mobile Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm pt-safe">
        <div className="max-w-6xl mx-auto h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => setView('dashboard')}
            className="text-base sm:text-lg font-extrabold tracking-tight text-blue-800 whitespace-nowrap shrink-0 text-left"
          >
            CAT SKD Privat
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Navigasi utama"
          >
            <button
              type="button"
              onClick={() => setView('dashboard')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                view === 'dashboard'
                  ? 'border-blue-700 text-blue-800 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeSession) {
                  setView('exam');
                } else {
                  handleStartFullCat({ regime: '2026', useAi: false, shuffle: false });
                }
              }}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-slate-900 transition-colors"
            >
              Simulasi CAT
            </button>
            <button
              type="button"
              onClick={() => setView('drilling')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                view === 'drilling'
                  ? 'border-blue-700 text-blue-800 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Drilling
            </button>
            <button
              type="button"
              onClick={() => setView('history')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                view === 'history' || view === 'result'
                  ? 'border-blue-700 text-blue-800 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Riwayat
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && (isIOS || isInstallable) ? (
              <button
                type="button"
                onClick={() => setPwaModalOpen(true)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Smartphone className="h-3.5 w-3.5" />
                {isIOS ? 'Pasang di iPhone' : 'Install App'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (activeSession) {
                    setView('exam');
                  } else {
                    handleStartFullCat({ regime: '2026', useAi: false, shuffle: false });
                  }
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                {activeSession ? 'Lanjutkan Ujian' : 'Mulai Tryout'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12">
        {errorBanner && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-800 flex items-center justify-between gap-3"
          >
            <span>{errorBanner}</span>
            <button
              type="button"
              onClick={() => setErrorBanner(null)}
              className="text-xs font-bold underline shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        {view === 'dashboard' && (
          <DashboardView
            activeSession={activeSession}
            history={history}
            seenQuestionIds={seenQuestionIds}
            onResumeActive={() => setView('exam')}
            onDiscardActive={() => setActiveSession(null)}
            onStartFullCat={handleStartFullCat}
            onGoToDrilling={(presetSubtest) => {
              if (presetSubtest) {
                setDrillingPreset({ subtest: presetSubtest, topic: 'ALL' });
              }
              setView('drilling');
            }}
            onOpenHistoryEntry={(entry) => {
              setSelectedResult(entry);
              setView('result');
            }}
          />
        )}

        {view === 'drilling' && (
          <DrillingSetupView
            key={`${drillingPreset.subtest}-${drillingPreset.topic}`}
            initialSubtest={drillingPreset.subtest}
            initialTopic={drillingPreset.topic}
            seenQuestionIds={seenQuestionIds}
            onResetSeenQuestions={handleResetSeenQuestions}
            onStartDrilling={handleStartDrilling}
          />
        )}

        {view === 'result' && selectedResult && (
          <ResultReviewView
            entry={selectedResult}
            onBack={() => setView('history')}
            onDrillTopic={(subtest, topic) => {
              setDrillingPreset({ subtest, topic });
              setView('drilling');
            }}
          />
        )}

        {view === 'history' && (
          <HistoryView
            history={history}
            onOpenEntry={(entry) => {
              setSelectedResult(entry);
              setView('result');
            }}
            onDeleteEntry={(id) =>
              setHistory((curr) => curr.filter((item) => item.id !== id))
            }
            onImportHistory={handleImportHistory}
          />
        )}
      </main>

      {/* Quiet Footer (Desktop) */}
      <footer className="hidden md:block border-t border-slate-200 bg-white py-5">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-slate-500">
          <span>CAT SKD Privat · Simulasi CPNS 110 Soal (TWK 30 · TIU 35 · TKP 45)</span>
          <button
            type="button"
            onClick={() => setPwaModalOpen(true)}
            className="text-blue-700 font-semibold hover:underline"
          >
            Panduan Pasang di Layar Utama iPhone
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (<=58px + safe area) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm pb-safe"
        aria-label="Navigasi bawah mobile"
      >
        <div className="grid grid-cols-4 h-14">
          <button
            type="button"
            onClick={() => setView('dashboard')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
              view === 'dashboard' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <Home className="h-5 w-5" />
            <span>Beranda</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (activeSession) {
                setView('exam');
              } else {
                handleStartFullCat({ regime: '2026', useAi: false, shuffle: false });
              }
            }}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-slate-500"
          >
            <BookOpen className="h-5 w-5" />
            <span>Tryout CAT</span>
          </button>

          <button
            type="button"
            onClick={() => setView('drilling')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
              view === 'drilling' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span>Drilling</span>
          </button>

          <button
            type="button"
            onClick={() => setView('history')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
              view === 'history' || view === 'result' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <History className="h-5 w-5" />
            <span>Riwayat</span>
          </button>
        </div>
      </nav>

      {/* AI Generation Loading Overlay */}
      {loadingOverlay && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="status"
          aria-live="polite"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 text-center shadow-xl space-y-3">
            <Loader2 className="h-8 w-8 text-blue-700 animate-spin mx-auto" />
            <p className="text-sm font-bold text-slate-900">{loadingOverlay}</p>
            <p className="text-xs text-slate-500">
              Mengikuti standar kisi-kisi resmi BKN terbaru &amp; trik cepat tutor.
            </p>
          </div>
        </div>
      )}

      {/* PWA Install Modal */}
      <PWAInstallModal
        open={pwaModalOpen}
        onClose={() => setPwaModalOpen(false)}
        isIOS={isIOS}
        isInstallable={isInstallable}
        onTriggerInstall={install}
      />
    </div>
  );
}
