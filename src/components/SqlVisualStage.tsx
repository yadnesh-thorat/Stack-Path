import React from 'react';
import { Database, Table2 } from 'lucide-react';
import { SqlQuestion, SqlStep } from '../data/sqlQuestions';

interface SqlVisualStageProps {
  question: SqlQuestion;
  step: SqlStep;
}

export const SqlVisualStage: React.FC<SqlVisualStageProps> = ({ question, step }) => {
  const hlSet = new Set(step.highlightRows || []);

  return (
    <div className="stage-grid">
      {/* Active SQL Clause Banner */}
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
          <Database size={16} style={{ color: 'var(--accent)' }} />
          <span
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 13,
              fontWeight: 700,
              color: 'var(--accent)',
            }}
          >
            {step.clause}
          </span>
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}>
          Q{question.id} · {question.part.split(':')[0]}
        </span>
      </div>

      {/* Source Table with Animated Row Highlights */}
      <div className="viz-panel" style={{ overflowX: 'auto' }}>
        <div className="viz-panel-head">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Table2 size={14} /> Table: {step.sourceTable}
          </span>
          <span>{step.sourceRows.length} rows</span>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, fontFamily: 'var(--mono)' }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)', color: 'var(--muted)', textAlign: 'left' }}>
              {step.sourceCols.map((col) => (
                <th key={col} style={{ padding: '7px 10px', borderBottom: '1px solid var(--line)', fontWeight: 700 }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {step.sourceRows.map((row, rIdx) => {
              const isHl = hlSet.size === 0 || hlSet.has(rIdx);
              return (
                <tr
                  key={rIdx}
                  style={{
                    borderTop: '1px solid var(--line)',
                    background: hlSet.has(rIdx) ? 'var(--a-soft)' : 'transparent',
                    opacity: isHl ? 1 : 0.35,
                    transition: 'all 0.22s ease',
                  }}
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} style={{ padding: '7px 10px', color: 'var(--ink)' }}>
                      {cell === '' ? 'NULL' : String(cell)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Query Output Result Table */}
      {step.resultCols && step.resultCols.length > 0 && (
        <div className="viz-panel" style={{ overflowX: 'auto', borderColor: 'var(--b-side)' }}>
          <div className="viz-panel-head">
            <span style={{ color: 'var(--b-ink)' }}>Query Output</span>
            <span>{step.resultRows?.length || 0} row(s)</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, fontFamily: 'var(--mono)' }}>
            <thead>
              <tr style={{ background: 'var(--b-soft)', color: 'var(--b-ink)', textAlign: 'left' }}>
                {step.resultCols.map((col) => (
                  <th key={col} style={{ padding: '7px 10px', fontWeight: 700 }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(step.resultRows || []).map((row, rIdx) => (
                <tr key={rIdx} style={{ borderTop: '1px solid var(--line)' }}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} style={{ padding: '7px 10px', color: 'var(--ink)' }}>
                      {String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
