import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { Lesson } from '../types';
import { getJsCodeForLesson } from '../data/jsSolutions';
import { getTestSuiteForLesson } from '../data/testCases';
import { AskChatGptButton } from './AskChatGptButton';
import { BookmarkNotesBar } from './BookmarkNotesBar';

interface JsCodingPracticeViewProps {
  lesson: Lesson;
  renderInline: (text: string) => React.ReactNode;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  note?: string;
  onChangeNote?: (val: string) => void;
}

const toCamelCall = (s: string) =>
  s.replace(/\b([a-z]+(?:_[a-z0-9]+)+)\s*\(/g, (_, fn: string) =>
    fn.replace(/_([a-z0-9])/g, (__, ch: string) => ch.toUpperCase()) + '('
  );

export const JsCodingPracticeView: React.FC<JsCodingPracticeViewProps> = ({
  lesson,
  renderInline,
  bookmarked = false,
  onToggleBookmark,
  note = '',
  onChangeNote,
}) => {
  const initialJs = useMemo(() => getJsCodeForLesson(lesson), [lesson]);
  const suite = useMemo(() => getTestSuiteForLesson(lesson), [lesson]);
  const [code, setCode] = useState(initialJs);
  const [output, setOutput] = useState<{ text: string; isErr: boolean } | null>(null);

  useEffect(() => {
    setCode(initialJs);
    setOutput(null);
  }, [initialJs]);

  const handleRunJs = () => {
    const logs: string[] = [];
    const fakeConsole = {
      log: (...args: any[]) =>
        logs.push(
          args
            .map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a)))
            .join(' ')
        ),
      error: (...args: any[]) => logs.push('ERR: ' + args.join(' ')),
    };
    try {
      const fn = new Function('console', code);
      fn(fakeConsole);
      setOutput({
        text: logs.length ? logs.join('\n') : '(Executed cleanly — use console.log() to print output)',
        isErr: false,
      });
    } catch (err: any) {
      setOutput({ text: err?.message || String(err), isErr: true });
    }
  };

  return (
    <div className="py-view">
      {/* Left: Problem, How to Think & Test Cases */}
      <section className="py-pane">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--accent)',
            }}
          >
            JavaScript Coding · Day {lesson.day}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <AskChatGptButton
              title={lesson.title}
              context={lesson.concept}
              language="JavaScript"
              code={code}
              compact
            />
            <span className={`diff-badge diff-${lesson.difficulty.toLowerCase()}`}>
              {lesson.difficulty}
            </span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 21, letterSpacing: '-0.025em' }}>{lesson.title}</h1>

        {lesson.concept && (
          <div className="concept-box" style={{ margin: 0 }}>
            {renderInline(lesson.concept)}
          </div>
        )}

        {onToggleBookmark && onChangeNote && (
          <BookmarkNotesBar
            itemKey={`jscoding:${lesson.id}`}
            bookmarked={bookmarked}
            onToggleBookmark={onToggleBookmark}
            note={note}
            onChangeNote={onChangeNote}
          />
        )}

        <div className="narrative-box" style={{ marginTop: 2 }}>
          <strong style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 3 }}>
            How to Think · {lesson.howToThink.pattern} ({lesson.howToThink.complexity})
          </strong>
          {renderInline(lesson.howToThink.intuition)}
        </div>

        <div
          style={{
            border: '1px solid var(--line)',
            borderRadius: 10,
            padding: '12px 14px',
            background: 'var(--surface-2)',
          }}
        >
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
            Test Cases ({suite.cases.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {suite.cases.map((tc) => (
              <div
                key={tc.id}
                style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  fontSize: 12.5,
                  fontFamily: 'var(--mono)',
                }}
              >
                <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: 2 }}>{tc.label}</div>
                <div style={{ color: 'var(--ink-2)' }}>In: {toCamelCall(tc.input)}</div>
                <div style={{ color: 'var(--b-ink)' }}>Expected: {tc.expected}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right: Live In-Browser JS Playground */}
      <section className="card code-card" style={{ minHeight: 0 }}>
        <div className="card-head">
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>JavaScript (ES6+) Live Runner</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="speed-btn"
              onClick={() => {
                setCode(initialJs);
                setOutput(null);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <RotateCcw size={12} /> Reset
            </button>
            <button
              className="play-btn"
              onClick={handleRunJs}
              style={{ height: 28, fontSize: 12, padding: '0 12px' }}
            >
              <Play size={12} /> Run JS
            </button>
          </div>
        </div>

        <textarea
          className="code-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          style={{ flex: 1 }}
        />

        <div
          style={{
            borderTop: '1px solid var(--line)',
            background: 'var(--surface-2)',
            padding: '10px 14px',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--muted)',
              marginBottom: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <CheckCircle2 size={13} style={{ color: 'var(--b)' }} />
            {output ? 'Live Console Output' : 'Click Run JS to Execute'}
          </div>
          <pre
            className={`run-output ${output?.isErr ? 'err' : ''}`}
            style={{ margin: 0, borderRadius: 8, border: '1px solid var(--line)', maxHeight: 150 }}
          >
            {output ? output.text : `Expected: ${suite.cases[0]?.expected || ''}`}
          </pre>
        </div>
      </section>
    </div>
  );
};
