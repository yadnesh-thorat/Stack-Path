export interface DbmsTopic {
  id: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  keyPoints: string[];
  code: string;
  interviewTip: string;
}

export const DBMS_TOPICS: DbmsTopic[] = [
  {
    id: 1,
    category: '1. Fundamentals & Keys',
    level: 'Beginner',
    title: 'DBMS vs RDBMS & Data Models',
    summary:
      'A DBMS stores and manages data as files or hierarchies, whereas an RDBMS (PostgreSQL, MySQL) stores data in normalized tables (relations) with primary/foreign keys and ACID guarantees.',
    keyPoints: [
      'DBMS may lack strict relational integrity; RDBMS enforces constraints (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`).',
      'Three-schema architecture: External (views), Conceptual (logical tables), Internal (physical disk/B+Tree storage).',
      'Data independence lets you change physical indexes without rewriting application SQL.',
    ],
    code: `-- RDBMS enforces relationships & constraints
CREATE TABLE departments (
  id INT PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE employees (
  id INT PRIMARY KEY,
  dept_id INT REFERENCES departments(id),
  salary DECIMAL(10, 2) CHECK (salary > 0)
);`,
    interviewTip: 'Mention Codd\'s rules, ACID compliance, and foreign-key referential integrity when comparing RDBMS vs file-based DBMS.',
  },
  {
    id: 2,
    category: '1. Fundamentals & Keys',
    level: 'Beginner',
    title: 'Keys: Super, Candidate, Primary, Alternate & Foreign Key',
    summary:
      'Keys uniquely identify rows and link tables across a relational schema.',
    keyPoints: [
      '**Super Key**: Any set of attributes that uniquely identifies a row (may contain extra columns).',
      '**Candidate Key**: A **minimal** Super Key (no redundant attribute).',
      '**Primary Key**: The chosen Candidate Key (`NOT NULL` + `UNIQUE`). Remaining candidate keys are **Alternate Keys**.',
      '**Foreign Key**: References a Primary/Unique Key in another table to enforce referential integrity (`ON DELETE CASCADE` / `SET NULL`).',
    ],
    code: `-- Table: Student(roll_no, email, aadhaar, name)
-- Super Keys: {roll_no}, {email}, {roll_no, name}, ...
-- Candidate Keys: {roll_no}, {email}, {aadhaar}
-- Primary Key: roll_no
-- Alternate Keys: email, aadhaar`,
    interviewTip: 'Every Primary Key is a Candidate Key, and every Candidate Key is a Super Key — the reverse is not always true.',
  },
  {
    id: 3,
    category: '1. Fundamentals & Keys',
    level: 'Beginner',
    title: 'ER Model, Cardinality & Weak Entities',
    summary:
      'Entity-Relationship (ER) diagrams model real-world objects (entities), properties (attributes), and relationships (`1:1`, `1:N`, `M:N`) before creating SQL tables.',
    keyPoints: [
      '`1:N` relationship: Place the `1`-side Primary Key as a Foreign Key on the `N`-side table.',
      '`M:N` relationship: Always requires a **junction / bridge table** holding both Foreign Keys.',
      '**Weak Entity**: Cannot be uniquely identified without an owner entity (e.g., `OrderItem` depends on `Order`).',
    ],
    code: `-- M:N (Students <-> Courses) via junction table
CREATE TABLE enrollments (
  student_id INT,
  course_id INT,
  PRIMARY KEY (student_id, course_id)
);`,
    interviewTip: 'When designing schemas in interviews, always resolve `M:N` relationships into a junction table with a composite primary key.',
  },
  {
    id: 4,
    category: '2. Normalization',
    level: 'Intermediate',
    title: 'Normalization: 1NF, 2NF & 3NF',
    summary:
      'Normalization eliminates data redundancy and insertion/update/deletion anomalies by decomposing tables based on functional dependencies (`X -> Y`).',
    keyPoints: [
      '**1NF**: Atomic values only — no repeating groups or comma-separated lists in a cell.',
      '**2NF**: In 1NF + no **partial dependency** (no non-key column depends on only part of a composite primary key).',
      '**3NF**: In 2NF + no **transitive dependency** (non-key -> non-key, e.g., `emp_id -> zip -> city`).',
    ],
    code: `-- Violates 3NF: emp_id -> dept_id -> dept_name
-- Fix: Split into two 3NF tables
Employees(emp_id PK, name, dept_id FK)
Departments(dept_id PK, dept_name)`,
    interviewTip: 'Remember the phrase: "The key, the whole key (2NF), and nothing but the key (3NF)."',
  },
  {
    id: 5,
    category: '2. Normalization',
    level: 'Intermediate',
    title: 'BCNF & Controlled Denormalization',
    summary:
      'Boyce-Codd Normal Form (BCNF) is a stricter 3NF: for every non-trivial functional dependency `X -> Y`, `X` must be a **Super Key**. Denormalization intentionally re-adds redundancy to speed up read-heavy joins.',
    keyPoints: [
      'A table in 3NF can still violate BCNF if a non-superkey determines part of a candidate key.',
      'BCNF eliminates all redundancy caused by functional dependencies (though rare 3NF cases trade dependency preservation).',
      'Analytical/read-heavy systems (OLAP, feeds) denormalize (e.g., storing `comment_count` on `posts`) to avoid expensive `JOIN` + `COUNT`.',
    ],
    code: `-- Denormalization example for fast dashboard reads
ALTER TABLE posts ADD COLUMN like_count INT DEFAULT 0;`,
    interviewTip: 'OLTP databases optimize for 3NF/BCNF write consistency; OLAP/analytics warehouses denormalize (Star/Snowflake schema) for fast reads.',
  },
  {
    id: 6,
    category: '3. Transactions & Concurrency',
    level: 'Beginner',
    title: 'ACID Properties in Depth',
    summary:
      'ACID guarantees reliable database transactions even under concurrent users and power failures.',
    keyPoints: [
      '**Atomicity**: All-or-nothing (`COMMIT` or `ROLLBACK` via Undo Log).',
      '**Consistency**: Constraints, triggers, and invariants stay valid before and after a transaction.',
      '**Isolation**: Concurrent transactions do not corrupt each other\'s intermediate state (Locks / MVCC).',
      '**Durability**: Once committed, changes survive crashes via **Write-Ahead Logging (WAL)**.',
    ],
    code: `BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT; -- Both succeed or both roll back`,
    interviewTip: 'Know the mechanisms: **WAL (Redo log)** powers Durability, **Undo log** powers Atomicity, and **MVCC / Locks** power Isolation.',
  },
  {
    id: 7,
    category: '3. Transactions & Concurrency',
    level: 'Intermediate',
    title: 'Isolation Levels & Read Anomalies',
    summary:
      'SQL defines 4 isolation levels that trade off concurrency throughput against read anomalies (Dirty Read, Non-Repeatable Read, Phantom Read).',
    keyPoints: [
      '**Read Uncommitted**: Allows Dirty, Non-Repeatable, and Phantom reads.',
      '**Read Committed** (Postgres default): Prevents Dirty Reads.',
      '**Repeatable Read** (MySQL InnoDB default): Prevents Dirty + Non-Repeatable Reads (InnoDB uses gap locks to prevent Phantoms too).',
      '**Serializable**: Strictest — prevents all 3 anomalies (lowest concurrency).',
    ],
    code: `SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
BEGIN;
SELECT balance FROM accounts WHERE id = 1;`,
    interviewTip: 'Explain **MVCC (Multi-Version Concurrency Control)**: readers see a consistent snapshot without blocking writers.',
  },
  {
    id: 8,
    category: '3. Transactions & Concurrency',
    level: 'Intermediate',
    title: 'Two-Phase Locking (2PL) & Deadlocks',
    summary:
      'Two-Phase Locking ensures conflict-serializable schedules using a Growing phase (acquire locks only) and Shrinking phase (release locks only).',
    keyPoints: [
      '**Shared Lock (S)**: Multiple transactions can read simultaneously.',
      '**Exclusive Lock (X)**: Required for writes; blocks other S and X locks.',
      '**Deadlock**: `T1` holds `A` waiting for `B`, while `T2` holds `B` waiting for `A`. Solved via Wait-For Graph detection, timeouts, or consistent lock ordering.',
    ],
    code: `-- Deadlock prevention: always lock lower ID first
SELECT * FROM accounts WHERE id IN (1, 2) ORDER BY id FOR UPDATE;`,
    interviewTip: 'Strict 2PL holds all Exclusive (X) locks until `COMMIT`/`ABORT`, preventing cascading rollbacks.',
  },
  {
    id: 9,
    category: '4. Indexing & Storage',
    level: 'Intermediate',
    title: 'B-Tree & B+Tree Indexing Internals',
    summary:
      'Databases use **B+Trees** (not binary trees) for indexes because high fanout keeps tree height tiny (`3–4` disk reads for millions of rows) and leaf nodes form a linked list for fast range scans.',
    keyPoints: [
      'Internal B+Tree nodes store only **routing keys** (no row data), maximizing keys per disk page.',
      'Leaf nodes store row pointers (or actual rows) and are doubly linked -> fast `BETWEEN`, `>`, `<`, `ORDER BY`.',
      'Trade-off: Indexes speed up `SELECT`/`WHERE` (`O(log N)`) but slow down `INSERT`/`UPDATE`/`DELETE` because indexes must also be updated.',
    ],
    code: `-- Composite index: Leftmost Prefix Rule applies!
CREATE INDEX idx_emp_dept_sal ON employees(dept_id, salary);
-- Uses index: WHERE dept_id = 5 AND salary > 80000
-- Skips index: WHERE salary > 80000 (missing leftmost dept_id)`,
    interviewTip: 'Always explain the **Leftmost Prefix Rule** for composite indexes `(a, b, c)`: queries on `(a)` or `(a, b)` use it, `(b)` alone does not.',
  },
  {
    id: 10,
    category: '4. Indexing & Storage',
    level: 'Intermediate',
    title: 'Clustered vs Non-Clustered Index & Covering Index',
    summary:
      'A **Clustered Index** determines the physical sort order of rows on disk (only 1 per table, usually the Primary Key). A **Non-Clustered Index** is a separate B+Tree holding key + row pointer.',
    keyPoints: [
      'Clustered Index lookup reads the row directly in 1 tree traversal.',
      'Non-Clustered Index requires a tree lookup + a heap/clustered-key lookup (unless it is a **Covering Index**).',
      '**Covering Index**: Includes all columns needed by `SELECT` + `WHERE` so the DB answers from the index alone (`Index-Only Scan`).',
    ],
    code: `-- Covering index avoids touching the main table heap
CREATE INDEX idx_user_email_name ON users(email) INCLUDE (name);
SELECT name FROM users WHERE email = 'ada@example.com';`,
    interviewTip: 'Mention `EXPLAIN ANALYZE` to check whether a query does a `Seq Scan`, `Index Scan`, or `Index Only Scan`.',
  },
  {
    id: 11,
    category: '5. Distributed & NoSQL',
    level: 'Advanced',
    title: 'SQL vs NoSQL & CAP Theorem',
    summary:
      'NoSQL databases (Document, Key-Value, Column-Family, Graph) trade strict joins/schemas for horizontal scalability. **CAP Theorem** states a distributed store under a network **Partition (P)** must choose **Consistency (C)** or **Availability (A)**.',
    keyPoints: [
      '**CP systems** (HBase, MongoDB default, Zookeeper): Reject writes on minority side to prevent stale reads.',
      '**AP systems** (Cassandra, DynamoDB): Stay available with eventual consistency.',
      'Use SQL for financial/relational data; NoSQL for high-write logs, catalogs, or graph traversals.',
    ],
    code: `-- CAP summary:
-- Partition (P) is unavoidable in networks -> choose CP or AP
-- Relational ACID (single node) vs BASE (Basically Available, Soft state, Eventual consistency)`,
    interviewTip: 'In interviews, clarify that `CA` is impossible in a distributed system because network partitions (`P`) always happen eventually.',
  },
  {
    id: 12,
    category: '5. Distributed & NoSQL',
    level: 'Advanced',
    title: 'Sharding, Partitioning & Replication',
    summary:
      '**Replication** copies data across nodes for high availability and read scaling. **Partitioning** splits a large table inside one DB; **Sharding** distributes rows horizontally across multiple DB servers.',
    keyPoints: [
      '**Leader-Follower Replication**: Writes go to Leader; reads scale across Read Replicas (watch out for replication lag!).',
      '**Hash Sharding** (`hash(user_id) % N` or Consistent Hashing): Even distribution, harder range queries.',
      '**Range Sharding** (`created_at` or `user_id` ranges): Great range queries, risk of hotspots.',
    ],
    code: `-- PostgreSQL declarative range partitioning
CREATE TABLE logs (id BIGINT, created_at DATE) PARTITION BY RANGE (created_at);`,
    interviewTip: 'Mention **Consistent Hashing** when discussing how to add/remove shard servers without reshuffling all keys.',
  },
];
