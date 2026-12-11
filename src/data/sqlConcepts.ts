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
      'SQL execution order: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.',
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
      '`COUNT(*)` counts all rows; `COUNT(col)` skips `NULL` values.',
      '`WHERE` filters rows *before* grouping; `HAVING` filters groups *after* grouping.',
      'Every non-aggregated column in `SELECT` must appear in `GROUP BY`.',
    ],
    code: `SELECT dept_id, COUNT(*) AS emp_count, AVG(salary) AS avg_pay
FROM Employees
GROUP BY dept_id
HAVING COUNT(*) >= 2;`,
    expectedOutput: `dept_id=1 | emp_count=2 | avg_pay=88500
dept_id=3 | emp_count=2 | avg_pay=63500`,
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
      'Find unmatched rows using `LEFT JOIN ... WHERE right.id IS NULL`.',
    ],
    code: `SELECT e.name, d.dept_name
FROM Employees e
LEFT JOIN Departments d ON e.dept_id = d.id;`,
    expectedOutput: `Alice   | Engineering
Bob     | Engineering
Charlie | Product`,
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
      'Recursive CTEs (`WITH RECURSIVE`) traverse org charts and trees.',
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
      '`RANK()`: 1, 2, 2, 4 (skips on tie); `DENSE_RANK()`: 1, 2, 2, 3 (no gaps).',
      'B-Tree indexes speed up `WHERE`, `JOIN`, and `ORDER BY` from `O(n)` to `O(log n)`.',
    ],
    code: `SELECT name, dept_id, salary,
       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank
FROM Employees;`,
    expectedOutput: `Alice   | 1 | 95000 | 1
Bob     | 1 | 82000 | 2
Charlie | 3 | 72000 | 1`,
  },
];
