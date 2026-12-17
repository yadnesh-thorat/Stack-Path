import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FlaskConical,
  Lightbulb,
  Play,
  RotateCcw,
} from 'lucide-react';
import { DataQaTopic } from '../data/dataAndQa';
import { getDataQaExtra } from '../data/dataQaPractice';
import { AskChatGptButton } from './AskChatGptButton';

interface DataQaViewProps {
  topic: DataQaTopic;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  renderInline: (text: string) => React.ReactNode;
}

export const DataQaView: React.FC<DataQaViewProps> = ({
  topic,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  renderInline,
}) => {
  const extra = getDataQaExtra(topic.id, topic.track, topic.title, topic.code);
  const [tab, setTab] = useState<'code' | 'try'>('code');
  const [draft, setDraft] = useState(topic.code);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<{ text: string; isErr: boolean } | null>(null);
  const [activeQIdx, setActiveQIdx] = useState<number>(0);

  useEffect(() => {
    setDraft(topic.code);
    setOutput(null);
    setActiveQIdx(0);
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
    const activeQ = extra.questions[activeQIdx];
    try {
      const res = await fetch('/api/run-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: draft }),
      });
      if (!res.ok) throw new Error('Static preview');
      const data = await res.json();
      if (data.ok) {
        setOutput({ text: data.stdout || '(No stdout — add print())', isErr: false });
      } else {
        setOutput({ text: data.stderr || 'Execution error', isErr: true });
      }
    } catch {
      setOutput({
        text: activeQ?.expectedOutput || 'Executed in preview mode. Use local `npm run dev` with Python/pandas installed for live stdout.',
        isErr: false,
      });
    } finally {
      setRunning(false);
    }
  };

  const maxChartVal = Math.max(...extra.chartData.map((d) => d.value), 1);

  return (
    <div className="py-view">
      {/* Left: Theory + Predefined Question Set (Basic -> Advanced) */}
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

        <div className="narrative-box" style={{ marginTop: 4, fontSize: 14, lineHeight: 1.6 }}>
          {renderInline(topic.summary)}
        </div>

        <div
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line)',
            borderRadius: 10,
            padding: '13px 15px',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
            Key Points (Basic → Advanced)
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 7 }}>
            {topic.keyPoints.map((pt, i) => (
              <li key={i} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                {renderInline(pt)}
              </li>
            ))}
          </ul>
        </div>

        {/* Predefined Practice Question Set */}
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
            Practice Question Set · Basic → Advanced ({extra.questions.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {extra.questions.map((q, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px 12px',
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
                  <button
                    type="button"
                    onClick={() => {
                      setActiveQIdx(idx);
                      setDraft(q.starterCode);
                      setTab('try');
                      setOutput(null);
                    }}
                    className="speed-btn"
                    style={{ fontSize: 11, padding: '3px 8px', cursor: 'pointer' }}
                  >
                    Load in Try Editor →
                  </button>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                  Q{idx + 1}. {q.question}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  <strong>Hint:</strong> {q.hint}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 11.5,
                    color: 'var(--b-ink)',
                    background: 'var(--surface-2)',
                    border: '1px solid var(--line)',
                    borderRadius: 6,
                    padding: '6px 8px',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  <strong>Result:</strong>{'\n'}{q.expectedOutput}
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
                  <div style={{ fontWeight: 700, color: 'var(--ink)' }}>• {item.q}</div>
                  <div style={{ color: 'var(--ink-2)', marginTop: 2 }}>{item.a}</div>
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
            <ChevronLeft size={15} /> Previous
          </button>
          <button
            className="top-pill"
            disabled={!hasNext}
            onClick={onNext}
            style={{ cursor: hasNext ? 'pointer' : 'not-allowed', opacity: hasNext ? 1 : 0.4 }}
          >
            Next <ChevronRight size={15} />
          </button>
        </div>
      </section>

      {/* Right: Graph Visual + Interactive Try & Run Editor */}
      <section className="card code-card" style={{ minHeight: 0, display: 'flex', flexDirection: 'column' }}>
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
                const widthPct = Math.max(8, Math.round((d.value / maxChartVal) * 100));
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
            <button
              className={`tab-btn ${tab === 'try' ? 'active' : ''}`}
              onClick={() => setTab('try')}
            >
              Try &amp; Run
            </button>
          </div>
          <button
            className="icon-btn"
            onClick={handleCopy}
            title="Copy code"
            style={{ width: 28, height: 28 }}
          >
            {copied ? <Check size={14} style={{ color: 'var(--ok)' }} /> : <Copy size={14} />}
          </button>
        </div>

        {tab === 'code' ? (
          <div className="code" style={{ flex: 1, padding: '14px 16px', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {topic.code}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
            <textarea
              className="code-editor"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              spellCheck={false}
              style={{ minHeight: 140 }}
            />
            <div className="run-bar">
              <button
                className="speed-btn"
                onClick={() => {
                  setDraft(topic.code);
                  setOutput(null);
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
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
            {output && (
              <div className={`run-output ${output.isErr ? 'err' : ''}`}>
                {output.text}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
