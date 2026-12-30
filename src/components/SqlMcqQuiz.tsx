import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Eye,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { SQL_MCQS_300, SqlMcqItem, SqlMcqKind } from '../data/sqlMcqs300';

const OPTION_LETTERS = ['A', 'B', 'C'] as const;
const ANS_KEY = 'LayerUp_sql_mcq300_answers_v1';
const ORD_KEY = 'LayerUp_sql_mcq300_order_v1';
const QRY_KEY = 'LayerUp_sql_mcq300_queries_v1';
const PAGE_SIZE = 25;

type ResultScope = 'none' | 'last5' | 'answered' | 'all';

function buildSqlCheckUrl(q: SqlMcqItem, userQuery: string, picked?: 0 | 1 | 2): string {
  const parts: string[] = [
    `I am practicing SQL MCQ #${q.id} (${q.category} · ${q.kind}).`,
    `Question: ${q.question}`,
  ];
  if (q.sql) {
    parts.push(`Given SQL:\n\`\`\`sql\n${q.sql}\n\`\`\``);
  }
  parts.push(
    `Options:\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}`
  );
  if (picked !== undefined) {
    parts.push(`My selected option: ${OPTION_LETTERS[picked]}) ${q.options[picked]}`);
  }
  if (userQuery.trim()) {
    parts.push(`Here is the SQL query I wrote:\n\`\`\`sql\n${userQuery.trim()}\n\`\`\``);
    parts.push(
      'Please check my SQL query for syntax errors, logic bugs, edge cases (NULLs, duplicates, ties), and performance. Tell me if it matches the expected output/answer, and show the improved version if needed.'
    );
  } else {
    parts.push(
      `Expected answer: ${OPTION_LETTERS[q.answer]}) ${q.options[q.answer]}\nExplanation: ${q.explanation}\n\nPlease explain this step-by-step with a small sample table and output.`
    );
  }
  return `https://chatgpt.com/?q=${encodeURIComponent(parts.join('\n\n'))}`;
}

const renderSqlInline = (text: string) => {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) =>
    part.startsWith('`') && part.endsWith('`')
      ? <code key={i} style={{ fontFamily: 'var(--mono)', fontSize: '0.92em', padding: '1px 5px', borderRadius: 4, background: 'var(--surface-3)', color: 'var(--ink)' }}>{part.slice(1, -1)}</code>
      : <React.Fragment key={i}>{part}</React.Fragment>
  );
};

