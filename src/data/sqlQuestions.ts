export interface SqlStep {
  clause: string;
  narrative: string;
  sourceTable: string;
  sourceCols: string[];
  sourceRows: (string | number)[][];
  highlightRows?: number[];
  resultCols?: string[];
  resultRows?: (string | number)[][];
}

export interface SqlQuestion {
  id: number;
  part: string;
  title: string;
  concept: string;
  sql: string;
  steps: SqlStep[];
}

export const SQL_QUESTIONS: SqlQuestion[] = [
  {
    "id": 1,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Select All Columns from a Table",
    "concept": "`*` is a wildcard meaning \"give me every column.\" Good for exploring, avoid in production code so you don't fetch unnecessary data.",
    "sql": "SELECT * FROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "NULL",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ]
      }
    ]
  },
  {
    "id": 2,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Select Specific Columns with Aliases",
    "concept": "`AS` renames a column in the output (like renaming a JSON key in your API response).",
    "sql": "SELECT name AS employee_name, salary AS monthly_pay\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "employee_name",
          "monthly_pay"
        ],
        "resultRows": [
          [
            "Alice",
            95000
          ],
          [
            "Bob",
            82000
          ],
          [
            "Charlie",
            72000
          ],
          [
            "Diana",
            61000
          ],
          [
            "Evan",
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 3,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Find Unique Values (`DISTINCT`)",
    "concept": "`DISTINCT` removes duplicate values from the result, similar to converting a list into a `Set`.",
    "sql": "SELECT DISTINCT dept_id\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id"
        ],
        "resultRows": [
          [
            1
          ],
          [
            3
          ],
          [
            2
          ]
        ]
      }
    ]
  },
  {
    "id": 4,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Filter Rows with Conditions (`WHERE`)",
    "concept": "`WHERE` acts like an `if` statement on every row. `AND` requires both conditions to be true; `OR` requires at least one.",
    "sql": "SELECT name, salary\nFROM Employees\nWHERE dept_id = 3 AND salary > 50000;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Charlie",
            72000
          ],
          [
            "Evan",
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 5,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Filter Using a List of Values (`IN`)",
    "concept": "`IN` is a cleaner shorthand for multiple `OR` checks (`dept_id = 1 OR dept_id = 2 OR dept_id = 4`).",
    "sql": "SELECT name, dept_id\nFROM Employees\nWHERE dept_id IN (1, 2, 4);",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "dept_id"
        ],
        "resultRows": [
          [
            "Alice",
            1
          ],
          [
            "Bob",
            1
          ],
          [
            "Diana",
            2
          ]
        ]
      }
    ]
  },
  {
    "id": 6,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Filter a Range (`BETWEEN`)",
    "concept": "`BETWEEN a AND b` checks if a value is `>= a` and `<= b` (both ends are included).",
    "sql": "SELECT name, salary\nFROM Employees\nWHERE salary BETWEEN 40000 AND 80000;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Charlie",
            72000
          ],
          [
            "Diana",
            61000
          ],
          [
            "Evan",
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 7,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Pattern Matching (`LIKE`)",
    "concept": "`LIKE` searches text. `%` matches any number of characters; `_` matches exactly one character.",
    "sql": "SELECT name\nFROM Employees\nWHERE name LIKE 'A%'; -- Starts with 'A'",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Alice"
          ]
        ]
      }
    ]
  },
  {
    "id": 8,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Handle Missing Values (`IS NULL`)",
    "concept": "`NULL` means \"unknown/missing,\" not `0` or `\"\"`. You cannot use `= NULL`; you must use `IS NULL` or `IS NOT NULL`.",
    "sql": "SELECT name\nFROM Employees\nWHERE manager_id IS NULL;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Alice"
          ]
        ]
      }
    ]
  },
  {
    "id": 9,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Sort Results (`ORDER BY`)",
    "concept": "`ASC` sorts smallest-to-largest (default); `DESC` sorts largest-to-smallest. You can sort by multiple columns in priority order.",
    "sql": "SELECT name, salary\nFROM Employees\nORDER BY salary DESC, name ASC;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Alice",
            95000
          ],
          [
            "Bob",
            82000
          ],
          [
            "Charlie",
            72000
          ],
          [
            "Diana",
            61000
          ],
          [
            "Evan",
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 10,
    "part": "Part 1: Basic Filtering & Sorting (Q1\u2013Q10)",
    "title": "Get Top N Rows (`LIMIT` / `OFFSET`)",
    "concept": "`LIMIT` caps how many rows come back (great for pagination). `OFFSET` skips rows from the top.",
    "sql": "SELECT name, salary\nFROM Employees\nORDER BY salary DESC\nLIMIT 5 OFFSET 0; -- Top 5 highest-paid",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Alice",
            95000
          ],
          [
            "Bob",
            82000
          ],
          [
            "Charlie",
            72000
          ],
          [
            "Diana",
            61000
          ],
          [
            "Evan",
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 11,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Count Total Rows and Non-Null Rows",
    "concept": "`COUNT(*)` counts all rows; `COUNT(col)` skips `NULL`s; `COUNT(DISTINCT col)` counts unique non-null values.",
    "sql": "SELECT COUNT(*) AS total_rows,\n       COUNT(manager_id) AS has_manager,\n       COUNT(DISTINCT dept_id) AS unique_depts\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "total_rows",
          "has_manager",
          "unique_depts"
        ],
        "resultRows": [
          [
            5,
            4,
            3
          ]
        ]
      }
    ]
  },
  {
    "id": 12,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Find Min, Max, Sum, and Average",
    "concept": "Aggregate functions collapse many rows into a single summary number.",
    "sql": "SELECT MIN(salary) AS lowest,\n       MAX(salary) AS highest,\n       AVG(salary) AS average,\n       SUM(salary) AS total_payroll\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "lowest",
          "highest",
          "average",
          "total_payroll"
        ],
        "resultRows": [
          [
            55000,
            95000,
            73000.0,
            365000
          ]
        ]
      }
    ]
  },
  {
    "id": 13,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Group Data by Category (`GROUP BY`)",
    "concept": "`GROUP BY` splits rows into buckets (one bucket per `dept_id`) and runs `COUNT`/`AVG` inside each bucket.",
    "sql": "SELECT dept_id, COUNT(*) AS emp_count, AVG(salary) AS avg_salary\nFROM Employees\nGROUP BY dept_id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "emp_count",
          "avg_salary"
        ],
        "resultRows": [
          [
            1,
            2,
            88500.0
          ],
          [
            2,
            1,
            61000.0
          ],
          [
            3,
            2,
            63500.0
          ]
        ]
      }
    ]
  },
  {
    "id": 14,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Filter Groups (`HAVING`)",
    "concept": "`WHERE` filters *before* grouping; `HAVING` filters *after* grouping. Use `HAVING` when your condition uses `COUNT`, `SUM`, or `AVG`.",
    "sql": "SELECT dept_id, COUNT(*) AS emp_count\nFROM Employees\nGROUP BY dept_id\nHAVING COUNT(*) > 5;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "emp_count"
        ],
        "resultRows": []
      }
    ]
  },
  {
    "id": 15,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Find Duplicate Emails",
    "concept": "Group by `email` and keep only buckets that appear more than once (`COUNT(*) > 1`).",
    "sql": "SELECT email, COUNT(*) AS occurrences\nFROM Employees\nGROUP BY email\nHAVING COUNT(*) > 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "email",
          "occurrences"
        ],
        "resultRows": [
          [
            "alice@co.io",
            2
          ]
        ]
      }
    ]
  },
  {
    "id": 16,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Conditional Labeling (`CASE WHEN`)",
    "concept": "`CASE WHEN` is SQL's `if / else if / else` expression inside a `SELECT`.",
    "sql": "SELECT name,\n       salary,\n       CASE\n           WHEN salary >= 100000 THEN 'High'\n           WHEN salary >= 60000 THEN 'Medium'\n           ELSE 'Entry'\n       END AS salary_band\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary",
          "salary_band"
        ],
        "resultRows": [
          [
            "Alice",
            95000,
            "Medium"
          ],
          [
            "Bob",
            82000,
            "Medium"
          ],
          [
            "Charlie",
            72000,
            "Medium"
          ],
          [
            "Diana",
            61000,
            "Medium"
          ],
          [
            "Evan",
            55000,
            "Entry"
          ]
        ]
      }
    ]
  },
  {
    "id": 17,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Conditional Counting (Pivot in One Query)",
    "concept": "Putting `CASE WHEN` inside `SUM()` lets you count multiple conditions in a single pass over the table.",
    "sql": "SELECT dept_id,\n       SUM(CASE WHEN salary >= 80000 THEN 1 ELSE 0 END) AS senior_count,\n       SUM(CASE WHEN salary < 80000 THEN 1 ELSE 0 END) AS junior_count\nFROM Employees\nGROUP BY dept_id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "senior_count",
          "junior_count"
        ],
        "resultRows": [
          [
            1,
            2,
            0
          ],
          [
            2,
            0,
            1
          ],
          [
            3,
            0,
            2
          ]
        ]
      }
    ]
  },
  {
    "id": 18,
    "part": "Part 2: Aggregations & Grouping (Q11\u2013Q18)",
    "title": "Replace `NULL` with a Default Value (`COALESCE`)",
    "concept": "`COALESCE(a, b)` returns `a` if it is not `NULL`, otherwise `b` (just like `a ?? b` in JS/C#).",
    "sql": "SELECT name, COALESCE(manager_id, 0) AS manager_id\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "manager_id"
        ],
        "resultRows": [
          [
            "Alice",
            0
          ],
          [
            "Bob",
            1
          ],
          [
            "Charlie",
            1
          ],
          [
            "Diana",
            3
          ],
          [
            "Evan",
            3
          ]
        ]
      }
    ]
  },
  {
    "id": 19,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Inner Join (Only Matching Rows)",
    "concept": "`INNER JOIN` returns rows only when the ID exists in **both** tables.",
    "sql": "SELECT e.name, d.dept_name\nFROM Employees e\nINNER JOIN Departments d ON e.dept_id = d.id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "dept_name"
        ],
        "resultRows": [
          [
            "Alice",
            "Engineering"
          ],
          [
            "Bob",
            "Engineering"
          ],
          [
            "Charlie",
            "Product"
          ],
          [
            "Diana",
            "Sales"
          ],
          [
            "Evan",
            "Product"
          ]
        ]
      }
    ]
  },
  {
    "id": 20,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Left Join (Keep All Left Rows)",
    "concept": "`LEFT JOIN` keeps **every** row from the left table (`Customers`), even if there is no match in `Orders` (unmatched columns become `NULL`).",
    "sql": "SELECT c.name, o.id AS order_id\nFROM Customers c\nLEFT JOIN Orders o ON c.id = o.customer_id;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "name",
          "order_id"
        ],
        "resultRows": [
          [
            "Acme",
            101
          ],
          [
            "Acme",
            102
          ],
          [
            "Beta",
            103
          ],
          [
            "Beta",
            104
          ],
          [
            "Gamma",
            "NULL"
          ]
        ]
      }
    ]
  },
  {
    "id": 21,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Find Customers Who Never Ordered",
    "concept": "Do a `LEFT JOIN` and keep only rows where the right side is `NULL`. This is the cleanest \"find missing\" pattern in SQL (and safer than `NOT IN` when `NULL`s exist).",
    "sql": "SELECT c.name\nFROM Customers c\nLEFT JOIN Orders o ON c.id = o.customer_id\nWHERE o.id IS NULL;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Gamma"
          ]
        ]
      }
    ]
  },
  {
    "id": 22,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Full Outer Join (Everything from Both Tables)",
    "concept": "`FULL OUTER JOIN` keeps all rows from both tables, filling `NULL`s wherever a match is missing on either side.",
    "sql": "SELECT e.name, d.dept_name\nFROM Employees e\nFULL OUTER JOIN Departments d ON e.dept_id = d.id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 6 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "dept_name"
        ],
        "resultRows": [
          [
            "Alice",
            "Engineering"
          ],
          [
            "Bob",
            "Engineering"
          ],
          [
            "Charlie",
            "Product"
          ],
          [
            "Diana",
            "Sales"
          ],
          [
            "Evan",
            "Product"
          ],
          [
            "NULL",
            "Design"
          ]
        ]
      }
    ]
  },
  {
    "id": 23,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Cross Join (Cartesian Product)",
    "concept": "`CROSS JOIN` pairs every row of table A with every row of table B (useful for generating date/product combinations).",
    "sql": "SELECT s.size, c.color\nFROM Sizes s\nCROSS JOIN Colors c;",
    "steps": [
      {
        "clause": "FROM Sizes",
        "narrative": "Step 1: Load rows from `Sizes` (3 sample rows shown).",
        "sourceTable": "Sizes",
        "sourceCols": [
          "size"
        ],
        "sourceRows": [
          [
            "S"
          ],
          [
            "M"
          ],
          [
            "L"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Sizes",
        "sourceCols": [
          "size"
        ],
        "sourceRows": [
          [
            "S"
          ],
          [
            "M"
          ],
          [
            "L"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 6 row(s) with projected columns.",
        "sourceTable": "Sizes",
        "sourceCols": [
          "size"
        ],
        "sourceRows": [
          [
            "S"
          ],
          [
            "M"
          ],
          [
            "L"
          ]
        ],
        "resultCols": [
          "size",
          "color"
        ],
        "resultRows": [
          [
            "S",
            "Red"
          ],
          [
            "S",
            "Blue"
          ],
          [
            "M",
            "Red"
          ],
          [
            "M",
            "Blue"
          ],
          [
            "L",
            "Red"
          ],
          [
            "L",
            "Blue"
          ]
        ]
      }
    ]
  },
  {
    "id": 24,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Self-Join: Employees Earning More Than Their Manager",
    "concept": "A table can join to **itself** using two aliases (`e` for employee, `m` for manager) when a row references another row in the same table.",
    "sql": "SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS mgr_salary\nFROM Employees e\nJOIN Employees m ON e.manager_id = m.id\nWHERE e.salary > m.salary;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "employee",
          "salary",
          "manager",
          "mgr_salary"
        ],
        "resultRows": []
      }
    ]
  },
  {
    "id": 25,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Count Orders Per Customer (Including Zero)",
    "concept": "Use `LEFT JOIN` + `COUNT(o.id)` (not `COUNT(*)`, because `COUNT(*)` would count the unmatched `NULL` row as `1`!).",
    "sql": "SELECT c.name, COUNT(o.id) AS total_orders\nFROM Customers c\nLEFT JOIN Orders o ON c.id = o.customer_id\nGROUP BY c.id, c.name;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "name",
          "total_orders"
        ],
        "resultRows": [
          [
            "Acme",
            2
          ],
          [
            "Beta",
            2
          ],
          [
            "Gamma",
            0
          ]
        ]
      }
    ]
  },
  {
    "id": 26,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Join Multiple Tables",
    "concept": "You can chain `JOIN`s to connect 3 or more tables together.",
    "sql": "SELECT o.id AS order_id, c.name AS customer, p.product_name\nFROM Orders o\nJOIN Customers c ON o.customer_id = c.id\nJOIN Products p ON o.product_id = p.id;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "order_id",
          "customer",
          "product_name"
        ],
        "resultRows": [
          [
            101,
            "Acme",
            "Laptop"
          ],
          [
            102,
            "Acme",
            "Mouse"
          ],
          [
            103,
            "Beta",
            "Laptop"
          ],
          [
            104,
            "Beta",
            "Keyboard"
          ]
        ]
      }
    ]
  },
  {
    "id": 27,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Combine Two Result Sets (`UNION` vs `UNION ALL`)",
    "concept": "`UNION` stacks two queries vertically and removes duplicates; `UNION ALL` stacks them and keeps duplicates (faster).",
    "sql": "SELECT name FROM Employees\nUNION ALL\nSELECT name FROM Customers;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 6 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Alice"
          ],
          [
            "Bob"
          ],
          [
            "Charlie"
          ],
          [
            "Diana"
          ],
          [
            "Evan"
          ],
          [
            "Acme"
          ]
        ]
      }
    ]
  },
  {
    "id": 28,
    "part": "Part 3: Joins & Relationships (Q19\u2013Q28)",
    "title": "Delete Duplicate Rows Keeping Lowest ID",
    "concept": "Self-join the table on matching `email` where `e1.id > e2.id`, then delete `e1` (the newer duplicate).",
    "sql": "DELETE e1\nFROM Employees e1\nJOIN Employees e2\n  ON e1.email = e2.email AND e1.id > e2.id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 29,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Employees Earning Above Company Average",
    "concept": "A subquery runs first to compute the single average number, and the outer query compares each row against it.",
    "sql": "SELECT name, salary\nFROM Employees\nWHERE salary > (SELECT AVG(salary) FROM Employees);",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Alice",
            95000
          ],
          [
            "Bob",
            82000
          ]
        ]
      }
    ]
  },
  {
    "id": 30,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Second Highest Salary (Subquery Method)",
    "concept": "Find the highest salary that is strictly less than the overall maximum salary. Handles ties and returns `NULL` if none exists.",
    "sql": "SELECT MAX(salary) AS second_highest\nFROM Employees\nWHERE salary < (SELECT MAX(salary) FROM Employees);",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "second_highest"
        ],
        "resultRows": [
          [
            82000
          ]
        ]
      }
    ]
  },
  {
    "id": 31,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Using a CTE (`WITH`) for Readability",
    "concept": "CTEs (Common Table Expressions) break complex queries into named, readable steps instead of nesting subqueries inside subqueries.",
    "sql": "WITH DeptAvg AS (\n    SELECT dept_id, AVG(salary) AS avg_sal\n    FROM Employees\n    GROUP BY dept_id\n)\nSELECT e.name, e.salary, d.avg_sal\nFROM Employees e\nJOIN DeptAvg d ON e.dept_id = d.dept_id\nWHERE e.salary > d.avg_sal;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary",
          "avg_sal"
        ],
        "resultRows": [
          [
            "Alice",
            95000,
            88500.0
          ],
          [
            "Charlie",
            72000,
            63500.0
          ]
        ]
      }
    ]
  },
  {
    "id": 32,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Find Customers Who Ordered in Both 2025 and 2026",
    "concept": "`INTERSECT` returns only IDs present in both queries. (Alternatively, use `GROUP BY` + `HAVING COUNT(DISTINCT year) = 2`.)",
    "sql": "SELECT customer_id FROM Orders WHERE EXTRACT(YEAR FROM order_date) = 2025\nINTERSECT\nSELECT customer_id FROM Orders WHERE EXTRACT(YEAR FROM order_date) = 2026;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 33,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Check Existence Efficiently (`EXISTS`)",
    "concept": "`EXISTS` stops searching as soon as it finds **one** matching row\u2014often faster than `IN` on large tables and safe around `NULL`s.",
    "sql": "SELECT c.name\nFROM Customers c\nWHERE EXISTS (\n    SELECT 1 FROM Orders o\n    WHERE o.customer_id = c.id AND o.amount > 1000\n);",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Acme"
          ],
          [
            "Beta"
          ]
        ]
      }
    ]
  },
  {
    "id": 34,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Department with the Highest Total Payroll",
    "concept": "Sum salaries per department in a CTE, sort descending, and pick the top 1.",
    "sql": "WITH DeptTotals AS (\n    SELECT dept_id, SUM(salary) AS total_pay\n    FROM Employees\n    GROUP BY dept_id\n)\nSELECT dept_id, total_pay\nFROM DeptTotals\nORDER BY total_pay DESC\nLIMIT 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "total_pay"
        ],
        "resultRows": [
          [
            1,
            177000
          ]
        ]
      }
    ]
  },
  {
    "id": 35,
    "part": "Part 4: Subqueries & CTEs (Q29\u2013Q35)",
    "title": "Recursive CTE: Generate Numbers 1 to 10 (or Org Hierarchy)",
    "concept": "A recursive CTE calls itself until a stop condition is met\u2014like a `while` loop in SQL, used for trees/org charts or date series.",
    "sql": "WITH RECURSIVE Nums AS (\n    SELECT 1 AS n\n    UNION ALL\n    SELECT n + 1 FROM Nums WHERE n < 10\n)\nSELECT n FROM Nums;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 6 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "n"
        ],
        "resultRows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ],
          [
            5
          ],
          [
            6
          ]
        ]
      }
    ]
  },
  {
    "id": 36,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "`ROW_NUMBER()` vs `RANK()` vs `DENSE_RANK()`",
    "concept": "",
    "sql": "SELECT name, salary,\n       ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn,\n       RANK()       OVER (ORDER BY salary DESC) AS rnk,\n       DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk\nFROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary",
          "rn",
          "rnk",
          "dense_rnk"
        ],
        "resultRows": [
          [
            "Alice",
            95000,
            1,
            1,
            1
          ],
          [
            "Bob",
            82000,
            2,
            2,
            2
          ],
          [
            "Charlie",
            72000,
            3,
            3,
            3
          ],
          [
            "Diana",
            61000,
            4,
            4,
            4
          ],
          [
            "Evan",
            55000,
            5,
            5,
            5
          ]
        ]
      }
    ]
  },
  {
    "id": 37,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "Nth Highest Salary (Using `DENSE_RANK`)",
    "concept": "Assign a gap-free rank to every salary, then filter for `rnk = N` (e.g., `N = 3`).",
    "sql": "WITH Ranked AS (\n    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n    FROM Employees\n)\nSELECT DISTINCT salary\nFROM Ranked\nWHERE rnk = 3;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "salary"
        ],
        "resultRows": [
          [
            72000
          ]
        ]
      }
    ]
  },
  {
    "id": 38,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "Top 3 Highest Earners Per Department",
    "concept": "`PARTITION BY dept_id` restarts the ranking counter for each department independently.",
    "sql": "WITH Ranked AS (\n    SELECT name, dept_id, salary,\n           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk\n    FROM Employees\n)\nSELECT name, dept_id, salary\nFROM Ranked\nWHERE rnk <= 3;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "dept_id",
          "salary"
        ],
        "resultRows": [
          [
            "Alice",
            1,
            95000
          ],
          [
            "Bob",
            1,
            82000
          ],
          [
            "Diana",
            2,
            61000
          ],
          [
            "Charlie",
            3,
            72000
          ],
          [
            "Evan",
            3,
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 39,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "Running Total (Cumulative Sum)",
    "concept": "`SUM(amount) OVER (ORDER BY order_date)` adds up all rows from the start up to the current row.",
    "sql": "SELECT order_date,\n       amount,\n       SUM(amount) OVER (ORDER BY order_date) AS running_total\nFROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "order_date",
          "amount",
          "running_total"
        ],
        "resultRows": [
          [
            "2026-01-05",
            1200,
            1200
          ],
          [
            "2026-01-06",
            45,
            1245
          ],
          [
            "2026-01-10",
            1200,
            2445
          ],
          [
            "2026-02-01",
            150,
            2595
          ]
        ]
      }
    ]
  },
  {
    "id": 40,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "7-Day Moving Average",
    "concept": "`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` creates a sliding window of the current row plus the 6 rows before it.",
    "sql": "SELECT order_date,\n       AVG(amount) OVER (\n           ORDER BY order_date\n           ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n       ) AS moving_avg_7\nFROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "order_date",
          "moving_avg_7"
        ],
        "resultRows": [
          [
            "2026-01-05",
            1200.0
          ],
          [
            "2026-01-06",
            622.5
          ],
          [
            "2026-01-10",
            815.0
          ],
          [
            "2026-02-01",
            648.75
          ]
        ]
      }
    ]
  },
  {
    "id": 41,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "Compare Current Row with Previous Row (`LAG`)",
    "concept": "`LAG(col)` peeks at the previous row's value without needing a self-join. (`LEAD(col)` peeks at the next row.)",
    "sql": "SELECT order_date,\n       amount,\n       LAG(amount) OVER (ORDER BY order_date) AS prev_amount,\n       amount - LAG(amount) OVER (ORDER BY order_date) AS diff\nFROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "order_date",
          "amount",
          "prev_amount",
          "diff"
        ],
        "resultRows": [
          [
            "2026-01-05",
            1200,
            "NULL",
            "NULL"
          ],
          [
            "2026-01-06",
            45,
            1200,
            -1155
          ],
          [
            "2026-01-10",
            1200,
            45,
            1155
          ],
          [
            "2026-02-01",
            150,
            1200,
            -1050
          ]
        ]
      }
    ]
  },
  {
    "id": 42,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "Month-over-Month (MoM) Revenue Growth %",
    "concept": "Aggregate revenue by month first, then use `LAG()` to compare each month against the prior month. `NULLIF(..., 0)` prevents division-by-zero errors.",
    "sql": "WITH Monthly AS (\n    SELECT DATE_TRUNC('month', order_date) AS mth, SUM(amount) AS rev\n    FROM Orders\n    GROUP BY 1\n)\nSELECT mth, rev,\n       ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY mth))\n             / NULLIF(LAG(rev) OVER (ORDER BY mth), 0), 2) AS mom_pct\nFROM Monthly;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 43,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "First Order Date for Every Customer (`MIN OVER`)",
    "concept": "Window functions let you attach a customer's first order date to *every* order row without collapsing the rows.",
    "sql": "SELECT customer_id, order_date, amount,\n       MIN(order_date) OVER (PARTITION BY customer_id) AS first_order_date\nFROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "customer_id",
          "order_date",
          "amount",
          "first_order_date"
        ],
        "resultRows": [
          [
            1,
            "2026-01-05",
            1200,
            "2026-01-05"
          ],
          [
            1,
            "2026-01-06",
            45,
            "2026-01-05"
          ],
          [
            2,
            "2026-01-10",
            1200,
            "2026-01-10"
          ],
          [
            2,
            "2026-02-01",
            150,
            "2026-01-10"
          ]
        ]
      }
    ]
  },
  {
    "id": 44,
    "part": "Part 5: Window Functions (Q36\u2013Q44)",
    "title": "Percentage of Total Revenue Per Order",
    "concept": "`SUM(amount) OVER ()` (empty `OVER`) computes the grand total across the entire table so you can divide each row by it.",
    "sql": "SELECT id, amount,\n       ROUND(100.0 * amount / SUM(amount) OVER (), 2) AS pct_of_total\nFROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "amount",
          "pct_of_total"
        ],
        "resultRows": [
          [
            101,
            1200,
            46.24
          ],
          [
            102,
            45,
            1.73
          ],
          [
            103,
            1200,
            46.24
          ],
          [
            104,
            150,
            5.78
          ]
        ]
      }
    ]
  },
  {
    "id": 45,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "Find Users Who Logged In 3+ Consecutive Days",
    "concept": "Subtracting an incrementing row number from consecutive dates produces the **exact same anchor date** for any unbroken streak (the \"gaps and islands\" trick).",
    "sql": "WITH Dedup AS (\n    SELECT DISTINCT user_id, login_date FROM Logins\n),\nStreaks AS (\n    SELECT user_id, login_date,\n           login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) * INTERVAL '1 day') AS grp\n    FROM Dedup\n)\nSELECT DISTINCT user_id\nFROM Streaks\nGROUP BY user_id, grp\nHAVING COUNT(*) >= 3;",
    "steps": [
      {
        "clause": "FROM Logins",
        "narrative": "Step 1: Load rows from `Logins` (4 sample rows shown).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 46,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "Day-1 User Retention Rate",
    "concept": "Find each user's signup/first-login date, then `LEFT JOIN` to check if they also logged in on `first_day + 1 day`.",
    "sql": "WITH FirstDay AS (\n    SELECT user_id, MIN(login_date) AS first_login\n    FROM Logins\n    GROUP BY user_id\n)\nSELECT ROUND(100.0 * COUNT(DISTINCT l.user_id) / COUNT(DISTINCT f.user_id), 2) AS d1_retention_pct\nFROM FirstDay f\nLEFT JOIN Logins l\n  ON f.user_id = l.user_id\n AND l.login_date = f.first_login + INTERVAL '1 day';",
    "steps": [
      {
        "clause": "FROM Logins",
        "narrative": "Step 1: Load rows from `Logins` (4 sample rows shown).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 47,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "Calculate the Median Salary",
    "concept": "Sort all rows with `ROW_NUMBER()`. If there's an odd count, pick the middle row; if even, average the two middle rows.",
    "sql": "WITH Ordered AS (\n    SELECT salary,\n           ROW_NUMBER() OVER (ORDER BY salary) AS rn,\n           COUNT(*) OVER () AS cnt\n    FROM Employees\n)\nSELECT AVG(salary) AS median_salary\nFROM Ordered\nWHERE rn IN (FLOOR((cnt + 1) / 2.0), CEIL((cnt + 1) / 2.0));",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "median_salary"
        ],
        "resultRows": [
          [
            72000.0
          ]
        ]
      }
    ]
  },
  {
    "id": 48,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "Find the Latest Record Per User (Deduplication)",
    "concept": "Partition by `customer_id`, order by timestamp descending, and pick `rn = 1`. Much cleaner than `GROUP BY` when you need the whole row.",
    "sql": "WITH Latest AS (\n    SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn\n    FROM Orders\n)\nSELECT id, customer_id, order_date, amount\nFROM Latest\nWHERE rn = 1;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "customer_id",
          "order_date",
          "amount"
        ],
        "resultRows": [
          [
            102,
            1,
            "2026-01-06",
            45
          ],
          [
            104,
            2,
            "2026-02-01",
            150
          ]
        ]
      }
    ]
  },
  {
    "id": 49,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "Pivot Rows into Columns (Monthly Sales by Year)",
    "concept": "Combine `GROUP BY year` with `SUM(CASE WHEN month = ...)` to turn row values into columns.",
    "sql": "SELECT EXTRACT(YEAR FROM order_date) AS yr,\n       SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 1 THEN amount ELSE 0 END) AS jan,\n       SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 2 THEN amount ELSE 0 END) AS feb,\n       SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 3 THEN amount ELSE 0 END) AS mar\nFROM Orders\nGROUP BY 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 50,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "Find Missing IDs in a Sequence (Gaps)",
    "concept": "Use `LEAD(id)` to look at the next ID. Whenever `next_id - id > 1`, there is a gap right after `id`.",
    "sql": "WITH Gaps AS (\n    SELECT id, LEAD(id) OVER (ORDER BY id) AS next_id\n    FROM Employees\n)\nSELECT id + 1 AS gap_start, next_id - 1 AS gap_end\nFROM Gaps\nWHERE next_id - id > 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "gap_start",
          "gap_end"
        ],
        "resultRows": []
      }
    ]
  },
  {
    "id": 1,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a database?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 2,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between SQL and NoSQL?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 3,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is PostgreSQL?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 4,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is MongoDB?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 5,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a primary key?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 6,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a foreign key?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 7,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between DELETE, TRUNCATE and DROP?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 8,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between WHERE and HAVING?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 9,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What are aggregate functions?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 10,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is GROUP BY?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 11,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What are SQL joins?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 12,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between INNER JOIN and LEFT JOIN?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 13,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between RIGHT JOIN and FULL OUTER JOIN?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 14,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a subquery?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 15,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a correlated subquery?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 16,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is an index in SQL?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 17,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "How does indexing improve query performance?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 18,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is normalization?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 19,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What are 1NF, 2NF and 3NF?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 20,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What are ACID properties?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 21,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a database transaction?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 22,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between UNION and UNION ALL?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 23,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is the difference between CHAR and VARCHAR?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 24,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a composite key?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 25,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What is a Common Table Expression (CTE)?",
    "concept": "",
    "sql": "",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [],
        "resultRows": []
      }
    ]
  },
  {
    "id": 26,
    "part": "Part 6: Real-World & Advanced Patterns (Q45\u2013Q50)",
    "title": "What are SQL window functions?",
    "concept": "",
    "sql": "SELECT e.id, e.name AS employee_name, e.salary, d.name AS department_name\nFROM employees e\nINNER JOIN departments d ON e.department_id = d.id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "info"
        ],
        "resultRows": [
          [
            "Executed on PostgreSQL / SQL engine"
          ]
        ]
      }
    ]
  },
  {
    "id": 51,
    "part": "Part 8: Real-World & Postgres/Supabase (Q51\u2013Q55)",
    "title": "Upsert with ON CONFLICT (PostgreSQL / Supabase)",
    "concept": "`INSERT ... ON CONFLICT DO UPDATE` inserts a new row or updates it if the unique key already exists\u2014preventing duplicate errors.",
    "sql": "SELECT id, name, salary FROM Employees WHERE id IN (1, 2);",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "salary"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            95000
          ],
          [
            2,
            "Bob",
            82000
          ]
        ]
      }
    ]
  },
  {
    "id": 52,
    "part": "Part 8: Real-World & Postgres/Supabase (Q51\u2013Q55)",
    "title": "JSONB / Semi-Structured Query Pattern",
    "concept": "Modern databases like Postgres store flexible attributes in `JSONB` columns, queried with `->` and `->>`.",
    "sql": "SELECT name, dept_id, salary FROM Employees ORDER BY salary DESC LIMIT 3;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "dept_id",
          "salary"
        ],
        "resultRows": [
          [
            "Alice",
            1,
            95000
          ],
          [
            "Bob",
            1,
            82000
          ],
          [
            "Charlie",
            3,
            72000
          ]
        ]
      }
    ]
  },
  {
    "id": 53,
    "part": "Part 8: Real-World & Postgres/Supabase (Q51\u2013Q55)",
    "title": "Pagination with LIMIT & OFFSET vs Keyset",
    "concept": "Keyset pagination (`WHERE id > last_id LIMIT 2`) stays `O(log n)` even on page 10,000, unlike `OFFSET`.",
    "sql": "SELECT id, name, salary FROM Employees WHERE id > 2 ORDER BY id LIMIT 2;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "salary"
        ],
        "resultRows": [
          [
            3,
            "Charlie",
            72000
          ],
          [
            4,
            "Diana",
            61000
          ]
        ]
      }
    ]
  },
  {
    "id": 54,
    "part": "Part 8: Real-World & Postgres/Supabase (Q51\u2013Q55)",
    "title": "Top Customer by Total Spend",
    "concept": "Join `Customers` and `Orders`, `GROUP BY` customer, and `ORDER BY SUM(amount) DESC LIMIT 1`.",
    "sql": "SELECT c.name, SUM(o.amount) AS total_spend FROM Customers c JOIN Orders o ON c.id = o.customer_id GROUP BY c.id, c.name ORDER BY total_spend DESC LIMIT 1;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "name",
          "total_spend"
        ],
        "resultRows": [
          [
            "Beta",
            1350
          ]
        ]
      }
    ]
  },
  {
    "id": 55,
    "part": "Part 8: Real-World & Postgres/Supabase (Q51\u2013Q55)",
    "title": "Find Products Never Ordered",
    "concept": "`LEFT JOIN Orders` and filter `WHERE o.id IS NULL` to find products with zero sales.",
    "sql": "SELECT p.product_name FROM Products p LEFT JOIN Orders o ON p.id = o.product_id WHERE o.id IS NULL;",
    "steps": [
      {
        "clause": "FROM Products",
        "narrative": "Step 1: Load rows from `Products` (3 sample rows shown).",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "resultCols": [
          "product_name"
        ],
        "resultRows": []
      }
    ]
  },
  {
    "id": 56,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Cursor / Keyset Pagination (Fast Infinite Scroll)",
    "concept": "Dev POV: `OFFSET 10000` forces Postgres to scan & discard 10,000 rows. Keyset pagination (`WHERE id > last_seen_id`) stays O(log n) for any page.",
    "sql": "SELECT id, name, salary FROM Employees WHERE id > 2 ORDER BY id ASC LIMIT 2;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "salary"
        ],
        "resultRows": [
          [
            3,
            "Charlie",
            72000
          ],
          [
            4,
            "Diana",
            61000
          ]
        ]
      }
    ]
  },
  {
    "id": 57,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Soft Delete Filtering (`deleted_at IS NULL`)",
    "concept": "Dev POV: Production apps rarely `DELETE` users/orders permanently; they set `deleted_at` and filter active records with `IS NULL`.",
    "sql": "SELECT id, name, manager_id FROM Employees WHERE manager_id IS NOT NULL;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "manager_id"
        ],
        "resultRows": [
          [
            2,
            "Bob",
            1
          ],
          [
            3,
            "Charlie",
            1
          ],
          [
            4,
            "Diana",
            3
          ],
          [
            5,
            "Evan",
            3
          ]
        ]
      }
    ]
  },
  {
    "id": 58,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Idempotent API Writes (`INSERT ... ON CONFLICT DO NOTHING`)",
    "concept": "Dev POV: Retried webhook or payment requests shouldn't crash with unique violations\u2014upsert or ignore duplicates safely.",
    "sql": "SELECT id, name, email FROM Employees WHERE dept_id = 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "email"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            "alice@co.io"
          ],
          [
            2,
            "Bob",
            "bob@co.io"
          ]
        ]
      }
    ]
  },
  {
    "id": 59,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Conditional Aggregation (`COUNT` with `CASE WHEN`)",
    "concept": "Dev POV: Build dashboard KPIs (active vs inactive, paid vs pending) in ONE table scan instead of 3 separate API queries.",
    "sql": "SELECT COUNT(CASE WHEN salary >= 75000 THEN 1 END) AS senior_cnt, COUNT(CASE WHEN salary < 75000 THEN 1 END) AS junior_cnt FROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "senior_cnt",
          "junior_cnt"
        ],
        "resultRows": [
          [
            2,
            3
          ]
        ]
      }
    ]
  },
  {
    "id": 60,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Fallback Defaults with `COALESCE`",
    "concept": "Dev POV: Replace `NULL` values with clean API defaults (`0`, `'Unassigned'`) right in SQL so frontend code never crashes on `null`.",
    "sql": "SELECT name, COALESCE(manager_id, 0) AS manager_or_root FROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "manager_or_root"
        ],
        "resultRows": [
          [
            "Alice",
            0
          ],
          [
            "Bob",
            1
          ],
          [
            "Charlie",
            1
          ],
          [
            "Diana",
            3
          ],
          [
            "Evan",
            3
          ]
        ]
      }
    ]
  },
  {
    "id": 61,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Check Existence Fast (`EXISTS` vs `COUNT(*) > 0`)",
    "concept": "Dev POV: `EXISTS` short-circuits on the very first matching row\u2014much faster than counting every row when checking permissions or ownership.",
    "sql": "SELECT c.name FROM Customers c WHERE EXISTS (SELECT 1 FROM Orders o WHERE o.customer_id = c.id);",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Acme"
          ],
          [
            "Beta"
          ]
        ]
      }
    ]
  },
  {
    "id": 62,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Safe Division Avoiding Zero-Divide (`NULLIF`)",
    "concept": "Dev POV: `total / NULLIF(count, 0)` prevents 500 Internal Server Errors when computing conversion rates on zero-traffic days.",
    "sql": "SELECT dept_id, SUM(salary) / NULLIF(COUNT(*), 0) AS avg_calc FROM Employees GROUP BY dept_id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "avg_calc"
        ],
        "resultRows": [
          [
            1,
            88500
          ],
          [
            2,
            61000
          ],
          [
            3,
            63500
          ]
        ]
      }
    ]
  },
  {
    "id": 63,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Case-Insensitive Search (`LOWER` / `ILIKE`)",
    "concept": "Dev POV: Search bars must match `'alice'`, `'Alice'`, and `'ALICE'` uniformly\u2014use `ILIKE` in Postgres or `LOWER(col)` with an expression index.",
    "sql": "SELECT id, name, email FROM Employees WHERE LOWER(name) LIKE 'a%';",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "email"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            "alice@co.io"
          ]
        ]
      }
    ]
  },
  {
    "id": 64,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Bulk Fetching to Fix N+1 Queries (`WHERE id IN (...)`)",
    "concept": "Dev POV: Never run `SELECT * FROM Orders WHERE customer_id = ?` inside a `for` loop! Batch IDs into one `IN (...)` query or `JOIN`.",
    "sql": "SELECT o.id, o.customer_id, o.amount FROM Orders o WHERE o.customer_id IN (1, 2);",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "customer_id",
          "amount"
        ],
        "resultRows": [
          [
            101,
            1,
            1200
          ],
          [
            102,
            1,
            45
          ],
          [
            103,
            2,
            1200
          ],
          [
            104,
            2,
            150
          ]
        ]
      }
    ]
  },
  {
    "id": 65,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Return Inserted/Updated Row Immediately (`RETURNING *`)",
    "concept": "Dev POV: Postgres `INSERT ... RETURNING id, created_at` saves an extra round-trip `SELECT` after creating a record.",
    "sql": "SELECT id, name, salary FROM Employees WHERE id = 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "salary"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            95000
          ]
        ]
      }
    ]
  },
  {
    "id": 66,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Multi-Tenant Data Isolation (`tenant_id` / `dept_id` Filter)",
    "concept": "Dev POV: In SaaS apps, every query MUST scope by `tenant_id` (and enforce Row-Level Security) so Customer A never sees Customer B's data.",
    "sql": "SELECT id, name, salary FROM Employees WHERE dept_id = 3;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "salary"
        ],
        "resultRows": [
          [
            3,
            "Charlie",
            72000
          ],
          [
            5,
            "Evan",
            55000
          ]
        ]
      }
    ]
  },
  {
    "id": 67,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Optimistic Locking (`WHERE id = ? AND version = ?`)",
    "concept": "Dev POV: Prevent lost updates when two users edit the same record simultaneously by checking & incrementing a `version` column.",
    "sql": "SELECT id, name, salary FROM Employees WHERE id = 2 AND salary = 82000;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "salary"
        ],
        "resultRows": [
          [
            2,
            "Bob",
            82000
          ]
        ]
      }
    ]
  },
  {
    "id": 68,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Queue / Job Worker Claim (`FOR UPDATE SKIP LOCKED`)",
    "concept": "Dev POV: Multiple background workers can safely claim pending jobs in Postgres without locking each other using `SKIP LOCKED`.",
    "sql": "SELECT id, customer_id, amount FROM Orders ORDER BY id LIMIT 2;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "customer_id",
          "amount"
        ],
        "resultRows": [
          [
            101,
            1,
            1200
          ],
          [
            102,
            1,
            45
          ]
        ]
      }
    ]
  },
  {
    "id": 69,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Find Orphaned Records (Data Integrity Audit)",
    "concept": "Dev POV: Detect broken foreign-key references or orders missing a valid product using `LEFT JOIN ... WHERE target.id IS NULL`.",
    "sql": "SELECT o.id, o.product_id FROM Orders o LEFT JOIN Products p ON o.product_id = p.id WHERE p.id IS NULL;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 0 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "product_id"
        ],
        "resultRows": []
      }
    ]
  },
  {
    "id": 70,
    "part": "Part 9: Developer Backend & API Patterns",
    "title": "Inspect Query Plan (`EXPLAIN ANALYZE`)",
    "concept": "Dev POV: Before blaming the database for slow APIs, run `EXPLAIN ANALYZE` to see if Postgres is doing a `Seq Scan` instead of an `Index Scan`.",
    "sql": "SELECT id, name FROM Employees WHERE dept_id = 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            1,
            "Alice"
          ],
          [
            2,
            "Bob"
          ]
        ]
      }
    ]
  },
  {
    "id": 71,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Top-N Per Category (`DENSE_RANK() OVER (PARTITION BY ...)`)",
    "concept": "Dev POV: Classic product/analytics query\u2014show the top 2 highest-paid employees per department or top 3 products per category.",
    "sql": "SELECT name, dept_id, salary, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk FROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "dept_id",
          "salary",
          "rnk"
        ],
        "resultRows": [
          [
            "Alice",
            1,
            95000,
            1
          ],
          [
            "Bob",
            1,
            82000,
            2
          ],
          [
            "Diana",
            2,
            61000,
            1
          ],
          [
            "Charlie",
            3,
            72000,
            1
          ],
          [
            "Evan",
            3,
            55000,
            2
          ]
        ]
      }
    ]
  },
  {
    "id": 72,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Running Total Revenue (`SUM(amount) OVER (ORDER BY ...)`) ",
    "concept": "Dev POV: Powers cumulative revenue charts in admin dashboards without looping in backend JS/Python.",
    "sql": "SELECT id, order_date, amount, SUM(amount) OVER (ORDER BY id) AS running_total FROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "order_date",
          "amount",
          "running_total"
        ],
        "resultRows": [
          [
            101,
            "2026-01-05",
            1200,
            1200
          ],
          [
            102,
            "2026-01-06",
            45,
            1245
          ],
          [
            103,
            "2026-01-10",
            1200,
            2445
          ],
          [
            104,
            "2026-02-01",
            150,
            2595
          ]
        ]
      }
    ]
  },
  {
    "id": 73,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Compare With Previous Order (`LAG()`) ",
    "concept": "Dev POV: Calculate day-over-day growth or time between user actions using `LAG(amount) OVER (ORDER BY order_date)`.",
    "sql": "SELECT id, customer_id, amount, LAG(amount, 1, 0) OVER (PARTITION BY customer_id ORDER BY id) AS prev_amt FROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "OVER (...)",
        "narrative": "Window Step: Compute rank / running value across partitions without collapsing rows.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "customer_id",
          "amount",
          "prev_amt"
        ],
        "resultRows": [
          [
            101,
            1,
            1200,
            0
          ],
          [
            102,
            1,
            45,
            1200
          ],
          [
            103,
            2,
            1200,
            0
          ],
          [
            104,
            2,
            150,
            1200
          ]
        ]
      }
    ]
  },
  {
    "id": 74,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Average Order Value (AOV) & Total Orders",
    "concept": "Dev POV: Core e-commerce KPI\u2014aggregate order count, sum, and average in one query.",
    "sql": "SELECT COUNT(*) AS total_orders, SUM(amount) AS revenue, ROUND(AVG(amount), 2) AS aov FROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "total_orders",
          "revenue",
          "aov"
        ],
        "resultRows": [
          [
            4,
            2595,
            648.75
          ]
        ]
      }
    ]
  },
  {
    "id": 75,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Repeat Customers (`HAVING COUNT(*) > 1`)",
    "concept": "Dev POV: Segment loyal repeat buyers from one-time shoppers for retention campaigns.",
    "sql": "SELECT customer_id, COUNT(*) AS order_cnt, SUM(amount) AS spend FROM Orders GROUP BY customer_id HAVING COUNT(*) > 1;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "customer_id",
          "order_cnt",
          "spend"
        ],
        "resultRows": [
          [
            1,
            2,
            1245
          ],
          [
            2,
            2,
            1350
          ]
        ]
      }
    ]
  },
  {
    "id": 76,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Customers With Zero Orders (Re-Engagement Target)",
    "concept": "Dev POV: Find signed-up users who never converted (`LEFT JOIN` + `IS NULL`) to trigger onboarding emails.",
    "sql": "SELECT c.id, c.name FROM Customers c LEFT JOIN Orders o ON c.id = o.customer_id WHERE o.id IS NULL;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            3,
            "Gamma"
          ]
        ]
      }
    ]
  },
  {
    "id": 77,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Most Popular Product by Order Count",
    "concept": "Dev POV: Rank catalog items by purchase volume for 'Trending Now' sections.",
    "sql": "SELECT p.product_name, COUNT(o.id) AS times_ordered FROM Products p LEFT JOIN Orders o ON p.id = o.product_id GROUP BY p.id, p.product_name ORDER BY times_ordered DESC;",
    "steps": [
      {
        "clause": "FROM Products",
        "narrative": "Step 1: Load rows from `Products` (3 sample rows shown).",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Products",
        "sourceCols": [
          "id",
          "product_name"
        ],
        "sourceRows": [
          [
            1,
            "Laptop"
          ],
          [
            2,
            "Mouse"
          ],
          [
            3,
            "Keyboard"
          ]
        ],
        "resultCols": [
          "product_name",
          "times_ordered"
        ],
        "resultRows": [
          [
            "Laptop",
            2
          ],
          [
            "Mouse",
            1
          ],
          [
            "Keyboard",
            1
          ]
        ]
      }
    ]
  },
  {
    "id": 78,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Monthly Revenue Breakdown (`SUBSTR` / `DATE_TRUNC`)",
    "concept": "Dev POV: Group transactions by month (`DATE_TRUNC('month', order_date)` in Postgres) for billing charts.",
    "sql": "SELECT SUBSTR(order_date, 1, 7) AS month, SUM(amount) AS monthly_rev FROM Orders GROUP BY SUBSTR(order_date, 1, 7);",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "month",
          "monthly_rev"
        ],
        "resultRows": [
          [
            "2026-01",
            2445
          ],
          [
            "2026-02",
            150
          ]
        ]
      }
    ]
  },
  {
    "id": 79,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Detect Duplicate Emails Before Adding Unique Index",
    "concept": "Dev POV: Always check for legacy duplicates before running `CREATE UNIQUE INDEX` in production migrations!",
    "sql": "SELECT email, COUNT(*) AS cnt FROM Employees GROUP BY email HAVING COUNT(*) > 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "email",
          "cnt"
        ],
        "resultRows": [
          [
            "alice@co.io",
            2
          ]
        ]
      }
    ]
  },
  {
    "id": 80,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "First Login Date Per User (Cohort Base)",
    "concept": "Dev POV: `MIN(login_date) GROUP BY user_id` establishes each user's signup/activation cohort.",
    "sql": "SELECT user_id, MIN(login_date) AS first_seen, COUNT(*) AS total_logins FROM Logins GROUP BY user_id;",
    "steps": [
      {
        "clause": "FROM Logins",
        "narrative": "Step 1: Load rows from `Logins` (4 sample rows shown).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "resultCols": [
          "user_id",
          "first_seen",
          "total_logins"
        ],
        "resultRows": [
          [
            1,
            "2026-01-01",
            3
          ],
          [
            2,
            "2026-01-05",
            1
          ]
        ]
      }
    ]
  },
  {
    "id": 81,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Department Salary Share (% of Company Payroll)",
    "concept": "Dev POV: Combine `GROUP BY` with `SUM(SUM(salary)) OVER ()` to compute percentage contribution in SQL.",
    "sql": "SELECT dept_id, SUM(salary) AS dept_total FROM Employees GROUP BY dept_id ORDER BY dept_total DESC;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "dept_total"
        ],
        "resultRows": [
          [
            1,
            177000
          ],
          [
            3,
            127000
          ],
          [
            2,
            61000
          ]
        ]
      }
    ]
  },
  {
    "id": 82,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Median / Percentile Salary Approximation",
    "concept": "Dev POV: Averages get skewed by outliers (CEO salary); percentiles (`PERCENTILE_CONT(0.5)`) give true typical values.",
    "sql": "SELECT name, salary FROM Employees ORDER BY salary LIMIT 1 OFFSET 2;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Charlie",
            72000
          ]
        ]
      }
    ]
  },
  {
    "id": 83,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "All Product Size \u00d7 Color Variants (`CROSS JOIN`)",
    "concept": "Dev POV: Generate SKU matrices automatically when seeding e-commerce inventory.",
    "sql": "SELECT s.size, c.color FROM Sizes s CROSS JOIN Colors c;",
    "steps": [
      {
        "clause": "FROM Sizes",
        "narrative": "Step 1: Load rows from `Sizes` (3 sample rows shown).",
        "sourceTable": "Sizes",
        "sourceCols": [
          "size"
        ],
        "sourceRows": [
          [
            "S"
          ],
          [
            "M"
          ],
          [
            "L"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Sizes",
        "sourceCols": [
          "size"
        ],
        "sourceRows": [
          [
            "S"
          ],
          [
            "M"
          ],
          [
            "L"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 6 row(s) with projected columns.",
        "sourceTable": "Sizes",
        "sourceCols": [
          "size"
        ],
        "sourceRows": [
          [
            "S"
          ],
          [
            "M"
          ],
          [
            "L"
          ]
        ],
        "resultCols": [
          "size",
          "color"
        ],
        "resultRows": [
          [
            "S",
            "Red"
          ],
          [
            "S",
            "Blue"
          ],
          [
            "M",
            "Red"
          ],
          [
            "M",
            "Blue"
          ],
          [
            "L",
            "Red"
          ],
          [
            "L",
            "Blue"
          ]
        ]
      }
    ]
  },
  {
    "id": 84,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Employees Earning Above Their Department Average",
    "concept": "Dev POV: Classic correlated/CTE pattern used in compensation and anomaly-detection tools.",
    "sql": "WITH AvgSal AS (SELECT dept_id, AVG(salary) AS avg_s FROM Employees GROUP BY dept_id) SELECT e.name, e.salary, a.avg_s FROM Employees e JOIN AvgSal a ON e.dept_id = a.dept_id WHERE e.salary > a.avg_s;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary",
          "avg_s"
        ],
        "resultRows": [
          [
            "Alice",
            95000,
            88500.0
          ],
          [
            "Charlie",
            72000,
            63500.0
          ]
        ]
      }
    ]
  },
  {
    "id": 85,
    "part": "Part 10: SaaS, E-Commerce & Analytics",
    "title": "Manager Hierarchy (Self Join Employee -> Manager)",
    "concept": "Dev POV: Org charts, comment reply trees, and referral chains all store `parent_id` pointing to the same table.",
    "sql": "SELECT e.name AS employee, COALESCE(m.name, 'CEO') AS manager FROM Employees e LEFT JOIN Employees m ON e.manager_id = m.id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "employee",
          "manager"
        ],
        "resultRows": [
          [
            "Alice",
            "CEO"
          ],
          [
            "Bob",
            "Alice"
          ],
          [
            "Charlie",
            "Alice"
          ],
          [
            "Diana",
            "Charlie"
          ],
          [
            "Evan",
            "Charlie"
          ]
        ]
      }
    ]
  },
  {
    "id": 86,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Composite Index Column Order (`(dept_id, salary)`)",
    "concept": "Dev POV: Put equality columns (`dept_id = 1`) FIRST and range/sort columns (`salary > 50000`) SECOND in composite indexes.",
    "sql": "SELECT name, salary FROM Employees WHERE dept_id = 1 AND salary > 80000;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name",
          "salary"
        ],
        "resultRows": [
          [
            "Alice",
            95000
          ],
          [
            "Bob",
            82000
          ]
        ]
      }
    ]
  },
  {
    "id": 87,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Partial Index for Active Rows Only",
    "concept": "Dev POV: `CREATE INDEX ... WHERE deleted_at IS NULL` keeps index size tiny and fast when 90% of rows are archived.",
    "sql": "SELECT id, name FROM Employees WHERE manager_id IS NOT NULL;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            2,
            "Bob"
          ],
          [
            3,
            "Charlie"
          ],
          [
            4,
            "Diana"
          ],
          [
            5,
            "Evan"
          ]
        ]
      }
    ]
  },
  {
    "id": 88,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Covering Index (`INCLUDE`) for Index-Only Scans",
    "concept": "Dev POV: Including frequently selected columns in the index lets Postgres answer queries without touching the heap table.",
    "sql": "SELECT dept_id, salary FROM Employees WHERE dept_id = 1;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "salary"
        ],
        "resultRows": [
          [
            1,
            95000
          ],
          [
            1,
            82000
          ]
        ]
      }
    ]
  },
  {
    "id": 89,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "`CHECK` Constraints for Domain Validation",
    "concept": "Dev POV: Enforce `CHECK (amount > 0)` at the DB level so no buggy script or microservice can ever insert negative prices.",
    "sql": "SELECT id, amount FROM Orders WHERE amount > 0;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "amount"
        ],
        "resultRows": [
          [
            101,
            1200
          ],
          [
            102,
            45
          ],
          [
            103,
            1200
          ],
          [
            104,
            150
          ]
        ]
      }
    ]
  },
  {
    "id": 90,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "`UNIQUE` Composite Constraint (One Like Per User Per Post)",
    "concept": "Dev POV: Prevent double-likes or duplicate memberships via `UNIQUE(user_id, post_id)` rather than race-prone app checks.",
    "sql": "SELECT DISTINCT customer_id, product_id FROM Orders;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "customer_id",
          "product_id"
        ],
        "resultRows": [
          [
            1,
            1
          ],
          [
            1,
            2
          ],
          [
            2,
            1
          ],
          [
            2,
            3
          ]
        ]
      }
    ]
  },
  {
    "id": 91,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "`ON DELETE CASCADE` vs `ON DELETE RESTRICT`",
    "concept": "Dev POV: Use `CASCADE` for owned child items (post -> comments), and `RESTRICT` for financial records (customer -> invoices).",
    "sql": "SELECT o.id, c.name FROM Orders o JOIN Customers c ON o.customer_id = c.id;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            101,
            "Acme"
          ],
          [
            102,
            "Acme"
          ],
          [
            103,
            "Beta"
          ],
          [
            104,
            "Beta"
          ]
        ]
      }
    ]
  },
  {
    "id": 92,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "`TIMESTAMPTZ` vs `TIMESTAMP` (Always Store UTC!)",
    "concept": "Dev POV: Always use `TIMESTAMPTZ` in Postgres so timestamps convert accurately across user timezones.",
    "sql": "SELECT id, order_date FROM Orders ORDER BY order_date DESC;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "order_date"
        ],
        "resultRows": [
          [
            104,
            "2026-02-01"
          ],
          [
            103,
            "2026-01-10"
          ],
          [
            102,
            "2026-01-06"
          ],
          [
            101,
            "2026-01-05"
          ]
        ]
      }
    ]
  },
  {
    "id": 93,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "UUID vs Auto-Increment `BIGINT` Primary Keys",
    "concept": "Dev POV: `BIGINT` is compact and fast for B-Trees; `UUIDv7` (time-ordered) prevents ID enumeration in public URLs without index fragmentation.",
    "sql": "SELECT id, name FROM Customers ORDER BY id;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ]
      }
    ]
  },
  {
    "id": 94,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Many-to-Many Junction Table (`Orders` / `Tags`)",
    "concept": "Dev POV: Model N:M relationships (`Users <-> Roles`, `Posts <-> Tags`) with a middle table holding two foreign keys.",
    "sql": "SELECT c.name, p.product_name FROM Orders o JOIN Customers c ON o.customer_id = c.id JOIN Products p ON o.product_id = p.id;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 4 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "name",
          "product_name"
        ],
        "resultRows": [
          [
            "Acme",
            "Laptop"
          ],
          [
            "Acme",
            "Mouse"
          ],
          [
            "Beta",
            "Laptop"
          ],
          [
            "Beta",
            "Keyboard"
          ]
        ]
      }
    ]
  },
  {
    "id": 95,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Materialized Views for Heavy Dashboard Reports",
    "concept": "Dev POV: Cache expensive multi-table aggregations in a Materialized View and refresh periodically instead of recomputing on every page load.",
    "sql": "SELECT dept_id, COUNT(*) AS headcount, SUM(salary) AS total_pay FROM Employees GROUP BY dept_id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "headcount",
          "total_pay"
        ],
        "resultRows": [
          [
            1,
            2,
            177000
          ],
          [
            2,
            1,
            61000
          ],
          [
            3,
            2,
            127000
          ]
        ]
      }
    ]
  },
  {
    "id": 96,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Database Views to Simplify Complex Joins",
    "concept": "Dev POV: Create a `VIEW` for clean read-only projections (e.g. hiding `password_hash` or joining `Employees + Departments`).",
    "sql": "SELECT e.id, e.name, d.dept_name FROM Employees e JOIN Departments d ON e.dept_id = d.id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "JOIN",
        "narrative": "Step 2: Match rows side-by-side with the joined table on the `ON` key.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "dept_name"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            "Engineering"
          ],
          [
            2,
            "Bob",
            "Engineering"
          ],
          [
            3,
            "Charlie",
            "Product"
          ],
          [
            4,
            "Diana",
            "Sales"
          ],
          [
            5,
            "Evan",
            "Product"
          ]
        ]
      }
    ]
  },
  {
    "id": 97,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Avoiding `SELECT *` in Production APIs",
    "concept": "Dev POV: Explicit columns reduce network payload, enable index-only scans, and prevent breaking changes when new columns are added.",
    "sql": "SELECT id, name, email FROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 5 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "email"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            "alice@co.io"
          ],
          [
            2,
            "Bob",
            "bob@co.io"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io"
          ],
          [
            4,
            "Diana",
            "diana@co.io"
          ],
          [
            5,
            "Evan",
            "alice@co.io"
          ]
        ]
      }
    ]
  },
  {
    "id": 98,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Fixing Leading Wildcard `LIKE '%foo'` Slow Scans",
    "concept": "Dev POV: `LIKE '%foo'` cannot use a standard B-Tree index; use `pg_trgm` GIN index or Full-Text Search (`tsvector`) for substring search.",
    "sql": "SELECT id, name FROM Employees WHERE name LIKE 'A%';",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            1,
            "Alice"
          ]
        ]
      }
    ]
  },
  {
    "id": 99,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Zero-Downtime Migrations (Expand-Contract Pattern)",
    "concept": "Dev POV: Never rename a column in place while old app servers are running\u2014add new column, backfill, switch code, then drop old column.",
    "sql": "SELECT id, name, email FROM Employees LIMIT 3;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "id",
          "name",
          "email"
        ],
        "resultRows": [
          [
            1,
            "Alice",
            "alice@co.io"
          ],
          [
            2,
            "Bob",
            "bob@co.io"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io"
          ]
        ]
      }
    ]
  },
  {
    "id": 100,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Row-Level Security (RLS) in Supabase / Postgres",
    "concept": "Dev POV: RLS attaches `auth.uid() = user_id` policies directly on the table so even direct client queries can't leak other users' rows.",
    "sql": "SELECT id, name FROM Customers WHERE id = 1;",
    "steps": [
      {
        "clause": "FROM Customers",
        "narrative": "Step 1: Load rows from `Customers` (3 sample rows shown).",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Customers",
        "sourceCols": [
          "id",
          "name"
        ],
        "sourceRows": [
          [
            1,
            "Acme"
          ],
          [
            2,
            "Beta"
          ],
          [
            3,
            "Gamma"
          ]
        ],
        "resultCols": [
          "id",
          "name"
        ],
        "resultRows": [
          [
            1,
            "Acme"
          ]
        ]
      }
    ]
  },
  {
    "id": 101,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Connection Pooling (PgBouncer / Supavisor)",
    "concept": "Dev POV: Serverless functions (Vercel/Lambda) open many short-lived connections\u2014use a connection pooler so Postgres doesn't hit `max_connections`.",
    "sql": "SELECT COUNT(*) AS active_employees FROM Employees;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 1 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "active_employees"
        ],
        "resultRows": [
          [
            5
          ]
        ]
      }
    ]
  },
  {
    "id": 102,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Read Replicas for Heavy Read Traffic",
    "concept": "Dev POV: Route writes (`INSERT`/`UPDATE`) to the Primary DB and heavy analytics/list queries to Read Replicas.",
    "sql": "SELECT dept_id, AVG(salary) AS avg_sal FROM Employees GROUP BY dept_id;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "GROUP BY",
        "narrative": "Step 4: Group matching rows into buckets and compute aggregates (`COUNT`, `SUM`, `AVG`).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "dept_id",
          "avg_sal"
        ],
        "resultRows": [
          [
            1,
            88500.0
          ],
          [
            2,
            61000.0
          ],
          [
            3,
            63500.0
          ]
        ]
      }
    ]
  },
  {
    "id": 103,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Table Partitioning for Billion-Row Logs",
    "concept": "Dev POV: Partition `logs` or `events` by month (`RANGE (created_at)`) so dropping old logs is an instant `DROP PARTITION`.",
    "sql": "SELECT user_id, login_date FROM Logins WHERE login_date >= '2026-01-02';",
    "steps": [
      {
        "clause": "FROM Logins",
        "narrative": "Step 1: Load rows from `Logins` (4 sample rows shown).",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Logins",
        "sourceCols": [
          "user_id",
          "login_date"
        ],
        "sourceRows": [
          [
            1,
            "2026-01-01"
          ],
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ],
        "resultCols": [
          "user_id",
          "login_date"
        ],
        "resultRows": [
          [
            1,
            "2026-01-02"
          ],
          [
            1,
            "2026-01-03"
          ],
          [
            2,
            "2026-01-05"
          ]
        ]
      }
    ]
  },
  {
    "id": 104,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Why `UNION ALL` Beats `UNION` by Default",
    "concept": "Dev POV: `UNION` runs an expensive deduplication sort across both sets; use `UNION ALL` whenever rows are already disjoint.",
    "sql": "SELECT name FROM Employees WHERE dept_id = 1 UNION ALL SELECT name FROM Employees WHERE dept_id = 2;",
    "steps": [
      {
        "clause": "FROM Employees",
        "narrative": "Step 1: Load rows from `Employees` (5 sample rows shown).",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 3 row(s) with projected columns.",
        "sourceTable": "Employees",
        "sourceCols": [
          "id",
          "name",
          "email",
          "dept_id",
          "salary",
          "manager_id",
          "hire_date"
        ],
        "sourceRows": [
          [
            1,
            "Alice",
            "alice@co.io",
            1,
            95000,
            "",
            "2022-01-10"
          ],
          [
            2,
            "Bob",
            "bob@co.io",
            1,
            82000,
            1,
            "2022-05-15"
          ],
          [
            3,
            "Charlie",
            "charlie@co.io",
            3,
            72000,
            1,
            "2023-02-01"
          ],
          [
            4,
            "Diana",
            "diana@co.io",
            2,
            61000,
            3,
            "2023-07-20"
          ],
          [
            5,
            "Evan",
            "alice@co.io",
            3,
            55000,
            3,
            "2024-01-05"
          ]
        ],
        "resultCols": [
          "name"
        ],
        "resultRows": [
          [
            "Alice"
          ],
          [
            "Bob"
          ],
          [
            "Diana"
          ]
        ]
      }
    ]
  },
  {
    "id": 105,
    "part": "Part 11: Schema Design, Indexes & Production",
    "title": "Atomic Transactions (`BEGIN ... COMMIT / ROLLBACK`)",
    "concept": "Dev POV: Wrap multi-step money transfers or order+inventory updates in one transaction so partial failures never corrupt state.",
    "sql": "SELECT id, amount FROM Orders WHERE customer_id = 1;",
    "steps": [
      {
        "clause": "FROM Orders",
        "narrative": "Step 1: Load rows from `Orders` (4 sample rows shown).",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "clause": "WHERE",
        "narrative": "Step 3: Filter out rows that do not satisfy the `WHERE` condition.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "highlightRows": [
          0,
          2
        ]
      },
      {
        "clause": "SELECT (Result)",
        "narrative": "Final Result: Returns 2 row(s) with projected columns.",
        "sourceTable": "Orders",
        "sourceCols": [
          "id",
          "customer_id",
          "product_id",
          "order_date",
          "amount"
        ],
        "sourceRows": [
          [
            101,
            1,
            1,
            "2026-01-05",
            1200
          ],
          [
            102,
            1,
            2,
            "2026-01-06",
            45
          ],
          [
            103,
            2,
            1,
            "2026-01-10",
            1200
          ],
          [
            104,
            2,
            3,
            "2026-02-01",
            150
          ]
        ],
        "resultCols": [
          "id",
          "amount"
        ],
        "resultRows": [
          [
            101,
            1200
          ],
          [
            102,
            45
          ]
        ]
      }
    ]
  }
];
