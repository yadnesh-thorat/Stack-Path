import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
} from 'lucide-react';
import { PythonConcept } from '../data/pythonConcepts';
import { CONCEPT_EXTRAS } from '../data/conceptExtras';
import { CONCEPT_QA } from '../data/conceptQa';
import { getConceptTutorial } from '../data/conceptTutorials';
import { Language, Lesson } from '../types';
import { AskChatGptButton } from './AskChatGptButton';

interface PythonConceptsViewProps {
  concept: PythonConcept;
  language: Language;
  lessons: Lesson[];
  solvedIds: Set<string>;
  onOpenLesson: (lessonId: string) => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  backToLessonTitle?: string;
  onBackToLesson?: () => void;
  renderInline: (text: string) => React.ReactNode;
}

export function cleanTitle(t: string): string {
  return t.replace(/`/g, '');
}

export const PythonConceptsView: React.FC<PythonConceptsViewProps> = ({
  concept,
  language,
  lessons,
  solvedIds,
  onOpenLesson,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  backToLessonTitle,
  onBackToLesson,
  renderInline,
}) => {
  const [code, setCode] = useState(concept.code);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<{ text: string; isErr: boolean } | null>(null);

  useEffect(() => {
    setCode(concept.code);
    setOutput(null);
  }, [concept]);

  const extra = CONCEPT_EXTRAS[concept.id];
  const cheatSheet = extra?.cheatSheet || concept.cheatSheet;
  const qaItems = CONCEPT_QA[concept.id] || [];
  const tutorial = useMemo(
    () =>
      getConceptTutorial(
        concept.id,
        concept.summary,
        concept.keyPoints,
        concept.code,
        concept.expectedOutput
      ),
    [concept]
  );

  const relatedLessons = useMemo(() => {
    const kws = extra?.relatedKeywords || [];
    if (kws.length === 0) return [];
    const matched: Lesson[] = [];
    for (const l of lessons) {
      const hay = `${l.title} ${l.concept} ${l.hint}`.toLowerCase();
      if (kws.some((k) => hay.includes(k))) {
        matched.push(l);
      }
      if (matched.length >= 6) break;
    }
    return matched;
  }, [lessons, extra]);

  const handleRun = async () => {
    setRunning(true);
    setOutput(null);
    if (language === 'java' || language === 'sql') {
      setOutput({
        text: 'Expected Output:\n' + concept.expectedOutput,
        isErr: false,
      });
      setRunning(false);
      return;
    }
    try {
      const res = await fetch('/api/run-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) throw new Error('Runner unavailable');
      const data = await res.json();
      setOutput({
        text: data.ok ? data.stdout || '(No output)' : data.stderr || 'Error',
        isErr: !data.ok,
      });
    } catch {
      setOutput({
        text: 'Local Python runner requires `npm run dev`. Expected output:\n' + concept.expectedOutput,
        isErr: false,
      });
    } finally {
      setRunning(false);
    }
  };

  const levelClass =
    concept.level === 'Beginner'
      ? 'diff-easy'
      : concept.level === 'Intermediate'
      ? 'diff-medium'
      : 'diff-hard';

  return (
    <div className="py-view">
      {/* Left: Concept Explanation + Cheat Sheet + Related Questions */}
      <section className="py-pane">
        {backToLessonTitle && onBackToLesson && (
          <button
            onClick={onBackToLesson}
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid var(--a-side)',
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={14} /> Back to DSA Question: {backToLessonTitle}
          </button>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--muted)',
            }}
          >
            {concept.category}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <AskChatGptButton
              title={cleanTitle(concept.title)}
              context={concept.summary}
              language={language === 'java' ? 'Java' : language === 'sql' ? 'SQL' : 'Python'}
              code={concept.code}
              compact
            />
            <span className={`diff-badge ${levelClass}`}>{concept.level}</span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {cleanTitle(concept.title)}
        </h1>

        <p className="py-prose" style={{ margin: 0, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          {renderInline(concept.summary)}
        </p>

        {/* Deep Theory · How It Works */}
        <div
          style={{
            background: 'var(--accent-soft)',
            borderLeft: '3px solid var(--accent)',
            borderRadius: 10,
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--accent)',
            }}
          >
            How It Works · Deep Theory
          </div>
          {tutorial.deepTheory.map((para, idx) => (
            <p
              key={idx}
              className="py-prose"
              style={{ margin: 0, fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.6 }}
            >
              {renderInline(para)}
            </p>
          ))}
        </div>

        {/* Key Takeaways */}
        <div
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line)',
            borderRadius: 10,
            padding: '12px 14px',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
            Key Takeaways
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {concept.keyPoints.map((pt, i) => (
              <li key={i} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                {renderInline(pt)}
              </li>
            ))}
          </ul>
        </div>

        {/* Worked Examples */}
        {tutorial.examples.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--muted)',
              }}
            >
              Examples with Output ({tutorial.examples.length})
            </div>
            {tutorial.examples.map((ex, idx) => (
              <div
                key={idx}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 10,
                  overflow: 'hidden',
                  background: 'var(--surface)',
                }}
              >
                <div
                  style={{
                    padding: '8px 12px',
                    background: 'var(--surface-2)',
                    borderBottom: '1px solid var(--line)',
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: 'var(--ink)',
                  }}
                >
                  {idx + 1}. {ex.title}
                </div>
                <pre
                  style={{
                    margin: 0,
                    padding: '10px 12px',
                    background: 'var(--code-bg)',
                    color: 'var(--code-ink)',
                    fontFamily: 'var(--mono)',
                    fontSize: 12,
                    lineHeight: 1.55,
                    overflowX: 'auto',
                  }}
                >
                  {ex.code}
                </pre>
                <div
                  style={{
                    padding: '8px 12px',
                    background: 'var(--surface-2)',
                    borderTop: '1px solid var(--line)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--b-ink)', whiteSpace: 'pre-wrap' }}>
                    <strong>Output:</strong> {ex.output}
                  </div>
                  <div className="py-prose" style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.5 }}>
                    {renderInline(ex.explanation)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cheat Sheet Table */}
        {cheatSheet && cheatSheet.length > 0 && (
          <div
            style={{
              border: '1px solid var(--line)',
              borderRadius: 10,
              overflow: 'hidden',
              background: 'var(--surface)',
            }}
          >
            <div
              style={{
                padding: '9px 12px',
                background: 'var(--surface-2)',
                borderBottom: '1px solid var(--line)',
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent)',
              }}
            >
              Quick Cheat Sheet
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)', color: 'var(--muted)', textAlign: 'left' }}>
                  <th style={{ padding: '7px 12px', fontWeight: 600 }}>Syntax</th>
                  <th style={{ padding: '7px 12px', fontWeight: 600 }}>What It Does</th>
                  <th style={{ padding: '7px 12px', fontWeight: 600 }}>Time</th>
                </tr>
              </thead>
              <tbody>
                {cheatSheet.map((row, idx) => (
                  <tr key={idx} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--a-ink)' }}>
                      {row.syntax}
                    </td>
                    <td style={{ padding: '8px 12px', color: 'var(--ink-2)' }}>{row.meaning}</td>
                    <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--b-ink)', whiteSpace: 'nowrap' }}>
                      {row.complexity || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Concept Q&A · Read First */}
        {qaItems.length > 0 && (
          <div
            style={{
              border: '1px solid var(--line)',
              borderRadius: 10,
              overflow: 'hidden',
              background: 'var(--surface)',
            }}
          >
            <div
              style={{
                padding: '9px 12px',
                background: 'var(--surface-2)',
                borderBottom: '1px solid var(--line)',
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent)',
              }}
            >
              Concept Q&amp;A · Read First ({qaItems.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {qaItems.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '11px 13px',
                    borderTop: idx === 0 ? 'none' : '1px solid var(--line)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div className="py-prose" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>
                    {renderInline(item.q)}
                  </div>
                  <div className="py-prose" style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                    {renderInline(item.a)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {concept.gotcha && (
          <div
            style={{
              background: 'var(--c-soft)',
              border: '1px solid var(--c)',
              borderRadius: 10,
              padding: '11px 14px',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}
          >
            <AlertTriangle size={16} style={{ color: 'var(--c-ink)', flex: 'none', marginTop: 2 }} />
            <div className="py-prose" style={{ fontSize: 13, color: 'var(--c-ink)', lineHeight: 1.5 }}>
              <strong>Interview Gotcha: </strong>
              {renderInline(concept.gotcha)}
            </div>
          </div>
        )}

        {/* Related Questions to Solve Right Away */}
        {relatedLessons.length > 0 && (
          <div
            style={{
              border: '1px solid var(--line)',
              borderRadius: 10,
              padding: '12px 14px',
              background: 'var(--surface-2)',
            }}
          >
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--muted)',
                marginBottom: 8,
              }}
            >
              Solve Related Questions ({relatedLessons.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {relatedLessons.map((les) => {
                const done = solvedIds.has(les.id);
                return (
                  <button
                    key={les.id}
                    onClick={() => onOpenLesson(les.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid var(--line)',
                      background: 'var(--surface)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                      {done && <CheckCircle2 size={14} style={{ color: 'var(--b)', flex: 'none' }} />}
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: 13,
                          color: 'var(--ink)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Day {les.day}: {les.title}
                      </span>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: 'var(--accent)',
                        flex: 'none',
                      }}
                    >
                      Solve <ArrowRight size={13} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid var(--line)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <button
            className="top-pill"
            disabled={!hasPrev}
            onClick={onPrev}
            style={{ cursor: hasPrev ? 'pointer' : 'not-allowed', opacity: hasPrev ? 1 : 0.4 }}
          >
            <ChevronLeft size={15} /> Previous Topic
          </button>
          <button
            className="top-pill"
            disabled={!hasNext}
            onClick={onNext}
            style={{ cursor: hasNext ? 'pointer' : 'not-allowed', opacity: hasNext ? 1 : 0.4 }}
          >
            Next Topic <ChevronRight size={15} />
          </button>
        </div>
      </section>

      {/* Right: Interactive Playground */}
      <section className="card code-card" style={{ minHeight: 0 }}>
        <div className="card-head">
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink)' }}>
              {language === 'java'
                ? 'Interactive Java Playground'
                : language === 'sql'
                ? 'Interactive SQL Playground'
                : 'Interactive Python 3 Playground'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="speed-btn"
              onClick={() => {
                setCode(concept.code);
                setOutput(null);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <RotateCcw size={12} /> Reset
            </button>
            <button
              className="play-btn"
              onClick={handleRun}
              disabled={running}
              style={{ height: 28, fontSize: 12, padding: '0 12px' }}
            >
              <Play size={12} /> {running ? 'Running...' : 'Run Code'}
            </button>
          </div>
        </div>

        <textarea
          className="code-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          style={{ flex: 1 }}
        />

        <div
          style={{
            borderTop: '1px solid var(--line)',
            background: 'var(--surface-2)',
            padding: '10px 14px',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--muted)',
              marginBottom: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <CheckCircle2 size={13} style={{ color: 'var(--b)' }} />
            {output ? 'Live Output' : 'Expected Output'}
          </div>
          <pre
            className={`run-output ${output?.isErr ? 'err' : ''}`}
            style={{
              margin: 0,
              borderRadius: 8,
              border: '1px solid var(--line)',
              maxHeight: 160,
            }}
          >
            {output ? output.text : concept.expectedOutput}
          </pre>
        </div>
      </section>
    </div>
  );
};
