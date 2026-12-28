import React, { useState, useEffect } from 'react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { SqlQuestion } from '../data/sqlQuestions';
import { SqlResult, executeSqlInBrowser } from '../utils/sqlEngine';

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
    setTab('query');
  }, [question.id, question.sql]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tab === 'query' ? question.sql : draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRun = () => {
    setResult(executeSqlInBrowser(draft, question));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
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
            onClick={() => {
              setTab('try');
              if (!result && draft.trim()) {
                setResult(executeSqlInBrowser(draft, question));
              }
            }}
          >
            Try &amp; Run
          </button>
        </div>
        <button
          className="icon-btn"
          onClick={handleCopy}
          title="Copy SQL"
          aria-label="Copy SQL"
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
            aria-label="SQL query editor"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            placeholder="Write your SQL query here (Ctrl+Enter to run)..."
            style={{ minHeight: 120 }}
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
                maxHeight: 240,
              }}
            >
              {result.note && (
                <div
                  style={{
                    fontSize: 11.5,
                    fontFamily: 'var(--mono)',
                    color: result.isErr
                      ? 'var(--warn)'
                      : result.isFallback
                        ? 'var(--muted)'
                        : 'var(--b-ink)',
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
                        <th
                          key={idx}
                          style={{
                            padding: '6px 8px',
                            borderBottom: '1px solid var(--line)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r, ri) => (
                      <tr key={ri} style={{ borderTop: '1px solid var(--line)' }}>
                        {r.map((cell, ci) => (
                          <td
                            key={ci}
                            style={{ padding: '6px 8px', color: 'var(--ink)', whiteSpace: 'nowrap' }}
                          >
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
