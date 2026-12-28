import { PythonConcept } from './pythonConcepts';

export const SQL_CONCEPTS: PythonConcept[] = [
  {
    id: 'sql-1',
    level: 'Beginner',
    category: '1. SQL Foundations',
    title: 'SELECT, FROM, WHERE & ORDER BY',
    summary:
      'SQL reads data declaratively: `FROM` picks the table, `WHERE` filters individual rows, `SELECT` chooses columns, and `ORDER BY` sorts the output.',
    keyPoints: [
      'SQL logical execution order: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.',
      'Always use `IS NULL` / `IS NOT NULL` (never `= NULL`).',
      'Use `LIMIT` and `OFFSET` for pagination.',
    ],
    code: `SELECT name, salary
FROM Employees
WHERE dept_id = 1 AND salary > 60000
ORDER BY salary DESC
LIMIT 5;`,
    expectedOutput: `Alice | 95000
Bob   | 82000`,
    gotcha: 'You cannot use a `SELECT` column alias inside `WHERE` because `WHERE` runs *before* `SELECT`!',
  },
  {
    id: 'sql-2',
    level: 'Beginner',
    category: '2. Aggregations & Grouping',
    title: 'COUNT, SUM, AVG, GROUP BY & HAVING',
    summary:
      '`GROUP BY` buckets rows sharing the same key so aggregate functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) compute one summary row per bucket.',
    keyPoints: [
      '`COUNT(*)` counts all rows including `NULL`; `COUNT(col)` skips `NULL`; `COUNT(DISTINCT col)` counts unique non-`NULL` values.',
      '`WHERE` filters rows *before* grouping; `HAVING` filters groups *after* grouping.',
      'Every non-aggregated column in `SELECT` must appear in `GROUP BY`.',
      'For portability, repeat the aggregate expression in `HAVING` instead of relying on a `SELECT` alias.',
    ],
    code: `SELECT dept_id, COUNT(*) AS emp_count, AVG(salary) AS avg_pay
FROM Employees
WHERE salary > 50000
GROUP BY dept_id
HAVING COUNT(*) >= 2
ORDER BY avg_pay DESC;`,
    expectedOutput: `dept_id=1 | emp_count=2 | avg_pay=88500
dept_id=3 | emp_count=2 | avg_pay=63500`,
    gotcha: 'Putting `COUNT(*)` inside `WHERE` fails because aggregates only exist after `GROUP BY` — use `HAVING` instead.',
  },
  {
    id: 'sql-3',
    level: 'Intermediate',
    category: '3. Joins & Relationships',
    title: 'INNER JOIN, LEFT JOIN & Self Joins',
    summary:
      'Joins combine rows from two tables side-by-side using a matching key (`ON a.id = b.a_id`).',
    keyPoints: [
      '`INNER JOIN`: keeps only rows with matches in BOTH tables.',
      '`LEFT JOIN`: keeps ALL rows from the left table (`NULL` for unmatched right columns).',
      'Anti-join pattern: find unmatched rows using `LEFT JOIN ... WHERE right.id IS NULL`.',
      '`SELF JOIN` joins a table to itself (with two aliases like `e` and `m`) for employee-manager hierarchies.',
    ],
    code: `SELECT e.name, d.dept_name
FROM Employees e
LEFT JOIN Departments d ON e.dept_id = d.id;`,
    expectedOutput: `Alice   | Engineering
Bob     | Engineering
Charlie | Product`,
    gotcha: 'Filtering a right-table column in `WHERE` after a `LEFT JOIN` drops `NULL`-padded rows and silently turns it into an `INNER JOIN`!',
  },
  {
    id: 'sql-4',
    level: 'Intermediate',
    category: '4. CTEs & Subqueries',
    title: 'WITH (CTEs) & Correlated Subqueries',
    summary:
      'A Common Table Expression (`WITH cte AS (...)`) breaks a complex query into clean, readable named steps.',
    keyPoints: [
      'CTEs replace deeply nested subqueries and can be chained (`WITH a AS (...), b AS (...)`).',
      'Recursive CTEs (`WITH RECURSIVE`) traverse org charts, trees, and generate number/date series.',
      '`EXISTS` stops scanning as soon as one matching row is found.',
    ],
    code: `WITH DeptAvg AS (
    SELECT dept_id, AVG(salary) AS avg_sal
    FROM Employees
    GROUP BY dept_id
)
SELECT e.name, e.salary, d.avg_sal
FROM Employees e
JOIN DeptAvg d ON e.dept_id = d.dept_id
WHERE e.salary > d.avg_sal;`,
    expectedOutput: `Alice   | 95000 | 88500
Charlie | 72000 | 63500`,
    gotcha: 'Never use `NOT IN (subquery)` if the subquery can return even one `NULL` — use `NOT EXISTS` instead.',
  },
  {
    id: 'sql-5',
    level: 'Advanced',
    category: '5. Window Functions & Indexing',
    title: 'OVER(), ROW_NUMBER, RANK, DENSE_RANK & Indexes',
    summary:
      'Window functions compute rankings, running totals, and `LAG`/`LEAD` across a partition **without** collapsing rows like `GROUP BY` does.',
    keyPoints: [
      '`ROW_NUMBER()`: 1, 2, 3, 4 (unique).',
      '`RANK()`: 1, 2, 2, 4 (skips on tie); `DENSE_RANK()`: 1, 2, 2, 3 (no gaps — best for Nth highest salary).',
      'B-Tree indexes speed up `WHERE`, `JOIN`, and `ORDER BY` from `O(n)` to `O(log n)`.',
    ],
    code: `SELECT name, dept_id, salary,
       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank
FROM Employees;`,
    expectedOutput: `Alice   | 1 | 95000 | 1
Bob     | 1 | 82000 | 2
Charlie | 3 | 72000 | 1`,
    gotcha: 'Window functions cannot be placed directly inside `WHERE`; wrap them in a CTE or subquery first.',
  },
  {
    id: 'sql-6',
    level: 'Beginner',
    category: '1. SQL Foundations',
    title: 'WHERE Operators: IN, BETWEEN, LIKE & NULL',
    summary:
      'Expressive row-level filters combine range checks (`BETWEEN`), list checks (`IN`), wildcard matching (`LIKE`), and explicit `NULL` checks (`IS NULL`).',
    keyPoints: [
      '`BETWEEN a AND b` is **inclusive** of both endpoints (`>= a AND <= b`).',
      '`LIKE` uses `%` (zero or more characters) and `_` (exactly one character).',
      '`NULL` means unknown/missing, not `0` or `""` — use `IS NULL`, `IS NOT NULL`, and `COALESCE()`.',
      'Remember `AND` has higher precedence than `OR`; always add parentheses when mixing them.',
    ],
    code: `SELECT name, salary
FROM Employees
WHERE dept_id IN (1, 3)
  AND salary BETWEEN 55000 AND 95000
  AND name LIKE 'A%';`,
    expectedOutput: `Alice | 95000`,
    gotcha: 'Writing `WHERE salary = NULL` always returns 0 rows because `NULL = NULL` evaluates to `UNKNOWN`.',
  },
  {
    id: 'sql-7',
    level: 'Beginner',
    category: '2. Aggregations & Grouping',
    title: 'WHERE vs HAVING & Logical Execution Order',
    summary:
      'Golden Rule: **`WHERE` filters individual rows before grouping; `HAVING` filters groups after aggregation.**',
    keyPoints: [
      'Logical execution order: `FROM` -> `JOIN` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.',
      'Filtering rows in `WHERE` before `GROUP BY` reduces the rows aggregated and changes `AVG`/`COUNT` results.',
      'Use `WHERE` for non-aggregate row conditions (e.g. `dept_id = 1`) instead of `HAVING`.',
    ],
    code: `SELECT dept_id, COUNT(*) AS qualifying_emp, AVG(salary) AS avg_sal
FROM Employees
WHERE salary > 50000
GROUP BY dept_id
HAVING COUNT(*) >= 2
ORDER BY avg_sal DESC
LIMIT 3;`,
    expectedOutput: `dept_id=1 | qualifying_emp=2 | avg_sal=88500
dept_id=3 | qualifying_emp=2 | avg_sal=63500`,
    gotcha: 'Only rows that pass `WHERE` are included when `GROUP BY` computes `COUNT`, `SUM`, and `AVG`.',
  },
  {
    id: 'sql-8',
    level: 'Intermediate',
    category: '3. Joins & Relationships',
    title: 'CASE WHEN, Conditional Aggregation & UNION',
    summary:
      '`CASE WHEN` adds `if/else` branching inside SQL queries, while `UNION` / `UNION ALL` stack results vertically.',
    keyPoints: [
      'Conditional aggregation (`SUM(CASE WHEN cond THEN 1 ELSE 0 END)`) computes multiple metrics in one scan.',
      '`UNION` removes duplicates (slower); `UNION ALL` keeps all rows including duplicates (faster).',
      'Set operators (`UNION`, `INTERSECT`, `EXCEPT`) require the same column count and compatible types.',
    ],
    code: `SELECT
    dept_id,
    COUNT(*) AS total,
    SUM(CASE WHEN salary >= 75000 THEN 1 ELSE 0 END) AS senior_count
FROM Employees
GROUP BY dept_id;`,
    expectedOutput: `dept_id=1 | total=2 | senior_count=2
dept_id=2 | total=1 | senior_count=0
dept_id=3 | total=2 | senior_count=0`,
    gotcha: 'Omitting `ELSE` in a `CASE WHEN` expression returns `NULL` for unmatched rows (which can skew `SUM`/`AVG`).',
  },
  {
    id: 'sql-9',
    level: 'Advanced',
    category: '5. Window Functions & Indexing',
    title: 'LAG, LEAD, Running Totals & Top-N Per Group',
    summary:
      'Use `LAG()`/`LEAD()` to compare adjacent rows and `SUM() OVER (ORDER BY ...)` for cumulative metrics without self-joins.',
    keyPoints: [
      '`LAG(col, 1)` reads the previous row; `LEAD(col, 1)` reads the next row.',
      'Use explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for exact row-by-row running totals.',
      'Combine a CTE with `DENSE_RANK() OVER (PARTITION BY ...)` to solve Top-N per group cleanly.',
    ],
    code: `SELECT
    order_date,
    amount,
    SUM(amount) OVER (
        ORDER BY order_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS running_total
FROM Orders;`,
    expectedOutput: `2026-01-05 | 1200 | 1200
2026-01-06 | 45   | 1245
2026-01-10 | 1200 | 2445
2026-02-01 | 150  | 2595`,
    gotcha: 'Using `RANK()` for "2nd highest salary" returns zero rows when two people tie for 1st — always prefer `DENSE_RANK()`.',
  },
  {
    id: 'sql-10',
    level: 'Advanced',
    category: '6. Design, Transactions & Security',
    title: 'Normalization, ACID, Composite Indexes & Injection',
    summary:
      'Production SQL balances clean relational design (3NF), fast lookups (B-Tree leftmost prefix), atomic transactions (ACID), and parameterized security.',
    keyPoints: [
      '1NF: atomic cells; 2NF: no partial dependency on composite PK; 3NF: no transitive dependency.',
      'Composite index `(dept_id, salary)` serves `dept_id` alone and `(dept_id, salary)`, NOT `salary` alone.',
      'ACID guarantees all-or-nothing, valid, isolated, crash-safe transactions via `BEGIN` / `COMMIT` / `ROLLBACK`.',
      'Prevent SQL Injection 100% using parameterized queries (`$1`, `?`), never string concatenation.',
    ],
    code: `-- Safe parameterized transaction
BEGIN;
UPDATE Accounts SET balance = balance - $1 WHERE id = $2;
UPDATE Accounts SET balance = balance + $1 WHERE id = $3;
COMMIT;`,
    expectedOutput: `Transaction committed atomically with parameterized inputs`,
    gotcha: 'Wrapping an indexed column in a function like `WHERE YEAR(hire_date) = 2024` prevents standard B-Tree index usage.',
  },
];
