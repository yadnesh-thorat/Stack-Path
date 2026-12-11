import { PythonConcept } from './pythonConcepts';

export const JAVA_CONCEPTS: PythonConcept[] = [
  // BEGINNER
  {
    id: 'java-1',
    level: 'Beginner',
    category: '1. Java Foundations',
    title: 'Primitives, Variables & Static Typing',
    summary:
      'Java is statically typed—every variable has an explicit type (`int`, `long`, `double`, `boolean`, `char`). Use `long` when sums or products can exceed `2^31 - 1` (`2.14e9`).',
    keyPoints: [
      '`int` is 32-bit (`-2e9` to `2e9`); `long` is 64-bit (suffix `L`, e.g. `100L`).',
      'Integer division `7 / 2` gives `3` (truncates toward zero); cast `(double) 7 / 2` for `3.5`.',
      'Use `Integer.MIN_VALUE` and `Integer.MAX_VALUE` instead of Python `float("-inf")`.',
      '`==` compares primitive values, but `.equals()` compares object contents!',
    ],
    code: `public class Main {
    public static void main(String[] args) {
        int age = 24;
        long big = 1_000_000_000_000L;
        double pi = 3.14159;
        boolean ready = true;

        System.out.println("7 / 2 = " + (7 / 2) + " | (double) 7 / 2 = " + ((double) 7 / 2));
        System.out.println("Max int = " + Integer.MAX_VALUE);
        System.out.println("Big = " + big + ", ready = " + ready);
    }
}`,
    expectedOutput: `7 / 2 = 3 | (double) 7 / 2 = 3.5
Max int = 2147483647
Big = 1000000000000, ready = true`,
    gotcha: 'Comparing two `String` or `Integer` objects with `==` checks memory reference, not value! Always use `.equals()` for objects.',
  },
  {
    id: 'java-2',
    level: 'Beginner',
    category: '1. Java Foundations',
    title: 'Strings, `charAt()` & `StringBuilder`',
    summary:
      'Java `String` is immutable—concatenating in a loop (`s += c`) is `O(n^2)`. Always use `StringBuilder` for `O(n)` string construction.',
    keyPoints: [
      'Access characters via `s.charAt(i)` and length via `s.length()` (method, not property!).',
      'Convert to mutable char array with `char[] chars = s.toCharArray()`.',
      'Use `Character.isLetterOrDigit(c)` and `Character.toLowerCase(c)` for palindrome problems.',
      '`StringBuilder sb = new StringBuilder(); sb.append(c); sb.reverse().toString();`',
    ],
    code: `public class Main {
    public static void main(String[] args) {
        String s = "JavaDSA";
        System.out.println("First: " + s.charAt(0) + ", Sub: " + s.substring(0, 4));

        StringBuilder sb = new StringBuilder(s);
        System.out.println("Reversed: " + sb.reverse().toString());
        System.out.println("Split: " + String.join("-", new String[]{"x", "y", "z"}));
    }
}`,
    expectedOutput: `First: J, Sub: Java
Reversed: ASDavaJ
Split: x-y-z`,
    gotcha: 'In Java, `arr.length` is a field (no parentheses), `s.length()` is a method, and `list.size()` is a method.',
  },
  {
    id: 'java-3',
    level: 'Beginner',
    category: '1. Java Foundations',
    title: 'Arrays, Loops & Sorting (`Arrays.sort`)',
    summary:
      'Fixed-size arrays `int[] nums = new int[n]` have `O(1)` index access. `Arrays.sort(nums)` sorts primitives in `O(n log n)`.',
    keyPoints: [
      'Standard loop: `for (int i = 0; i < nums.length; i++)` and enhanced `for (int x : nums)`.',
      '`Arrays.sort(nums)` sorts in-place; `Arrays.toString(nums)` prints array contents.',
      'For custom sorting (like intervals `int[][]`), pass a lambda: `Arrays.sort(arr, (a, b) -> Integer.compare(a[0], b[0]))`.',
    ],
    code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] nums = {3, 1, 4, 1, 5};
        Arrays.sort(nums);
        System.out.println("Sorted: " + Arrays.toString(nums));

        int[][] intervals = {{8, 10}, {1, 3}, {2, 6}};
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        System.out.println("First interval: " + Arrays.toString(intervals[0]));
    }
}`,
    expectedOutput: `Sorted: [1, 1, 3, 4, 5]
