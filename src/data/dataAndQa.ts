export interface DataQaTopic {
  id: number;
  track: 'Data Analysis' | 'Data Science & ML' | 'Automation Testing';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  keyPoints: string[];
  code: string;
  tip: string;
}

export const DATA_QA_TOPICS: DataQaTopic[] = [
  // DATA ANALYSIS (Beginner -> Advanced)
  {
    id: 1,
    track: 'Data Analysis',
    level: 'Beginner',
    title: 'Data Analysis Lifecycle & EDA (Exploratory Data Analysis)',
    summary: 'Data Analysis turns raw data into actionable decisions through 5 steps: Collect -> Clean -> Explore (EDA) -> Analyze/Visualize -> Communicate.',
    keyPoints: [
      'Always inspect shape (`df.shape`), column types (`df.info()`), summary stats (`df.describe()`), and missing values (`df.isna().sum()`) first.',
      'EDA spots outliers, skewed distributions, and data entry errors before modeling.',
    ],
    code: `import pandas as pd
df = pd.DataFrame({"dept": ["Eng", "Sales", "Eng"], "sal": [90, 60, None]})
print(df.info())
print(df.isna().sum())`,
    tip: 'Never drop missing rows blindly—ask *why* they are missing (e.g., `manager_id` is NULL for the CEO!).',
  },
  {
    id: 2,
    track: 'Data Analysis',
    level: 'Beginner',
    title: 'NumPy Arrays vs Python Lists (Vectorization)',
    summary: 'NumPy `ndarray` stores homogeneous numbers in contiguous C memory, making math operations 10x–100x faster than Python `for` loops via vectorization.',
    keyPoints: [
      'Broadcasting lets you add a scalar or 1D array to a 2D matrix without writing loops (`arr * 2`).',
      'Core methods: `np.mean()`, `np.median()`, `np.std()`, `np.where(cond, a, b)`.',
    ],
    code: `import numpy as np
a = np.array([10, 20, 30, 40])
print("Mean:", a.mean(), "Doubled:", a * 2)
print("Filtered:", a[a > 20])`,
    tip: 'In interviews, explain that NumPy avoids Python per-element type-checking overhead.',
  },
  {
    id: 3,
    track: 'Data Analysis',
    level: 'Beginner',
    title: 'Pandas Series, DataFrame, `loc` vs `iloc`',
    summary: '`Series` is a 1D labeled column; `DataFrame` is a 2D table. `loc` selects by **label/name** (inclusive end); `iloc` selects by **integer position** (exclusive end).',
    keyPoints: [
      '`df.loc[0:2, ["name", "sal"]]` uses column names.',
      '`df.iloc[0:2, 0:2]` uses 0-based integer indices.',
      'Boolean filtering: `df[(df["sal"] > 50) & (df["dept"] == "Eng")]`.',
    ],
    code: `df.loc[df["sal"] > 70, ["name", "sal"]]
df.iloc[:5, :3]  # First 5 rows, first 3 cols`,
    tip: 'Always use `&` and `|` with parentheses in Pandas filters, never Python `and`/`or`.',
  },
  {
    id: 4,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'Handling Missing Data & Duplicates (`fillna`, `dropna`, `drop_duplicates`)',
    summary: 'Real-world datasets always have `NaN`/nulls and duplicate records. Choose between dropping, imputing (mean/median/mode), or forward-filling.',
    keyPoints: [
      'Use **median** instead of **mean** when data has extreme outliers (like income).',
      '`df.drop_duplicates(subset=["email"], keep="first")` removes duplicate users.',
    ],
    code: `df["sal"] = df["sal"].fillna(df["sal"].median())
df = df.drop_duplicates(subset=["email"])`,
    tip: 'Mention forward-fill (`ffill`) for time-series sensor or stock price gaps.',
  },
  {
    id: 5,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'GroupBy, Aggregations & Pivot Tables in Pandas',
    summary: '`df.groupby("dept").agg(...)` mirrors SQL `GROUP BY`—splitting data into groups, applying functions (`sum`, `mean`, `count`), and combining results.',
    keyPoints: [
      'Named aggregation: `df.groupby("dept").agg(avg_sal=("sal", "mean"), cnt=("id", "count"))`.',
      '`pd.pivot_table()` reshapes long tables into cross-tab summary matrices.',
    ],
    code: `summary = df.groupby("dept").agg(
    avg_sal=("sal", "mean"),
    headcount=("name", "count")
).reset_index()`,
    tip: 'Always call `.reset_index()` after `groupby` if you want a flat DataFrame back.',
  },
  {
    id: 6,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'Merging & Joining DataFrames (`pd.merge`, `pd.concat`)',
    summary: '`pd.merge(left, right, on="id", how="left")` joins tables just like SQL `INNER`, `LEFT`, `RIGHT`, and `OUTER` joins.',
    keyPoints: [
      '`pd.merge(..., validate="many_to_one")` catches unexpected duplicate keys that explode row counts.',
      '`pd.concat([df1, df2])` stacks DataFrames vertically or horizontally.',
    ],
    code: `merged = pd.merge(orders, customers, on="customer_id", how="left")`,
    tip: 'Always check `len(merged)` after a join to ensure you didn’t accidentally create a Cartesian explosion!',
  },
  {
    id: 7,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'Descriptive Statistics: Mean, Median, Mode, Variance & Std Dev',
    summary: 'Mean is the average; Median is the middle value (robust to outliers); Standard Deviation measures how spread out values are around the mean.',
    keyPoints: [
      'Right-skewed data (income): `Mean > Median`.',
      'IQR (Interquartile Range = Q3 - Q1) detects outliers (`< Q1 - 1.5*IQR` or `> Q3 + 1.5*IQR`).',
    ],
    code: `q1, q3 = df["sal"].quantile([0.25, 0.75])
iqr = q3 - q1
outliers = df[(df["sal"] < q1 - 1.5*iqr) | (df["sal"] > q3 + 1.5*iqr)]`,
    tip: 'In business reporting, always pair Mean with Median & P95/P99 latency.',
  },
  {
    id: 8,
    track: 'Data Analysis',
    level: 'Advanced',
    title: 'A/B Testing, Hypothesis Testing & p-value',
    summary: 'A/B testing splits users randomly into Control (A) and Treatment (B) to measure if a change causes a statistically significant improvement.',
    keyPoints: [
      'Null Hypothesis ($H_0$): No difference between A and B.',
      '**p-value < 0.05**: Less than 5% chance the observed difference is random noise -> reject $H_0$.',
      'Statistical significance != practical business significance (check lift & sample size).',
    ],
    code: `from scipy import stats
t_stat, p_val = stats.ttest_ind(group_a, group_b)
print("Significant?" , p_val < 0.05)`,
    tip: 'Beware peeking early at A/B tests—always determine sample size before starting.',
  },

  // DATA SCIENCE & ML (Beginner -> Advanced)
  {
    id: 9,
    track: 'Data Science & ML',
    level: 'Beginner',
    title: 'Supervised vs Unsupervised vs Reinforcement Learning',
    summary: '**Supervised**: Learns from labeled `(X, y)` pairs (Regression & Classification). **Unsupervised**: Finds hidden patterns in unlabeled `X` (Clustering, PCA). **Reinforcement**: Agent learns via rewards/penalties.',
    keyPoints: [
      'Regression predicts continuous numbers (house price).',
      'Classification predicts discrete categories (spam vs not spam).',
      'Clustering groups similar items (customer segmentation with K-Means).',
    ],
    code: `from sklearn.linear_model import LogisticRegression
model = LogisticRegression().fit(X_train, y_train)
preds = model.predict(X_test)`,
    tip: 'Start with a simple baseline (Logistic Regression / Decision Tree) before trying deep neural networks.',
  },
  {
    id: 10,
    track: 'Data Science & ML',
    level: 'Beginner',
    title: 'Train / Validation / Test Split & Data Leakage',
    summary: 'Split data into **Train** (fit weights), **Validation** (tune hyperparameters), and **Test** (final unbiased evaluation). **Data Leakage** happens when test info leaks into training (e.g. scaling before splitting!).',
    keyPoints: [
      'Always fit `StandardScaler` / imputers ONLY on `X_train`, then `.transform(X_test)`.',
      'Use `stratify=y` in `train_test_split` for imbalanced classification.',
    ],
    code: `from sklearn.model_selection import train_test_split
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)`,
    tip: 'Fitting a scaler on the entire dataset before splitting is the #1 beginner data leakage bug.',
  },
  {
    id: 11,
    track: 'Data Science & ML',
    level: 'Intermediate',
    title: 'Overfitting vs Underfitting & Bias-Variance Tradeoff',
    summary: '**Underfitting (High Bias)**: Model is too simple to capture patterns (bad on train & test). **Overfitting (High Variance)**: Model memorizes training noise (great on train, bad on test).',
    keyPoints: [
      'Fix Overfitting: More data, simpler model, Regularization (L1/L2), Dropout, Cross-Validation.',
      'Fix Underfitting: More features, more complex model, reduce regularization.',
    ],
    code: `from sklearn.model_selection import cross_val_score
scores = cross_val_score(model, X, y, cv=5)
print("CV Mean:", scores.mean())`,
    tip: 'Compare Train accuracy vs Validation accuracy—a huge gap means overfitting!',
  },
  {
    id: 12,
    track: 'Data Science & ML',
    level: 'Intermediate',
    title: 'Classification Metrics: Accuracy, Precision, Recall, F1 & ROC-AUC',
    summary: 'Accuracy misleads on imbalanced data (99% non-fraud!). **Precision** = of predicted positives, how many are right. **Recall** = of actual positives, how many did we catch.',
    keyPoints: [
      'Cancer / Fraud detection: Prioritize **Recall** (don’t miss real cases).',
      'Spam filter: Prioritize **Precision** (don’t block real emails).',
      '**F1-Score** = harmonic mean of Precision & Recall.',
    ],
    code: `from sklearn.metrics import classification_report
print(classification_report(y_test, preds))`,
    tip: 'Always mention Precision/Recall when a dataset has class imbalance.',
  },
  {
    id: 13,
    track: 'Data Science & ML',
    level: 'Intermediate',
    title: 'Feature Engineering & Encoding (One-Hot vs Label, Scaling)',
    summary: 'ML models need numbers. Use **One-Hot Encoding** for nominal categories (`Red`, `Blue`) so models don’t assume `Blue > Red`. Use `StandardScaler` for distance/gradient models (SVM, KNN, Linear/Neural Nets).',
    keyPoints: [
      'Tree models (Random Forest, XGBoost) do NOT require feature scaling.',
      'Linear/KNN/K-Means/Neural Nets DO require feature scaling.',
    ],
    code: `from sklearn.preprocessing import OneHotEncoder, StandardScaler
# Put inside a sklearn Pipeline to prevent data leakage!`,
    tip: 'Wrap preprocessing + model inside `sklearn.pipeline.Pipeline` in production.',
  },
  {
    id: 14,
    track: 'Data Science & ML',
    level: 'Advanced',
    title: 'Decision Trees, Random Forest (Bagging) vs Gradient Boosting (XGBoost)',
    summary: '**Random Forest** trains many deep trees independently on random data subsets and averages them (reduces variance). **Gradient Boosting (XGBoost/LightGBM)** trains shallow trees sequentially, each fixing the previous tree’s errors (reduces bias).',
    keyPoints: [
      'Bagging = parallel independent trees (Random Forest).',
      'Boosting = sequential error-correcting trees (XGBoost, LightGBM).',
    ],
    code: `from sklearn.ensemble import RandomForestClassifier
rf = RandomForestClassifier(n_estimators=100, max_depth=6).fit(X_tr, y_tr)`,
    tip: 'For tabular business data, XGBoost / LightGBM is usually the strongest baseline.',
  },
  {
    id: 15,
    track: 'Data Science & ML',
    level: 'Advanced',
    title: 'Regularization (L1 Lasso vs L2 Ridge) & Gradient Descent',
    summary: 'Gradient Descent updates weights iteratively opposite the loss gradient (`w -= lr * grad`). **L1 (Lasso)** shrinks useless weights to exact `0` (feature selection); **L2 (Ridge)** shrinks weights smoothly toward zero.',
    keyPoints: [
      'Too high learning rate -> diverges; too low -> converges slowly.',
      'L1 = `lambda * sum(|w|)`; L2 = `lambda * sum(w^2)`.',
    ],
    code: `from sklearn.linear_model import Ridge, Lasso
ridge = Ridge(alpha=1.0).fit(X_tr, y_tr)`,
    tip: 'Use L1 when you have hundreds of noisy features and want sparsity.',
  },

  // AUTOMATION TESTING (Beginner -> Advanced)
  {
    id: 16,
    track: 'Automation Testing',
    level: 'Beginner',
    title: 'Manual vs Automation Testing & The Testing Pyramid',
    summary: 'The Testing Pyramid recommends many fast **Unit Tests** (base), fewer **Integration/API Tests** (middle), and a focused set of **E2E UI Tests** (top).',
    keyPoints: [
      'Automate repetitive regression, smoke, and critical user flows (login, checkout).',
      'Keep exploratory, visual UX, and one-off checks manual.',
    ],
    code: `# Pyramid Ratio: 70% Unit | 20% API/Integration | 10% E2E UI`,
    tip: 'Never invert the pyramid (too many slow, brittle E2E tests = "Ice Cream Cone" anti-pattern).',
  },
  {
    id: 17,
    track: 'Automation Testing',
    level: 'Beginner',
    title: 'Selenium vs Playwright vs Cypress',
    summary: '**Selenium**: Classic multi-language WebDriver (Java/Python/C#). **Playwright**: Modern Microsoft framework with auto-waiting, multi-browser/tab support, and trace viewer. **Cypress**: Runs inside the browser loop (great for JS/React SPAs).',
    keyPoints: [
      'Playwright auto-waits for elements to be visible & actionable—drastically reducing flaky tests.',
      'Selenium works everywhere and has huge legacy enterprise adoption.',
    ],
    code: `// Playwright Test Example
import { test, expect } from '@playwright/test';
test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('test@co.io');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
});`,
    tip: 'Prefer `getByRole` / `data-testid` locators over brittle CSS classes or deep XPaths!',
  },
  {
    id: 18,
    track: 'Automation Testing',
    level: 'Beginner',
    title: 'Locators Strategy: ID, `data-testid`, CSS vs XPath',
    summary: 'Locators tell your test script which element to click or verify. Stability order: **Accessible Role / `data-testid` > `id` > CSS Selector > Relative XPath > Absolute XPath**.',
    keyPoints: [
      'Never use absolute XPath (`/html/body/div[3]/button`)—any UI tweak breaks it.',
      'Use `data-testid="submit-btn"` so CSS styling changes never break tests.',
    ],
    code: `# Python Selenium / Playwright
driver.find_element(By.CSS_SELECTOR, "[data-testid='checkout-btn']").click()`,
    tip: 'Adding `data-testid` attributes is a best practice shared by QA and Frontend devs.',
  },
  {
    id: 19,
    track: 'Automation Testing',
    level: 'Intermediate',
    title: 'Waits in Automation: Implicit vs Explicit vs Fluent Wait (Never `sleep`!)',
    summary: 'Hard `time.sleep(5)` wastes time and still fails if the network takes 6s. **Implicit Wait** sets a global poll timeout. **Explicit Wait** (`WebDriverWait`) waits for a specific condition (`elementToBeClickable`). **Fluent Wait** customizes polling interval & ignored exceptions.',
    keyPoints: [
      'Never mix Implicit and Explicit waits in Selenium—it causes unpredictable timeouts.',
      'Playwright has built-in auto-waiting on every action and assertion.',
    ],
    code: `from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
btn = WebDriverWait(driver, 10).until(EC.element_to_be_clickable((By.ID, "save")))
btn.click()`,
    tip: 'Eliminating `Thread.sleep()` / `time.sleep()` is the fastest way to fix flaky tests.',
  },
  {
    id: 20,
    track: 'Automation Testing',
    level: 'Intermediate',
    title: 'Page Object Model (POM) Design Pattern',
    summary: 'POM separates **page locators & actions** (Page classes) from **test assertions** (Test files). If a button selector changes, you update it in ONE Page class instead of 50 test files.',
    keyPoints: [
      'Each page/component has its own class (`LoginPage`, `CartPage`).',
      'Test methods read like clean business stories (`loginPage.loginAs(user, pass)`).',
    ],
    code: `class LoginPage:
    def __init__(self, page):
        self.page = page
    def login(self, email, pwd):
        self.page.fill("#email", email)
        self.page.fill("#pwd", pwd)
        self.page.click("button[type=submit]")`,
    tip: 'Keep assertions (`expect`/`assert`) inside Test files, not inside Page Object methods.',
  },
  {
    id: 21,
    track: 'Automation Testing',
    level: 'Intermediate',
    title: 'Pytest / JUnit / TestNG: Fixtures, Hooks & Parametrize',
    summary: 'Test runners organize setup/teardown (`@pytest.fixture`, `@BeforeEach`) and **Data-Driven Testing** (`@pytest.mark.parametrize`) so one test function runs across many input datasets.',
    keyPoints: [
      '`conftest.py` in Pytest shares fixtures across multiple test files.',
      'Hooks (`BeforeAll`, `AfterEach`) ensure clean DB/browser state between tests.',
    ],
    code: `import pytest

@pytest.mark.parametrize("a,b,expected", [(1, 2, 3), (0, 0, 0), (-1, 1, 0)])
def test_add(a, b, expected):
    assert a + b == expected`,
    tip: 'Every test must be **independent** (able to run in any order or in parallel).',
  },
  {
    id: 22,
    track: 'Automation Testing',
    level: 'Intermediate',
    title: 'API Automation Testing (Postman, Requests, REST Assured)',
    summary: 'API tests verify status codes, JSON schemas, headers, auth, and error handling—running 10x faster and more reliably than browser UI tests.',
    keyPoints: [
      'Verify: Status Code (`200`/`201`/`400`), Response Body schema, Latency (`< 300ms`), and Auth (`401`/`403`).',
      'Chain APIs: `POST /login` -> extract JWT -> `GET /orders` with Bearer token.',
    ],
    code: `import requests
res = requests.post("https://api.app.io/login", json={"email": "a@b.io", "pw": "123"})
assert res.status_code == 200
assert "token" in res.json()`,
    tip: 'Use API calls to seed test data in E2E tests instead of clicking through UI forms!',
  },
  {
    id: 23,
    track: 'Automation Testing',
    level: 'Advanced',
    title: 'Mocking, Stubbing, Flaky Tests & CI/CD Integration',
    summary: '**Mocking** replaces slow/paid external dependencies (Stripe, SendGrid) in tests. Run headless tests automatically in **GitHub Actions** on every Pull Request to block broken merges.',
    keyPoints: [
      'Why tests flake: race conditions, shared mutable test data, network timeouts, animations.',
      'Fix flakes: isolate test data per worker, mock external APIs, use explicit auto-waiting, capture Playwright traces/screenshots on failure.',
    ],
    code: `# GitHub Actions CI step
- name: Run Playwright Tests
  run: npx playwright test --reporter=html`,
    tip: 'A flaky test suite destroys team trust—quarantine or fix flaky tests immediately.',
  },
];
