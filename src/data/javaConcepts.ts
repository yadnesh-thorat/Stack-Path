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
  // GRANULAR CORE & OOP TOPICS
  {
    id: 'java-10',
    level: 'Beginner',
    category: '1. Java Core & OOP',
    title: 'Java Data Types, Type Casting & `Math`',
    summary:
      'Java has 8 primitive types (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`). Widening casting (`int -> double`) is automatic; narrowing (`double -> int`) requires an explicit cast.',
    keyPoints: [
      'Use `int` (32-bit) for normal integers and `long` (`100L`, 64-bit) when sums/products can exceed `2.14e9`.',
      'Use `(double) a / b` to avoid integer division truncation (`7 / 2 == 3` in Java!).',
      '`Math.max`, `Math.min`, `Math.abs`, `Math.sqrt`, and `Math.pow` are built-in.',
    ],
    code: `public class Main {
    public static void main(String[] args) {
        int a = 7, b = 2;
        double exact = (double) a / b;
        int truncated = (int) 9.85;
        System.out.println("int div: " + (a / b) + " | exact: " + exact);
        System.out.println("narrowed: " + truncated + " | max: " + Math.max(a, b));
    }
}`,
    expectedOutput: `int div: 3 | exact: 3.5
narrowed: 9 | max: 7`,
    gotcha: '`7 / 2` evaluates to `3` before being assigned to a `double`! Always cast one operand first: `(double) 7 / 2`.',
  },
  {
    id: 'java-11',
    level: 'Beginner',
    category: '1. Java Core & OOP',
    title: 'Java Operators, `switch` Expressions & Loops (`for`, `while`, `for-each`)',
    summary:
      'Java supports arithmetic, logical (`&&`, `||`, `!`), ternary (`a > b ? a : b`), bitwise (`&`, `|`, `^`, `<<`, `>>`), modern `switch` arrow expressions, and `for` / `while` / enhanced `for-each` loops.',
    keyPoints: [
      'Use enhanced `for (int x : nums)` when you only need values; use `for (int i = 0; i < n; i++)` when you need indices.',
      'Modern `switch` (`case 1 -> "One";`) needs no `break` and prevents fall-through bugs.',
    ],
    code: `public class Main {
    public static void main(String[] args) {
        int[] nums = {2, 4, 6};
        int sum = 0;
        for (int x : nums) sum += x;
        String label = switch (sum) {
            case 12 -> "Twelve";
            default -> "Other";
        };
        System.out.println("Sum=" + sum + ", Label=" + label);
    }
}`,
    expectedOutput: `Sum=12, Label=Twelve`,
  },
  {
    id: 'java-12',
    level: 'Beginner',
    category: '1. Java Core & OOP',
    title: 'Java String Formatting, `Scanner` Input & `try-catch-finally`',
    summary:
      'Format output with `String.format` or `"%s: %.2f".formatted(...)`, parse user input with `Scanner`, and handle runtime errors safely with `try` / `catch` / `finally`.',
    keyPoints: [
      '`"%.2f".formatted(98.456)` formats floating-point numbers cleanly to 2 decimals.',
      '`finally` runs whether an exception occurred or not.',
    ],
    code: `public class Main {
    public static void main(String[] args) {
        String msg = "%s score: %.2f".formatted("LayerUp", 98.456);
        System.out.println(msg);
        try {
            int n = Integer.parseInt("abc");
            System.out.println(n);
        } catch (NumberFormatException e) {
            System.out.println("Invalid int input");
        } finally {
            System.out.println("Cleanup done");
        }
    }
}`,
    expectedOutput: `LayerUp score: 98.46
Invalid int input
Cleanup done`,
  },
  {
    id: 'java-13',
    level: 'Intermediate',
    category: '4. Design & OOP',
    title: 'Java OOP: Classes, Objects, Constructors & `this`',
    summary:
      'Classes define fields and methods; constructors initialize new objects; `this` refers to the current object instance to disambiguate shadowed parameters.',
    keyPoints: [
      'Constructor overloading lets a class provide default and parameterized constructors via `this(...)`.',
      'Fields default to `0`, `false`, or `null` if not initialized explicitly.',
    ],
    code: `class Student {
    String name;
    int score;
    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }
    String status() {
        return name + ": " + (score >= 40 ? "Pass" : "Fail");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Aarav", 88);
        System.out.println(s.status());
    }
}`,
    expectedOutput: `Aarav: Pass`,
  },
  {
    id: 'java-14',
    level: 'Intermediate',
    category: '4. Design & OOP',
    title: 'Java Modifiers, Encapsulation (`private`) & `static`',
    summary:
      'Encapsulation hides internal fields with `private` and exposes controlled getters/setters. `static` members belong to the class itself rather than any single instance.',
    keyPoints: [
      '`private` restricts access to inside the class; `protected` allows subclasses and same-package classes.',
      '`static` methods cannot access `this` or instance fields directly.',
    ],
    code: `class Account {
    static String bank = "LayerUp Bank";
    private int balance;
    Account(int balance) { this.balance = Math.max(0, balance); }
    public int getBalance() { return balance; }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account(500);
        System.out.println(Account.bank + " | Balance: " + a.getBalance());
    }
}`,
    expectedOutput: `LayerUp Bank | Balance: 500`,
  },
  {
    id: 'java-15',
    level: 'Intermediate',
    category: '4. Design & OOP',
    title: 'Java Inheritance, Polymorphism (`@Override`), `super` & `abstract`',
    summary:
      'Subclasses extend a parent (`class Rect extends Shape`), call parent constructors/methods with `super`, and override behavior (`@Override`) for runtime polymorphism.',
    keyPoints: [
      'An `abstract class` can hold both concrete methods and abstract methods that subclasses must implement.',
      'Always annotate overridden methods with `@Override` so the compiler catches signature typos.',
    ],
    code: `abstract class Shape {
    abstract double area();
}

class Rect extends Shape {
    double w, h;
    Rect(double w, double h) { this.w = w; this.h = h; }
    @Override double area() { return w * h; }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Rect(4, 5);
        System.out.println("Area: " + s.area());
    }
}`,
    expectedOutput: `Area: 20.0`,
  },
  {
    id: 'java-16',
    level: 'Advanced',
    category: '4. Design & OOP',
    title: 'Java Interfaces, `enum`, Inner Classes, `LocalDate` & `RegEx`',
    summary:
      'Interfaces define contracts (supporting multiple implementation), `enum` models fixed constants with methods, and `java.time.LocalDate` + `java.util.regex` handle dates and pattern matching.',
    keyPoints: [
      'A class can `extend` only one class, but `implements` multiple interfaces.',
      '`java.time.LocalDate` is immutable and thread-safe (unlike legacy `java.util.Date`).',
    ],
    code: `import java.time.LocalDate;

enum Level { EASY, MEDIUM, HARD }

public class Main {
    public static void main(String[] args) {
        Level lvl = Level.MEDIUM;
        LocalDate today = LocalDate.of(2026, 12, 14);
        boolean hasDigits = "Day14".matches(".*\\\\d+.*");
        System.out.println(lvl + " | " + today + " | digits=" + hasDigits);
    }
}`,
    expectedOutput: `MEDIUM | 2026-12-14 | digits=true`,
  },
  {
    id: 'java-17',
    level: 'Advanced',
    category: '5. Concurrency & Internals',
    title: 'Java Wrapper Classes, Autoboxing & Modern File I/O',
    summary:
      'Wrapper classes (`Integer`, `Double`, `Boolean`) box primitives into objects for Collections (`List<Integer>`). Java 11+ `Files.readString` / `Files.writeString` simplify file handling.',
    keyPoints: [
      'Avoid unnecessary autoboxing inside tight loops (`long sum` instead of `Long sum`).',
      'Use `Integer.parseInt("42")` for primitives and `Integer.valueOf("42")` for `Integer` objects.',
    ],
    code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> list = List.of(10, 20, 30); // autoboxed ints
        int sum = 0;
        for (int x : list) sum += x; // unboxed to int
        System.out.println("Sum=" + sum + " | Parsed=" + Integer.parseInt("42"));
    }
}`,
    expectedOutput: `Sum=60 | Parsed=42`,
  },
];
