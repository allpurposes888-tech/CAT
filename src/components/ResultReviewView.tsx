import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  PlayCircle,
  Target,
} from 'lucide-react';
import type { ExamHistoryEntry, Subtest } from '../types/skd';
import { formatDurationUsed, scoreQuestion } from '../utils/skdScoring';
import { FiguralDiagram, FiguralOptionPreview } from './FiguralDiagram';

interface ResultReviewViewProps {
  entry: ExamHistoryEntry;
  onBack: () => void;
  onDrillTopic: (subtest: Subtest, topic: string) => void;
}

type ReviewFilter = 'ALL' | 'IMPROVE' | 'FLAGGED' | Subtest;

export const ResultReviewView: React.FC<ResultReviewViewProps> = ({
  entry,
  onBack,
  onDrillTopic,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('ALL');
  const { result, questions, answers } = entry;

  const subtestCards = [result.twk, result.tiu, result.tkp].filter(
    (s) => s.questionCount > 0
  );

  const filteredQuestions = useMemo(() => {
    return questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        const rec = answers[q.id];
        if (filter === 'ALL') return true;
        if (filter === 'FLAGGED') return Boolean(rec?.flagged);
        if (filter === 'IMPROVE') {
          const scored = scoreQuestion(q, rec?.selected);
          return scored.points < 5;
        }
        return q.subtest === filter;
      });
  }, [questions, answers, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1.5 self-start"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </button>
        <p className="text-xs text-slate-500 tabular-nums">
          {new Date(entry.completedAt).toLocaleString('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short',
          })}{' '}
          · Durasi terpakai {formatDurationUsed(entry.durationUsedSeconds)}
        </p>
      </div>

      {/* Overall Result Banner */}
      <section
        className={`rounded-2xl border p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
          result.passedOverall
            ? 'border-blue-200 bg-gradient-to-br from-blue-700 to-blue-900 text-white'
            : 'border-red-200 bg-white text-slate-900'
        }`}
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold">
            {result.passedOverall ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-blue-200" />
                <span className="text-blue-100">
                  {entry.mode === 'CAT_FULL'
                    ? 'LULUS AMBANG BATAS SKD'
                    : 'MEMENUHI TARGET DRILLING'}
                </span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="text-red-700">
                  {entry.mode === 'CAT_FULL'
                    ? 'BELUM MEMENUHI AMBANG BATAS SKD'
                    : 'PERLU LATIHAN TAMBAHAN'}
                </span>
              </>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold">{entry.title}</h1>
          <p
            className={`text-xs sm:text-sm ${
              result.passedOverall ? 'text-blue-100' : 'text-slate-600'
            }`}
          >
            Terjawab {result.answeredCount} dari {questions.length} soal · Kosong{' '}
            {result.unansweredCount} · Ditandai ragu {result.flaggedCount}
          </p>
        </div>

        <div
          className={`rounded-2xl px-6 py-4 text-center shrink-0 border ${
            result.passedOverall
              ? 'bg-white/10 border-white/20'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <p
            className={`text-xs font-semibold ${
              result.passedOverall ? 'text-blue-100' : 'text-slate-500'
            }`}
          >
            Total Skor
          </p>
          <p className="text-3xl font-extrabold font-mono-tabular mt-0.5">
            {result.totalScore}
            <span
              className={`text-sm font-medium ${
                result.passedOverall ? 'text-blue-200' : 'text-slate-400'
              }`}
            >
              /{result.totalMaxScore}
            </span>
          </p>
          <p
            className={`text-[11px] mt-1 tabular-nums ${
              result.passedOverall ? 'text-blue-100' : 'text-slate-600'
            }`}
          >
            Target Minimal: {result.totalPassingGrade}
          </p>
        </div>
      </section>

      {/* Subtest Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {subtestCards.map((sub) => {
          const pct = sub.maxScore > 0 ? Math.round((sub.score / sub.maxScore) * 100) : 0;
          return (
            <div
              key={sub.subtest}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-slate-900">{sub.subtest}</span>
                <span
                  className={`text-xs font-bold inline-flex items-center gap-1 ${
                    sub.passed ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {sub.passed ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Lulus PG
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5" /> Di Bawah PG
                    </>
                  )}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-extrabold text-slate-900 font-mono-tabular">
                  {sub.score}
                  <span className="text-xs font-medium text-slate-400"> / {sub.maxScore}</span>
                </p>
                <p className="text-xs text-slate-600 tabular-nums">
                  Target ≥ {sub.passingGrade}
                </p>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    sub.passed ? 'bg-blue-700' : 'bg-red-500'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="text-xs text-slate-500 tabular-nums">
                {sub.subtest === 'TKP'
                  ? `${sub.correctOrMaxCount} dari ${sub.questionCount} soal meraih poin 5`
                  : `${sub.correctOrMaxCount} benar dari ${sub.questionCount} soal`}
              </p>
            </div>
          );
        })}
      </section>

      {/* Topic Weakness Breakdown */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">Analisis Penguasaan Materi</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Diurutkan dari materi dengan persentase skor terendah ke tertinggi
            </p>
          </div>
          <Target className="h-4 w-4 text-blue-700 shrink-0" />
        </div>

        <div className="divide-y divide-slate-100">
          {result.topicBreakdown.map((item) => (
            <div
              key={`${item.subtest}-${item.topic}`}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-blue-700">{item.subtest}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-semibold text-slate-900 truncate">{item.topic}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-3">
                  <div className="flex-1 max-w-xs h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.accuracyPercent >= 70
                          ? 'bg-blue-700'
                          : item.accuracyPercent >= 50
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                      }`}
                      style={{ width: `${item.accuracyPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono-tabular font-semibold text-slate-700">
                    {item.score}/{item.maxScore} ({item.accuracyPercent}%)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDrillTopic(item.subtest, item.topic)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-xs font-semibold hover:bg-blue-100 inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                Latih Materi Ini
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Pembahasan */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kunci Jawaban &amp; Pembahasan Tutor
            </h2>
            <p className="text-xs text-slate-500">
              Menampilkan {filteredQuestions.length} dari {questions.length} soal
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'ALL', label: 'Semua' },
                { id: 'IMPROVE', label: 'Perlu Diperbaiki' },
                { id: 'FLAGGED', label: 'Ragu-ragu' },
                { id: 'TWK', label: 'TWK' },
                { id: 'TIU', label: 'TIU' },
                { id: 'TKP', label: 'TKP' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'border-blue-600 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Tidak ada soal pada filter ini.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map(({ q, idx }) => {
              const rec = answers[q.id];
              const scored = scoreQuestion(q, rec?.selected);
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-bold text-slate-900 font-mono-tabular">
                        No. {idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-blue-700">{q.subtest}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topic}</span>
                    </div>

                    <div className="text-xs font-bold font-mono-tabular">
                      {q.subtest === 'TKP' ? (
                        <span
                          className={
                            scored.points === 5
                              ? 'text-emerald-700'
                              : scored.points > 0
                                ? 'text-blue-700'
                                : 'text-slate-500'
                          }
                        >
                          Skor Pilihanmu ({rec?.selected ?? 'Kosong'}): +{scored.points}/5
                        </span>
                      ) : scored.isOptimal ? (
                        <span className="text-emerald-700">
                          Benar ({rec?.selected}) · +5 poin
                        </span>
                      ) : (
                        <span className="text-red-700">
                          Jawabanmu: {rec?.selected ?? 'Kosong'} · Kunci: {q.correctOption}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed whitespace-pre-line">
                    {q.prompt}
                  </p>

                  {q.figuralVisual && <FiguralDiagram visual={q.figuralVisual} />}

                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const isUserChoice = rec?.selected === opt.letter;
                      const isCorrectKey =
                        q.subtest === 'TKP'
                          ? opt.tkpScore === 5
                          : q.correctOption === opt.letter;

                      let rowStyle = 'border-slate-200 bg-white text-slate-700';
                      if (isCorrectKey) {
                        rowStyle = 'border-emerald-300 bg-emerald-50/70 text-slate-900';
                      } else if (isUserChoice) {
                        rowStyle =
                          q.subtest === 'TKP'
                            ? 'border-blue-300 bg-blue-50/70 text-slate-900'
                            : 'border-red-300 bg-red-50/70 text-slate-900';
                      }

                      return (
                        <div
                          key={opt.letter}
                          className={`rounded-xl border p-3 text-xs sm:text-sm flex items-center justify-between gap-3 ${rowStyle}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-bold font-mono-tabular shrink-0">
                              {opt.letter}.
                            </span>
                            {opt.figural && <FiguralOptionPreview cell={opt.figural} />}
                            <span className="leading-snug">{opt.text}</span>
                          </div>
                          <div className="shrink-0 text-[11px] font-bold font-mono-tabular">
                            {q.subtest === 'TKP' ? (
                              <span
                                className={
                                  opt.tkpScore === 5 ? 'text-emerald-700' : 'text-slate-600'
                                }
                              >
                                {isUserChoice ? 'Pilihanmu · ' : ''}Poin {opt.tkpScore}
                              </span>
                            ) : isCorrectKey ? (
                              <span className="text-emerald-700">Kunci Benar</span>
                            ) : isUserChoice ? (
                              <span className="text-red-700">Pilihanmu</span>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-blue-900">
                      <span className="inline-flex items-center gap-1.5">
                        <Lightbulb className="h-4 w-4 text-blue-700" />
                        Trik Cepat ({q.tutorStyle ?? 'Tutor SKD'})
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-blue-900 leading-relaxed">
                      {q.tutorTrick}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">{q.explanation}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
