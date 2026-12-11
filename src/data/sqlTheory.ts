import { TheoryQA } from '../types';
import { TheoryDeepDive } from './theoryExtras';

export const SQL_THEORY: TheoryQA[] = [
  { id: 201, question: 'What is SQL and a Relational Database (RDBMS)?', answer: 'SQL (Structured Query Language) is used to query and manage data in relational databases (PostgreSQL, MySQL, SQLite) where data is stored in tables with rows and columns linked by keys.' },
  { id: 202, question: 'What is a Primary Key vs a Foreign Key?', answer: 'A Primary Key uniquely identifies every row in a table (`NOT NULL` + `UNIQUE`). A Foreign Key references a Primary Key in another table to enforce referential integrity.' },
  { id: 203, question: 'What is the SQL Query Execution Order?', answer: 'Although you write `SELECT` first, the database executes: `FROM` -> `JOIN` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.' },
  { id: 204, question: 'What is the difference between WHERE and HAVING?', answer: '`WHERE` filters individual rows BEFORE `GROUP BY`. `HAVING` filters aggregated groups AFTER `GROUP BY`.' },
  { id: 205, question: 'What is the difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN?', answer: '`INNER JOIN` returns only matching rows in both tables. `LEFT JOIN` returns all left rows + matched right rows (`NULL` if no match). `RIGHT JOIN` keeps all right rows.' },
  { id: 206, question: 'What is NULL in SQL and how do you check for it?', answer: '`NULL` means unknown or missing (not `0` or `""`). Never use `= NULL`; always use `IS NULL` or `IS NOT NULL`, and `COALESCE(col, default)` for fallback values.' },
  { id: 207, question: 'What is a CTE (WITH clause) vs a Subquery?', answer: 'A CTE (`WITH name AS (...)`) creates a readable, reusable named temporary result at the top of a query, whereas a subquery is nested inline inside `FROM` or `WHERE`.' },
  { id: 208, question: 'What is a Window Function (OVER) vs GROUP BY?', answer: '`GROUP BY` collapses many rows into one summary row per group. Window functions (`OVER (PARTITION BY ... ORDER BY ...)`) compute ranks or running totals while keeping every individual row.' },
  { id: 209, question: 'What is the difference between ROW_NUMBER(), RANK(), and DENSE_RANK()?', answer: 'For ties `[100, 100, 90]`: `ROW_NUMBER()` gives `1, 2, 3`; `RANK()` gives `1, 1, 3` (skips 2); `DENSE_RANK()` gives `1, 1, 2` (no gaps).' },
  { id: 210, question: 'What is a Database Index and how does a B-Tree work?', answer: 'An Index is a sorted lookup structure (usually a B-Tree) that speeds up `WHERE` and `JOIN` queries from `O(n)` full-table scans to `O(log n)` lookups, at the cost of slightly slower `INSERT`/`UPDATE`.' },
  { id: 211, question: 'What is Normalization (1NF, 2NF, 3NF)?', answer: 'Normalization organizes tables to reduce duplicate data and update anomalies: 1NF (atomic values), 2NF (no partial dependencies), 3NF (no transitive dependencies).' },
  { id: 212, question: 'What are ACID properties in Transactions?', answer: 'Atomicity (all-or-nothing), Consistency (valid state/constraints), Isolation (concurrent transactions do not corrupt each other), Durability (committed data survives crashes).' },
  { id: 213, question: 'What is the difference between DELETE, TRUNCATE, and DROP?', answer: '`DELETE` removes specific rows (`WHERE`, logged, rollbackable). `TRUNCATE` quickly empties all rows. `DROP` deletes the entire table schema and data.' },
  { id: 214, question: 'What is UNION vs UNION ALL?', answer: '`UNION` combines two query results and removes duplicates (slower sort/hash). `UNION ALL` keeps all rows including duplicates (faster).' },
  { id: 215, question: 'What is SQL Injection and how do you prevent it?', answer: 'SQL Injection happens when untrusted user input is concatenated directly into a SQL string. Prevent it 100% by using parameterized queries / prepared statements (`$1`, `?`).' },
];

export function getSqlTheoryDeepDive(qa: TheoryQA): TheoryDeepDive {
  const q = qa.question.toLowerCase();
  let snippet = `SELECT name, salary\nFROM Employees\nWHERE salary > 60000\nORDER BY salary DESC;`;
  let out = `Alice | 95000\nBob   | 82000`;

  if (q.includes('where') && q.includes('having')) {
    snippet = `SELECT dept_id, COUNT(*) AS cnt\nFROM Employees\nWHERE salary > 50000\nGROUP BY dept_id\nHAVING COUNT(*) >= 2;`;
    out = `dept_id=1 | cnt=2\ndept_id=3 | cnt=2`;
  } else if (q.includes('join')) {
    snippet = `SELECT e.name, d.dept_name\nFROM Employees e\nLEFT JOIN Departments d ON e.dept_id = d.id;`;
    out = `Alice | Engineering\nBob   | Engineering`;
  } else if (q.includes('cte')) {
    snippet = `WITH HighEarners AS (\n    SELECT name, salary FROM Employees WHERE salary > 70000\n)\nSELECT * FROM HighEarners;`;
    out = `Alice   | 95000\nBob     | 82000\nCharlie | 72000`;
  } else if (q.includes('row_number') || q.includes('window')) {
    snippet = `SELECT name, salary,\n       DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\nFROM Employees;`;
    out = `Alice | 95000 | 1\nBob   | 82000 | 2`;
  } else if (q.includes('null')) {
    snippet = `SELECT name, COALESCE(manager_id, 0) AS mgr\nFROM Employees\nWHERE manager_id IS NULL;`;
    out = `Alice | 0`;
  } else if (q.includes('index')) {
    snippet = `CREATE INDEX idx_emp_dept ON Employees(dept_id);\n-- Speeds up: SELECT * FROM Employees WHERE dept_id = 1;`;
    out = `Index Scan using idx_emp_dept (O(log n))`;
  } else if (q.includes('acid')) {
    snippet = `BEGIN;\nUPDATE Accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE Accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;`;
    out = `Transaction committed atomically`;
  } else if (q.includes('injection')) {
    snippet = `-- UNSAFE: "SELECT * FROM Users WHERE email = '" + input + "'"\n-- SAFE (Parameterized):\nSELECT * FROM Users WHERE email = $1;`;
    out = `Parameterized query treats input strictly as data`;
  }

  return {
    analogy: qa.answer,
    keyRules: [
      qa.answer,
      'Always verify indexes, NULL handling, and whether filtering belongs in `WHERE` vs `HAVING`.',
    ],
    commonMistake: q.includes('null')
      ? 'Writing `WHERE col = NULL` instead of `WHERE col IS NULL`.'
      : q.includes('where')
      ? 'Trying to put `COUNT(*)` inside `WHERE` instead of `HAVING`.'
      : 'Forgetting a `WHERE` clause on `UPDATE` or `DELETE`!',
    pythonSnippet: snippet,
    pythonOutput: out,
    javaSnippet: snippet,
    javaOutput: out,
    complexity: 'SQL Core Concept',
    keywords: [],
  };
}
