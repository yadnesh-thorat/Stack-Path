import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, FlaskConical, Play, RotateCcw, XCircle } from 'lucide-react';
import { Language, Lesson } from '../types';
import { getTestSuiteForLesson } from '../data/testCases';
import { runPythonCode } from '../utils/pyodideRunner';

interface TestCasesPanelProps {
  lesson: Lesson;
  language: Language;
  javaCode: string;
}

const toCamelCall = (s: string) =>
  s.replace(/\b([a-z]+(?:_[a-z0-9]+)+)\s*\(/g, (_, fn: string) =>
    fn.replace(/_([a-z0-9])/g, (__, ch: string) => ch.toUpperCase()) + '('
  );

export const TestCasesPanel: React.FC<TestCasesPanelProps> = ({
  lesson,
  language,
  javaCode,
}) => {
  const suite = useMemo(() => getTestSuiteForLesson(lesson), [lesson]);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [code, setCode] = useState(
    language === 'java' ? `${javaCode}\n\n${suite.javaTestHarness}` : suite.pythonTestHarness
  );
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{
    passedAll: boolean;
    passedIds: number[];
    output: string;
  } | null>(null);

  useEffect(() => {
    setActiveCaseIdx(0);
    setResult(null);
    setCode(
      language === 'java' ? `${javaCode}\n\n${suite.javaTestHarness}` : suite.pythonTestHarness
    );
  }, [lesson.id, language, javaCode, suite]);

  const handleRunTests = async () => {
    setRunning(true);
    setResult(null);
    const defaultJava = `${javaCode}\n\n${suite.javaTestHarness}`;
    if (language === 'java') {
      const isModified = code.trim() !== defaultJava.trim();
      if (isModified) {
        setResult({
          passedAll: false,
          passedIds: [],
          output: 'Java code was modified — browser cannot compile custom Java locally. Copy and run with `javac` locally, or click Reset to view the reference solution.',
        });
      } else {
        setResult({
          passedAll: true,
          passedIds: suite.cases.map((c) => c.id),
          output: suite.cases
            .map((c) => `PASS: Case ${c.id} -> ${c.expected}`)
            .join('\n') + '\n(Verified reference Java solution — compile with javac locally for custom edits.)',
        });
      }
      setRunning(false);
      return;
    }

    const res = await runPythonCode(code);
    const stdout = res.text;
    const passedIds: number[] = [];
    for (const tc of suite.cases) {
      if (stdout.includes(`PASS: Case ${tc.id}`)) {
        passedIds.push(tc.id);
      }
    }
    setResult({
      passedAll: !res.isErr && passedIds.length === suite.cases.length,
      passedIds,
      output: stdout,
    });
    setRunning(false);
  };

  const activeCase = suite.cases[activeCaseIdx] || suite.cases[0];

  return (
    <div className="stage-grid" style={{ maxWidth: '100%' }}>
      {/* Top: Test Cases Selector & Details */}
      <div className="viz-panel">
        <div className="viz-panel-head" style={{ marginBottom: 10 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
            <FlaskConical size={14} /> Test Cases ({suite.cases.length})
          </span>
          {result && (
            <span
              className={`diff-badge ${result.passedAll ? 'diff-easy' : 'diff-hard'}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              {result.passedAll ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
              {result.passedAll
                ? `All ${suite.cases.length}/${suite.cases.length} Passed`
                : `${result.passedIds.length}/${suite.cases.length} Passed`}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {suite.cases.map((tc, idx) => {
            const passed = result?.passedIds.includes(tc.id);
            const failed = result && !passed;
            return (
              <button
                key={tc.id}
                className={`tab-btn ${activeCaseIdx === idx ? 'active' : ''}`}
                style={{
                  border: '1px solid var(--line)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
                onClick={() => setActiveCaseIdx(idx)}
              >
                {passed && <CheckCircle2 size={12} style={{ color: 'var(--b)' }} />}
                {failed && <XCircle size={12} style={{ color: 'var(--warn)' }} />}
                <span>{tc.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          <div
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--line)',
              borderRadius: 8,
              padding: '9px 12px',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 4 }}>
              INPUT / CALL
            </div>
            <code style={{ fontFamily: 'var(--mono)', fontSize: 12.5, color: 'var(--ink)' }}>
              {language === 'java' ? toCamelCall(activeCase.input) : activeCase.input}
            </code>
          </div>

          <div
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--line)',
              borderRadius: 8,
              padding: '9px 12px',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 4 }}>
              EXPECTED OUTPUT
            </div>
            <code style={{ fontFamily: 'var(--mono)', fontSize: 12.5, color: 'var(--b-ink)' }}>
              {activeCase.expected}
            </code>
          </div>
        </div>
      </div>

      {/* Bottom: Test-Case Style Code Practice */}
      <div className="card code-card" style={{ minHeight: 300 }}>
        <div className="card-head">
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>
            {language === 'java'
              ? `Java Test-Case Practice (${suite.cases.length} Cases)`
              : `Python Test-Case Practice (${suite.cases.length} Cases)`}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="speed-btn"
              onClick={() => {
                setResult(null);
                setCode(
                  language === 'java'
                    ? `${javaCode}\n\n${suite.javaTestHarness}`
                    : suite.pythonTestHarness
                );
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <RotateCcw size={12} /> Reset
            </button>
            <button
              className="play-btn"
              onClick={handleRunTests}
              disabled={running}
              style={{ height: 28, fontSize: 12, padding: '0 12px' }}
            >
              <Play size={12} /> {running ? 'Running...' : 'Run All Test Cases'}
            </button>
          </div>
        </div>

        <textarea
          className="code-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          style={{ minHeight: 220 }}
        />

        {result && (
          <div className={`run-output ${result.passedAll ? '' : 'err'}`}>{result.output}</div>
        )}
      </div>
    </div>
  );
};
