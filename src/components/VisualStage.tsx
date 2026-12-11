import React from 'react';
import { Lesson, TraceStep } from '../types';

interface VisualStageProps {
  lesson: Lesson;
  step: TraceStep;
}

export const VisualStage: React.FC<VisualStageProps> = ({ lesson, step }) => {
  const ptrsByIdx = new Map<number, { label: string; tone?: string }[]>();
  (step.pointers || []).forEach((p) => {
    const list = ptrsByIdx.get(p.index) || [];
    list.push({ label: p.label, tone: p.tone });
    ptrsByIdx.set(p.index, list);
  });

  const getCellTone = (idx: number) => {
    const ptrs = ptrsByIdx.get(idx);
    if (ptrs && ptrs.length > 0) {
      return ptrs[0].tone === 'teal' ? 'hl-b' : 'hl-a';
    }
    if (step.windowRange) {
      const [l, r] = step.windowRange;
      if (idx >= l && idx <= r) return 'hl-window';
    }
    return '';
  };

  const varEntries = Object.entries(step.vars || {});

  return (
    <div className="stage-grid">
      {/* Top: How to Think / Logic & Intuition Banner */}
      {lesson.howToThink && (
        <div
          className="viz-panel"
          style={{
            background: 'var(--surface)',
            borderLeft: '4px solid var(--accent)',
            padding: '12px 16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 6,
            }}
          >
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--accent)',
              }}
            >
              How to Think · {lesson.howToThink.pattern}
            </span>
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
              {lesson.howToThink.complexity}
            </span>
          </div>
          <div className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
            {lesson.howToThink.intuition}
          </div>
        </div>
      )}

      {/* Sample Input Header */}
      <div
        className="viz-panel"
        style={{
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--muted)',
            }}
          >
            Input
          </span>
          <code
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 12.5,
              color: 'var(--ink)',
              background: 'var(--surface-2)',
              padding: '3px 8px',
              borderRadius: 6,
              border: '1px solid var(--line)',
            }}
          >
            {lesson.sampleInput}
          </code>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 6,
            background: 'var(--surface-3)',
            color: 'var(--ink-2)',
            textTransform: 'capitalize',
          }}
        >
          {lesson.vizType.replace('-', ' ')}
        </span>
      </div>

      {/* Primary Array / String */}
      {step.array && (
        <div className="viz-panel">
          <div className="viz-panel-head">
            <span>{step.arrayLabel || 'Array / Sequence'}</span>
            <span>len = {step.array.length}</span>
          </div>
          <div className="array-row">
            {step.array.map((val, idx) => {
              const ptrs = ptrsByIdx.get(idx) || [];
              return (
                <div className="cell-wrap" key={idx}>
                  {ptrs.length > 0 && (
                    <div className="cell-ptr-top">
                      {ptrs.map((p, pi) => (
                        <span key={pi} className={`ptr-tag ${p.tone || ''}`}>
                          {p.label}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className={`cell-box ${getCellTone(idx)}`}>
                    {String(val)}
                  </div>
                  <span className="cell-idx">{idx}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Secondary Array */}
      {step.secondaryArray && (
        <div className="viz-panel">
          <div className="viz-panel-head">
            <span>{step.secondaryLabel || 'Result / Auxiliary'}</span>
            <span>len = {step.secondaryArray.length}</span>
          </div>
          <div className="array-row" style={{ paddingTop: 8, paddingBottom: 20 }}>
            {step.secondaryArray.map((val, idx) => (
              <div className="cell-wrap" key={idx}>
                <div className="cell-box hl-b">{String(val)}</div>
                <span className="cell-idx">{idx}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Binary Tree Visualizer */}
      {step.treeNodes && (
        <div className="viz-panel">
          <div className="viz-panel-head">
            <span>Binary Tree</span>
            <span>{step.treeNodes.length} nodes</span>
          </div>
          <div style={{ position: 'relative', height: 220, width: '100%' }}>
            <svg
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
              viewBox="0 0 100 220"
              preserveAspectRatio="none"
            >
              {step.treeNodes.map((n) => {
                if (!n.parentId) return null;
                const parent = step.treeNodes!.find((p) => p.id === n.parentId);
                if (!parent) return null;
                return (
                  <line
                    key={`${parent.id}-${n.id}`}
                    x1={parent.x}
                    y1={parent.y + 18}
                    x2={n.x}
                    y2={n.y + 18}
                    stroke="var(--line-2)"
                    strokeWidth="0.6"
                  />
                );
              })}
            </svg>
            {step.treeNodes.map((n) => (
              <div
                key={n.id}
                className={`cell-box ${n.state === 'active' ? 'hl-a' : n.state === 'visited' ? 'hl-b' : ''}`}
                style={{
                  position: 'absolute',
                  left: `${n.x}%`,
                  top: n.y,
                  transform: 'translateX(-50%)',
                  minWidth: 38,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  fontSize: 13.5,
                }}
              >
                {n.val}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Graph Visualizer */}
      {step.graphNodes && (
        <div className="viz-panel">
          <div className="viz-panel-head">
            <span>Graph (Nodes &amp; Edges)</span>
            <span>V = {step.graphNodes.length}, E = {step.graphEdges?.length || 0}</span>
          </div>
          <div style={{ position: 'relative', height: 195, width: '100%' }}>
            <svg
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
              viewBox="0 0 100 195"
              preserveAspectRatio="none"
            >
              {(step.graphEdges || []).map((e, ei) => {
                const u = step.graphNodes!.find((n) => n.id === e.from);
                const v = step.graphNodes!.find((n) => n.id === e.to);
                if (!u || !v) return null;
                return (
                  <line
                    key={ei}
                    x1={u.x}
                    y1={u.y + 18}
                    x2={v.x}
                    y2={v.y + 18}
                    stroke="var(--line-2)"
                    strokeWidth="0.7"
                  />
                );
              })}
            </svg>
            {step.graphNodes.map((n) => (
              <div
                key={n.id}
                className={`cell-box ${n.state === 'active' ? 'hl-a' : n.state === 'visited' ? 'hl-b' : ''}`}
                style={{
                  position: 'absolute',
                  left: `${n.x}%`,
                  top: n.y,
                  transform: 'translateX(-50%)',
                  minWidth: 38,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  fontSize: 13.5,
                }}
              >
                {n.id}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid (e.g. Rotting Oranges BFS) */}
      {step.grid && (
        <div className="viz-panel">
          <div className="viz-panel-head">
            <span>2D Grid State (0=Empty, 1=Fresh, 2=Rotten)</span>
            <span>
              {step.grid.length}×{step.grid[0]?.length || 0}
            </span>
          </div>
          <div
            style={{
              display: 'inline-grid',
              gridTemplateColumns: `repeat(${step.grid[0]?.length || 1}, 48px)`,
              gap: 8,
            }}
          >
            {step.grid.flatMap((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`cell-box ${
                    cell === 2 ? 'hl-a' : cell === 1 ? 'hl-ok' : 'hl-muted'
                  }`}
                  title={`(${r}, ${c})`}
                >
                  {cell === 2 ? '🍊' : cell === 1 ? '🍏' : '·'}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Stack / Queue / HashMap Split */}
      {(step.stack || step.queue || step.hashMap) && (
        <div className="ds-split">
          {step.stack && (
            <div className="viz-panel">
              <div className="viz-panel-head">
                <span>Stack (LIFO)</span>
                <span>size = {step.stack.length}</span>
              </div>
              <div className="stack-box">
                {step.stack.length === 0 ? (
                  <div
                    style={{
                      margin: 'auto',
                      fontSize: 12,
                      color: 'var(--muted)',
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    [ empty stack ]
                  </div>
                ) : (
                  step.stack.map((item, idx) => (
                    <div className="stack-item" key={idx}>
                      <span>{item}</span>
                      {idx === step.stack!.length - 1 && (
                        <span
                          style={{
                            fontSize: 10,
                            padding: '1px 6px',
                            borderRadius: 4,
                            background: 'var(--surface)',
                            color: 'var(--b-ink)',
                          }}
                        >
                          TOP
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {step.queue && (
            <div className="viz-panel">
              <div className="viz-panel-head">
                <span>Deque / Queue (FIFO)</span>
                <span>size = {step.queue.length}</span>
              </div>
              <div className="deque-row">
                {step.queue.length === 0 ? (
                  <div
                    style={{
                      margin: 'auto',
                      fontSize: 12,
                      color: 'var(--muted)',
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    deque([])
                  </div>
                ) : (
                  step.queue.map((item, idx) => (
                    <div className="cell-wrap" key={idx}>
                      <div
                        className={`cell-box ${idx === 0 ? 'hl-a' : 'hl-b'}`}
                        style={{ minWidth: 40, height: 38, fontSize: 13 }}
                      >
                        {item}
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 6,
                  fontSize: 11,
                  color: 'var(--muted)',
                  fontFamily: 'var(--mono)',
                }}
              >
                <span>← popleft()</span>
                <span>append() →</span>
              </div>
            </div>
          )}

          {step.hashMap && (
            <div className="viz-panel">
              <div className="viz-panel-head">
                <span>Hash Map / Set</span>
                <span>keys = {Object.keys(step.hashMap).length}</span>
              </div>
              <div className="map-grid">
                {Object.keys(step.hashMap).length === 0 ? (
                  <span
                    style={{
                      fontSize: 12,
                      color: 'var(--muted)',
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    {'{ empty }'}
                  </span>
                ) : (
                  Object.entries(step.hashMap).map(([k, v]) => (
                    <div className="map-entry" key={k}>
                      <span className="map-k">{k}</span>
                      <span className="map-v">{String(v)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Variables & Return Output */}
      {(varEntries.length > 0 || step.output !== undefined) && (
        <div className="viz-panel" style={{ padding: '12px 16px' }}>
          <div className="viz-panel-head" style={{ marginBottom: 8 }}>
            <span>Execution State</span>
            {step.output !== undefined && (
              <span
                style={{
                  background: 'var(--ok-soft)',
                  color: 'var(--ok)',
                  padding: '2px 8px',
                  borderRadius: 6,
                  fontFamily: 'var(--mono)',
                  textTransform: 'none',
                }}
              >
                return {step.output}
              </span>
            )}
          </div>
          <div className="vars-bar">
            {varEntries.map(([k, v]) => (
              <div className="var-pill" key={k}>
                <span>{k} =</span>
                <strong>{String(v)}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
