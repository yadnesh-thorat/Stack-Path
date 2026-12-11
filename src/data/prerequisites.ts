import { Lesson, Language } from '../types';
import { PYTHON_CONCEPTS, PythonConcept } from './pythonConcepts';
import { JAVA_CONCEPTS } from './javaConcepts';
import { THEORY_QA } from './curriculum';
import { TheoryQA } from '../types';

export interface LessonPrerequisites {
  pythonConcepts: PythonConcept[];
  theoryNotes: TheoryQA[];
}

const PY_BY_ID = new Map(PYTHON_CONCEPTS.map((c) => [c.id, c]));
const JAVA_BY_ID = new Map(JAVA_CONCEPTS.map((c) => [c.id, c]));
const THEORY_BY_ID = new Map(THEORY_QA.map((t) => [t.id, t]));

export function getPrerequisitesForLesson(
  lesson: Lesson,
  language: Language = 'python'
): LessonPrerequisites {
  if (language === 'java') {
    const jIds = new Set<string>(['java-1']);
    const thIds = new Set<number>([5]);
    const text = `${lesson.title} ${lesson.concept} ${lesson.hint}`.toLowerCase();

    if (lesson.week === 1) { jIds.add('java-3'); thIds.add(6); }
    else if (lesson.week === 2) { jIds.add('java-2'); thIds.add(7); thIds.add(24); }
    else if (lesson.week === 3) { jIds.add('java-5'); thIds.add(9); thIds.add(21); }
    else if (lesson.week === 4) { jIds.add('java-5'); thIds.add(10); thIds.add(21); }
    else if (lesson.week === 5) {
      jIds.add('java-6');
      jIds.add('java-5');
      if (lesson.vizType === 'tree') { thIds.add(12); thIds.add(14); }
      else { thIds.add(10); thIds.add(14); }
    }

    if (text.includes('dict') || text.includes('set') || lesson.vizType === 'hash-map') {
      jIds.add('java-4');
      thIds.add(11);
    }
    if (lesson.vizType === 'two-pointers') thIds.add(22);
    if (lesson.vizType === 'sliding-window') thIds.add(23);
    if (text.includes('kadane') || text.includes('maximum subarray')) thIds.add(25);

    return {
      pythonConcepts: Array.from(jIds)
        .map((id) => JAVA_BY_ID.get(id))
        .filter((x): x is PythonConcept => Boolean(x)),
      theoryNotes: Array.from(thIds)
        .map((id) => THEORY_BY_ID.get(id))
        .filter((x): x is TheoryQA => Boolean(x)),
    };
  }
  const pyIds = new Set<string>();
  const thIds = new Set<number>();

  // Always helpful baseline for complexity
  thIds.add(5); // Big O notation

  const text = `${lesson.title} ${lesson.concept} ${lesson.hint} ${lesson.code}`.toLowerCase();

  // Week-level defaults
  if (lesson.week === 1) {
    pyIds.add('py-4'); // Lists & Tuples
    thIds.add(6); // Array
  } else if (lesson.week === 2) {
    pyIds.add('py-2'); // Strings & Slicing
    thIds.add(7); // String
    thIds.add(24); // Mutable vs Immutable
  } else if (lesson.week === 3) {
    pyIds.add('py-4'); // Lists as Stack
    thIds.add(9); // Stack
    thIds.add(21); // Stack vs Queue
  } else if (lesson.week === 4) {
    pyIds.add('py-8'); // collections (deque)
    thIds.add(10); // Queue
    thIds.add(21); // Stack vs Queue
  } else if (lesson.week === 5) {
    pyIds.add('py-8'); // collections (deque / defaultdict)
    if (lesson.vizType === 'tree') {
      thIds.add(12); // Tree
      thIds.add(14); // Recursion
      if (text.includes('bst') || text.includes('binary search tree')) {
        thIds.add(13); // BST
      }
    } else {
      thIds.add(10); // Queue / BFS
      thIds.add(14); // Recursion / DFS
    }
  }

  // Pattern / keyword-specific Python & Theory prerequisites
  if (text.includes('enumerate') || text.includes('range(')) {
    pyIds.add('py-3'); // Control Flow & Loops
  }
  if (text.includes('dict') || text.includes('set(') || text.includes('seen') || lesson.vizType === 'hash-map') {
    pyIds.add('py-5'); // Dicts & Sets
    thIds.add(11); // Hash map
  }
  if (text.includes('counter') || text.includes('defaultdict') || text.includes('deque')) {
    pyIds.add('py-8'); // collections
  }
  if (text.includes('lambda') || text.includes('.sort(') || text.includes('sorted(')) {
    pyIds.add('py-7'); // Functions & Lambdas
  }
  if (text.includes('two pointer') || lesson.vizType === 'two-pointers' || lesson.day === 2 || lesson.day === 3) {
    thIds.add(22); // Two-pointer technique
  }
  if (text.includes('sliding window') || lesson.vizType === 'sliding-window' || lesson.day === 10 || lesson.day === 11) {
    thIds.add(23); // Sliding window technique
  }
  if (text.includes('kadane') || text.includes('maximum subarray')) {
    thIds.add(25); // Kadane's algorithm
  }
  if (text.includes('float(\'-inf\')') || text.includes('//') || text.includes('%')) {
    pyIds.add('py-1'); // Variables & Core Types
  }
  if (text.includes('[x for') || text.includes('for x in')) {
    pyIds.add('py-6'); // Comprehensions
  }

  return {
    pythonConcepts: Array.from(pyIds)
      .map((id) => PY_BY_ID.get(id))
      .filter((x): x is PythonConcept => Boolean(x)),
    theoryNotes: Array.from(thIds)
      .map((id) => THEORY_BY_ID.get(id))
      .filter((x): x is TheoryQA => Boolean(x)),
  };
}
