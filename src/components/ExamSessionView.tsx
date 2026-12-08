import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Flag,
  Grid,
  Loader2,
  X,
} from 'lucide-react';
import type { ExamSession, OptionLetter, Subtest } from '../types/skd';
import { computeRemainingSeconds, formatRemainingTime, scoreQuestion } from '../utils/skdScoring';
import { FiguralDiagram, FiguralOptionPreview } from './FiguralDiagram';

interface ExamSessionViewProps {
  session: ExamSession;
  onSelectAnswer: (questionId: string, letter: OptionLetter) => void;
  onToggleFlag: (questionId: string) => void;
  onRevealQuestionFeedback: (questionId: string) => void;
  onNavigateIndex: (index: number) => void;
  onFinishExam: () => void;
  onExitToDashboard: () => void;
}

export const ExamSessionView: React.FC<ExamSessionViewProps> = ({
  session,
  onSelectAnswer,
  onToggleFlag,
  onRevealQuestionFeedback,
  onNavigateIndex,
  onFinishExam,
  onExitToDashboard,
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    computeRemainingSeconds(session.endsAt)
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [gridFilter, setGridFilter] = useState<'ALL' | Subtest>('ALL');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [session.currentIndex]);

  // Accurate timestamp-based timer (survives iPhone Safari screen lock / tab switch)
  useEffect(() => {
    const syncTimer = () => {
      const rem = computeRemainingSeconds(session.endsAt);
      setRemainingSeconds(rem);
      if (rem <= 0 && session.status === 'in_progress') {
        onFinishExam();
      }
    };

    syncTimer();
    const interval = window.setInterval(syncTimer, 1000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncTimer();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [session.endsAt, session.status, onFinishExam]);

  const currentQuestion = session.questions[session.currentIndex];
  const currentRecord = currentQuestion ? session.answers[currentQuestion.id] : undefined;

  const stats = useMemo(() => {
    let answered = 0;
    let flagged = 0;
    for (const q of session.questions) {
      const r = session.answers[q.id];
      if (r?.selected) answered += 1;
      if (r?.flagged) flagged += 1;
    }
    return {
      answered,
      flagged,
      unanswered: Math.max(0, session.questions.length - answered),
    };
  }, [session.questions, session.answers]);

  const isLowTime = remainingSeconds <= 300; // <= 5 minutes

  // Strict anti-leakage gate: only show explanation in ON_DEMAND_PER_QUESTION AFTER user selects an option AND explicitly clicks reveal
  const canShowOnDemandFeedback =
    session.feedbackPolicy === 'ON_DEMAND_PER_QUESTION' &&
    Boolean(currentRecord?.selected) &&
    Boolean(currentRecord?.revealedExplanation);

  const filteredNumbers = useMemo(() => {
    return session.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => gridFilter === 'ALL' || q.subtest === gridFilter);
  }, [session.questions, gridFilter]);

  if (!currentQuestion) {
    return (
      <div className="max-w-xl mx-auto my-12 rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <Loader2 className="h-8 w-8 text-blue-700 animate-spin mx-auto" />
        <h2 className="mt-4 text-base font-bold text-slate-900">Menyiapkan Lembar Soal...</h2>
        <p className="mt-1 text-xs text-slate-600">
          Mohon tunggu sebentar selagi paket soal dimuat.
        </p>
      </div>
    );
  }

  const renderNumberGrid = (isMobileDrawer: boolean) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h2>
          <p className="text-xs text-slate-500 tabular-nums">
            Terjawab {stats.answered}/{session.questions.length} · Ragu {stats.flagged}
          </p>
        </div>
        {isMobileDrawer && (
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Tutup panel nomor soal"
            className="min-h-[40px] min-w-[40px] rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Subtest Filter */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100">
        {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setGridFilter(tab)}
            className={`min-h-[34px] rounded-lg text-xs font-semibold transition-colors ${
              gridFilter === tab
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab === 'ALL' ? 'Semua' : tab}
          </button>
        ))}
      </div>

      {/* Legend (dual coded color + text, never hue-only) */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-blue-700 inline-block" /> Dijawab ({stats.answered})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-amber-400 inline-block" /> Ragu ({stats.flagged})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-slate-300 bg-white inline-block" /> Kosong ({stats.unanswered})
        </span>
      </div>

      {/* AI Batch Status if loading */}
      {session.generationProgress && session.generationProgress.status === 'loading' && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-800 flex items-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
          <span className="tabular-nums">
            Menyiapkan soal lanjutan: {session.generationProgress.loaded}/
            {session.generationProgress.target}
          </span>
        </div>
      )}

      {/* Number Grid */}
      <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 max-h-[46vh] lg:max-h-[420px] overflow-y-auto pr-1">
        {filteredNumbers.map(({ q, idx }) => {
          const rec = session.answers[q.id];
          const isCurrent = idx === session.currentIndex;
          const isAnswered = Boolean(rec?.selected);
          const isFlagged = Boolean(rec?.flagged);

          let cellClass = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
          if (isFlagged) {
            cellClass = 'border-amber-400 bg-amber-400 text-slate-950 font-bold';
          } else if (isAnswered) {
            cellClass = 'border-blue-700 bg-blue-700 text-white font-bold';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                onNavigateIndex(idx);
                if (isMobileDrawer) setDrawerOpen(false);
              }}
              aria-label={`Soal nomor ${idx + 1} (${q.subtest}) ${
                isFlagged ? 'Ragu-ragu' : isAnswered ? 'Sudah dijawab' : 'Belum dijawab'
              }`}
              className={`min-h-[40px] rounded-lg border text-xs font-mono-tabular transition-colors flex flex-col items-center justify-center ${cellClass} ${
                isCurrent ? 'ring-2 ring-blue-500 ring-offset-1' : ''
              }`}
            >
              <span>{idx + 1}</span>
              {rec?.selected && (
                <span className="text-[9px] leading-none opacity-90">{rec.selected}</span>
              )}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          setDrawerOpen(false);
          setConfirmFinishOpen(true);
        }}
        className="w-full min-h-[44px] rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-800 transition-colors"
      >
        Selesai Ujian &amp; Hitung Skor
      </button>
    </div>
  );

  const revealedScore = canShowOnDemandFeedback
    ? scoreQuestion(currentQuestion, currentRecord?.selected)
    : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Compact Sticky Exam Top Bar (<=56px) */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200 bg-white/95 backdrop-blur-sm px-3 sm:px-6 flex items-center justify-between gap-2 pt-safe">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onExitToDashboard}
            aria-label="Kembali ke beranda"
            className="min-h-[40px] px-2.5 rounded-lg text-slate-600 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1 shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Beranda</span>
          </button>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">
              Soal {session.currentIndex + 1}/{session.questions.length} · {currentQuestion.subtest}
            </p>
            <p className="text-[11px] text-slate-500 truncate hidden sm:block">
              {session.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`px-3 py-1.5 rounded-lg border text-xs font-bold font-mono-tabular inline-flex items-center gap-1.5 ${
              isLowTime
                ? 'border-red-300 bg-red-50 text-red-700'
                : 'border-blue-200 bg-blue-50 text-blue-800'
            }`}
            aria-label="Sisa waktu ujian"
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{formatRemainingTime(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={() => setConfirmFinishOpen(true)}
            className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-bold hover:bg-blue-800 transition-colors whitespace-nowrap"
          >
            Selesai
          </button>
        </div>
      </header>

      {/* Main 2-Zone CAT Body */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Question & Answer Sheet */}
          <div className="lg:col-span-8 space-y-4">
            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-blue-700">{currentQuestion.subtest}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.topic}</span>
                  {currentQuestion.difficulty && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-600">
                        {currentQuestion.difficulty === 'normal'
                          ? 'Normal (Al Faiz)'
                          : currentQuestion.difficulty === 'hard'
                            ? 'Hard'
                            : 'Extreme'}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">No. {session.currentIndex + 1}</span>
                </div>
                {currentRecord?.flagged && (
                  <span className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1 shrink-0">
                    <Flag className="h-3.5 w-3.5 fill-amber-400 text-amber-600" />
                    Ditandai Ragu
                  </span>
                )}
              </div>

              <div className="mt-4 text-[15px] sm:text-base text-slate-900 leading-relaxed whitespace-pre-line">
                {currentQuestion.prompt}
              </div>

              {currentQuestion.figuralVisual && (
                <FiguralDiagram visual={currentQuestion.figuralVisual} />
              )}

              {/* Clickable Answer Sheet A-E */}
              <div className="mt-6 space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban A sampai E">
                {currentQuestion.options.map((opt) => {
                  const isSelected = currentRecord?.selected === opt.letter;
                  return (
                    <button
                      key={opt.letter}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectAnswer(currentQuestion.id, opt.letter)}
                      className={`w-full min-h-[50px] rounded-xl border p-3.5 text-left transition-colors flex items-center gap-3.5 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/90 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`h-8 w-8 rounded-lg text-xs font-bold font-mono-tabular flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {opt.letter}
                      </span>
                      {opt.figural && <FiguralOptionPreview cell={opt.figural} />}
                      <span className="text-sm sm:text-[15px] leading-snug flex-1">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* On-Demand Drilling Feedback (only when mode permits AND user clicked reveal) */}
              {session.feedbackPolicy === 'ON_DEMAND_PER_QUESTION' && currentRecord?.selected && (
                <div className="mt-5 pt-4 border-t border-slate-100">
                  {!canShowOnDemandFeedback ? (
                    <button
                      type="button"
                      onClick={() => onRevealQuestionFeedback(currentQuestion.id)}
                      className="min-h-[42px] px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors inline-flex items-center gap-2"
                    >
                      <Eye className="h-4 w-4" />
                      Buka Kunci &amp; Trik Tutor Soal Ini
                    </button>
                  ) : (
                    <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-blue-700" />
                          {currentQuestion.subtest === 'TKP'
                            ? `Skor Pilihanmu (${currentRecord.selected}): +${revealedScore?.points ?? 0} poin`
                            : revealedScore?.isOptimal
                              ? `Jawaban Benar (${currentQuestion.correctOption}) · +5 poin`
                              : `Jawabanmu ${currentRecord.selected} · Kunci Benar: ${currentQuestion.correctOption}`}
                        </span>
                        <span className="text-xs font-semibold text-blue-800">
                          Gaya {currentQuestion.tutorStyle ?? 'Tutor SKD'}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-blue-900">
                        Trik Cepat: {currentQuestion.tutorTrick}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Desktop Navigation Action Row */}
              <div className="hidden lg:flex items-center justify-between gap-3 mt-6 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  disabled={session.currentIndex === 0}
                  onClick={() => onNavigateIndex(Math.max(0, session.currentIndex - 1))}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1.5"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFlag(currentQuestion.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    currentRecord?.flagged
                      ? 'border-amber-400 bg-amber-100 text-amber-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="h-4 w-4" />
                  {currentRecord?.flagged ? 'Batal Ragu-Ragu' : 'Tandai Ragu-Ragu'}
                </button>

                {session.currentIndex < session.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateIndex(Math.min(session.questions.length - 1, session.currentIndex + 1))
                    }
                    className="min-h-[42px] px-5 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800 inline-flex items-center gap-1.5"
                  >
                    Simpan &amp; Lanjutkan
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmFinishOpen(true)}
                    className="min-h-[42px] px-5 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800 inline-flex items-center gap-1.5"
                  >
                    Selesai Ujian
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </article>
          </div>

          {/* Right Desktop CAT Number Panel */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-20 rounded-2xl border border-slate-200 bg-white p-5">
            {renderNumberGrid(false)}
          </aside>
        </div>
      </main>

      {/* Mobile iPhone Thumb Action Bar (<=60px + safe area) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm px-3 py-2 pb-safe">
        <div className="grid grid-cols-4 gap-2 max-w-lg mx-auto">
          <button
            type="button"
            disabled={session.currentIndex === 0}
            onClick={() => onNavigateIndex(Math.max(0, session.currentIndex - 1))}
            className="min-h-[44px] rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold disabled:opacity-40 flex items-center justify-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFlag(currentQuestion.id)}
            className={`min-h-[44px] rounded-xl border text-xs font-semibold flex items-center justify-center gap-1 ${
              currentRecord?.flagged
                ? 'border-amber-400 bg-amber-100 text-amber-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Ragu</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="min-h-[44px] rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-xs font-bold flex items-center justify-center gap-1"
          >
            <Grid className="h-3.5 w-3.5" />
            <span>Nomor</span>
          </button>

          {session.currentIndex < session.questions.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                onNavigateIndex(Math.min(session.questions.length - 1, session.currentIndex + 1))
              }
              className="min-h-[44px] rounded-xl bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmFinishOpen(true)}
              className="min-h-[44px] rounded-xl bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1"
            >
              <span>Selesai</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet Drawer for 1-110 Number Grid */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Lembar Navigasi Nomor Soal"
        >
          <div className="w-full rounded-t-3xl bg-white p-5 pb-safe shadow-2xl">
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-3" />
            {renderNumberGrid(true)}
          </div>
        </div>
      )}

      {/* Confirm Finish Exam Modal */}
      {confirmFinishOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="finish-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h2 id="finish-dialog-title" className="text-base font-bold text-slate-900">
                  Akhiri Ujian &amp; Hitung Skor?
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Setelah diakhiri, seluruh kunci jawaban dan pembahasan lengkap akan dibuka.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                <p className="text-lg font-extrabold text-blue-800 font-mono-tabular">
                  {stats.answered}
                </p>
                <p className="text-[11px] text-blue-700 font-medium">Dijawab</p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-100 p-3">
                <p className="text-lg font-extrabold text-amber-800 font-mono-tabular">
                  {stats.flagged}
                </p>
                <p className="text-[11px] text-amber-800 font-medium">Ragu-ragu</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-lg font-extrabold text-slate-800 font-mono-tabular">
                  {stats.unanswered}
                </p>
                <p className="text-[11px] text-slate-600 font-medium">Kosong</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmFinishOpen(false)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Kembali Mengerjakan
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmFinishOpen(false);
                  onFinishExam();
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800"
              >
                Ya, Selesai Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
