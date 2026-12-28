import React from 'react';
import { Database, Link2, Table2 } from 'lucide-react';
import { SqlQuestion, SqlStep } from '../data/sqlQuestions';
import { SQL_TABLES, extractReferencedTables } from '../data/sqlTables';

interface SqlVisualStageProps {
  question: SqlQuestion;
  step: SqlStep;
}

export const SqlVisualStage: React.FC<SqlVisualStageProps> = ({ question, step }) => {
  const hlSet = new Set(step.highlightRows || []);
  const tableRefs = extractReferencedTables(question.sql || '');
  const isJoinQuestion = tableRefs.length > 1;
  const uniqueJoinLabel = isJoinQuestion
    ? tableRefs
        .slice(1)
        .map((r) => `${r.joinType || 'INNER'} JOIN ${r.tableName}${r.alias.toLowerCase() !== r.tableName.toLowerCase() ? ` (${r.alias})` : ''}`)
        .join(' · ')
    : '';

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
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
          {isJoinQuestion && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 999,
                background: 'var(--a-soft)',
                color: 'var(--accent)',
              }}
            >
              <Link2 size={11} /> {tableRefs.length} Tables
            </span>
          )}
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}>
          Q{question.id} · {question.part.split(':')[0]}
        </span>
      </div>

      {/* JOIN Questions: Side-by-Side Source Tables */}
      {isJoinQuestion ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {uniqueJoinLabel && (
            <div
              style={{
                fontSize: 11.5,
                fontFamily: 'var(--mono)',
                color: 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                flexWrap: 'wrap',
                padding: '0 2px',
              }}
            >
              <Link2 size={12} style={{ color: 'var(--accent)' }} />
              <span>{uniqueJoinLabel}</span>
              {tableRefs[1]?.onClause && (
                <span
                  style={{
                    color: 'var(--b-ink)',
                    background: 'var(--b-soft)',
                    padding: '1px 7px',
                    borderRadius: 6,
                  }}
                >
                  ON {tableRefs[1].onClause}
                </span>
              )}
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                tableRefs.length === 2
                  ? 'repeat(auto-fit, minmax(260px, 1fr))'
                  : 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 10,
              alignItems: 'start',
            }}
          >
            {tableRefs.map((ref, idx) => {
              const def = SQL_TABLES[ref.tableKey];
              if (!def) return null;
              const isLeft = idx === 0;
              const cols = isLeft ? step.sourceCols : def.cols;
              const rows = isLeft ? step.sourceRows : def.rows;
              const badge = isLeft
                ? `LEFT${ref.alias.toLowerCase() !== ref.tableName.toLowerCase() ? ` · ${ref.alias}` : ''}`
                : `${ref.joinType || 'JOIN'}${ref.alias.toLowerCase() !== ref.tableName.toLowerCase() ? ` · ${ref.alias}` : ''}`;

              return (
                <div
                  key={`${ref.tableKey}-${ref.alias}-${idx}`}
                  className="viz-panel"
                  style={{
                    overflowX: 'auto',
                    borderColor: isLeft ? 'var(--accent)' : 'var(--line)',
                  }}
                >
                  <div className="viz-panel-head" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Table2 size={14} style={{ color: isLeft ? 'var(--accent)' : 'var(--muted)' }} />
                      <span>
                        {ref.tableName}
                        {ref.alias.toLowerCase() !== ref.tableName.toLowerCase() && (
                          <span style={{ color: 'var(--muted)', fontWeight: 500 }}> ({ref.alias})</span>
                        )}
                      </span>
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: 999,
                        background: isLeft ? 'var(--a-soft)' : 'var(--surface-2)',
                        color: isLeft ? 'var(--accent)' : 'var(--muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {badge}
                    </span>
                  </div>

                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: 11.5,
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    <thead>
                      <tr style={{ background: 'var(--surface-2)', color: 'var(--muted)', textAlign: 'left' }}>
                        {cols.map((col) => (
                          <th
                            key={col}
                            style={{
                              padding: '6px 8px',
                              borderBottom: '1px solid var(--line)',
                              fontWeight: 700,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row, rIdx) => {
                        const applyHl = isLeft && hlSet.size > 0;
                        const isHl = !applyHl || hlSet.has(rIdx);
                        return (
                          <tr
                            key={rIdx}
                            style={{
                              borderTop: '1px solid var(--line)',
                              background: isLeft && hlSet.has(rIdx) ? 'var(--a-soft)' : 'transparent',
                              opacity: isHl ? 1 : 0.35,
                              transition: 'all 0.22s ease',
                            }}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                style={{
                                  padding: '6px 8px',
                                  color: 'var(--ink)',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {cell === null || cell === undefined || cell === '' ? 'NULL' : String(cell)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Single Source Table with Animated Row Highlights */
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
                  <th
                    key={col}
                    style={{
                      padding: '7px 10px',
                      borderBottom: '1px solid var(--line)',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                    }}
                  >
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
                      <td key={cIdx} style={{ padding: '7px 10px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>
                        {cell === '' ? 'NULL' : String(cell)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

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
                  <th key={col} style={{ padding: '7px 10px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(step.resultRows || []).map((row, rIdx) => (
                <tr key={rIdx} style={{ borderTop: '1px solid var(--line)' }}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} style={{ padding: '7px 10px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>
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
