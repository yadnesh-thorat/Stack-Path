import React from 'react';
import { ChevronLeft, ChevronRight, FlaskConical, Lightbulb } from 'lucide-react';
import { DataQaTopic } from '../data/dataAndQa';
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
  const levelClass =
    topic.level === 'Beginner'
      ? 'diff-easy'
      : topic.level === 'Intermediate'
      ? 'diff-medium'
      : 'diff-hard';

  return (
    <div className="py-view">
      {/* Left: Theory & Breakdown */}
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

      {/* Right: Code / Tooling Snippet */}
      <section className="card code-card" style={{ minHeight: 0 }}>
        <div className="card-head">
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>{topic.track} · Code Example</span>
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
        <div className="code" style={{ padding: '14px 16px', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
          {topic.code}
        </div>
      </section>
    </div>
  );
};
