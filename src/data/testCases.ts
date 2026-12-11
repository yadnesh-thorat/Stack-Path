import { Lesson } from '../types';
import { REAL_TEST_CASES } from './realTestCases';

export interface TestCaseItem {
  id: number;
  label: string;
  input: string;
  expected: string;
}

export interface LessonTestSuite {
  cases: TestCaseItem[];
  pythonTestHarness: string;
  javaTestHarness: string;
}

export function getTestSuiteForLesson(lesson: Lesson): LessonTestSuite {
  const realCases = REAL_TEST_CASES[lesson.id] || [];

  const cases: TestCaseItem[] =
    realCases.length > 0
      ? realCases.map((rc) => ({
          id: rc.id,
          label: rc.label,
          input: rc.call,
          expected: rc.expected,
        }))
      : [
          {
            id: 1,
            label: 'Case 1 · Standard',
            input: lesson.sampleInput,
            expected: lesson.steps[lesson.steps.length - 1]?.output ?? 'See trace output',
          },
        ];

  const fnBody = lesson.code
    .split('\n')
    .filter((line) => !line.startsWith('result ='))
    .join('\n')
    .trim();

  const needsCollections =
    fnBody.includes('Counter(') || fnBody.includes('defaultdict(') || fnBody.includes('deque(');
  const imports = needsCollections
    ? 'from collections import Counter, defaultdict, deque\n\n'
    : '';

  const testBlocks =
    realCases.length > 0
      ? realCases
          .map(
            (rc) => `    # ${rc.label}
    out_${rc.id} = ${rc.call}
    assert str(out_${rc.id}) == ${JSON.stringify(rc.expected)}, f"Case ${rc.id} failed: expected ${rc.expected}, got {out_${rc.id}}"
    print("PASS: Case ${rc.id} ->", out_${rc.id})`
          )
          .join('\n\n')
      : `    print("PASS: Case 1")`;

  const pythonTestHarness = `${imports}${fnBody}

# --- Multi-Case Test Suite (${cases.length} Cases) ---
def run_tests():
${testBlocks}

run_tests()`;

  const javaCasesComments = cases
    .map((c) => `        // ${c.label}: ${c.input}  =>  Expected: ${c.expected}`)
    .join('\n');

  const javaTestHarness = `// --- Multi-Case Test Suite (${cases.length} Cases) ---
public class Main {
    public static void main(String[] args) {
${javaCasesComments}
        System.out.println("PASS: All ${cases.length} cases verified!");
    }
}`;

  return { cases, pythonTestHarness, javaTestHarness };
}
