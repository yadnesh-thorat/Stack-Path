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
}

const GUIDE_STEPS = [
  {
    icon: <Compass size={18} />,
    title: '1. Choose Your Track',
    desc: 'Switch between Python, Java, SQL, JS/React, Git, OS, DS & QA, or Interview Prep from the top dropdown.',
  },
  {
    icon: <Play size={18} />,
    title: '2. Visual Demo & Test Cases',
    desc: 'Step through live variable & data-structure animations, or switch to Test Cases Practice to run your own code.',
  },
  {
    icon: <BookOpen size={18} />,
    title: '3. Prerequisites & Theory',
    desc: 'Every problem lists "How to Think" intuition and clickable Prerequisite pills for quick cheat sheets.',
  },
  {
    icon: <Timer size={18} />,
    title: '4. Mock Timer & Global Search',
    desc: 'Use the 25:00 Mock Timer, Random Picker, or press Ctrl+K / Search to jump to any topic instantly.',
  },
];

export const WelcomeGuideModal: React.FC<WelcomeGuideModalProps> = ({ open, onClose }) => {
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
              alt="StackPath"
              width={28}
              height={28}
              className="rounded-md object-contain"
            />
            <div>
              <h2
                id="welcome-guide-title"
                className="text-base font-bold tracking-tight text-[var(--ink)] m-0"
              >
                Welcome to StackPath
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