export const SqlMcqQuiz: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, 0 | 1 | 2>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(ANS_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  });
  const [answeredOrder, setAnsweredOrder] = useState<number[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(ORD_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  });
  const [userQueries, setUserQueries] = useState<Record<number, string>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(QRY_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  });
  const [openEditors, setOpenEditors] = useState<Set<number>>(() => new Set());
  const [revealedIds, setRevealedIds] = useState<Set<number>>(() => new Set());
  const [resultScope, setResultScope] = useState<ResultScope>('none');
  const [kindFilter, setKindFilter] = useState<'All' | SqlMcqKind>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [resultFilter, setResultFilter] = useState<'all' | 'correct' | 'wrong' | 'unanswered'>('all');
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');

  const submitted = resultScope !== 'none';

  useEffect(() => {
    try {
      localStorage.setItem(ANS_KEY, JSON.stringify(answers));
    } catch { /* ignore */ }
  }, [answers]);

  useEffect(() => {
    try {
      localStorage.setItem(ORD_KEY, JSON.stringify(answeredOrder));
    } catch { /* ignore */ }
  }, [answeredOrder]);

  useEffect(() => {
    try {
      localStorage.setItem(QRY_KEY, JSON.stringify(userQueries));
    } catch { /* ignore */ }
  }, [userQueries]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(SQL_MCQS_300.map((q) => q.category)))],
    []
  );

  const scopeIdSet = useMemo(() => {
    if (resultScope === 'last5') return new Set(answeredOrder.slice(-5));
    if (resultScope === 'answered') return new Set(Object.keys(answers).map(Number));
    if (resultScope === 'all') return new Set(SQL_MCQS_300.map((q) => q.id));
    return new Set<number>();
  }, [resultScope, answeredOrder, answers]);

  const overallStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of SQL_MCQS_300) {
      const p = answers[q.id];
      if (p === undefined) unanswered++;
      else if (p === q.answer) correct++;
      else wrong++;
    }
    return { correct, wrong, unanswered, answered: correct + wrong };
  }, [answers]);

  const scopeStats = useMemo(() => {
    const list = SQL_MCQS_300.filter((q) => (resultScope === 'none' ? true : scopeIdSet.has(q.id)));
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of list) {
      const p = answers[q.id];
      if (p === undefined) unanswered++;
      else if (p === q.answer) correct++;
      else wrong++;
    }
    const total = list.length;
    return { correct, wrong, unanswered, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0 };
  }, [resultScope, scopeIdSet, answers]);

  const filteredQuestions = useMemo(() => {
    const s = search.trim().toLowerCase();
    return SQL_MCQS_300.filter((q) => {
      if (submitted && !scopeIdSet.has(q.id)) return false;
      if (!submitted && kindFilter !== 'All' && q.kind !== kindFilter) return false;
      if (!submitted && categoryFilter !== 'All' && q.category !== categoryFilter) return false;
      if (s && !q.question.toLowerCase().includes(s) && !(q.sql || '').toLowerCase().includes(s) && !q.category.toLowerCase().includes(s)) {
        return false;
      }
      if (submitted && resultFilter !== 'all') {
        const p = answers[q.id];
        if (resultFilter === 'correct' && p !== q.answer) return false;
        if (resultFilter === 'wrong' && (p === undefined || p === q.answer)) return false;
        if (resultFilter === 'unanswered' && p !== undefined) return false;
      }
      return true;
    });
  }, [submitted, scopeIdSet, kindFilter, categoryFilter, search, resultFilter, answers]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  useEffect(() => {
    setPage(1);
  }, [kindFilter, categoryFilter, search, resultScope, resultFilter]);

  const selectOption = (qId: number, optIdx: 0 | 1 | 2) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setAnsweredOrder((prev) => [...prev.filter((id) => id !== qId), qId]);
    setRevealedIds((prev) => {
      if (!prev.has(qId)) return prev;
      const next = new Set(prev);
      next.delete(qId);
      return next;
    });
  };

  const revealSingle = (qId: number) => {
    setRevealedIds((prev) => new Set(prev).add(qId));
  };

  const toggleEditor = (qId: number) => {
    setOpenEditors((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const scrollToNext = (currentId: number) => {
    const idx = pageQuestions.findIndex((q) => q.id === currentId);
    const nextQ = pageQuestions[idx + 1];
    if (nextQ) {
      document.getElementById(`sql-mcq-${nextQ.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    setUserQueries({});
    setRevealedIds(new Set());
    setOpenEditors(new Set());
    setResultScope('none');
    setResultFilter('all');
    setKindFilter('All');
    setCategoryFilter('All');
    setSearch('');
    setPage(1);
    try {
      localStorage.removeItem(ANS_KEY);
      localStorage.removeItem(ORD_KEY);
      localStorage.removeItem(QRY_KEY);
    } catch { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredPct = Math.round((overallStats.answered / SQL_MCQS_300.length) * 100);
  const last5Count = Math.min(5, answeredOrder.length);

  return (
    <div style={{ padding: 0, margin: 0, width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header */}
      <div style={{ flexShrink: 0, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 11 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Database size={14} /> SQL Practice · 500 MCQs · Theory, Bugs, Output &amp; Queries
            </div>
            <h1 style={{ margin: '4px 0 2px', fontSize: 21, letterSpacing: '-0.025em', color: 'var(--ink)' }}>
              500 SQL MCQs + Write Query &amp; ChatGPT Check
            </h1>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-2)' }}>
              Pick an option (<strong>A / B / C</strong>) to check inline, or click <strong>Write Query</strong> on any question to type your own SQL and verify it directly in <strong>ChatGPT</strong>.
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
                >
                  Last {last5Count || 5} Result
                </button>
                <button
                  type="button"
                  disabled={overallStats.answered === 0}
                  onClick={() => openScope('answered')}
                  className="btn"
                  style={{ height: 32, padding: '0 11px', fontSize: 12, fontWeight: 600, opacity: overallStats.answered === 0 ? 0.5 : 1 }}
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
                  Submit All 500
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

        {/* Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--muted)', marginBottom: 4, fontFamily: 'var(--mono)' }}>
            <span>Answered: {overallStats.answered} / {SQL_MCQS_300.length} · Correct: {overallStats.correct} · Wrong: {overallStats.wrong}</span>
            <span>{answeredPct}%</span>
          </div>
          <div style={{ height: 7, borderRadius: 999, background: 'var(--surface-3)', overflow: 'hidden' }}>
            <div style={{ width: `${answeredPct}%`, height: '100%', background: 'var(--accent)', transition: 'width 180ms ease' }} />
          </div>
        </div>

        {/* Search + Kind Filter + Category Filter */}
        {!submitted && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search 500 SQL MCQs (e.g. NULL, JOIN, RANK, DEADLOCK)..."
                style={{
                  flex: '1 1 240px',
                  height: 30,
                  padding: '0 10px',
                  borderRadius: 8,
                  border: '1px solid var(--line-2)',
                  background: 'var(--surface-2)',
                  color: 'var(--ink)',
                  fontSize: 12.5,
                }}
              />
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {(['All', 'Theory', 'Find Bug', 'Output', 'Query'] as const).map((k) => {
                  const active = kindFilter === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKindFilter(k)}
                      style={{
                        height: 28,
                        padding: '0 10px',
                        borderRadius: 999,
                        fontSize: 11.5,
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                        background: active ? 'var(--accent)' : 'var(--surface-2)',
                        color: active ? '#fff' : 'var(--ink-2)',
                      }}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {categories.map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    style={{
                      height: 24,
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
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Results Summary */}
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
                      : 'Final Score (All 500): '}
                  {scopeStats.correct} / {scopeStats.total} ({scopeStats.pct}%)
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Unanswered questions stay hidden so nothing is spoiled.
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
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {([
                { id: 'last5', label: `Latest ${last5Count || 5}` },
                { id: 'answered', label: `All Previous (${overallStats.answered})` },
                { id: 'all', label: 'All 500' },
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
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {([
                { id: 'all', label: `All (${scopeStats.total})` },
                { id: 'wrong', label: `Wrong (${scopeStats.wrong})` },
                { id: 'correct', label: `Correct (${scopeStats.correct})` },
                ...(resultScope === 'all' ? ([{ id: 'unanswered', label: `Unanswered (${scopeStats.unanswered})` }] as const) : []),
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
          const editorOpen = openEditors.has(q.id);
          const typedSql = userQueries[q.id] || '';

          return (
            <div
              key={q.id}
              id={`sql-mcq-${q.id}`}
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
              {/* Same-row Question + Inline Actions */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.45, flex: '1 1 280px', minWidth: 0 }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, fontWeight: 700, color: 'var(--accent)', marginRight: 8 }}>
                    Q{q.id}.
                  </span>
                  {renderSqlInline(q.question)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', flex: 'none' }}>
                  {showInlinePrompt && (
                    <>
                      <button
                        type="button"
                        onClick={() => revealSingle(q.id)}
                        style={{
                          height: 26,
                          padding: '0 9px',
                          borderRadius: 7,
                          border: '1px solid var(--accent)',
                          background: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          fontSize: 11.5,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <Eye size={13} /> See Result
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToNext(q.id)}
                        className="btn"
                        style={{ height: 26, padding: '0 8px', fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 3, whiteSpace: 'nowrap' }}
                      >
                        Next <ArrowDown size={12} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleEditor(q.id)}
                    className="btn"
                    style={{
                      height: 26,
                      padding: '0 9px',
                      fontSize: 11,
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      whiteSpace: 'nowrap',
                      borderColor: editorOpen ? 'var(--accent)' : undefined,
                      color: editorOpen ? 'var(--accent)' : undefined,
                    }}
                    title="Write your own SQL query & check it in ChatGPT"
                  >
                    <Code2 size={12} /> Write Query
                  </button>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 6, background: q.kind === 'Find Bug' ? 'var(--c-soft)' : q.kind === 'Output' ? 'var(--accent-soft)' : 'var(--surface-2)', color: q.kind === 'Find Bug' ? 'var(--c-ink)' : q.kind === 'Output' ? 'var(--accent)' : 'var(--muted)', border: '1px solid var(--line)' }}>
                    {q.kind}
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 6, background: 'var(--surface-2)', color: 'var(--muted)', border: '1px solid var(--line)' }}>
                    {q.category}
                  </span>
                </div>
              </div>

              {/* Optional SQL snippet */}
              {q.sql && (
                <pre className="code" style={{ margin: 0, padding: '10px 12px', borderRadius: 8, fontSize: 12, whiteSpace: 'pre-wrap' }}>
                  {q.sql}
                </pre>
              )}

              {/* 3 Options */}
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

              {/* Write Your Query + Auto-Send to ChatGPT */}
              {editorOpen && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, padding: '10px 12px', borderRadius: 9, background: 'var(--surface-2)', border: '1px solid var(--line-2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink)' }}>
                      Write your SQL query for Q{q.id}
                    </span>
                    <a
                      href={buildSqlCheckUrl(q, typedSql, picked)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '5px 11px',
                        borderRadius: 7,
                        background: 'var(--accent)',
                        color: '#fff',
                        fontSize: 11.5,
                        fontWeight: 700,
                        textDecoration: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <Sparkles size={13} />
                      {typedSql.trim() ? 'Check My Query in ChatGPT' : 'Explain in ChatGPT'}
                    </a>
                  </div>
                  <textarea
                    value={typedSql}
                    onChange={(e) => setUserQueries((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder={'SELECT ...\nFROM ...\nWHERE ...;'}
                    rows={4}
                    spellCheck={false}
                    style={{
                      width: '100%',
                      padding: '9px 11px',
                      borderRadius: 8,
                      border: '1px solid var(--line-2)',
                      background: 'var(--surface)',
                      color: 'var(--ink)',
                      fontFamily: 'var(--mono)',
                      fontSize: 12.5,
                      lineHeight: 1.5,
                      resize: 'vertical',
                    }}
                  />
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                    Clicking <strong>Check My Query in ChatGPT</strong> automatically includes the question, options, and your exact typed SQL query.
                  </div>
                </div>
              )}

              {/* Unanswered in submitted view: never spoil */}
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

              {/* Explanation */}
              {isRevealed && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12.5, lineHeight: 1.5, padding: '8px 10px', borderRadius: 8, background: 'var(--surface-2)', color: 'var(--ink-2)', border: '1px solid var(--line)' }}>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <strong style={{ color: isCorrect ? 'var(--b-ink)' : isWrong ? 'var(--c-ink)' : 'var(--muted)' }}>
                      {isCorrect ? 'Correct' : isWrong ? `Wrong (You picked ${OPTION_LETTERS[picked!]})` : 'Unanswered'} · Answer: {OPTION_LETTERS[q.answer]}
                    </strong>{' '}
                    — {q.explanation}
                  </div>
                  <a
                    href={buildSqlCheckUrl(q, typedSql, picked)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ height: 26, padding: '0 9px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}
                  >
                    <Sparkles size={12} style={{ color: 'var(--accent)' }} /> Ask ChatGPT
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination Bar */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, padding: '10px 14px' }}>
        <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>
          Showing {filteredQuestions.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filteredQuestions.length)} of {filteredQuestions.length}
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
    </div>
  );
};
