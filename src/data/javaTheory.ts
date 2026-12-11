import { TheoryQA } from '../types';
import { TheoryDeepDive } from './theoryExtras';

export const JAVA_OOP_THEORY: TheoryQA[] = [
  { id: 101, question: 'What is Java and what are its main features?', answer: 'Java is a high-level, object-oriented, strongly typed language designed around "Write Once, Run Anywhere" (WORA) via bytecode and the JVM, with automatic garbage collection, multithreading, and rich standard libraries.' },
  { id: 102, question: 'What is the difference between JDK, JRE and JVM?', answer: 'JVM executes compiled bytecode on an OS. JRE = JVM + core libraries to run Java apps. JDK = JRE + compiler (`javac`) and debugger to develop Java apps.' },
  { id: 103, question: 'What is a class and an object?', answer: 'A Class is a blueprint defining fields and methods. An Object is a concrete instance created in heap memory using `new`.' },
  { id: 104, question: 'What are the four pillars of OOP?', answer: '1. Encapsulation (hide state), 2. Abstraction (expose contracts), 3. Inheritance (reuse via `extends`), 4. Polymorphism (many forms via overloading/overriding).' },
  { id: 105, question: 'What is encapsulation?', answer: 'Bundling fields and methods in a class while marking fields `private` and exposing controlled `public` getters/setters to protect data integrity.' },
  { id: 106, question: 'What is abstraction?', answer: 'Hiding complex internal implementation details and exposing only essential behavior via `abstract` classes and `interface`s.' },
  { id: 107, question: 'What is inheritance?', answer: 'Allows a subclass to acquire fields and methods of a superclass using `extends`, creating an "is-a" relationship (`Dog extends Animal`).' },
  { id: 108, question: 'What is polymorphism?', answer: 'Allows one method name or interface to behave differently: compile-time (method overloading) and runtime (method overriding via `Animal a = new Dog()`).' },
  { id: 109, question: 'What is method overloading?', answer: 'Defining multiple methods in the same class with the same name but different parameter lists (resolved at compile time).' },
  { id: 110, question: 'What is method overriding?', answer: 'When a subclass provides its own `@Override` implementation of a method with the exact same signature as its parent class (resolved at runtime).' },
  { id: 111, question: 'What is the difference between an abstract class and an interface?', answer: 'Abstract class can have constructors, state fields, and concrete/abstract methods (single `extends`). Interface defines a contract (multiple `implements`, `default`/`static` methods).' },
  { id: 112, question: 'What is a constructor?', answer: 'A special block with the same name as the class and no return type, called automatically by `new` to initialize object fields.' },
  { id: 113, question: 'What is the difference between `this` and `super`?', answer: '`this` refers to the current object instance (`this.val`, `this()`). `super` refers to the immediate parent class (`super.method()`, `super()`).' },
  { id: 114, question: 'What is the difference between `==` and `equals()`?', answer: '`==` compares memory references for objects (and values for primitives). `equals()` compares logical contents—always use `.equals()` for `String`s.' },
  { id: 115, question: 'What is the difference between `String`, `StringBuilder` and `StringBuffer`?', answer: '`String` is immutable. `StringBuilder` is mutable and fast (not thread-safe). `StringBuffer` is mutable and thread-safe (`synchronized`).' },
  { id: 116, question: 'What are access modifiers in Java?', answer: '`private` (same class), `default` (same package), `protected` (same package + subclasses), `public` (everywhere).' },
  { id: 117, question: 'What does `static` mean in Java?', answer: '`static` members belong to the class itself rather than any object instance, shared across all instances (`ClassName.member`).' },
  { id: 118, question: 'What does `final` mean in Java?', answer: '`final` variable = constant; `final` method = cannot be overridden; `final` class = cannot be extended (e.g. `String`).' },
  { id: 119, question: 'What is exception handling?', answer: 'Using `try`, `catch`, `finally`, `throw`, and `throws` to handle runtime errors gracefully and clean up resources.' },
  { id: 120, question: 'What is the difference between checked and unchecked exceptions?', answer: 'Checked (`IOException`, `SQLException`) are verified at compile time. Unchecked (`RuntimeException`, `NullPointerException`) occur at runtime.' },
  { id: 121, question: 'What is the difference between `throw` and `throws`?', answer: '`throw` explicitly throws an exception inside a method (`throw new IllegalArgumentException()`). `throws` declares exceptions in a method signature.' },
  { id: 122, question: 'What is garbage collection?', answer: 'Automatic JVM memory management that identifies and frees unreachable objects on the heap.' },
  { id: 123, question: 'What is the difference between stack and heap memory?', answer: 'Stack stores method frames, primitives, and references (fast, thread-local). Heap stores actual objects created with `new` (shared, GC-managed).' },
  { id: 124, question: 'What is the Java Collections Framework?', answer: 'Unified `java.util` interfaces (`List`, `Set`, `Queue`, `Map`) and implementations (`ArrayList`, `HashSet`, `HashMap`, `ArrayDeque`).' },
  { id: 125, question: 'What is the difference between `ArrayList` and `LinkedList`?', answer: '`ArrayList` is backed by a dynamic array (`O(1)` index read, `O(n)` middle insert). `LinkedList` is a doubly linked list (`O(n)` read, `O(1)` end insert).' },
];

