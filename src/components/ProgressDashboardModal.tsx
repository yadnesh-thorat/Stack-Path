import React, { useEffect, useRef } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Download,
  Flame,
  Play,
  Trophy,
  Upload,
  X,
} from 'lucide-react';
import { Lesson } from '../types';

interface ProgressDashboardModalProps {
  open: boolean;
  onClose: () => void;
  lessons: Lesson[];
  solvedIds: Set<string>;
  bookmarksCount: number;
  notesCount: number;
  streakCount: number;
  activeTrackName?: string;
  activeTrackDone?: number;
  activeTrackTotal?: number;
  onJumpNextUnsolved: () => void;
  onExportProgress: () => void;
  onImportProgress: (jsonText: string) => void;
}

export const ProgressDashboardModal: React.FC<ProgressDashboardModalProps> = ({
  open,
  onClose,
  lessons,
  solvedIds,
  bookmarksCount,
  notesCount,
  streakCount,
  activeTrackName,
  activeTrackDone,
  activeTrackTotal,
  onJumpNextUnsolved,
  onExportProgress,
  onImportProgress,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const total = lessons.length;
  const solved = solvedIds.size;
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

  const byDiff = (diff: 'Easy' | 'Medium' | 'Hard') => {
    const group = lessons.filter((l) => l.difficulty === diff);
    const done = group.filter((l) => solvedIds.has(l.id)).length;
    return { total: group.length, done };
  };

  const easy = byDiff('Easy');
  const med = byDiff('Medium');
  const hard = byDiff('Hard');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-dashboard-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)] bg-[var(--surface-2)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
              <Trophy size={17} />
            </div>
            <div>
              <h2
                id="progress-dashboard-title"
                className="text-base font-bold tracking-tight text-[var(--ink)] m-0"
              >
                Interview Readiness &amp; Progress
              </h2>
              <p className="text-xs text-[var(--muted)] m-0">
                Track completion, revision bookmarks &amp; daily streak
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close dashboard">
            <X size={16} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
          {activeTrackName && typeof activeTrackDone === 'number' && typeof activeTrackTotal === 'number' && (
            <div className="rounded-xl border border-[var(--a-side)] bg-[var(--accent-soft)] p-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  Active Track · {activeTrackName}
                </div>
                <div className="text-xs text-[var(--ink-2)] mt-0.5">
                  Viewing topic {activeTrackDone} of {activeTrackTotal}
                </div>
              </div>
              <div className="text-base font-bold font-mono text-[var(--accent)]">
                {activeTrackDone}/{activeTrackTotal}
              </div>
            </div>
          )}

          {/* Top Stats */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                <CheckCircle2 size={13} className="text-[var(--b)]" />
                <span>Solved</span>
              </div>
              <div className="mt-1 text-lg font-bold font-mono text-[var(--ink)]">
                {solved}/{total}
              </div>
              <div className="text-[11px] text-[var(--muted)]">{pct}% complete</div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                <Flame size={13} className="text-[var(--c)]" />
                <span>Streak</span>
              </div>
              <div className="mt-1 text-lg font-bold font-mono text-[var(--ink)]">
                {streakCount} {streakCount === 1 ? 'day' : 'days'}
              </div>
              <div className="text-[11px] text-[var(--muted)]">Active practice</div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                <Bookmark size={13} className="text-[var(--accent)]" />
                <span>Saved</span>
              </div>
              <div className="mt-1 text-lg font-bold font-mono text-[var(--ink)]">
                {bookmarksCount}
              </div>
              <div className="text-[11px] text-[var(--muted)]">{notesCount} notes</div>
            </div>
          </div>

          {/* Difficulty Breakdown */}
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3.5 flex flex-col gap-2.5">
            <div className="text-xs font-bold text-[var(--ink)]">DSA Difficulty Breakdown</div>
            {[
              { label: 'Easy', data: easy, color: 'var(--b)' },
              { label: 'Medium', data: med, color: 'var(--c)' },
              { label: 'Hard', data: hard, color: 'var(--warn)' },
            ].map((row) => {
              const w = row.data.total > 0 ? Math.round((row.data.done / row.data.total) * 100) : 0;
              return (
                <div key={row.label} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink-2)]">{row.label}</span>
                    <span className="font-mono text-[var(--muted)]">
                      {row.data.done}/{row.data.total} ({w}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--surface-3)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${w}%`, background: row.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                onJumpNextUnsolved();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-2)] text-white text-xs font-semibold border-0 cursor-pointer transition-colors"
            >
              <Play size={14} />
              <span>Practice Next Unsolved</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onExportProgress}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--line-2)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] text-xs font-semibold cursor-pointer transition-colors"
              >
                <Download size={13} />
                <span>Export</span>
              </button>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--line-2)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] text-xs font-semibold cursor-pointer transition-colors"
              >
                <Upload size={13} />
                <span>Import</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (typeof reader.result === 'string') {
                      onImportProgress(reader.result);
                    }
                  };
                  reader.readAsText(f);
                  e.target.value = '';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
