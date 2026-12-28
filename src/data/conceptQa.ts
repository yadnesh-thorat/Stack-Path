export interface ConceptQaItem {
  q: string;
  a: string;
}

export const CONCEPT_QA: Record<string, ConceptQaItem[]> = {
  'py-1': [
    {
      q: 'What is `int` in Python?',
      a: '`int` represents whole numbers (positive, negative, or zero) with **arbitrary precision** — Python integers never overflow (`2 ** 200` works out of the box), unlike fixed `32-bit` or `64-bit` ints in C/Java.',
    },
    {
      q: 'What is `float` in Python and why does `0.1 + 0.2 != 0.3`?',
      a: '`float` stores 64-bit IEEE-754 floating-point numbers (decimals like `3.14` or `1e-5`). Because binary floating point cannot represent `0.1` or `0.2` exactly, `0.1 + 0.2` equals `0.30000000000000004`. Use `math.isclose(a, b)` or `decimal.Decimal` for exact money math.',
    },
    {
      q: 'What are `str`, `bool`, and `None`?',
      a: '`str` is an immutable sequence of Unicode characters (`"Ada"`). `bool` is a subclass of `int` with `True` (`1`) and `False` (`0`). `None` is Python\'s singleton null value — always check it with `x is None` or `x is not None`.',
    },
    {
      q: 'What is the difference between `/` and `//`, and how does casting work?',
      a: '`/` always returns a `float` (`7 / 2 == 3.5`), while `//` performs floor division (`7 // 2 == 3`, `-7 // 2 == -4`). Cast explicitly with `int("42")`, `float("3.5")`, `str(10)`, and `bool(0)`.',
    },
  ],
  'py-2': [
    {
      q: 'Why are Python strings immutable?',
      a: 'Once a `str` is created, its characters cannot be modified in place (`s[0] = "X"` raises `TypeError`). Immutability makes strings hashable (usable as `dict` keys and `set` items) and safe to share.',
    },
    {
      q: 'Why is `"".join(parts)` faster than `+` in a loop?',
      a: 'Repeated `s += ch` creates a new string each time (`O(n^2)` total). Appending to a list and calling `"".join(parts)` allocates once in `O(n)` time.',
    },
  ],
  'py-3': [
    {
      q: 'Which values are falsy vs truthy in Python?',
      a: 'Falsy values are `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}`, and `set()`. Everything else is truthy — so `if nums:` cleanly checks for a non-empty list.',
    },
    {
      q: 'When should you use `enumerate()` and `zip()`?',
      a: 'Use `enumerate(nums)` when you need both index and value (`for i, x in enumerate(nums)`), and `zip(a, b)` to walk multiple sequences in lockstep.',
    },
  ],
  'py-4': [
    {
      q: 'What is the difference between `list` and `tuple`?',
      a: '`list` (`[1, 2]`) is mutable and supports `append`/`pop`, while `tuple` (`(1, 2)`) is immutable, slightly lighter in memory, and hashable when its elements are hashable.',
    },
    {
      q: 'What is the time complexity of `append()`, `pop()`, and `insert(0, x)`?',
      a: '`append(x)` and `pop()` at the end are `O(1)` amortized. `insert(0, x)` or `pop(0)` shifts all elements and takes `O(n)` — use `collections.deque` for `O(1)` front operations.',
    },
  ],
  'py-5': [
    {
      q: 'Why are `dict` and `set` lookup `O(1)` on average?',
      a: 'Both use hash tables under the hood: Python hashes the key (`hash(k)`) to jump directly to its bucket instead of scanning linearly.',
    },
    {
      q: 'What can be a `dict` key or `set` element?',
      a: 'Only hashable (immutable) objects like `int`, `float`, `str`, and `tuple` of immutables. Mutable `list` or `dict` raises `TypeError: unhashable type`.',
    },
  ],
  'py-6': [
    {
      q: 'When should you prefer a comprehension over `map`/`filter`?',
      a: 'List/dict/set comprehensions (`[x * 2 for x in nums if x > 0]`) are more Pythonic, faster than `lambda` calls in `map`, and easier to read.',
    },
  ],
  'py-7': [
    {
      q: 'What do `*args` and `**kwargs` do?',
      a: '`*args` collects extra positional arguments into a `tuple`, and `**kwargs` collects extra keyword arguments into a `dict`.',
    },
    {
      q: 'Why is a mutable default argument (`def f(x=[])`) dangerous?',
      a: 'Default values are evaluated once when the function is defined, so every call shares the same list. Use `def f(x=None): x = [] if x is None else x`.',
    },
  ],
  'py-8': [
    {
      q: 'When do you use `Counter`, `defaultdict`, and `deque`?',
      a: '`Counter` counts frequencies in `O(n)`, `defaultdict(list)` avoids `KeyError` when grouping, and `deque` gives `O(1)` `appendleft`/`popleft` for BFS queues and sliding windows.',
    },
  ],
  'py-9': [
    {
      q: 'How do you build a max-heap with `heapq` in Python?',
      a: '`heapq` only provides a min-heap, so negate numbers (`-x`) when pushing and negate again when popping.',
    },
  ],
  'py-10': [
    {
      q: 'What does `@dataclass` generate automatically?',
      a: '`@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__` (and `__lt__` with `order=True`), eliminating boilerplate on data models.',
    },
  ],
  'py-11': [
    {
      q: 'What is the difference between `return` and `yield`?',
      a: '`return` exits a function and builds the full result in memory, whereas `yield` produces a lazy generator that yields one item at a time in `O(1)` space.',
    },
  ],
  'py-12': [
    {
      q: 'How does `@lru_cache(maxsize=None)` speed up recursion?',
      a: 'It caches function return values by arguments, turning exponential overlapping recursion (like Fibonacci or Top-Down DP) into `O(n)` memoized lookup.',
    },
  ],
  'py-13': [
    {
      q: 'Why use `with open(...) as f:` instead of manual `f.close()`?',
      a: 'The `with` context manager guarantees `__exit__` runs and closes the file/lock even if an exception is raised inside the block.',
    },
  ],
  'py-14': [
    {
      q: 'What is `int` vs `float` vs `bool` vs `None` in Python?',
      a: '`int` stores exact whole numbers of any size, `float` stores 64-bit decimals, `bool` stores `True`/`False`, and `None` represents the absence of a value.',
    },
    {
      q: 'Why does `int("3.14")` fail and how do you cast it safely?',
      a: '`int()` only parses whole-number strings. Use `int(float("3.14"))` to parse the decimal first and then truncate to `3`.',
    },
  ],
  'py-15': [
    {
      q: 'When should you use `divmod(a, b)` or `pow(a, b, mod)`?',
      a: '`divmod(a, b)` gives `(quotient, remainder)` in one step (great for base conversion/digits), and `pow(a, b, mod)` runs modular exponentiation in `O(log b)` time.',
    },
  ],
  'py-16': [
    {
      q: 'What is the difference between `==` and `is` in Python?',
      a: '`==` checks value equality (`[1, 2] == [1, 2]` is `True`), whereas `is` checks object identity (`[1, 2] is [1, 2]` is `False`). Always use `is None`, never `== None`.',
    },
  ],
  'py-17': [
    {
      q: 'Why are `f-strings` preferred over `%` formatting or `.format()`?',
      a: '`f-strings` are evaluated at runtime in C, making them both faster and far easier to read (`f"{val:.2f}"`).',
    },
  ],
  'py-18': [
    {
      q: 'What is the difference between `except Exception:` and `finally:`?',
      a: '`except` runs only when an error is raised, `else` runs only when no error is raised, and `finally` **always** runs whether an error occurred or not.',
    },
  ],
  'py-19': [
    {
      q: 'Does `range(1, 1000000)` use `O(n)` memory?',
      a: 'No! `range` is a lazy sequence object that stores only `start`, `stop`, and `step` in `O(1)` memory.',
    },
  ],
  'py-20': [
    {
      q: 'What is the difference between `json.loads()` and `json.dumps()`?',
      a: '`json.loads(s)` parses a JSON string into a Python `dict`/`list`, while `json.dumps(obj)` serializes a Python object into a JSON string.',
    },
  ],
  'py-21': [
    {
      q: 'Why use a virtual environment (`venv`) with `pip`?',
      a: 'A virtual environment isolates project package versions so updating a library in one project never breaks another.',
    },
  ],
  'py-22': [
    {
      q: 'What are `__init__` and `self` in a Python class?',
      a: '`__init__` is the initializer called automatically when instantiating `ClassName(...)`, and `self` is the reference to that specific instance.',
    },
  ],
  'py-23': [
    {
      q: 'What is the difference between `@classmethod` and `@staticmethod`?',
      a: '`@classmethod` receives the class (`cls`) and can access class state or create alternate constructors; `@staticmethod` receives neither `self` nor `cls` and acts like a helper function.',
    },
  ],
  'py-24': [
    {
      q: 'Why is `super()` important in Python inheritance?',
      a: '`super()` delegates to the parent class (following Python\'s MRO in multiple inheritance) so parent initialization and shared logic are preserved.',
    },
  ],
  'py-25': [
    {
      q: 'How do `_protected`, `__private`, and `@property` work in Python?',
      a: 'Single `_name` signals "internal by convention"; double `__name` triggers name mangling (`_ClassName__name`); `@property` lets you add getter/setter validation cleanly.',
    },
  ],

  // Java Concepts Q&A
  'java-1': [
    {
      q: 'What are `int`, `long`, `float`, and `double` in Java?',
      a: '`int` is a 32-bit signed integer (`-2^31` to `2^31 - 1`), `long` is 64-bit (`100L`), `float` is 32-bit decimal (`3.14f`), and `double` is 64-bit decimal (default for decimals in Java).',
    },
    {
      q: 'What is the difference between `int` (primitive) and `Integer` (wrapper)?',
      a: '`int` stores the raw value directly on the stack/array with no `null` and low memory. `Integer` is an object needed for generics (`List<Integer>`), can be `null`, and supports autoboxing/unboxing.',
    },
    {
      q: 'Why does `Integer a = 128; Integer b = 128; a == b` return `false`?',
      a: 'Java caches `Integer` objects only from `-128` to `127`. Outside that range, `==` compares object references instead of values — always use `.equals()` for wrapper objects.',
    },
    {
      q: 'How does `int` overflow behave in Java?',
      a: 'Unlike Python, Java `int` wraps around silently (`Integer.MAX_VALUE + 1 == Integer.MIN_VALUE`). Use `long` for prefix sums, products, or midpoints (`l + (r - l) / 2`).',
    },
  ],
  'java-2': [
    {
      q: 'Why use `StringBuilder` instead of `+` in a Java loop?',
      a: 'Java `String` is immutable, so `+` inside a loop allocates a new `String` every iteration (`O(n^2)`). `StringBuilder` mutates an internal buffer in `O(n)` total time.',
    },
  ],
  'java-3': [
    {
      q: 'What is the difference between `int[]` length and `String` length?',
      a: 'Arrays expose a field `arr.length`, `String` exposes a method `s.length()`, and collections (`ArrayList`, `HashMap`) expose `size()`.',
    },
  ],
  'java-4': [
    {
      q: 'How do `HashMap.getOrDefault()` and `computeIfAbsent()` help in interviews?',
      a: '`map.put(k, map.getOrDefault(k, 0) + 1)` handles frequency counting cleanly, and `map.computeIfAbsent(k, x -> new ArrayList<>()).add(v)` builds adjacency lists in one line.',
    },
  ],
  'java-5': [
    {
      q: 'Why prefer `ArrayDeque` over `Stack` in Java?',
      a: '`java.util.Stack` is a legacy synchronized class extending `Vector` (slower). `ArrayDeque` is faster, non-synchronized, and works as both a `Stack` (`push`/`pop`) and `Queue` (`offer`/`poll`).',
    },
  ],
  'java-6': [
    {
      q: 'What is a Java `record` vs a normal `class`?',
      a: 'A `record` (`record Point(int x, int y) {}`) creates an immutable data carrier with automatic constructor, getters, `equals()`, `hashCode()`, and `toString()`.',
    },
  ],
  'java-7': [
    {
      q: 'What is a `@FunctionalInterface` in Java?',
      a: 'An interface with exactly one abstract method (such as `Comparator<T>`, `Predicate<T>`, or `Runnable`) so it can be implemented with a concise lambda expression.',
    },
  ],
  'java-8': [
    {
      q: 'When should you use `Optional<T>`?',
      a: 'Use `Optional<T>` as a method return type to explicitly signal that a value may be absent instead of returning `null` and risking a `NullPointerException`.',
    },
  ],
  'java-9': [
    {
      q: 'How does `try-with-resources` prevent resource leaks?',
      a: 'Any `AutoCloseable` declared in `try (BufferedReader br = ...)` is automatically closed when the block exits, even if an exception occurs.',
    },
  ],
  'java-10': [
    {
      q: 'Why does `(double) a / b` differ from `(double) (a / b)` in Java?',
      a: 'In `(double) (7 / 2)`, `7 / 2` runs integer division first (`3`) and then casts to `3.0`. Casting `a` first forces floating-point division (`3.5`).',
    },
  ],
  'java-11': [
    {
      q: 'When should you use `for-each` vs indexed `for` in Java?',
      a: 'Use `for (int x : arr)` for clean read-only traversal, and indexed `for (int i = 0; i < n; i++)` when you need the index or are mutating elements in place.',
    },
  ],
  'java-12': [
    {
      q: 'What is the difference between `final`, `finally`, and `finalize`?',
      a: '`final` makes a variable constant (or prevents method override/class inheritance), `finally` is the cleanup block after `try/catch`, and `finalize()` is a deprecated GC hook.',
    },
  ],
  'java-13': [
    {
      q: 'What is the role of `this` in a Java constructor?',
      a: '`this.name = name` distinguishes the instance field from the constructor parameter, and `this(...)` delegates to another overloaded constructor in the same class.',
    },
  ],
  'java-14': [
    {
      q: 'What does `static` mean on a Java variable or method?',
      a: '`static` belongs to the class itself rather than any object instance — shared across all instances and callable as `ClassName.method()`.',
    },
  ],
  'java-15': [
    {
      q: 'What is the difference between method overloading and overriding?',
      a: 'Overloading is compile-time polymorphism (same name, different parameters in the same class). Overriding (`@Override`) is runtime polymorphism (subclass replaces parent method).',
    },
  ],
  'java-16': [
    {
      q: 'When do you choose an `interface` vs an `abstract class`?',
      a: 'Use an `interface` to define a capability/contract across unrelated classes (a class can implement many); use an `abstract class` to share state/fields in an "is-a" hierarchy.',
    },
  ],
  'java-17': [
    {
      q: 'Why can `Long sum = 0L` inside a loop hurt performance?',
      a: 'Every `sum += i` unboxes `Long` to `long`, adds, and boxes a brand-new `Long` object on the heap — always use primitive `long sum = 0L` for counters.',
    },
  ],

  // SQL Concepts Q&A
  'sql-1': [
    {
      q: 'What are the core SQL data types (`INT`, `DECIMAL`, `FLOAT`, `VARCHAR`, `DATE`, `BOOLEAN`)?',
      a: '`INT`/`BIGINT` store whole numbers. `DECIMAL(p, s)` / `NUMERIC` store exact decimals (use for money). `FLOAT`/`DOUBLE` store approximate scientific decimals. `VARCHAR(n)` stores variable-length text, `DATE`/`TIMESTAMP` store dates/times, and `BOOLEAN` stores `TRUE`/`FALSE`.',
    },
    {
      q: 'What is `NULL` in SQL and why does `col = NULL` fail?',
      a: '`NULL` means missing/unknown, not zero or empty string. Any comparison with `=` or `!=` against `NULL` evaluates to `UNKNOWN` — always use `IS NULL` or `IS NOT NULL`, and `COALESCE(col, 0)` for defaults.',
    },
    {
      q: 'What is the logical execution order of a SQL query?',
      a: '`FROM` / `JOIN` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`. That is why `WHERE` cannot reference a `SELECT` alias!',
    },
  ],
  'sql-2': [
    {
      q: 'What is the difference between `WHERE` and `HAVING`?',
      a: '`WHERE` filters individual rows **before** grouping (`GROUP BY`), whereas `HAVING` filters aggregated groups **after** `GROUP BY` (e.g. `HAVING COUNT(*) > 5`).',
    },
    {
      q: 'What is the difference between `COUNT(*)`, `COUNT(col)`, and `COUNT(DISTINCT col)`?',
      a: '`COUNT(*)` counts every row including `NULL`s, `COUNT(col)` counts only non-`NULL` values in `col`, and `COUNT(DISTINCT col)` counts unique non-`NULL` values.',
    },
    {
      q: 'Why does `WHERE COUNT(*) > 2` throw an error?',
      a: '`WHERE` executes row-by-row *before* `GROUP BY`, so group aggregates do not exist yet. Move aggregate filters to `HAVING COUNT(*) > 2`.',
    },
  ],
  'sql-3': [
    {
      q: 'What is the difference between `INNER JOIN` and `LEFT JOIN`?',
      a: '`INNER JOIN` returns only rows that match in both tables. `LEFT JOIN` keeps all rows from the left table and fills unmatched right-table columns with `NULL`.',
    },
    {
      q: 'How do you find rows in Table A that have NO match in Table B?',
      a: 'Use the anti-join pattern: `SELECT a.* FROM A a LEFT JOIN B b ON a.id = b.a_id WHERE b.id IS NULL;`.',
    },
  ],
  'sql-4': [
    {
      q: 'When should you use a CTE (`WITH`) instead of a nested subquery?',
      a: 'CTEs make multi-step transformations readable, reusable within the same query, and support recursive hierarchies (`WITH RECURSIVE`).',
    },
    {
      q: 'Why is `NOT EXISTS` safer than `NOT IN (subquery)`?',
      a: 'If the subquery inside `NOT IN` returns even one `NULL`, the entire comparison becomes `UNKNOWN` and returns 0 rows. `NOT EXISTS` handles `NULL` safely.',
    },
  ],
  'sql-5': [
    {
      q: 'What is the difference between `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`?',
      a: 'For ties `[100, 100, 90]`: `ROW_NUMBER()` gives `1, 2, 3`; `RANK()` gives `1, 1, 3` (skips 2); `DENSE_RANK()` gives `1, 1, 2` (no gaps).',
    },
    {
      q: 'Why can you not put a window function directly in `WHERE`?',
      a: '`WHERE` runs *before* window functions are evaluated. Wrap the query in a CTE or subquery and filter in the outer `WHERE`.',
    },
  ],
  'sql-6': [
    {
      q: 'Is `BETWEEN 40000 AND 70000` inclusive or exclusive?',
      a: 'Inclusive on **both** ends: it is equivalent to `>= 40000 AND <= 70000`.',
    },
    {
      q: 'What is the difference between `%` and `_` in `LIKE`?',
      a: '`%` matches zero, one, or many characters (e.g. `\'A%\'` starts with A). `_` matches **exactly one** character (e.g. `\'_A%\'` has A as the 2nd letter).',
    },
  ],
  'sql-7': [
    {
      q: 'Should you write `HAVING department = \'IT\'` or `WHERE department = \'IT\'`?',
      a: 'Always prefer `WHERE department = \'IT\'`. Row-level filters execute before grouping, making the query clearer and allowing indexes to prune rows early.',
    },
    {
      q: 'Why should you avoid `SELECT` aliases inside `HAVING`?',
      a: 'Logical execution runs `HAVING` before `SELECT`. Some DB engines allow aliases as an extension, but repeating the aggregate expression (e.g. `HAVING AVG(salary) > 50000`) works everywhere.',
    },
  ],
  'sql-8': [
    {
      q: 'When should you prefer `UNION ALL` over `UNION`?',
      a: 'Always prefer `UNION ALL` when duplicates are impossible or acceptable — it skips the extra sort/hash deduplication step that `UNION` performs.',
    },
  ],
  'sql-9': [
    {
      q: 'What is the difference between `RANK()` and `DENSE_RANK()` for finding the 2nd highest salary?',
      a: 'If two employees tie for 1st, `RANK()` outputs `1, 1, 3` (no rank `2` exists!), so `WHERE rnk = 2` returns empty. `DENSE_RANK()` outputs `1, 1, 2` and correctly finds the 2nd highest.',
    },
  ],
  'sql-10': [
    {
      q: 'What is the leftmost prefix rule for composite indexes?',
      a: 'An index on `(dept_id, salary)` speeds up queries filtering on `dept_id` alone or `(dept_id, salary)`, but generally **not** queries filtering only on `salary`.',
    },
    {
      q: 'How do parameterized queries prevent SQL injection?',
      a: 'They separate the SQL command structure from user input values (`$1`, `?`), so the database treats input strictly as data — never as executable SQL.',
    },
  ],
};