export function getJavaTheoryDeepDive(qa: TheoryQA): TheoryDeepDive {
  const q = qa.question.toLowerCase();
  let snippet = `public class Main {\n    public static void main(String[] args) {\n        System.out.println("${qa.question.replace(/"/g, '\\"')}");\n    }\n}`;
  let out = qa.question;
  let analogy = qa.answer;

  if (q.includes('jdk')) {
    snippet = `// 1. Write Main.java\n// 2. JDK compiles: javac Main.java -> Main.class (bytecode)\n// 3. JVM runs:     java Main`;
    out = 'WORA: Bytecode runs on any OS with a JVM';
  } else if (q.includes('encapsulation')) {
    snippet = `class Account {\n    private double balance = 0;\n    public void deposit(double amt) { if (amt > 0) balance += amt; }\n    public double getBalance() { return balance; }\n}`;
    out = 'balance stays protected via private + validation';
  } else if (q.includes('abstract class') || q.includes('abstraction')) {
    snippet = `interface Payment { void pay(int amt); }\nclass CardPayment implements Payment {\n    public void pay(int amt) { System.out.println("Paid $" + amt); }\n}`;
    out = 'Paid $100';
  } else if (q.includes('overloading') || q.includes('overriding') || q.includes('polymorphism')) {
    snippet = `class Animal { void speak() { System.out.println("..."); } }\nclass Dog extends Animal {\n    @Override void speak() { System.out.println("Woof!"); }\n}\nAnimal a = new Dog(); a.speak();`;
    out = 'Woof!';
  } else if (q.includes('equals')) {
    snippet = `String a = new String("hi");\nString b = new String("hi");\nSystem.out.println(a == b);       // false (different objects)\nSystem.out.println(a.equals(b));  // true  (same content)`;
    out = 'false\ntrue';
  } else if (q.includes('stringbuilder')) {
    snippet = `StringBuilder sb = new StringBuilder();\nfor (int i = 0; i < 3; i++) sb.append(i);\nSystem.out.println(sb.toString());`;
    out = '012';
  } else if (q.includes('exception') || q.includes('throw')) {
    snippet = `try {\n    int x = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println("Caught: " + e.getMessage());\n} finally {\n    System.out.println("Always runs");\n}`;
    out = 'Caught: / by zero\nAlways runs';
  } else if (q.includes('arraylist')) {
    snippet = `List<Integer> arr = new ArrayList<>(List.of(10, 20, 30));\nSystem.out.println("O(1) get(1): " + arr.get(1));`;
    out = 'O(1) get(1): 20';
  }

  return {
    analogy,
    keyRules: [
      qa.answer,
      'Always prefer clean, readable OOP design and interface-based programming (`List<T> list = new ArrayList<>()`).',
    ],
    commonMistake: q.includes('equals')
      ? 'Using `==` to compare two `String` objects in Java.'
      : q.includes('stringbuilder')
      ? 'Concatenating `String` with `+=` inside a loop (`O(n^2)`).'
      : 'Ignoring null checks (`NullPointerException`) or catching overly broad `Exception` without handling.',
    pythonSnippet: `# Equivalent concept in Python\nprint("${qa.question.replace(/"/g, '\\"')}")`,
    pythonOutput: out,
    javaSnippet: snippet,
    javaOutput: out,
    complexity: 'Java & OOP Core',
    keywords: ['min stack', 'maximum depth', 'valid parentheses', 'two sum'],
  };
}
