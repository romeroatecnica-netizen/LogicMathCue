import { Download, Printer, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import type { TranslationBundle } from '../i18n/types';
import type { StoredStats } from '../types/game';
import { exportStatsAsJson, parseImportedStatsJson } from '../utils/storage';

interface RecordsPanelProps {
  t: TranslationBundle;
  stats: StoredStats;
  onUpdateNotes: (notes: string) => void;
  onImportStats: (next: StoredStats) => void;
  onClearStats: () => void;
}

export function RecordsPanel({ t, stats, onUpdateNotes, onImportStats, onClearStats }: RecordsPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [confirmReset, setConfirmReset] = useState(false);

  const accuracyPct =
    stats.totalQuestions > 0 ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) : 0;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedStatsJson(text);
      if (parsed) {
        onImportStats(parsed);
        setImportStatus('success');
      } else {
        setImportStatus('error');
      }
      window.setTimeout(() => setImportStatus('idle'), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <section id="records" className="mx-auto max-w-[1200px] px-4 sm:px-6 my-10">
      <div className="print-card bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">{t.records.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.records.subtitle}</p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => exportStatsAsJson(stats)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-slate-800 hover:border-[#1E40AF] cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
              <span>{t.records.exportJson}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-slate-800 hover:border-[#1E40AF] cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
              <span>{t.records.importJson}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-slate-800 hover:border-slate-300 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.records.printSheet}</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.records.clearData}</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearStats();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-2 min-h-[40px] rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer whitespace-nowrap"
                >
                  {t.records.confirmClear}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  {t.records.cancelClear}
                </button>
              </div>
            )}
          </div>
        </div>

        {importStatus !== 'idle' && (
          <div
            className={`no-print rounded-xl px-4 py-2.5 text-xs font-semibold border ${
              importStatus === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            {importStatus === 'success' ? t.records.importSuccess : t.records.importError}
          </div>
        )}

        {/* 4 KPI Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-slate-500">{t.records.bestScore}</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#1E40AF] tabular-nums">{stats.bestScore}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-slate-500">{t.records.bestStreak}</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#D97706] tabular-nums">{stats.bestStreak}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-slate-500">{t.records.roundsPlayed}</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">{stats.totalPlayed}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-slate-500">{t.records.accuracyRate}</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#059669] tabular-nums">{accuracyPct}%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          {/* History List */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-sm font-bold text-slate-900 mb-3">{t.records.historyTitle}</h3>
            {stats.history.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 border-t border-[#E2E8F0]">{t.records.emptyHistory}</p>
            ) : (
              <ul className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                {stats.history.slice(0, 8).map((entry) => (
                  <li key={entry.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="text-slate-700">
                      <span className="font-semibold text-slate-900">{t.setup.modes[entry.mode]}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span className="text-xs text-slate-500">
                        {entry.difficulty === 'challenge' ? t.setup.challenge : t.setup.standard}
                      </span>
                      {typeof entry.rivalScore === 'number' && (
                        <>
                          <span className="mx-1.5 text-slate-300">·</span>
                          <span className="text-xs font-medium text-[#D97706] tabular-nums">
                            {t.records.vsRival} {entry.rivalScore}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold tabular-nums">
                      <span className="text-[#1E40AF]">{entry.score} pts</span>
                      <span className="text-[#059669]">
                        {entry.correct}/{entry.length}
                      </span>
                      <span className="text-slate-600">{entry.seconds}s</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Scratchpad Notes */}
          <div className="lg:col-span-5">
            <label htmlFor="lmc-notes" className="block font-display text-sm font-bold text-slate-900 mb-3">
              {t.records.notesTitle}
            </label>
            <textarea
              id="lmc-notes"
              rows={5}
              value={stats.notes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder={t.records.notesPlaceholder}
              className="w-full p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-slate-800 placeholder:text-slate-400 leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
