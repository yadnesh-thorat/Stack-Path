import { SqlMcqItem } from './sqlMcqsPart1';

export const SQL_MCQS_PART5: SqlMcqItem[] = [
  {
    "id": 401,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 1–10 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 10 OFFSET 0",
      "ORDER BY id LIMIT 0 OFFSET 10",
      "WHERE id = 1 LIMIT 10"
    ],
    "answer": 0,
    "explanation": "OFFSET 0 skips the first 0 rows; LIMIT 10 returns the next 10."
  },
  {
    "id": 402,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 11–20 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 10 OFFSET 10",
      "WHERE id = 11 LIMIT 10",
      "ORDER BY id LIMIT 10 OFFSET 10"
    ],
    "answer": 2,
    "explanation": "OFFSET 10 skips the first 10 rows; LIMIT 10 returns the next 10."
  },
  {
    "id": 403,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 21–30 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 20 OFFSET 10",
      "ORDER BY id LIMIT 10 OFFSET 20",
      "WHERE id = 21 LIMIT 10"
    ],
    "answer": 1,
    "explanation": "OFFSET 20 skips the first 20 rows; LIMIT 10 returns the next 10."
  },
  {
    "id": 404,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 31–40 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 10 OFFSET 30",
      "ORDER BY id LIMIT 30 OFFSET 10",
      "WHERE id = 31 LIMIT 10"
    ],
    "answer": 0,
    "explanation": "OFFSET 30 skips the first 30 rows; LIMIT 10 returns the next 10."
  },
  {
    "id": 405,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 41–50 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 40 OFFSET 10",
      "WHERE id = 41 LIMIT 10",
      "ORDER BY id LIMIT 10 OFFSET 40"
    ],
    "answer": 2,
    "explanation": "OFFSET 40 skips the first 40 rows; LIMIT 10 returns the next 10."
  },
  {
    "id": 406,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 1–25 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 0 OFFSET 25",
      "ORDER BY id LIMIT 25 OFFSET 0",
      "WHERE id = 1 LIMIT 25"
    ],
    "answer": 1,
    "explanation": "OFFSET 0 skips the first 0 rows; LIMIT 25 returns the next 25."
  },
  {
    "id": 407,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 26–50 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 25 OFFSET 25",
      "ORDER BY id LIMIT 25 OFFSET 25",
      "WHERE id = 26 LIMIT 25"
    ],
    "answer": 0,
    "explanation": "OFFSET 25 skips the first 25 rows; LIMIT 25 returns the next 25."
  },
  {
    "id": 408,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 51–75 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 50 OFFSET 25",
      "WHERE id = 51 LIMIT 25",
      "ORDER BY id LIMIT 25 OFFSET 50"
    ],
    "answer": 2,
    "explanation": "OFFSET 50 skips the first 50 rows; LIMIT 25 returns the next 25."
  },
  {
    "id": 409,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 1–5 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 0 OFFSET 5",
      "ORDER BY id LIMIT 5 OFFSET 0",
      "WHERE id = 1 LIMIT 5"
    ],
    "answer": 1,
    "explanation": "OFFSET 0 skips the first 0 rows; LIMIT 5 returns the next 5."
  },
  {
    "id": 410,
    "category": "Filtering",
    "kind": "Query",
    "question": "Which query fetches rows 6–10 ordered by `id` in PostgreSQL/MySQL?",
    "options": [
      "ORDER BY id LIMIT 5 OFFSET 5",
      "ORDER BY id LIMIT 5 OFFSET 5",
      "WHERE id = 6 LIMIT 5"
    ],
    "answer": 0,
    "explanation": "OFFSET 5 skips the first 5 rows; LIMIT 5 returns the next 5."
  },
  {
    "id": 411,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 1 `employees` per `dept` by highest `salary` (preserving ties):",
    "options": [
      "GROUP BY dept LIMIT 1",
      "ORDER BY salary DESC LIMIT 1",
      "DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) <= 1"
    ],
    "answer": 2,
    "explanation": "Partition by `dept`, rank descending with DENSE_RANK, then filter `<= 1` in an outer CTE."
  },
  {
    "id": 412,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 2 `employees` per `dept` by highest `salary` (preserving ties):",
    "options": [
      "GROUP BY dept LIMIT 2",
      "DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) <= 2",
      "ORDER BY salary DESC LIMIT 2"
    ],
    "answer": 1,
    "explanation": "Partition by `dept`, rank descending with DENSE_RANK, then filter `<= 2` in an outer CTE."
  },
  {
    "id": 413,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 3 `employees` per `dept` by highest `salary` (preserving ties):",
    "options": [
      "DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) <= 3",
      "GROUP BY dept LIMIT 3",
      "ORDER BY salary DESC LIMIT 3"
    ],
    "answer": 0,
    "explanation": "Partition by `dept`, rank descending with DENSE_RANK, then filter `<= 3` in an outer CTE."
  },
  {
    "id": 414,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 1 `orders` per `customer_id` by highest `amount` (preserving ties):",
    "options": [
      "GROUP BY customer_id LIMIT 1",
      "ORDER BY amount DESC LIMIT 1",
      "DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) <= 1"
    ],
    "answer": 2,
    "explanation": "Partition by `customer_id`, rank descending with DENSE_RANK, then filter `<= 1` in an outer CTE."
  },
  {
    "id": 415,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 3 `orders` per `customer_id` by highest `amount` (preserving ties):",
    "options": [
      "GROUP BY customer_id LIMIT 3",
      "DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) <= 3",
      "ORDER BY amount DESC LIMIT 3"
    ],
    "answer": 1,
    "explanation": "Partition by `customer_id`, rank descending with DENSE_RANK, then filter `<= 3` in an outer CTE."
  },
  {
    "id": 416,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 2 `products` per `category` by highest `price` (preserving ties):",
    "options": [
      "DENSE_RANK() OVER (PARTITION BY category ORDER BY price DESC) <= 2",
      "GROUP BY category LIMIT 2",
      "ORDER BY price DESC LIMIT 2"
    ],
    "answer": 0,
    "explanation": "Partition by `category`, rank descending with DENSE_RANK, then filter `<= 2` in an outer CTE."
  },
  {
    "id": 417,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 1 `products` per `category` by highest `rating` (preserving ties):",
    "options": [
      "GROUP BY category LIMIT 1",
      "ORDER BY rating DESC LIMIT 1",
      "DENSE_RANK() OVER (PARTITION BY category ORDER BY rating DESC) <= 1"
    ],
    "answer": 2,
    "explanation": "Partition by `category`, rank descending with DENSE_RANK, then filter `<= 1` in an outer CTE."
  },
  {
    "id": 418,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 1 `students` per `class_id` by highest `score` (preserving ties):",
    "options": [
      "GROUP BY class_id LIMIT 1",
      "DENSE_RANK() OVER (PARTITION BY class_id ORDER BY score DESC) <= 1",
      "ORDER BY score DESC LIMIT 1"
    ],
    "answer": 1,
    "explanation": "Partition by `class_id`, rank descending with DENSE_RANK, then filter `<= 1` in an outer CTE."
  },
  {
    "id": 419,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 3 `students` per `class_id` by highest `score` (preserving ties):",
    "options": [
      "DENSE_RANK() OVER (PARTITION BY class_id ORDER BY score DESC) <= 3",
      "GROUP BY class_id LIMIT 3",
      "ORDER BY score DESC LIMIT 3"
    ],
    "answer": 0,
    "explanation": "Partition by `class_id`, rank descending with DENSE_RANK, then filter `<= 3` in an outer CTE."
  },
  {
    "id": 420,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 2 `sales` per `region` by highest `revenue` (preserving ties):",
    "options": [
      "GROUP BY region LIMIT 2",
      "ORDER BY revenue DESC LIMIT 2",
      "DENSE_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) <= 2"
    ],
    "answer": 2,
    "explanation": "Partition by `region`, rank descending with DENSE_RANK, then filter `<= 2` in an outer CTE."
  },
  {
    "id": 421,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 1 `tickets` per `team_id` by highest `priority_score` (preserving ties):",
    "options": [
      "GROUP BY team_id LIMIT 1",
      "DENSE_RANK() OVER (PARTITION BY team_id ORDER BY priority_score DESC) <= 1",
      "ORDER BY priority_score DESC LIMIT 1"
    ],
    "answer": 1,
    "explanation": "Partition by `team_id`, rank descending with DENSE_RANK, then filter `<= 1` in an outer CTE."
  },
  {
    "id": 422,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 3 `posts` per `author_id` by highest `likes` (preserving ties):",
    "options": [
      "DENSE_RANK() OVER (PARTITION BY author_id ORDER BY likes DESC) <= 3",
      "GROUP BY author_id LIMIT 3",
      "ORDER BY likes DESC LIMIT 3"
    ],
    "answer": 0,
    "explanation": "Partition by `author_id`, rank descending with DENSE_RANK, then filter `<= 3` in an outer CTE."
  },
  {
    "id": 423,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 5 `videos` per `channel_id` by highest `views` (preserving ties):",
    "options": [
      "GROUP BY channel_id LIMIT 5",
      "ORDER BY views DESC LIMIT 5",
      "DENSE_RANK() OVER (PARTITION BY channel_id ORDER BY views DESC) <= 5"
    ],
    "answer": 2,
    "explanation": "Partition by `channel_id`, rank descending with DENSE_RANK, then filter `<= 5` in an outer CTE."
  },
  {
    "id": 424,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 2 `stores` per `country` by highest `profit` (preserving ties):",
    "options": [
      "GROUP BY country LIMIT 2",
      "DENSE_RANK() OVER (PARTITION BY country ORDER BY profit DESC) <= 2",
      "ORDER BY profit DESC LIMIT 2"
    ],
    "answer": 1,
    "explanation": "Partition by `country`, rank descending with DENSE_RANK, then filter `<= 2` in an outer CTE."
  },
  {
    "id": 425,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch the top 1 `players` per `league` by highest `points` (preserving ties):",
    "options": [
      "DENSE_RANK() OVER (PARTITION BY league ORDER BY points DESC) <= 1",
      "GROUP BY league LIMIT 1",
      "ORDER BY points DESC LIMIT 1"
    ],
    "answer": 0,
    "explanation": "Partition by `league`, rank descending with DENSE_RANK, then filter `<= 1` in an outer CTE."
  },
  {
    "id": 426,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `customers` that never placed an order?",
    "options": [
      "INNER JOIN orders ON customers.id = orders.customer_id WHERE orders.customer_id IS NULL",
      "CROSS JOIN orders",
      "LEFT JOIN orders ON customers.id = orders.customer_id WHERE orders.customer_id IS NULL"
    ],
    "answer": 2,
    "explanation": "LEFT JOIN keeps unmatched `customers`, and `WHERE orders.customer_id IS NULL` filters strictly to them."
  },
  {
    "id": 427,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `users` that never logged in?",
    "options": [
      "INNER JOIN sessions ON users.id = sessions.user_id WHERE sessions.user_id IS NULL",
      "LEFT JOIN sessions ON users.id = sessions.user_id WHERE sessions.user_id IS NULL",
      "CROSS JOIN sessions"
    ],
    "answer": 1,
    "explanation": "LEFT JOIN keeps unmatched `users`, and `WHERE sessions.user_id IS NULL` filters strictly to them."
  },
  {
    "id": 428,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `products` that were never sold?",
    "options": [
      "LEFT JOIN order_items ON products.id = order_items.product_id WHERE order_items.product_id IS NULL",
      "INNER JOIN order_items ON products.id = order_items.product_id WHERE order_items.product_id IS NULL",
      "CROSS JOIN order_items"
    ],
    "answer": 0,
    "explanation": "LEFT JOIN keeps unmatched `products`, and `WHERE order_items.product_id IS NULL` filters strictly to them."
  },
  {
    "id": 429,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `departments` that have zero employees?",
    "options": [
      "INNER JOIN employees ON departments.id = employees.dept_id WHERE employees.dept_id IS NULL",
      "CROSS JOIN employees",
      "LEFT JOIN employees ON departments.id = employees.dept_id WHERE employees.dept_id IS NULL"
    ],
    "answer": 2,
    "explanation": "LEFT JOIN keeps unmatched `departments`, and `WHERE employees.dept_id IS NULL` filters strictly to them."
  },
  {
    "id": 430,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `authors` that have published no books?",
    "options": [
      "INNER JOIN books ON authors.id = books.author_id WHERE books.author_id IS NULL",
      "LEFT JOIN books ON authors.id = books.author_id WHERE books.author_id IS NULL",
      "CROSS JOIN books"
    ],
    "answer": 1,
    "explanation": "LEFT JOIN keeps unmatched `authors`, and `WHERE books.author_id IS NULL` filters strictly to them."
  },
  {
    "id": 431,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `projects` that have no tasks?",
    "options": [
      "LEFT JOIN tasks ON projects.id = tasks.project_id WHERE tasks.project_id IS NULL",
      "INNER JOIN tasks ON projects.id = tasks.project_id WHERE tasks.project_id IS NULL",
      "CROSS JOIN tasks"
    ],
    "answer": 0,
    "explanation": "LEFT JOIN keeps unmatched `projects`, and `WHERE tasks.project_id IS NULL` filters strictly to them."
  },
  {
    "id": 432,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `courses` that have zero students?",
    "options": [
      "INNER JOIN enrollments ON courses.id = enrollments.course_id WHERE enrollments.course_id IS NULL",
      "CROSS JOIN enrollments",
      "LEFT JOIN enrollments ON courses.id = enrollments.course_id WHERE enrollments.course_id IS NULL"
    ],
    "answer": 2,
    "explanation": "LEFT JOIN keeps unmatched `courses`, and `WHERE enrollments.course_id IS NULL` filters strictly to them."
  },
  {
    "id": 433,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `servers` that triggered no alerts?",
    "options": [
      "INNER JOIN alerts ON servers.id = alerts.server_id WHERE alerts.server_id IS NULL",
      "LEFT JOIN alerts ON servers.id = alerts.server_id WHERE alerts.server_id IS NULL",
      "CROSS JOIN alerts"
    ],
    "answer": 1,
    "explanation": "LEFT JOIN keeps unmatched `servers`, and `WHERE alerts.server_id IS NULL` filters strictly to them."
  },
  {
    "id": 434,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `accounts` that have no transactions?",
    "options": [
      "LEFT JOIN transactions ON accounts.id = transactions.account_id WHERE transactions.account_id IS NULL",
      "INNER JOIN transactions ON accounts.id = transactions.account_id WHERE transactions.account_id IS NULL",
      "CROSS JOIN transactions"
    ],
    "answer": 0,
    "explanation": "LEFT JOIN keeps unmatched `accounts`, and `WHERE transactions.account_id IS NULL` filters strictly to them."
  },
  {
    "id": 435,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `stores` that recorded zero sales?",
    "options": [
      "INNER JOIN sales ON stores.id = sales.store_id WHERE sales.store_id IS NULL",
      "CROSS JOIN sales",
      "LEFT JOIN sales ON stores.id = sales.store_id WHERE sales.store_id IS NULL"
    ],
    "answer": 2,
    "explanation": "LEFT JOIN keeps unmatched `stores`, and `WHERE sales.store_id IS NULL` filters strictly to them."
  },
  {
    "id": 436,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `teams` that have not shipped yet?",
    "options": [
      "INNER JOIN releases ON teams.id = releases.team_id WHERE releases.team_id IS NULL",
      "LEFT JOIN releases ON teams.id = releases.team_id WHERE releases.team_id IS NULL",
      "CROSS JOIN releases"
    ],
    "answer": 1,
    "explanation": "LEFT JOIN keeps unmatched `teams`, and `WHERE releases.team_id IS NULL` filters strictly to them."
  },
  {
    "id": 437,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `vendors` that have no invoices?",
    "options": [
      "LEFT JOIN invoices ON vendors.id = invoices.vendor_id WHERE invoices.vendor_id IS NULL",
      "INNER JOIN invoices ON vendors.id = invoices.vendor_id WHERE invoices.vendor_id IS NULL",
      "CROSS JOIN invoices"
    ],
    "answer": 0,
    "explanation": "LEFT JOIN keeps unmatched `vendors`, and `WHERE invoices.vendor_id IS NULL` filters strictly to them."
  },
  {
    "id": 438,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `students` that submitted nothing?",
    "options": [
      "INNER JOIN submissions ON students.id = submissions.student_id WHERE submissions.student_id IS NULL",
      "CROSS JOIN submissions",
      "LEFT JOIN submissions ON students.id = submissions.student_id WHERE submissions.student_id IS NULL"
    ],
    "answer": 2,
    "explanation": "LEFT JOIN keeps unmatched `students`, and `WHERE submissions.student_id IS NULL` filters strictly to them."
  },
  {
    "id": 439,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `repos` that have zero commits?",
    "options": [
      "INNER JOIN commits ON repos.id = commits.repo_id WHERE commits.repo_id IS NULL",
      "LEFT JOIN commits ON repos.id = commits.repo_id WHERE commits.repo_id IS NULL",
      "CROSS JOIN commits"
    ],
    "answer": 1,
    "explanation": "LEFT JOIN keeps unmatched `repos`, and `WHERE commits.repo_id IS NULL` filters strictly to them."
  },
  {
    "id": 440,
    "category": "JOINs",
    "kind": "Query",
    "question": "Which query finds `campaigns` that received no clicks?",
    "options": [
      "LEFT JOIN clicks ON campaigns.id = clicks.campaign_id WHERE clicks.campaign_id IS NULL",
      "INNER JOIN clicks ON campaigns.id = clicks.campaign_id WHERE clicks.campaign_id IS NULL",
      "CROSS JOIN clicks"
    ],
    "answer": 0,
    "explanation": "LEFT JOIN keeps unmatched `campaigns`, and `WHERE clicks.campaign_id IS NULL` filters strictly to them."
  },
  {
    "id": 441,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `email` values in `users`?",
    "options": [
      "SELECT DISTINCT email FROM users",
      "SELECT email FROM users WHERE COUNT(*) > 1",
      "SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1"
    ],
    "answer": 2,
    "explanation": "Group by `email` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 442,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `phone` values in `customers`?",
    "options": [
      "SELECT DISTINCT phone FROM customers",
      "SELECT phone FROM customers GROUP BY phone HAVING COUNT(*) > 1",
      "SELECT phone FROM customers WHERE COUNT(*) > 1"
    ],
    "answer": 1,
    "explanation": "Group by `phone` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 443,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `sku` values in `products`?",
    "options": [
      "SELECT sku FROM products GROUP BY sku HAVING COUNT(*) > 1",
      "SELECT DISTINCT sku FROM products",
      "SELECT sku FROM products WHERE COUNT(*) > 1"
    ],
    "answer": 0,
    "explanation": "Group by `sku` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 444,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `invoice_no` values in `orders`?",
    "options": [
      "SELECT DISTINCT invoice_no FROM orders",
      "SELECT invoice_no FROM orders WHERE COUNT(*) > 1",
      "SELECT invoice_no FROM orders GROUP BY invoice_no HAVING COUNT(*) > 1"
    ],
    "answer": 2,
    "explanation": "Group by `invoice_no` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 445,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `emp_code` values in `employees`?",
    "options": [
      "SELECT DISTINCT emp_code FROM employees",
      "SELECT emp_code FROM employees GROUP BY emp_code HAVING COUNT(*) > 1",
      "SELECT emp_code FROM employees WHERE COUNT(*) > 1"
    ],
    "answer": 1,
    "explanation": "Group by `emp_code` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 446,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `serial_no` values in `devices`?",
    "options": [
      "SELECT serial_no FROM devices GROUP BY serial_no HAVING COUNT(*) > 1",
      "SELECT DISTINCT serial_no FROM devices",
      "SELECT serial_no FROM devices WHERE COUNT(*) > 1"
    ],
    "answer": 0,
    "explanation": "Group by `serial_no` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 447,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `username` values in `accounts`?",
    "options": [
      "SELECT DISTINCT username FROM accounts",
      "SELECT username FROM accounts WHERE COUNT(*) > 1",
      "SELECT username FROM accounts GROUP BY username HAVING COUNT(*) > 1"
    ],
    "answer": 2,
    "explanation": "Group by `username` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 448,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `slug` values in `articles`?",
    "options": [
      "SELECT DISTINCT slug FROM articles",
      "SELECT slug FROM articles GROUP BY slug HAVING COUNT(*) > 1",
      "SELECT slug FROM articles WHERE COUNT(*) > 1"
    ],
    "answer": 1,
    "explanation": "Group by `slug` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 449,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `domain` values in `leads`?",
    "options": [
      "SELECT domain FROM leads GROUP BY domain HAVING COUNT(*) > 1",
      "SELECT DISTINCT domain FROM leads",
      "SELECT domain FROM leads WHERE COUNT(*) > 1"
    ],
    "answer": 0,
    "explanation": "Group by `domain` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 450,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Which query finds duplicate `sha256` values in `files`?",
    "options": [
      "SELECT DISTINCT sha256 FROM files",
      "SELECT sha256 FROM files WHERE COUNT(*) > 1",
      "SELECT sha256 FROM files GROUP BY sha256 HAVING COUNT(*) > 1"
    ],
    "answer": 2,
    "explanation": "Group by `sha256` and filter groups with `HAVING COUNT(*) > 1`."
  },
  {
    "id": 451,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Compute average salary per department excluding interns:",
    "options": [
      "SELECT dept, AVG(salary) FROM emp GROUP BY dept HAVING role <> 'intern'",
      "SELECT dept, AVG(salary) FROM emp WHERE role <> 'intern' GROUP BY dept",
      "SELECT DISTINCT dept FROM emp"
    ],
    "answer": 1,
    "explanation": "Filter non-aggregated role in WHERE before grouping."
  },
  {
    "id": 452,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Count distinct active users per day:",
    "options": [
      "SELECT dt, COUNT(DISTINCT user_id) FROM events GROUP BY dt",
      "SELECT dt, COUNT(user_id) FROM events GROUP BY dt",
      "SELECT SUM(user_id) FROM events"
    ],
    "answer": 0,
    "explanation": "COUNT(DISTINCT user_id) avoids double counting repeat events."
  },
  {
    "id": 453,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Find departments whose total payroll exceeds 500,000:",
    "options": [
      "SELECT dept FROM emp WHERE SUM(salary) > 500000",
      "SELECT dept FROM emp ORDER BY salary DESC",
      "SELECT dept FROM emp GROUP BY dept HAVING SUM(salary) > 500000"
    ],
    "answer": 2,
    "explanation": "Filter summed groups using HAVING."
  },
  {
    "id": 454,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Calculate percentage of failed logins safely:",
    "options": [
      "SUM(status) / COUNT(*)",
      "100.0 * SUM(CASE WHEN status='fail' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0)",
      "COUNT('fail') - COUNT(*)"
    ],
    "answer": 1,
    "explanation": "Cast to decimal (`100.0`) and guard divisor with NULLIF."
  },
  {
    "id": 455,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Concatenate unique tags per post in PostgreSQL:",
    "options": [
      "SELECT post_id, STRING_AGG(DISTINCT tag, ',') FROM post_tags GROUP BY post_id",
      "SELECT post_id, SUM(tag) FROM post_tags",
      "SELECT post_id, CONCAT(tag) FROM post_tags"
    ],
    "answer": 0,
    "explanation": "PostgreSQL uses STRING_AGG; MySQL uses GROUP_CONCAT."
  },
  {
    "id": 456,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Compute conditional count using PostgreSQL FILTER syntax:",
    "options": [
      "COUNT(status = 'paid')",
      "WHERE COUNT(*) = 'paid'",
      "COUNT(*) FILTER (WHERE status = 'paid')"
    ],
    "answer": 2,
    "explanation": "FILTER cleanly restricts input rows for a single aggregate."
  },
  {
    "id": 457,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Find users who purchased from all 4 product categories:",
    "options": [
      "WHERE category = 4",
      "GROUP BY user_id HAVING COUNT(DISTINCT category) = 4",
      "GROUP BY category HAVING COUNT(*) = 4"
    ],
    "answer": 1,
    "explanation": "Classic relational division pattern using COUNT(DISTINCT)."
  },
  {
    "id": 458,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Calculate median response time in PostgreSQL:",
    "options": [
      "PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ms)",
      "AVG(ms)",
      "SUM(ms) / 2"
    ],
    "answer": 0,
    "explanation": "Ordered-set aggregate computes exact median."
  },
  {
    "id": 459,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Get daily sales subtotals plus grand total in one query:",
    "options": [
      "GROUP BY region, dt",
      "UNION ALL SELECT 0",
      "GROUP BY ROLLUP(region, dt)"
    ],
    "answer": 2,
    "explanation": "ROLLUP automatically appends subtotals and grand total."
  },
  {
    "id": 460,
    "category": "Aggregation",
    "kind": "Query",
    "question": "Count NULL values in column `phone`:",
    "options": [
      "SELECT COUNT(phone) FROM users",
      "SELECT COUNT(*) - COUNT(phone) FROM users",
      "SELECT SUM(phone) FROM users"
    ],
    "answer": 1,
    "explanation": "COUNT(*) counts all rows; COUNT(phone) skips NULLs."
  },
  {
    "id": 461,
    "category": "Filtering",
    "kind": "Query",
    "question": "Fetch rows where `score` is NULL or 0:",
    "options": [
      "WHERE score IS NULL OR score = 0",
      "WHERE score = NULL OR 0",
      "WHERE score IN (NULL, 0)"
    ],
    "answer": 0,
    "explanation": "`= NULL` and `IN (NULL, ...)` do not match NULL rows."
  },
  {
    "id": 462,
    "category": "Filtering",
    "kind": "Query",
    "question": "Case-insensitive prefix search for `admin` in PostgreSQL:",
    "options": [
      "WHERE username = 'admin%'",
      "WHERE username LIKE '%admin'",
      "WHERE username ILIKE 'admin%'"
    ],
    "answer": 2,
    "explanation": "ILIKE matches case-insensitively; trailing `%` keeps B-Tree usable."
  },
  {
    "id": 463,
    "category": "Filtering",
    "kind": "Query",
    "question": "Filter all events occurring on 2026-12-31 (safe for timestamps):",
    "options": [
      "WHERE ts BETWEEN '2026-12-31' AND '2026-12-31 23:59:59'",
      "WHERE ts >= '2026-12-31' AND ts < '2027-01-01'",
      "WHERE YEAR(ts) = 2026"
    ],
    "answer": 1,
    "explanation": "Half-open intervals handle fractional seconds and stay index-friendly."
  },
  {
    "id": 464,
    "category": "Filtering",
    "kind": "Query",
    "question": "Return rows with `email` matching domain `gmail.com` or `outlook.com`:",
    "options": [
      "WHERE email LIKE '%@gmail.com' OR email LIKE '%@outlook.com'",
      "WHERE email IN ('gmail.com', 'outlook.com')",
      "WHERE email = '%@gmail.com'"
    ],
    "answer": 0,
    "explanation": "Use explicit LIKE patterns joined with OR."
  },
  {
    "id": 465,
    "category": "Filtering",
    "kind": "Query",
    "question": "Replace NULL `discount` with `0` in price calculation:",
    "options": [
      "price - discount",
      "price - NULLIF(discount, 0)",
      "price - COALESCE(discount, 0)"
    ],
    "answer": 2,
    "explanation": "Subtracting NULL yields NULL; COALESCE safely substitutes 0."
  },
  {
    "id": 466,
    "category": "Filtering",
    "kind": "Query",
    "question": "Prevent divide-by-zero when computing conversion rate:",
    "options": [
      "conversions / visits",
      "conversions * 100.0 / NULLIF(visits, 0)",
      "conversions / COALESCE(visits, 0)"
    ],
    "answer": 1,
    "explanation": "NULLIF converts 0 denominator to NULL instead of erroring."
  },
  {
    "id": 467,
    "category": "Filtering",
    "kind": "Query",
    "question": "Select next 20 rows using keyset pagination after `last_id`:",
    "options": [
      "WHERE id > :last_id ORDER BY id ASC LIMIT 20",
      "OFFSET 200000 LIMIT 20",
      "ORDER BY id DESC"
    ],
    "answer": 0,
    "explanation": "Keyset pagination avoids scanning discarded offset rows."
  },
  {
    "id": 468,
    "category": "Filtering",
    "kind": "Query",
    "question": "Clone table structure without copying any data:",
    "options": [
      "CREATE TABLE t_copy AS SELECT * FROM t;",
      "DROP TABLE t;",
      "CREATE TABLE t_copy AS SELECT * FROM t WHERE 1 = 0;"
    ],
    "answer": 2,
    "explanation": "`WHERE 1 = 0` copies column definitions with 0 rows."
  },
  {
    "id": 469,
    "category": "Filtering",
    "kind": "Query",
    "question": "Select rows where `status` is strictly different from `archived` (keeping NULLs):",
    "options": [
      "WHERE status <> 'archived'",
      "WHERE status IS DISTINCT FROM 'archived'",
      "WHERE status = NULL"
    ],
    "answer": 1,
    "explanation": "Standard `<>` drops NULL rows; IS DISTINCT FROM is NULL-safe."
  },
  {
    "id": 470,
    "category": "Filtering",
    "kind": "Query",
    "question": "Escape literal `%` inside LIKE search:",
    "options": [
      "WHERE note LIKE '%100\\%%' ESCAPE '\\\\'",
      "WHERE note LIKE '%100%%'",
      "WHERE note = '100%'"
    ],
    "answer": 0,
    "explanation": "Without escaping, `%` acts as a wildcard."
  },
  {
    "id": 471,
    "category": "JOINs",
    "kind": "Query",
    "question": "Find employees earning MORE than their direct manager:",
    "options": [
      "WHERE salary > AVG(salary)",
      "GROUP BY manager_id",
      "SELECT e.name FROM emp e JOIN emp m ON e.manager_id = m.id WHERE e.salary > m.salary"
    ],
    "answer": 2,
    "explanation": "Self-join matches each employee to their manager row."
  },
  {
    "id": 472,
    "category": "JOINs",
    "kind": "Query",
    "question": "Find pairs of distinct products with identical price (no mirror dupes):",
    "options": [
      "ON p1.id != p2.id",
      "JOIN products p2 ON p1.price = p2.price AND p1.id < p2.id",
      "CROSS JOIN products"
    ],
    "answer": 1,
    "explanation": "`p1.id < p2.id` excludes self-matches and `(B, A)` mirrors."
  },
  {
    "id": 473,
    "category": "JOINs",
    "kind": "Query",
    "question": "List all employees including the CEO with NULL manager:",
    "options": [
      "FROM emp e LEFT JOIN emp m ON e.manager_id = m.id",
      "FROM emp e INNER JOIN emp m ON e.manager_id = m.id",
      "FROM emp e CROSS JOIN emp m"
    ],
    "answer": 0,
    "explanation": "LEFT JOIN preserves rows whose FK is NULL."
  },
  {
    "id": 474,
    "category": "JOINs",
    "kind": "Query",
    "question": "Find symmetric difference between tables `a` and `b`:",
    "options": [
      "INNER JOIN b ON a.id = b.id",
      "CROSS JOIN b",
      "FULL OUTER JOIN b ON a.id = b.id WHERE a.id IS NULL OR b.id IS NULL"
    ],
    "answer": 2,
    "explanation": "Selects rows present in exactly one of the two tables."
  },
  {
    "id": 475,
    "category": "JOINs",
    "kind": "Query",
    "question": "Filter right table without turning LEFT JOIN into INNER JOIN:",
    "options": [
      "LEFT JOIN orders o ON c.id = o.customer_id WHERE o.status = 'paid'",
      "LEFT JOIN orders o ON c.id = o.customer_id AND o.status = 'paid'",
      "RIGHT JOIN orders o"
    ],
    "answer": 1,
    "explanation": "Placing right-table filter in ON keeps unmatched left rows."
  },
  {
    "id": 476,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Compute running total of daily revenue safely:",
    "options": [
      "SUM(rev) OVER (ORDER BY dt ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
      "SUM(rev) GROUP BY dt",
      "COUNT(*) OVER ()"
    ],
    "answer": 0,
    "explanation": "Explicit ROWS frame prevents tie-grouping quirks."
  },
  {
    "id": 477,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Compute 7-day rolling average (current + 6 prior):",
    "options": [
      "AVG(val) OVER ()",
      "SUM(val) / 7",
      "AVG(val) OVER (ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)"
    ],
    "answer": 2,
    "explanation": "Frame covers exactly 7 ordered rows."
  },
  {
    "id": 478,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Compute day-over-day delta using previous row:",
    "options": [
      "val - MIN(val)",
      "val - LAG(val, 1) OVER (ORDER BY dt)",
      "LEAD(val) + val"
    ],
    "answer": 1,
    "explanation": "LAG retrieves the prior row’s metric."
  },
  {
    "id": 479,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Compute percent share of each row within its department:",
    "options": [
      "100.0 * salary / SUM(salary) OVER (PARTITION BY dept)",
      "salary / COUNT(*)",
      "AVG(salary) OVER ()"
    ],
    "answer": 0,
    "explanation": "Divides row salary by department window total."
  },
  {
    "id": 480,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Deduplicate keeping the newest row per email:",
    "options": [
      "SELECT DISTINCT *",
      "GROUP BY email",
      "ROW_NUMBER() OVER (PARTITION BY email ORDER BY updated_at DESC) = 1"
    ],
    "answer": 2,
    "explanation": "Assigns 1 to the latest record per email partition."
  },
  {
    "id": 481,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Bucket users into 4 equal spending quartiles:",
    "options": [
      "RANK() / 4",
      "NTILE(4) OVER (ORDER BY total_spend)",
      "LIMIT 4"
    ],
    "answer": 1,
    "explanation": "NTILE splits ordered partitions into equal buckets."
  },
  {
    "id": 482,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Fetch TRUE last value of a partition:",
    "options": [
      "LAST_VALUE(x) OVER (ORDER BY dt ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)",
      "LAST_VALUE(x) OVER (ORDER BY dt)",
      "MAX(x)"
    ],
    "answer": 0,
    "explanation": "Default frame stops at CURRENT ROW unless extended."
  },
  {
    "id": 483,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Find consecutive login streak island key:",
    "options": [
      "GROUP BY login_date",
      "COUNT(*) OVER ()",
      "login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date))::int"
    ],
    "answer": 2,
    "explanation": "Classic Gaps & Islands formula produces constant key per streak."
  },
  {
    "id": 484,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Compare each row to the very next event timestamp:",
    "options": [
      "LAG(ts) OVER ()",
      "LEAD(ts) OVER (PARTITION BY user_id ORDER BY ts) - ts",
      "MAX(ts) - MIN(ts)"
    ],
    "answer": 1,
    "explanation": "LEAD peeks at the upcoming event inside the same user session."
  },
  {
    "id": 485,
    "category": "Window Functions",
    "kind": "Query",
    "question": "Mark only the latest order per customer with a boolean flag:",
    "options": [
      "ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) = 1 AS is_latest",
      "GROUP BY customer_id",
      "LIMIT 1"
    ],
    "answer": 0,
    "explanation": "Flags latest row while keeping full order history visible."
  },
  {
    "id": 486,
    "category": "Subqueries & CTEs",
    "kind": "Query",
    "question": "Safely find 2nd highest DISTINCT salary:",
    "options": [
      "SELECT salary FROM emp LIMIT 2",
      "SELECT AVG(salary) FROM emp",
      "SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp)"
    ],
    "answer": 2,
    "explanation": "Handles duplicate max salaries accurately."
  },
  {
    "id": 487,
    "category": "Subqueries & CTEs",
    "kind": "Query",
    "question": "Check if a user has at least 1 paid order (semi-join):",
    "options": [
      "CROSS JOIN orders",
      "WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.status = 'paid')",
      "WHERE id = NULL"
    ],
    "answer": 1,
    "explanation": "EXISTS stops scanning on the very first matching row."
  },
  {
    "id": 488,
    "category": "Subqueries & CTEs",
    "kind": "Query",
    "question": "Safely exclude IDs from a nullable subquery column:",
    "options": [
      "WHERE NOT EXISTS (SELECT 1 FROM blacklist b WHERE b.user_id = u.id)",
      "WHERE u.id NOT IN (SELECT user_id FROM blacklist)",
      "WHERE u.id != NULL"
    ],
    "answer": 0,
    "explanation": "NOT EXISTS avoids the NULL trap in NOT IN."
  },
  {
    "id": 489,
    "category": "Subqueries & CTEs",
    "kind": "Query",
    "question": "Traverse an org hierarchy from CEO downward:",
    "options": [
      "SELECT * FROM emp GROUP BY manager_id",
      "CROSS JOIN emp",
      "WITH RECURSIVE org AS (SELECT ... UNION ALL SELECT ... FROM emp JOIN org ...)"
    ],
    "answer": 2,
    "explanation": "Recursive CTEs walk parent-child trees cleanly."
  },
  {
    "id": 490,
    "category": "Subqueries & CTEs",
    "kind": "Query",
    "question": "Compare composite key `(tenant_id, user_id)` against a subquery:",
    "options": [
      "WHERE tenant_id = user_id",
      "WHERE (tenant_id, user_id) IN (SELECT tenant_id, user_id FROM admins)",
      "WHERE tenant_id IN (user_id)"
    ],
    "answer": 1,
    "explanation": "Row-value tuple comparison matches both columns together."
  },
  {
    "id": 491,
    "category": "Set Ops",
    "kind": "Query",
    "question": "Combine two disjoint archive tables with zero dedup cost:",
    "options": [
      "SELECT * FROM orders_2025 UNION ALL SELECT * FROM orders_2026",
      "SELECT * FROM orders_2025 UNION SELECT * FROM orders_2026",
      "SELECT * FROM orders_2025 INTERSECT SELECT * FROM orders_2026"
    ],
    "answer": 0,
    "explanation": "UNION ALL skips expensive sort/hash duplicate removal."
  },
  {
    "id": 492,
    "category": "Set Ops",
    "kind": "Query",
    "question": "Find distinct rows present in BOTH query A and query B:",
    "options": [
      "SELECT id FROM a UNION SELECT id FROM b",
      "SELECT id FROM a EXCEPT SELECT id FROM b",
      "SELECT id FROM a INTERSECT SELECT id FROM b"
    ],
    "answer": 2,
    "explanation": "INTERSECT returns common distinct rows."
  },
  {
    "id": 493,
    "category": "Set Ops",
    "kind": "Query",
    "question": "Find distinct rows in A missing from B:",
    "options": [
      "SELECT id FROM a INTERSECT SELECT id FROM b",
      "SELECT id FROM a EXCEPT SELECT id FROM b",
      "SELECT id FROM a UNION ALL SELECT id FROM b"
    ],
    "answer": 1,
    "explanation": "EXCEPT computes set difference (MINUS in Oracle)."
  },
  {
    "id": 494,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Build an index in production PostgreSQL without blocking writes:",
    "options": [
      "CREATE INDEX CONCURRENTLY idx_orders_user ON orders(user_id);",
      "CREATE INDEX idx_orders_user ON orders(user_id);",
      "DROP INDEX orders;"
    ],
    "answer": 0,
    "explanation": "CONCURRENTLY avoids holding an exclusive write lock."
  },
  {
    "id": 495,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Claim next queued job safely across parallel workers:",
    "options": [
      "SELECT id FROM jobs LIMIT 1;",
      "TRUNCATE jobs;",
      "SELECT id FROM jobs WHERE status='pending' LIMIT 1 FOR UPDATE SKIP LOCKED;"
    ],
    "answer": 2,
    "explanation": "SKIP LOCKED prevents workers from colliding on the same row."
  },
  {
    "id": 496,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Lock an account balance row for update inside a transaction:",
    "options": [
      "SELECT balance FROM accounts WHERE id = 42;",
      "SELECT balance FROM accounts WHERE id = 42 FOR UPDATE;",
      "ALTER TABLE accounts;"
    ],
    "answer": 1,
    "explanation": "FOR UPDATE prevents concurrent lost-update races."
  },
  {
    "id": 497,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Check real execution timing & actual row counts in PostgreSQL:",
    "options": [
      "EXPLAIN ANALYZE SELECT ...;",
      "DESCRIBE TABLE ...;",
      "SHOW LOGS;"
    ],
    "answer": 0,
    "explanation": "EXPLAIN ANALYZE runs the query and prints actual plan metrics."
  },
  {
    "id": 498,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Insert a new row or update on unique email conflict (PostgreSQL):",
    "options": [
      "INSERT IGNORE ALL;",
      "DROP AND INSERT;",
      "INSERT INTO users(email, name) VALUES (...) ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name;"
    ],
    "answer": 2,
    "explanation": "UPSERT ensures idempotent updates atomically."
  },
  {
    "id": 499,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Add a functional index to speed up `LOWER(email)` lookups:",
    "options": [
      "CREATE INDEX idx_users_email ON users (email);",
      "CREATE INDEX idx_users_lower_email ON users (LOWER(email));",
      "ALTER TABLE LOWER(email);"
    ],
    "answer": 1,
    "explanation": "Functional index matches the expression used in WHERE."
  },
  {
    "id": 500,
    "category": "Indexes & ACID",
    "kind": "Query",
    "question": "Grant strictly read-only SELECT access to role `analyst`:",
    "options": [
      "GRANT SELECT ON public.reports TO analyst;",
      "GRANT ALL PRIVILEGES ON DATABASE app TO analyst;",
      "REVOKE SELECT ON public.reports FROM analyst;"
    ],
    "answer": 0,
    "explanation": "Follows the Principle of Least Privilege."
  }
];
