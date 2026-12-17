import React, { useState, useEffect, useRef } from 'react';
import {
  BarChart3,
  Check,
  Copy,
  FlaskConical,
  Lightbulb,
  Play,
  RotateCcw,
} from 'lucide-react';
import { DataQaTopic } from '../data/dataAndQa';
import { getDataQaExtra } from '../data/dataQaPractice';
import { runPythonCode } from '../utils/pyodideRunner';
import { AskChatGptButton } from './AskChatGptButton';
import { BookmarkNotesBar } from './BookmarkNotesBar';

interface DataQaViewProps {
  topic: DataQaTopic;
  hasPrev?: boolean;
  hasNext?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  renderInline: (text: string) => React.ReactNode;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  note?: string;
  onChangeNote?: (val: string) => void;
}

export const DataQaView: React.FC<DataQaViewProps> = ({
  topic,
  renderInline,
  bookmarked = false,
  onToggleBookmark,
  note = '',
  onChangeNote,
}) => {
  const extra = getDataQaExtra(topic.id, topic.track, topic.title, topic.code);
  const isPythonSnippet =
    !/\b(import\s+\{.*\}\s+from|await\s+page\.|cy\.|runs-on:|npx\s+playwright)\b/i.test(topic.code);
  const [tab, setTab] = useState<'code' | 'try'>('code');
  const [draft, setDraft] = useState(topic.code);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<{ text: string; isErr: boolean } | null>(null);
  const [activeQIdx, setActiveQIdx] = useState<number | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTab('code');
    setDraft(topic.code);
    setOutput(null);
    setActiveQIdx(null);
  }, [topic.id, topic.code]);

  const levelClass =
    topic.level === 'Beginner'
      ? 'diff-easy'
      : topic.level === 'Intermediate'
      ? 'diff-medium'
      : 'diff-hard';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tab === 'code' ? topic.code : draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRun = async () => {
    setRunning(true);
    setOutput(null);
    const res = await runPythonCode(draft);
    setOutput(res);
    setRunning(false);
  };

  const maxChartVal = Math.max(...extra.chartData.map((d) => d.value), 1);

  return (
    <div className="py-view">
      {/* Left: Core Concepts + Practice Question Set + Interview One-Liners */}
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
            <FlaskConical size={14} /> {topic.track} · #{topic.id}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <AskChatGptButton
              title={topic.title.replace(/`/g, '')}
              context={topic.summary}
              code={topic.code}
              compact
            />
            <span className={`diff-badge ${levelClass}`}>{topic.level}</span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {topic.title.replace(/`/g, '')}
        </h1>

        <p className="py-prose" style={{ margin: 0, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          {renderInline(topic.summary)}
        </p>

        {onToggleBookmark && onChangeNote && (
          <BookmarkNotesBar
            itemKey={`${topic.track}:${topic.id}`}
            bookmarked={bookmarked}
            onToggleBookmark={onToggleBookmark}
            note={note}
            onChangeNote={onChangeNote}
          />
        )}

        <div
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line)',
            borderRadius: 10,
            padding: '13px 15px',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
            Core Concepts
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 7 }}>
            {topic.keyPoints.map((pt, i) => (
              <li key={i} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                {renderInline(pt)}
              </li>
            ))}
          </ul>
        </div>

        {/* Practice Questions (Basic -> Advanced) */}
        <div
          style={{
            border: '1px solid var(--line)',
            borderRadius: 10,
            background: 'var(--surface)',
            overflow: 'hidden',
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
            Practice Questions · Basic → Advanced ({extra.questions.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {extra.questions.map((q, idx) => (
              <div
                key={idx}
                style={{
                  padding: '11px 13px',
                  borderTop: idx === 0 ? 'none' : '1px solid var(--line)',
                  background: activeQIdx === idx ? 'var(--accent-soft)' : 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span
                    className={`diff-badge ${
                      q.level === 'Basic' ? 'diff-easy' : q.level === 'Intermediate' ? 'diff-medium' : 'diff-hard'
                    }`}
                  >
                    {q.level}
                  </span>
                  {isPythonSnippet && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveQIdx(idx);
                        setDraft(q.starterCode);
                        setTab('try');
                        setOutput(null);
                        setTimeout(() => {
                          editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 40);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--line-2)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] text-[11.5px] font-semibold cursor-pointer transition-colors"
                    >
                      Load in Try Editor →
                    </button>
                  )}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                  Q{idx + 1}. {renderInline(q.question)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  <strong>Hint:</strong> {renderInline(q.hint)}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 11.5,
                    color: 'var(--b-ink)',
                    background: 'var(--surface-2)',
                    borderRadius: 6,
                    padding: '6px 8px',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  <strong>Expected Result:</strong>{'\n'}{q.expectedOutput}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Interview One-Liners */}
        {extra.oneLiners && extra.oneLiners.length > 0 && (
          <div
            style={{
              border: '1px solid var(--line)',
              borderRadius: 10,
              background: 'var(--surface)',
              overflow: 'hidden',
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
              Interview One-Liners · Frequently Asked ({extra.oneLiners.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {extra.oneLiners.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '9px 12px',
                    borderTop: idx === 0 ? 'none' : '1px solid var(--line)',
                    fontSize: 12.5,
                    lineHeight: 1.5,
                  }}
                >
                  <div style={{ fontWeight: 700, color: 'var(--ink)' }}>• {renderInline(item.q)}</div>
                  <div style={{ color: 'var(--ink-2)', marginTop: 2 }}>{renderInline(item.a)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            background: 'var(--b-soft)',
            border: '1px solid var(--b-side)',
            borderRadius: 10,
            padding: '11px 14px',
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <Lightbulb size={16} style={{ color: 'var(--b-ink)', flex: 'none', marginTop: 2 }} />
          <div className="py-prose" style={{ fontSize: 13, color: 'var(--b-ink)', lineHeight: 1.55 }}>
            <strong>Interview Tip: </strong>
            {renderInline(topic.tip)}
          </div>
        </div>
      </section>

      {/* Right: Graph Visual + Interactive Try & Run Editor */}
      <section ref={editorRef} className="card code-card" style={{ minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Graph / Chart Visual */}
        <div
          style={{
            padding: '13px 15px',
            borderBottom: '1px solid var(--line)',
            background: 'var(--surface-2)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--accent)',
              marginBottom: 10,
            }}
          >
            <BarChart3 size={14} />
            <span>{extra.chartTitle}</span>
          </div>

          {extra.chartType === 'bar' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {extra.chartData.map((d, idx) => {
                const barColor =
                  d.tone === 'ok' ? 'var(--b)' : d.tone === 'warn' ? 'var(--c)' : 'var(--accent)';
                const widthPct = Math.max(2, Math.round((d.value / maxChartVal) * 100));
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12 }}>
                    <span style={{ width: 115, flex: 'none', fontWeight: 600, color: 'var(--ink-2)' }}>
                      {d.label}
                    </span>
                    <div style={{ flex: 1, height: 10, borderRadius: 99, background: 'var(--surface-3)', overflow: 'hidden' }}>
                      <div style={{ width: `${widthPct}%`, height: '100%', background: barColor, borderRadius: 99 }} />
                    </div>
                    <span style={{ width: 76, textAlign: 'right', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)' }}>
                      {d.display}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <svg viewBox="0 0 360 110" style={{ width: '100%', height: 105, display: 'block' }}>
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                points={extra.chartData
                  .map((d, i) => {
                    const x = 30 + (i * 300) / Math.max(1, extra.chartData.length - 1);
                    const y = 85 - (d.value / maxChartVal) * 65;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
              {extra.chartData.map((d, i) => {
                const x = 30 + (i * 300) / Math.max(1, extra.chartData.length - 1);
                const y = 85 - (d.value / maxChartVal) * 65;
                const dotColor = d.tone === 'ok' ? 'var(--b)' : d.tone === 'warn' ? 'var(--c)' : 'var(--accent)';
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r="4.5" fill={dotColor} />
                    <text x={x} y={102} textAnchor="middle" fontSize="9.5" fill="var(--muted)">
                      {d.label}
                    </text>
                    <text x={x} y={y - 8} textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--ink)">
                      {d.display}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>{extra.chartCaption}</div>
        </div>

        {/* Code Example / Try & Run Tabs */}
        <div className="card-head">
          <div className="card-tabs">
            <button
              className={`tab-btn ${tab === 'code' ? 'active' : ''}`}
              onClick={() => setTab('code')}
            >
              Code Example
            </button>
            {isPythonSnippet && (
              <button
                className={`tab-btn ${tab === 'try' ? 'active' : ''}`}
                onClick={() => setTab('try')}
              >
                Try &amp; Run
              </button>
            )}
          </div>
          <button
            className="icon-btn"
            onClick={handleCopy}
            title="Copy code"
            aria-label="Copy code"
            style={{ width: 28, height: 28 }}
          >
            {copied ? <Check size={14} style={{ color: 'var(--ok)' }} /> : <Copy size={14} />}
          </button>
        </div>

        {tab === 'code' || !isPythonSnippet ? (
          <div className="code" style={{ padding: '10px 0', overflowY: 'auto' }}>
            {topic.code.split('\n').map((line, i) => (
              <div key={i + 1} className="code-line">
                <span className="cnum">{i + 1}</span>
                <span style={{ whiteSpace: 'pre-wrap' }}>{line || ' '}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', background: 'var(--code-bg)', height: 190, maxHeight: 240, overflow: 'hidden' }}>
              <div
                aria-hidden="true"
                style={{
                  padding: '12px 0',
                  minWidth: 34,
                  textAlign: 'right',
                  userSelect: 'none',
                  fontFamily: 'var(--mono)',
                  fontSize: 12,
                  lineHeight: 1.6,
                  color: '#636366',
                  borderRight: '1px solid var(--code-line)',
                  paddingRight: 8,
                  overflow: 'hidden',
                }}
              >
                {draft.split('\n').map((_, idx) => (
                  <div key={idx}>{idx + 1}</div>
                ))}
              </div>
              <textarea
                className="code-editor"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                spellCheck={false}
                aria-label="Python code editor"
                placeholder="Write or edit Python code here..."
                style={{ flex: 1, height: '100%', paddingLeft: 10, lineHeight: 1.6 }}
              />
            </div>
            <div className="run-bar">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-2)] text-[var(--ink-2)] text-xs font-semibold cursor-pointer"
                onClick={() => {
                  setDraft(activeQIdx !== null ? extra.questions[activeQIdx].starterCode : topic.code);
                  setOutput(null);
                }}
              >
                <RotateCcw size={12} /> Reset
              </button>
              <button
                type="button"
                className="play-btn"
                onClick={handleRun}
                disabled={running}
                style={{ height: 28, fontSize: 12, padding: '0 12px' }}
              >
                <Play size={12} /> {running ? 'Running...' : 'Run Code'}
              </button>
            </div>
            {output && (
              <div style={{ borderTop: '1px solid var(--line)', background: 'var(--code-bg)', padding: '10px 14px' }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: output.isErr ? '#fca5a5' : '#86efac', marginBottom: 4 }}>
                  {output.isErr ? 'Runner Notice' : 'Output'}
                </div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: output.isErr ? '#fecaca' : '#34d399', whiteSpace: 'pre-wrap' }}>
                  {output.text}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
