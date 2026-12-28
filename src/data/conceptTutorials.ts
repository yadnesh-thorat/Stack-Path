export interface ConceptExample {
  title: string;
  code: string;
  output: string;
  explanation: string;
}

export interface ConceptTutorial {
  deepTheory: string[];
  examples: ConceptExample[];
}

export const CONCEPT_TUTORIALS: Record<string, ConceptTutorial> = {
  'py-1': {
    deepTheory: [
      'In Python, variables do not have fixed types — they are **labels (references)** pointing to typed objects in memory (`int`, `float`, `str`, `bool`, `NoneType`).',
      'Unlike C or Java where `int` is 32 bits, Python `int` objects grow dynamically to hold arbitrarily large integers without overflow. `float` uses 64-bit IEEE-754 double precision.',
    ],
    examples: [
      {
        title: 'Inspecting Types & Dynamic Rebinding',
        code: 'x = 10          # int\nprint(type(x).__name__)\nx = 3.5         # rebound to float\nprint(type(x).__name__)',
        output: 'int\nfloat',
        explanation: 'Reassigning `x` simply moves the label to a new object in memory.',
      },
      {
        title: 'True Division (/) vs Floor Division (//)',
        code: 'print(7 / 2)    # float division\nprint(7 // 2)   # floor division\nprint(-7 // 2)  # floors toward -inf',
        output: '3.5\n3\n-4',
        explanation: '`/` always produces a `float`; `//` rounds down toward negative infinity.',
      },
    ],
  },
  'py-2': {
    deepTheory: [
      'A Python `str` is an **immutable sequence of Unicode characters**. Every character has both a positive index (`0` to `n-1` from the left) and a negative index (`-1` to `-n` from the right).',
      'Slicing `s[start:stop:step]` returns a brand-new substring starting at `start` (inclusive) up to `stop` (exclusive). Because strings cannot be modified in place, building strings inside loops should use `list.append()` + `"".join(parts)` for `O(n)` time instead of `+=` (`O(n^2)`).',
    ],
    examples: [
      {
        title: 'Positive & Negative Indexing + Slicing',
        code: 's = "LayerUp"\nprint(s[0], s[-1])     # first & last\nprint(s[0:5])          # index 0..4\nprint(s[::-1])         # reverse string',
        output: 'L p\nLayer\npUreyaL',
        explanation: 'Omitting `start` and `stop` with `step = -1` reverses the entire string in one slice.',
      },
      {
        title: 'Essential String Methods & Joining',
        code: 'words = "  hello world  ".strip().split()\nprint(words)\nprint("-".join(words))',
        output: "['hello', 'world']\nhello-world",
        explanation: '`.strip()` trims outer whitespace, `.split()` breaks into words, and `.join()` reassembles in `O(n)`.',
      },
    ],
  },
  'py-3': {
    deepTheory: [
      'Python uses **truthiness** in `if` and `while` conditions: empty containers (`""`, `[]`, `{}`, `set()`), `0`, `0.0`, `False`, and `None` are falsy; everything else is truthy.',
      'For loops iterate directly over any iterable (`list`, `str`, `dict`, `range`). Combine `enumerate()` for `(index, value)` pairs and `zip()` to walk two sequences in parallel.',
    ],
    examples: [
      {
        title: 'enumerate() & zip() in Practice',
        code: 'names = ["Ana", "Bob"]\nscores = [92, 85]\nfor i, (n, s) in enumerate(zip(names, scores), 1):\n    print(f"{i}. {n} -> {s}")',
        output: '1. Ana -> 92\n2. Bob -> 85',
        explanation: '`enumerate(..., 1)` starts counting at 1 while `zip` pairs corresponding items.',
      },
    ],
  },
  'py-4': {
    deepTheory: [
      'A `list` is a **dynamic array** backed by contiguous pointers in memory, giving `O(1)` random access (`arr[i]`) and `O(1)` amortized `append()` / `pop()` at the end. Inserting or deleting at index `0` shifts all elements (`O(n)`).',
      'A `tuple` `(a, b)` is immutable: once created, its size and elements cannot change. Tuples are hashable (when their elements are immutable) and can be used as dictionary keys or returned from functions for unpacking.',
    ],
    examples: [
      {
        title: 'In-Place Two-Pointer Swap & Slicing',
        code: 'nums = [10, 20, 30, 40]\nnums[0], nums[-1] = nums[-1], nums[0]\nprint(nums)\nprint("Middle:", nums[1:3])',
        output: '[40, 20, 30, 10]\nMiddle: [20, 30]',
        explanation: 'Tuple unpacking swaps elements in place without a temporary variable.',
      },
    ],
  },
  'py-5': {
    deepTheory: [
      'Both `dict` and `set` use **hash tables** internally. Python computes `hash(key)` to jump straight to the memory slot in `O(1)` average time (and preserves insertion order since Python 3.7+).',
      'Because buckets depend on a key\'s hash not changing, keys in `dict` and elements in `set` must be **immutable/hashable** (`int`, `str`, `tuple`), never mutable `list` or `dict`.',
    ],
    examples: [
      {
        title: 'Safe Frequency Counting & Set Math',
        code: 'freq = {}\nfor ch in "abca":\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq, "| common:", {1, 2, 3} & {2, 3, 4})',
        output: "{'a': 2, 'b': 1, 'c': 1} | common: {2, 3}",
        explanation: '`.get(ch, 0)` avoids `KeyError` on first sight; `&` computes set intersection.',
      },
    ],
  },
  'py-14': {
    deepTheory: [
      'Every value in Python belongs to a class at runtime: `int` (whole numbers), `float` (decimals), `str` (text), `bool` (`True`/`False`), and `NoneType` (`None`).',
      'Explicit casting functions (`int()`, `float()`, `str()`, `bool()`) convert between compatible types. Note that `int(3.9)` truncates decimals toward zero (`3`), while `int("3.9")` raises `ValueError` unless parsed as `float` first.',
    ],
    examples: [
      {
        title: 'Safe Type Conversions',
        code: 'raw = "3.9"\nf = float(raw)\ni = int(f)\nprint(f, i, str(i) + "px", bool(0))',
        output: '3.9 3 3px False',
        explanation: 'Convert decimal strings with `float()` first before truncating with `int()`.',
      },
    ],
  },
  'java-1': {
    deepTheory: [
      'Java is **statically typed**: every variable declares its type at compile time. Primitives (`int`, `long`, `double`, `boolean`, `char`) store raw values directly in memory with zero object overhead.',
      'Use `int` (32-bit, up to ~2.14 billion) for normal counts and indices, and `long` (64-bit) whenever sums or products could overflow `int`.',
    ],
    examples: [
      {
        title: 'Preventing Integer Overflow & Truncation',
        code: 'int a = 1_000_000_000, b = 2_000_000_000;\nlong safeSum = (long) a + b;\ndouble ratio = (double) 7 / 2;\nSystem.out.println(safeSum + " | " + ratio);',
        output: '3000000000 | 3.5',
        explanation: 'Cast to `long` or `double` before the arithmetic runs so Java promotes the expression.',
      },
    ],
  },
  'java-2': {
    deepTheory: [
      'Java `String` objects are **immutable** and stored in the String Pool when created as literals (`"abc"`). Comparing two `String` contents must always use `.equals()`, because `==` compares object memory addresses.',
      'For building strings dynamically in loops (e.g., palindrome filtering or serialization), use `StringBuilder` to mutate an internal char buffer in `O(n)` total time.',
    ],
    examples: [
      {
        title: 'StringBuilder Reverse & .equals()',
        code: 'String s1 = new String("java");\nString s2 = "java";\nSystem.out.println(s1 == s2);      // false (different refs)\nSystem.out.println(s1.equals(s2)); // true (same content)',
        output: 'false\ntrue',
        explanation: 'Always use `.equals()` for content equality on `String` and wrapper types.',
      },
    ],
  },
  'java-3': {
    deepTheory: [
      'Java arrays (`int[] nums = new int[n]`) are fixed-size contiguous blocks in memory with `O(1)` index access. `Arrays.sort(nums)` uses Dual-Pivot Quicksort for primitives (`O(n log n)` average) and TimSort for objects.',
      'Unlike `List.size()` or `String.length()`, arrays use the `.length` field without parentheses.',
    ],
    examples: [
      {
        title: 'Sorting & Searching with Arrays',
        code: 'int[] nums = {5, 1, 4, 2};\nArrays.sort(nums);\nint idx = Arrays.binarySearch(nums, 4);\nSystem.out.println(Arrays.toString(nums) + " | idx=" + idx);',
        output: '[1, 2, 4, 5] | idx=2',
        explanation: '`Arrays.binarySearch` requires the array to be sorted first.',
      },
    ],
  },
  'java-4': {
    deepTheory: [
      '`ArrayList<E>` is a resizable array (`O(1)` amortized `add`, `O(1)` `get`), while `HashMap<K, V>` and `HashSet<E>` use hash buckets for `O(1)` average lookup, insertion, and deletion.',
      'Java Collections require object types (`Integer`, `String`), not primitives (`int`). Use `getOrDefault` and `computeIfAbsent` to keep frequency-map and graph-adjacency code concise.',
    ],
    examples: [
      {
        title: 'Frequency Map with getOrDefault',
        code: 'Map<Character, Integer> freq = new HashMap<>();\nfor (char c : "abca".toCharArray()) {\n    freq.put(c, freq.getOrDefault(c, 0) + 1);\n}\nSystem.out.println(freq);',
        output: '{a=2, b=1, c=1}',
        explanation: '`getOrDefault(c, 0)` avoids null checks on the first occurrence of a key.',
      },
    ],
  },
  'java-5': {
    deepTheory: [
      '`ArrayDeque<E>` is a resizable circular-array deque offering `O(1)` `push`/`pop` (stack) and `offer`/`poll` (FIFO queue) — faster than the legacy synchronized `Stack` class.',
      '`PriorityQueue<E>` is a binary min-heap (`O(log n)` `offer`/`poll`, `O(1)` `peek`). Pass `Collections.reverseOrder()` or a custom lambda `(a, b) -> b - a` for a max-heap.',
    ],
    examples: [
      {
        title: 'Min-Heap & Max-Heap in Java',
        code: 'PriorityQueue<Integer> maxH = new PriorityQueue<>(Collections.reverseOrder());\nmaxH.offer(3); maxH.offer(10); maxH.offer(5);\nSystem.out.println("Max: " + maxH.poll());',
        output: 'Max: 10',
        explanation: 'Passing `Collections.reverseOrder()` flips the default min-heap into a max-heap.',
      },
    ],
  },
  'java-10': {
    deepTheory: [
      'Java separates primitive types (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) from object references. Widening (`int -> long -> double`) happens implicitly without data loss; narrowing (`double -> int`) requires an explicit cast `(int)` and truncates decimals.',
      'Always be careful with `int / int`: `7 / 2` evaluates to `3` in integer arithmetic before any assignment to `double`.',
    ],
    examples: [
      {
        title: 'Widening vs Narrowing Cast',
        code: 'int n = 7;\ndouble d = (double) n / 2; // 3.5\nint truncated = (int) 9.99; // 9\nSystem.out.println(d + " | " + truncated);',
        output: '3.5 | 9',
        explanation: 'Casting `n` to `double` first ensures floating-point division.',
      },
    ],
  },
  'java-11': {
    deepTheory: [
      'Java provides `for`, `while`, `do-while`, and enhanced `for (Type item : collection)` loops, along with modern arrow `switch` expressions (`case 1 -> "One";`) that eliminate accidental fall-through.',
      'Bitwise operators (`&`, `|`, `^`, `<<`, `>>`, `>>>`) work directly on `int` and `long` bits for fast bit-masking and overflow-safe midpoints.',
    ],
    examples: [
      {
        title: 'Modern Switch Expression & Enhanced Loop',
        code: 'int[] arr = {1, 2, 3};\nint sum = 0;\nfor (int x : arr) sum += x;\nString tag = switch (sum) { case 6 -> "Exact 6"; default -> "Other"; };\nSystem.out.println(tag);',
        output: 'Exact 6',
        explanation: 'Arrow `switch` expressions return a value directly without `break`.',
      },
    ],
  },
  'java-12': {
    deepTheory: [
      'Use `String.format` or `"%.2f".formatted(val)` for clean numeric formatting, `Scanner` for reading standard input tokens, and `try / catch / finally` to handle checked and unchecked exceptions gracefully.',
      'The `finally` block always executes (for closing streams or releasing locks), even if an exception is thrown or caught.',
    ],
    examples: [
      {
        title: 'Safe Parsing with try-catch-finally',
        code: 'try {\n    int val = Integer.parseInt("42");\n    System.out.println("Parsed: " + val);\n} catch (NumberFormatException e) {\n    System.out.println("Bad number");\n} finally {\n    System.out.println("Done");\n}',
        output: 'Parsed: 42\nDone',
        explanation: '`finally` runs regardless of whether `parseInt` succeeds or throws.',
      },
    ],
  },
  'java-13': {
    deepTheory: [
      'A Java `class` defines state (fields) and behavior (methods). Constructors share the class name with no return type and initialize new objects via `new ClassName(...)`.',
      'Inside constructors and methods, `this` refers to the current object instance, resolving shadowing between parameter names and field names.',
    ],
    examples: [
      {
        title: 'Constructor Overloading with this()',
        code: 'class Box {\n    int w, h;\n    Box() { this(1, 1); }\n    Box(int w, int h) { this.w = w; this.h = h; }\n}\nBox b = new Box(3, 4);\nSystem.out.println(b.w * b.h);',
        output: '12',
        explanation: '`this(1, 1)` delegates from the no-arg constructor to the 2-arg constructor.',
      },
    ],
  },
  'java-14': {
    deepTheory: [
      'Access modifiers (`private`, package-private, `protected`, `public`) enforce encapsulation by hiding internal fields (`private`) behind validated getters/setters.',
      'The `static` keyword attaches a field or method to the class itself rather than individual objects — ideal for constants (`public static final`) and utility methods.',
    ],
    examples: [
      {
        title: 'Encapsulation + Static Counter',
        code: 'class Counter {\n    static int total = 0;\n    private int id;\n    Counter() { this.id = ++total; }\n    public int getId() { return id; }\n}\nCounter c1 = new Counter(), c2 = new Counter();\nSystem.out.println(c1.getId() + ", " + c2.getId());',
        output: '1, 2',
        explanation: '`total` is shared across all `Counter` instances because it is `static`.',
      },
    ],
  },
  'java-15': {
    deepTheory: [
      'Inheritance (`class Child extends Parent`) lets subclasses reuse parent fields/methods and specialize behavior with `@Override` (runtime polymorphism / dynamic dispatch).',
      'Use `super(...)` as the first line of a subclass constructor to initialize the parent class state, and `abstract class` when a base type should not be instantiated directly.',
    ],
    examples: [
      {
        title: 'Runtime Polymorphism with @Override',
        code: 'class Animal { String speak() { return "..."; } }\nclass Dog extends Animal {\n    @Override String speak() { return "Woof!"; }\n}\nAnimal a = new Dog();\nSystem.out.println(a.speak());',
        output: 'Woof!',
        explanation: 'Even though the reference type is `Animal`, JVM dispatches `Dog.speak()` at runtime.',
      },
    ],
  },
  'java-16': {
    deepTheory: [
      'Interfaces define pure capability contracts (a class can `implements` multiple interfaces, whereas it can `extends` only one class). `enum` defines type-safe constant sets with fields and methods.',
      'Modern Java (`java.time.LocalDate`, `LocalDateTime`) provides immutable date/time APIs, and `Pattern`/`Matcher` (or `String.matches`) handles regular expressions.',
    ],
    examples: [
      {
        title: 'Implementing Multiple Interfaces',
        code: 'interface Printable { void print(); }\nclass Report implements Printable {\n    public void print() { System.out.println("Report OK"); }\n}\nnew Report().print();',
        output: 'Report OK',
        explanation: 'Interfaces decouple what a class can do from its inheritance hierarchy.',
      },
    ],
  },
  'java-17': {
    deepTheory: [
      'Wrapper classes (`Integer`, `Double`, `Boolean`) wrap primitives as objects so they work with generics (`List<Integer>`, `Map<String, Integer>`). Java automatically converts between primitives and wrappers (autoboxing / unboxing).',
      'Watch out for `NullPointerException` when unboxing a `null` wrapper, and avoid wrapper objects for loop accumulators to prevent unnecessary heap allocations.',
    ],
    examples: [
      {
        title: 'Autoboxing & Safe Parsing',
        code: 'Integer boxed = 42;       // autoboxing\nint unboxed = boxed;      // unboxing\nint parsed = Integer.parseInt("108");\nSystem.out.println(unboxed + parsed);',
        output: '150',
        explanation: 'Use `Integer.parseInt` for primitive `int` and `Integer.valueOf` for `Integer` objects.',
      },
    ],
  },
  'sql-1': {
    deepTheory: [
      'SQL is **declarative**: you describe *what* columns and rows you want, and the database query planner decides *how* to fetch them. However, SQL evaluates clauses in a strict logical order: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.',
      'Every column has a strict schema type (`INT`, `DECIMAL(p, s)` for exact currency, `VARCHAR(n)` for text, `DATE`/`TIMESTAMP`, `BOOLEAN`), and missing values are represented by `NULL` (checked via `IS NULL`, never `= NULL`).',
    ],
    examples: [
      {
        title: 'Filtering, NULL Handling & Sorting',
        code: 'SELECT name, COALESCE(bonus, 0) AS bonus\nFROM employees\nWHERE department = \'Engineering\' AND salary >= 90000\nORDER BY salary DESC;',
        output: 'Engineering rows sorted highest salary first, NULL bonus -> 0',
        explanation: '`COALESCE(bonus, 0)` cleanly replaces `NULL` with `0` in query output.',
      },
    ],
  },
  'sql-2': {
    deepTheory: [
      '`GROUP BY` collapses rows sharing the same key into buckets so aggregate functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) return one summary row per group. You can also group by **multiple columns** (e.g. `GROUP BY department, city`).',
      'Know the three `COUNT` variants: `COUNT(*)` counts **every row** including `NULL`s; `COUNT(col)` counts only non-`NULL` values; `COUNT(DISTINCT col)` counts unique non-`NULL` values. `AVG(col)` also ignores `NULL`s (`SUM / non-NULL COUNT`).',
    ],
    examples: [
      {
        title: 'WHERE + GROUP BY + HAVING Together',
        code: 'SELECT department, COUNT(*) AS emp_cnt, AVG(salary) AS avg_sal\nFROM Employees\nWHERE salary > 40000\nGROUP BY department\nHAVING COUNT(*) >= 2\nORDER BY avg_sal DESC;',
        output: 'IT | 2 | 70000\nFinance | 2 | 70000\nSales | 3 | 55000',
        explanation: '`WHERE` removes low earners first; `GROUP BY` creates department buckets; `HAVING` removes departments with fewer than 2 qualifying employees.',
      },
      {
        title: 'COUNT(*) vs COUNT(col)',
        code: 'SELECT COUNT(*) AS all_rows, COUNT(manager_id) AS has_manager\nFROM Employees;',
        output: 'all_rows=5 | has_manager=4',
        explanation: 'The CEO has `manager_id = NULL`, so `COUNT(manager_id)` skips that row while `COUNT(*)` counts it.',
      },
    ],
  },
  'sql-3': {
    deepTheory: [
      'Relational databases split data across tables to prevent duplication. `JOIN` stitches tables back together side-by-side on a matching key (`ON e.dept_id = d.id`).',
      '`INNER JOIN` returns only matched rows; `LEFT JOIN` keeps every left row (padding unmatched right columns with `NULL`); `SELF JOIN` joins a table to itself using two aliases (like `e` and `m` for employees and managers).',
    ],
    examples: [
      {
        title: 'Anti-Join: Finding Unmatched Rows',
        code: 'SELECT d.dept_name\nFROM Departments d\nLEFT JOIN Employees e ON d.id = e.dept_id\nWHERE e.id IS NULL;',
        output: 'Design',
        explanation: 'Keeping all departments on the left and checking `WHERE e.id IS NULL` cleanly returns departments with zero employees.',
      },
      {
        title: 'Self Join: Employee -> Manager',
        code: 'SELECT e.name AS employee, m.name AS manager\nFROM Employees e\nLEFT JOIN Employees m ON e.manager_id = m.id;',
        output: 'Alice | NULL\nBob   | Alice',
        explanation: 'Using `LEFT JOIN` ensures the top-level manager (`manager_id IS NULL`) is still included.',
      },
    ],
  },
  'sql-4': {
    deepTheory: [
      'A **CTE (`WITH name AS (...)`)** defines a named temporary result at the top of a query so multi-step transformations read top-to-bottom instead of inside-out nested subqueries.',
      'For checking existence, **`EXISTS`** short-circuits on the first match and safely avoids the `NOT IN` + `NULL` trap (where a single `NULL` in a `NOT IN` subquery causes the whole query to return 0 rows).',
    ],
    examples: [
      {
        title: 'Safe Exclusion with NOT EXISTS',
        code: 'SELECT c.name\nFROM Customers c\nWHERE NOT EXISTS (\n    SELECT 1 FROM Orders o WHERE o.customer_id = c.id\n);',
        output: 'Gamma',
        explanation: '`NOT EXISTS` handles `NULL` foreign keys safely and stops scanning as soon as one order matches.',
      },
    ],
  },
  'sql-5': {
    deepTheory: [
      'Unlike `GROUP BY` (which collapses rows), **window functions (`OVER (...)`)** compute rankings, running sums, or neighbor values while preserving every original row.',
      'For ties like `[80000, 80000, 60000]`: `ROW_NUMBER()` gives `1, 2, 3`, `RANK()` gives `1, 1, 3` (skips 2), and `DENSE_RANK()` gives `1, 1, 2` (no gaps — ideal for Nth highest salary).',
    ],
    examples: [
      {
        title: 'Top-2 Per Department Using CTE + DENSE_RANK',
        code: 'WITH Ranked AS (\n    SELECT name, dept_id, salary,\n           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS drnk\n    FROM Employees\n)\nSELECT name, dept_id, salary\nFROM Ranked\nWHERE drnk <= 2;',
        output: 'Top 2 earners in each department (ties included)',
        explanation: 'Wrap window functions in a CTE because `WHERE` runs before window functions are computed.',
      },
    ],
  },
  'sql-6': {
    deepTheory: [
      '`WHERE` supports expressive predicates: `BETWEEN a AND b` (inclusive on both ends), `IN (...)` (cleaner than chained `OR`s), and `LIKE` (`%` matches any sequence, `_` matches exactly one character).',
      'Always be careful with `NULL`: SQL uses **three-valued logic** (`TRUE`, `FALSE`, `UNKNOWN`). Comparing `col = NULL` or `col != NULL` always yields `UNKNOWN`, so rows are dropped — use `IS NULL` / `IS NOT NULL`.',
    ],
    examples: [
      {
        title: 'Pattern Matching & Operator Precedence',
        code: 'SELECT name, salary\nFROM Employees\nWHERE (dept_id = 1 OR dept_id = 3)\n  AND name LIKE \'_o%\';',
        output: 'Bob | 82000',
        explanation: 'Parentheses force `OR` to evaluate before `AND`. `\'_o%\'` matches any name whose 2nd letter is `o`.',
      },
    ],
  },
  'sql-7': {
    deepTheory: [
      'The single most tested SQL interview rule is **logical execution order**: `FROM`/`JOIN` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.',
      'Because `WHERE` runs *before* `GROUP BY`, it filters individual rows and directly affects which rows enter `COUNT()`, `SUM()`, and `AVG()`. `HAVING` runs *after* `GROUP BY` and filters the resulting groups.',
    ],
    examples: [
      {
        title: 'Full Pipeline Execution Query',
        code: 'SELECT department, COUNT(*) AS cnt, AVG(salary) AS avg_sal\nFROM Employees\nWHERE salary > 40000\nGROUP BY department\nHAVING AVG(salary) > 50000\nORDER BY avg_sal DESC\nLIMIT 3;',
        output: 'IT | 2 | 70000\nFinance | 2 | 70000\nSales | 3 | 55000',
        explanation: 'Step order: read table -> filter salary -> group by dept -> filter avg -> select cols -> sort -> keep top 3.',
      },
    ],
  },
  'sql-8': {
    deepTheory: [
      '`CASE WHEN` lets you categorize rows or compute conditional aggregates (`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`) in a single table scan instead of firing multiple queries.',
      'Set operators stack results vertically (must share column count and compatible types). Prefer **`UNION ALL`** over `UNION` whenever duplicates are acceptable because it skips the expensive deduplication sort/hash.',
    ],
    examples: [
      {
        title: 'Conditional Aggregation (Single Scan)',
        code: 'SELECT\n    department,\n    SUM(CASE WHEN salary >= 60000 THEN 1 ELSE 0 END) AS high_pay,\n    SUM(CASE WHEN salary < 60000 THEN 1 ELSE 0 END) AS std_pay\nFROM Employees\nGROUP BY department;',
        output: 'IT | 2 | 1\nHR | 0 | 2',
        explanation: 'Counts two different salary tiers in one pass over the table.',
      },
    ],
  },
  'sql-9': {
    deepTheory: [
      '`LAG(col, 1)` and `LEAD(col, 1)` look backward or forward inside a partition ordered by `ORDER BY`, eliminating slow self-joins for month-over-month or day-over-day comparisons.',
      'For running totals and moving averages, explicitly write `ROWS BETWEEN ...` (e.g. `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`) so tied dates are accumulated row-by-row rather than lumped together.',
    ],
    examples: [
      {
        title: 'Month-over-Month Change with LAG()',
        code: 'SELECT month, revenue,\n       revenue - LAG(revenue) OVER (ORDER BY month) AS mom_delta\nFROM MonthlySales;',
        output: '2026-01 | 1000 | NULL\n2026-02 | 1250 | 250',
        explanation: 'Row 1 has `NULL` because there is no previous month.',
      },
    ],
  },
  'sql-10': {
    deepTheory: [
      'Normalization (1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency) prevents update anomalies in OLTP systems. Denormalize selectively only for read-heavy analytics.',
      'A composite B-Tree index on `(dept_id, salary)` obeys the **leftmost prefix rule**: queries filtering `dept_id` or `(dept_id, salary)` use the index, while `WHERE salary > 50000` alone cannot. Never wrap indexed columns in functions (`YEAR(date)`).',
    ],
    examples: [
      {
        title: 'Index-Friendly Date Range & Parameterized Query',
        code: '-- Index-friendly range (instead of YEAR(hire_date) = 2024)\nSELECT name FROM Employees\nWHERE hire_date >= $1 AND hire_date < $2;',
        output: 'Uses B-Tree Index Scan safely with zero SQL injection risk',
        explanation: 'Sargable range predicates keep the index usable, and `$1`/`$2` parameters block SQL injection.',
      },
    ],
  },
};

export function getConceptTutorial(
  id: string,
  summary: string,
  keyPoints: string[],
  code: string,
  expectedOutput: string
): ConceptTutorial {
  if (CONCEPT_TUTORIALS[id]) return CONCEPT_TUTORIALS[id];
  return {
    deepTheory: [
      summary,
      keyPoints.length > 0
        ? `Key mechanics to keep in mind: ${keyPoints.slice(0, 2).join(' ')}`
        : 'Study the worked example below and run it in the interactive playground to verify behavior.',
    ],
    examples: [
      {
        title: 'Worked Example',
        code,
        output: expectedOutput,
        explanation: 'Run or modify this snippet in the playground on the right to test edge cases.',
      },
    ],
  };
}
