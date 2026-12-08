import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { getDrillPoolStats, TOPICS_BY_SUBTEST } from '../data/questionBank';
import type { DifficultyFilter, FeedbackPolicy, RegimeYear, Subtest } from '../types/skd';

interface DrillingSetupViewProps {
  initialSubtest?: Subtest;
  initialTopic?: string;
  seenQuestionIds: string[];
  onResetSeenQuestions: () => void;
  onStartDrilling: (config: {
    subtest: Subtest;
    topic: string;
    count: number;
    regime: RegimeYear;
    feedbackPolicy: FeedbackPolicy;
    useAi: boolean;
    difficulty: DifficultyFilter;
  }) => void;
}

const COUNT_OPTIONS = [5, 10, 15, 20, 30];

export const DrillingSetupView: React.FC<DrillingSetupViewProps> = ({
  initialSubtest = 'TIU',
  initialTopic = 'ALL',
  seenQuestionIds,
  onResetSeenQuestions,
  onStartDrilling,
}) => {
  const [subtest, setSubtest] = useState<Subtest>(initialSubtest);
  const [topic, setTopic] = useState<string>(initialTopic);
  const [count, setCount] = useState<number>(10);
  const [regime, setRegime] = useState<RegimeYear>('2026');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('normal');
  const [feedbackPolicy, setFeedbackPolicy] = useState<FeedbackPolicy>('END_ONLY');
  const [useAi, setUseAi] = useState<boolean>(false);

  const topics = TOPICS_BY_SUBTEST[subtest];
  const poolStats = getDrillPoolStats(subtest, topic, seenQuestionIds, difficulty);

  const handleSelectSubtest = (next: Subtest) => {
    setSubtest(next);
    setTopic('ALL');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <p className="text-xs font-semibold text-blue-700">Latihan Terfokus</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
          Mode Drilling Soal SKD
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Pilih subtes, fokus materi, jumlah soal, serta kebijakan pembukaan kunci jawaban sesuai target latihanmu.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6">
        {/* 1. Subtest */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-slate-900">1. Pilih Subtes</label>
          <div className="grid grid-cols-3 gap-2.5">
            {(['TWK', 'TIU', 'TKP'] as Subtest[]).map((item) => {
              const active = subtest === item;
              const desc =
                item === 'TWK'
                  ? 'Wawasan Kebangsaan'
                  : item === 'TIU'
                    ? 'Intelegensia Umum'
                    : 'Karakteristik Pribadi';
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSelectSubtest(item)}
                  className={`min-h-[60px] rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-extrabold">{item}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">{desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Topic */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-slate-900">
            2. Fokus Materi ({subtest})
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTopic('ALL')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                topic === 'ALL'
                  ? 'border-blue-600 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua Materi {subtest}
            </button>
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                  topic === t
                    ? 'border-blue-600 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Question Count & Regime */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2.5">
            <label className="block text-sm font-bold text-slate-900">3. Jumlah Soal</label>
            <div className="flex flex-wrap gap-2">
              {COUNT_OPTIONS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setCount(num);
                    if (useAi && num > 15) setUseAi(false);
                  }}
                  className={`min-h-[42px] min-w-[52px] px-3 py-2 rounded-xl border text-xs font-bold font-mono-tabular transition-colors ${
                    count === num
                      ? 'border-blue-600 bg-blue-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="block text-sm font-bold text-slate-900">4. Acuan Kisi-Kisi</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRegime('2026')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                  regime === '2026'
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                BKN 2026 (Terbaru)
              </button>
              <button
                type="button"
                onClick={() => setRegime('2024')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                  regime === '2024'
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Acuan SKD 2024
              </button>
            </div>
          </div>
        </div>

        {/* Tingkat Kesulitan */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-slate-900">
            5. Tingkat Kesulitan
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Tingkat kesulitan drilling">
            {(
              [
                { id: 'normal', label: 'Normal', desc: 'Setara Al Faiz' },
                { id: 'hard', label: 'Hard', desc: 'Analisis Berlapis' },
                { id: 'extreme', label: 'Extreme', desc: 'Final Boss BKN' },
                { id: 'ALL', label: 'Campuran', desc: 'Semua Level' },
              ] as const
            ).map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setDifficulty(lvl.id)}
                className={`min-h-[52px] rounded-xl border px-3 py-2 text-left transition-colors ${
                  difficulty === lvl.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-bold">{lvl.label}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">{lvl.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* 6. Feedback policy */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-slate-900">
            6. Kebijakan Kunci Jawaban &amp; Pembahasan
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFeedbackPolicy('END_ONLY')}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                feedbackPolicy === 'END_ONLY'
                  ? 'border-blue-600 bg-blue-50/80'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Lock className="h-3.5 w-3.5 text-blue-700" />
                Kunci Tersembunyi Sampai Selesai
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Mirip suasana CAT asli. Skor &amp; trik tutor baru tampil setelah kamu klik Selesai.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setFeedbackPolicy('ON_DEMAND_PER_QUESTION')}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                feedbackPolicy === 'ON_DEMAND_PER_QUESTION'
                  ? 'border-blue-600 bg-blue-50/80'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-700" />
                Cek Kunci Per Soal Saat Diminta
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Kunci tetap tersembunyi, tetapi tombol “Buka Pembahasan” muncul setelah kamu memilih jawaban.
              </p>
            </button>
          </div>
        </div>

        {/* 7. Source */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-slate-900">7. Sumber Soal</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setUseAi(false)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                !useAi
                  ? 'border-blue-600 bg-blue-50/80'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <p className="text-xs font-bold text-slate-900">Bank Soal Terkurasi HOTS (Instan)</p>
              <p className="mt-1 text-xs text-slate-600">
                Langsung mulai tanpa menunggu. Soal yang sudah pernah keluar diprioritaskan tidak muncul ulang.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setUseAi(true);
                if (count > 15) setCount(15);
              }}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                useAi
                  ? 'border-blue-600 bg-blue-50/80'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <p className="text-xs font-bold text-slate-900 inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-700" />
                Generate Soal Baru AI Tutor (Maks 15)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Membuat set soal segar sesuai subtes &amp; materi pilihanmu dengan gaya Alfaiz/Sang Tutor/Viracun.
              </p>
            </button>
          </div>

          {!useAi && (
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-700 tabular-nums">
                Tersedia <strong className="text-blue-800">{poolStats.unseenInPool} soal kurasi baru</strong>{' '}
                dari total {poolStats.totalInPool} soal pada pilihan ini
                {poolStats.supportsProceduralTiu ? ' (+ generator TIU dinamis tanpa ulang).' : '.'}
              </span>
              {poolStats.seenInPool > 0 && (
                <button
                  type="button"
                  onClick={onResetSeenQuestions}
                  className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:text-blue-900 hover:underline whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset riwayat acak ({poolStats.seenInPool} sudah keluar)
                </button>
              )}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500 tabular-nums">
            Estimasi durasi: {Math.max(5, Math.round(count * (100 / 110)))} menit · {count} soal {subtest}
          </p>
          <button
            type="button"
            onClick={() =>
              onStartDrilling({
                subtest,
                topic,
                count,
                regime,
                feedbackPolicy,
                useAi,
                difficulty,
              })
            }
            className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-800 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            Mulai Drilling {subtest} ({count} Soal)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
