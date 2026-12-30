import React, { useMemo, useState, useEffect } from 'react';
import { CheckCircle2, RotateCcw, ShieldCheck, Trophy, XCircle } from 'lucide-react';
import { SECURITY_MCQS } from '../data/securityMcqs';

const OPTION_LETTERS = ['A', 'B', 'C'] as const;
const STORAGE_KEY = 'LayerUp_sec_mcq_answers_v1';

export const SecurityMcqQuiz: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, 0 | 1 | 2>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  });
  const [submitted, setSubmitted] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [resultFilter, setResultFilter] = useState<'all' | 'correct' | 'wrong' | 'unanswered'>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      /* ignore storage errors */
    }
  }, [answers]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(SECURITY_MCQS.map((q) => q.category)))],
    []
  );

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of SECURITY_MCQS) {
      const picked = answers[q.id];
      if (picked === undefined) unanswered++;
      else if (picked === q.answer) correct++;
      else wrong++;
    }
    const answered = correct + wrong;
    const pct = SECURITY_MCQS.length > 0 ? Math.round((correct / SECURITY_MCQS.length) * 100) : 0;
    return { correct, wrong, unanswered, answered, pct };
  }, [answers]);

  const visibleQuestions = useMemo(() => {
    return SECURITY_MCQS.filter((q) => {
      if (categoryFilter !== 'All' && q.category !== categoryFilter) return false;
      if (submitted && resultFilter !== 'all') {
        const picked = answers[q.id];
        if (resultFilter === 'correct' && picked !== q.answer) return false;
        if (resultFilter === 'wrong' && (picked === undefined || picked === q.answer)) return false;
        if (resultFilter === 'unanswered' && picked !== undefined) return false;
      }
      return true;
    });
  }, [categoryFilter, submitted, resultFilter, answers]);

  const selectOption = (qId: number, optIdx: 0 | 1 | 2) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setResultFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setResultFilter('all');
    setCategoryFilter('All');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredPct = Math.round((stats.answered / SECURITY_MCQS.length) * 100);

  return (
    <div style={{ padding: '18px 20px 48px', maxWidth: 960, margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header Card */}
      <div style={{ flexShrink: 0, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={14} /> 8. MCQ Practice · 3 Options Per Question
            </div>
            <h1 style={{ margin: '4px 0 2px', fontSize: 22, letterSpacing: '-0.025em', color: 'var(--ink)' }}>
              100 IT Security MCQ Test
            </h1>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-2)' }}>
              Click one option (<strong>A / B / C</strong>) for each question. Click <strong>Submit &amp; View Results</strong> at the end for your full score and answer breakdown.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                style={{
                  height: 34,
                  padding: '0 14px',
                  borderRadius: 8,
                  border: 0,
                  cursor: 'pointer',
                  background: 'var(--accent)',
                  color: '#fff',
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                Submit &amp; View Results ({stats.answered}/100)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn"
                style={{ height: 34, padding: '0 12px', fontSize: 12.5 }}
              >
                Edit Answers
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="btn"
              style={{ height: 34, padding: '0 12px', fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <RotateCcw size={13} /> Reset Quiz
            </button>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--muted)', marginBottom: 4, fontFamily: 'var(--mono)' }}>
            <span>Answered: {stats.answered} / {SECURITY_MCQS.length}</span>
            <span>{answeredPct}%</span>
          </div>
          <div style={{ height: 7, borderRadius: 999, background: 'var(--surface-3)', overflow: 'hidden' }}>
            <div style={{ width: `${answeredPct}%`, height: '100%', background: 'var(--accent)', transition: 'width 180ms ease' }} />
          </div>
        </div>

        {/* Category Filter Chips */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {categories.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                style={{
                  height: 26,
                  padding: '0 10px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                  background: active ? 'var(--accent-soft)' : 'var(--surface-2)',
                  color: active ? 'var(--accent)' : 'var(--ink-2)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Summary Card (shown after Submit) */}
      {submitted && (
        <div style={{ flexShrink: 0, background: 'var(--surface)', border: '1.5px solid var(--accent)', borderRadius: 12, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                <Trophy size={20} />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)' }}>
                  Final Score: {stats.correct} / {SECURITY_MCQS.length} ({stats.pct}%)
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                  {stats.pct >= 80
                    ? 'Strong readiness for both IT Security technical rounds!'
                    : stats.pct >= 55
                      ? 'Good base — review the Wrong / Unanswered questions below.'
                      : 'Keep practicing — filter Wrong below and review the explanations.'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', fontFamily: 'var(--mono)', fontSize: 12 }}>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--b-soft)', color: 'var(--b-ink)', fontWeight: 700 }}>
                Correct: {stats.correct}
              </span>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--c-soft)', color: 'var(--c-ink)', fontWeight: 700 }}>
                Wrong: {stats.wrong}
              </span>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--surface-3)', color: 'var(--muted)', fontWeight: 700 }}>
                Unanswered: {stats.unanswered}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {([
              { id: 'all', label: `All Results (${SECURITY_MCQS.length})` },
              { id: 'wrong', label: `Wrong (${stats.wrong})` },
              { id: 'correct', label: `Correct (${stats.correct})` },
              { id: 'unanswered', label: `Unanswered (${stats.unanswered})` },
            ] as const).map((tab) => {
              const active = resultFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setResultFilter(tab.id)}
                  style={{
                    height: 26,
                    padding: '0 10px',
                    borderRadius: 999,
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                    background: active ? 'var(--accent-soft)' : 'var(--surface-2)',
                    color: active ? 'var(--accent)' : 'var(--ink-2)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Question Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visibleQuestions.map((q) => {
          const picked = answers[q.id];
          const isCorrect = submitted && picked === q.answer;
          const isWrong = submitted && picked !== undefined && picked !== q.answer;
          return (
            <div
              key={q.id}
              style={{
                flexShrink: 0,
                background: 'var(--surface)',
                border: `1px solid ${submitted ? (isCorrect ? 'var(--b)' : isWrong ? 'var(--c)' : 'var(--line)') : 'var(--line)'}`,
                borderRadius: 11,
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.45 }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, fontWeight: 700, color: 'var(--accent)', marginRight: 8 }}>
                    Q{q.id}.
                  </span>
                  {q.question}
                </div>
                <span style={{ flex: 'none', fontSize: 10.5, fontWeight: 600, padding: '2px 7px', borderRadius: 6, background: 'var(--surface-2)', color: 'var(--muted)', border: '1px solid var(--line)' }}>
                  {q.category}
                </span>
              </div>

              {/* Strictly 3 options: A, B, C */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
                {q.options.map((optText, idx) => {
                  const optIdx = idx as 0 | 1 | 2;
                  const isPicked = picked === optIdx;
                  const isRightOpt = q.answer === optIdx;

                  let borderCol = isPicked ? 'var(--accent)' : 'var(--line)';
                  let bgCol = isPicked ? 'var(--accent-soft)' : 'var(--surface-2)';
                  let textCol = isPicked ? 'var(--accent)' : 'var(--ink)';

                  if (submitted) {
                    if (isRightOpt) {
                      borderCol = 'var(--b)';
                      bgCol = 'var(--b-soft)';
                      textCol = 'var(--b-ink)';
                    } else if (isPicked && !isRightOpt) {
                      borderCol = 'var(--c)';
                      bgCol = 'var(--c-soft)';
                      textCol = 'var(--c-ink)';
                    } else {
                      borderCol = 'var(--line)';
                      bgCol = 'var(--surface)';
                      textCol = 'var(--muted)';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => selectOption(q.id, optIdx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '9px 11px',
                        borderRadius: 8,
                        border: `1.5px solid ${borderCol}`,
                        background: bgCol,
                        color: textCol,
                        textAlign: 'left',
                        fontSize: 12.5,
                        fontWeight: isPicked || (submitted && isRightOpt) ? 600 : 500,
                        cursor: submitted ? 'default' : 'pointer',
                        lineHeight: 1.35,
                      }}
                    >
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          flex: 'none',
                          display: 'grid',
                          placeItems: 'center',
                          fontSize: 11,
                          fontWeight: 700,
                          fontFamily: 'var(--mono)',
                          border: `1px solid ${borderCol}`,
                          background: 'var(--surface)',
                        }}
                      >
                        {OPTION_LETTERS[optIdx]}
                      </span>
                      <span style={{ flex: 1 }}>{optText}</span>
                      {submitted && isRightOpt && <CheckCircle2 size={15} style={{ flex: 'none' }} />}
                      {submitted && isPicked && !isRightOpt && <XCircle size={15} style={{ flex: 'none' }} />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div style={{ fontSize: 12.5, lineHeight: 1.5, padding: '8px 10px', borderRadius: 8, background: 'var(--surface-2)', color: 'var(--ink-2)', border: '1px solid var(--line)' }}>
                  <strong style={{ color: isCorrect ? 'var(--b-ink)' : isWrong ? 'var(--c-ink)' : 'var(--muted)' }}>
                    {isCorrect ? 'Correct' : isWrong ? `Wrong (You picked ${OPTION_LETTERS[picked!]})` : 'Unanswered'} · Answer: {OPTION_LETTERS[q.answer]}
                  </strong>{' '}
                  — {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Submit Button */}
      {!submitted && (
        <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'center', gap: 10, paddingTop: 8 }}>
          <button
            type="button"
            onClick={handleSubmit}
            style={{
              height: 40,
              padding: '0 22px',
              borderRadius: 10,
              border: 0,
              cursor: 'pointer',
              background: 'var(--accent)',
              color: '#fff',
              fontSize: 13.5,
              fontWeight: 700,
            }}
          >
            Submit &amp; View Results ({stats.answered}/100 Answered)
          </button>
        </div>
      )}
    </div>
  );
};
