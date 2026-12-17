export interface DataQaChartBar {
  label: string;
  value: number;
  display: string;
  tone?: 'accent' | 'ok' | 'warn';
}

export interface DataQaPracticeQuestion {
  level: 'Basic' | 'Intermediate' | 'Advanced';
  question: string;
  hint: string;
  starterCode: string;
  expectedOutput: string;
}

export interface DataQaOneLiner {
  q: string;
  a: string;
}

export interface DataQaTopicExtra {
  chartTitle: string;
  chartType: 'bar' | 'trend';
  chartData: DataQaChartBar[];
  chartCaption: string;
  questions: DataQaPracticeQuestion[];
  oneLiners?: DataQaOneLiner[];
}

export const DATA_QA_EXTRAS: Record<number, DataQaTopicExtra> = {
  1: {
    chartTitle: 'Department Salary & Missing Count (EDA Visual)',
    chartType: 'bar',
    chartData: [
      { label: 'Eng (Avg)', value: 90, display: '$90k', tone: 'accent' },
      { label: 'Sales (Avg)', value: 60, display: '$60k', tone: 'ok' },
      { label: 'Missing Sal', value: 33, display: '33% null', tone: 'warn' },
    ],
    chartCaption: 'EDA immediately surfaces missing values (33% null in sal) and group differences before modeling.',
    oneLiners: [
      { q: 'MCAR vs MAR vs MNAR?', a: 'Missing Completely At Random, Missing At Random (depends on other cols), Missing Not At Random (depends on itself).' },
      { q: 'Mean vs Median imputation?', a: 'Use Median when data has outliers or is skewed; Mean only for symmetric distributions.' },
      { q: 'Why check df.info() before df.describe()?', a: 'df.info() catches wrong dtypes (e.g., numbers stored as strings) and null counts immediately.' },
      { q: '1.5 × IQR rule?', a: 'Values < Q1 - 1.5·IQR or > Q3 + 1.5·IQR are flagged as statistical outliers.' },
    ],
    questions: [
      {
        level: 'Basic',
        question: 'Inspect shape, column dtypes, and missing value counts for a DataFrame.',
        hint: 'Use df.shape, df.dtypes, and df.isna().sum().',
        starterCode: `import pandas as pd
df = pd.DataFrame({"dept": ["Eng", "Sales", "Eng"], "sal": [90, 60, None]})
print("Shape:", df.shape)
print("Nulls:\\n", df.isna().sum())`,
        expectedOutput: 'Shape: (3, 2)\nNulls:\ndept    0\nsal     1',
      },
      {
        level: 'Intermediate',
        question: 'Impute missing salary values using the median of each department.',
        hint: 'Combine df.groupby("dept")["sal"].transform("median") with fillna().',
        starterCode: `import pandas as pd
df = pd.DataFrame({"dept": ["Eng", "Sales", "Eng"], "sal": [90, 60, None]})
df["sal"] = df["sal"].fillna(df.groupby("dept")["sal"].transform("median"))
print(df)`,
        expectedOutput: '   dept   sal\n0   Eng  90.0\n1 Sales  60.0\n2   Eng  90.0',
      },
      {
        level: 'Advanced',
        question: 'Flag outlier rows whose salary exceeds 1.5x IQR above Q3.',
        hint: 'Compute Q1 = df["sal"].quantile(0.25), Q3 = df["sal"].quantile(0.75), IQR = Q3 - Q1.',
        starterCode: `import pandas as pd
s = pd.Series([50, 55, 60, 62, 65, 190])
q1, q3 = s.quantile(0.25), s.quantile(0.75)
iqr = q3 - q1
print("Outliers:", s[s > q3 + 1.5 * iqr].tolist())`,
        expectedOutput: 'Outliers: [190]',
      },
    ],
  },
  2: {
    chartTitle: 'Speed Comparison: NumPy Vectorized vs Python Loop (1M items)',
    chartType: 'bar',
    chartData: [
      { label: 'Python for-loop', value: 100, display: '~120 ms', tone: 'warn' },
      { label: 'List Comp', value: 54, display: '~65 ms', tone: 'accent' },
      { label: 'NumPy Vector', value: 2.5, display: '~3 ms', tone: 'ok' },
    ],
    chartCaption: 'NumPy C-contiguous SIMD vectorization runs ~40x faster than Python loops.',
    oneLiners: [
      { q: 'Why is NumPy faster than Python lists?', a: 'Contiguous homogeneous C memory + SIMD vectorized operations (no per-element type-check overhead).' },
      { q: 'What is Broadcasting?', a: 'NumPy automatically expands smaller array shapes (e.g., scalar or 1D) to match larger arrays without copying.' },
      { q: 'View vs Copy in NumPy?', a: 'Slicing returns a memory View (mutating it mutates original); .copy() or fancy indexing creates a new array.' },
      { q: 'np.where() vs Python if/else?', a: 'np.where(cond, a, b) applies element-wise conditions across millions of values in C speed.' },
    ],
    questions: [
      {
        level: 'Basic',
        question: 'Create a 1D NumPy array [1..5] and compute its vectorized square and mean.',
        hint: 'Use np.array(...) ** 2 and arr.mean().',
        starterCode: `import numpy as np
a = np.array([1, 2, 3, 4, 5])
print("Squares:", a ** 2, "| Mean:", a.mean())`,
        expectedOutput: 'Squares: [ 1  4  9 16 25] | Mean: 3.0',
      },
      {
        level: 'Intermediate',
        question: 'Normalize an array using z-score: (x - mean) / std.',
        hint: 'Vectorized broadcasting applies mean() and std() across all elements.',
        starterCode: `import numpy as np
x = np.array([10, 20, 30, 40, 50], dtype=float)
z = (x - x.mean()) / x.std()
print(np.round(z, 2))`,
        expectedOutput: '[-1.41 -0.71  0.    0.71  1.41]',
      },
      {
        level: 'Advanced',
        question: 'Use np.where() to label values >= 30 as "High" else "Low" without loops.',
        hint: 'np.where(cond, true_val, false_val)',
        starterCode: `import numpy as np
x = np.array([12, 35, 28, 44])
print(np.where(x >= 30, "High", "Low"))`,
        expectedOutput: "['Low' 'High' 'Low' 'High']",
      },
    ],
  },
  3: {
    chartTitle: 'Pandas Indexing: loc (Label) vs iloc (Integer Position)',
    chartType: 'bar',
    chartData: [
      { label: 'df.loc[0:2]', value: 75, display: '3 rows (inclusive)', tone: 'accent' },
      { label: 'df.iloc[0:2]', value: 50, display: '2 rows (exclusive)', tone: 'ok' },
      { label: 'Boolean Mask', value: 60, display: 'Fast Filter', tone: 'accent' },
    ],
    chartCaption: 'Key difference: .loc includes the stop label, while .iloc excludes the stop index.',
    oneLiners: [
      { q: '.loc vs .iloc?', a: '.loc is label-based (stop inclusive); .iloc is 0-based integer position (stop exclusive).' },
      { q: 'What causes SettingWithCopyWarning?', a: 'Chained indexing like df[cond]["col"] = val; fix it with df.loc[cond, "col"] = val.' },
      { q: 'Series vs DataFrame?', a: 'Series is a 1D labeled array; DataFrame is a 2D table of aligned Series columns.' },
    ],
    questions: [
      {
        level: 'Basic',
        question: 'Select rows where score >= 80 using boolean indexing.',
        hint: 'df[df["score"] >= 80]',
        starterCode: `import pandas as pd
df = pd.DataFrame({"name": ["Ana", "Bob", "Raj"], "score": [92, 65, 84]})
print(df[df["score"] >= 80])`,
        expectedOutput: '  name  score\n0  Ana     92\n2  Raj     84',
      },
      {
        level: 'Intermediate',
        question: 'Update a filtered slice safely using .loc without SettingWithCopyWarning.',
        hint: 'df.loc[cond, "col"] = new_val',
        starterCode: `import pandas as pd
df = pd.DataFrame({"name": ["Ana", "Bob"], "score": [92, 65]})
df.loc[df["score"] >= 80, "grade"] = "A"
print(df.fillna("B"))`,
        expectedOutput: '  name  score grade\n0  Ana     92     A\n1  Bob     65     B',
      },
    ],
  },
  11: {
    chartTitle: 'Bias-Variance Tradeoff Curve (Model Complexity ↑)',
    chartType: 'trend',
    chartData: [
      { label: 'Underfit', value: 88, display: 'High Bias', tone: 'warn' },
      { label: 'Simple', value: 46, display: 'Balanced-', tone: 'accent' },
      { label: 'Sweet Spot', value: 18, display: 'Min Error', tone: 'ok' },
      { label: 'Complex', value: 42, display: 'Rising Var', tone: 'accent' },
      { label: 'Overfit', value: 78, display: 'High Var', tone: 'warn' },
    ],
    chartCaption: 'Sweet Spot minimizes Total Validation Error between High Bias (Underfit) and High Variance (Overfit).',
    oneLiners: [
      { q: 'High Bias vs High Variance?', a: 'High Bias = underfitting (bad on both train & test); High Variance = overfitting (great train, poor test).' },
      { q: 'L1 (Lasso) vs L2 (Ridge)?', a: 'L1 adds |w| and zeroes out weak features (feature selection); L2 adds w² and shrinks weights smoothly.' },
      { q: 'What is Data Leakage?', a: 'Using test-set statistics (e.g., fitting StandardScaler on full dataset) during training.' },
    ],
    questions: [
      {
        level: 'Basic',
        question: 'Diagnose whether 99% Train accuracy & 64% Test accuracy is High Bias or High Variance.',
        hint: 'Large gap between train and test indicates overfitting (High Variance).',
        starterCode: `train_acc, test_acc = 0.99, 0.64
print("Gap:", round(train_acc - test_acc, 2), "-> Overfitting (High Variance)")`,
        expectedOutput: 'Gap: 0.35 -> Overfitting (High Variance)',
      },
      {
        level: 'Intermediate',
        question: 'List 3 techniques to reduce High Variance (Overfitting).',
        hint: 'Regularization (L1/L2), more training data, simpler model/pruning, Dropout.',
        starterCode: `fixes = ["L1/L2 Regularization", "Cross-Validation + Pruning", "More Training Data"]
print("Fixes:", fixes)`,
        expectedOutput: "Fixes: ['L1/L2 Regularization', 'Cross-Validation + Pruning', 'More Training Data']",
      },
    ],
  },
  16: {
    chartTitle: 'The Automation Testing Pyramid (Recommended Ratio)',
    chartType: 'bar',
    chartData: [
      { label: 'Unit Tests', value: 70, display: '70% (Fast)', tone: 'ok' },
      { label: 'API / Integration', value: 20, display: '20% (Medium)', tone: 'accent' },
      { label: 'E2E / UI Tests', value: 10, display: '10% (Slow)', tone: 'warn' },
    ],
    chartCaption: 'Keep most tests at Unit/API layers so CI stays fast and non-flaky.',
    oneLiners: [
      { q: 'Smoke vs Sanity vs Regression Testing?', a: 'Smoke checks critical build health; Sanity checks a specific fix; Regression verifies nothing else broke.' },
      { q: 'Implicit vs Explicit Wait?', a: 'Implicit waits set a global timeout; Explicit waits (waitFor) poll a specific condition cleanly.' },
      { q: 'Why Page Object Model (POM)?', a: 'Separates UI selectors from test logic so a UI change updates one page class, not 50 tests.' },
    ],
    questions: [
      {
        level: 'Basic',
        question: 'Write a unit test assertion for a discount calculator function.',
        hint: 'Use Python assert or pytest style test_... functions.',
        starterCode: `def apply_discount(price, pct):
    return round(price * (1 - pct / 100), 2)

assert apply_discount(100, 20) == 80.0
print("All unit assertions passed!")`,
        expectedOutput: 'All unit assertions passed!',
      },
      {
        level: 'Intermediate',
        question: 'Explain why explicit waits (waitFor) beat sleep(5) in Playwright/Selenium.',
        hint: 'Explicit waits poll until the element/network state is ready without wasting CI time.',
        starterCode: `print("Explicit wait: finishes in ~120ms as soon as selector is visible (zero flaky sleep).")`,
        expectedOutput: 'Explicit wait: finishes in ~120ms as soon as selector is visible (zero flaky sleep).',
      },
    ],
  },
  17: {
    chartTitle: 'Playwright vs Selenium Execution Architecture',
    chartType: 'bar',
    chartData: [
      { label: 'Playwright (WS)', value: 94, display: 'Auto-Wait + Fast', tone: 'ok' },
      { label: 'Cypress (In-App)', value: 78, display: 'Same-Origin Loop', tone: 'accent' },
      { label: 'Selenium (HTTP)', value: 52, display: 'WebDriver Hop', tone: 'warn' },
    ],
    chartCaption: 'Playwright uses persistent WebSocket DevTools connections with built-in auto-waiting.',
    questions: [
      {
        level: 'Basic',
        question: 'Select a button by accessible role in Playwright TypeScript instead of fragile XPath.',
        hint: 'Use `page.getByRole("button", { name: "Submit" })`.',
        starterCode: `await page.getByRole('button', { name: 'Submit' }).click();`,
        expectedOutput: 'Auto-waits until button is visible, stable, and enabled before clicking.',
      },
      {
        level: 'Intermediate',
        question: 'Wait for an API response before asserting UI state in Playwright.',
        hint: 'Use `await Promise.all([page.waitForResponse(...), button.click()])`.',
        starterCode: `const [res] = await Promise.all([\n  page.waitForResponse('**/api/login'),\n  page.getByRole('button', { name: 'Sign in' }).click()\n]);`,
        expectedOutput: 'Eliminates race conditions without arbitrary `waitForTimeout` calls.',
      },
    ],
    oneLiners: [
      { q: 'Why Playwright over Selenium?', a: 'Playwright has native auto-waiting, multi-tab/iframe isolation, and WebSocket speed instead of HTTP WebDriver hops.' },
      { q: 'Best locator priority?', a: '`getByRole` / `getByLabel` / `getByTestId` before CSS classes or XPath.' },
    ],
  },
  19: {
    chartTitle: 'Wait Strategy Impact on CI Flakiness',
    chartType: 'bar',
    chartData: [
      { label: 'Hard sleep(5s)', value: 40, display: '40% pass (Flaky)', tone: 'warn' },
      { label: 'Implicit Wait', value: 72, display: '72% pass', tone: 'accent' },
      { label: 'Explicit / Auto', value: 99, display: '99% pass (Fast)', tone: 'ok' },
    ],
    chartCaption: 'Explicit waits poll only until the target element is ready, avoiding wasted CI seconds.',
    questions: [
      {
        level: 'Basic',
        question: 'Replace `time.sleep(5)` with an explicit `WebDriverWait` for clickability.',
        hint: 'Use `WebDriverWait(driver, 10).until(EC.element_to_be_clickable(...))`.',
        starterCode: `from selenium.webdriver.support.ui import WebDriverWait\nfrom selenium.webdriver.support import expected_conditions as EC\nprint("Explicit wait configured for 10s max polling")`,
        expectedOutput: 'Explicit wait configured for 10s max polling',
      },
      {
        level: 'Intermediate',
        question: 'When should you use a FluentWait in Selenium?',
        hint: 'When polling frequency (e.g. `250ms`) and ignored exceptions (`NoSuchElementException`) need tuning.',
        starterCode: `print("FluentWait: timeout=15s, poll_frequency=0.25s, ignoring NoSuchElementException")`,
        expectedOutput: 'FluentWait: timeout=15s, poll_frequency=0.25s, ignoring NoSuchElementException',
      },
    ],
    oneLiners: [
      { q: 'Why avoid mixing Implicit and Explicit waits?', a: 'Mixing them can cause unpredictable cumulative wait delays on missing elements.' },
      { q: 'What is a Fluent Wait?', a: 'An explicit wait with customizable polling interval and ignored exception classes.' },
    ],
  },
  23: {
    chartTitle: 'CI/CD Pipeline Stage Execution Times',
    chartType: 'bar',
    chartData: [
      { label: 'Lint & Typecheck', value: 20, display: '~20s', tone: 'ok' },
      { label: 'Unit + API Suite', value: 45, display: '~45s', tone: 'accent' },
      { label: 'Sharded E2E', value: 90, display: '~90s (4x parallel)', tone: 'ok' },
    ],
    chartCaption: 'Sharding E2E tests across matrix runners keeps PR feedback under 2 minutes.',
    questions: [
      {
        level: 'Basic',
        question: 'Configure GitHub Actions `if: failure()` to upload Playwright traces only on failed runs.',
        hint: 'Use `actions/upload-artifact@v4` with `if: failure()`.',
        starterCode: `- uses: actions/upload-artifact@v4\n  if: failure()\n  with:\n    name: playwright-report\n    path: playwright-report/`,
        expectedOutput: 'Uploads debug traces/screenshots only when tests fail.',
      },
      {
        level: 'Intermediate',
        question: 'How do you shard Playwright E2E tests across 4 CI workers?',
        hint: 'Pass `--shard=${{ matrix.shard }}/4` in `npx playwright test`.',
        starterCode: `npx playwright test --shard=1/4`,
        expectedOutput: 'Splits spec files evenly across 4 parallel GitHub Actions runners.',
      },
    ],
    oneLiners: [
      { q: 'Why cache `node_modules` / Playwright browsers in CI?', a: 'Cuts 60–90s of repeated dependency downloads on every pull request.' },
      { q: 'What is `--retries=2` in CI?', a: 'Automatically retries transient network/UI flakes once or twice on CI while keeping local runs strict (`retries=0`).' },
    ],
  },
};

