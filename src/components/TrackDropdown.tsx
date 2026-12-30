import React, { useState, useRef, useEffect } from 'react';
import {
  Braces,
  Briefcase,
  Calculator,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  HardDrive,
  Languages,
  ShieldCheck,
  Terminal,
  TestTube2,
} from 'lucide-react';

export interface TrackOption {
  value: string;
  label: string;
  badge: string;
  icon: React.ReactNode;
}

const TRACK_OPTIONS: TrackOption[] = [
  { value: 'python', label: 'Python', badge: '109 DSA', icon: <Code2 size={15} /> },
  { value: 'java', label: 'Java', badge: 'OOP + DSA', icon: <Cpu size={15} /> },
  { value: 'sql', label: 'SQL', badge: '131 Queries', icon: <Database size={15} /> },
  { value: 'sqlmcq', label: 'SQL 500 MCQ', badge: '500 · Check AI', icon: <Database size={15} /> },
  { value: 'jsreact', label: 'JS / React', badge: '100 + Coding', icon: <Braces size={15} /> },
  { value: 'git', label: 'Git & GitHub', badge: '50 Visual', icon: <GitBranch size={15} /> },
  { value: 'os', label: 'OS & Coding', badge: 'Core + Code', icon: <Terminal size={15} /> },
  { value: 'dbms', label: 'DBMS', badge: '12 Core', icon: <HardDrive size={15} /> },
  { value: 'security', label: 'IT Security', badge: '24 · 150 MCQ', icon: <ShieldCheck size={15} /> },
  { value: 'qa', label: 'Software QA', badge: '21 · 50 MCQ', icon: <TestTube2 size={15} /> },
  { value: 'aptitude', label: 'Aptitude', badge: 'Tricks + Formulas', icon: <Calculator size={15} /> },
  { value: 'verbal', label: 'Verbal Ability', badge: '12 · 400 MCQ', icon: <Languages size={15} /> },
  { value: 'dataqa', label: 'DS & QA', badge: 'Data + Test', icon: <FlaskConical size={15} /> },
  { value: 'interview', label: 'Interview Prep', badge: '150 Q&A', icon: <Briefcase size={15} /> },
];

interface TrackDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

export const TrackDropdown: React.FC<TrackDropdownProps> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = TRACK_OPTIONS.find((t) => t.value === value) || TRACK_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative flex-none">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select learning track"
        className="h-7 sm:h-8 px-2 sm:px-3 rounded-lg border border-[var(--line-2)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] text-xs sm:text-[12.5px] font-semibold inline-flex items-center gap-1 sm:gap-2 cursor-pointer transition-colors whitespace-nowrap"
      >
        <span className="text-[var(--accent)] flex items-center">{selected.icon}</span>
        <span>{selected.label}</span>
        <ChevronDown
          size={13}
          className={`text-[var(--muted)] transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Learning tracks"
          className="fixed left-3 right-3 sm:absolute sm:left-auto sm:right-0 lg:left-0 lg:right-auto mt-1.5 sm:w-72 rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-xl p-1.5 z-50"
          style={{ boxShadow: '0 12px 32px -8px rgba(0, 0, 0, 0.22)' }}
        >
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
            Learning Tracks
          </div>
          <div className="flex flex-col gap-0.5 mt-0.5">
            {TRACK_OPTIONS.map((opt) => {
              const isSelected = opt.value === selected.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-[12.5px] transition-colors cursor-pointer border-0 ${isSelected
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                    : 'bg-transparent text-[var(--ink)] hover:bg-[var(--surface-2)] font-medium'
                    }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className={isSelected ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}>
                      {opt.icon}
                    </span>
                    <span className="truncate">{opt.label}</span>
                  </span>
                  <span className="flex items-center gap-1.5 flex-none">
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--surface-3)] text-[var(--muted)]">
                      {opt.badge}
                    </span>
                    {isSelected && <Check size={13} className="text-[var(--accent)]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
