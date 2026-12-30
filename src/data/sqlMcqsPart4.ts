import { SqlMcqItem } from './sqlMcqsPart1';

export const SQL_MCQS_PART4: SqlMcqItem[] = [
  {
    "id": 301,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `bonus` in WHERE:",
    "sql": "SELECT id, salary * 0.15 AS bonus\nFROM emp\nWHERE bonus > 2000;",
    "options": [
      "AS cannot define numeric aliases",
      "WHERE runs before SELECT; repeat `salary * 0.15 > 2000` or use a CTE",
      "Table `emp` needs ORDER BY"
    ],
    "answer": 1,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `bonus` does not exist yet in WHERE."
  },
  {
    "id": 302,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `net_pay` in WHERE:",
    "sql": "SELECT id, salary - tax AS net_pay\nFROM payroll\nWHERE net_pay > 50000;",
    "options": [
      "WHERE runs before SELECT; repeat `salary - tax > 50000` or use a CTE",
      "AS cannot define numeric aliases",
      "Table `payroll` needs ORDER BY"
    ],
    "answer": 0,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `net_pay` does not exist yet in WHERE."
  },
  {
    "id": 303,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `total_price` in WHERE:",
    "sql": "SELECT id, qty * unit_price AS total_price\nFROM order_items\nWHERE total_price > 500;",
    "options": [
      "AS cannot define numeric aliases",
      "Table `order_items` needs ORDER BY",
      "WHERE runs before SELECT; repeat `qty * unit_price > 500` or use a CTE"
    ],
    "answer": 2,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `total_price` does not exist yet in WHERE."
  },
  {
    "id": 304,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `discount_amt` in WHERE:",
    "sql": "SELECT id, price * 0.2 AS discount_amt\nFROM products\nWHERE discount_amt > 100;",
    "options": [
      "AS cannot define numeric aliases",
      "WHERE runs before SELECT; repeat `price * 0.2 > 100` or use a CTE",
      "Table `products` needs ORDER BY"
    ],
    "answer": 1,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `discount_amt` does not exist yet in WHERE."
  },
  {
    "id": 305,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `full_cost` in WHERE:",
    "sql": "SELECT id, subtotal + shipping AS full_cost\nFROM orders\nWHERE full_cost > 250;",
    "options": [
      "WHERE runs before SELECT; repeat `subtotal + shipping > 250` or use a CTE",
      "AS cannot define numeric aliases",
      "Table `orders` needs ORDER BY"
    ],
    "answer": 0,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `full_cost` does not exist yet in WHERE."
  },
  {
    "id": 306,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `margin` in WHERE:",
    "sql": "SELECT id, revenue - cost AS margin\nFROM sales\nWHERE margin > 10000;",
    "options": [
      "AS cannot define numeric aliases",
      "Table `sales` needs ORDER BY",
      "WHERE runs before SELECT; repeat `revenue - cost > 10000` or use a CTE"
    ],
    "answer": 2,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `margin` does not exist yet in WHERE."
  },
  {
    "id": 307,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `profit_pct` in WHERE:",
    "sql": "SELECT id, (revenue - cost) * 100.0 / revenue AS profit_pct\nFROM financials\nWHERE profit_pct > 20;",
    "options": [
      "AS cannot define numeric aliases",
      "WHERE runs before SELECT; repeat `(revenue - cost) * 100.0 / revenue > 20` or use a CTE",
      "Table `financials` needs ORDER BY"
    ],
    "answer": 1,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `profit_pct` does not exist yet in WHERE."
  },
  {
    "id": 308,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `age_next` in WHERE:",
    "sql": "SELECT id, age + 1 AS age_next\nFROM users\nWHERE age_next > 30;",
    "options": [
      "WHERE runs before SELECT; repeat `age + 1 > 30` or use a CTE",
      "AS cannot define numeric aliases",
      "Table `users` needs ORDER BY"
    ],
    "answer": 0,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `age_next` does not exist yet in WHERE."
  },
  {
    "id": 309,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `line_total` in WHERE:",
    "sql": "SELECT id, units * rate AS line_total\nFROM invoices\nWHERE line_total > 1500;",
    "options": [
      "AS cannot define numeric aliases",
      "Table `invoices` needs ORDER BY",
      "WHERE runs before SELECT; repeat `units * rate > 1500` or use a CTE"
    ],
    "answer": 2,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `line_total` does not exist yet in WHERE."
  },
  {
    "id": 310,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug filtering alias `gross_rev` in WHERE:",
    "sql": "SELECT id, orders * aov AS gross_rev\nFROM metrics\nWHERE gross_rev > 40000;",
    "options": [
      "AS cannot define numeric aliases",
      "WHERE runs before SELECT; repeat `orders * aov > 40000` or use a CTE",
      "Table `metrics` needs ORDER BY"
    ],
    "answer": 1,
    "explanation": "SQL evaluates WHERE logically before SELECT, so alias `gross_rev` does not exist yet in WHERE."
  },
  {
    "id": 311,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `deleted_at` in `users`:",
    "sql": "SELECT * FROM users\nWHERE deleted_at = NULL;",
    "options": [
      "Replace `= NULL` with `IS NULL`",
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`"
    ],
    "answer": 0,
    "explanation": "In SQL three-valued logic, `deleted_at = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 312,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `shipped_at` in `orders`:",
    "sql": "SELECT * FROM orders\nWHERE shipped_at = NULL;",
    "options": [
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`",
      "Replace `= NULL` with `IS NULL`"
    ],
    "answer": 2,
    "explanation": "In SQL three-valued logic, `shipped_at = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 313,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `closed_at` in `tickets`:",
    "sql": "SELECT * FROM tickets\nWHERE closed_at = NULL;",
    "options": [
      "Put quotes around `'NULL'`",
      "Replace `= NULL` with `IS NULL`",
      "Use `LIKE NULL`"
    ],
    "answer": 1,
    "explanation": "In SQL three-valued logic, `closed_at = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 314,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `manager_id` in `employees`:",
    "sql": "SELECT * FROM employees\nWHERE manager_id = NULL;",
    "options": [
      "Replace `= NULL` with `IS NULL`",
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`"
    ],
    "answer": 0,
    "explanation": "In SQL three-valued logic, `manager_id = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 315,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `middle_name` in `profiles`:",
    "sql": "SELECT * FROM profiles\nWHERE middle_name = NULL;",
    "options": [
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`",
      "Replace `= NULL` with `IS NULL`"
    ],
    "answer": 2,
    "explanation": "In SQL three-valued logic, `middle_name = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 316,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `discount_code` in `invoices`:",
    "sql": "SELECT * FROM invoices\nWHERE discount_code = NULL;",
    "options": [
      "Put quotes around `'NULL'`",
      "Replace `= NULL` with `IS NULL`",
      "Use `LIKE NULL`"
    ],
    "answer": 1,
    "explanation": "In SQL three-valued logic, `discount_code = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 317,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `verified_at` in `accounts`:",
    "sql": "SELECT * FROM accounts\nWHERE verified_at = NULL;",
    "options": [
      "Replace `= NULL` with `IS NULL`",
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`"
    ],
    "answer": 0,
    "explanation": "In SQL three-valued logic, `verified_at = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 318,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `completed_at` in `tasks`:",
    "sql": "SELECT * FROM tasks\nWHERE completed_at = NULL;",
    "options": [
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`",
      "Replace `= NULL` with `IS NULL`"
    ],
    "answer": 2,
    "explanation": "In SQL three-valued logic, `completed_at = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 319,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `resolved_by` in `incidents`:",
    "sql": "SELECT * FROM incidents\nWHERE resolved_by = NULL;",
    "options": [
      "Put quotes around `'NULL'`",
      "Replace `= NULL` with `IS NULL`",
      "Use `LIKE NULL`"
    ],
    "answer": 1,
    "explanation": "In SQL three-valued logic, `resolved_by = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 320,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking missing `parent_id` in `categories`:",
    "sql": "SELECT * FROM categories\nWHERE parent_id = NULL;",
    "options": [
      "Replace `= NULL` with `IS NULL`",
      "Put quotes around `'NULL'`",
      "Use `LIKE NULL`"
    ],
    "answer": 0,
    "explanation": "In SQL three-valued logic, `parent_id = NULL` evaluates to UNKNOWN and returns 0 rows."
  },
  {
    "id": 321,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `COUNT(*)` in `employees`:",
    "sql": "SELECT dept, COUNT(*) AS metric\nFROM employees\nWHERE COUNT(*) > 5\nGROUP BY dept;",
    "options": [
      "Remove `GROUP BY dept`",
      "Wrap `COUNT(*)` in DISTINCT",
      "Move `COUNT(*) > 5` from WHERE to HAVING"
    ],
    "answer": 2,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 322,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `SUM(amount)` in `orders`:",
    "sql": "SELECT customer_id, SUM(amount) AS metric\nFROM orders\nWHERE SUM(amount) > 1000\nGROUP BY customer_id;",
    "options": [
      "Remove `GROUP BY customer_id`",
      "Move `SUM(amount) > 1000` from WHERE to HAVING",
      "Wrap `SUM(amount)` in DISTINCT"
    ],
    "answer": 1,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 323,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `AVG(price)` in `products`:",
    "sql": "SELECT category, AVG(price) AS metric\nFROM products\nWHERE AVG(price) > 50\nGROUP BY category;",
    "options": [
      "Move `AVG(price) > 50` from WHERE to HAVING",
      "Remove `GROUP BY category`",
      "Wrap `AVG(price)` in DISTINCT"
    ],
    "answer": 0,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 324,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `MAX(sales)` in `quarterly_sales`:",
    "sql": "SELECT region, MAX(sales) AS metric\nFROM quarterly_sales\nWHERE MAX(sales) > 50000\nGROUP BY region;",
    "options": [
      "Remove `GROUP BY region`",
      "Wrap `MAX(sales)` in DISTINCT",
      "Move `MAX(sales) > 50000` from WHERE to HAVING"
    ],
    "answer": 2,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 325,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `COUNT(DISTINCT ip)` in `logins`:",
    "sql": "SELECT user_id, COUNT(DISTINCT ip) AS metric\nFROM logins\nWHERE COUNT(DISTINCT ip) > 3\nGROUP BY user_id;",
    "options": [
      "Remove `GROUP BY user_id`",
      "Move `COUNT(DISTINCT ip) > 3` from WHERE to HAVING",
      "Wrap `COUNT(DISTINCT ip)` in DISTINCT"
    ],
    "answer": 1,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 326,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `SUM(hours)` in `timesheets`:",
    "sql": "SELECT team_id, SUM(hours) AS metric\nFROM timesheets\nWHERE SUM(hours) > 40\nGROUP BY team_id;",
    "options": [
      "Move `SUM(hours) > 40` from WHERE to HAVING",
      "Remove `GROUP BY team_id`",
      "Wrap `SUM(hours)` in DISTINCT"
    ],
    "answer": 0,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 327,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `MIN(stock)` in `inventory`:",
    "sql": "SELECT store_id, MIN(stock) AS metric\nFROM inventory\nWHERE MIN(stock) > 5\nGROUP BY store_id;",
    "options": [
      "Remove `GROUP BY store_id`",
      "Wrap `MIN(stock)` in DISTINCT",
      "Move `MIN(stock) > 5` from WHERE to HAVING"
    ],
    "answer": 2,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 328,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `COUNT(*)` in `articles`:",
    "sql": "SELECT author_id, COUNT(*) AS metric\nFROM articles\nWHERE COUNT(*) > 10\nGROUP BY author_id;",
    "options": [
      "Remove `GROUP BY author_id`",
      "Move `COUNT(*) > 10` from WHERE to HAVING",
      "Wrap `COUNT(*)` in DISTINCT"
    ],
    "answer": 1,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 329,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `AVG(score)` in `enrollments`:",
    "sql": "SELECT course_id, AVG(score) AS metric\nFROM enrollments\nWHERE AVG(score) > 75\nGROUP BY course_id;",
    "options": [
      "Move `AVG(score) > 75` from WHERE to HAVING",
      "Remove `GROUP BY course_id`",
      "Wrap `AVG(score)` in DISTINCT"
    ],
    "answer": 0,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 330,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug filtering `SUM(cost)` in `expenses`:",
    "sql": "SELECT vendor_id, SUM(cost) AS metric\nFROM expenses\nWHERE SUM(cost) > 20000\nGROUP BY vendor_id;",
    "options": [
      "Remove `GROUP BY vendor_id`",
      "Wrap `SUM(cost)` in DISTINCT",
      "Move `SUM(cost) > 20000` from WHERE to HAVING"
    ],
    "answer": 2,
    "explanation": "Aggregate filters cannot live in WHERE because WHERE runs before grouping; use HAVING."
  },
  {
    "id": 331,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `employees` query:",
    "sql": "SELECT dept, name, AVG(salary)\nFROM employees\nGROUP BY dept;",
    "options": [
      "Move `dept` into ORDER BY",
      "Add `name` to GROUP BY (or aggregate it)",
      "Delete `AVG(salary)`"
    ],
    "answer": 1,
    "explanation": "Every non-aggregated column in SELECT (`name`) must appear in GROUP BY."
  },
  {
    "id": 332,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `orders` query:",
    "sql": "SELECT country, city, SUM(revenue)\nFROM orders\nGROUP BY country;",
    "options": [
      "Add `city` to GROUP BY (or aggregate it)",
      "Move `country` into ORDER BY",
      "Delete `SUM(revenue)`"
    ],
    "answer": 0,
    "explanation": "Every non-aggregated column in SELECT (`city`) must appear in GROUP BY."
  },
  {
    "id": 333,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `products` query:",
    "sql": "SELECT category, title, MAX(price)\nFROM products\nGROUP BY category;",
    "options": [
      "Move `category` into ORDER BY",
      "Delete `MAX(price)`",
      "Add `title` to GROUP BY (or aggregate it)"
    ],
    "answer": 2,
    "explanation": "Every non-aggregated column in SELECT (`title`) must appear in GROUP BY."
  },
  {
    "id": 334,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `members` query:",
    "sql": "SELECT team, role, COUNT(*)\nFROM members\nGROUP BY team;",
    "options": [
      "Move `team` into ORDER BY",
      "Add `role` to GROUP BY (or aggregate it)",
      "Delete `COUNT(*)`"
    ],
    "answer": 1,
    "explanation": "Every non-aggregated column in SELECT (`role`) must appear in GROUP BY."
  },
  {
    "id": 335,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `sales` query:",
    "sql": "SELECT year, month, SUM(units)\nFROM sales\nGROUP BY year;",
    "options": [
      "Add `month` to GROUP BY (or aggregate it)",
      "Move `year` into ORDER BY",
      "Delete `SUM(units)`"
    ],
    "answer": 0,
    "explanation": "Every non-aggregated column in SELECT (`month`) must appear in GROUP BY."
  },
  {
    "id": 336,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `wallets` query:",
    "sql": "SELECT account_id, currency, SUM(balance)\nFROM wallets\nGROUP BY account_id;",
    "options": [
      "Move `account_id` into ORDER BY",
      "Delete `SUM(balance)`",
      "Add `currency` to GROUP BY (or aggregate it)"
    ],
    "answer": 2,
    "explanation": "Every non-aggregated column in SELECT (`currency`) must appear in GROUP BY."
  },
  {
    "id": 337,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `tasks` query:",
    "sql": "SELECT project_id, status, COUNT(*)\nFROM tasks\nGROUP BY project_id;",
    "options": [
      "Move `project_id` into ORDER BY",
      "Add `status` to GROUP BY (or aggregate it)",
      "Delete `COUNT(*)`"
    ],
    "answer": 1,
    "explanation": "Every non-aggregated column in SELECT (`status`) must appear in GROUP BY."
  },
  {
    "id": 338,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `phones` query:",
    "sql": "SELECT brand, model, MIN(price)\nFROM phones\nGROUP BY brand;",
    "options": [
      "Add `model` to GROUP BY (or aggregate it)",
      "Move `brand` into ORDER BY",
      "Delete `MIN(price)`"
    ],
    "answer": 0,
    "explanation": "Every non-aggregated column in SELECT (`model`) must appear in GROUP BY."
  },
  {
    "id": 339,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `users` query:",
    "sql": "SELECT org_id, email, MAX(login_at)\nFROM users\nGROUP BY org_id;",
    "options": [
      "Move `org_id` into ORDER BY",
      "Delete `MAX(login_at)`",
      "Add `email` to GROUP BY (or aggregate it)"
    ],
    "answer": 2,
    "explanation": "Every non-aggregated column in SELECT (`email`) must appear in GROUP BY."
  },
  {
    "id": 340,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the GROUP BY bug in this `stock` query:",
    "sql": "SELECT warehouse, sku, SUM(qty)\nFROM stock\nGROUP BY warehouse;",
    "options": [
      "Move `warehouse` into ORDER BY",
      "Add `sku` to GROUP BY (or aggregate it)",
      "Delete `SUM(qty)`"
    ],
    "answer": 1,
    "explanation": "Every non-aggregated column in SELECT (`sku`) must appear in GROUP BY."
  },
  {
    "id": 341,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `customers`:",
    "sql": "SELECT c.id, o.id\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.status = 'paid';",
    "options": [
      "Move `o.status = 'paid'` into the ON clause so unmatched `customers` stay",
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT"
    ],
    "answer": 0,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 342,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `users`:",
    "sql": "SELECT u.id, s.id\nFROM users u\nLEFT JOIN sessions s ON u.id = s.user_id\nWHERE s.active = TRUE;",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT",
      "Move `s.active = TRUE` into the ON clause so unmatched `users` stay"
    ],
    "answer": 2,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 343,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `departments`:",
    "sql": "SELECT d.id, e.id\nFROM departments d\nLEFT JOIN employees e ON d.id = e.dept_id\nWHERE e.salary > 50000;",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Move `e.salary > 50000` into the ON clause so unmatched `departments` stay",
      "Add DISTINCT after SELECT"
    ],
    "answer": 1,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 344,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `products`:",
    "sql": "SELECT p.id, r.id\nFROM products p\nLEFT JOIN reviews r ON p.id = r.product_id\nWHERE r.rating >= 4;",
    "options": [
      "Move `r.rating >= 4` into the ON clause so unmatched `products` stay",
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT"
    ],
    "answer": 0,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 345,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `authors`:",
    "sql": "SELECT a.id, b.id\nFROM authors a\nLEFT JOIN books b ON a.id = b.author_id\nWHERE b.pub_year = 2026;",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT",
      "Move `b.pub_year = 2026` into the ON clause so unmatched `authors` stay"
    ],
    "answer": 2,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 346,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `projects`:",
    "sql": "SELECT p.id, b.id\nFROM projects p\nLEFT JOIN bugs b ON p.id = b.project_id\nWHERE b.severity = 'critical';",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Move `b.severity = 'critical'` into the ON clause so unmatched `projects` stay",
      "Add DISTINCT after SELECT"
    ],
    "answer": 1,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 347,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `stores`:",
    "sql": "SELECT s.id, sa.id\nFROM stores s\nLEFT JOIN sales sa ON s.id = sa.store_id\nWHERE sa.region = 'West';",
    "options": [
      "Move `sa.region = 'West'` into the ON clause so unmatched `stores` stay",
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT"
    ],
    "answer": 0,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 348,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `courses`:",
    "sql": "SELECT c.id, e.id\nFROM courses c\nLEFT JOIN enrollments e ON c.id = e.course_id\nWHERE e.completed = TRUE;",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT",
      "Move `e.completed = TRUE` into the ON clause so unmatched `courses` stay"
    ],
    "answer": 2,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 349,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `servers`:",
    "sql": "SELECT sv.id, al.id\nFROM servers sv\nLEFT JOIN alerts al ON sv.id = al.server_id\nWHERE al.level = 'high';",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Move `al.level = 'high'` into the ON clause so unmatched `servers` stay",
      "Add DISTINCT after SELECT"
    ],
    "answer": 1,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 350,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `accounts`:",
    "sql": "SELECT ac.id, tx.id\nFROM accounts ac\nLEFT JOIN txns tx ON ac.id = tx.account_id\nWHERE tx.amount > 1000;",
    "options": [
      "Move `tx.amount > 1000` into the ON clause so unmatched `accounts` stay",
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT"
    ],
    "answer": 0,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 351,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `teams`:",
    "sql": "SELECT t.id, rl.id\nFROM teams t\nLEFT JOIN releases rl ON t.id = rl.team_id\nWHERE rl.env = 'prod';",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT",
      "Move `rl.env = 'prod'` into the ON clause so unmatched `teams` stay"
    ],
    "answer": 2,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 352,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `clients`:",
    "sql": "SELECT cl.id, iv.id\nFROM clients cl\nLEFT JOIN invoices iv ON cl.id = iv.client_id\nWHERE iv.state = 'overdue';",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Move `iv.state = 'overdue'` into the ON clause so unmatched `clients` stay",
      "Add DISTINCT after SELECT"
    ],
    "answer": 1,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 353,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `students`:",
    "sql": "SELECT st.id, gr.id\nFROM students st\nLEFT JOIN grades gr ON st.id = gr.student_id\nWHERE gr.score >= 80;",
    "options": [
      "Move `gr.score >= 80` into the ON clause so unmatched `students` stay",
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT"
    ],
    "answer": 0,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 354,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `vendors`:",
    "sql": "SELECT v.id, ct.id\nFROM vendors v\nLEFT JOIN contracts ct ON v.id = ct.vendor_id\nWHERE ct.active = 1;",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Add DISTINCT after SELECT",
      "Move `ct.active = 1` into the ON clause so unmatched `vendors` stay"
    ],
    "answer": 2,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 355,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the LEFT JOIN bug — intent is to keep ALL `repos`:",
    "sql": "SELECT rp.id, pr.id\nFROM repos rp\nLEFT JOIN prs pr ON rp.id = pr.repo_id\nWHERE pr.status = 'merged';",
    "options": [
      "Change LEFT JOIN to CROSS JOIN",
      "Move `pr.status = 'merged'` into the ON clause so unmatched `repos` stay",
      "Add DISTINCT after SELECT"
    ],
    "answer": 1,
    "explanation": "Filtering right-table column in WHERE drops NULL unmatched rows, converting LEFT JOIN into INNER JOIN."
  },
  {
    "id": 356,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rnk` directly in WHERE:",
    "sql": "SELECT id, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk\nFROM employees\nWHERE rnk <= 3;",
    "options": [
      "WHERE executes before window functions; filter `rnk` in an outer CTE/subquery",
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE"
    ],
    "answer": 0,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 357,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `drnk` directly in WHERE:",
    "sql": "SELECT id, DENSE_RANK() OVER (PARTITION BY team ORDER BY score DESC) AS drnk\nFROM players\nWHERE drnk <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE",
      "WHERE executes before window functions; filter `drnk` in an outer CTE/subquery"
    ],
    "answer": 2,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 358,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rn` directly in WHERE:",
    "sql": "SELECT id, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn\nFROM orders\nWHERE rn <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "WHERE executes before window functions; filter `rn` in an outer CTE/subquery",
      "Use HAVING instead of WHERE"
    ],
    "answer": 1,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 359,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rn` directly in WHERE:",
    "sql": "SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY updated_at DESC) AS rn\nFROM users\nWHERE rn <= 3;",
    "options": [
      "WHERE executes before window functions; filter `rn` in an outer CTE/subquery",
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE"
    ],
    "answer": 0,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 360,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rnk` directly in WHERE:",
    "sql": "SELECT id, RANK() OVER (PARTITION BY category ORDER BY sales DESC) AS rnk\nFROM products\nWHERE rnk <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE",
      "WHERE executes before window functions; filter `rnk` in an outer CTE/subquery"
    ],
    "answer": 2,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 361,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `dr` directly in WHERE:",
    "sql": "SELECT id, DENSE_RANK() OVER (PARTITION BY class_id ORDER BY marks DESC) AS dr\nFROM students\nWHERE dr <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "WHERE executes before window functions; filter `dr` in an outer CTE/subquery",
      "Use HAVING instead of WHERE"
    ],
    "answer": 1,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 362,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rn` directly in WHERE:",
    "sql": "SELECT id, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY invoice_date DESC) AS rn\nFROM invoices\nWHERE rn <= 3;",
    "options": [
      "WHERE executes before window functions; filter `rn` in an outer CTE/subquery",
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE"
    ],
    "answer": 0,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 363,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rnk` directly in WHERE:",
    "sql": "SELECT id, RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS rnk\nFROM stores\nWHERE rnk <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE",
      "WHERE executes before window functions; filter `rnk` in an outer CTE/subquery"
    ],
    "answer": 2,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 364,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rn` directly in WHERE:",
    "sql": "SELECT id, ROW_NUMBER() OVER (PARTITION BY host_id ORDER BY logged_at DESC) AS rn\nFROM metrics\nWHERE rn <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "WHERE executes before window functions; filter `rn` in an outer CTE/subquery",
      "Use HAVING instead of WHERE"
    ],
    "answer": 1,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 365,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `dr` directly in WHERE:",
    "sql": "SELECT id, DENSE_RANK() OVER (PARTITION BY league ORDER BY points DESC) AS dr\nFROM teams\nWHERE dr <= 3;",
    "options": [
      "WHERE executes before window functions; filter `dr` in an outer CTE/subquery",
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE"
    ],
    "answer": 0,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 366,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rnk` directly in WHERE:",
    "sql": "SELECT id, RANK() OVER (PARTITION BY country ORDER BY gdp DESC) AS rnk\nFROM nations\nWHERE rnk <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE",
      "WHERE executes before window functions; filter `rnk` in an outer CTE/subquery"
    ],
    "answer": 2,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 367,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rn` directly in WHERE:",
    "sql": "SELECT id, ROW_NUMBER() OVER (PARTITION BY account_id ORDER BY tx_time DESC) AS rn\nFROM transactions\nWHERE rn <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "WHERE executes before window functions; filter `rn` in an outer CTE/subquery",
      "Use HAVING instead of WHERE"
    ],
    "answer": 1,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 368,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `dr` directly in WHERE:",
    "sql": "SELECT id, DENSE_RANK() OVER (PARTITION BY branch ORDER BY profit DESC) AS dr\nFROM branches\nWHERE dr <= 3;",
    "options": [
      "WHERE executes before window functions; filter `dr` in an outer CTE/subquery",
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE"
    ],
    "answer": 0,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 369,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rn` directly in WHERE:",
    "sql": "SELECT id, ROW_NUMBER() OVER (PARTITION BY device_id ORDER BY seen_at DESC) AS rn\nFROM heartbeats\nWHERE rn <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "Use HAVING instead of WHERE",
      "WHERE executes before window functions; filter `rn` in an outer CTE/subquery"
    ],
    "answer": 2,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 370,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the bug filtering window alias `rnk` directly in WHERE:",
    "sql": "SELECT id, RANK() OVER (PARTITION BY department ORDER BY rating DESC) AS rnk\nFROM reviews\nWHERE rnk <= 3;",
    "options": [
      "Replace OVER with GROUP BY",
      "WHERE executes before window functions; filter `rnk` in an outer CTE/subquery",
      "Use HAVING instead of WHERE"
    ],
    "answer": 1,
    "explanation": "Window functions execute after WHERE and GROUP BY, so wrap the query in a CTE first."
  },
  {
    "id": 371,
    "category": "Schema & Types",
    "kind": "Find Bug",
    "question": "Find the bug in this UPDATE statement:",
    "sql": "UPDATE users SET role = 'guest';",
    "options": [
      "Missing WHERE clause updates EVERY user row",
      "Cannot assign string to role",
      "Missing FROM"
    ],
    "answer": 0,
    "explanation": "Always scope UPDATE with an exact WHERE clause."
  },
  {
    "id": 372,
    "category": "Schema & Types",
    "kind": "Find Bug",
    "question": "Find the bug in this DELETE statement:",
    "sql": "DELETE * FROM sessions WHERE expired = TRUE;",
    "options": [
      "Use DROP instead of DELETE",
      "WHERE requires GROUP BY",
      "Remove `*` — syntax is `DELETE FROM sessions WHERE ...`"
    ],
    "answer": 2,
    "explanation": "DELETE removes whole rows and never takes `*`."
  },
  {
    "id": 373,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug with operator precedence:",
    "sql": "SELECT * FROM tickets\nWHERE priority = 'high' AND status = 'open' OR status = 'pending';",
    "options": [
      "OR cannot compare strings",
      "Add parens: `AND (status = 'open' OR status = 'pending')`",
      "Missing LIMIT"
    ],
    "answer": 1,
    "explanation": "AND binds tighter than OR, so pending low-priority tickets leak through."
  },
  {
    "id": 374,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the NULL trap in NOT IN:",
    "sql": "SELECT name FROM employees\nWHERE id NOT IN (SELECT manager_id FROM employees);",
    "options": [
      "If any `manager_id` is NULL, returns 0 rows — use NOT EXISTS",
      "NOT IN forbids subqueries",
      "Missing DISTINCT"
    ],
    "answer": 0,
    "explanation": "Filter `WHERE manager_id IS NOT NULL` or use NOT EXISTS."
  },
  {
    "id": 375,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug sorting two columns descending:",
    "sql": "SELECT name, dept, salary FROM emp\nORDER BY dept, salary DESC;",
    "options": [
      "Two columns cannot be sorted",
      "DESC requires quotes",
      "Only `salary` sorts DESC; `dept` still sorts ASC"
    ],
    "answer": 2,
    "explanation": "Specify DESC on every column: `ORDER BY dept DESC, salary DESC`."
  },
  {
    "id": 376,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the DISTINCT syntax bug:",
    "sql": "SELECT name, DISTINCT email FROM users;",
    "options": [
      "email cannot be deduplicated",
      "DISTINCT must appear right after SELECT",
      "Missing HAVING"
    ],
    "answer": 1,
    "explanation": "Write `SELECT DISTINCT name, email FROM users;`."
  },
  {
    "id": 377,
    "category": "Set Ops",
    "kind": "Find Bug",
    "question": "Find the UNION column mismatch:",
    "sql": "SELECT id, name FROM users\nUNION\nSELECT id FROM admins;",
    "options": [
      "Both SELECTs must have identical column count & compatible types",
      "UNION requires ON",
      "Missing GROUP BY"
    ],
    "answer": 0,
    "explanation": "Match column lists across every branch of UNION."
  },
  {
    "id": 378,
    "category": "Set Ops",
    "kind": "Find Bug",
    "question": "Find the ORDER BY placement bug:",
    "sql": "SELECT name FROM a ORDER BY name\nUNION\nSELECT name FROM b;",
    "options": [
      "UNION cannot be sorted",
      "Missing LIMIT",
      "ORDER BY must appear ONCE at the very end"
    ],
    "answer": 2,
    "explanation": "Sort the combined result after the final SELECT."
  },
  {
    "id": 379,
    "category": "Subqueries & CTEs",
    "kind": "Find Bug",
    "question": "Find the CTE syntax bug:",
    "sql": "WITH c1 AS (SELECT * FROM a),\nWITH c2 AS (SELECT * FROM b)\nSELECT * FROM c2;",
    "options": [
      "Cannot have 2 CTEs",
      "Remove the second `WITH` keyword (comma only)",
      "Missing HAVING"
    ],
    "answer": 1,
    "explanation": "Only the first CTE uses the `WITH` keyword."
  },
  {
    "id": 380,
    "category": "Subqueries & CTEs",
    "kind": "Find Bug",
    "question": "Find the derived-table bug in PostgreSQL:",
    "sql": "SELECT * FROM (SELECT id, email FROM users) WHERE id < 100;",
    "options": [
      "Add a table alias after closing paren (e.g., `AS u`)",
      "Cannot filter `id < 100`",
      "Missing UNION"
    ],
    "answer": 0,
    "explanation": "PostgreSQL/MySQL require aliases for subqueries in FROM."
  },
  {
    "id": 381,
    "category": "Subqueries & CTEs",
    "kind": "Find Bug",
    "question": "Find the multi-row scalar subquery bug:",
    "sql": "SELECT name FROM emp\nWHERE salary = (SELECT salary FROM emp WHERE dept = 'Eng');",
    "options": [
      "Cannot use `=` in WHERE",
      "Missing ORDER BY",
      "Subquery returns multiple rows; use IN or an aggregate"
    ],
    "answer": 2,
    "explanation": "Scalar `=` comparisons fail when subquery yields >1 row."
  },
  {
    "id": 382,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the missing OVER clause bug:",
    "sql": "SELECT id, ROW_NUMBER() FROM orders;",
    "options": [
      "ROW_NUMBER needs a column arg",
      "Window functions require an `OVER (...)` clause",
      "Missing GROUP BY"
    ],
    "answer": 1,
    "explanation": "Always write `ROW_NUMBER() OVER (ORDER BY ...)`."
  },
  {
    "id": 383,
    "category": "Indexes & ACID",
    "kind": "Find Bug",
    "question": "Find the index-defeating function bug:",
    "sql": "SELECT * FROM users WHERE LOWER(email) = 'bob@x.com';",
    "options": [
      "Wrapping indexed column in LOWER() skips normal B-Tree index",
      "LOWER() is invalid in WHERE",
      "Single quotes are wrong"
    ],
    "answer": 0,
    "explanation": "Use a functional index on `LOWER(email)` or `citext`."
  },
  {
    "id": 384,
    "category": "Indexes & ACID",
    "kind": "Find Bug",
    "question": "Find the leading-wildcard LIKE bug:",
    "sql": "SELECT * FROM products WHERE title LIKE '%laptop';",
    "options": [
      "LIKE needs two `%`",
      "WHERE forbids LIKE",
      "Leading `%` blocks B-Tree prefix index seek"
    ],
    "answer": 2,
    "explanation": "Use trigram GIN index or full-text search for suffix matches."
  },
  {
    "id": 385,
    "category": "Indexes & ACID",
    "kind": "Find Bug",
    "question": "Find the non-SARGable year filter bug:",
    "sql": "SELECT * FROM orders WHERE YEAR(created_at) = 2026;",
    "options": [
      "YEAR() fails on timestamps",
      "Use range `>= '2026-01-01' AND < '2027-01-01'` for index use",
      "Missing GROUP BY"
    ],
    "answer": 1,
    "explanation": "Half-open date ranges keep the B-Tree index usable."
  },
  {
    "id": 386,
    "category": "Indexes & ACID",
    "kind": "Find Bug",
    "question": "Find the timestamp BETWEEN boundary bug:",
    "sql": "SELECT * FROM logs\nWHERE ts BETWEEN '2026-05-01' AND '2026-05-01 23:59:59';",
    "options": [
      "Misses sub-second timestamps like `.500`; use `< '2026-05-02'`",
      "BETWEEN cannot use timestamps",
      "Needs OR instead of AND"
    ],
    "answer": 0,
    "explanation": "Half-open intervals (`>= start AND < next_day`) never drop rows."
  },
  {
    "id": 387,
    "category": "Security & Misc",
    "kind": "Find Bug",
    "question": "Find the SQL Injection bug:",
    "sql": "sql = f\"DELETE FROM notes WHERE id = {user_id}\"",
    "options": [
      "f-strings work only in SELECT",
      "Needs uppercase DELETE",
      "Use parameterized query placeholders instead of f-string"
    ],
    "answer": 2,
    "explanation": "Untrusted input concatenated into SQL allows injection."
  },
  {
    "id": 388,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the ambiguous column bug:",
    "sql": "SELECT id, total FROM users u JOIN orders o ON u.id = o.user_id;",
    "options": [
      "JOIN requires OUTER",
      "Qualify `id` as `u.id` or `o.id`",
      "total needs alias"
    ],
    "answer": 1,
    "explanation": "Unqualified duplicate column names fail to parse."
  },
  {
    "id": 389,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the nested aggregate bug:",
    "sql": "SELECT dept, MAX(AVG(salary)) FROM emp GROUP BY dept;",
    "options": [
      "Cannot nest aggregates directly; compute AVG in a CTE first",
      "MAX rejects decimals",
      "Missing DISTINCT"
    ],
    "answer": 0,
    "explanation": "Aggregate once inside a CTE, then take MAX in outer query."
  },
  {
    "id": 390,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the division-by-zero risk:",
    "sql": "SELECT revenue / visits AS rpv FROM daily_metrics;",
    "options": [
      "Use `COALESCE(visits, 0)`",
      "Divide inside WHERE",
      "Wrap denominator in `NULLIF(visits, 0)`"
    ],
    "answer": 2,
    "explanation": "When `visits = 0`, `NULLIF` returns NULL instead of crashing."
  },
  {
    "id": 391,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug checking non-NULL values:",
    "sql": "SELECT email FROM users WHERE email != NULL;",
    "options": [
      "Wrap NULL in quotes",
      "Must use `IS NOT NULL` instead of `!= NULL`",
      "Use `NOT LIKE NULL`"
    ],
    "answer": 1,
    "explanation": "Comparisons against NULL with `!=` always yield UNKNOWN."
  },
  {
    "id": 392,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug in this BETWEEN order:",
    "sql": "SELECT * FROM orders WHERE total BETWEEN 500 AND 100;",
    "options": [
      "Lower bound must come FIRST (`BETWEEN 100 AND 500`)",
      "BETWEEN ignores numbers",
      "Missing DESC"
    ],
    "answer": 0,
    "explanation": "BETWEEN always checks `low <= x <= high`, so reversed bounds return 0 rows."
  },
  {
    "id": 393,
    "category": "Filtering",
    "kind": "Find Bug",
    "question": "Find the bug comparing string case strictly:",
    "sql": "SELECT * FROM users WHERE country = 'us';",
    "options": [
      "Use `LIKE` always",
      "Strings need double quotes",
      "Equality is case-sensitive in PostgreSQL; normalize or match `'US'`"
    ],
    "answer": 2,
    "explanation": "In PostgreSQL, `'us' <> 'US'`; standardize case or use `UPPER()`."
  },
  {
    "id": 394,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug in PostgreSQL HAVING alias:",
    "sql": "SELECT dept, COUNT(*) AS cnt FROM emp GROUP BY dept HAVING cnt >= 3;",
    "options": [
      "COUNT(*) cannot use alias",
      "PostgreSQL disallows SELECT aliases in HAVING; use `HAVING COUNT(*) >= 3`",
      "Missing LIMIT"
    ],
    "answer": 1,
    "explanation": "HAVING executes logically before SELECT."
  },
  {
    "id": 395,
    "category": "Aggregation",
    "kind": "Find Bug",
    "question": "Find the bug counting distinct categories:",
    "sql": "SELECT user_id FROM orders GROUP BY user_id HAVING COUNT(category) >= 2;",
    "options": [
      "Counts duplicates; use `COUNT(DISTINCT category) >= 2`",
      "HAVING rejects strings",
      "Missing ORDER BY"
    ],
    "answer": 0,
    "explanation": "Buying the same category twice falsely passes `COUNT(category)`."
  },
  {
    "id": 396,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the accidental cross join bug:",
    "sql": "SELECT * FROM users u, orders o WHERE u.status = 'active';",
    "options": [
      "Comma syntax forbids WHERE",
      "Missing DISTINCT",
      "Missing join key (`u.id = o.user_id`) creates Cartesian product"
    ],
    "answer": 2,
    "explanation": "Always use explicit `JOIN ... ON` conditions."
  },
  {
    "id": 397,
    "category": "JOINs",
    "kind": "Find Bug",
    "question": "Find the INNER JOIN after LEFT JOIN bug:",
    "sql": "SELECT * FROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nINNER JOIN payments p ON o.id = p.order_id;",
    "options": [
      "Cannot join 3 tables",
      "Final INNER JOIN drops unmatched users; switch to LEFT JOIN",
      "Missing UNION"
    ],
    "answer": 1,
    "explanation": "Chaining INNER JOIN onto a LEFT-joined nullable table discards NULL rows."
  },
  {
    "id": 398,
    "category": "Set Ops",
    "kind": "Find Bug",
    "question": "Find the duplicate WITH keyword bug:",
    "sql": "WITH a AS (SELECT id FROM t1),\nWITH b AS (SELECT id FROM t2)\nSELECT * FROM a UNION ALL SELECT * FROM b;",
    "options": [
      "Remove second `WITH` keyword",
      "UNION ALL forbids CTEs",
      "Missing HAVING"
    ],
    "answer": 0,
    "explanation": "Only one `WITH` keyword opens a chain of comma-separated CTEs."
  },
  {
    "id": 399,
    "category": "Schema & Types",
    "kind": "Find Bug",
    "question": "Find the double-quote string bug in PostgreSQL:",
    "sql": "SELECT * FROM users WHERE status = \"active\";",
    "options": [
      "status cannot be filtered",
      "Missing AS",
      "Double quotes denote identifiers; use single quotes `'active'`"
    ],
    "answer": 2,
    "explanation": "ANSI SQL / PostgreSQL use single quotes for string literals."
  },
  {
    "id": 400,
    "category": "Window Functions",
    "kind": "Find Bug",
    "question": "Find the LAST_VALUE frame bug:",
    "sql": "SELECT dt, LAST_VALUE(price) OVER (ORDER BY dt) FROM stocks;",
    "options": [
      "LAST_VALUE rejects dates",
      "Default frame stops at CURRENT ROW; add `UNBOUNDED FOLLOWING`",
      "Missing GROUP BY"
    ],
    "answer": 1,
    "explanation": "Add `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`."
  }
];
