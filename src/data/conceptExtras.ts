import { CheatSheetRow } from './pythonConcepts';

export interface ConceptExtra {
  cheatSheet: CheatSheetRow[];
  relatedKeywords: string[];
}

export const CONCEPT_EXTRAS: Record<string, ConceptExtra> = {
  'py-1': {
    cheatSheet: [
      { syntax: 'x = 10; y = 3.5', meaning: 'Dynamic int & float binding', complexity: 'O(1)' },
      { syntax: 'a // b, a % b', meaning: 'Floor division & remainder', complexity: 'O(1)' },
      { syntax: "float('-inf'), float('inf')", meaning: 'Negative & positive infinity sentinels', complexity: 'O(1)' },
      { syntax: 'x is None / x is not None', meaning: 'Identity check for None', complexity: 'O(1)' },
    ],
    relatedKeywords: ['missing number', 'second largest', 'average', 'kadane'],
  },
  'py-2': {
    cheatSheet: [
      { syntax: 's[l:r]', meaning: 'Slice from l (inclusive) to r (exclusive)', complexity: 'O(r-l)' },
      { syntax: 's[::-1]', meaning: 'Reverse string or list', complexity: 'O(n)' },
      { syntax: 'c.isalnum() / c.lower()', meaning: 'Alphanumeric check & lowercase', complexity: 'O(1)' },
      { syntax: 's.split() / "".join(arr)', meaning: 'Split words / join chars efficiently', complexity: 'O(n)' },
    ],
    relatedKeywords: ['palindrome', 'reverse string', 'last word', 'reverse words', 'prefix'],
  },
  'py-3': {
    cheatSheet: [
      { syntax: 'for i, x in enumerate(nums):', meaning: 'Loop with both index and value', complexity: 'O(n)' },
      { syntax: 'for a, b in zip(l1, l2):', meaning: 'Iterate two sequences in parallel', complexity: 'O(n)' },
      { syntax: 'range(n - 1, -1, -1)', meaning: 'Reverse index loop from n-1 to 0', complexity: 'O(n)' },
      { syntax: 'a if cond else b', meaning: 'Inline conditional expression', complexity: 'O(1)' },
    ],
    relatedKeywords: ['largest element', 'pivot index', 'running sum', 'sorted and rotated'],
  },
  'py-4': {
    cheatSheet: [
      { syntax: 'arr.append(x) / arr.pop()', meaning: 'Push / pop at end (O(1) stack)', complexity: 'O(1)' },
      { syntax: 'nums[l], nums[r] = nums[r], nums[l]', meaning: 'In-place swap without temp var', complexity: 'O(1)' },
      { syntax: 'arr.sort() / sorted(arr)', meaning: 'In-place sort vs new sorted list', complexity: 'O(n log n)' },
      { syntax: '[0] * n', meaning: 'Pre-allocate list of size n', complexity: 'O(n)' },
    ],
    relatedKeywords: ['reverse an array', 'move zeroes', 'remove duplicates', 'sort colors', 'merge sorted'],
  },
  'py-5': {
    cheatSheet: [
      { syntax: 'd.get(k, 0)', meaning: 'Safe lookup with default 0', complexity: 'O(1)' },
      { syntax: 'k in d / x in seen', meaning: 'Hash table membership test', complexity: 'O(1)' },
      { syntax: 'set1 & set2', meaning: 'Set intersection of common items', complexity: 'O(min(n,m))' },
      { syntax: 'len(set(nums)) < len(nums)', meaning: 'Fast duplicate detection', complexity: 'O(n)' },
    ],
    relatedKeywords: ['two sum', 'contains duplicate', 'intersection', 'subarray sum', 'isomorphic'],
  },
  'py-6': {
    cheatSheet: [
      { syntax: '[x * 2 for x in nums if x > 0]', meaning: 'Filter + map list comprehension', complexity: 'O(n)' },
      { syntax: '{v: i for i, v in enumerate(arr)}', meaning: 'Build value-to-index dict', complexity: 'O(n)' },
      { syntax: '[0] * n', meaning: 'Initialize fixed-size result array', complexity: 'O(n)' },
    ],
    relatedKeywords: ['squares of a sorted', 'product of array', 'next greater'],
  },
  'py-7': {
    cheatSheet: [
      { syntax: 'arr.sort(key=lambda x: x[0])', meaning: 'Sort by custom key (e.g. start time)', complexity: 'O(n log n)' },
      { syntax: 'sorted(zip(pos, spd), reverse=True)', meaning: 'Pair & sort descending', complexity: 'O(n log n)' },
      { syntax: 'def fn(*args, **kwargs):', meaning: 'Variable positional & keyword args', complexity: 'O(1)' },
    ],
    relatedKeywords: ['merge intervals', 'insert interval', 'car fleet', '3sum'],
  },
  'py-8': {
    cheatSheet: [
      { syntax: 'q = deque(); q.append(x); q.popleft()', meaning: 'O(1) FIFO queue push & pop front', complexity: 'O(1)' },
      { syntax: 'Counter(s) / .most_common(k)', meaning: 'Frequency map & top-k elements', complexity: 'O(n)' },
      { syntax: 'defaultdict(list)', meaning: 'Auto-initialize missing keys with []', complexity: 'O(1)' },
    ],
    relatedKeywords: ['anagram', 'group anagrams', 'sliding window maximum', 'rotting oranges', 'bfs'],
  },
  'py-9': {
    cheatSheet: [
      { syntax: 'heapq.heapify(arr)', meaning: 'Convert list to min-heap in-place', complexity: 'O(n)' },
      { syntax: 'heapq.heappush(h, x) / heappop(h)', meaning: 'Insert or pop smallest item', complexity: 'O(log n)' },
      { syntax: 'bisect.bisect_left(arr, x)', meaning: 'Binary search insertion index', complexity: 'O(log n)' },
    ],
    relatedKeywords: ['task scheduler', 'k', 'two sum ii'],
  },
  'py-10': {
    cheatSheet: [
      { syntax: '@dataclass class Node:', meaning: 'Clean data model with auto __init__', complexity: 'O(1)' },
      { syntax: 'self.stack = []', meaning: 'Instance state inside custom class', complexity: 'O(1)' },
      { syntax: 'try / except ValueError:', meaning: 'Graceful error handling', complexity: 'O(1)' },
    ],
    relatedKeywords: ['min stack', 'circular queue', 'implement queue', 'implement stack'],
  },
  'py-11': {
    cheatSheet: [
      { syntax: 'yield val', meaning: 'Produce next value lazily (O(1) memory)', complexity: 'O(1)' },
      { syntax: '(x * x for x in range(n))', meaning: 'Lazy generator expression', complexity: 'O(1) space' },
      { syntax: 'next(gen, default)', meaning: 'Advance generator safely', complexity: 'O(1)' },
    ],
    relatedKeywords: ['moving average', 'recent calls', 'stream'],
  },
  'py-12': {
    cheatSheet: [
      { syntax: '@lru_cache(maxsize=None)', meaning: 'Memoize recursive calls automatically', complexity: 'O(1) hit' },
      { syntax: 'def deco(fn): ...', meaning: 'Wrap function behavior cleanly', complexity: 'O(1)' },
    ],
    relatedKeywords: ['depth', 'diameter', 'path sum', 'validate binary search tree'],
  },
  'py-13': {
    cheatSheet: [
      { syntax: 'with resource as r:', meaning: 'Auto-cleanup via __enter__/__exit__', complexity: 'O(1)' },
      { syntax: 'match cmd: case ["push", x]:', meaning: 'Structural pattern matching (3.10+)', complexity: 'O(1)' },
    ],
    relatedKeywords: ['simplify path', 'decode string', 'basic calculator'],
  },

  // JAVA CONCEPTS
  'java-1': {
    cheatSheet: [
      { syntax: 'int / long / double / boolean', meaning: 'Core primitive types (32/64-bit)', complexity: 'O(1)' },
      { syntax: 'Integer.MIN_VALUE / MAX_VALUE', meaning: 'Sentinel min & max int bounds', complexity: 'O(1)' },
      { syntax: 'a.equals(b)', meaning: 'Value equality for Strings & Objects', complexity: 'O(n)' },
    ],
    relatedKeywords: ['largest element', 'second largest', 'missing number', 'maximum subarray'],
  },
  'java-2': {
    cheatSheet: [
      { syntax: 's.charAt(i) / s.length()', meaning: 'Read char & length of String', complexity: 'O(1)' },
      { syntax: 'new StringBuilder()', meaning: 'Mutable O(n) string builder', complexity: 'O(1) append' },
      { syntax: 'Character.isLetterOrDigit(c)', meaning: 'Alphanumeric check for palindromes', complexity: 'O(1)' },
      { syntax: 's.toCharArray()', meaning: 'Convert String to mutable char[]', complexity: 'O(n)' },
    ],
    relatedKeywords: ['palindrome', 'reverse string', 'valid anagram', 'longest substring'],
  },
  'java-3': {
    cheatSheet: [
      { syntax: 'int[] arr = new int[n];', meaning: 'Fixed-size primitive array', complexity: 'O(n)' },
      { syntax: 'Arrays.sort(arr)', meaning: 'Sort primitives in-place', complexity: 'O(n log n)' },
      { syntax: 'Arrays.sort(a, (x,y)->Integer.compare(x[0],y[0]))', meaning: 'Safe custom comparator (no overflow)', complexity: 'O(n log n)' },
    ],
    relatedKeywords: ['two sum ii', 'move zeroes', 'merge intervals', '3sum'],
  },
  'java-4': {
    cheatSheet: [
      { syntax: 'map.getOrDefault(k, 0)', meaning: 'Safe frequency lookup', complexity: 'O(1)' },
      { syntax: 'map.computeIfAbsent(k, x->new ArrayList<>())', meaning: 'Group items by key cleanly', complexity: 'O(1)' },
      { syntax: 'set.add(x) / set.contains(x)', meaning: 'Returns false if already present', complexity: 'O(1)' },
    ],
    relatedKeywords: ['two sum', 'contains duplicate', 'group anagrams', 'subarray sum'],
  },
  'java-5': {
    cheatSheet: [
      { syntax: 'Deque<Integer> st = new ArrayDeque<>();', meaning: 'Preferred Stack (push/pop/peek)', complexity: 'O(1)' },
      { syntax: 'Queue<Integer> q = new ArrayDeque<>();', meaning: 'Preferred Queue (offer/poll/peek)', complexity: 'O(1)' },
      { syntax: 'new PriorityQueue<>()', meaning: 'Min-heap (reverseOrder() for max)', complexity: 'O(log n)' },
    ],
    relatedKeywords: ['valid parentheses', 'daily temperatures', 'sliding window maximum', 'level order'],
  },
  'java-6': {
    cheatSheet: [
      { syntax: 'class TreeNode { int val; TreeNode left, right; }', meaning: 'Standard binary tree node', complexity: 'O(1)' },
      { syntax: 'record Pair(int a, int b) {}', meaning: 'Immutable data carrier (Java 16+)', complexity: 'O(1)' },
    ],
    relatedKeywords: ['maximum depth', 'invert binary tree', 'same tree', 'lowest common ancestor'],
  },
  'java-7': {
    cheatSheet: [
      { syntax: 'List<List<Integer>> res = new ArrayList<>();', meaning: 'Generic nested collection', complexity: 'O(1)' },
      { syntax: '(a, b) -> Integer.compare(a, b)', meaning: 'Lambda comparator', complexity: 'O(1)' },
    ],
    relatedKeywords: ['3sum', 'merge intervals', 'group anagrams'],
  },
  'java-8': {
    cheatSheet: [
      { syntax: 'list.stream().filter(...).map(...).toList()', meaning: 'Declarative collection pipeline', complexity: 'O(n)' },
      { syntax: 'res.stream().mapToInt(i->i).toArray()', meaning: 'Convert List<Integer> to int[]', complexity: 'O(n)' },
    ],
    relatedKeywords: ['intersection', 'squares of a sorted'],
  },
  'java-9': {
    cheatSheet: [
      { syntax: 'try (var r = ...) { ... }', meaning: 'Auto-closeable resource block', complexity: 'O(1)' },
      { syntax: 'CompletableFuture.supplyAsync(...)', meaning: 'Async non-blocking task', complexity: 'O(1)' },
    ],
    relatedKeywords: ['course schedule', 'bfs shortest path'],
  },
};
