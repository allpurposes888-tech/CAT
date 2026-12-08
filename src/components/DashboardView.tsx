import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  SlidersHorizontal,
  Sparkles,
  Target,
} from 'lucide-react';
import type {
  DifficultyFilter,
  ExamHistoryEntry,
  ExamSession,
  RegimeYear,
  Subtest,
} from '../types/skd';
import { getCatPoolStats } from '../data/questionBank';
import { PASSING_GRADE } from '../utils/skdScoring';

interface DashboardViewProps {
  activeSession: ExamSession | null;
  history: ExamHistoryEntry[];
  seenQuestionIds: string[];
  onResumeActive: () => void;
  onDiscardActive: () => void;
  onStartFullCat: (options: {
    regime: RegimeYear;
    useAi: boolean;
    shuffle: boolean;
    difficulty: DifficultyFilter;
  }) => void;
  onGoToDrilling: (presetSubtest?: Subtest) => void;
  onOpenHistoryEntry: (entry: ExamHistoryEntry) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  activeSession,
  history,
  seenQuestionIds,
  onResumeActive,
  onDiscardActive,
  onStartFullCat,
  onGoToDrilling,
  onOpenHistoryEntry,
}) => {
  const [regime, setRegime] = useState<RegimeYear>('2026');
  const [useAi, setUseAi] = useState<boolean>(false);
  const [shuffle, setShuffle] = useState<boolean>(false);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('normal');

  const catPoolStats = getCatPoolStats(seenQuestionIds, difficulty);

  const latestCat = history.find((h) => h.mode === 'CAT_FULL') ?? history[0] ?? null;
  const bestCatScore = history
    .filter((h) => h.mode === 'CAT_FULL')
    .reduce((max, item) => Math.max(max, item.result.totalScore), 0);

  return (
    <div className="space-y-8">
      {/* Resume unfinished exam banner */}
      {activeSession && activeSession.status === 'in_progress' && (
        <section
          aria-label="Lanjutkan simulasi tersimpan"
          className="rounded-2xl border border-blue-200 bg-blue-50/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-800">
              Sesi Ujian Sedang Berjalan · Tersimpan Otomatis
            </p>
            <h2 className="text-base font-bold text-slate-900">{activeSession.title}</h2>
            <p className="text-xs text-slate-600 tabular-nums">
              Terjawab {Object.values(activeSession.answers).filter((a) => a.selected).length} dari{' '}
              {activeSession.questions.length} soal · Posisi nomor {activeSession.currentIndex + 1}
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onDiscardActive}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Hapus Sesi
            </button>
            <button
              type="button"
              onClick={onResumeActive}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" />
              Lanjutkan Ujian
            </button>
          </div>
        </section>
      )}

      {/* Hero Split Section (Privat Al Faiz Blue-White Dashboard) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Simulasi CAT BKN · Acuan KepmenPANRB {regime === '2026' ? '674/2026' : '321/2024'}
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              Tryout SKD CPNS 110 Soal &amp; Drilling Subtes Interaktif
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
              Latihan terstruktur dengan lembar jawaban interaktif A–E, timer presisi 100 menit yang aman saat layar iPhone terkunci, serta pembahasan trik cepat ala tutor SKD. Kunci jawaban tetap terkunci hingga ujian selesai.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-xl bg-slate-100 p-1" role="group" aria-label="Pilih acuan kisi-kisi">
                <button
                  type="button"
                  onClick={() => setRegime('2026')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    regime === '2026'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Kisi-Kisi 2026
                </button>
                <button
                  type="button"
                  onClick={() => setRegime('2024')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    regime === '2024'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Acuan 2024
                </button>
              </div>

              <div className="inline-flex rounded-xl bg-slate-100 p-1" role="group" aria-label="Pilih sumber soal">
                <button
                  type="button"
                  onClick={() => setUseAi(false)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    !useAi
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Paket Instan (110 Soal)
                </button>
                <button
                  type="button"
                  onClick={() => setUseAi(true)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                    useAi
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Paket Baru AI Tutor
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                Tingkat Kesulitan Soal
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                role="group"
                aria-label="Pilih tingkat kesulitan soal"
              >
                {(
                  [
                    { id: 'normal', label: 'Normal', sub: 'Setara Al Faiz' },
                    { id: 'hard', label: 'Hard', sub: 'Analisis Berlapis' },
                    { id: 'extreme', label: 'Extreme', sub: 'Final Boss BKN' },
                    { id: 'ALL', label: 'Campuran', sub: '330 Soal Unik' },
                  ] as const
                ).map((item) => {
                  const active = difficulty === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDifficulty(item.id)}
                      className={`min-h-[48px] px-3 py-2 rounded-xl border text-left transition-colors ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <p className="text-xs font-bold leading-tight">{item.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{item.sub}</p>
                    </button>
                  );
                })}
              </div>
              {!useAi && (
                <p className="text-xs text-slate-600 tabular-nums">
                  Siap pakai: <strong className="text-blue-800">{catPoolStats.unseenInDifficulty} soal baru</strong> dari {catPoolStats.totalInDifficulty} soal level ini · Total bank kurasi {catPoolStats.totalCuratedAll} soal + generator TIU dinamis.
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onStartFullCat({ regime, useAi, shuffle, difficulty })}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-800 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Mulai Simulasi CAT 110 Soal
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onGoToDrilling()}
                className="min-h-[48px] px-5 py-3 rounded-xl border border-blue-200 bg-blue-50/70 text-blue-800 text-sm font-semibold hover:bg-blue-100/70 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Mode Drilling Soal
              </button>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={shuffle}
                onChange={(e) => setShuffle(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              Acak urutan soal di dalam masing-masing subtes (TWK · TIU · TKP)
            </label>
          </div>
        </div>

        {/* Right Readiness Card */}
        <div className="lg:col-span-5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-blue-100">Ringkasan Progres Belajar</span>
              <Target className="h-4 w-4 text-blue-200" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
                <p className="text-xs text-blue-100">Skor CAT Tertinggi</p>
                <p className="mt-1 text-2xl font-extrabold font-mono-tabular">
                  {bestCatScore > 0 ? bestCatScore : '—'}
                </p>
                <p className="text-[11px] text-blue-200 mt-0.5 tabular-nums">Maksimal 550</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
                <p className="text-xs text-blue-100">Total Sesi Selesai</p>
                <p className="mt-1 text-2xl font-extrabold font-mono-tabular">
                  {history.length}
                </p>
                <p className="text-[11px] text-blue-200 mt-0.5">Tryout &amp; Drilling</p>
              </div>
            </div>

            <div className="rounded-xl bg-white/10 p-3.5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-blue-100">
                <span>Komposisi 110 Soal CAT</span>
                <span className="font-mono-tabular">100 Menit</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden flex">
                <div className="bg-sky-300 h-full" style={{ width: '27.3%' }} title="TWK 30" />
                <div className="bg-white h-full" style={{ width: '31.8%' }} title="TIU 35" />
                <div className="bg-blue-300 h-full" style={{ width: '40.9%' }} title="TKP 45" />
              </div>
              <div className="flex items-center justify-between text-[11px] text-blue-100 font-mono-tabular">
                <span>TWK 30</span>
                <span>TIU 35</span>
                <span>TKP 45</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15">
            {latestCat ? (
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-blue-100">Sesi Terakhir</p>
                  <p className="text-sm font-bold truncate mt-0.5">{latestCat.title}</p>
                  <p className="text-xs text-blue-200 mt-0.5 tabular-nums">
                    Skor {latestCat.result.totalScore}/{latestCat.result.totalMaxScore} ·{' '}
                    {latestCat.result.passedOverall ? 'Memenuhi Target' : 'Perlu Ditingkatkan'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenHistoryEntry(latestCat)}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white text-blue-800 text-xs font-bold hover:bg-blue-50 transition-colors shrink-0 whitespace-nowrap"
                >
                  Lihat Hasil
                </button>
              </div>
            ) : (
              <p className="text-xs text-blue-100 leading-relaxed">
                Belum ada riwayat simulasi. Mulai Tryout CAT 110 soal atau pilih Drilling per subtes untuk memetakan materi terlemahmu.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Passing Grade Strip */}
      <section aria-label="Ketentuan nilai ambang batas SKD">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">TWK · 30 Soal</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900 font-mono-tabular">
              PG {PASSING_GRADE.TWK} <span className="text-xs font-medium text-slate-400">/ {PASSING_GRADE.MAX.TWK}</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">Benar +5 · Salah/Kosong 0</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">TIU · 35 Soal</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900 font-mono-tabular">
              PG {PASSING_GRADE.TIU} <span className="text-xs font-medium text-slate-400">/ {PASSING_GRADE.MAX.TIU}</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">Benar +5 · Salah/Kosong 0</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">TKP · 45 Soal</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900 font-mono-tabular">
              PG {PASSING_GRADE.TKP} <span className="text-xs font-medium text-slate-400">/ {PASSING_GRADE.MAX.TKP}</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">Bobot opsi bernilai 1–5</p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <p className="text-xs text-blue-700 font-medium">Total Waktu &amp; Target</p>
            <p className="mt-1 text-xl font-extrabold text-blue-900 font-mono-tabular">
              100 Menit
            </p>
            <p className="mt-1 text-xs text-blue-700 tabular-nums">Minimal kumulatif {PASSING_GRADE.TOTAL_MIN}</p>
          </div>
        </div>
      </section>

      {/* Mode Drilling Cepat per Subtes */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Mode Drilling Per Subtes</h2>
            <p className="text-sm text-slate-600">
              Sesuaikan latihan hanya pada subtes dan materi yang ingin kamu kejar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onGoToDrilling()}
            className="text-xs font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 self-start sm:self-auto"
          >
            Atur jumlah soal &amp; topik khusus
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700">TWK · Wawasan Kebangsaan</span>
                <BookOpen className="h-4 w-4 text-blue-600" />
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900">
                Nasionalisme, Integritas &amp; Konsensus
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Mencakup Empat Konsensus Kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka), Bela Negara, serta Bahasa Indonesia EYD V.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGoToDrilling('TWK')}
              className="mt-4 w-full min-h-[42px] rounded-xl border border-blue-200 bg-blue-50/70 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors"
            >
              Drilling TWK
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700">TIU · Intelegensia Umum</span>
                <Layers className="h-4 w-4 text-blue-600" />
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900">
                Silogisme, Numerik &amp; Figural Matriks
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Latihan Penalaran Induktif, Kecukupan Data, Deret Angka, Perbandingan Kuantitatif 3 variabel, serta Figural SVG Matriks 3×3.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGoToDrilling('TIU')}
              className="mt-4 w-full min-h-[42px] rounded-xl border border-blue-200 bg-blue-50/70 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors"
            >
              Drilling TIU
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700">TKP · Karakteristik Pribadi</span>
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900">
                Pelayanan Publik, TIK &amp; Anti-Radikalisme
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Studi kasus situasi kerja ASN lengkap dengan pembobotan nilai 1–5 di setiap opsi A–E agar terbiasa membidik poin 5.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGoToDrilling('TKP')}
              className="mt-4 w-full min-h-[42px] rounded-xl border border-blue-200 bg-blue-50/70 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors"
            >
              Drilling TKP
            </button>
          </div>
        </div>
      </section>

      {/* Ringkasan Pembaruan Kisi-Kisi 2026 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Catatan Kisi-Kisi Resmi BKN Terbaru (KepmenPANRB 674/2026)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Hal baru yang perlu diwaspadai dibanding acuan SKD 2024
            </p>
          </div>
          <Clock className="h-4 w-4 text-blue-600 shrink-0" />
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700">
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <p className="font-bold text-slate-900">TWK</p>
            <p className="mt-1.5 leading-relaxed">
              Pilar Negara diperbarui menjadi <strong>Empat Konsensus Kebangsaan</strong>, dan Bahasa Negara menjadi <strong>Bahasa Indonesia</strong> (EYD V &amp; penalaran bacaan).
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <p className="font-bold text-slate-900">TIU Verbal &amp; Figural</p>
            <p className="mt-1.5 leading-relaxed">
              Analogi konvensional digantikan <strong>Penalaran Induktif</strong>; Ketidaksamaan Figural digantikan <strong>Penalaran Matriks</strong>; Perbandingan mencakup 3 data &amp; kecukupan data.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <p className="font-bold text-slate-900">TKP Digital &amp; Pelayanan</p>
            <p className="mt-1.5 leading-relaxed">
              Aspek <strong>TIK</strong> diperluas mencakup keamanan siber, etika penggunaan AI di birokrasi, perlindungan data pribadi, serta kolaborasi kerja digital.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
