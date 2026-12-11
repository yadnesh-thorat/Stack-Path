import React from 'react';
import { GitBranch, GitCommit, HardDrive, Cloud, Archive, Terminal } from 'lucide-react';
import { GitQuestion, GitStep } from '../data/gitQuestions';

interface GitVisualStageProps {
  question: GitQuestion;
  step: GitStep;
}

export const GitVisualStage: React.FC<GitVisualStageProps> = ({ question, step }) => {
  const hasAreas =
    step.working !== undefined ||
    step.staging !== undefined ||
    step.repo !== undefined ||
    step.remote !== undefined;

  return (
    <div className="stage-grid">
      {/* Terminal Command Banner */}
      <div
        className="viz-panel"
        style={{
          background: 'var(--code-bg)',
          color: 'var(--code-ink)',
          borderColor: 'var(--code-line)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Terminal size={16} style={{ color: '#34d399', flex: 'none' }} />
          <code style={{ fontFamily: 'var(--mono)', fontSize: 13.5, color: '#f8fafc' }}>
            $ {step.cmd}
          </code>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 6,
            background: '#1e293b',
            color: '#94a3b8',
          }}
        >
          Q{question.id} · {question.part.split(':')[0]}
        </span>
      </div>

      {/* Commit Graph & Branch Pointers */}
      {step.commits && (
        <div className="viz-panel">
          <div className="viz-panel-head">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <GitBranch size={14} style={{ color: 'var(--accent)' }} /> Commit History &amp; Pointers
            </span>
            {step.head && (
              <span
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 11.5,
                  padding: '2px 8px',
                  borderRadius: 6,
                  background: 'var(--a-soft)',
                  color: 'var(--a-ink)',
                }}
              >
                HEAD → {step.head}
              </span>
            )}
          </div>

          <div style={{ position: 'relative', height: 175, width: '100%' }}>
            <svg
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
              viewBox="0 0 100 175"
              preserveAspectRatio="none"
            >
              {step.commits.map((c) => {
                const lines = [];
                if (c.parent) {
                  const p = step.commits!.find((n) => n.id === c.parent);
                  if (p) {
                    lines.push(
                      <line
                        key={`${c.id}-${p.id}`}
                        x1={p.x}
                        y1={p.y + 18}
                        x2={c.x}
                        y2={c.y + 18}
                        stroke="var(--line-2)"
                        strokeWidth="0.9"
                      />
                    );
                  }
                }
                if (c.parent2) {
                  const p2 = step.commits!.find((n) => n.id === c.parent2);
                  if (p2) {
                    lines.push(
                      <line
                        key={`${c.id}-${p2.id}`}
                        x1={p2.x}
                        y1={p2.y + 18}
                        x2={c.x}
                        y2={c.y + 18}
                        stroke="var(--b)"
                        strokeDasharray="1.5 1"
                        strokeWidth="0.9"
                      />
                    );
                  }
                }
                return lines;
              })}
            </svg>

            {step.commits.map((c) => {
              const ptrs = (step.branches || []).filter((b) => b.target === c.id);
              const toneClass =
                c.tone === 'ok'
                  ? 'hl-ok'
                  : c.tone === 'active'
                  ? 'hl-a'
                  : c.tone === 'warn'
                  ? 'hl-a'
                  : c.tone === 'muted'
                  ? 'hl-muted'
                  : '';

              return (
                <div
                  key={c.id}
                  style={{
                    position: 'absolute',
                    left: `${c.x}%`,
                    top: c.y,
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  {ptrs.length > 0 && (
                    <div style={{ position: 'absolute', top: -24, display: 'flex', gap: 4, whiteSpace: 'nowrap' }}>
                      {ptrs.map((b) => (
                        <span
                          key={b.name}
                          className={`ptr-tag ${b.name === 'main' ? '' : 'teal'}`}
                        >
                          {b.name}
                        </span>
                      ))}
                    </div>
                  )}
                  <div
                    className={`cell-box ${toneClass}`}
                    style={{
                      minWidth: 42,
                      width: 42,
                      height: 38,
                      borderRadius: '50%',
                      fontSize: 12.5,
                      borderColor: c.tone === 'warn' ? 'var(--warn)' : undefined,
                      color: c.tone === 'warn' ? 'var(--warn)' : undefined,
                    }}
                  >
                    {c.id}
                  </div>
                  <span
                    style={{
                      marginTop: 4,
                      fontSize: 10.5,
                      fontFamily: 'var(--mono)',
                      color: 'var(--muted)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {c.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3-Area + Remote + Stash Animated Workflow */}
      {hasAreas && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 10,
          }}
        >
          {step.working !== undefined && (
            <div className="viz-panel" style={{ padding: 12 }}>
              <div className="viz-panel-head" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <HardDrive size={13} /> Working Dir
                </span>
              </div>
              <AreaList items={step.working} empty="Clean tree" tone="amber" />
            </div>
          )}

          {step.staging !== undefined && (
            <div className="viz-panel" style={{ padding: 12 }}>
              <div className="viz-panel-head" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <GitCommit size={13} /> Staging Area
                </span>
              </div>
              <AreaList items={step.staging} empty="Nothing staged" tone="a" />
            </div>
          )}

          {step.repo !== undefined && (
            <div className="viz-panel" style={{ padding: 12 }}>
              <div className="viz-panel-head" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <GitBranch size={13} /> Local .git
                </span>
              </div>
              <AreaList items={step.repo} empty="Empty repo" tone="b" />
            </div>
          )}

          {step.remote !== undefined && (
            <div className="viz-panel" style={{ padding: 12 }}>
              <div className="viz-panel-head" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Cloud size={13} /> GitHub origin
                </span>
              </div>
              <AreaList items={step.remote} empty="No remote" tone="b" />
            </div>
          )}

          {step.stash !== undefined && step.stash.length > 0 && (
            <div className="viz-panel" style={{ padding: 12 }}>
              <div className="viz-panel-head" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Archive size={13} /> Stash Stack
                </span>
              </div>
              <AreaList items={step.stash} empty="Empty" tone="amber" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AreaList: React.FC<{ items: string[]; empty: string; tone: 'a' | 'b' | 'amber' }> = ({
  items,
  empty,
  tone,
}) => {
  if (items.length === 0) {
    return (
      <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>
        [ {empty} ]
      </div>
    );
  }
  const bg = tone === 'a' ? 'var(--a-soft)' : tone === 'b' ? 'var(--b-soft)' : 'var(--c-soft)';
  const fg = tone === 'a' ? 'var(--a-ink)' : tone === 'b' ? 'var(--b-ink)' : 'var(--c-ink)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((it, i) => (
        <div
          key={i}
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
  );
};
