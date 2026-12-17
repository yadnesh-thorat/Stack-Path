import React from 'react';
import { Calculator, ChevronLeft, ChevronRight, Database, Lightbulb, Sparkles } from 'lucide-react';
import { DbmsTopic } from '../data/dbmsTopics';
import { AptitudeTopic } from '../data/aptitudeTopics';
import { AskChatGptButton } from './AskChatGptButton';
import { BookmarkNotesBar } from './BookmarkNotesBar';

interface DbmsViewProps {
  topic: DbmsTopic;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  renderInline: (text: string) => React.ReactNode;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onChangeNote: (val: string) => void;
}

export const DbmsView: React.FC<DbmsViewProps> = ({
  topic,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  renderInline,
  bookmarked,
  onToggleBookmark,
  note,
  onChangeNote,
}) => {
  const levelClass =
    topic.level === 'Beginner' ? 'diff-easy' : topic.level === 'Intermediate' ? 'diff-medium' : 'diff-hard';

  return (
    <div className="py-view">
      <section className="py-pane">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Database size={14} /> {topic.category} · #{topic.id}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <AskChatGptButton title={topic.title} context={topic.summary} language="DBMS / SQL" code={topic.code} compact />
            <span className={`diff-badge ${levelClass}`}>{topic.level}</span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {topic.title}
        </h1>

        <p className="py-prose" style={{ margin: 0, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          {renderInline(topic.summary)}
        </p>

        <BookmarkNotesBar
          bookmarked={bookmarked}
          onToggleBookmark={onToggleBookmark}
          note={note}
          onChangeNote={onChangeNote}
        />

        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 10, padding: '12px 14px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
            Core Concepts &amp; Mechanics
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {topic.keyPoints.map((pt, i) => (
              <li key={i} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                {renderInline(pt)}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ background: 'var(--accent-soft)', border: '1px solid var(--a-side)', borderRadius: 10, padding: '11px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Lightbulb size={16} style={{ color: 'var(--accent)', flex: 'none', marginTop: 2 }} />
          <div className="py-prose" style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.5 }}>
            <strong>Interview Tip: </strong>
            {renderInline(topic.interviewTip)}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 6 }}>
          <button className="speed-btn" disabled={!hasPrev} onClick={onPrev} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ChevronLeft size={14} /> Previous
          </button>
          <button className="speed-btn" disabled={!hasNext} onClick={onNext} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            Next <ChevronRight size={14} />
          </button>
        </div>
      </section>

      <section className="py-pane" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="card-head">
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>SQL / Schema Reference</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--muted)' }}>DBMS</span>
        </div>
        <div className="code" style={{ flex: 1, padding: '16px 18px', whiteSpace: 'pre-wrap' }}>
          {topic.code}
        </div>
      </section>
    </div>
  );
};

interface AptitudeViewProps {
  topic: AptitudeTopic;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  renderInline: (text: string) => React.ReactNode;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onChangeNote: (val: string) => void;
}

export const AptitudeView: React.FC<AptitudeViewProps> = ({
  topic,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  renderInline,
  bookmarked,
  onToggleBookmark,
  note,
  onChangeNote,
}) => {
  const levelClass =
    topic.level === 'Beginner' ? 'diff-easy' : topic.level === 'Intermediate' ? 'diff-medium' : 'diff-hard';

  return (
    <div className="py-view">
      {/* Left: Formulas & Shortcut Tricks */}
      <section className="py-pane">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Calculator size={14} /> {topic.category} · #{topic.id}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <AskChatGptButton title={topic.title} context={topic.summary} language="Quantitative Aptitude" compact />
            <span className={`diff-badge ${levelClass}`}>{topic.level}</span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {topic.title}
        </h1>

        <p className="py-prose" style={{ margin: 0, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          {renderInline(topic.summary)}
        </p>

        <BookmarkNotesBar
          bookmarked={bookmarked}
          onToggleBookmark={onToggleBookmark}
          note={note}
          onChangeNote={onChangeNote}
        />

        {/* Formulas Table */}
        <div style={{ border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface)' }}>
          <div style={{ padding: '9px 12px', background: 'var(--surface-2)', borderBottom: '1px solid var(--line)', fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
            Key Formulas
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <tbody>
              {topic.formulas.map((f, i) => (
                <tr key={i} style={{ borderTop: i === 0 ? 'none' : '1px solid var(--line)' }}>
                  <td style={{ padding: '8px 12px', fontWeight: 600, color: 'var(--ink)', width: '42%' }}>{f.name}</td>
                  <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--a-ink)' }}>{f.formula}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Shortcut Tricks */}
        <div style={{ background: 'var(--c-soft)', border: '1px solid var(--c)', borderRadius: 10, padding: '11px 14px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--c-ink)', marginBottom: 6, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} /> Speed Tricks
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5 }}>
            {topic.tricks.map((tr, i) => (
              <li key={i} className="py-prose" style={{ fontSize: 13, color: 'var(--c-ink)', lineHeight: 1.5 }}>
                {renderInline(tr)}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 6 }}>
          <button className="speed-btn" disabled={!hasPrev} onClick={onPrev} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ChevronLeft size={14} /> Previous
          </button>
          <button className="speed-btn" disabled={!hasNext} onClick={onNext} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            Next <ChevronRight size={14} />
          </button>
        </div>
      </section>

      {/* Right: Solved Shortcut Examples */}
      <section className="py-pane">
        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
          Solved Examples with Shortcut ({topic.examples.length})
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {topic.examples.map((ex, i) => (
            <div key={i} style={{ border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface-2)', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.45 }}>
                Q{i + 1}. {ex.question}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5, background: 'var(--surface)', padding: '8px 10px', borderRadius: 8, border: '1px solid var(--line)' }}>
                <strong>Shortcut: </strong>{ex.shortcut}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--b-ink)', fontFamily: 'var(--mono)' }}>
                Answer: {ex.answer}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