export function getDataQaExtra(
  id: number,
  track: 'Data Analysis' | 'Data Science & ML' | 'Automation Testing' | 'Operating Systems & Coding',
  title: string,
  code: string
): DataQaTopicExtra {
  if (track === 'Operating Systems & Coding') {
    return {
      chartTitle: `${title} · OS Architecture & Latency`,
      chartType: 'bar',
      chartData: [
        { label: 'L1 / Register', value: 5, display: '~1 ns', tone: 'ok' },
        { label: 'Context Switch', value: 45, display: '~1–10 µs', tone: 'accent' },
        { label: 'Page Fault / Disk', value: 98, display: '~1–10 ms', tone: 'warn' },
      ],
      chartCaption: 'Understanding OS scheduling, memory hierarchy, and locking prevents latency bottlenecks.',
      questions: [
        {
          level: 'Basic',
          question: `Explain the core mechanism of ${title} and when it occurs in an OS.`,
          hint: 'Trace user space vs kernel space, PCB/TCB state, or synchronization primitives.',
          starterCode: code,
          expectedOutput: 'Walk through the runnable Python simulation in Try & Run.',
        },
        {
          level: 'Intermediate',
          question: `Analyze edge cases (starvation, deadlock, or thrashing) related to ${title}.`,
          hint: 'Explain how modern OS kernels (Linux CFS, mutexes, page tables) mitigate it.',
          starterCode: code,
          expectedOutput: 'Verify edge-case behavior in the simulation.',
        },
      ],
      oneLiners: [
        { q: 'Process vs Thread?', a: 'Process has isolated virtual memory; Threads share heap/code inside a process with separate stacks & registers.' },
        { q: '4 Coffman Deadlock Conditions?', a: 'Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait — break any one to prevent deadlock.' },
        { q: 'Paging vs Segmentation?', a: 'Paging splits memory into fixed-size frames (no external fragmentation); Segmentation uses variable logical units.' },
      ],
    };
  }

  if (DATA_QA_EXTRAS[id]) return DATA_QA_EXTRAS[id];

  if (track === 'Data Analysis') {
    return {
      chartTitle: `${title} · Visual Distribution`,
      chartType: 'bar',
      chartData: [
        { label: 'Raw Input', value: 95, display: '100% rows', tone: 'warn' },
        { label: 'Cleaned', value: 82, display: '86% valid', tone: 'accent' },
        { label: 'Aggregated', value: 48, display: 'Insights', tone: 'ok' },
      ],
      chartCaption: 'Data Analysis reduces noisy raw records into clean, aggregated business metrics.',
      oneLiners: [
        { q: 'groupby().agg() vs transform()?', a: 'agg() collapses each group to 1 row; transform() broadcasts the group stat back to every original row.' },
        { q: 'pd.merge() vs pd.concat()?', a: 'merge() joins on key columns (SQL-style); concat() stacks DataFrames vertically or horizontally.' },
        { q: 'p-value < 0.05 in A/B testing?', a: 'Reject the null hypothesis — the observed difference is unlikely due to random chance (<5%).' },
      ],
      questions: [
        {
          level: 'Basic',
          question: `Run the core ${title} snippet and inspect the output shape/values.`,
          hint: 'Use Try & Run on the right to execute or tweak inputs.',
          starterCode: code,
          expectedOutput: 'Executed cleanly — inspect printed DataFrame/stats.',
        },
        {
          level: 'Intermediate',
          question: 'Handle edge cases (empty groups, NaN values, or duplicate keys) in this workflow.',
          hint: 'Chain .dropna() / .fillna(0) / how="left" depending on business requirements.',
          starterCode: code,
          expectedOutput: 'Verify zero NaN leakage after transformation.',
        },
      ],
    };
  }

  if (track === 'Data Science & ML') {
    return {
      chartTitle: `${title} · Model Pipeline & Metric Impact`,
      chartType: 'trend',
      chartData: [
        { label: 'Baseline', value: 58, display: '0.58 F1', tone: 'warn' },
        { label: 'Scaled', value: 74, display: '0.74 F1', tone: 'accent' },
        { label: 'Tuned', value: 89, display: '0.89 F1', tone: 'ok' },
      ],
      chartCaption: 'Proper preprocessing, split hygiene, and tuning lift validation performance steadily.',
      oneLiners: [
        { q: 'Precision vs Recall?', a: 'Precision = TP/(TP+FP) (avoid false alarms); Recall = TP/(TP+FN) (catch all positives, e.g., fraud/disease).' },
        { q: 'One-Hot vs Label Encoding?', a: 'One-Hot for unordered categories (prevents fake ordering); Ordinal/Label for ranked categories or trees.' },
        { q: 'Bagging vs Boosting?', a: 'Bagging (Random Forest) trains parallel trees to cut variance; Boosting (XGBoost) trains sequential trees to cut bias.' },
      ],
      questions: [
        {
          level: 'Basic',
          question: `Explain when to apply ${title} in an ML pipeline.`,
          hint: 'Always fit scalers/encoders on X_train ONLY, then transform X_test.',
          starterCode: code,
          expectedOutput: 'Leak-free fit_transform(train) -> transform(test).',
        },
        {
          level: 'Advanced',
          question: 'How would you validate this step under class imbalance or noisy features?',
          hint: 'Use StratifiedKFold, PR-AUC / F1-score, and feature importance.',
          starterCode: code,
          expectedOutput: 'Stratified validation metrics logged.',
        },
      ],
    };
  }

  return {
    chartTitle: `${title} · QA Execution & Reliability`,
    chartType: 'bar',
    chartData: [
      { label: 'Flaky (sleep)', value: 35, display: '35% pass', tone: 'warn' },
      { label: 'Auto-Wait', value: 92, display: '92% pass', tone: 'accent' },
      { label: 'POM + CI', value: 99, display: '99% pass', tone: 'ok' },
    ],
    chartCaption: 'Deterministic locators, auto-waiting assertions, and Page Object Model maximize suite stability.',
    oneLiners: [
      { q: '401 Unauthorized vs 403 Forbidden?', a: '401 = missing/invalid authentication; 403 = authenticated user lacks permission.' },
      { q: 'Flaky test root causes?', a: 'Hard-coded sleep(), unstable CSS selectors, shared mutable test data, or unmocked async races.' },
      { q: 'PUT vs PATCH in API testing?', a: 'PUT replaces the entire resource; PATCH applies partial updates.' },
    ],
    questions: [
      {
        level: 'Basic',
        question: `Write a clean test assertion demonstrating ${title}.`,
        hint: 'Prefer role/test-id locators and explicit assertions.',
        starterCode: code,
        expectedOutput: 'Test assertion passed with zero hard sleeps.',
      },
      {
        level: 'Advanced',
        question: 'Design a CI-ready retry/reporting strategy for flaky network calls.',
        hint: 'Intercept API routes cleanly, attach trace/screenshots on retry #1.',
        starterCode: code,
        expectedOutput: 'Deterministic mocked/intercepted E2E check.',
      },
    ],
  };
}
