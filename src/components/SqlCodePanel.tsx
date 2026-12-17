import React, { useState, useEffect } from 'react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { SqlQuestion } from '../data/sqlQuestions';

interface SqlResult {
  cols: string[];
  rows: (string | number)[][];
  note?: string;
  isErr?: boolean;
}

function parseSqlLiteral(raw: string): string | number | null {
  const t = raw.trim();
  if (/^null$/i.test(t)) return null;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  const n = Number(t);
  return Number.isNaN(n) ? t : n;
}

function evalSimpleCondition(cond: string, cols: string[], row: (string | number)[]): boolean {
  const colIdx = (name: string) =>
    cols.findIndex((c) => c.toLowerCase() === name.trim().toLowerCase());

  const isNullMatch = cond.match(/^(\w+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (isNullMatch) {
    const idx = colIdx(isNullMatch[1]);
    if (idx < 0) return true;
    const val = row[idx];
    const isNull = val === null || val === undefined || String(val).toUpperCase() === 'NULL';
    return isNullMatch[2] ? !isNull : isNull;
  }

  const betweenMatch = cond.match(/^(\w+)\s+BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betweenMatch) {
    const idx = colIdx(betweenMatch[1]);
    if (idx < 0) return true;
    const v = Number(row[idx]);
    const lo = Number(parseSqlLiteral(betweenMatch[2]));
    const hi = Number(parseSqlLiteral(betweenMatch[3]));
    return !Number.isNaN(v) && v >= lo && v <= hi;
  }

  const inMatch = cond.match(/^(\w+)\s+IN\s*\((.+)\)$/i);
  if (inMatch) {
    const idx = colIdx(inMatch[1]);
    if (idx < 0) return true;
    const list = inMatch[2].split(',').map((s) => String(parseSqlLiteral(s)).toLowerCase());
    return list.includes(String(row[idx]).toLowerCase());
  }

  const likeMatch = cond.match(/^(\w+)\s+LIKE\s+['"](.+)['"]$/i);
  if (likeMatch) {
    const idx = colIdx(likeMatch[1]);
    if (idx < 0) return true;
    const pattern = '^' + likeMatch[2].replace(/%/g, '.*').replace(/_/g, '.') + '$';
    return new RegExp(pattern, 'i').test(String(row[idx]));
  }

  const cmpMatch = cond.match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (cmpMatch) {
    const idx = colIdx(cmpMatch[1]);
    if (idx < 0) return true;
    const cell = row[idx];
    const target = parseSqlLiteral(cmpMatch[3]);
    const op = cmpMatch[2];
    const numCell = Number(cell);
    const numTarget = Number(target);
    const bothNum = typeof target === 'number' && !Number.isNaN(numCell);
    const a: any = bothNum ? numCell : String(cell).toLowerCase();
    const b: any = bothNum ? numTarget : String(target ?? '').toLowerCase();
    if (op === '=') return a === b;
    if (op === '!=' || op === '<>') return a !== b;
    if (op === '>') return a > b;
    if (op === '<') return a < b;
    if (op === '>=') return a >= b;
    if (op === '<=') return a <= b;
  }

  return true;
}

function executeSqlInBrowser(sql: string, question: SqlQuestion): SqlResult {
  const cleaned = sql.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim().replace(/;$/, '');
  if (!cleaned) {
    return { cols: [], rows: [], note: 'Write a SQL query above and click Run SQL.', isErr: true };
  }

  const firstStep = question.steps[0];
  const lastStep = question.steps[question.steps.length - 1];
  if (!firstStep) {
    return { cols: [], rows: [], note: 'No sample table available for this topic.' };
  }

  // Complex queries (JOIN / WITH / OVER / GROUP BY / UNION / Subqueries) -> fallback to expected verified output when unmodified or complex
  const isComplex = /\b(JOIN|WITH|OVER|GROUP\s+BY|UNION|HAVING)\b/i.test(cleaned);
  if (isComplex) {
    return {
      cols: lastStep.resultCols || firstStep.sourceCols,
      rows: lastStep.resultRows || firstStep.sourceRows,
      note: 'Simulated output from verified dataset (complex JOIN / CTE / Window / GROUP BY). Edit single-table SELECT/WHERE/ORDER BY/LIMIT queries to test live!',
    };
  }

  const match = cleaned.match(
    /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+\w+(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i
  );
  if (!match) {
    return {
      cols: lastStep.resultCols || firstStep.sourceCols,
      rows: lastStep.resultRows || firstStep.sourceRows,
      note: 'Showing verified query output. Supported live syntax: SELECT [DISTINCT] cols FROM table [WHERE ...] [ORDER BY ...] [LIMIT n].',
    };
  }

  const isDistinct = Boolean(match[1]);
  const selectPart = match[2].trim();
  const wherePart = match[3]?.trim();
  const orderPart = match[4]?.trim();
  const limitNum = match[5] ? parseInt(match[5], 10) : null;

  const srcCols = firstStep.sourceCols;
  let workingRows = [...firstStep.sourceRows];

  // WHERE (supports AND)
  if (wherePart) {
    const clauses = wherePart.split(/\s+AND\s+/i);
    workingRows = workingRows.filter((row) =>
      clauses.every((c) => evalSimpleCondition(c.trim(), srcCols, row))
    );
  }

  // Simple aggregate without GROUP BY (COUNT(*), SUM, AVG, MIN, MAX)
  const aggMatch = selectPart.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|\w+)\s*\)(?:\s+AS\s+(\w+))?$/i);
  if (aggMatch) {
    const fn = aggMatch[1].toUpperCase();
    const colName = aggMatch[2];
    const alias = aggMatch[3] || `${fn}(${colName})`;
    if (fn === 'COUNT') {
      const cnt =
        colName === '*'
          ? workingRows.length
          : workingRows.filter((r) => {
              const idx = srcCols.findIndex((c) => c.toLowerCase() === colName.toLowerCase());
              return idx >= 0 && r[idx] !== null && String(r[idx]).toUpperCase() !== 'NULL';
            }).length;
      return { cols: [alias], rows: [[cnt]], note: 'Executed live on sample table.' };
    }
    const idx = srcCols.findIndex((c) => c.toLowerCase() === colName.toLowerCase());
    if (idx < 0) return { cols: [], rows: [], note: `Unknown column: ${colName}`, isErr: true };
    const nums = workingRows.map((r) => Number(r[idx])).filter((n) => !Number.isNaN(n));
    let val: number = 0;
    if (fn === 'SUM') val = nums.reduce((a, b) => a + b, 0);
    if (fn === 'AVG') val = nums.length ? Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)) : 0;
    if (fn === 'MIN') val = nums.length ? Math.min(...nums) : 0;
    if (fn === 'MAX') val = nums.length ? Math.max(...nums) : 0;
    return { cols: [alias], rows: [[val]], note: 'Executed live on sample table.' };
  }

  // ORDER BY
  if (orderPart) {
    const [oCol, oDir] = orderPart.split(/\s+/);
    const oIdx = srcCols.findIndex((c) => c.toLowerCase() === oCol.toLowerCase());
    if (oIdx >= 0) {
      const desc = /^DESC$/i.test(oDir || '');
      workingRows.sort((r1, r2) => {
        const a = r1[oIdx];
        const b = r2[oIdx];
        const na = Number(a);
        const nb = Number(b);
        const cmp = !Number.isNaN(na) && !Number.isNaN(nb) ? na - nb : String(a).localeCompare(String(b));
        return desc ? -cmp : cmp;
      });
    }
  }

  // SELECT projection
  let outCols: string[] = [];
  let outRows: (string | number)[][] = [];
  if (selectPart === '*') {
    outCols = [...srcCols];
    outRows = workingRows.map((r) => [...r]);
  } else {
    const specs = selectPart.split(',').map((s) => {
      const asMatch = s.trim().match(/^(\w+)\s+AS\s+(\w+)$/i);
      return asMatch
        ? { col: asMatch[1], alias: asMatch[2] }
        : { col: s.trim(), alias: s.trim() };
    });
    const idxs = specs.map((sp) => srcCols.findIndex((c) => c.toLowerCase() === sp.col.toLowerCase()));
    const missing = specs.filter((_, i) => idxs[i] < 0);
    if (missing.length > 0) {
      return { cols: [], rows: [], note: `Unknown column: ${missing[0].col}`, isErr: true };
    }
    outCols = specs.map((sp) => sp.alias);
    outRows = workingRows.map((r) => idxs.map((idx) => r[idx]));
  }

  if (isDistinct) {
    const seen = new Set<string>();
    outRows = outRows.filter((r) => {
      const key = JSON.stringify(r);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  if (limitNum !== null && !Number.isNaN(limitNum)) {
    outRows = outRows.slice(0, limitNum);
  }

  return {
    cols: outCols,
    rows: outRows,
    note: `Executed live · ${outRows.length} row${outRows.length === 1 ? '' : 's'} returned`,
  };
}

interface SqlCodePanelProps {
  question: SqlQuestion;
}

export const SqlCodePanel: React.FC<SqlCodePanelProps> = ({ question }) => {
  const [tab, setTab] = useState<'query' | 'try'>('query');
  const [draft, setDraft] = useState(question.sql || '');
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<SqlResult | null>(null);

  useEffect(() => {
    setDraft(question.sql || '');
    setResult(null);
  }, [question.id, question.sql]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tab === 'query' ? question.sql : draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRun = () => {
    setResult(executeSqlInBrowser(draft, question));
  };

  return (
    <div className="card code-card">
      <div className="card-head">
        <div className="card-tabs">
          <button
            className={`tab-btn ${tab === 'query' ? 'active' : ''}`}
            onClick={() => setTab('query')}
          >
            SQL Query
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
          title="Copy SQL"
          style={{ width: 28, height: 28 }}
        >
          {copied ? <Check size={14} style={{ color: 'var(--ok)' }} /> : <Copy size={14} />}
        </button>
      </div>

      {tab === 'query' ? (
        <div className="code" style={{ padding: '12px 14px', whiteSpace: 'pre-wrap' }}>
          {question.sql || '-- Concept / Theory Q&A'}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <textarea
            className="code-editor"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            spellCheck={false}
            placeholder="Write your SQL query here (e.g. SELECT name, salary FROM Employees WHERE salary > 70000 ORDER BY salary DESC;)"
            style={{ minHeight: 110 }}
          />
          <div className="run-bar">
            <button
              className="speed-btn"
              onClick={() => {
                setDraft(question.sql || '');
                setResult(null);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <RotateCcw size={12} /> Reset
            </button>
            <button
              className="play-btn"
              onClick={handleRun}
              style={{ height: 28, fontSize: 12, padding: '0 12px' }}
            >
              <Play size={12} /> Run SQL
            </button>
          </div>
          {result && (
            <div
              style={{
                borderTop: '1px solid var(--line)',
                background: 'var(--surface)',
                padding: '10px 12px',
                overflowX: 'auto',
                maxHeight: 220,
              }}
            >
              {result.note && (
                <div
                  style={{
                    fontSize: 11.5,
                    fontFamily: 'var(--mono)',
                    color: result.isErr ? 'var(--warn)' : 'var(--b-ink)',
                    marginBottom: result.cols.length > 0 ? 8 : 0,
                  }}
                >
                  {result.note}
                </div>
              )}
              {result.cols.length > 0 && (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, fontFamily: 'var(--mono)' }}>
                  <thead>
                    <tr style={{ background: 'var(--surface-2)', color: 'var(--muted)', textAlign: 'left' }}>
                      {result.cols.map((c, idx) => (
                        <th key={idx} style={{ padding: '6px 8px', borderBottom: '1px solid var(--line)' }}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r, ri) => (
                      <tr key={ri} style={{ borderTop: '1px solid var(--line)' }}>
                        {r.map((cell, ci) => (
                          <td key={ci} style={{ padding: '6px 8px', color: 'var(--ink)' }}>
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
