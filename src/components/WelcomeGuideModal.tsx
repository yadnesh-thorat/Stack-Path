import React, { useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Play,
  Search,
  Timer,
  X,
} from 'lucide-react';

interface WelcomeGuideModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTrack?: (track: string) => void;
}

const TRACK_STARTERS = [
  { id: 'python', label: 'Python DSA' },
  { id: 'java', label: 'Java' },
  { id: 'sql', label: 'SQL' },
  { id: 'dbms', label: 'DBMS' },
  { id: 'aptitude', label: 'Aptitude' },
  { id: 'jsreact', label: 'JS / React' },
  { id: 'git', label: 'Git & GitHub' },
  { id: 'dataqa', label: 'DS & QA' },
  { id: 'interview', label: 'Interview Prep' },
];

const GUIDE_STEPS = [
  {
    icon: <Compass size={18} />,
    title: '1. Start From Zero in Any Field',
    desc: 'Pick Python, Java, SQL, DBMS, Aptitude, JS/React, Git, OS, DS & QA, or Interview Prep — each starts with plain-English fundamentals and goes up to interview mastery.',
  },
  {
    icon: <Play size={18} />,
    title: '2. Interactive Visuals & Try Editors',
    desc: 'Step through DSA/SQL/Git animations, explore Charts & Practice Sets in DS & QA, and inspect Architecture Diagrams in DBMS.',
  },
  {
    icon: <BookOpen size={18} />,
    title: '3. Analogies, Formulas & One-Liners',
    desc: 'Every track includes Beginner Analogies, Cheat Sheets, Concept Q&As, and Interview One-Liners frequently asked in placements.',
  },
  {
    icon: <Timer size={18} />,
    title: '4. Mock Timer, Bookmarks & Progress',
    desc: 'Save tricky questions, take personal notes, time yourself with the 25:00 Mock Timer, and track readiness from the top bar.',
  },
];

export const WelcomeGuideModal: React.FC<WelcomeGuideModalProps> = ({ open, onClose, onSelectTrack }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-guide-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)] bg-[var(--surface-2)]">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Stack Up"
              width={28}
              height={28}
              className="rounded-md object-contain"
            />
            <div>
              <h2
                id="welcome-guide-title"
                className="text-base font-bold tracking-tight text-[var(--ink)] m-0"
              >
                Welcome to Stack Up
              </h2>
              <p className="text-xs text-[var(--muted)] m-0">
                Quick 30-second guide on how it works
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn"
            aria-label="Close guide"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-3 max-h-[70vh] overflow-y-auto">
          {GUIDE_STEPS.map((step) => (
            <div
              key={step.title}
              className="flex items-start gap-3 p-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)]"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center flex-none mt-0.5">
                {step.icon}
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-[var(--ink)]">
                  {step.title}
                </div>
                <p className="text-xs text-[var(--muted)] mt-0.5 mb-0 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-2 pt-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
              Jump Straight Into Any Field
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TRACK_STARTERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onSelectTrack?.(t.id);
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-xs font-semibold text-[var(--ink)] cursor-pointer transition-colors"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--b-soft)] text-[var(--b-ink)] text-xs font-medium">
            <Search size={14} className="flex-none" />
            <span>Tip: On mobile, tap the ☰ menu icon anytime to browse all questions.</span>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-[var(--line)] bg-[var(--surface-2)] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-2)] text-white text-xs sm:text-[13px] font-semibold border-0 cursor-pointer transition-colors"
          >
            <CheckCircle2 size={15} />
            <span>Got it, let&apos;s start</span>
          </button>
        </div>
      </div>
    </div>
  );
};