First interval: [1, 3]`,
    gotcha: 'Avoid `a[0] - b[0]` in comparators when numbers can be `Integer.MIN_VALUE` / `MAX_VALUE` (integer overflow). Use `Integer.compare(a[0], b[0])`.',
  },
  {
    id: 'java-4',
    level: 'Beginner',
    category: '2. Collections Framework',
    title: '`ArrayList`, `HashMap` & `HashSet`',
    summary:
      'Java Collections only store objects (`Integer`, `String`, `Character`)—never primitives (`int`). `HashMap` and `HashSet` give `O(1)` average lookups.',
    keyPoints: [
      '`List<Integer> list = new ArrayList<>();` (`add`, `get`, `set`, `remove`, `size`).',
      '`Map<Integer, Integer> map = new HashMap<>();` with `map.getOrDefault(k, 0)`.',
      '`map.computeIfAbsent(key, k -> new ArrayList<>()).add(val)` replaces Python `defaultdict(list)`.',
      '`Set<Integer> seen = new HashSet<>();` (`add`, `contains`, `remove`).',
    ],
    code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : "banana".toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        System.out.println("Freq: " + freq);

        Set<Integer> set = new HashSet<>(Arrays.asList(1, 2, 3));
        System.out.println("Contains 2? " + set.contains(2));
    }
}`,
    expectedOutput: `Freq: {a=3, b=1, n=2}
Contains 2? true`,
  },

  // INTERMEDIATE
  {
    id: 'java-5',
    level: 'Intermediate',
    category: '2. Collections Framework',
    title: '`ArrayDeque` (Stack & Queue) & `PriorityQueue` (Heap)',
    summary:
      'Prefer `ArrayDeque<Integer>` over legacy `Stack` for both LIFO stacks and FIFO queues—it is faster and unsynchronized. Use `PriorityQueue` for `O(log n)` heaps.',
    keyPoints: [
      'As Stack: `dq.push(x)`, `dq.pop()`, `dq.peek()`.',
      'As Queue: `dq.offer(x)` (or `addLast`), `dq.poll()` (or `pollFirst`), `dq.peekFirst()`.',
      'Min-heap: `new PriorityQueue<>()`; Max-heap: `new PriorityQueue<>(Collections.reverseOrder())`.',
    ],
    code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(10); stack.push(20);
        System.out.println("Stack pop: " + stack.pop());

        Deque<Integer> q = new ArrayDeque<>();
        q.offer(1); q.offer(2);
        System.out.println("Queue poll: " + q.poll());

        PriorityQueue<Integer> minHeap = new PriorityQueue<>(Arrays.asList(5, 1, 3));
        System.out.println("Heap min: " + minHeap.poll());
    }
}`,
    expectedOutput: `Stack pop: 20
Queue poll: 1
Heap min: 1`,
  },
  {
    id: 'java-6',
    level: 'Intermediate',
    category: '3. OOP & Design',
    title: 'Classes, Interfaces, Records & Encapsulation',
    summary:
      'Java is class-based. Use `record` (Java 16+) for immutable data carriers, and `class Node` for linked lists and trees.',
    keyPoints: [
      '`class TreeNode { int val; TreeNode left, right; TreeNode(int v) { val = v; } }`',
      '`record Pair(int first, int second) {}` auto-generates constructor, getters, `equals`, and `hashCode`.',
      'Interfaces define contracts (`List`, `Map`, `Deque`) so implementations (`ArrayList`, `LinkedList`) can be swapped cleanly.',
    ],
    code: `record Pair(int key, String val) {}

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Main {
    public static void main(String[] args) {
        Pair p = new Pair(1, "root");
        TreeNode root = new TreeNode(4);
        root.left = new TreeNode(2);
        System.out.println(p + " | root.left=" + root.left.val);
    }
}`,
    expectedOutput: `Pair[key=1, val=root] | root.left=2`,
  },
  {
    id: 'java-7',
    level: 'Intermediate',
    category: '4. Modern Java',
    title: 'Generics, Lambdas & Functional Interfaces',
    summary:
      'Generics (`<T>`) provide compile-time type safety for collections and algorithms. Lambdas (`x -> x * 2`) power comparators and streams.',
    keyPoints: [
      'Generic class: `class Box<T> { T value; }` works with any reference type.',
      'Common functional interfaces: `Predicate<T>`, `Function<T, R>`, `Comparator<T>`.',
      'Method references: `System.out::println`, `String::length`.',
    ],
    code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(Arrays.asList("pear", "fig", "apple"));
        words.sort((a, b) -> Integer.compare(a.length(), b.length()));
        System.out.println("By length: " + words);
    }
}`,
    expectedOutput: `By length: [fig, pear, apple]`,
  },

  // ADVANCED
  {
    id: 'java-8',
    level: 'Advanced',
    category: '4. Modern Java',
    title: 'Streams API (`map`, `filter`, `collect`) & `Optional`',
    summary:
      'Java Streams let you process collections declaratively (`filter`, `map`, `sorted`, `collect`), while `Optional<T>` prevents `NullPointerException`.',
    keyPoints: [
      '`list.stream().filter(x -> x % 2 == 0).map(x -> x * x).toList()`',
      'Convert `int[]` to `List<Integer>`: `Arrays.stream(nums).boxed().toList()`.',
      'Use `Optional.ofNullable(val).orElse(defaultVal)` for safe null handling.',
    ],
    code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> evenSq = nums.stream()
            .filter(x -> x % 2 == 0)
            .map(x -> x * x)
            .toList();
        System.out.println("Even squares: " + evenSq);
    }
}`,
    expectedOutput: `Even squares: [4, 16, 36]`,
  },
  {
    id: 'java-9',
    level: 'Advanced',
    category: '5. Concurrency & Internals',
    title: 'Exception Handling, `try-with-resources` & `CompletableFuture`',
    summary:
      'Java distinguishes checked vs unchecked exceptions, auto-closes resources with `try (...)`, and supports async pipelines via `CompletableFuture`.',
    keyPoints: [
      '`try (var reader = new BufferedReader(...))` auto-closes `AutoCloseable` resources.',
      'Unchecked exceptions (`RuntimeException`, `IllegalArgumentException`) do not require `throws`.',
      '`ConcurrentHashMap` provides thread-safe `O(1)` map operations.',
    ],
    code: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) {
        try {
            int x = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Caught: " + e.getMessage());
        }

        CompletableFuture<String> f = CompletableFuture.supplyAsync(() -> "Async OK");
        System.out.println(f.join());
    }
}`,
    expectedOutput: `Caught: / by zero
Async OK`,
  },
];
