import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { LESSONS, THEORY_QA } from '../data/curriculum';
import { PYTHON_CONCEPTS } from '../data/pythonConcepts';
import { JAVA_CONCEPTS } from '../data/javaConcepts';
import { SQL_CONCEPTS } from '../data/sqlConcepts';
import { SQL_QUESTIONS } from '../data/sqlQuestions';
import { GIT_QUESTIONS } from '../data/gitQuestions';
import { JS_REACT_QUESTIONS } from '../data/jsReactQuestions';
import { OS_TOPICS } from '../data/osTopics';
import { DATA_QA_TOPICS } from '../data/dataAndQa';
import { INTERVIEW_TOPICS } from '../data/interviewPrep';
import { EXTRA_THEORY_QA } from '../data/theoryExtras';
import { JAVA_OOP_THEORY } from '../data/javaTheory';
import { SQL_THEORY } from '../data/sqlTheory';
import { DBMS_TOPICS } from '../data/dbmsTopics';
import { APTITUDE_TOPICS } from '../data/aptitudeTopics';
import { SECURITY_TOPICS } from '../data/securityTopics';
import { QA_TOPICS } from '../data/qaTopics';
import { VERBAL_TOPICS } from '../data/verbalTopics';

export interface SearchHit {
  key: string;
  track: string;
  title: string;
  subtitle: string;
  onSelect: () => void;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpDsa: (id: string) => void;
  onJumpConcept: (lang: 'python' | 'java' | 'sql', id: string) => void;
  onJumpSql: (id: number) => void;
  onJumpGit: (id: number) => void;
  onJumpJsReact: (id: number) => void;
  onJumpOs: (id: number) => void;
  onJumpDsQa: (id: number) => void;
  onJumpInterview: (id: number) => void;
  onJumpDbms: (id: number) => void;
  onJumpAptitude: (id: number) => void;
  onJumpSecurity: (id: number) => void;
  onJumpQa: (id: number) => void;
  onJumpVerbal: (id: number) => void;
  onJumpTheory: (lang: 'python' | 'java' | 'sql', id: number) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  onJumpDsa,
  onJumpConcept,
  onJumpSql,
  onJumpGit,
  onJumpJsReact,
  onJumpOs,
  onJumpDsQa,
  onJumpInterview,
  onJumpDbms,
  onJumpAptitude,
  onJumpSecurity,
  onJumpQa,
  onJumpVerbal,
  onJumpTheory,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];
    const push = (h: SearchHit) => {
      if (hits.length < 30) hits.push(h);
    };

    for (const l of LESSONS) {
      if (l.title.toLowerCase().includes(q) || l.concept.toLowerCase().includes(q)) {
        push({
          key: `dsa-${l.id}`,
          track: 'DSA Lab',
          title: l.title,
          subtitle: `Day ${l.day} · ${l.difficulty}`,
          onSelect: () => onJumpDsa(l.id),
        });
      }
    }
    for (const s of SQL_QUESTIONS) {
      if (s.title.toLowerCase().includes(q) || s.concept.toLowerCase().includes(q)) {
        push({
          key: `sql-${s.id}`,
          track: 'SQL Lab',
          title: s.title,
          subtitle: s.part,
          onSelect: () => onJumpSql(s.id),
        });
      }
    }
    for (const g of GIT_QUESTIONS) {
      if (g.title.toLowerCase().includes(q) || g.answer.toLowerCase().includes(q)) {
        push({
          key: `git-${g.id}`,
          track: 'Git & GitHub',
          title: g.title.replace(/`/g, ''),
          subtitle: g.part,
          onSelect: () => onJumpGit(g.id),
        });
      }
    }
    for (const j of JS_REACT_QUESTIONS) {
      if (j.title.toLowerCase().includes(q) || j.answer.toLowerCase().includes(q)) {
        push({
          key: `jr-${j.id}`,
          track: j.track,
          title: j.title.replace(/`/g, ''),
          subtitle: j.part,
          onSelect: () => onJumpJsReact(j.id),
        });
      }
    }
    for (const o of OS_TOPICS) {
      if (o.title.toLowerCase().includes(q) || o.summary.toLowerCase().includes(q)) {
        push({
          key: `os-${o.id}`,
          track: 'OS & Coding',
          title: o.title.replace(/`/g, ''),
          subtitle: o.level,
          onSelect: () => onJumpOs(o.id),
        });
      }
    }
    for (const d of DATA_QA_TOPICS) {
      if (d.title.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q)) {
        push({
          key: `ds-${d.id}`,
          track: d.track,
          title: d.title.replace(/`/g, ''),
          subtitle: d.level,
          onSelect: () => onJumpDsQa(d.id),
        });
      }
    }
    for (const d of DBMS_TOPICS) {
      if (d.title.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q)) {
        push({
          key: `dbms-${d.id}`,
          track: 'DBMS',
          title: d.title.replace(/`/g, ''),
          subtitle: d.category,
          onSelect: () => onJumpDbms(d.id),
        });
      }
    }
    for (const v of VERBAL_TOPICS) {
      if (v.title.toLowerCase().includes(q) || v.summary.toLowerCase().includes(q)) {
        push({
          key: `verbal-${v.id}`,
          track: 'Verbal Ability',
          title: v.title.replace(/`/g, ''),
          subtitle: `${v.category} · ${v.level}`,
          onSelect: () => onJumpVerbal(v.id),
        });
      }
    }
    for (const qItem of QA_TOPICS) {
      if (qItem.title.toLowerCase().includes(q) || qItem.summary.toLowerCase().includes(q)) {
        push({
          key: `qa-${qItem.id}`,
          track: 'Software QA',
          title: qItem.title.replace(/`/g, ''),
          subtitle: `${qItem.category} · ${qItem.level}`,
          onSelect: () => onJumpQa(qItem.id),
        });
      }
    }
    for (const s of SECURITY_TOPICS) {
      if (s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q)) {
        push({
          key: `sec-${s.id}`,
          track: 'IT Security',
          title: s.title.replace(/`/g, ''),
          subtitle: `${s.category} · ${s.level}`,
          onSelect: () => onJumpSecurity(s.id),
        });
      }
    }
    for (const a of APTITUDE_TOPICS) {
      if (a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)) {
        push({
          key: `apti-${a.id}`,
          track: 'Aptitude',
          title: a.title.replace(/`/g, ''),
          subtitle: a.category,
          onSelect: () => onJumpAptitude(a.id),
        });
      }
    }
    for (const it of INTERVIEW_TOPICS) {
      if (it.title.toLowerCase().includes(q) || it.summary.toLowerCase().includes(q)) {
        push({
          key: `int-${it.id}`,
          track: 'Interview Prep',
          title: it.title.replace(/`/g, ''),
          subtitle: it.category,
          onSelect: () => onJumpInterview(it.id),
        });
      }
    }
    for (const [lang, list] of [
      ['python', PYTHON_CONCEPTS],
      ['java', JAVA_CONCEPTS],
      ['sql', SQL_CONCEPTS],
    ] as const) {
      for (const c of list) {
        if (c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q)) {
          push({
            key: `c-${c.id}`,
            track: `${lang.toUpperCase()} Concepts`,
            title: c.title.replace(/`/g, ''),
            subtitle: c.level,
            onSelect: () => onJumpConcept(lang, c.id),
          });
        }
      }
    }
    for (const t of [...THEORY_QA, ...EXTRA_THEORY_QA]) {
      if (t.question.toLowerCase().includes(q) || t.answer.toLowerCase().includes(q)) {
        push({
          key: `th-${t.id}`,
          track: 'Theory',
          title: t.question,
          subtitle: 'DSA & Core Theory',
          onSelect: () => onJumpTheory('python', t.id),
        });
      }
    }
    for (const t of JAVA_OOP_THEORY) {
      if (t.question.toLowerCase().includes(q) || t.answer.toLowerCase().includes(q)) {
        push({
          key: `jth-${t.id}`,
          track: 'Java OOP Theory',
          title: t.question,
          subtitle: 'Java & OOP',
          onSelect: () => onJumpTheory('java', t.id),
        });
      }
    }
    for (const t of SQL_THEORY) {
      if (t.question.toLowerCase().includes(q) || t.answer.toLowerCase().includes(q)) {
        push({
          key: `sth-${t.id}`,
          track: 'SQL Theory',
          title: t.question,
          subtitle: 'SQL & RDBMS',
          onSelect: () => onJumpTheory('sql', t.id),
        });
      }
    }

    return hits;
  }, [
    query,
    onJumpDsa,
    onJumpSql,
    onJumpGit,
    onJumpJsReact,
    onJumpOs,
    onJumpDsQa,
    onJumpInterview,
    onJumpDbms,
    onJumpAptitude,
    onJumpConcept,
    onJumpTheory,
  ]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(15, 23, 42, 0.5)',
        display: 'grid',
        placeItems: 'start center',
        paddingTop: 72,
        paddingLeft: 16,
        paddingRight: 16,
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 640,
          maxHeight: '72vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 14px',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <Search size={16} style={{ color: 'var(--accent)', flex: 'none' }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                onClose();
              } else if (e.key === 'ArrowDown' && results.length > 0) {
                e.preventDefault();
                setSelectedIdx((i) => (i + 1) % results.length);
              } else if (e.key === 'ArrowUp' && results.length > 0) {
                e.preventDefault();
                setSelectedIdx((i) => (i - 1 + results.length) % results.length);
              } else if (e.key === 'Enter' && results[selectedIdx]) {
                e.preventDefault();
                results[selectedIdx].onSelect();
                onClose();
              }
            }}
            aria-label="Search topics across all tracks"
            placeholder="Search anything: Two Sum, DBMS, Aptitude, JOIN, Rebase, Pandas..."
            style={{
              flex: 1,
              border: 0,
              background: 'transparent',
              color: 'var(--ink)',
              font: 'inherit',
              fontSize: 14,
              outline: 'none',
            }}
          />
          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Close search"
            title="Close (Esc)"
            style={{ width: 28, height: 28 }}
          >
            <X size={15} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {!query.trim() ? (
            <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
              Type any topic to search across Python, Java, SQL, Git, JS/React, OS, Data Science, QA &amp; Interview Prep.
            </div>
          ) : results.length === 0 ? (
            <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
              No matching topics found for "{query}".
            </div>
          ) : (
            results.map((hit, idx) => {
              const active = idx === selectedIdx;
              return (
              <button
                key={hit.key}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => {
                  hit.onSelect();
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '9px 12px',
                  borderRadius: 9,
                  border: `1px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                  background: active ? 'var(--accent-soft)' : 'var(--surface-2)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: 5,
                        background: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {hit.track}
                    </span>
                    <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{hit.subtitle}</span>
                  </div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13.5,
                      color: 'var(--ink)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {hit.title}
                  </div>
                </div>
                <ArrowRight size={14} style={{ color: 'var(--accent)', flex: 'none' }} />
              </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
