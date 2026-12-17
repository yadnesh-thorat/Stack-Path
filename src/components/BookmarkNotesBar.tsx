import React, { useState, useEffect } from 'react';
import { Bookmark, StickyNote } from 'lucide-react';

interface BookmarkNotesBarProps {
  itemKey?: string;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onChangeNote: (val: string) => void;
}

export const BookmarkNotesBar: React.FC<BookmarkNotesBarProps> = ({
  itemKey,
  bookmarked,
  onToggleBookmark,
  note,
  onChangeNote,
}) => {
  const [notesOpen, setNotesOpen] = useState(false);
  const hasNote = note.trim().length > 0;

  useEffect(() => {
    setNotesOpen(false);
  }, [itemKey]);

  return (
    <div className="mt-2.5 flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleBookmark}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
            bookmarked
              ? 'bg-[var(--c-soft)] border-[var(--c)] text-[var(--c-ink)]'
              : 'bg-[var(--surface-2)] border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]'
          }`}
          title={bookmarked ? 'Remove from revision bookmarks' : 'Save for revision'}
        >
          <Bookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} />
          <span>{bookmarked ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={() => setNotesOpen((o) => !o)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
            notesOpen || hasNote
              ? 'bg-[var(--accent-soft)] border-[var(--a-side)] text-[var(--a-ink)]'
              : 'bg-[var(--surface-2)] border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]'
          }`}
          title="Open personal notes for this item"
        >
          <StickyNote size={13} />
          <span>{hasNote ? 'My Notes (1)' : 'Add Note'}</span>
        </button>
      </div>

      {notesOpen && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-2.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--muted)]">
            <span>Personal Revision Note (auto-saved locally)</span>
            {hasNote && (
              <button
                type="button"
                onClick={() => onChangeNote('')}
                className="text-[11px] text-[var(--warn)] bg-transparent border-0 cursor-pointer hover:underline"
              >
                Clear
              </button>
            )}
          </div>
          <textarea
            value={note}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder="Write edge cases, time/space reminders, or mistakes to avoid..."
            rows={3}
            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs p-2 resize-y outline-none focus:border-[var(--accent)]"
          />
        </div>
      )}
    </div>
  );
};
