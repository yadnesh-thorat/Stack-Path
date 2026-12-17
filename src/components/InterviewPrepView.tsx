import React from 'react';
import { Briefcase, ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';
import { InterviewTopic } from '../data/interviewPrep';
import { AskChatGptButton } from './AskChatGptButton';
import { BookmarkNotesBar } from './BookmarkNotesBar';

interface InterviewPrepViewProps {
  topic: InterviewTopic;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  renderInline: (text: string) => React.ReactNode;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  note?: string;
  onChangeNote?: (val: string) => void;
}

export const InterviewPrepView: React.FC<InterviewPrepViewProps> = ({
  topic,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  renderInline,
  bookmarked = false,
  onToggleBookmark,
  note = '',
  onChangeNote,
}) => {
  return (
    <div className="py-view" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
      <section className="py-pane" style={{ maxWidth: 900, width: '100%', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--accent)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Briefcase size={14} /> {topic.category}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AskChatGptButton
              title={topic.title.replace(/`/g, '')}
              context={topic.summary}
              compact
            />
            <span className="diff-badge diff-easy">Topic #{topic.id}</span>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: 23, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
          {topic.title.replace(/`/g, '')}
        </h1>

        <div className="narrative-box" style={{ marginTop: 4, fontSize: 14, lineHeight: 1.6 }}>
          {renderInline(topic.summary)}
        </div>

        {onToggleBookmark && onChangeNote && (
          <BookmarkNotesBar
            itemKey={`interview:${topic.id}`}
            bookmarked={bookmarked}
            onToggleBookmark={onToggleBookmark}
            note={note}
            onChangeNote={onChangeNote}
          />
        )}

        {topic.bullets && topic.bullets.length > 0 && (
          <div
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--line)',
              borderRadius: 10,
              padding: '14px 16px',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--ink)' }}>
              Key Points &amp; Breakdown
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 7 }}>
              {topic.bullets.map((b, i) => (
                <li key={i} className="py-prose" style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                  {renderInline(b)}
                </li>
              ))}
            </ul>
          </div>
        )}

        {topic.devTip && (
          <div
            style={{
              background: 'var(--b-soft)',
              border: '1px solid var(--b-side)',
              borderRadius: 10,
              padding: '12px 14px',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}
          >
            <Lightbulb size={16} style={{ color: 'var(--b-ink)', flex: 'none', marginTop: 2 }} />
            <div className="py-prose" style={{ fontSize: 13.5, color: 'var(--b-ink)', lineHeight: 1.55 }}>
              <strong>Interview &amp; Developer Tip: </strong>
              {renderInline(topic.devTip)}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid var(--line)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <button
            className="top-pill"
            disabled={!hasPrev}
            onClick={onPrev}
            style={{ cursor: hasPrev ? 'pointer' : 'not-allowed', opacity: hasPrev ? 1 : 0.4 }}
          >
            <ChevronLeft size={15} /> Previous Topic
          </button>
          <button
            className="top-pill"
            disabled={!hasNext}
            onClick={onNext}
            style={{ cursor: hasNext ? 'pointer' : 'not-allowed', opacity: hasNext ? 1 : 0.4 }}
          >
            Next Topic <ChevronRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
};
