import React from 'react';
import { Cpu, Layers, Terminal } from 'lucide-react';
import { JsReactQuestion, JsReactStep } from '../data/jsReactQuestions';

interface JsReactVisualStageProps {
  question: JsReactQuestion;
  step: JsReactStep;
}

export const JsReactVisualStage: React.FC<JsReactVisualStageProps> = ({ question, step }) => {
  const hasEventLoop =
    step.stack !== undefined || step.microtasks !== undefined || step.macrotasks !== undefined;

  return (
    <div className="stage-grid">
      {/* Step Header Banner */}
      <div
        className="viz-panel"
        style={{
          borderLeft: '4px solid var(--accent)',
          padding: '11px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Cpu size={16} style={{ color: 'var(--accent)' }} />
          <span style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>
            {step.label}
          </span>
        </div>
        <span className="diff-badge diff-easy">{question.track}</span>
      </div>

      {/* Event Loop Visualizer */}
      {hasEventLoop && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 10,
          }}
        >
          <QueueBox title="Call Stack" items={step.stack || []} tone="a" empty="Empty" />
          <QueueBox title="Microtask Queue (Promises)" items={step.microtasks || []} tone="b" empty="Empty" />
          <QueueBox title="Macrotask Queue (Timers)" items={step.macrotasks || []} tone="amber" empty="Empty" />
        </div>
      )}

      {/* Scope / VDOM / Array Boxes */}
      {step.boxes && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 10,
          }}
        >
          {step.boxes.map((box, i) => (
            <div className="viz-panel" key={i} style={{ padding: 14 }}>
              <div className="viz-panel-head" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Layers size={13} /> {box.title}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {box.items.map((item, j) => (
                  <div
                    key={j}
                    style={{
                      padding: '6px 10px',
                      borderRadius: 7,
                      background: i % 2 === 0 ? 'var(--a-soft)' : 'var(--b-soft)',
                      color: i % 2 === 0 ? 'var(--a-ink)' : 'var(--b-ink)',
                      fontFamily: 'var(--mono)',
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Console / Output */}
      {step.output && step.output.length > 0 && (
        <div className="viz-panel" style={{ background: 'var(--code-bg)', borderColor: 'var(--code-line)' }}>
          <div className="viz-panel-head" style={{ marginBottom: 8, color: '#94a3b8' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Terminal size={13} style={{ color: '#34d399' }} /> Console / Render Output
            </span>
          </div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12.5, color: '#34d399', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {step.output.map((o, idx) => (
              <span
                key={idx}
                style={{
                  padding: '3px 9px',
                  borderRadius: 6,
                  background: '#1e293b',
                  border: '1px solid #334155',
                }}
              >
                {o}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const QueueBox: React.FC<{ title: string; items: string[]; tone: 'a' | 'b' | 'amber'; empty: string }> = ({
  title,
  items,
  tone,
  empty,
}) => {
  const bg = tone === 'a' ? 'var(--a-soft)' : tone === 'b' ? 'var(--b-soft)' : 'var(--c-soft)';
  const fg = tone === 'a' ? 'var(--a-ink)' : tone === 'b' ? 'var(--b-ink)' : 'var(--c-ink)';
  return (
    <div className="viz-panel" style={{ padding: 12 }}>
      <div className="viz-panel-head" style={{ marginBottom: 8 }}>
        <span>{title}</span>
      </div>
      {items.length === 0 ? (
        <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>[ {empty} ]</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {items.map((it, idx) => (
            <div
              key={idx}
              style={{
                padding: '6px 9px',
                borderRadius: 7,
                background: bg,
                color: fg,
                fontFamily: 'var(--mono)',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {it}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
