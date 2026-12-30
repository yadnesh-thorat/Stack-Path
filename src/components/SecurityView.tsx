import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Check, ChevronDown, Copy, Lightbulb, PanelRightClose, PanelRightOpen, ShieldCheck } from 'lucide-react';
import { SecurityTopic } from '../data/securityTopics';
import { AskChatGptButton } from './AskChatGptButton';
import { BookmarkNotesBar } from './BookmarkNotesBar';

interface SecurityViewProps {
  topic: SecurityTopic;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  renderInline: (text: string) => React.ReactNode;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onChangeNote: (val: string) => void;
  selectedQaIdx?: number | null;
  trackLabel?: string;
}

export const SecurityView: React.FC<SecurityViewProps> = ({
  topic,
  renderInline,
  bookmarked,
  onToggleBookmark,
  note,
  onChangeNote,
  selectedQaIdx,
  trackLabel = 'IT Security',
}) => {
  const [copied, setCopied] = useState(false);
  const [openQa, setOpenQa] = useState<Set<number>>(() => new Set([0]));
  const [qaFilter, setQaFilter] = useState<'all' | 'Basic' | 'Advanced'>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState<boolean>(false);
  const [rightPct, setRightPct] = useState<number>(() => {
    const saved = Number(localStorage.getItem('LayerUp_sec_right_pct'));
    return saved >= 12 && saved <= 75 ? saved : 44;
  });

  const startDrag = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    const onMove = (mv: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pctFromRight = ((rect.right - mv.clientX) / rect.width) * 100;
      if (pctFromRight < 10) {
        setRightCollapsed(true);
        return;
      }
      setRightCollapsed(false);
      const clamped = Math.min(75, Math.max(12, Math.round(pctFromRight * 10) / 10));
      setRightPct(clamped);
      localStorage.setItem('LayerUp_sec_right_pct', String(clamped));
    };
    const onUp = () => {
      setDragging(false);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, []);

  useEffect(() => {
    setQaFilter('all');
    if (selectedQaIdx !== undefined && selectedQaIdx !== null && selectedQaIdx >= 0) {
      setOpenQa(new Set([selectedQaIdx]));
      setTimeout(() => {
        document.getElementById(`sec-qa-${topic.id}-${selectedQaIdx}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 60);
    } else {
      setOpenQa(new Set([0]));
    }
  }, [topic.id, selectedQaIdx]);

  const toggleQa = (idx: number) => {
    setOpenQa((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const levelClass =
    topic.level === 'Beginner' ? 'diff-easy' : topic.level === 'Intermediate' ? 'diff-medium' : 'diff-hard';

  const handleCopy = () => {
    navigator.clipboard?.writeText(topic.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const fullChatGptContext = [
    `Section: ${topic.category} · #${topic.id} (${topic.level})`,
    `Summary: ${topic.summary}`,
    `Core Concepts & Security Controls:\n${topic.keyPoints.map((p) => `- ${p}`).join('\n')}`,
    `Beginner Analogy: ${topic.analogy}`,
    topic.oneLiners.length > 0
      ? `Interview One-Liners:\n${topic.oneLiners.map((o) => `- Q: ${o.q}\n  A: ${o.a}`).join('\n')}`
      : '',
    `Interview Tip: ${topic.interviewTip}`,
    topic.visual.flow.length > 0
      ? `Visual Concept (${topic.visual.title}): ${topic.visual.flow.map((n) => (n.sub ? `${n.label} [${n.sub}]` : n.label)).join(' -> ')}\nCaption: ${topic.visual.caption}`
      : '',
    topic.interviewQA && topic.interviewQA.length > 0
      ? `Expected Interview Q&A (${topic.interviewQA.length} items):\n${topic.interviewQA.slice(0, 10).map((qa, i) => `Q${i + 1}: ${qa.q}\nA: ${qa.a}`).join('\n')}${topic.interviewQA.length > 10 ? `\n(...plus ${topic.interviewQA.length - 10} more Q&As in this section)` : ''}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <div
      ref={containerRef}
      className="py-view"
      style={{
        gridTemplateColumns: rightCollapsed
          ? 'minmax(0, 1fr)'
          : `minmax(200px, 1fr) 12px minmax(0, ${rightPct}%)`,
        gap: 0,
        userSelect: dragging ? 'none' : undefined,
      }}
    >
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
            <ShieldCheck size={14} /> {topic.category} · #{topic.id}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            {rightCollapsed && (
              <button
                type="button"
                className="btn"
                onClick={() => setRightCollapsed(false)}
                style={{ height: 26, padding: '0 9px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                title="Show Visual Concept panel"
              >
                <PanelRightOpen size={13} /> Show Visual
              </button>
            )}
            <AskChatGptButton
              title={topic.title}
              context={fullChatGptContext}
              language={`${trackLabel} · ${topic.codeLabel}`}
              code={topic.code}
              compact
            />
            <span className={`diff-badge ${levelClass}`}>{topic.level}</span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {topic.title}
        </h1>

        <p className="py-prose" style={{ margin: 0, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          {renderInline(topic.summary)}
        </p>

        <BookmarkNotesBar
          bookmarked={bookmarked}
          onToggleBookmark={onToggleBookmark}
          note={note}
          onChangeNote={onChangeNote}
        />

        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 10, padding: '12px 14px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
            Core Concepts &amp; Security Controls
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {topic.keyPoints.map((pt, i) => (
              <li key={i} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                {renderInline(pt)}
              </li>
            ))}
          </ul>
        </div>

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
          <div className="py-prose" style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.5 }}>
            <strong>Beginner Analogy: </strong>
            {renderInline(topic.analogy)}
          </div>
        </div>

        <div style={{ flexShrink: 0, border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface)', overflow: 'hidden' }}>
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
            Interview One-Liners · Frequently Asked ({topic.oneLiners.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {topic.oneLiners.map((item, idx) => (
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
                <div style={{ color: 'var(--ink-2)', marginTop: 2 }}>{renderInline(item.a)}</div>
              </div>
            ))}
          </div>
        </div>

        {topic.interviewQA && topic.interviewQA.length > 0 && (() => {
          const filteredQa = topic.interviewQA
            .map((item, origIdx) => ({ ...item, origIdx }))
            .filter((item) => qaFilter === 'all' || (item.level || 'Basic') === qaFilter);
          const basicCount = topic.interviewQA.filter((i) => (i.level || 'Basic') === 'Basic').length;
          const advCount = topic.interviewQA.filter((i) => i.level === 'Advanced').length;
          return (
          <div style={{ flexShrink: 0, border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface)', overflow: 'hidden' }}>
            <div
              style={{
                padding: '10px 12px',
                background: 'var(--surface-2)',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--accent)',
                  }}
                >
                  Expected Q&amp;A ({filteredQa.length})
                </span>
                <div style={{ display: 'inline-flex', gap: 4 }}>
                  {(['all', 'Basic', 'Advanced'] as const).map((lvl) => {
                    const active = qaFilter === lvl;
                    const label =
                      lvl === 'all'
                        ? `All (${topic.interviewQA!.length})`
                        : lvl === 'Basic'
                          ? `Basic (${basicCount})`
                          : `Advanced (${advCount})`;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setQaFilter(lvl)}
                        style={{
                          height: 22,
                          padding: '0 8px',
                          borderRadius: 999,
                          fontSize: 10.5,
                          fontWeight: 600,
                          cursor: 'pointer',
                          border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                          background: active ? 'var(--accent-soft)' : 'var(--surface)',
                          color: active ? 'var(--accent)' : 'var(--muted)',
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div style={{ display: 'inline-flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn"
                  style={{ height: 24, padding: '0 8px', fontSize: 11 }}
                  onClick={() => setOpenQa(new Set(filteredQa.map((i) => i.origIdx)))}
                >
                  Expand all
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ height: 24, padding: '0 8px', fontSize: 11 }}
                  onClick={() => setOpenQa(new Set())}
                >
                  Collapse all
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {filteredQa.map((item, displayIdx) => {
                const isOpen = openQa.has(item.origIdx);
                const itemLevel = item.level || 'Basic';
                return (
                  <div
                    key={item.origIdx}
                    id={`sec-qa-${topic.id}-${item.origIdx}`}
                    style={{
                      borderTop: displayIdx === 0 ? 'none' : '1px solid var(--line)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleQa(item.origIdx)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: 10,
                        padding: '10px 12px',
                        textAlign: 'left',
                        background: isOpen ? 'var(--accent-soft)' : 'transparent',
                        border: 0,
                        cursor: 'pointer',
                        color: 'var(--ink)',
                      }}
                    >
                      <span style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em',
                              color: 'var(--accent)',
                              fontFamily: 'var(--mono)',
                            }}
                          >
                            Q{item.origIdx + 1} · {item.tag}
                          </span>
                          <span
                            className={`diff-badge ${itemLevel === 'Basic' ? 'diff-easy' : 'diff-hard'}`}
                            style={{ fontSize: 9.5, padding: '1px 6px' }}
                          >
                            {itemLevel}
                          </span>
                        </span>
                        <span className="py-prose" style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.45 }}>
                          {renderInline(item.q)}
                        </span>
                      </span>
                      <ChevronDown
                        size={15}
                        style={{
                          flex: 'none',
                          marginTop: 4,
                          color: 'var(--muted)',
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 150ms ease',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        className="py-prose"
                        style={{
                          padding: '10px 12px 12px',
                          fontSize: 13,
                          lineHeight: 1.6,
                          color: 'var(--ink-2)',
                          background: 'var(--surface)',
                          borderTop: '1px solid var(--line)',
                        }}
                      >
                        <strong style={{ color: 'var(--b-ink)' }}>Answer: </strong>
                        {renderInline(item.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          );
        })()}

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
          <div className="py-prose" style={{ fontSize: 13, color: 'var(--b-ink)', lineHeight: 1.5 }}>
            <strong>Interview Tip: </strong>
            {renderInline(topic.interviewTip)}
          </div>
        </div>
      </section>

      {!rightCollapsed && (
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Drag to resize or minimize panels"
        title="Drag to resize (drag far right to minimize) · Double-click to reset"
        className="sec-split-handle"
        onMouseDown={startDrag}
        onDoubleClick={() => {
          setRightPct(44);
          localStorage.setItem('LayerUp_sec_right_pct', '44');
        }}
        style={{
          cursor: 'col-resize',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: dragging ? 'var(--accent-soft)' : 'transparent',
          borderRadius: 6,
          transition: 'background 120ms ease',
        }}
      >
        <div
          style={{
            width: 4,
            height: 52,
            borderRadius: 999,
            background: dragging ? 'var(--accent)' : 'var(--line-2)',
          }}
        />
      </div>
      )}

      {!rightCollapsed && (
      <section className="py-pane" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-2)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent)',
              }}
            >
              Visual Concept · {topic.visual.title}
            </div>
            <button
              type="button"
              onClick={() => setRightCollapsed(true)}
              className="btn"
              title="Minimize Visual Concept panel"
              style={{ height: 24, padding: '0 7px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4, flex: 'none' }}
            >
              <PanelRightClose size={13} /> Hide
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            {topic.visual.flow.map((node, idx, arr) => {
              const borderCol =
                node.tone === 'ok'
                  ? 'var(--b)'
                  : node.tone === 'warn'
                    ? 'var(--c)'
                    : node.tone === 'accent'
                      ? 'var(--accent)'
                      : 'var(--line-2)';
              const bgCol =
                node.tone === 'ok'
                  ? 'var(--b-soft)'
                  : node.tone === 'warn'
                    ? 'var(--c-soft)'
                    : node.tone === 'accent'
                      ? 'var(--accent-soft)'
                      : 'var(--surface)';
              return (
                <React.Fragment key={idx}>
                  <div
                    style={{
                      flex: '1 1 130px',
                      padding: '9px 11px',
                      borderRadius: 10,
                      border: `1.5px solid ${borderCol}`,
                      background: bgCol,
                    }}
                  >
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink)' }}>{node.label}</div>
                    {node.sub && (
                      <div style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--muted)', marginTop: 2 }}>
                        {node.sub}
                      </div>
                    )}
                  </div>
                  {idx < arr.length - 1 && (
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--muted)' }}>→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 9 }}>{topic.visual.caption}</div>
        </div>

        <div className="card-head">
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>Practical Security Reference</span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--muted)' }}>{topic.codeLabel}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="btn"
              style={{ height: 24, padding: '0 8px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}
              title="Copy snippet"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div className="code" style={{ flex: 1, padding: '16px 18px', whiteSpace: 'pre-wrap' }}>
          {topic.code}
        </div>
      </section>
      )}
    </div>
  );
};
