import React, { useState, useMemo } from 'react';
import { ChevronRight, CheckCircle2, Circle, Folder, FolderOpen, X } from 'lucide-react';
import { Lesson } from '../types';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
  lessons: Lesson[];
  currentId: string;
  solvedIds: Set<string>;
  onSelect: (id: string) => void;
}

export const CourseDrawer: React.FC<CourseDrawerProps> = ({
  open,
  onClose,
  lessons,
  currentId,
  solvedIds,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const currentLesson = lessons.find((l) => l.id === currentId);
  const [openWeeks, setOpenWeeks] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const weeks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<
      number,
      { week: number; title: string; days: Map<number, { day: number; title: string; items: Lesson[] }> }
    >();

    for (const l of lessons) {
      if (
        q &&
        !l.title.toLowerCase().includes(q) &&
        !l.dayTitle.toLowerCase().includes(q) &&
        !l.difficulty.toLowerCase().includes(q)
      ) {
        continue;
      }
      if (!map.has(l.week)) {
        map.set(l.week, { week: l.week, title: l.weekTitle, days: new Map() });
      }
      const w = map.get(l.week)!;
      if (!w.days.has(l.day)) {
        w.days.set(l.day, { day: l.day, title: l.dayTitle, items: [] });
      }
      w.days.get(l.day)!.items.push(l);
    }
    return Array.from(map.values());
  }, [lessons, query]);

  const toggleWeek = (w: number) => {
    setOpenWeeks((prev) => ({ ...prev, [w]: !prev[w] }));
  };

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'drawer-open' : ''}`} aria-label="Course Curriculum">
        <div className="drawer-head">
          <div style={{ fontWeight: 700, fontSize: 14 }}>30-Day Python DSA</div>
          <button className="icon-btn" onClick={onClose} title="Close drawer" style={{ width: 28, height: 28 }}>
            <X size={15} />
          </button>
        </div>

        <input
          className="drawer-search"
          type="text"
          placeholder="Search 97 questions, days, difficulty..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="chapters">
          {weeks.map((w) => {
            const isOpen = query.trim().length > 0 || !!openWeeks[w.week];
            const isActiveWeek = currentLesson?.week === w.week;
            const totalInWeek = Array.from(w.days.values()).reduce((acc, d) => acc + d.items.length, 0);
            const solvedInWeek = Array.from(w.days.values()).reduce(
              (acc, d) => acc + d.items.filter((i) => solvedIds.has(i.id)).length,
              0
            );

            return (
              <div key={w.week} className={`chap ${isOpen ? 'open' : ''} ${isActiveWeek ? 'active' : ''}`}>
                <button className="chap-btn" onClick={() => toggleWeek(w.week)}>
                  <ChevronRight className="chev" size={14} />
                  {isOpen ? (
                    <FolderOpen size={15} style={{ color: 'var(--accent)' }} />
                  ) : (
                    <Folder size={15} style={{ color: 'var(--muted)' }} />
                  )}
                  <span>{w.title.replace(/\s*\(Days.*\)/, '')}</span>
                  <small>
                    {solvedInWeek}/{totalInWeek}
                  </small>
                </button>
                <div className="chap-body">
                  <div className="chap-inner">
                    <ul>
                      {Array.from(w.days.values()).map((d) => (
                        <React.Fragment key={d.day}>
                          <li className="day-label">
                            Day {d.day} · {d.title}
                          </li>
                          {d.items.map((item) => {
                            const active = item.id === currentId;
                            const solved = solvedIds.has(item.id);
                            return (
                              <li key={item.id}>
                                <button
                                  className={active ? 'on' : ''}
                                  onClick={() => {
                                    onSelect(item.id);
                                    onClose();
                                  }}
                                >
                                  {solved ? (
                                    <CheckCircle2
                                      size={14}
                                      style={{ flex: 'none', color: 'var(--ok)' }}
                                    />
                                  ) : (
                                    <Circle
                                      size={14}
                                      style={{ flex: 'none', color: active ? 'var(--accent)' : 'var(--faint)' }}
                                    />
                                  )}
                                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {item.title}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};
