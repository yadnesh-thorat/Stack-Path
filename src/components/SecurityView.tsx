import React, { useState } from 'react';
import { Check, Copy, Lightbulb, ShieldCheck } from 'lucide-react';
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
}

export const SecurityView: React.FC<SecurityViewProps> = ({
  topic,
  renderInline,
  bookmarked,
  onToggleBookmark,
  note,
  onChangeNote,
}) => {
  const [copied, setCopied] = useState(false);

  const levelClass =
    topic.level === 'Beginner' ? 'diff-easy' : topic.level === 'Intermediate' ? 'diff-medium' : 'diff-hard';

  const handleCopy = () => {
    navigator.clipboard?.writeText(topic.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="py-view">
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
            <AskChatGptButton
              title={topic.title}
              context={topic.summary}
              language="IT Security"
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

        <div style={{ border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface)', overflow: 'hidden' }}>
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

      <section className="py-pane" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-2)' }}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--accent)',
              marginBottom: 10,
            }}
          >
            Visual Concept · {topic.visual.title}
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
    </div>
  );
};
