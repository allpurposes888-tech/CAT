import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileUp,
  Trash2,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import type { ExamHistoryEntry } from '../types/skd';
import { formatDurationUsed, validateBackupPayload } from '../utils/skdScoring';
import { exportHistoryToJson } from '../utils/storage';
import { ScoreTrendChart } from './ScoreTrendChart';

interface HistoryViewProps {
  history: ExamHistoryEntry[];
  onOpenEntry: (entry: ExamHistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onImportHistory: (entries: ExamHistoryEntry[]) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onOpenEntry,
  onDeleteEntry,
  onImportHistory,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importMessage, setImportMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const catEntries = history.filter((h) => h.mode === 'CAT_FULL');
  const bestCat = catEntries.reduce((m, item) => Math.max(m, item.result.totalScore), 0);
  const avgCat =
    catEntries.length > 0
      ? Math.round(
          catEntries.reduce((sum, item) => sum + item.result.totalScore, 0) / catEntries.length
        )
      : 0;
  const passedCount = history.filter((h) => h.result.passedOverall).length;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const entries = validateBackupPayload(parsed);
      if (!entries) {
        setImportMessage({
          type: 'error',
          text: 'Format file backup tidak sesuai. Pastikan memilih file .json hasil export CAT SKD Privat.',
        });
        return;
      }
      onImportHistory(entries);
      setImportMessage({
        type: 'success',
        text: `Berhasil memulihkan ${entries.length} riwayat sesi ujian ke perangkat ini.`,
      });
    } catch {
      setImportMessage({
        type: 'error',
        text: 'File gagal dibaca. Pastikan file backup berformat JSON yang valid.',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-blue-700">Statistik &amp; Arsip Lokal</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
            Riwayat Hasil &amp; Backup iPhone
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Seluruh riwayat skor tersimpan di memori lokal Safari dan bisa dicadangkan ke aplikasi Files / iCloud Drive.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => exportHistoryToJson(history)}
            disabled={history.length === 0}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-xs font-semibold hover:bg-blue-100 disabled:opacity-40 inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            Export Backup (.json)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <FileUp className="h-4 w-4" />
            Import Backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Pilih file JSON backup riwayat"
          />
        </div>
      </div>

      {importMessage && (
        <div
          className={`rounded-xl border p-3.5 text-xs font-medium ${
            importMessage.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {importMessage.text}
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Sesi</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 font-mono-tabular">
            {history.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Skor CAT Tertinggi</p>
          <p className="mt-1 text-2xl font-extrabold text-blue-700 font-mono-tabular">
            {bestCat > 0 ? bestCat : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Rata-Rata CAT</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 font-mono-tabular">
            {avgCat > 0 ? avgCat : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Memenuhi Target</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-700 font-mono-tabular">
            {passedCount}
          </p>
        </div>
      </div>

      {/* Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Grafik Perkembangan Nilai</h2>
          <p className="text-xs text-slate-500">
            Menampilkan tren skor hingga 8 sesi terakhir
          </p>
        </div>
        <ScoreTrendChart history={history} />
      </section>

      {/* List */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">Daftar Sesi Selesai</h2>
        </div>

        {history.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-slate-700">Belum ada riwayat ujian</p>
            <p className="text-xs text-slate-500 mt-1">
              Mulai Simulasi CAT 110 Soal atau Mode Drilling untuk mencatat hasil belajarmu.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-blue-700">
                      {entry.mode === 'CAT_FULL' ? 'CAT 110 Soal' : 'Drilling'}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500">Acuan {entry.regime}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500 tabular-nums">
                      {new Date(entry.completedAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 truncate">{entry.title}</h3>
                  <p className="text-xs text-slate-600 font-mono-tabular">
                    Skor {entry.result.totalScore}/{entry.result.totalMaxScore}
                    {entry.result.twk.questionCount > 0 ? ` · TWK ${entry.result.twk.score}` : ''}
                    {entry.result.tiu.questionCount > 0 ? ` · TIU ${entry.result.tiu.score}` : ''}
                    {entry.result.tkp.questionCount > 0 ? ` · TKP ${entry.result.tkp.score}` : ''}
                    {' · '}
                    {formatDurationUsed(entry.durationUsedSeconds)}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  <span
                    className={`text-xs font-bold inline-flex items-center gap-1 mr-1 ${
                      entry.result.passedOverall ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {entry.result.passedOverall ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Lulus
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" /> Belum
                      </>
                    )}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenEntry(entry)}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    Pembahasan
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={`Hapus riwayat ${entry.title}`}
                    className="min-h-[38px] min-w-[38px] rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-red-700 hover:border-red-200 flex items-center justify-center"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
