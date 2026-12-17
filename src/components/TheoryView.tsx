import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Lightbulb,
} from 'lucide-react';
import { Language, Lesson, PracticalSolution, TheoryQA } from '../types';
import { findRelatedLessons, getTheoryDeepDive } from '../data/theoryExtras';
import { SQL_QUESTIONS } from '../data/sqlQuestions';
import { AskChatGptButton } from './AskChatGptButton';

interface TheoryViewProps {
  selectedKind: 'theory' | 'practical';
  theoryItem: TheoryQA;
  practicalItem: PracticalSolution;
  language: Language;
  lessons: Lesson[];
  solvedIds: Set<string>;
  onOpenLesson: (lessonId: string) => void;
  onOpenSqlQuestion?: (sqlId: number) => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  renderInline: (text: string) => React.ReactNode;
}

export const TheoryView: React.FC<TheoryViewProps> = ({
  selectedKind,
  theoryItem,
  practicalItem,
  language,
  lessons,
  solvedIds,
  onOpenLesson,
  onOpenSqlQuestion,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  renderInline,
}) => {
  if (selectedKind === 'practical') {
    const related = findRelatedLessons([practicalItem.title.toLowerCase()], lessons);
    return (
      <div className="py-view" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <section className="py-pane" style={{ maxWidth: 880, width: '100%', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--accent)',
              }}
            >
              Practical Coding Pattern #{practicalItem.id}
            </span>
            <span className="diff-badge diff-easy">Interview Pattern</span>
          </div>

          <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em' }}>
            {practicalItem.title}
          </h1>

          <div className="narrative-box" style={{ marginTop: 4 }}>
            {renderInline(practicalItem.summary)}
          </div>

          {related.length > 0 && (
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
                Practice This Pattern in DSA Lab
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {related.map((les) => (
                  <button
                    key={les.id}
                    onClick={() => onOpenLesson(les.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid var(--line)',
                      background: 'var(--surface)',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontWeight: 600, fontSize: 13 }}>
                      Day {les.day}: {les.title}
                    </span>
                    <span style={{ color: 'var(--accent)', fontSize: 12, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Solve <ArrowRight size={13} />
                    </span>
                  </button>
                ))}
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
            <button className="top-pill" disabled={!hasPrev} onClick={onPrev} style={{ cursor: hasPrev ? 'pointer' : 'not-allowed', opacity: hasPrev ? 1 : 0.4 }}>
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="top-pill" disabled={!hasNext} onClick={onNext} style={{ cursor: hasNext ? 'pointer' : 'not-allowed', opacity: hasNext ? 1 : 0.4 }}>
              Next <ChevronRight size={15} />
            </button>
          </div>
        </section>
      </div>
    );
  }

  const deep = getTheoryDeepDive(theoryItem, language);
  const related = language === 'sql' ? [] : findRelatedLessons(deep.keywords, lessons);
  const relatedSql =
    language === 'sql'
      ? SQL_QUESTIONS.filter((sq) => {
          const words = theoryItem.question
            .toLowerCase()
            .split(/\W+/)
            .filter((w) => w.length > 3 && !['what', 'difference', 'between'].includes(w));
          const hay = `${sq.title} ${sq.concept} ${sq.sql}`.toLowerCase();
          return words.some((w) => hay.includes(w));
        }).slice(0, 5)
      : [];
  const snippet = language === 'java' ? deep.javaSnippet : deep.pythonSnippet;
  const expectedOut = language === 'java' ? deep.javaOutput : deep.pythonOutput;

  return (
    <div className="py-view">
      {/* Left: W3Schools-Style Structured Tutorial & Related Questions */}
      <section className="py-pane">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--accent)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <BookOpen size={14} /> DSA Theory #{theoryItem.id}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <AskChatGptButton
              title={theoryItem.question}
              context={theoryItem.answer}
              language={language === 'java' ? 'Java' : language === 'sql' ? 'SQL' : 'Python'}
              code={snippet}
              compact
            />
            <span
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 6,
                background: 'var(--b-soft)',
                color: 'var(--b-ink)',
              }}
            >
              {deep.complexity}
            </span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {theoryItem.question}
        </h1>

        {/* 1. Core Definition */}
        <div className="narrative-box" style={{ marginTop: 4 }}>
          <strong style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 4 }}>
            What Is It?
          </strong>
          {renderInline(theoryItem.answer)}
        </div>

        {/* 2. Real-World Analogy */}
        <div
          style={{
            background: 'var(--accent-soft)',
            border: '1px solid var(--a-side)',
            borderRadius: 10,
            padding: '11px 14px',
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <Lightbulb size={16} style={{ color: 'var(--accent)', flex: 'none', marginTop: 2 }} />
          <div className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.55 }}>
            <strong>Real-World Analogy: </strong>
            {renderInline(deep.analogy)}
          </div>
        </div>

        {/* 3. Key Rules */}
        <div
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line)',
            borderRadius: 10,
            padding: '12px 14px',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
            Key Rules to Remember
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {deep.keyRules.map((rule, idx) => (
              <li key={idx} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                {renderInline(rule)}
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Common Mistake */}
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
            <strong>Watch Out (Common Mistake): </strong>
            {renderInline(
              language === 'java'
                ? deep.commonMistake
                    .replace(/`x in my_list`/g, '`list.contains(x)`')
                    .replace(/my_list/g, 'ArrayList')
                    .replace(/\bset or dict\b/g, '`HashSet` or `HashMap`')
                    .replace(/\bdict\b/g, 'HashMap')
                : deep.commonMistake
            )}
          </div>
        </div>

        {/* Related Questions */}
        {relatedSql.length > 0 && onOpenSqlQuestion && (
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
              Related SQL Queries ({relatedSql.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {relatedSql.map((sq) => (
                <button
                  key={sq.id}
                  onClick={() => onOpenSqlQuestion(sq.id)}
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
                  <span style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Q{sq.id}: {sq.title}
                  </span>
                  <span style={{ color: 'var(--accent)', fontSize: 11.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, flex: 'none' }}>
                    Open <ArrowRight size={13} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {related.length > 0 && (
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
              Related Questions Using This Concept ({related.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {related.map((les) => (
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
                    {solvedIds.has(les.id) && <CheckCircle2 size={14} style={{ color: 'var(--b)', flex: 'none' }} />}
                    <span style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Day {les.day}: {les.title}
                    </span>
                  </div>
                  <span style={{ color: 'var(--accent)', fontSize: 11.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, flex: 'none' }}>
                    Solve <ArrowRight size={13} />
                  </span>
                </button>
              ))}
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
          <button className="top-pill" disabled={!hasPrev} onClick={onPrev} style={{ cursor: hasPrev ? 'pointer' : 'not-allowed', opacity: hasPrev ? 1 : 0.4 }}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button className="top-pill" disabled={!hasNext} onClick={onNext} style={{ cursor: hasNext ? 'pointer' : 'not-allowed', opacity: hasNext ? 1 : 0.4 }}>
            Next <ChevronRight size={15} />
          </button>
        </div>
      </section>

      {/* Right: Example & Output */}
      <section className="card code-card" style={{ minHeight: 0 }}>
        <div className="card-head">
          <span style={{ fontSize: 12.5, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Code2 size={15} style={{ color: 'var(--accent)' }} />
            {language === 'java' ? 'Java Example' : language === 'sql' ? 'SQL Example' : 'Python Example'}
          </span>
          <span className="diff-badge diff-easy">
            {language === 'java' ? 'Java' : language === 'sql' ? 'SQL' : 'Python 3'}
          </span>
        </div>
        <div className="code" style={{ padding: '14px 16px', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
          {snippet}
        </div>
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
            }}
          >
            Output
          </div>
          <pre
            className="run-output"
            style={{ margin: 0, borderRadius: 8, border: '1px solid var(--line)' }}
          >
            {expectedOut}
          </pre>
        </div>
      </section>
    </div>
  );
};
