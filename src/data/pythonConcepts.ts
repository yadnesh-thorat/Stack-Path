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
];
