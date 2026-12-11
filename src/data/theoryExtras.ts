import { Language, Lesson, TheoryQA } from '../types';
import { getJavaTheoryDeepDive } from './javaTheory';
import { getSqlTheoryDeepDive } from './sqlTheory';

export const EXTRA_THEORY_QA: TheoryQA[] = [
  {
    id: 26,
    question: 'What are Variables, Data Types & Type Casting?',
    answer:
      'Variables store data values in memory. Python infers types dynamically (`int`, `float`, `str`, `bool`), whereas Java requires explicit types (`int`, `double`, `String`, `boolean`) at compile time.',
  },
  {
    id: 27,
    question: 'How do Loops & Control Flow work (`for`, `while`, `break`, `continue`)?',
    answer:
      'Loops repeat a block of code while a condition holds (`while`) or over a sequence (`for`). `break` exits the loop early; `continue` skips to the next iteration.',
  },
  {
    id: 28,
    question: 'What are Functions / Methods & Scope?',
    answer:
      'Functions (Python `def`) and Methods (Java inside a `class`) bundle reusable logic with parameters and return values, keeping code modular and testable.',
  },
  {
    id: 29,
    question: 'How do String Operations & Formatting work in Python and Java?',
    answer:
      'Both Python `str` and Java `String` are immutable sequences of characters. Use slicing/f-strings in Python and `charAt()`/`StringBuilder` in Java for fast manipulation.',
  },
  {
    id: 30,
    question: 'What is OOP: Classes, Objects & Constructors?',
    answer:
      'A Class is a blueprint; an Object is an instance created from it. Constructors (`__init__` in Python, `ClassName()` in Java) initialize an object’s fields when created.',
  },
  {
    id: 31,
    question: 'What are the 4 Pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction)?',
    answer:
      'Encapsulation hides internal state; Inheritance reuses parent class behavior; Polymorphism lets different classes respond to the same method name; Abstraction exposes only essential interfaces.',
  },
  {
    id: 32,
    question: 'How does Exception & Error Handling work (`try / except / finally` vs `try / catch / finally`)?',
    answer:
      'Exception handling catches runtime errors gracefully instead of crashing. `try` wraps risky code, `except`/`catch` handles the error, and `finally` always runs cleanup.',
  },
  {
    id: 33,
    question: 'How do Python & Java Collections compare (`list`/`dict`/`set` vs `ArrayList`/`HashMap`/`HashSet`)?',
    answer:
      'Both languages provide dynamic arrays (`list` / `ArrayList`), hash maps (`dict` / `HashMap`), hash sets (`set` / `HashSet`), and double-ended queues (`deque` / `ArrayDeque`) for O(1) operations.',
  },
];

export interface TheoryDeepDive {
  analogy: string;
  keyRules: string[];
  commonMistake: string;
  pythonSnippet: string;
  pythonOutput: string;
  javaSnippet: string;
  javaOutput: string;
  complexity: string;
  keywords: string[];
}

