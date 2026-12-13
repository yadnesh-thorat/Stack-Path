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
  'sql-1': {
    deepTheory: [
      'SQL is **declarative**: you describe *what* columns and rows you want, and the database query planner decides *how* to fetch them. However, SQL evaluates clauses in a strict logical order: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.',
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
