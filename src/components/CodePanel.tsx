import React, { useState, useEffect } from 'react';
import { Check, Copy, MessageSquareText, Play, RotateCcw } from 'lucide-react';
import { Language } from '../types';
import { explainCodeLine } from '../utils/lineExplain';

interface CodePanelProps {
  code: string;
  javaCode: string;
  language: Language;
  activeLine: number;
  lessonId: string;
}

export const CodePanel: React.FC<CodePanelProps> = ({
  code,
  javaCode,
  language,
  activeLine,
  lessonId,
}) => {
  const activeSource = language === 'java' ? javaCode : code;
  const [tab, setTab] = useState<'trace' | 'try'>('trace');
  const [showComments, setShowComments] = useState(true);
  const [draft, setDraft] = useState(activeSource);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<{ text: string; isErr: boolean } | null>(null);

  useEffect(() => {
    setDraft(
      language === 'python' ? code + '\nprint("Output:", result)\n' : javaCode
    );
    setOutput(null);
  }, [lessonId, code, javaCode, language]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tab === 'trace' ? activeSource : draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRun = async () => {
    setRunning(true);
    setOutput(null);
    if (language === 'java') {
      setOutput({
        text: 'Java reference solution ready! (Install JDK locally or paste into an online Java compiler to execute.)',
        isErr: false,
      });
      setRunning(false);
      return;
    }
    try {
      const res = await fetch('/api/run-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: draft }),
      });
      if (!res.ok) {
        throw new Error('Python runner endpoint unavailable in static preview');
      }
      const data = await res.json();
      if (data.ok) {
        setOutput({ text: data.stdout || '(No stdout — add print() to inspect)', isErr: false });
      } else {
        setOutput({ text: data.stderr || 'Execution error', isErr: true });
      }
    } catch {
      setOutput({
        text: 'Local Python runner requires `npm run dev` server. Use Trace mode to step through!',
        isErr: true,
      });
    } finally {
      setRunning(false);
    }
  };

  const lines = activeSource.split('\n');

  return (
    <div className="card code-card">
      <div className="card-head">
        <div className="card-tabs">
          <button
            className={`tab-btn ${tab === 'trace' ? 'active' : ''}`}
            onClick={() => setTab('trace')}
          >
            {language === 'java' ? 'Java Solution' : 'Python Trace'}
          </button>
          <button
            className={`tab-btn ${tab === 'try' ? 'active' : ''}`}
            onClick={() => setTab('try')}
          >
            Try &amp; Run
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {tab === 'trace' && (
            <button
              type="button"
              onClick={() => setShowComments((c) => !c)}
              className={`tab-btn ${showComments ? 'active' : ''}`}
              title="Toggle line-by-line concept comments"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, padding: '4px 8px' }}
            >
              <MessageSquareText size={12} />
              <span>Line Notes</span>
            </button>
          )}
          <button
            className="icon-btn"
            onClick={handleCopy}
            title="Copy code"
            style={{ width: 28, height: 28 }}
          >
            {copied ? <Check size={14} style={{ color: 'var(--ok)' }} /> : <Copy size={14} />}
          </button>
        </div>
      </div>

      {tab === 'trace' ? (
        <div className="code">
          {lines.map((line, i) => {
            const lineNo = i + 1;
            const isHl = language === 'python' && lineNo === activeLine;
            const note = showComments ? explainCodeLine(line, language) : null;
            return (
              <div key={lineNo} className={`code-line ${isHl ? 'hl' : ''}`}>
                <span className="cnum">{lineNo}</span>
                <span style={{ whiteSpace: 'pre' }}>{line || ' '}</span>
                {note && (
                  <span
                    style={{
                      marginLeft: 14,
                      color: '#8e8e93',
                      fontSize: 11.5,
                      fontStyle: 'italic',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {note}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <textarea
            className="code-editor"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            spellCheck={false}
          />
          <div className="run-bar">
            <button
              className="speed-btn"
              onClick={() =>
                setDraft(language === 'python' ? code + '\nprint("Output:", result)\n' : javaCode)
              }
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <RotateCcw size={12} /> Reset
            </button>
            <button
              className="play-btn"
              onClick={handleRun}
              disabled={running}
              style={{ height: 28, fontSize: 12, padding: '0 12px' }}
            >
              <Play size={12} />{' '}
              {running ? 'Running...' : language === 'java' ? 'Check Java' : 'Run Python'}
            </button>
          </div>
          {output && (
            <div className={`run-output ${output.isErr ? 'err' : ''}`}>{output.text}</div>
          )}
        </>
      )}
    </div>
  );
};