const THEORY_DETAILS: Record<number, TheoryDeepDive> = {
  1: {
    analogy: 'Think of a Data Structure like a storage container: a bookshelf (Array) lets you grab book #5 instantly, while a stack of plates (Stack) only lets you take the top one.',
    keyRules: [
      'Linear structures (Array, Linked List, Stack, Queue) store items in sequence.',
      'Non-linear structures (Tree, Graph) store items in hierarchies or networks.',
      'Hash-based structures (dict/HashMap, set/HashSet) give O(1) average lookup.',
    ],
    commonMistake: 'Using a list for repeated `x in my_list` lookups (`O(n)`) instead of a `set` or `dict` (`O(1)`).',
    pythonSnippet: `nums = [10, 20, 30]        # Array / List
seen = {10, 20, 30}        # Hash Set (O(1) lookup)
print(20 in seen)`,
    pythonOutput: `True`,
    javaSnippet: `int[] nums = {10, 20, 30};
Set<Integer> seen = Set.of(10, 20, 30);
System.out.println(seen.contains(20));`,
    javaOutput: `true`,
    complexity: 'Foundation Concept',
    keywords: ['largest element', 'two sum'],
  },
  2: {
    analogy: 'An Algorithm is like a cooking recipe: exact inputs, clear step-by-step instructions, and a guaranteed finish.',
    keyRules: [
      'Must be unambiguous (every step is clearly defined).',
      'Must terminate in finite steps (no infinite loops).',
      'Same problem can have multiple algorithms with different speeds (e.g., O(n^2) vs O(n)).',
    ],
    commonMistake: 'Writing code before tracing an example on paper and checking edge cases like empty input.',
    pythonSnippet: `def find_max(nums):
    best = nums[0]
    for x in nums:
        if x > best: best = x
    return best
print(find_max([3, 9, 2]))`,
    pythonOutput: `9`,
    javaSnippet: `int best = nums[0];
for (int x : nums) if (x > best) best = x;
System.out.println(best);`,
    javaOutput: `9`,
    complexity: 'Step-by-step logic',
    keywords: ['largest element', 'sum and average'],
  },
  3: {
    analogy: 'Time complexity is not measured in seconds (which depend on your CPU), but in how many steps the code takes as input size N grows.',
    keyRules: [
      'Single loop over N items -> O(n).',
      'Nested loop over N x N pairs -> O(n^2).',
      'Halving the search space each step (Binary Search) -> O(log n).',
    ],
    commonMistake: 'Forgetting that calling `list.pop(0)` or `s += char` inside a loop adds an extra hidden `O(n)` factor!',
    pythonSnippet: `# O(n) single pass
total = 0
for x in [1, 2, 3, 4]:
    total += x
print(total)`,
    pythonOutput: `10`,
    javaSnippet: `int total = 0;
for (int x : new int[]{1, 2, 3, 4}) total += x;
System.out.println(total);`,
    javaOutput: `10`,
    complexity: 'Measures growth of steps vs N',
    keywords: ['running sum', 'two sum', 'maximum subarray'],
  },
  4: {
    analogy: 'Space complexity is the extra scratchpad memory your algorithm borrows while running (not counting the input itself).',
    keyRules: [
      'Using only a few variables (`l`, `r`, `best`) -> O(1) space.',
      'Creating a new list, `dict`, or `set` of size N -> O(n) space.',
      'Recursion adds O(depth) space on the call stack.',
    ],
    commonMistake: 'Thinking an in-place algorithm uses O(n) space—modifying the input array with two pointers uses only O(1) extra space.',
    pythonSnippet: `# O(1) extra space in-place swap
a = [1, 2, 3]
a[0], a[2] = a[2], a[0]
print(a)`,
    pythonOutput: `[3, 2, 1]`,
    javaSnippet: `int[] a = {1, 2, 3};
int t = a[0]; a[0] = a[2]; a[2] = t;`,
    javaOutput: `[3, 2, 1]`,
    complexity: 'Measures extra memory vs N',
    keywords: ['reverse an array', 'move zeroes', 'remove duplicates'],
  },
  5: {
    analogy: 'Big O is like estimating travel time for worst-case traffic: ignore small detours (+5 mins) and focus on the dominant term.',
    keyRules: [
      'Drop constants: `O(2n)` simplifies to `O(n)`.',
      'Drop smaller terms: `O(n^2 + n)` simplifies to `O(n^2)`.',
      'Order from fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n).',
    ],
    commonMistake: 'Confusing `O(n + m)` (two separate inputs) with `O(n^2)` (nested loops).',
    pythonSnippet: `# O(1) lookup vs O(n) scan
d = {"a": 1, "b": 2}
print(d["b"])  # Always O(1)`,
    pythonOutput: `2`,
    javaSnippet: `Map<String, Integer> d = Map.of("a", 1, "b", 2);
System.out.println(d.get("b"));`,
    javaOutput: `2`,
    complexity: 'O(1) < O(log n) < O(n) < O(n log n) < O(n^2)',
    keywords: ['two sum', 'maximum subarray', 'contains duplicate'],
  },
  6: {
    analogy: 'An Array is like a row of numbered lockers (0, 1, 2, ...): if you know the locker number, you open it in O(1) instant time.',
    keyRules: [
      'Random access by index `arr[i]` is O(1).',
      'Appending at the end is O(1) amortized; inserting/deleting in the middle is O(n).',
      'Python `list` is a dynamic array; Java `int[]` is fixed-size (`ArrayList` is dynamic).',
    ],
    commonMistake: 'Going out of bounds (`IndexError` / `ArrayIndexOutOfBoundsException`) at index `len(arr)`.',
    pythonSnippet: `arr = [10, 20, 30, 40]
print("Index 2:", arr[2], "| Last:", arr[-1])`,
    pythonOutput: `Index 2: 30 | Last: 40`,
    javaSnippet: `int[] arr = {10, 20, 30, 40};
System.out.println("Index 2: " + arr[2]);`,
    javaOutput: `Index 2: 30`,
    complexity: 'Read O(1) · Search O(n) · Append O(1)',
    keywords: ['largest element', 'running sum', 'rotate array'],
  },
  7: {
    analogy: 'A String is like a word printed on a stone tablet: you can read any letter, or carve a new tablet, but you cannot erase one letter in place.',
    keyRules: [
      'Strings are immutable in both Python and Java.',
      'Repeated `s += ch` in a loop is O(n^2); collect in a `list` (`"".join()`) or `StringBuilder` for O(n).',
      'Use `ord(c)` in Python or `c - \'a\'` in Java for character math.',
    ],
    commonMistake: 'Trying to do `s[0] = "A"` in Python (`TypeError`). Convert to `list(s)` first.',
    pythonSnippet: `s = "hello"
chars = list(s)
chars[0] = "H"
print("".join(chars))`,
    pythonOutput: `Hello`,
    javaSnippet: `StringBuilder sb = new StringBuilder("hello");
sb.setCharAt(0, 'H');
System.out.println(sb.toString());`,
    javaOutput: `Hello`,
    complexity: 'Index O(1) · Builder Join O(n)',
    keywords: ['reverse string', 'valid palindrome', 'longest common prefix'],
  },
  8: {
    analogy: 'A Linked List is like a treasure hunt: each clue (node) holds a value and points to the location of the next clue.',
    keyRules: [
      'No O(1) index access—must walk from `head` (`O(n)`).',
      'O(1) insertion/deletion if you already hold the previous node reference.',
      'Use fast & slow pointers to find the middle or detect cycles.',
    ],
    commonMistake: 'Losing the rest of the list by overwriting `curr.next` before saving `nxt = curr.next`.',
    pythonSnippet: `class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt
head = Node(1, Node(2, Node(3)))
print(head.val, "->", head.next.val)`,
    pythonOutput: `1 -> 2`,
    javaSnippet: `class Node { int val; Node next; Node(int v) { val = v; } }
Node head = new Node(1); head.next = new Node(2);
System.out.println(head.val + " -> " + head.next.val);`,
    javaOutput: `1 -> 2`,
    complexity: 'Access O(n) · Head Insert O(1)',
    keywords: ['reverse', 'two pointers'],
  },
  9: {
    analogy: 'A Stack is like a stack of cafeteria trays (LIFO): the last tray placed on top is the first one picked up.',
    keyRules: [
      'Push (`append`), Pop (`pop`), and Peek (`stack[-1]`) are all O(1).',
      'Check `if stack:` (`!stack.isEmpty()`) before popping or peeking.',
      'Ideal for matching brackets, undo history, postfix math, and monotonic Next Greater problems.',
    ],
    commonMistake: 'Calling `stack.pop()` on an empty stack (`IndexError` / `EmptyStackException`).',
    pythonSnippet: `stack = []
stack.append("(")
stack.append("[")
print("Top:", stack[-1], "| Pop:", stack.pop())`,
    pythonOutput: `Top: [ | Pop: [`,
    javaSnippet: `Deque<Character> st = new ArrayDeque<>();
st.push('('); st.push('[');
System.out.println("Pop: " + st.pop());`,
    javaOutput: `Pop: [`,
    complexity: 'Push O(1) · Pop O(1) · Peek O(1)',
    keywords: ['valid parentheses', 'daily temperatures', 'min stack'],
  },
  10: {
    analogy: 'A Queue is like a line at a coffee shop (FIFO): the first person to join the line is the first person served.',
    keyRules: [
      'Use `collections.deque` in Python (`popleft()` is O(1); `list.pop(0)` is slow O(n)!).',
      'Use `ArrayDeque` in Java (`offer()`, `poll()`, `peek()`).',
      'Essential for Breadth-First Search (BFS), level-order trees, and sliding window extrema.',
    ],
    commonMistake: 'Using Python `list.pop(0)` as a queue—it shifts every element left and makes BFS O(n^2).',
    pythonSnippet: `from collections import deque
q = deque(["A", "B", "C"])
print("Served:", q.popleft(), "| Remaining:", list(q))`,
    pythonOutput: `Served: A | Remaining: ['B', 'C']`,
    javaSnippet: `Queue<String> q = new ArrayDeque<>(List.of("A", "B", "C"));
System.out.println("Served: " + q.poll());`,
    javaOutput: `Served: A`,
    complexity: 'Enqueue O(1) · Dequeue O(1)',
    keywords: ['rotting oranges', 'recent calls', 'sliding window maximum'],
  },
  11: {
    analogy: 'A Hash Map is like a dictionary index: jump straight to the exact word in O(1) without reading every page.',
    keyRules: [
      'Stores `key -> value` pairs with O(1) average insert, lookup, and delete.',
      'Keys must be immutable/hashable (`int`, `str`, `tuple`—never `list`).',
      'Use `Counter` or `map.getOrDefault(k, 0)` for frequency counting.',
    ],
    commonMistake: 'Accessing `d[missing_key]` directly without `.get()` or `in` check (`KeyError`).',
    pythonSnippet: `seen = {}
for i, x in enumerate([2, 7, 11]):
    if 9 - x in seen:
        print("Pair indices:", [seen[9 - x], i])
    seen[x] = i`,
    pythonOutput: `Pair indices: [0, 1]`,
    javaSnippet: `Map<Integer, Integer> seen = new HashMap<>();
seen.put(2, 0);
System.out.println(seen.containsKey(2));`,
    javaOutput: `true`,
    complexity: 'Lookup O(1) avg · Space O(n)',
    keywords: ['two sum', 'group anagrams', 'subarray sum'],
  },
  12: {
    analogy: 'A Tree is like a family tree or folder structure: one root at the top branching down with zero cycles.',
    keyRules: [
      'A tree with N nodes always has N - 1 edges.',
      'DFS (Preorder, Inorder, Postorder) uses recursion or a Stack.',
      'BFS (Level Order) uses a Queue (`deque`).',
    ],
    commonMistake: 'Forgetting the base case `if not root: return ...`, causing infinite recursion / `NullPointerException`.',
    pythonSnippet: `def max_depth(node):
    if not node: return 0
    return 1 + max(max_depth(node.left), max_depth(node.right))`,
    pythonOutput: `Returns height of tree`,
    javaSnippet: `int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
    javaOutput: `Returns height of tree`,
    complexity: 'Traversal O(n) · Space O(h)',
    keywords: ['maximum depth', 'invert binary tree', 'level order'],
  },
  13: {
    analogy: 'A Binary Search Tree is like a sorted phone book shaped into a tree: smaller names always go left, larger names always go right.',
    keyRules: [
      'Every node in the left subtree is strictly `< node.val`; every node in the right is `> node.val`.',
      'Inorder traversal (`Left -> Root -> Right`) produces sorted values.',
      'Search, insert, and delete take O(h) time (O(log n) when balanced).',
    ],
    commonMistake: 'Only checking `node.left.val < node.val < node.right.val` when validating a BST—you must pass `(min, max)` bounds down!',
    pythonSnippet: `def search_bst(tree, target, idx=0):
    while idx < len(tree):
        if tree[idx] == target: return idx
        idx = 2*idx+1 if target < tree[idx] else 2*idx+2
print(search_bst([4, 2, 7, 1, 3, 6, 9], 6))`,
    pythonOutput: `5`,
    javaSnippet: `while (root != null && root.val != target)
    root = (target < root.val) ? root.left : root.right;`,
    javaOutput: `Finds target node in O(h)`,
    complexity: 'Balanced O(log n) · Skewed O(n)',
    keywords: ['search in a binary search tree', 'validate binary search tree', 'lowest common ancestor'],
  },
  14: {
    analogy: 'Recursion is like Russian nesting dolls: open each doll until you reach the tiniest solid doll (the base case), then close them back up.',
    keyRules: [
      'Every recursive function needs: 1) Base case (stop condition), 2) Recursive step (smaller subproblem).',
      'Each call uses stack memory—Python defaults to a limit of ~1000 frames.',
      'Add `@lru_cache` in Python to avoid recomputing overlapping subproblems.',
    ],
    commonMistake: 'Missing or unreachable base case -> `RecursionError: maximum recursion depth exceeded`.',
    pythonSnippet: `def fact(n):
    if n <= 1: return 1
    return n * fact(n - 1)
print(fact(5))`,
    pythonOutput: `120`,
    javaSnippet: `int fact(int n) {
    return (n <= 1) ? 1 : n * fact(n - 1);
}`,
    javaOutput: `120`,
    complexity: 'Stack Space O(depth)',
    keywords: ['maximum depth', 'diameter', 'path sum'],
  },
  15: {
    analogy: 'Linear Search is like looking for your keys by checking every single pocket one by one from start to finish.',
    keyRules: [
      'Works on any list—sorted or unsorted.',
      'Worst case checks all N items -> O(n) time.',
      'Best case (target is first) -> O(1) time.',
    ],
    commonMistake: 'Using linear search repeatedly inside a loop when a `set`/`dict` or binary search could make it O(1) or O(log n).',
    pythonSnippet: `nums = [4, 9, 2, 7]
print("Index of 2:", nums.index(2))`,
    pythonOutput: `Index of 2: 2`,
    javaSnippet: `for (int i = 0; i < nums.length; i++)
    if (nums[i] == target) return i;`,
    javaOutput: `2`,
    complexity: 'Time O(n) · Space O(1)',
    keywords: ['largest element', 'second largest', 'first occurrence'],
  },
  16: {
    analogy: 'Binary Search is like guessing a number between 1 and 100: always guess the middle (50) and cut the remaining possibilities in half.',
    keyRules: [
      'Input MUST be sorted (or monotonic).',
      'Loop `while l <= r:` and compute `mid = l + (r - l) // 2`.',
      'Cuts search space in half every step -> only ~20 steps for 1,000,000 items!',
    ],
    commonMistake: 'Off-by-one infinite loops when updating `l = mid` instead of `l = mid + 1`.',
    pythonSnippet: `arr = [1, 3, 5, 7, 9]
l, r, target = 0, len(arr) - 1, 7
while l <= r:
    mid = (l + r) // 2
    if arr[mid] == target:
        print("Found at:", mid); break
    elif arr[mid] < target: l = mid + 1
    else: r = mid - 1`,
    pythonOutput: `Found at: 3`,
    javaSnippet: `int l = 0, r = arr.length - 1;
while (l <= r) {
    int mid = l + (r - l) / 2;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) l = mid + 1; else r = mid - 1;
}`,
    javaOutput: `3`,
    complexity: 'Time O(log n) · Space O(1)',
    keywords: ['search in a binary search tree', 'two sum ii'],
  },
  17: {
    analogy: 'Bubble Sort is like air bubbles rising in water: heavy/large numbers bubble to the right end one pass at a time.',
    keyRules: [
      'Compares adjacent pairs `arr[j] > arr[j+1]` and swaps them.',
      'Add an `early_stop = True` flag so already-sorted arrays finish in O(n).',
      'Stable sort with O(1) extra space, but O(n^2) worst-case time.',
    ],
    commonMistake: 'Using O(n^2) Bubble Sort in interviews instead of built-in `O(n log n)` `sort()`.',
    pythonSnippet: `arr = [5, 1, 4, 2]
for i in range(len(arr)):
    for j in range(len(arr) - i - 1):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]
print(arr)`,
    pythonOutput: `[1, 2, 4, 5]`,
    javaSnippet: `// Prefer Arrays.sort(arr) in interviews (O(n log n))
Arrays.sort(arr);`,
    javaOutput: `[1, 2, 4, 5]`,
    complexity: 'Time O(n^2) · Space O(1)',
    keywords: ['sort colors', 'sorted'],
  },
  18: {
    analogy: 'Selection Sort is like sorting a hand of cards by scanning for the smallest card and swapping it into slot 0, then slot 1, etc.',
    keyRules: [
      'Makes at most N - 1 swaps (useful if writes are expensive).',
      'Always takes O(n^2) comparisons even if the array is already sorted.',
    ],
    commonMistake: 'Forgetting Selection Sort is NOT stable by default because long-distance swaps can reorder equal items.',
    pythonSnippet: `arr = [64, 25, 12, 22]
for i in range(len(arr)):
    min_i = min(range(i, len(arr)), key=arr.__getitem__)
    arr[i], arr[min_i] = arr[min_i], arr[i]
print(arr)`,
    pythonOutput: `[12, 22, 25, 64]`,
    javaSnippet: `// Find min index in [i..n-1] and swap with arr[i]`,
    javaOutput: `[12, 22, 25, 64]`,
    complexity: 'Time O(n^2) · Swaps O(n)',
    keywords: ['sort colors', 'largest element'],
  },
  19: {
    analogy: 'Insertion Sort is how most people sort playing cards: pick up one card at a time and slide it into its right spot among the cards you already hold.',
    keyRules: [
      'Very fast on small or nearly-sorted arrays: O(n) best case.',
      'Stable and in-place (O(1) space).',
      'Used inside Python\'s Timsort and Java\'s Dual-Pivot Quicksort for small subarrays!',
    ],
    commonMistake: 'Overwriting `arr[j + 1]` without saving `key = arr[i]` first.',
    pythonSnippet: `arr = [4, 3, 2, 1]
for i in range(1, len(arr)):
    key, j = arr[i], i - 1
    while j >= 0 and arr[j] > key:
        arr[j + 1] = arr[j]; j -= 1
    arr[j + 1] = key
print(arr)`,
    pythonOutput: `[1, 2, 3, 4]`,
    javaSnippet: `for (int i = 1; i < arr.length; i++) {
    int key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j--]; }
    arr[j + 1] = key;
}`,
    javaOutput: `[1, 2, 3, 4]`,
    complexity: 'Worst O(n^2) · Nearly Sorted O(n)',
    keywords: ['merge sorted', 'sort colors'],
  },
  20: {
    analogy: 'Array = fixed row of numbered seats (instant seat lookup). Linked List = conga line (anyone can join/leave the middle easily, but no instant seat number).',
    keyRules: [
      'Array: O(1) index access, cache-friendly contiguous memory.',
      'Linked List: O(n) access, O(1) insert/delete with node pointer, extra pointer memory per node.',
    ],
    commonMistake: 'Using a Linked List when you need frequent random indexing `get(i)`.',
    pythonSnippet: `arr = [1, 2, 3]       # O(1) index access
print(arr[1])`,
    pythonOutput: `2`,
    javaSnippet: `int[] arr = {1, 2, 3}; // Contiguous O(1)
LinkedList<Integer> ll = new LinkedList<>();`,
    javaOutput: `2`,
    complexity: 'Array O(1) read vs List O(n) read',
    keywords: ['reverse an array', 'merge sorted'],
  },
  21: {
    analogy: 'Stack = Undo button (last action undone first). Queue = Printer job list (first document sent prints first).',
    keyRules: [
      'Stack: LIFO (Last-In, First-Out) — `append`/`pop` at one end.',
      'Queue: FIFO (First-In, First-Out) — `append` at rear, `popleft` at front.',
      'DFS uses a Stack; BFS uses a Queue.',
    ],
    commonMistake: 'Using a Stack when you need shortest-path level order (which requires a Queue).',
    pythonSnippet: `from collections import deque
st = [1, 2]; print("Stack pop:", st.pop())
q = deque([1, 2]); print("Queue pop:", q.popleft())`,
    pythonOutput: `Stack pop: 2\nQueue pop: 1`,
    javaSnippet: `Deque<Integer> dq = new ArrayDeque<>();
// Stack: push/pop | Queue: offer/poll`,
    javaOutput: `Stack pop: 2\nQueue pop: 1`,
    complexity: 'Both O(1) per push/pop',
    keywords: ['implement queue', 'implement stack', 'valid parentheses'],
  },
  22: {
    analogy: 'Two Pointers is like two people walking from opposite ends of a bridge toward the middle—they meet in N steps instead of checking every pair.',
    keyRules: [
      'Opposite-ends (`l = 0, r = n - 1`): great for sorted arrays, palindromes, and Container With Most Water.',
      'Fast/Slow (`slow = 0, fast = 0`): great for in-place deduplication and moving zeroes.',
      'Reduces O(n^2) brute force down to O(n) time and O(1) space.',
    ],
    commonMistake: 'Forgetting `while l < r:` (using `<=` when swapping can do an unnecessary self-swap, or vice-versa in binary search).',
    pythonSnippet: `nums = [1, 2, 3, 4, 5]
l, r = 0, len(nums) - 1
while l < r:
    nums[l], nums[r] = nums[r], nums[l]
    l += 1; r -= 1
print(nums)`,
    pythonOutput: `[5, 4, 3, 2, 1]`,
    javaSnippet: `int l = 0, r = nums.length - 1;
while (l < r) { int t = nums[l]; nums[l++] = nums[r]; nums[r--] = t; }`,
    javaOutput: `[5, 4, 3, 2, 1]`,
    complexity: 'Time O(n) · Space O(1)',
    keywords: ['two sum ii', 'container with most water', 'move zeroes', '3sum'],
  },
  23: {
    analogy: 'Sliding Window is like looking through a train window: as the train moves right, one tree enters on the right and one tree leaves on the left.',
    keyRules: [
      'Fixed window (size `k`): add `s[r]` and remove `s[r - k]` in O(1).',
      'Variable window: expand `r`, and `while window_invalid: shrink l += 1`.',
      'Each element enters and leaves the window at most once -> O(n) total!',
    ],
    commonMistake: 'Recounting the entire window from scratch on every step instead of updating incrementally.',
    pythonSnippet: `s, seen, l, best = "abcabcbb", set(), 0, 0
for r, ch in enumerate(s):
    while ch in seen:
        seen.remove(s[l]); l += 1
    seen.add(ch)
    best = max(best, r - l + 1)
print("Longest:", best)`,
    pythonOutput: `Longest: 3`,
    javaSnippet: `// Expand r, shrink l while duplicate exists in HashSet`,
    javaOutput: `Longest: 3`,
    complexity: 'Time O(n) · Space O(k)',
    keywords: ['longest substring', 'anagrams in a string', 'minimum window'],
  },
  24: {
    analogy: 'Mutable = a whiteboard you can erase and rewrite. Immutable = a printed photograph—to change it, you print a new one.',
    keyRules: [
      'Python Mutable: `list`, `dict`, `set`. Immutable: `int`, `float`, `str`, `tuple`.',
      'Java Immutable: `String`, `Integer`. Mutable: `int[]`, `ArrayList`, `StringBuilder`.',
      'Only immutable objects can be dictionary keys or set elements in Python.',
    ],
    commonMistake: 'Using a `list` as a `dict` key (`TypeError: unhashable type: \'list\'`). Convert to `tuple(arr)` first!',
    pythonSnippet: `arr = [1, 2]
arr.append(3)      # Mutates in-place
t = tuple(arr)     # Immutable -> safe as dict key
d = {t: "ok"}
print(d)`,
    pythonOutput: `{(1, 2, 3): 'ok'}`,
    javaSnippet: `String s = "hi"; // Immutable
StringBuilder sb = new StringBuilder(s); // Mutable`,
    javaOutput: `{(1, 2, 3): 'ok'}`,
    complexity: 'Core Language Rule',
    keywords: ['reverse string', 'group anagrams', 'valid palindrome'],
  },
  25: {
    analogy: 'Kadane\'s Algorithm is like tracking a business\'s profit: if past months put you in debt (negative running sum), reset and start fresh from today!',
    keyRules: [
      'At each `x`, decide: extend the old subarray (`curr + x`) OR start fresh (`x`).',
      '`curr = max(x, curr + x)` and `best = max(best, curr)`.',
      'Initialize both `curr` and `best` to `nums[0]` (handles all-negative arrays!).',
    ],
    commonMistake: 'Initializing `best = 0`, which gives the wrong answer (`0`) when every number in the array is negative.',
    pythonSnippet: `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
curr = best = nums[0]
for x in nums[1:]:
    curr = max(x, curr + x)
    best = max(best, curr)
print("Max Subarray:", best)`,
    pythonOutput: `Max Subarray: 6`,
    javaSnippet: `int curr = nums[0], best = nums[0];
for (int i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
}`,
    javaOutput: `Max Subarray: 6`,
    complexity: 'Time O(n) · Space O(1)',
    keywords: ['maximum subarray', 'best time to buy'],
  },
  26: {
    analogy: 'Think of a variable like a labeled box: Python lets you swap what is inside the box anytime, while Java stamps a permanent type label on the box.',
    keyRules: [
      'Python casting: `int("42")`, `str(42)`, `float(5)`.',
      'Java casting: `Integer.parseInt("42")`, `String.valueOf(42)`, `(int) 3.9` (truncates to `3`).',
      'Use `long` in Java when integer arithmetic can exceed `2^31 - 1`.',
    ],
    commonMistake: 'Doing `int("abc")` without handling `ValueError` (Python) or `NumberFormatException` (Java).',
    pythonSnippet: `age = int("25")
price = float("19.99")
print(age + 5, type(price).__name__)`,
    pythonOutput: `30 float`,
    javaSnippet: `int age = Integer.parseInt("25");
double price = Double.parseDouble("19.99");
System.out.println((age + 5) + " " + (int) price);`,
    javaOutput: `30 19`,
    complexity: 'Core Language Basics',
    keywords: ['sum and average', 'missing number'],
  },
  27: {
    analogy: 'A `for` loop is like checking off a fixed to-do list; a `while` loop is like waiting at a bus stop until the bus arrives.',
    keyRules: [
      'Python `for i, x in enumerate(arr):` gives both index and element cleanly.',
      'Java supports classic `for (int i = 0; i < n; i++)` and enhanced `for (int x : arr)`.',
      '`break` exits the innermost loop; `continue` jumps to the next iteration.',
    ],
    commonMistake: 'Modifying a list while iterating over it—or forgetting `i += 1` inside a `while` loop (infinite loop).',
    pythonSnippet: `for i in range(1, 6):
    if i == 3: continue
    if i == 5: break
    print(i, end=" ")`,
    pythonOutput: `1 2 4 `,
    javaSnippet: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    System.out.print(i + " ");
}`,
    javaOutput: `1 2 4 `,
    complexity: 'O(n) per single loop',
    keywords: ['largest element', 'running sum', 'reverse an array'],
  },
  28: {
    analogy: 'A Function/Method is like a vending machine: you pass in inputs (parameters), it runs internal logic, and returns an output.',
    keyRules: [
      'Return early (`if not nums: return 0`) to keep nesting shallow.',
      'Python supports default args & returning multiple values (`return a, b`).',
      'Java passes object references by value and supports method overloading (same name, different parameter types).',
    ],
    commonMistake: 'Using a mutable default list `def f(arr=[]):` in Python—always use `arr=None`.',
    pythonSnippet: `def greet(name, role="Dev"):
    return f"Hi {name} ({role})"
