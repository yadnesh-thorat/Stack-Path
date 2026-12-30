import React, { useMemo, useState, useEffect } from 'react';
import { ArrowDown, CheckCircle2, ChevronLeft, ChevronRight, Eye, RotateCcw, ShieldCheck, Trophy, XCircle } from 'lucide-react';
import { SECURITY_MCQS, SecurityMcq } from '../data/securityMcqs';

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

type ResultScope = 'none' | 'last5' | 'answered' | 'all';

interface SecurityMcqQuizProps {
  questions?: SecurityMcq[];
  storageKey?: string;
  orderStorageKey?: string;
  sectionLabel?: string;
  title?: string;
  description?: string;
}

export const SecurityMcqQuiz: React.FC<SecurityMcqQuizProps> = ({
  questions = SECURITY_MCQS,
  storageKey = 'LayerUp_sec_mcq_answers_v1',
  orderStorageKey = 'LayerUp_sec_mcq_order_v1',
  sectionLabel = '8. MCQ Practice · 3 Options Per Question',
  title = '100 IT Security MCQ Test',
  description = 'Click an option (A / B / C) to check that question immediately or continue. You can view results for your Latest 5, All Answered, or All questions anytime.',
}) => {
  const totalCount = questions.length;
  const [answers, setAnswers] = useState<Record<number, 0 | 1 | 2>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  });
  const [answeredOrder, setAnsweredOrder] = useState<number[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(orderStorageKey) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  });
  const [revealedIds, setRevealedIds] = useState<Set<number>>(() => new Set());
  const [resultScope, setResultScope] = useState<ResultScope>('none');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [resultFilter, setResultFilter] = useState<'all' | 'correct' | 'wrong' | 'unanswered'>('all');
  const [page, setPage] = useState<number>(1);
  const PAGE_SIZE = 25;

  const submitted = resultScope !== 'none';

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(answers));
    } catch {
      /* ignore */
    }
  }, [answers, storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(orderStorageKey, JSON.stringify(answeredOrder));
    } catch {
      /* ignore */
    }
  }, [answeredOrder, orderStorageKey]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(questions.map((q) => q.category)))],
    [questions]
  );

  // Determine which question IDs are in the current result scope
  const scopeIdSet = useMemo(() => {
    if (resultScope === 'last5') {
      return new Set(answeredOrder.slice(-5));
    }
    if (resultScope === 'answered') {
      return new Set(Object.keys(answers).map(Number));
    }
    if (resultScope === 'all') {
      return new Set(questions.map((q) => q.id));
    }
    return new Set<number>();
  }, [resultScope, answeredOrder, answers, questions]);

  const overallStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of questions) {
      const picked = answers[q.id];
      if (picked === undefined) unanswered++;
      else if (picked === q.answer) correct++;
      else wrong++;
    }
    const answered = correct + wrong;
    return { correct, wrong, unanswered, answered };
  }, [answers, questions]);

  const scopeStats = useMemo(() => {
    const list = questions.filter((q) => (resultScope === 'none' ? true : scopeIdSet.has(q.id)));
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of list) {
      const picked = answers[q.id];
      if (picked === undefined) unanswered++;
      else if (picked === q.answer) correct++;
      else wrong++;
    }
    const total = list.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, wrong, unanswered, total, pct };
  }, [resultScope, scopeIdSet, answers, questions]);

  const visibleQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (submitted && !scopeIdSet.has(q.id)) return false;
      if (!submitted && categoryFilter !== 'All' && q.category !== categoryFilter) return false;
      if (submitted && resultFilter !== 'all') {
        const picked = answers[q.id];
        if (resultFilter === 'correct' && picked !== q.answer) return false;
        if (resultFilter === 'wrong' && (picked === undefined || picked === q.answer)) return false;
        if (resultFilter === 'unanswered' && picked !== undefined) return false;
      }
      return true;
    });
  }, [questions, categoryFilter, submitted, scopeIdSet, resultFilter, answers]);

  const shouldPaginate = visibleQuestions.length > 50;
  const totalPages = shouldPaginate ? Math.max(1, Math.ceil(visibleQuestions.length / PAGE_SIZE)) : 1;
  const safePage = Math.min(page, totalPages);
  const pageQuestions = useMemo(() => {
    if (!shouldPaginate) return visibleQuestions;
    const start = (safePage - 1) * PAGE_SIZE;
    return visibleQuestions.slice(start, start + PAGE_SIZE);
  }, [shouldPaginate, visibleQuestions, safePage]);

  useEffect(() => {
    setPage(1);
  }, [categoryFilter, resultScope, resultFilter, totalCount]);

  const selectOption = (qId: number, optIdx: 0 | 1 | 2) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setAnsweredOrder((prev) => {
      const filtered = prev.filter((id) => id !== qId);
      return [...filtered, qId];
    });
    // If user changes their answer on a revealed question, hide old result until they check again
    setRevealedIds((prev) => {
      if (!prev.has(qId)) return prev;
      const next = new Set(prev);
      next.delete(qId);
      return next;
    });
  };

  const revealSingle = (qId: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(qId);
      return next;
    });
  };

  const scrollToNext = (currentId: number) => {
    const idx = visibleQuestions.findIndex((q) => q.id === currentId);
    const nextQ = visibleQuestions[idx + 1];
    if (nextQ) {
      document.getElementById(`sec-mcq-${nextQ.id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  const openScope = (scope: ResultScope) => {
    setResultScope(scope);
    setResultFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setAnsweredOrder([]);
    setRevealedIds(new Set());
    setResultScope('none');
    setResultFilter('all');
    setCategoryFilter('All');
    try {
      localStorage.removeItem(storageKey);
      localStorage.removeItem(orderStorageKey);
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredPct = totalCount > 0 ? Math.round((overallStats.answered / totalCount) * 100) : 0;
  const last5Count = Math.min(5, answeredOrder.length);

  return (
    <div style={{ padding: 0, margin: 0, width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header Card */}
      <div style={{ flexShrink: 0, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 11 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={14} /> {sectionLabel}
            </div>
            <h1 style={{ margin: '4px 0 2px', fontSize: 21, letterSpacing: '-0.025em', color: 'var(--ink)' }}>
              {title}
            </h1>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-2)' }}>
              {description}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
            {!submitted ? (
              <>
                <button
                  type="button"
                  disabled={last5Count === 0}
                  onClick={() => openScope('last5')}
                  className="btn"
                  style={{ height: 32, padding: '0 11px', fontSize: 12, fontWeight: 600, opacity: last5Count === 0 ? 0.5 : 1 }}
                  title="See results for your latest 5 answered questions"
                >
                  Last {last5Count || 5} Result
                </button>
                <button
                  type="button"
                  disabled={overallStats.answered === 0}
                  onClick={() => openScope('answered')}
                  className="btn"
                  style={{ height: 32, padding: '0 11px', fontSize: 12, fontWeight: 600, opacity: overallStats.answered === 0 ? 0.5 : 1 }}
                  title="See results for all questions you have answered so far"
                >
                  Previous ({overallStats.answered})
                </button>
                <button
                  type="button"
                  onClick={() => openScope('all')}
                  style={{
                    height: 32,
                    padding: '0 13px',
                    borderRadius: 8,
                    border: 0,
                    cursor: 'pointer',
                    background: 'var(--accent)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Submit All {totalCount}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => openScope('none')}
                style={{
                  height: 32,
                  padding: '0 13px',
                  borderRadius: 8,
                  border: 0,
                  cursor: 'pointer',
                  background: 'var(--accent)',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                Continue Quiz
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="btn"
              style={{ height: 32, padding: '0 11px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--muted)', marginBottom: 4, fontFamily: 'var(--mono)' }}>
            <span>Answered: {overallStats.answered} / {totalCount}</span>
            <span>{answeredPct}%</span>
          </div>
          <div style={{ height: 7, borderRadius: 999, background: 'var(--surface-3)', overflow: 'hidden' }}>
            <div style={{ width: `${answeredPct}%`, height: '100%', background: 'var(--accent)', transition: 'width 180ms ease' }} />
          </div>
        </div>

        {/* Category Filter Chips (only while taking quiz) */}
        {!submitted && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {categories.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  style={{
                    height: 25,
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
        )}
      </div>

      {/* Results Summary Card (Latest 5 / All Answered / All 100) */}
      {submitted && (
        <div style={{ flexShrink: 0, background: 'var(--surface)', border: '1.5px solid var(--accent)', borderRadius: 12, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                <Trophy size={19} />
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--ink)' }}>
                  {resultScope === 'last5'
                    ? `Latest ${scopeStats.total} Result: `
                    : resultScope === 'answered'
                      ? `All Previous (${scopeStats.total}) Result: `
                      : `Final Score (All ${totalCount}): `}
                  {scopeStats.correct} / {scopeStats.total} ({scopeStats.pct}%)
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Switch between Latest 5, All Previous Answered, or All {totalCount} below.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', fontFamily: 'var(--mono)', fontSize: 12 }}>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--b-soft)', color: 'var(--b-ink)', fontWeight: 700 }}>
                Correct: {scopeStats.correct}
              </span>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--c-soft)', color: 'var(--c-ink)', fontWeight: 700 }}>
                Wrong: {scopeStats.wrong}
              </span>
              {resultScope === 'all' && (
                <span style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--surface-3)', color: 'var(--muted)', fontWeight: 700 }}>
                  Unanswered: {scopeStats.unanswered}
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            {/* Scope switcher */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {([
                { id: 'last5', label: `Latest ${last5Count || 5}` },
                { id: 'answered', label: `All Previous (${overallStats.answered})` },
                { id: 'all', label: `All ${totalCount}` },
              ] as const).map((sc) => {
                const active = resultScope === sc.id;
                const disabled = sc.id !== 'all' && overallStats.answered === 0;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => openScope(sc.id)}
                    style={{
                      height: 26,
                      padding: '0 10px',
                      borderRadius: 999,
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: disabled ? 'not-allowed' : 'pointer',
                      border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                      background: active ? 'var(--accent)' : 'var(--surface-2)',
                      color: active ? '#fff' : 'var(--ink-2)',
                      opacity: disabled ? 0.5 : 1,
                    }}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            {/* Correct / Wrong filter */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {([
                { id: 'all', label: `All (${scopeStats.total})` },
                { id: 'wrong', label: `Wrong (${scopeStats.wrong})` },
                { id: 'correct', label: `Correct (${scopeStats.correct})` },
                ...(resultScope === 'all'
                  ? ([{ id: 'unanswered', label: `Unanswered (${scopeStats.unanswered})` }] as const)
                  : []),
              ] as const).map((tab) => {
                const active = resultFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setResultFilter(tab.id)}
                    style={{
                      height: 25,
                      padding: '0 9px',
                      borderRadius: 999,
                      fontSize: 11,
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
        </div>
      )}

      {/* Question Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {pageQuestions.map((q) => {
          const picked = answers[q.id];
          const isRevealed = (submitted && picked !== undefined) || revealedIds.has(q.id);
          const isCorrect = isRevealed && picked === q.answer;
          const isWrong = isRevealed && picked !== undefined && picked !== q.answer;
          const showInlinePrompt = !submitted && picked !== undefined && !isRevealed;

          return (
            <div
              key={q.id}
              id={`sec-mcq-${q.id}`}
              style={{
                flexShrink: 0,
                background: 'var(--surface)',
                border: `1px solid ${isRevealed ? (isCorrect ? 'var(--b)' : isWrong ? 'var(--c)' : 'var(--line)') : 'var(--line)'}`,
                borderRadius: 11,
                padding: '13px 15px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.45, flex: '1 1 280px', minWidth: 0 }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, fontWeight: 700, color: 'var(--accent)', marginRight: 8 }}>
                    Q{q.id}.
                  </span>
                  {q.question}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', flex: 'none' }}>
                  {showInlinePrompt && (
                    <>
                      <button
                        type="button"
                        onClick={() => revealSingle(q.id)}
                        style={{
                          height: 26,
                          padding: '0 10px',
                          borderRadius: 7,
                          border: '1px solid var(--accent)',
                          background: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          fontSize: 11.5,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <Eye size={13} /> See Result
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToNext(q.id)}
                        className="btn"
                        style={{ height: 26, padding: '0 9px', fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}
                      >
                        Next <ArrowDown size={12} />
                      </button>
                    </>
                  )}
                  <span style={{ flex: 'none', fontSize: 10.5, fontWeight: 600, padding: '2px 7px', borderRadius: 6, background: 'var(--surface-2)', color: 'var(--muted)', border: '1px solid var(--line)' }}>
                    {q.category}
                  </span>
                </div>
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

                  if (isRevealed) {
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
                        fontWeight: isPicked || (isRevealed && isRightOpt) ? 600 : 500,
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
                      {isRevealed && isRightOpt && <CheckCircle2 size={15} style={{ flex: 'none' }} />}
                      {isRevealed && isPicked && !isRightOpt && <XCircle size={15} style={{ flex: 'none' }} />}
                    </button>
                  );
                })}
              </div>

              {submitted && picked === undefined && !revealedIds.has(q.id) && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12, padding: '7px 10px', borderRadius: 8, background: 'var(--surface-2)', color: 'var(--muted)', border: '1px solid var(--line)' }}>
                  <span>Not answered yet — answer hidden so nothing is spoiled.</span>
                  <button
                    type="button"
                    onClick={() => revealSingle(q.id)}
                    style={{
                      height: 25,
                      padding: '0 9px',
                      borderRadius: 6,
                      border: '1px solid var(--line-2)',
                      background: 'var(--surface)',
                      color: 'var(--ink-2)',
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Eye size={12} /> Reveal Answer
                  </button>
                </div>
              )}

              {/* Result / Explanation (for single revealed Q OR checkpoint/final results) */}
              {isRevealed && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12.5, lineHeight: 1.5, padding: '8px 10px', borderRadius: 8, background: 'var(--surface-2)', color: 'var(--ink-2)', border: '1px solid var(--line)' }}>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <strong style={{ color: isCorrect ? 'var(--b-ink)' : isWrong ? 'var(--c-ink)' : 'var(--muted)' }}>
                      {isCorrect ? 'Correct' : isWrong ? `Wrong (You picked ${OPTION_LETTERS[picked!]})` : 'Unanswered'} · Answer: {OPTION_LETTERS[q.answer]}
                    </strong>{' '}
                    — {q.explanation}
                  </div>
                  {!submitted && (
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => scrollToNext(q.id)}
                        className="btn"
                        style={{ height: 26, padding: '0 9px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        Next <ArrowDown size={12} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Milestone banner every 5 answered questions */}
              {!submitted &&
                answeredOrder.length >= 5 &&
                answeredOrder.length % 5 === 0 &&
                answeredOrder[answeredOrder.length - 1] === q.id && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      padding: '8px 11px',
                      borderRadius: 8,
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--a-side)',
                      fontSize: 12,
                      color: 'var(--ink)',
                    }}
                  >
                    <span>
                      <strong>Checkpoint ({overallStats.answered} answered):</strong> View results for your latest 5 or all previous questions?
                    </span>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => openScope('last5')}
                        style={{
                          height: 25,
                          padding: '0 10px',
                          borderRadius: 6,
                          border: 0,
                          background: 'var(--accent)',
                          color: '#fff',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        Latest 5 Results
                      </button>
                      <button
                        type="button"
                        onClick={() => openScope('answered')}
                        className="btn"
                        style={{ height: 25, padding: '0 10px', fontSize: 11 }}
                      >
                        All Previous ({overallStats.answered})
                      </button>
                    </div>
                  </div>
                )}
            </div>
          );
        })}
      </div>

      {/* Bottom Action Buttons */}
      {!submitted && (
        <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, paddingTop: 8 }}>
          <button
            type="button"
            disabled={last5Count === 0}
            onClick={() => openScope('last5')}
            className="btn"
            style={{ height: 38, padding: '0 16px', fontSize: 13, fontWeight: 600, opacity: last5Count === 0 ? 0.5 : 1 }}
          >
            See Latest {last5Count || 5} Results
          </button>
          <button
            type="button"
            disabled={overallStats.answered === 0}
            onClick={() => openScope('answered')}
            className="btn"
            style={{ height: 38, padding: '0 16px', fontSize: 13, fontWeight: 600, opacity: overallStats.answered === 0 ? 0.5 : 1 }}
          >
            See All Previous ({overallStats.answered})
          </button>
          <button
            type="button"
            onClick={() => openScope('all')}
            style={{
              height: 38,
              padding: '0 20px',
              borderRadius: 10,
              border: 0,
              cursor: 'pointer',
              background: 'var(--accent)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            Submit All {totalCount}
          </button>
        </div>
      )}

      {/* Pagination Bar (auto-enabled when > 50 questions, e.g. 400 English MCQs) */}
      {shouldPaginate && (
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, padding: '10px 14px' }}>
          <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>
            Showing {visibleQuestions.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, visibleQuestions.length)} of {visibleQuestions.length}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn"
              disabled={safePage <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ height: 30, padding: '0 10px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--ink)' }}>
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              className="btn"
              disabled={safePage >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ height: 30, padding: '0 10px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
