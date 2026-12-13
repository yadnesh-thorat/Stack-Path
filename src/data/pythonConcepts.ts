export type ConceptLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CheatSheetRow {
  syntax: string;
  meaning: string;
  complexity?: string;
}

export interface PythonConcept {
  id: string;
  level: ConceptLevel;
  category: string;
  title: string;
  summary: string;
  keyPoints: string[];
  cheatSheet?: CheatSheetRow[];
  relatedKeywords?: string[];
  code: string;
  expectedOutput: string;
  gotcha?: string;
}

export const PYTHON_CONCEPTS: PythonConcept[] = [
  // BEGINNER
  {
    id: 'py-1',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Variables, Dynamic Typing & Core Types',
    summary:
      'Python is dynamically typed—variables are labels pointing to objects (`int`, `float`, `str`, `bool`, `None`). Use `type()` to inspect any value.',
    keyPoints: [
      'No type declarations needed: `x = 42` binds `x` to an `int`.',
      '`int` has arbitrary precision in Python (never overflows!).',
      '`/` is float division (`5 / 2 == 2.5`), while `//` is integer floor division (`5 // 2 == 2`).',
      'Check `None` with `is None` or `is not None` (identity, not `==`).',
    ],
    code: `age = 24
pi = 3.14159
name = "Ada"
is_ready = True
nothing = None

print(type(age).__name__, type(pi).__name__, type(name).__name__)
print("7 / 2 =", 7 / 2, "| 7 // 2 =", 7 // 2, "| 7 % 2 =", 7 % 2)
print("Power 2 ** 10 =", 2 ** 10)
print("Is None?", nothing is None)`,
    expectedOutput: `int float str
7 / 2 = 3.5 | 7 // 2 = 3 | 7 % 2 = 1
Power 2 ** 10 = 1024
Is None? True`,
    gotcha: 'Negative floor division `-7 // 2` gives `-4` (rounds toward -infinity), whereas `int(-7 / 2)` truncates toward zero (`-3`).',
  },
  {
    id: 'py-2',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Strings, Indexing & Slicing',
    summary:
      'Strings (`str`) are immutable sequences of Unicode characters. Python slicing `s[start:stop:step]` makes substring extraction effortless.',
    keyPoints: [
      'Negative indices count from the end: `s[-1]` is the last char.',
      'Slicing `s[1:4]` includes index `1` up to `3` (`stop` is exclusive).',
      'Reverse any string or list in one line with `s[::-1]`.',
      'Use f-strings `f"Hello {name}"` for clean formatting.',
    ],
    code: `s = "PythonDSA"
print("First & Last:", s[0], s[-1])
print("Slice [0:6]:", s[0:6])
print("Reversed:", s[::-1])
print("Methods:", s.lower(), "|", "a,b,c".split(","), "|", "-".join(["x", "y", "z"]))`,
    expectedOutput: `First & Last: P A
Slice [0:6]: Python
Reversed: ASDnohtyP
Methods: pythondsa | ['a', 'b', 'c'] | x-y-z`,
    gotcha: 'Never do `s[0] = "p"`—strings are immutable and raise `TypeError`. Convert to `list(s)` if you need in-place edits.',
  },
  {
    id: 'py-3',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Control Flow, Truthiness & Loops',
    summary:
      'Python uses indentation instead of braces. Loops support `enumerate()` for `(index, value)` pairs and `zip()` for parallel iteration.',
    keyPoints: [
      'Falsy values: `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}`, `set()`. Everything else is truthy.',
      '`for i, val in enumerate(arr):` beats manual `i = 0; i += 1`.',
      '`range(start, stop, step)` generates numbers lazily.',
      'Ternary expression: `val = "Even" if n % 2 == 0 else "Odd"`.',
    ],
    code: `nums = [10, 20, 30]
for i, val in enumerate(nums):
    print(f"index {i} -> {val}")

names = ["Alice", "Bob"]
scores = [95, 88]
for name, score in zip(names, scores):
    status = "Pass" if score >= 90 else "Review"
    print(f"{name}: {score} ({status})")`,
    expectedOutput: `index 0 -> 10
index 1 -> 20
index 2 -> 30
Alice: 95 (Pass)
Bob: 88 (Review)`,
  },
  {
    id: 'py-4',
    level: 'Beginner',
    category: '2. Core Data Structures',
    title: 'Lists (Dynamic Arrays) & Tuples',
    summary:
      'Python `list` is a mutable dynamic array (`O(1)` amortized `append`/`pop` at end, `O(n)` insert/pop at front). `tuple` is immutable and hashable.',
    keyPoints: [
      '`arr.append(x)` and `arr.pop()` act as an `O(1)` stack.',
      '`arr.sort()` mutates in-place; `sorted(arr)` returns a new list.',
      'Tuple unpacking: `a, b = b, a` swaps two variables without a temp variable.',
      'Beware shallow copies: `b = a` shares the same list; use `b = a.copy()` or `a[:]`.',
    ],
    code: `arr = [3, 1, 4, 1, 5]
arr.append(9)
last = arr.pop()
print("Sorted copy:", sorted(arr), "| Original:", arr)

# Tuple unpacking & swap
l, r = 0, len(arr) - 1
arr[l], arr[r] = arr[r], arr[l]
print("After swap:", arr)`,
    expectedOutput: `Sorted copy: [1, 1, 3, 4, 5] | Original: [3, 1, 4, 1, 5]
After swap: [5, 1, 4, 1, 3]`,
    gotcha: 'Never initialize a 2D grid with `[[0] * 3] * 3`—all 3 rows reference the same list! Use `[[0] * 3 for _ in range(3)]`.',
  },
  {
    id: 'py-5',
    level: 'Beginner',
    category: '2. Core Data Structures',
    title: 'Dictionaries (`dict`) & Sets (`set`)',
    summary:
      'Both `dict` and `set` are hash tables providing average `O(1)` lookup, insertion, and deletion—the backbone of DSA optimization.',
    keyPoints: [
      'Use `d.get(key, 0)` to avoid `KeyError` when counting.',
      'Set operations: `a & b` (intersection), `a | b` (union), `a - b` (difference).',
      'Checking `x in my_set` is `O(1)` vs `O(n)` for `x in my_list`.',
      'Since Python 3.7+, `dict` preserves insertion order.',
    ],
    code: `freq = {}
for ch in "banana":
    freq[ch] = freq.get(ch, 0) + 1
print("Freq:", freq)

a, b = {1, 2, 3, 4}, {3, 4, 5, 6}
print("Intersection:", a & b)
print("Union:", a | b)
print("Only in A:", a - b)`,
    expectedOutput: `Freq: {'b': 1, 'a': 3, 'n': 2}
Intersection: {3, 4}
Union: {1, 2, 3, 4, 5, 6}
Only in A: {1, 2}`,
  },

  // INTERMEDIATE
  {
    id: 'py-6',
    level: 'Intermediate',
    category: '3. Pythonic Idioms',
    title: 'List, Dict & Set Comprehensions',
    summary:
      'Comprehensions let you transform and filter iterables in one readable expression, often faster than manual `.append()` loops.',
    keyPoints: [
      'List comprehension: `[expr for x in items if cond]`.',
      'Dict comprehension: `{k: v for k, v in pairs}`.',
      'Set comprehension: `{x % 3 for x in nums}`.',
      'Nested flattening: `[x for row in matrix for x in row]`.',
    ],
    code: `nums = [1, 2, 3, 4, 5, 6]
evens_sq = [x * x for x in nums if x % 2 == 0]
index_map = {val: i for i, val in enumerate(["a", "b", "c"])}
matrix = [[1, 2], [3, 4]]
flat = [x for row in matrix for x in row]

print("Even squares:", evens_sq)
print("Index map:", index_map)
print("Flattened:", flat)`,
    expectedOutput: `Even squares: [4, 16, 36]
Index map: {'a': 0, 'b': 1, 'c': 2}
Flattened: [1, 2, 3, 4]`,
  },
  {
    id: 'py-7',
    level: 'Intermediate',
    category: '3. Pythonic Idioms',
    title: 'Functions, `*args`, `**kwargs` & Lambdas',
    summary:
      'Functions are first-class objects in Python. Understand default arguments, variable positional/keyword args, and `lambda` for custom sorting.',
    keyPoints: [
      '`*args` collects extra positional args into a `tuple`; `**kwargs` collects keyword args into a `dict`.',
      '`lambda x: x[1]` creates an inline anonymous function (great for `sort(key=...)`).',
      'Python supports returning multiple values as a tuple: `return min_v, max_v`.',
    ],
    code: `def summary(*nums, **meta):
    return f"{meta.get('label', 'Data')}: sum={sum(nums)}, count={len(nums)}"

print(summary(10, 20, 30, label="Scores"))

intervals = [[8, 10], [1, 3], [2, 6]]
intervals.sort(key=lambda x: (x[0], -x[1]))
print("Sorted intervals:", intervals)`,
    expectedOutput: `Scores: sum=60, count=3
Sorted intervals: [[1, 3], [2, 6], [8, 10]]`,
    gotcha: 'Never use a mutable default argument like `def add(x, arr=[]):`! The same list is reused across calls. Use `arr=None` and `if arr is None: arr = []`.',
  },
  {
    id: 'py-8',
    level: 'Intermediate',
    category: '4. Standard Library for DSA',
    title: '`collections`: `Counter`, `defaultdict` & `deque`',
    summary:
      'The `collections` module is your secret weapon in Python interviews—giving you `O(1)` double-ended queues, auto-initialized dicts, and frequency counters.',
    keyPoints: [
      '`deque`: `append()`, `pop()`, `appendleft()`, `popleft()` are all `O(1)`.',
      '`Counter(iterable)`: counts frequencies and supports `+`, `-`, `&`, `.most_common(k)`.',
      '`defaultdict(list)`: automatically creates `[]` for unseen keys.',
    ],
    code: `from collections import Counter, defaultdict, deque

c = Counter("mississippi")
print("Top 2 chars:", c.most_common(2))

groups = defaultdict(list)
for word in ["eat", "tea", "tan", "ate"]:
    groups["".join(sorted(word))].append(word)
print("Groups:", dict(groups))

q = deque([1, 2, 3])
q.appendleft(0)
q.pop()
print("Deque:", list(q))`,
    expectedOutput: `Top 2 chars: [('i', 4), ('s', 4)]
Groups: {'aet': ['eat', 'tea', 'ate'], 'ant': ['tan']}
Deque: [0, 1, 2]`,
  },
  {
    id: 'py-9',
    level: 'Intermediate',
    category: '4. Standard Library for DSA',
    title: '`heapq` (Priority Queues) & `bisect` (Binary Search)',
    summary:
      'Python provides `heapq` for `O(log n)` min-heaps and `bisect` for `O(log n)` binary search on sorted lists.',
    keyPoints: [
      '`heapq` is a **min-heap** by default; negate numbers (`-x`) to simulate a max-heap.',
      '`heapq.heapify(arr)` builds a heap in-place in `O(n)` time.',
      '`bisect_left(arr, x)` finds the first index where `x` can be inserted to keep `arr` sorted.',
    ],
    code: `import heapq
import bisect

nums = [5, 1, 8, 3, 2]
heapq.heapify(nums)
print("Smallest 3:", [heapq.heappop(nums) for _ in range(3)])

sorted_arr = [10, 20, 20, 30, 40]
idx = bisect.bisect_left(sorted_arr, 20)
print("First 20 at index:", idx)`,
    expectedOutput: `Smallest 3: [1, 2, 3]
First 20 at index: 1`,
  },
  {
    id: 'py-10',
    level: 'Intermediate',
    category: '5. OOP & Error Handling',
    title: 'Classes, Dunder Methods & Dataclasses',
    summary:
      'Classes bundle state and behavior. Special `__dunder__` methods (`__init__`, `__repr__`, `__len__`) integrate your objects with Python built-ins.',
    keyPoints: [
      '`self` refers to the instance (passed explicitly as the first parameter).',
      '`@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__` with zero boilerplate.',
      'Use `try / except / finally` to handle runtime errors cleanly.',
    ],
    code: `from dataclasses import dataclass

@dataclass
class Node:
    val: int
    next_val: int | None = None

n1 = Node(10, 20)
n2 = Node(10, 20)
print(n1, "| Equal?", n1 == n2)

try:
    x = 10 / 0
except ZeroDivisionError as e:
    print("Caught:", e)`,
    expectedOutput: `Node(val=10, next_val=20) | Equal? True
Caught: division by zero`,
  },

  // ADVANCED
  {
    id: 'py-11',
    level: 'Advanced',
    category: '6. Advanced Python',
    title: 'Iterators, Generators (`yield`) & Memory Efficiency',
    summary:
      'Generators compute values lazily one at a time using `yield`, using `O(1)` memory even for infinite or million-item streams.',
    keyPoints: [
      'A function with `yield` returns a generator object instead of computing everything upfront.',
      'Generator expression `(x * x for x in range(10**6))` uses almost zero RAM compared to `[...]`.',
      'Use `next(gen)` or loop with `for item in gen:`.',
    ],
    code: `def fibonacci(limit):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b

print("Fib stream:", list(fibonacci(8)))
gen_sum = sum(x * x for x in range(1, 6))
print("Lazy sum of squares:", gen_sum)`,
    expectedOutput: `Fib stream: [0, 1, 1, 2, 3, 5, 8, 13]
Lazy sum of squares: 55`,
  },
  {
    id: 'py-12',
    level: 'Advanced',
    category: '6. Advanced Python',
    title: 'Closures, Decorators & `@lru_cache` Memoization',
    summary:
      'Decorators wrap functions to add behavior (logging, timing, caching) without modifying their source code. `@functools.lru_cache` turns exponential recursion into DP!',
    keyPoints: [
      'A closure remembers variables from its enclosing scope even after the outer function returns.',
      '`@wraps(fn)` preserves the original function name and docstring.',
      '`@lru_cache(maxsize=None)` (or `@cache`) memoizes recursive DP calls automatically.',
    ],
    code: `from functools import lru_cache, wraps

def trace(fn):
    @wraps(fn)
    def wrapper(*args):
        res = fn(*args)
        print(f"{fn.__name__}{args} -> {res}")
        return res
    return wrapper

@trace
@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print("Result:", fib(5))`,
    expectedOutput: `fib(1,) -> 1
fib(0,) -> 0
fib(2,) -> 1
fib(3,) -> 2
fib(4,) -> 3
fib(5,) -> 5
Result: 5`,
  },
  {
    id: 'py-13',
    level: 'Advanced',
    category: '6. Advanced Python',
    title: 'Context Managers (`with`), Typing & Pattern Matching',
    summary:
      'Context managers guarantee resource cleanup (files, locks, DB connections) even when exceptions occur. Structural `match/case` (Python 3.10+) cleanly handles ASTs and state machines.',
    keyPoints: [
      '`with open(...) as f:` automatically closes `f` via `__enter__` and `__exit__`.',
      '`@contextmanager` lets you write custom `with` blocks using a single `yield`.',
      '`match / case` destructures sequences, dicts, and types cleanly.',
    ],
    code: `from contextlib import contextmanager

@contextmanager
def timer(label):
    print(f"[START] {label}")
    try:
        yield
    finally:
        print(f"[END]   {label}")

def handle_cmd(cmd):
    match cmd.split():
        case ["push", val]: return f"Pushed {val}"
        case ["pop"]: return "Popped top"
        case _: return "Unknown"

with timer("Parser"):
    print(handle_cmd("push 42"))
    print(handle_cmd("pop"))`,
    expectedOutput: `[START] Parser
Pushed 42
Popped top
[END]   Parser`,
  },
  // GRANULAR CORE & OOP TOPICS
  {
    id: 'py-14',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Python Data Types & Casting (`int`, `float`, `str`, `bool`, `None`)',
    summary:
      'Every value in Python has a runtime type: numeric (`int`, `float`, `complex`), text (`str`), boolean (`bool`), sequence/mapping (`list`, `tuple`, `set`, `dict`), or `NoneType`. Use `type()` to inspect and `int()`, `float()`, `str()`, `bool()` to cast.',
    keyPoints: [
      '`int` holds unlimited-precision integers (`42`, `-10**20`).',
      '`float` holds 64-bit IEEE-754 decimals (`3.14`, `1e-5`).',
      '`int("42")` parses strings; `int(3.9)` truncates toward zero (`3`).',
      '`bool(x)` is `False` only for `0`, `0.0`, `""`, `[]`, `{}`, `set()`, and `None`.',
    ],
    cheatSheet: [
      { syntax: 'type(x) / isinstance(x, int)', meaning: 'Inspect or check runtime type', complexity: 'O(1)' },
      { syntax: 'int("42"), float("3.5")', meaning: 'Parse string to int or float', complexity: 'O(n)' },
      { syntax: 'str(100), bool(1)', meaning: 'Convert number to string or bool', complexity: 'O(1)' },
    ],
    code: `a = 10          # int
b = 3.75        # float
c = "25"        # str
d = True        # bool
e = None        # NoneType

print(type(a).__name__, type(b).__name__, type(e).__name__)
print("Cast int(b):", int(b), "| int(c) + 5:", int(c) + 5)
print("Cast float(a):", float(a), "| bool(''):", bool(""))`,
    expectedOutput: `int float NoneType
Cast int(b): 3 | int(c) + 5: 30
Cast float(a): 10.0 | bool(''): False`,
    gotcha: '`int("3.14")` raises `ValueError`! Convert `"3.14"` to `float("3.14")` first, then `int(...)`.',
  },
  {
    id: 'py-15',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Python Numbers & `math` Module',
    summary:
      'Python ships with built-in math functions (`abs`, `min`, `max`, `round`, `pow`, `divmod`) and the `math` standard library (`sqrt`, `ceil`, `floor`, `gcd`, `inf`).',
    keyPoints: [
      '`divmod(17, 5)` returns `(3, 2)` (quotient and remainder) in one operation.',
      '`pow(base, exp, mod)` computes modular exponentiation in `O(log exp)` time.',
      '`math.gcd(a, b)` and `math.isqrt(n)` are fast C-implemented helpers for coding interviews.',
    ],
    cheatSheet: [
      { syntax: 'divmod(a, b)', meaning: 'Returns (a // b, a % b)', complexity: 'O(1)' },
      { syntax: 'pow(a, b, mod)', meaning: 'Fast modular power (a^b) % mod', complexity: 'O(log b)' },
      { syntax: 'math.ceil(x) / math.floor(x)', meaning: 'Round up / down to integer', complexity: 'O(1)' },
    ],
    code: `import math

print("divmod(17, 5):", divmod(17, 5))
print("pow(2, 10, 1000):", pow(2, 10, 1000))
print("ceil / floor:", math.ceil(3.2), math.floor(3.8))
print("gcd(24, 36):", math.gcd(24, 36), "| isqrt(20):", math.isqrt(20))`,
    expectedOutput: `divmod(17, 5): (3, 2)
pow(2, 10, 1000): 24
ceil / floor: 4 3
gcd(24, 36): 12 | isqrt(20): 4`,
  },
  {
    id: 'py-16',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Python Operators (Logical, Identity `is`, Membership `in`, Bitwise)',
    summary:
      'Beyond arithmetic (`+`, `-`, `*`, `/`, `//`, `%`, `**`), Python supports short-circuit logical operators (`and`, `or`, `not`), identity (`is`), membership (`in`), and bitwise (`&`, `|`, `^`, `<<`, `>>`).',
    keyPoints: [
      '`==` checks value equality; `is` checks whether two variables point to the exact same object in memory.',
      '`in` checks membership: `O(1)` on `set`/`dict`, `O(n)` on `list`/`str`.',
      'Bitwise XOR (`a ^ a == 0`, `a ^ 0 == a`) solves single-number and missing-number interview problems.',
    ],
    cheatSheet: [
      { syntax: 'x is None / x == y', meaning: 'Identity check vs value equality', complexity: 'O(1)' },
      { syntax: 'x in seen', meaning: 'O(1) membership in set/dict', complexity: 'O(1)' },
      { syntax: 'n & 1 / n >> 1', meaning: 'Check odd bit / divide by 2', complexity: 'O(1)' },
    ],
    code: `nums = [1, 2, 3]
copy_nums = [1, 2, 3]
print("==:", nums == copy_nums, "| is:", nums is copy_nums)
print("2 in nums:", 2 in nums)
print("Bitwise 5 & 3:", 5 & 3, "| 5 ^ 3:", 5 ^ 3, "| 1 << 4:", 1 << 4)`,
    expectedOutput: `==: True | is: False
2 in nums: True
Bitwise 5 & 3: 1 | 5 ^ 3: 6 | 1 << 4: 16`,
  },
  {
    id: 'py-17',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Python String Formatting (`f-strings` & Precision)',
    summary:
      '`f-strings` (`f"..."`) are the fastest, cleanest way to embed expressions, align columns, and format decimal precision (`:.2f`).',
    keyPoints: [
      'Use `f"{val:.2f}"` to format floats to 2 decimal places.',
      'Use `f"{x=}"` in Python 3.8+ for instant debug printing (`x=42`).',
      'Use `f"{n:05d}"` for zero-padded numbers or `f"{n:,}"` for thousands separators.',
    ],
    code: `name = "LayerUp"
score = 98.4567
n = 1250000
print(f"{name}: {score:.2f}%")
print(f"Users: {n:,} | Debug: {score=}")`,
    expectedOutput: `LayerUp: 98.46%
Users: 1,250,000 | Debug: score=98.4567`,
  },
  {
    id: 'py-18',
    level: 'Beginner',
    category: '1. Foundations',
    title: 'Python `Try...Except`, `Finally` & Raising Errors',
    summary:
      'Handle runtime errors gracefully with `try` / `except` / `else` / `finally`, and validate inputs with `raise ValueError(...)`.',
    keyPoints: [
      'Always catch specific exceptions (`ValueError`, `ZeroDivisionError`, `KeyError`) rather than bare `except:`.',
      '`else` runs only if no exception occurred; `finally` always runs (cleanup).',
    ],
    code: `def safe_divide(a, b):
    try:
        res = a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"
    except TypeError:
        return "Invalid numeric type"
    else:
        return round(res, 2)

print(safe_divide(10, 3))
print(safe_divide(10, 0))`,
    expectedOutput: `3.33
Cannot divide by zero`,
  },
  {
    id: 'py-19',
    level: 'Intermediate',
    category: '2. Control Flow & Built-ins',
    title: 'Python `range()`, `while` / `for` Loops & `match / case`',
    summary:
      '`range(start, stop, step)` generates lazy integer sequences without allocating a list. `break` exits early, `continue` skips to the next iteration, and `match/case` (3.10+) provides structural pattern matching.',
    keyPoints: [
      '`range(5)` yields `0, 1, 2, 3, 4`; `range(4, -1, -1)` counts backward.',
      '`for ... else:` runs the `else` block only if the loop finished without hitting `break`.',
    ],
    code: `print("Reverse:", list(range(4, -1, -1)))

for n in [2, 4, 6]:
    if n % 2 != 0:
        break
else:
    print("All even!")`,
    expectedOutput: `Reverse: [4, 3, 2, 1, 0]
All even!`,
  },
  {
    id: 'py-20',
    level: 'Intermediate',
    category: '2. Control Flow & Built-ins',
    title: 'Python Modules: `datetime`, `json` & `re` (RegEx)',
    summary:
      'Python\'s standard library includes `datetime` for dates/timestamps, `json` for serializing/parsing API payloads, and `re` for regular expressions.',
    keyPoints: [
      '`json.dumps(obj)` serializes a dict/list to a JSON string; `json.loads(s)` parses it back.',
      '`re.findall(pattern, text)` extracts all regex matches; use raw strings `r"\\d+"`.',
    ],
    code: `import json, re
from datetime import date

payload = json.dumps({"app": "LayerUp", "year": date(2026, 12, 14).year})
print("JSON:", payload)
print("Numbers in text:", re.findall(r"\\d+", "Day 14: 3 problems, 100% pass"))`,
    expectedOutput: `JSON: {"app": "LayerUp", "year": 2026}
Numbers in text: ['14', '3', '100']`,
  },
  {
    id: 'py-21',
    level: 'Intermediate',
    category: '2. Control Flow & Built-ins',
    title: 'Python `PIP`, Virtual Environments & `input()`',
    summary:
      '`pip` installs third-party packages from PyPI into isolated virtual environments (`python -m venv .venv`). `input()` reads a line from stdin as a `str` (always cast with `int(input())` for numbers).',
    keyPoints: [
      '`input()` always returns a `str` — cast with `int()` or `float()` before arithmetic.',
      'Use `python -m venv .venv` + `pip install -r requirements.txt` to isolate dependencies.',
    ],
    code: `# Simulating stdin line parsing
raw_line = "10 20 30"
nums = list(map(int, raw_line.split()))
print("Parsed ints:", nums, "| Sum:", sum(nums))`,
    expectedOutput: `Parsed ints: [10, 20, 30] | Sum: 60`,
  },
  {
    id: 'py-22',
    level: 'Intermediate',
    category: '3. Python OOP & Classes',
    title: 'Python OOP: Classes, Objects, `__init__` & `self`',
    summary:
      'A `class` is a blueprint for creating objects. `__init__` is the constructor that initializes instance attributes, and `self` refers to the current object instance.',
    keyPoints: [
      '`self` must be the first parameter of every instance method (Python passes it automatically).',
      'Attributes set on `self.name = ...` belong to each individual object.',
    ],
    code: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def status(self):
        return f"{self.name}: {'Pass' if self.score >= 40 else 'Fail'}"

s = Student("Aarav", 88)
print(s.status())`,
    expectedOutput: `Aarav: Pass`,
  },
  {
    id: 'py-23',
    level: 'Intermediate',
    category: '3. Python OOP & Classes',
    title: 'Class Properties, `@classmethod` & `@staticmethod`',
    summary:
      'Class attributes are shared across all instances, whereas instance attributes belong to one object. `@classmethod` receives `cls` (great for factory constructors), while `@staticmethod` is a utility function namespaced inside the class.',
    keyPoints: [
      'Never mutate a shared class attribute (`items = []`) across instances unless intentional.',
      'Use `@classmethod def from_string(cls, s):` as an alternate constructor.',
    ],
    code: `class User:
    platform = "LayerUp"  # class attribute

    def __init__(self, name):
        self.name = name  # instance attribute

    @classmethod
    def from_email(cls, email):
        return cls(email.split("@")[0])

    @staticmethod
    def is_valid_name(name):
        return len(name) >= 2

u = User.from_email("riya@example.com")
print(u.name, u.platform, User.is_valid_name(u.name))`,
    expectedOutput: `riya LayerUp True`,
  },
  {
    id: 'py-24',
    level: 'Advanced',
    category: '3. Python OOP & Classes',
    title: 'Python Inheritance, Polymorphism & `super()`',
    summary:
      'Inheritance lets a child class reuse and extend a parent class (`class Dog(Animal):`), `super()` calls parent methods, and polymorphism lets different classes share the same method interface.',
    keyPoints: [
      'Always call `super().__init__(...)` when overriding `__init__` in a subclass.',
      'Polymorphism enables duck typing: any object with `.area()` or `.speak()` works uniformly.',
    ],
    code: `class Shape:
    def area(self):
        return 0

class Rect(Shape):
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return round(3.14159 * self.r * self.r, 2)

for s in [Rect(4, 5), Circle(3)]:
    print(type(s).__name__, "area:", s.area())`,
    expectedOutput: `Rect area: 20
Circle area: 28.27`,
  },
  {
    id: 'py-25',
    level: 'Advanced',
    category: '3. Python OOP & Classes',
    title: 'Encapsulation (`_`, `__`, `@property`), Magic Methods & Inner Classes',
    summary:
      'Encapsulation protects internal state via `_protected` convention, `__private` name mangling, and `@property` getters/setters. Magic (dunder) methods like `__str__` and `__len__` integrate classes with Python built-ins, while inner classes group helper types.',
    keyPoints: [
      '`@property` exposes a method as a read-only or validated attribute (`account.balance`).',
      'Dunder methods (`__len__`, `__eq__`, `__repr__`, `__add__`) power `len(obj)`, `==`, and `+`.',
    ],
    code: `class BankAccount:
    class Transaction:  # Inner class
        def __init__(self, amount):
            self.amount = amount

    def __init__(self, balance):
        self.__balance = balance  # private attribute

    @property
    def balance(self):
        return self.__balance

    def __len__(self):
        return self.__balance

acc = BankAccount(500)
tx = BankAccount.Transaction(100)
print("Balance:", acc.balance, "| Tx:", tx.amount, "| len(acc):", len(acc))`,
    expectedOutput: `Balance: 500 | Tx: 100 | len(acc): 500`,
  },
];