print(greet("Alex"))`,
    pythonOutput: `Hi Alex (Dev)`,
    javaSnippet: `static String greet(String name) { return "Hi " + name; }
static String greet(String name, String role) { return "Hi " + name + " (" + role + ")"; }`,
    javaOutput: `Hi Alex (Dev)`,
    complexity: 'Modular Reusable Logic',
    keywords: ['two sum', 'valid palindrome'],
  },
  29: {
    analogy: 'Strings are read-only text banners: slice or inspect them freely, and use a list/StringBuilder when assembling many pieces.',
    keyRules: [
      'Python: `s.strip()`, `s.split()`, `"".join(list)`, `s[::-1]`.',
      'Java: `s.trim()`, `s.split(" ")`, `String.join("-", arr)`, `new StringBuilder(s).reverse()`.',
      'Compare Java strings with `.equals()`, NEVER `==`.',
    ],
    commonMistake: 'Comparing two Java strings with `s1 == s2` instead of `s1.equals(s2)`.',
    pythonSnippet: `s = "  hello world  "
print("-".join(s.strip().split()))`,
    pythonOutput: `hello-world`,
    javaSnippet: `String s = "  hello world  ";
System.out.println(String.join("-", s.trim().split("\\\\s+")));`,
    javaOutput: `hello-world`,
    complexity: 'O(n) with builder/join',
    keywords: ['reverse words', 'valid anagram', 'longest common prefix'],
  },
  30: {
    analogy: 'A Class is an architectural blueprint for a house; an Object is an actual house built from that blueprint.',
    keyRules: [
      'Python: `def __init__(self, val): self.val = val` (`self` is explicit).',
      'Java: `ClassName(int val) { this.val = val; }` (`this` refers to current instance).',
      'Used in DSA for `ListNode`, `TreeNode`, `MinStack`, and `CircularQueue`.',
    ],
    commonMistake: 'Forgetting `self` as the first parameter of every instance method in Python.',
    pythonSnippet: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = self.right = None
root = TreeNode(10)
print(root.val)`,
    pythonOutput: `10`,
    javaSnippet: `class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
TreeNode root = new TreeNode(10);
System.out.println(root.val);`,
    javaOutput: `10`,
    complexity: 'OOP Blueprint & Instance',
    keywords: ['min stack', 'maximum depth', 'invert binary tree'],
  },
  31: {
    analogy: 'Inheritance is like a ElectricCar extending Car; Polymorphism is like pressing the "brake" pedal—every car stops, even if the internal mechanism differs.',
    keyRules: [
      'Encapsulation: keep fields private (`_x` / `private int x`) and expose methods.',
      'Inheritance: `class Dog(Animal):` (Python) vs `class Dog extends Animal` (Java).',
      'Polymorphism: override parent methods (`def speak(self):` / `@Override void speak()`).',
    ],
    commonMistake: 'Overusing deep inheritance trees when composition ("has-a") is cleaner.',
    pythonSnippet: `class Animal:
    def speak(self): return "..."
class Dog(Animal):
    def speak(self): return "Woof!"
print(Dog().speak())`,
    pythonOutput: `Woof!`,
    javaSnippet: `class Animal { String speak() { return "..."; } }
class Dog extends Animal { @Override String speak() { return "Woof!"; } }`,
    javaOutput: `Woof!`,
    complexity: '4 Pillars of OOP',
    keywords: ['implement stack', 'implement queue'],
  },
  32: {
    analogy: 'Exception handling is like a safety net under a trapeze: if a step fails, the net catches it cleanly instead of crashing the whole program.',
    keyRules: [
      'Python: `try: ... except ValueError as e: ... finally: ...`',
      'Java: `try { ... } catch (Exception e) { ... } finally { ... }`',
      'Always catch specific exceptions first (`ZeroDivisionError` / `ArithmeticException`) rather than a bare `except:`.',
    ],
    commonMistake: 'Swallowing errors silently with an empty `except: pass` or `catch (Exception e) {}`—always log or handle meaningfully.',
    pythonSnippet: `try:
    res = 10 / 0
except ZeroDivisionError as e:
    print("Handled:", e)
finally:
    print("Cleanup done")`,
    pythonOutput: `Handled: division by zero\nCleanup done`,
    javaSnippet: `try {
    int res = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Handled: " + e.getMessage());
} finally {
    System.out.println("Cleanup done");
}`,
    javaOutput: `Handled: / by zero\nCleanup done`,
    complexity: 'Safe Runtime Recovery',
    keywords: ['evaluate reverse polish', 'basic calculator'],
  },
  33: {
    analogy: 'Collections are ready-made toolkits: `list`/`ArrayList` for ordered items, `dict`/`HashMap` for key-value lookups, `set`/`HashSet` for uniqueness.',
    keyRules: [
      'Python `dict` & `set` are built-in; `deque` & `Counter` live in `collections`.',
      'Java Collections (`ArrayList`, `HashMap`, `HashSet`, `ArrayDeque`) live in `java.util.*` and store Object types (`Integer`, `String`).',
    ],
    commonMistake: 'Trying to declare `List<int>` in Java—Java generics require wrapper classes like `List<Integer>`.',
    pythonSnippet: `from collections import Counter, deque
print(Counter("aab"), list(deque([1, 2])))`,
    pythonOutput: `Counter({'a': 2, 'b': 1}) [1, 2]`,
    javaSnippet: `Map<Character, Integer> map = new HashMap<>();
Deque<Integer> q = new ArrayDeque<>();`,
    javaOutput: `O(1) HashMap & ArrayDeque`,
    complexity: 'O(1) Hash & Deque Ops',
    keywords: ['two sum', 'group anagrams', 'sliding window maximum'],
  },
};

export function getTheoryDeepDive(qa: TheoryQA, _language: Language): TheoryDeepDive {
  if (qa.id >= 201) return getSqlTheoryDeepDive(qa);
  if (qa.id >= 101) return getJavaTheoryDeepDive(qa);
  return THEORY_DETAILS[qa.id] || THEORY_DETAILS[1];
}

export function findRelatedLessons(keywords: string[], lessons: Lesson[]): Lesson[] {
  const res: Lesson[] = [];
  for (const l of lessons) {
    const hay = `${l.title} ${l.concept}`.toLowerCase();
    if (keywords.some((k) => hay.includes(k))) {
      res.push(l);
    }
    if (res.length >= 5) break;
  }
  return res;
}
