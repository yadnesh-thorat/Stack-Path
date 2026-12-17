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

interface DbmsVisualNode {
  label: string;
  sub?: string;
  tone?: 'accent' | 'ok' | 'warn' | 'muted';
}

interface DbmsVisualConfig {
  title: string;
  flow: DbmsVisualNode[];
  caption: string;
  analogy: string;
  oneLiners: { q: string; a: string }[];
}

const DBMS_VISUALS: Record<number, DbmsVisualConfig> = {
  1: {
    title: 'Three-Schema Architecture',
    flow: [
      { label: 'External Level', sub: 'User Views / APIs', tone: 'accent' },
      { label: 'Conceptual Level', sub: 'Tables & Constraints', tone: 'ok' },
      { label: 'Internal Level', sub: 'B+Tree Pages on Disk', tone: 'muted' },
    ],
    caption: 'Logical & physical data independence decouple app queries from disk storage.',
    analogy: 'Think of a DBMS like a filing cabinet, whereas an RDBMS is a smart Excel workbook where sheets link by IDs and block invalid entries.',
    oneLiners: [
      { q: 'Logical vs Physical Data Independence?', a: 'Logical lets you add/change tables without breaking views; Physical lets you add indexes without rewriting SQL.' },
      { q: 'Why RDBMS over flat files?', a: 'ACID transactions, concurrent multi-user locking, and foreign-key integrity.' },
    ],
  },
  2: {
    title: 'Key Hierarchy & PK → FK Link',
    flow: [
      { label: 'Super Key', sub: '{id, email, name}', tone: 'muted' },
      { label: 'Candidate Key', sub: 'Minimal: {id}, {email}', tone: 'accent' },
      { label: 'Primary Key', sub: 'Chosen: id (NOT NULL)', tone: 'ok' },
      { label: 'Foreign Key', sub: 'employees.dept_id → dept.id', tone: 'warn' },
    ],
    caption: 'Every Primary Key is a Candidate Key, and every Candidate Key is a Super Key.',
    analogy: 'Your Passport No and National ID are both Candidate Keys; picking National ID as the main login makes it the Primary Key.',
    oneLiners: [
      { q: 'Primary Key vs Unique Key?', a: 'Only 1 Primary Key per table and it cannot be NULL; a table can have multiple Unique Keys (often allowing NULL).' },
      { q: 'What is Referential Integrity?', a: 'A Foreign Key value must either match an existing Primary Key in the parent table or be NULL.' },
    ],
  },
  3: {
    title: 'M:N Resolution via Junction Table',
    flow: [
      { label: 'Students', sub: 'student_id (PK)', tone: 'accent' },
      { label: 'Enrollments', sub: '(student_id, course_id) PK', tone: 'ok' },
      { label: 'Courses', sub: 'course_id (PK)', tone: 'accent' },
    ],
    caption: 'M:N relationships always decompose into two 1:N links through a bridge table.',
    analogy: 'One Student takes many Courses, and one Course has many Students — an Enrollment sheet sits in the middle to connect them.',
    oneLiners: [
      { q: 'Strong vs Weak Entity?', a: 'Strong entity has its own PK (Order); Weak entity depends on an owner PK + partial key (OrderItem).' },
      { q: 'How to implement 1:1 in SQL?', a: 'Put a UNIQUE Foreign Key on one of the two tables.' },
    ],
  },
  4: {
    title: 'Normalization Pipeline',
    flow: [
      { label: '1NF', sub: 'Atomic cell values', tone: 'muted' },
      { label: '2NF', sub: 'No partial key dep', tone: 'accent' },
      { label: '3NF', sub: 'No transitive dep', tone: 'ok' },
    ],
    caption: 'Splitting emp_id → dept_id → dept_name into 2 tables removes update anomalies.',
    analogy: 'Instead of repeating the entire Department address on 1,000 employee rows, store it once in a Departments table and link by ID.',
    oneLiners: [
      { q: 'What are the 3 anomalies?', a: 'Insertion, Update, and Deletion anomalies caused by storing redundant data in one table.' },
      { q: '2NF vs 3NF?', a: '2NF removes partial dependency on a composite key; 3NF removes transitive (non-key → non-key) dependencies.' },
    ],
  },
  5: {
    title: 'BCNF vs Denormalization Trade-off',
    flow: [
      { label: 'OLTP (BCNF)', sub: 'Zero redundancy · Fast writes', tone: 'ok' },
      { label: 'OLAP (Denormalized)', sub: 'Cached counts · Fast reads', tone: 'accent' },
    ],
    caption: 'Normalize for transactional integrity; denormalize selectively for read-heavy feeds.',
    analogy: 'Normalization keeps a bank ledger error-free; denormalization is like keeping a pre-printed summary sheet so dashboards load instantly.',
    oneLiners: [
      { q: '3NF vs BCNF?', a: 'In BCNF, the left side X of EVERY non-trivial dependency X → Y must be a Super Key.' },
      { q: 'When to denormalize?', a: 'When read-heavy dashboards suffer from expensive multi-table JOINs and you can tolerate async count updates.' },
    ],
  },
  6: {
    title: 'ACID Storage Engine Mechanisms',
    flow: [
      { label: 'Atomicity', sub: 'Undo Log (ROLLBACK)', tone: 'accent' },
      { label: 'Consistency', sub: 'PK / FK / CHECK rules', tone: 'ok' },
      { label: 'Isolation', sub: 'Locks & MVCC snapshots', tone: 'warn' },
      { label: 'Durability', sub: 'WAL (Redo Log on disk)', tone: 'ok' },
    ],
    caption: 'Write-Ahead Logging (WAL) guarantees committed data survives power loss.',
    analogy: 'Like an ATM transfer: either BOTH debit and credit happen (Atomicity), or neither happens; once the receipt prints, it is permanent (Durability).',
    oneLiners: [
      { q: 'What is WAL (Write-Ahead Log)?', a: 'DB writes changes to a sequential append-only log on disk before modifying main data pages.' },
      { q: 'Which log handles ROLLBACK?', a: 'The Undo Log restores pre-transaction values on failure.' },
    ],
  },
  7: {
    title: 'Isolation Levels (Strictness ↑)',
    flow: [
      { label: 'Read Uncommitted', sub: 'Dirty / Non-Rep / Phantom', tone: 'warn' },
      { label: 'Read Committed', sub: 'Prevents Dirty Reads', tone: 'muted' },
      { label: 'Repeatable Read', sub: 'MVCC Snapshot (MySQL)', tone: 'accent' },
      { label: 'Serializable', sub: 'Prevents all 3 anomalies', tone: 'ok' },
    ],
    caption: 'Higher isolation prevents more anomalies at the cost of lower concurrency.',
    analogy: 'Repeatable Read is like taking a photo of a whiteboard when you enter the room — even if others edit it, your photo stays consistent.',
    oneLiners: [
      { q: 'Dirty Read vs Phantom Read?', a: 'Dirty Read reads uncommitted data; Phantom Read sees new rows inserted by another txn matching your WHERE clause.' },
      { q: 'What is MVCC?', a: 'Multi-Version Concurrency Control keeps row snapshots so readers never block writers.' },
    ],
  },
  8: {
    title: 'Deadlock Wait-For Cycle',
    flow: [
      { label: 'Txn T1', sub: 'Holds A · Waits for B', tone: 'warn' },
      { label: '⇄ Cycle', sub: 'Circular Wait!', tone: 'warn' },
      { label: 'Txn T2', sub: 'Holds B · Waits for A', tone: 'warn' },
      { label: 'Fix: Lock Order', sub: 'Always lock lower ID first', tone: 'ok' },
    ],
    caption: 'Acquiring row locks in consistent order (ORDER BY id) prevents circular wait.',
    analogy: 'Two cars meeting on a one-lane bridge — if both refuse to back up, neither moves until one yields (deadlock victim rollback).',
    oneLiners: [
      { q: 'Shared (S) vs Exclusive (X) lock?', a: 'Many txns can hold S locks to read; X lock is required for writes and blocks all other S and X locks.' },
      { q: 'How does DB resolve a deadlock?', a: 'Detects cycle in Wait-For Graph and aborts/rolls back the younger transaction.' },
    ],
  },
  9: {
    title: 'B+Tree Index Structure (O(log N))',
    flow: [
      { label: 'Root Node', sub: 'Routing keys [30 | 60]', tone: 'accent' },
      { label: 'Internal Nodes', sub: 'Keys only (high fanout)', tone: 'muted' },
      { label: 'Leaf Chain', sub: '[10]⇄[20]⇄[30]⇄[40] (Range)', tone: 'ok' },
    ],
    caption: 'Doubly-linked leaf pages make BETWEEN, <, >, and ORDER BY scans super fast.',
    analogy: 'Just like a textbook index lets you jump straight to page 240 instead of flipping every page from page 1.',
    oneLiners: [
      { q: 'Why B+Tree instead of B-Tree or Hash?', a: 'B+Tree keeps data only in linked leaves -> smaller height + fast range queries (Hash cannot do > or BETWEEN).' },
      { q: 'Leftmost Prefix Rule?', a: 'Index on (a, b, c) accelerates queries on (a), (a,b), (a,b,c) — NOT (b) alone.' },
    ],
  },
  10: {
    title: 'Clustered vs Non-Clustered Lookup',
    flow: [
      { label: 'Clustered (PK)', sub: 'Tree → Row directly (1 hop)', tone: 'ok' },
      { label: 'Non-Clustered', sub: 'Index → PK → Table Heap (2 hops)', tone: 'accent' },
      { label: 'Covering Index', sub: 'INCLUDE cols → Index-Only Scan', tone: 'ok' },
    ],
    caption: 'Covering indexes satisfy SELECT + WHERE purely from index pages.',
    analogy: 'Clustered index is a dictionary sorted A–Z by word; Non-Clustered is the back-of-book index pointing to page numbers.',
    oneLiners: [
      { q: 'How many Clustered Indexes per table?', a: 'Only 1, because rows can only be physically sorted in one order on disk.' },
      { q: 'What is a Covering Index?', a: 'An index that contains every column requested in SELECT + WHERE, avoiding a table lookup.' },
    ],
  },
  11: {
    title: 'CAP Theorem Under Partition (P)',
    flow: [
      { label: 'Network Partition (P)', sub: 'Always possible in networks', tone: 'warn' },
      { label: 'Choose CP', sub: 'Strict Consistency (Mongo/ZK)', tone: 'accent' },
      { label: 'OR Choose AP', sub: 'High Availability (Cassandra)', tone: 'ok' },
    ],
    caption: 'When a network partition occurs, distributed DBs must trade C vs A.',
    analogy: 'If two bank branches lose internet between them, either freeze withdrawals until reconnected (CP) or allow them and reconcile later (AP).',
    oneLiners: [
      { q: 'SQL vs NoSQL in one line?', a: 'SQL = fixed schema, JOINs, ACID; NoSQL = flexible schema, horizontal scale, BASE.' },
      { q: 'Why is CA not practical in distributed DBs?', a: 'Network partitions (P) are inevitable across distributed nodes, forcing a choice between C and A.' },
    ],
  },
  12: {
    title: 'Replication & Horizontal Sharding',
    flow: [
      { label: 'Writes → Leader', sub: 'Async copy to Replicas', tone: 'accent' },
      { label: 'Reads → Replicas', sub: 'Scales read traffic', tone: 'ok' },
      { label: 'Shard Router', sub: 'hash(user_id) % N → Shard 1..N', tone: 'muted' },
    ],
    caption: 'Replication scales reads & HA; Sharding scales write throughput & storage.',
    analogy: 'Replication is making backup photocopies of a book; Sharding is splitting A–M into Shelf 1 and N–Z into Shelf 2.',
    oneLiners: [
      { q: 'Vertical vs Horizontal Scaling?', a: 'Vertical = bigger CPU/RAM on 1 server; Horizontal = sharding across multiple servers.' },
      { q: 'Why Consistent Hashing for Sharding?', a: 'Adding/removing a shard server only moves ~1/N of keys instead of rehashing the entire database.' },
    ],
  },
};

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
            <strong>Beginner Analogy: </strong>
            {DBMS_VISUALS[topic.id]?.analogy || topic.interviewTip}
          </div>
        </div>

        {DBMS_VISUALS[topic.id]?.oneLiners && (
          <div style={{ border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface)', overflow: 'hidden' }}>
            <div style={{ padding: '9px 12px', background: 'var(--surface-2)', borderBottom: '1px solid var(--line)', fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
              Interview One-Liners · Frequently Asked ({DBMS_VISUALS[topic.id].oneLiners.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {DBMS_VISUALS[topic.id].oneLiners.map((item, idx) => (
                <div key={idx} style={{ padding: '9px 12px', borderTop: idx === 0 ? 'none' : '1px solid var(--line)', fontSize: 12.5, lineHeight: 1.5 }}>
                  <div style={{ fontWeight: 700, color: 'var(--ink)' }}>• {item.q}</div>
                  <div style={{ color: 'var(--ink-2)', marginTop: 2 }}>{item.a}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ background: 'var(--b-soft)', border: '1px solid var(--b-side)', borderRadius: 10, padding: '11px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Lightbulb size={16} style={{ color: 'var(--b-ink)', flex: 'none', marginTop: 2 }} />
          <div className="py-prose" style={{ fontSize: 13, color: 'var(--b-ink)', lineHeight: 1.5 }}>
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

      <section className="py-pane" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {DBMS_VISUALS[topic.id] && (
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-2)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)', marginBottom: 10 }}>
              Visual Concept · {DBMS_VISUALS[topic.id].title}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              {DBMS_VISUALS[topic.id].flow.map((node, idx, arr) => {
                const borderCol =
                  node.tone === 'ok'
                    ? 'var(--b)'
                    : node.tone === 'warn'
                      ? 'var(--c)'
                      : node.tone === 'accent'
                        ? 'var(--accent)'
                        : 'var(--line-2)';
                const bgCol =
                  node.tone === 'ok'
                    ? 'var(--b-soft)'
                    : node.tone === 'warn'
                      ? 'var(--c-soft)'
                      : node.tone === 'accent'
                        ? 'var(--accent-soft)'
                        : 'var(--surface)';
                return (
                  <React.Fragment key={idx}>
                    <div
                      style={{
                        flex: '1 1 130px',
                        padding: '9px 11px',
                        borderRadius: 10,
                        border: `1.5px solid ${borderCol}`,
                        background: bgCol,
                      }}
                    >
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink)' }}>{node.label}</div>
                      {node.sub && (
                        <div style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--muted)', marginTop: 2 }}>
                          {node.sub}
                        </div>
                      )}
                    </div>
                    {idx < arr.length - 1 && (
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--muted)' }}>→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 9 }}>
              {DBMS_VISUALS[topic.id].caption}
            </div>
          </div>
        )}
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
