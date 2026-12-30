import { SecurityTopic } from './securityTopics';

export const QA_TOPICS: SecurityTopic[] = [
  // ─── 1. QA & Testing Fundamentals ───
  {
    id: 1,
    category: '1. QA Fundamentals',
    level: 'Beginner',
    title: 'QA vs QC vs Software Testing',
    summary:
      '**QA (Quality Assurance)** is *process-oriented* and focuses on preventing defects. **QC (Quality Control)** is *product-oriented* and focuses on finding defects. **Testing** is executing the software to identify bugs and verify requirements.',
    keyPoints: [
      '**QA (Prevention)**: Audits processes, defines standards, checklists, and code review guidelines before coding finishes.',
      '**QC (Detection)**: Reviews deliverables, runs test suites, and verifies the built product meets specs.',
      '**Testing**: Executing test cases manually or automatically to compare **Actual Result vs Expected Result**.',
      '**Error → Defect/Bug → Failure**: Human mistake (**Error**) causes flaw in code (**Defect/Bug**), which produces wrong behavior at runtime (**Failure**).',
    ],
    code: `# Quick mapping
QA      -> Process-focused · Prevent defects · Team-wide
QC      -> Product-focused · Detect defects  · Verification/Testing
Testing -> Execute app     · Find bugs       · Actual vs Expected

Error   -> Developer forgets null check
Defect  -> Missing null guard inside API handler
Failure -> App crashes with 500 error for user`,
    codeLabel: 'QA Map',
    interviewTip: 'Use the crisp one-liner: "QA prevents bugs by improving processes; QC detects bugs by verifying the product."',
    visual: {
      title: 'Quality Pyramid',
      flow: [
        { label: 'QA', sub: 'Process · Prevention', tone: 'accent' },
        { label: 'QC', sub: 'Product · Detection', tone: 'ok' },
        { label: 'Testing', sub: 'Run · Actual vs Exp', tone: 'warn' },
        { label: 'Release', sub: 'Confident Sign-off', tone: 'ok' },
      ],
      caption: 'Combining preventive QA with detective QC produces reliable software.',
    },
    analogy: 'QA is writing a clean bakery recipe and hygiene checklist; QC is tasting the finished cake; Testing is poking it with a toothpick to check it baked through.',
    oneLiners: [
      { q: 'QA vs QC?', a: 'QA is proactive/process-focused (prevent defects); QC is reactive/product-focused (find defects).' },
      { q: 'Defect vs Failure?', a: 'A defect is the flaw sitting in code/design; a failure is when a user hits that flaw during execution.' },
    ],
  },
  {
    id: 2,
    category: '1. QA Fundamentals',
    level: 'Beginner',
    title: 'SDLC vs STLC & V-Model (Verification vs Validation)',
    summary:
      '**SDLC** covers building the software end-to-end. **STLC** (Software Testing Life Cycle) runs in parallel to plan, design, execute, and close testing. **Verification** checks *"Are we building the product right?"*; **Validation** checks *"Are we building the right product?"*',
    keyPoints: [
      '**STLC Phases**: Requirement Analysis → Test Planning → Test Case Design → Environment Setup → Test Execution → Defect Tracking & Closure.',
      '**Verification (Static)**: Reviews, walkthroughs, inspections, static analysis — **no code execution**.',
      '**Validation (Dynamic)**: Running unit, integration, system, and UAT tests — **executes the software**.',
      '**Entry & Exit Criteria**: Clear gates defining *when* testing can start (stable build deployed) and *when* it can finish (0 Critical bugs open, target pass rate met).',
    ],
    code: `# STLC Flow
1. Requirement Analysis  -> Clarify ambiguities, build RTM
2. Test Planning         -> Scope, effort, risks, Entry/Exit criteria
3. Test Design           -> Write positive, negative & edge test cases
4. Environment Setup     -> Staging URL, test DB, test accounts
5. Test Execution        -> Run suite, log defects, retest & regress
6. Test Closure          -> Metrics, pass %, sign-off report`,
    codeLabel: 'STLC Notes',
    interviewTip: 'Always mention **Entry Criteria** (ready build, env up, test data ready) and **Exit Criteria** (pass %, no open blocker/critical bugs).',
    visual: {
      title: 'Verification vs Validation',
      flow: [
        { label: 'Requirements', sub: 'Static Review', tone: 'muted' },
        { label: 'Verification', sub: 'Built right?', tone: 'accent' },
        { label: 'Validation', sub: 'Right product?', tone: 'ok' },
        { label: 'Sign-off', sub: 'Exit criteria met', tone: 'ok' },
      ],
      caption: 'Catching ambiguous requirements during Verification saves huge rework costs later.',
    },
    analogy: 'Verification is double-checking the house blueprint before pouring concrete; Validation is walking through the finished house to check every door opens.',
    oneLiners: [
      { q: 'Static vs Dynamic testing?', a: 'Static reviews specs/code without running it (Verification); Dynamic executes the app (Validation).' },
      { q: 'What is Entry vs Exit criteria?', a: 'Entry defines preconditions to start testing; Exit defines conditions required to stop/sign off testing.' },
    ],
  },
  {
    id: 3,
    category: '1. QA Fundamentals',
    level: 'Beginner',
    title: 'The 7 Fundamental Testing Principles (ISTQB)',
    summary:
      'Every ISTQB-aligned QA interview expects you to know the **7 testing principles** that explain why testing reduces risk rather than guaranteeing zero bugs.',
    keyPoints: [
      '1. **Testing shows the presence of defects**, not their absence.',
      '2. **Exhaustive testing is impossible** — prioritize using risk analysis and test techniques (EP/BVA).',
      '3. **Early testing (Shift-Left)** saves time and money.',
      '4. **Defect clustering** (80/20 rule): Most bugs live in a few complex modules.',
      '5. **Pesticide paradox**: Repeating the same tests stops finding new bugs — keep updating cases.',
      '6. **Testing is context-dependent**: Banking apps need stricter testing than a personal blog.',
      '7. **Absence-of-errors fallacy**: Bug-free software still fails if it doesn’t meet user needs.',
    ],
    code: `# Practical impact of the 7 principles:
High risk module   -> More test depth (Defect Clustering)
Tight deadline     -> Use EP + BVA instead of every input (Exhaustive Impossible)
Sprint planning    -> Review stories early (Shift-Left)
Every 2-3 releases -> Refresh regression suite (Pesticide Paradox)`,
    codeLabel: 'ISTQB Guide',
    interviewTip: 'If asked "Can we test 100% of every input?", cite **Exhaustive testing is impossible** and explain how you use **risk-based testing + EP/BVA**.',
    visual: {
      title: 'Risk-Based Testing Strategy',
      flow: [
        { label: 'Early Review', sub: 'Shift-Left', tone: 'accent' },
        { label: 'Cluster Focus', sub: '80/20 hot modules', tone: 'warn' },
        { label: 'Refresh Suite', sub: 'Avoid Pesticide', tone: 'muted' },
        { label: 'User Value', sub: 'Meet real needs', tone: 'ok' },
      ],
      caption: 'Smart QA optimizes for highest risk coverage instead of impossible 100% combinations.',
    },
    analogy: 'Pesticide paradox: spraying the same bug spray forever stops working on bugs that adapt — you must update your tests as the app evolves.',
    oneLiners: [
      { q: 'What is the Pesticide Paradox?', a: 'Running the exact same test cases repeatedly stops uncovering new defects; tests must be regularly reviewed and expanded.' },
      { q: 'What is the Absence-of-Errors fallacy?', a: 'Finding and fixing zero bugs is useless if the built feature does not satisfy the user’s actual goal.' },
    ],
  },

  // ─── 2. Test Levels & Types ───
  {
    id: 4,
    category: '2. Test Levels & Types',
    level: 'Beginner',
    title: 'Test Levels: Unit, Integration, System & UAT',
    summary:
      'Testing happens in layers from smallest functions to real business workflows. Follow the **Testing Pyramid**: lots of fast unit tests, solid API/integration tests, and focused end-to-end UI tests.',
    keyPoints: [
      '**Unit Testing**: Tests individual functions/classes in isolation (developers, Pytest/JUnit/Jest).',
      '**Integration Testing**: Verifies interaction between modules, APIs, and databases.',
      '**System Testing**: End-to-end testing of the complete integrated app in staging (QA team).',
      '**UAT (User Acceptance Testing)**: Business/end-users verify the app works for real workflows (**Alpha** internal, **Beta** external).',
    ],
    code: `# Testing Pyramid (bottom -> top)
      /  E2E UI (Few, Slow, Expensive)   \\
     /  Integration / API (Medium)        \\
    /   Unit Tests (Many, Fast, Cheap)     \\`,
    codeLabel: 'Test Pyramid',
    interviewTip: 'Mention why teams keep UI E2E tests lean: they are slower and flakier than unit and API tests.',
    visual: {
      title: '4 Test Levels',
      flow: [
        { label: 'Unit', sub: 'Single function', tone: 'ok' },
        { label: 'Integration', sub: 'APIs + DB links', tone: 'accent' },
        { label: 'System', sub: 'Full staging app', tone: 'warn' },
        { label: 'UAT', sub: 'Real user sign-off', tone: 'ok' },
      ],
      caption: 'Each level catches a different class of defect at lower cost earlier in the pipeline.',
    },
    analogy: 'Car manufacturing: test one spark plug (Unit), test engine + transmission together (Integration), test-drive the whole car (System), let a real customer drive it (UAT).',
    oneLiners: [
      { q: 'Alpha vs Beta testing?', a: 'Alpha is done internally by staff before release; Beta is done by real external users in their own environments.' },
      { q: 'Top-down vs Bottom-up integration?', a: 'Top-down uses **stubs** to simulate lower modules; Bottom-up uses **drivers** to simulate higher modules.' },
    ],
  },
  {
    id: 5,
    category: '2. Test Levels & Types',
    level: 'Beginner',
    title: 'Smoke vs Sanity vs Regression vs Retesting',
    summary:
      'One of the **most frequently asked** QA interview questions! Know the exact difference between build health checks (**Smoke**), focused fix checks (**Sanity**), verifying a bug fix (**Retesting**), and ensuring nothing else broke (**Regression**).',
    keyPoints: [
      '**Smoke Testing** ("Build Verification"): Broad, shallow check of critical flows after a new build. If it fails, **reject the build immediately**.',
      '**Sanity Testing**: Narrow, deep check on a specific changed feature/bug fix after a minor build.',
      '**Retesting**: Re-running the exact failed test case with the same data to confirm the **reported bug is fixed**.',
      '**Regression Testing**: Re-running existing unaffected test cases to verify the change **did not break working features**.',
    ],
    code: `# Quick comparison
Build arrives  -> Smoke Test (login, home, checkout work?)
Bug #42 fixed  -> Retesting (is Bug #42 actually fixed?)
Related area   -> Sanity Test (narrow check on changed flow)
Full safety    -> Regression Test (did anything else break?)`,
    codeLabel: 'Comparison',
    interviewTip: 'Never confuse **Retesting** (confirming a failed test now passes) with **Regression** (confirming passing tests still pass).',
    visual: {
      title: 'When Each Test Runs',
      flow: [
        { label: 'Smoke', sub: 'New build alive?', tone: 'accent' },
        { label: 'Retest', sub: 'Bug #42 fixed?', tone: 'ok' },
        { label: 'Sanity', sub: 'Narrow area check', tone: 'warn' },
        { label: 'Regression', sub: 'Nothing else broke', tone: 'ok' },
      ],
      caption: 'Smoke gates testing; Retest confirms the fix; Regression guards existing features.',
    },
    analogy: 'After a plumber fixes your kitchen sink: turning on that faucet is **Retesting**, checking nearby dishwashers/pipes is **Sanity**, checking every faucet in the house is **Regression**.',
    oneLiners: [
      { q: 'Smoke vs Sanity?', a: 'Smoke is broad & shallow (whole build stability); Sanity is narrow & deep (specific changed module).' },
      { q: 'Retesting vs Regression?', a: 'Retesting checks failed cases to confirm bug fixes; Regression checks passed cases to ensure no unintended side effects.' },
    ],
  },
  {
    id: 6,
    category: '2. Test Levels & Types',
    level: 'Intermediate',
    title: 'Functional vs Non-Functional & White-Box vs Black-Box',
    summary:
      '**Functional testing** validates *what* the system does (features/business rules). **Non-Functional** validates *how well* it works (performance, security, usability, reliability).',
    keyPoints: [
      '**Black-Box**: Tester has no knowledge of internal code — tests inputs vs outputs (EP, BVA, Decision Table).',
      '**White-Box**: Tester inspects code paths, branches, and loops (statement/branch/path coverage).',
      '**Gray-Box**: Partial knowledge of internals (e.g., DB schema, API docs) to design sharper tests.',
      '**Non-Functional Types**: Load, Stress, Spike, Endurance/Soak, Security, Accessibility (WCAG), Compatibility.',
    ],
    code: `# Performance testing subtypes
Load Test   -> Expected peak traffic (e.g., 1,000 concurrent users)
Stress Test -> Push PAST peak to find breaking point & recovery
Spike Test  -> Sudden traffic burst (e.g., flash sale 0 -> 5,000)
Soak Test   -> Sustained load over hours (catches memory leaks)`,
    codeLabel: 'Perf Types',
    interviewTip: 'Be ready to give 1-line examples of **Load vs Stress vs Spike vs Soak** testing.',
    visual: {
      title: 'Testing Scope Split',
      flow: [
        { label: 'Functional', sub: 'What it does', tone: 'accent' },
        { label: 'Non-Functional', sub: 'Speed · Security', tone: 'warn' },
        { label: 'Black-Box', sub: 'Inputs / Outputs', tone: 'muted' },
        { label: 'White-Box', sub: 'Code coverage', tone: 'ok' },
      ],
      caption: 'A release is only truly ready when both functional behavior and non-functional qualities pass.',
    },
    analogy: 'Checking whether a car starts and brakes is **Functional**; checking top speed, fuel economy, and crash safety is **Non-Functional**.',
    oneLiners: [
      { q: 'Load vs Stress testing?', a: 'Load tests expected normal/peak traffic; Stress pushes beyond limits to find where and how the system breaks.' },
      { q: 'Black-Box vs White-Box?', a: 'Black-Box tests specs without seeing code; White-Box tests internal logic, branches, and code paths.' },
    ],
  },

  // ─── 3. Test Design Techniques ───
  {
    id: 7,
    category: '3. Test Design',
    level: 'Beginner',
    title: 'Equivalence Partitioning (EP) & Boundary Value Analysis (BVA)',
    summary:
      'Since testing every single input is impossible, **EP** groups inputs into equivalent valid/invalid buckets, and **BVA** tests the exact edges where off-by-one bugs (`<` vs `<=`) hide.',
    keyPoints: [
      '**EP**: If valid age is `18–60`, partitions are: Invalid `<18` (pick `10`), Valid `18–60` (pick `35`), Invalid `>60` (pick `75`).',
      '**BVA (2-value / 3-value)**: Test exact boundaries: `17, 18, 19` and `59, 60, 61`!',
      'Most real production defects happen right at **min, min-1, max, max+1**, empty string, `0`, `null`, and max length.',
      'Combine EP + BVA to get maximum bug-finding power with minimal test cases.',
    ],
    code: `# Rule: Username length must be 6 to 12 characters
EP Partitions:
  Invalid (<6)   -> "abc"
  Valid (6..12)  -> "yadnesh9"
  Invalid (>12)  -> "thisnameiswaytoolong"

BVA Edges (highest bug probability!):
  Min edge -> 5 (fail), 6 (pass), 7 (pass)
  Max edge -> 11 (pass), 12 (pass), 13 (fail)`,
    codeLabel: 'EP + BVA Example',
    interviewTip: 'QA interviewers almost always give a live input range (e.g., `1 to 100` or password `8–16 chars`) and ask you to list EP + BVA cases.',
    visual: {
      title: 'Edge Bug Zones (18–60)',
      flow: [
        { label: 'Invalid < 18', sub: 'Test: 10, 17', tone: 'warn' },
        { label: 'Min Edge', sub: 'Test: 18, 19', tone: 'accent' },
        { label: 'Valid Middle', sub: 'Test: 35', tone: 'ok' },
        { label: 'Max Edge', sub: 'Test: 59, 60, 61', tone: 'warn' },
      ],
      caption: 'Off-by-one defects (`<` instead of `<=`) cluster directly on the edges.',
    },
    analogy: 'Checking a fence: you don’t measure every millimeter of wire, you inspect the middle of each panel (EP) and pay close attention to the corner posts where gaps happen (BVA).',
    oneLiners: [
      { q: 'Why does BVA catch more bugs than random inputs?', a: 'Developers frequently make off-by-one mistakes (`<` vs `<=`, `0` vs `1` indexing) directly at boundary values.' },
      { q: 'How many values for 2-value BVA on range [1, 100]?', a: '4 edge values: `0, 1` (min) and `100, 101` (max).' },
    ],
  },
  {
    id: 8,
    category: '3. Test Design',
    level: 'Intermediate',
    title: 'Decision Tables, State Transition & Error Guessing',
    summary:
      'Use **Decision Tables** when outcomes depend on combinations of conditions (AND/OR business rules). Use **State Transition** when behavior depends on previous state (e.g., login lockout after 3 fails).',
    keyPoints: [
      '**Decision Table**: Columns = rules combining conditions (e.g., `Member?` × `Cart >= $50?` → `Free Shipping?`).',
      '**State Transition**: Valid transitions (`Pending → Paid → Shipped`) AND invalid transitions (`Shipped → Cancel` should fail!).',
      '**Error Guessing**: Experience-based testing for classic pitfalls: double-submit, back button after checkout, emoji/Unicode, leap year, timezone.',
      '**Exploratory Testing**: Simultaneous learning, test design, and execution within a time-boxed session.',
    ],
    code: `# Decision Table: Discount Eligibility
Rule 1: Member=Yes, Order>=50 -> 20% off
Rule 2: Member=Yes, Order<50  -> 10% off
Rule 3: Member=No,  Order>=50 -> 5% off
Rule 4: Member=No,  Order<50  -> 0% off

# State Transition: Login Lockout
LoggedOut --(fail 1)--> Attempt1 --(fail 2)--> Attempt2 --(fail 3)--> LOCKED`,
    codeLabel: 'Design Rules',
    interviewTip: 'Mention testing **invalid transitions** in State Transition — testers often forget to check that blocked transitions actually stay blocked.',
    visual: {
      title: 'Order State Machine',
      flow: [
        { label: 'Draft', sub: 'Add items', tone: 'muted' },
        { label: 'Paid', sub: 'Payment OK', tone: 'accent' },
        { label: 'Shipped', sub: 'Cannot cancel', tone: 'warn' },
        { label: 'Delivered', sub: 'Return window', tone: 'ok' },
      ],
      caption: 'Verify both allowed forward moves and rejected illegal moves.',
    },
    analogy: 'A Decision Table is a restaurant combo chart; a State Transition diagram is a metro map showing which stations connect.',
    oneLiners: [
      { q: 'When to use a Decision Table?', a: 'When output depends on multiple boolean/rule combinations (e.g., pricing, coupons, permissions).' },
      { q: 'What is Exploratory Testing?', a: 'Unscripted, time-boxed testing where the QA learns the app, designs ideas, and tests them simultaneously.' },
    ],
  },
  {
    id: 9,
    category: '3. Test Design',
    level: 'Beginner',
    title: 'Writing Great Test Cases & RTM (Traceability Matrix)',
    summary:
      'A good test case is **clear, atomic, repeatable, and independent** so any teammate can run it and reach the same pass/fail verdict. **RTM** maps every requirement to test cases so nothing is missed.',
    keyPoints: [
      'Core fields: **ID, Title, Preconditions, Test Data, Steps, Expected Result, Actual Result, Status, Priority**.',
      'Always cover **Positive** (happy path), **Negative** (invalid inputs), and **Edge/Boundary** cases.',
      '**RTM (Requirement Traceability Matrix)**: Maps `Req ID → Test Case ID(s) → Defect ID(s)` to prove 100% requirement coverage.',
      'Keep test cases independent — one test failure shouldn’t break the next test.',
    ],
    code: `# Good Test Case Example
ID: TC_AUTH_004
Title: Reject login with valid email and wrong password
Precondition: Active user exists (qa@example.com)
Steps:
  1. Open /login
  2. Enter qa@example.com + "WrongPass!1"
  3. Click Sign In
Expected: HTTP 401; shows generic "Invalid email or password"
Priority: High`,
    codeLabel: 'Test Case',
    interviewTip: 'When asked to write test cases for a login page or ATM, organize your answer into **Positive, Negative, Boundary, Security, and UI/Accessibility**.',
    visual: {
      title: 'RTM Coverage Chain',
      flow: [
        { label: 'Req ID', sub: 'Business rule', tone: 'muted' },
        { label: 'Test Case', sub: 'Pos / Neg / Edge', tone: 'accent' },
        { label: 'Execution', sub: 'Pass / Fail', tone: 'ok' },
        { label: 'Defect ID', sub: 'Linked bug', tone: 'warn' },
      ],
      caption: 'RTM proves every requirement is tested and reveals coverage gaps before release.',
    },
    analogy: 'RTM is like a packing checklist matched to your trip itinerary — you can immediately verify nothing essential was left behind.',
    oneLiners: [
      { q: 'What is RTM?', a: 'Requirement Traceability Matrix — links requirements to test cases and defects to ensure complete coverage.' },
      { q: 'What makes a test case "good"?', a: 'Clear steps, exact expected result, independent/repeatable, and covers positive, negative, and boundary cases.' },
    ],
  },

  // ─── 4. Defect Management & Agile QA ───
  {
    id: 10,
    category: '4. Defects & Agile',
    level: 'Beginner',
    title: 'Bug Life Cycle & Writing Actionable Bug Reports',
    summary:
      'A clear bug report saves developers hours of back-and-forth. Always follow the **Defect Life Cycle** and include exact **Steps to Reproduce, Expected vs Actual, Environment, and Evidence**.',
    keyPoints: [
      '**Typical Flow**: `New → Assigned → Open → Fixed → Retest → Verified/Closed` (or `Reopened` if still failing).',
      '**Other Statuses**: `Duplicate`, `Rejected/Not a Bug`, `Deferred` (postponed to future release), `Cannot Reproduce`.',
      'Must-have bug report fields: **Clear Title, Environment/Build, Steps to Reproduce, Expected vs Actual, Screenshot/Video/Logs, Severity & Priority**.',
    ],
    code: `# Actionable Bug Report Template
Title: [Checkout] Double-click on "Pay" charges card twice
Env:   Staging v2.4.1 · Chrome 130 · macOS
Steps:
  1. Add item to cart and proceed to Checkout
  2. Click "Pay Now" twice quickly within 300ms
Expected: Button disables on first click; only 1 charge
Actual:   2 identical POST /api/pay requests succeed
Evidence: Network HAR + screen recording attached
Severity: Critical | Priority: High`,
    codeLabel: 'Bug Report',
    interviewTip: 'Always verify the bug is **reproducible** and check for **duplicates** before logging a new ticket.',
    visual: {
      title: 'Defect Life Cycle',
      flow: [
        { label: 'New / Open', sub: 'Logged + assigned', tone: 'muted' },
        { label: 'Fixed', sub: 'Dev deploys fix', tone: 'accent' },
        { label: 'Retest', sub: 'QA verifies', tone: 'warn' },
        { label: 'Closed', sub: 'Or Reopened!', tone: 'ok' },
      ],
      caption: 'Only QA should move a bug to Verified/Closed after retesting in staging.',
    },
    analogy: 'A vague bug report is like telling a mechanic "my car makes a noise"; a great one gives the exact speed, road condition, dashboard light, and a video clip.',
    oneLiners: [
      { q: 'What is a Deferred bug?', a: 'A valid defect accepted for fixing in a future release rather than the current one due to low priority or schedule.' },
      { q: 'What do you do if a dev marks your bug "Cannot Reproduce"?', a: 'Double-check build/env/data, attach exact steps + video/logs, and pair briefly with the dev to reproduce together.' },
    ],
  },
  {
    id: 11,
    category: '4. Defects & Agile',
    level: 'Beginner',
    title: 'Severity vs Priority (Classic 2x2 Examples)',
    summary:
      '**Severity** measures the *technical impact* on the system (usually set by QA). **Priority** measures the *business urgency* to fix it (usually set by Product/Lead).',
    keyPoints: [
      '**High Severity, High Priority**: Checkout crashes on production for all users.',
      '**High Severity, Low Priority**: Crash inside a deprecated admin report used once a year.',
      '**Low Severity, High Priority**: Misspelled company logo/name on the homepage before a major launch.',
      '**Low Severity, Low Priority**: Tiny 2px alignment shift in an internal footer.',
    ],
    code: `# Quick 2x2 Matrix
                  Low Priority                 High Priority
High Severity  | Rare legacy page crash     | Prod login/payment broken
Low Severity   | Minor footer typo          | Homepage brand logo typo`,
    codeLabel: '2x2 Matrix',
    interviewTip: 'QA interviews LOVE asking for **1 example of High Severity + Low Priority** AND **1 example of Low Severity + High Priority**. Memorize both!',
    visual: {
      title: 'Severity vs Priority',
      flow: [
        { label: 'Severity', sub: 'Tech impact (QA)', tone: 'warn' },
        { label: 'Priority', sub: 'Fix urgency (PM)', tone: 'accent' },
        { label: 'Both High', sub: 'Fix immediately', tone: 'warn' },
        { label: 'Both Low', sub: 'Backlog later', tone: 'muted' },
      ],
      caption: 'Technical damage and business urgency don’t always match — communicate both clearly.',
    },
    analogy: 'A typo in your restaurant’s giant neon sign is Low Severity (food still cooks) but High Priority (hurts reputation immediately).',
    oneLiners: [
      { q: 'Low Severity + High Priority example?', a: 'A typo in the company name or broken brand logo on the landing page right before a big launch.' },
      { q: 'High Severity + Low Priority example?', a: 'A crash in an old unused feature or internal page visited only once a year.' },
    ],
  },
  {
    id: 12,
    category: '4. Defects & Agile',
    level: 'Intermediate',
    title: 'Test Plan vs Test Strategy & Shift-Left in Agile',
    summary:
      'A **Test Strategy** is a high-level, long-lived org document defining the *testing approach*. A **Test Plan** is a project-specific blueprint covering *scope, schedule, environments, risks, and owners*.',
    keyPoints: [
      '**Test Plan includes**: Scope (in/out), Approach, Schedule, Entry/Exit criteria, Environments, Test Data, Risks & Mitigations, Roles.',
      '**Shift-Left Testing**: Involve QA during grooming/design to catch ambiguous requirements *before* code is written.',
      '**Definition of Done (DoD)**: Story isn’t Done until acceptance criteria, unit/API tests, code review, and QA pass.',
    ],
    code: `# Test Strategy vs Test Plan
Test Strategy -> Org-level, stable, "HOW we test" (tools, levels, standards)
Test Plan     -> Release-level, updated, "WHAT, WHO, WHEN we test"`,
    codeLabel: 'Docs Map',
    interviewTip: 'Highlight **Shift-Left** in Agile: asking edge-case questions during Sprint Refinement prevents bugs before a single line of code is committed.',
    visual: {
      title: 'Agile Shift-Left Flow',
      flow: [
        { label: 'Refinement', sub: 'Clarify AC early', tone: 'accent' },
        { label: 'Dev + Unit', sub: 'Fast feedback', tone: 'ok' },
        { label: 'PR + CI', sub: 'Auto API tests', tone: 'warn' },
        { label: 'Sprint Demo', sub: 'Meet DoD', tone: 'ok' },
      ],
      caption: 'Testing moves left into every stage of the sprint instead of cramming at the end.',
    },
    analogy: 'Test Strategy is the company’s permanent safety manual; Test Plan is the flight plan for one specific trip.',
    oneLiners: [
      { q: 'Test Plan vs Test Strategy?', a: 'Strategy is static/org-wide (overall approach); Plan is dynamic/project-specific (scope, dates, owners, risks).' },
      { q: 'What is Shift-Left testing?', a: 'Starting QA activities earlier (requirements review, static checks, TDD/unit tests) to catch defects cheaply.' },
    ],
  },

  // ─── 5. API, DB & Security Testing ───
  {
    id: 13,
    category: '5. API, DB & Security',
    level: 'Intermediate',
    title: 'REST API Testing (HTTP Methods, Status Codes & Schema)',
    summary:
      'API tests are faster, more stable, and catch backend bugs earlier than UI tests. Always verify **status codes, response body/schema, headers, auth rules, and negative/edge inputs**.',
    keyPoints: [
      'Methods: `GET` (read), `POST` (create), `PUT` (replace), `PATCH` (partial update), `DELETE` (remove).',
      'Status Codes: `200` OK, `201` Created, `204` No Content, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `409` Conflict, `422` Validation Error, `500` Server Error.',
      'Validate **JSON schema** (field names, types, nulls), **response time SLA**, **pagination**, and **idempotency**.',
    ],
    code: `# Postman / Automated API test assertions
pm.test("Status is 200", () => pm.response.to.have.status(200));
pm.test("Response < 500ms", () => pm.expect(pm.response.responseTime).to.be.below(500));
pm.test("Has user email", () => {
  const data = pm.response.json();
  pm.expect(data).to.have.property("email");
  pm.expect(data.email).to.be.a("string");
});`,
    codeLabel: 'Postman JS',
    interviewTip: 'Always test **401 (no token), 403 (wrong role/IDOR), 400 (bad JSON), and 404 (missing ID)** — not just `200 OK`!',
    visual: {
      title: 'API Test Checklist',
      flow: [
        { label: 'Status Code', sub: '200 / 201 / 4xx', tone: 'accent' },
        { label: 'JSON Schema', sub: 'Types · Required', tone: 'ok' },
        { label: 'Auth / IDOR', sub: '401 · 403 checks', tone: 'warn' },
        { label: 'Latency SLA', sub: '< 500ms', tone: 'muted' },
      ],
      caption: 'Testing APIs directly isolates backend defects fast and stabilizes CI pipelines.',
    },
    analogy: 'UI testing checks the restaurant dining room; API testing checks the kitchen pass directly to verify every dish matches the order ticket.',
    oneLiners: [
      { q: 'PUT vs PATCH?', a: 'PUT replaces the entire resource (idempotent); PATCH updates only the supplied fields.' },
      { q: '401 vs 403?', a: '401 = missing/invalid authentication; 403 = authenticated user lacks permission for the resource.' },
    ],
  },
  {
    id: 14,
    category: '5. API, DB & Security',
    level: 'Intermediate',
    title: 'Database / SQL Testing & Data Integrity Checks',
    summary:
      'UI showing "Saved!" doesn’t guarantee the database stored the right row. QA validates **CRUD persistence, constraints, null handling, duplicates, and transactional rollback** using SQL.',
    keyPoints: [
      'Verify API/UI creates, updates, and deletes match actual DB rows and timestamps.',
      'Check **Constraints**: `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`.',
      'Spot **orphan records** (`LEFT JOIN ... WHERE parent.id IS NULL`) and **duplicates** (`GROUP BY ... HAVING COUNT(*) > 1`).',
      'Ensure **rollback** leaves zero partial rows when a multi-step checkout fails midway.',
    ],
    code: `-- 1. Check duplicate emails
SELECT email, COUNT(*) AS cnt
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- 2. Check orphan orders (no matching user)
SELECT o.id
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
WHERE u.id IS NULL;`,
    codeLabel: 'SQL',
    interviewTip: 'Knowing `GROUP BY ... HAVING COUNT(*) > 1` and `LEFT JOIN ... IS NULL` clears almost every QA SQL screening test.',
    visual: {
      title: 'UI → API → DB Verification',
      flow: [
        { label: 'UI Action', sub: 'Create order', tone: 'muted' },
        { label: 'API Call', sub: 'POST 201', tone: 'accent' },
        { label: 'DB Query', sub: 'Verify row + FK', tone: 'ok' },
        { label: 'Rollback', sub: 'No orphan data', tone: 'warn' },
      ],
      caption: 'Confirming the final DB state catches silent data-loss and truncation bugs.',
    },
    analogy: 'Checking the receipt proves the register rang it up; querying the DB verifies the bank ledger actually updated.',
    oneLiners: [
      { q: 'How to find duplicate records in SQL?', a: 'Use `GROUP BY <col> HAVING COUNT(*) > 1`.' },
      { q: 'WHERE vs HAVING?', a: '`WHERE` filters individual rows before grouping; `HAVING` filters grouped aggregates after `GROUP BY`.' },
    ],
  },
  {
    id: 15,
    category: '5. API, DB & Security',
    level: 'Advanced',
    title: 'Basic Security Testing for QA (OWASP Checklist)',
    summary:
      'Every modern QA engineer checks basic **security test cases** during feature testing: auth enforcement, IDOR, injection payloads, safe error messages, and session cookie flags.',
    keyPoints: [
      '**AuthZ/IDOR**: Try accessing another user’s resource ID with your token → must return `403`.',
      '**Input Safety**: Test SQLi (`\' OR 1=1 --`) and XSS (`<script>alert(1)</script>`) probes in staging inputs → must be safely rejected or escaped.',
      '**Session Flags**: Confirm cookies have `HttpOnly`, `Secure`, and `SameSite`.',
      '**Rate Limiting & Errors**: Confirm brute-force login throttles and 500 errors hide stack traces.',
    ],
    code: `# Quick QA Security Smoke Checklist (Staging Only!)
1. Unauth call to private API      -> Expect 401
2. User A requests User B record   -> Expect 403 (no IDOR)
3. Input <script>alert(1)</script> -> Expect escaped/rejected (no popup)
4. Check Set-Cookie header         -> Expect HttpOnly; Secure; SameSite
5. Trigger invalid JSON / 500      -> Expect generic error (no stack trace)`,
    codeLabel: 'Security QA',
    interviewTip: 'Mention running security checks **only on authorized staging/test environments** with test data — never on production.',
    visual: {
      title: 'QA Security Checks',
      flow: [
        { label: 'Auth / IDOR', sub: '401 & 403 gates', tone: 'warn' },
        { label: 'SQLi / XSS', sub: 'Input escaping', tone: 'accent' },
        { label: 'Cookies', sub: 'HttpOnly · Secure', tone: 'ok' },
        { label: 'Safe Errors', sub: 'No stack trace', tone: 'muted' },
      ],
      caption: 'Catching obvious OWASP flaws during QA prevents costly production vulnerabilities.',
    },
    analogy: 'Checking that the doors actually lock (security QA) right after checking that they open smoothly (functional QA).',
    oneLiners: [
      { q: 'Simple QA test for IDOR?', a: 'Log in as User A, request User B’s resource ID via API/URL, and verify the server returns `403 Forbidden`.' },
      { q: 'Why check cookie flags in QA?', a: 'Missing `HttpOnly` or `Secure` leaves user session tokens vulnerable to XSS theft or plaintext sniffing.' },
    ],
  },

  // ─── 6. Automation & CI/CD ───
  {
    id: 16,
    category: '6. Automation & CI',
    level: 'Intermediate',
    title: 'Selenium / Playwright Best Practices & Page Object Model (POM)',
    summary:
      'Good test automation is **fast, reliable, and easy to maintain**. Use **stable locators** (`data-testid`), **explicit waits** (never `sleep()`), and **Page Object Model (POM)** to separate page locators from test logic.',
    keyPoints: [
      '**Locator Priority**: `data-testid` / `id` / `role+name` > clean CSS > relative XPath. Avoid brittle absolute XPaths!',
      '**Waits**: Use **Explicit / Auto-waits** (`WebDriverWait` / Playwright auto-wait). Avoid hardcoded `time.sleep(5)`.',
      '**Page Object Model (POM)**: One class per page holding locators + actions so a UI change only needs updating in **one place**.',
      '**Flaky Tests**: Caused by race conditions, shared mutable test data, or timing assumptions.',
    ],
    code: `# Page Object Model example (Playwright / Python)
class LoginPage:
    def __init__(self, page):
        self.page = page
        self.email = page.get_by_test_id("login-email")
        self.password = page.get_by_test_id("login-password")
        self.submit = page.get_by_role("button", name="Sign In")

    def login(self, email: str, pwd: str):
        self.email.fill(email)
        self.password.fill(pwd)
        self.submit.click()`,
    codeLabel: 'Python POM',
    interviewTip: 'When asked "How do you fix flaky tests?", mention **replacing `sleep()` with explicit waits, using stable `data-testid` locators, and isolating test data**.',
    visual: {
      title: 'Maintainable Automation Stack',
      flow: [
        { label: 'Stable Locators', sub: 'data-testid / role', tone: 'accent' },
        { label: 'Explicit Waits', sub: 'No time.sleep()', tone: 'warn' },
        { label: 'POM Pattern', sub: 'Dry page classes', tone: 'ok' },
        { label: 'Isolated Data', sub: 'Parallel-safe', tone: 'ok' },
      ],
      caption: 'Clean architecture prevents test suites from turning brittle as the UI evolves.',
    },
    analogy: 'POM is like a TV remote: test scripts just press `login()` instead of reaching inside the TV to rewire circuits every time the UI shifts.',
    oneLiners: [
      { q: 'Implicit vs Explicit Wait?', a: 'Implicit sets a global polling timeout for all elements; Explicit waits for a specific condition (clickable/visible) on one element.' },
      { q: 'Main benefit of Page Object Model?', a: 'Separates locators from test logic, cutting duplication and making UI maintenance much easier.' },
    ],
  },
  {
    id: 17,
    category: '6. Automation & CI',
    level: 'Intermediate',
    title: 'Pytest Fixtures, Assertions & Parameterized Tests',
    summary:
      '**Pytest** keeps Python QA tests readable and reusable with **fixtures** (setup/teardown), clear `assert` diffs, and **`@pytest.mark.parametrize`** to run one test across many EP/BVA inputs.',
    keyPoints: [
      '**Fixtures**: Share clean setup/teardown (browser, API client, DB transaction) across tests using `yield`.',
      '**Parametrize**: Test 10 boundary values cleanly without copy-pasting 10 functions.',
      '**Markers**: Tag fast `@pytest.mark.smoke` vs `@pytest.mark.regression` suites for CI.',
    ],
    code: `import pytest

@pytest.mark.parametrize("age, expected", [
    (17, False), (18, True), (35, True), (60, True), (61, False),
])
def test_age_eligibility(age, expected):
    assert is_eligible_age(age) is expected`,
    codeLabel: 'Pytest',
    interviewTip: 'Mention running `@pytest.mark.smoke` on every PR and the full regression suite nightly or before release.',
    visual: {
      title: 'Pytest Execution Flow',
      flow: [
        { label: 'Fixture Setup', sub: 'Fresh state', tone: 'muted' },
        { label: 'Parametrize', sub: 'EP / BVA matrix', tone: 'accent' },
        { label: 'Assert', sub: 'Actual == Exp', tone: 'ok' },
        { label: 'Teardown', sub: 'Clean DB / tab', tone: 'muted' },
      ],
      caption: 'Fixtures guarantee test isolation so tests pass in any order.',
    },
    analogy: 'A Pytest fixture is like a chef prepping a clean cutting board before each dish and wiping it afterward.',
    oneLiners: [
      { q: 'What does `yield` do inside a Pytest fixture?', a: 'Code before `yield` runs as setup; code after `yield` runs as teardown even if the test fails.' },
      { q: 'What should you automate first?', a: 'High-value repetitive smoke/regression flows, API checks, and stable features — not one-off or rapidly changing UIs.' },
    ],
  },
  {
    id: 18,
    category: '6. Automation & CI',
    level: 'Advanced',
    title: 'CI/CD Test Integration & Quality Gates',
    summary:
      'Automated tests deliver maximum value when they run automatically on every **Pull Request** in **GitHub Actions / Jenkins / GitLab CI**, blocking bad code from merging.',
    keyPoints: [
      '**PR Gate**: Fast unit + lint + API smoke tests (< 5 min) block merge on failure.',
      '**Nightly Build**: Full E2E regression + cross-browser + performance/security scans.',
      '**Artifacts**: Always upload HTML reports, failure screenshots, videos, and trace logs for quick triage.',
      '**Metrics**: Pass rate, flaky-test rate, defect leakage (escaped bugs), defect density.',
    ],
    code: `# .github/workflows/qa.yml (snippet)
name: QA Suite
on: [pull_request]
jobs:
  smoke:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -r requirements.txt
      - run: pytest -m smoke --html=report.html --self-contained-html
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: qa-report, path: report.html }`,
    codeLabel: 'GitHub Actions',
    interviewTip: 'Mention `if: always()` on artifact upload — otherwise reports/screenshots vanish on the exact failed runs you need to debug!',
    visual: {
      title: 'CI/CD Quality Gates',
      flow: [
        { label: 'PR Opened', sub: 'Trigger workflow', tone: 'muted' },
        { label: 'Fast Smoke', sub: 'Unit + API < 5m', tone: 'accent' },
        { label: 'Full Regress', sub: 'Nightly E2E', tone: 'warn' },
        { label: 'Artifacts', sub: 'Logs + video', tone: 'ok' },
      ],
      caption: 'Automated gates catch regressions before human reviewers even open the PR.',
    },
    analogy: 'CI/CD gates are like automated airport luggage scanners checking every bag before it reaches the plane.',
    oneLiners: [
      { q: 'What is Defect Leakage?', a: 'Percentage of bugs that escaped QA/staging and were discovered by users in production.' },
      { q: 'Why keep PR smoke tests fast?', a: 'So developers get quick feedback and don’t ignore or bypass the CI pipeline.' },
    ],
  },

  // ─── 7. 2-Round Interview Q&A ───
  {
    id: 19,
    category: '7. 2-Round Interview Q&A',
    level: 'Beginner',
    title: 'Technical Round 1: 20 Basic QA Interview Q&A',
    summary:
      'High-probability **Basic** interview questions with crisp answers covering **QA/QC, SDLC/STLC, test types, EP/BVA, Bug Life Cycle, Severity vs Priority, and SQL/API basics**.',
    keyPoints: [
      'Round 1 tests **clarity, definitions, and test-case thinking**.',
      'Give a 1-sentence definition plus 1 real example.',
    ],
    code: `# Round 1 Rapid Comparisons
QA vs QC           -> Prevention (process) vs Detection (product)
Smoke vs Sanity    -> Broad shallow build check vs Narrow deep area check
Retest vs Regress  -> Confirm bug fix vs Confirm nothing else broke
Severity vs Prior  -> Technical impact (QA) vs Fix urgency (Business)
Verify vs Validate -> Built right? (static) vs Right product? (dynamic)`,
    codeLabel: 'Round 1 Cheat Sheet',
    interviewTip: 'Speak clearly and structure test-case questions into **Positive, Negative, Boundary, and Security**.',
    visual: {
      title: 'Round 1 Focus',
      flow: [
        { label: 'QA / STLC', sub: 'Core theory', tone: 'accent' },
        { label: 'Test Types', sub: 'Smoke · Regress', tone: 'muted' },
        { label: 'EP / BVA', sub: 'Design cases', tone: 'warn' },
        { label: 'Bugs & SQL', sub: 'Sev vs Pri', tone: 'ok' },
      ],
      caption: 'Clear fundamentals get you smoothly into Round 2.',
    },
    analogy: 'Round 1 proves your manual testing foundation is rock solid.',
    oneLiners: [
      { q: 'Most asked QA Round 1 pair?', a: 'Smoke vs Sanity, Retesting vs Regression, and Severity vs Priority.' },
    ],
    interviewQA: [
      { level: 'Basic', tag: 'Fundamentals', q: 'What is the difference between QA, QC, and Software Testing?', a: '**QA** is process-oriented and prevents defects (standards, reviews). **QC** is product-oriented and detects defects. **Testing** executes software to compare actual vs expected results.' },
      { level: 'Basic', tag: 'Fundamentals', q: 'Difference between Error, Defect/Bug, and Failure?', a: 'A human mistake is an **Error**, which introduces a **Defect/Bug** in code/design, causing incorrect runtime behavior (**Failure**) when executed.' },
      { level: 'Basic', tag: 'Fundamentals', q: 'Verification vs Validation?', a: '**Verification** (static — reviews, inspections) asks *"Are we building the product right?"*. **Validation** (dynamic — running tests) asks *"Are we building the right product?"*.' },
      { level: 'Basic', tag: 'Fundamentals', q: 'What are the phases of STLC?', a: 'Requirement Analysis → Test Planning → Test Case Design → Environment Setup → Test Execution → Defect Tracking & Test Closure.' },
      { level: 'Basic', tag: 'Fundamentals', q: 'What are Entry and Exit Criteria?', a: '**Entry** defines preconditions to begin testing (stable build, env ready, test data). **Exit** defines conditions to finish/sign off (pass rate met, zero open Critical/Blocker bugs).' },
      { level: 'Basic', tag: 'Principles', q: 'Why is Exhaustive Testing impossible?', a: 'Testing every input/path/device combination takes infinite time. Instead, QA uses **risk-based testing**, **EP**, and **BVA**.' },
      { level: 'Basic', tag: 'Principles', q: 'Explain the Pesticide Paradox.', a: 'Running the exact same tests repeatedly stops finding new bugs. Test suites must be regularly updated and expanded.' },
      { level: 'Basic', tag: 'Principles', q: 'What is Defect Clustering?', a: 'The 80/20 rule: most defects tend to concentrate inside a small number of complex or frequently changed modules.' },
      { level: 'Basic', tag: 'Test Types', q: 'Smoke Testing vs Sanity Testing?', a: '**Smoke** is a broad, shallow check verifying a new build is stable enough for testing. **Sanity** is a narrow, deep check on a specific changed module or bug fix.' },
      { level: 'Basic', tag: 'Test Types', q: 'Retesting vs Regression Testing?', a: '**Retesting** re-runs the failed test case to verify a bug fix works. **Regression** re-runs existing passing tests to confirm nothing else broke.' },
      { level: 'Basic', tag: 'Test Types', q: 'Functional vs Non-Functional testing?', a: '**Functional** checks *what* the app does (features/rules). **Non-Functional** checks *how well* it performs (speed, security, usability, reliability).' },
      { level: 'Basic', tag: 'Test Types', q: 'Black-Box vs White-Box testing?', a: '**Black-Box** tests inputs/outputs without viewing code. **White-Box** inspects internal code structure, branches, and paths.' },
      { level: 'Basic', tag: 'Test Design', q: 'Explain Equivalence Partitioning (EP) and Boundary Value Analysis (BVA).', a: '**EP** splits inputs into valid/invalid groups so you pick one representative per group. **BVA** focuses on the edges (`min-1, min, min+1, max-1, max, max+1`) where off-by-one bugs hide.' },
      { level: 'Basic', tag: 'Test Design', q: 'What is a Requirement Traceability Matrix (RTM)?', a: 'A table mapping every **Requirement ID → Test Case ID(s) → Defect ID(s)** to prove complete coverage and expose gaps.' },
      { level: 'Basic', tag: 'Test Design', q: 'What fields belong in a good test case?', a: 'ID, Title, Preconditions, Test Data, Steps, Expected Result, Actual Result, Status, and Priority.' },
      { level: 'Basic', tag: 'Defects', q: 'Walk through the Bug Life Cycle.', a: '`New → Assigned → Open → Fixed → Retest → Verified/Closed` (or `Reopened` if still broken). Other outcomes: `Duplicate`, `Rejected`, `Deferred`.' },
      { level: 'Basic', tag: 'Defects', q: 'Give an example of High Severity + Low Priority, and Low Severity + High Priority.', a: '**High Sev / Low Pri**: Crash on a rarely used legacy report. **Low Sev / High Pri**: Typo in the company logo/name on the homepage right before launch.' },
      { level: 'Basic', tag: 'Agile', q: 'What is Shift-Left Testing?', a: 'Starting testing early (reviewing requirements/AC during refinement, static checks, unit tests) to find defects when they are cheapest to fix.' },
      { level: 'Basic', tag: 'API', q: 'What does HTTP `401` vs `403` vs `404` vs `500` mean?', a: '`401` = Unauthenticated, `403` = Forbidden (no permission), `404` = Not found, `500` = Internal server error.' },
      { level: 'Basic', tag: 'SQL', q: 'How do you find duplicate email addresses in a `users` table?', a: '`SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`' },
    ],
  },
  {
    id: 20,
    category: '7. 2-Round Interview Q&A',
    level: 'Advanced',
    title: 'Technical Round 2: 15 Advanced QA Interview Q&A',
    summary:
      'Deep-dive **Advanced** scenarios covering **flaky automation, POM, CI/CD gates, API/DB testing, security QA, release sign-off under tight deadlines, and defect metrics**.',
    keyPoints: [
      'Round 2 evaluates **real-world judgment, automation design, and communication under pressure**.',
    ],
    code: `# Round 2 Release Readiness Check
- All P0/P1 smoke & regression green
- 0 open Blocker / Critical defects
- Known Low bugs documented + PM sign-off
- API SLA & basic security checks passed
- Rollback plan confirmed`,
    codeLabel: 'Release Gate',
    interviewTip: 'Be practical and risk-driven — QA advises on **risk and readiness** with data, not just "pass/fail".',
    visual: {
      title: 'Round 2 Scenarios',
      flow: [
        { label: 'Automation', sub: 'POM · Flaky fix', tone: 'accent' },
        { label: 'API / DB', sub: 'Schema · Rollback', tone: 'ok' },
        { label: 'Security QA', sub: 'IDOR · XSS checks', tone: 'warn' },
        { label: 'Release Risk', sub: 'Data-driven go/no-go', tone: 'ok' },
      ],
      caption: 'Show structured judgment across code, tools, and team collaboration.',
    },
    analogy: 'Round 2 checks whether you can own quality across a whole feature release.',
    oneLiners: [
      { q: 'What is Defect Leakage?', a: 'Bugs missed during QA/staging that escape to production users.' },
    ],
    interviewQA: [
      { level: 'Advanced', tag: 'Automation', q: 'How do you diagnose and permanently fix flaky UI tests?', a: 'Replace hardcoded `sleep()` with **explicit/auto-waits**, switch brittle XPaths to **`data-testid` / role locators**, isolate mutable test data per test, capture trace/video on failure, and quarantine truly unstable tests until fixed.' },
      { level: 'Advanced', tag: 'Automation', q: 'Explain the Page Object Model (POM) and why teams use it.', a: 'Each page/screen has a class holding its locators and user actions. Tests call high-level methods (`loginPage.login(...)`). When a UI locator changes, you fix it in **one file** instead of 40 test scripts.' },
      { level: 'Advanced', tag: 'Automation', q: 'Implicit Wait vs Explicit Wait vs Fluent Wait?', a: '**Implicit** sets a global timeout for element lookups. **Explicit** waits for a specific condition on one element. **Fluent** adds custom polling intervals and ignored exceptions.' },
      { level: 'Advanced', tag: 'Automation', q: 'Which tests should you automate FIRST — and which should stay manual?', a: 'Automate repetitive **smoke, critical regression, API, and cross-browser** checks on stable features. Keep **exploratory, usability, visual aesthetics, and one-off edge investigations** manual.' },
      { level: 'Advanced', tag: 'CI/CD', q: 'How do you structure automated QA in a CI/CD pipeline so developers don’t wait 45 minutes?', a: 'Run fast **unit + lint + API smoke (< 5 min)** as a blocking **PR gate**; run full **E2E regression, cross-browser, and perf/security scans** nightly or pre-release; always upload reports/screenshots with `if: always()`.' },
      { level: 'Advanced', tag: 'API', q: 'You get a REST API with no UI yet. List what you test beyond `200 OK`.', a: 'Verify **JSON schema & data types**, **auth (`401`/`403`/IDOR)**, **boundary/invalid payloads (`400`/`422`)**, **pagination/sorting**, **latency SLA**, **idempotency** on retries, and **DB state persistence**.' },
      { level: 'Advanced', tag: 'API', q: 'What is the difference between `PUT` and `PATCH`? How would you test idempotency?', a: '`PUT` replaces the entire resource and must be idempotent (calling twice leaves identical state). `PATCH` applies partial updates. Test idempotency by sending the exact same `PUT`/`DELETE` request twice and verifying state and status remain consistent without duplicates.' },
      { level: 'Advanced', tag: 'DB', q: 'How do you test for orphaned records and failed transaction rollbacks?', a: 'Find orphans with `LEFT JOIN parent p ON c.parent_id = p.id WHERE p.id IS NULL`. For rollback, force a failure on step 2 of a multi-table workflow and verify step 1 wrote zero partial rows.' },
      { level: 'Advanced', tag: 'Security QA', q: 'As a QA engineer, how do you test a new endpoint for Broken Access Control (IDOR)?', a: 'Create two test users (User A and User B), fetch User B’s resource ID using User A’s valid auth token, and assert the API returns **`403 Forbidden`** without leaking User B’s data.' },
      { level: 'Advanced', tag: 'Scenario', q: 'A developer says "It works on my machine!" on a Critical bug. What do you do?', a: 'Compare environment differences (build SHA, env vars, browser, test data, DB seed), share exact repro steps + network HAR/video + console logs, and pair briefly to reproduce together on staging.' },
      { level: 'Advanced', tag: 'Scenario', q: 'You have only 2 hours left before release and 200 regression cases to run. What is your plan?', a: 'Use **risk-based testing**: prioritize **P0/P1 critical revenue/auth flows**, flows touched by the recent code diff, and recent defect-cluster modules; run automated smoke in parallel; clearly document tested vs untested risk for leadership sign-off.' },
      { level: 'Advanced', tag: 'Scenario', q: 'Product wants to ship with a known High bug right before a big demo. How do you handle it?', a: 'Clearly quantify the **user impact, workaround, and risk** with evidence, propose options (hotfix vs feature-flag off vs delay), and **record formal stakeholder sign-off** if they accept the risk to ship.' },
      { level: 'Advanced', tag: 'Perf', q: 'Load vs Stress vs Spike vs Soak testing — give 1 use case for each.', a: '**Load**: expected peak traffic (1k users). **Stress**: push past peak to find breaking point & recovery. **Spike**: flash-sale instant burst. **Soak**: steady load for 12h to detect memory leaks.' },
      { level: 'Advanced', tag: 'Metrics', q: 'Which QA metrics actually matter to leadership (and why)?', a: '**Defect Leakage** (escaped prod bugs), **Test Pass/Fail Rate**, **Flaky Test Rate**, **Automation Coverage on P0/P1**, and **Mean Time to Retest/Close** — avoid vanity metrics like raw "number of bugs logged".' },
      { level: 'Advanced', tag: 'Strategy', q: 'Test Plan vs Test Strategy — when do you update each?', a: '**Test Strategy** is org-wide and updated rarely (new tools/standards). **Test Plan** is created and updated per release/feature (scope, dates, risks, Entry/Exit criteria, owners).' },
    ],
  },

  // ─── 8. MCQ Practice (50 Questions, 3 Options) ───
  {
    id: 21,
    category: '8. MCQ Practice (50 Qs)',
    level: 'Intermediate',
    title: '50 Software QA & Testing MCQs (3 Options)',
    summary:
      'Practice **50 interactive Software QA & Testing MCQs** with **3 options (`A`, `B`, `C`)** per question. Inline **See Result** + **Next**, **Latest 5**, **All Previous**, and **Submit All 50**.',
    keyPoints: [
      'Covers Fundamentals, STLC, Test Types, EP/BVA, Bug Life Cycle, API/DB, Security QA, Automation & CI/CD.',
      'Strictly 3 options per question (`A`, `B`, `C`).',
      'Separate saved progress from IT Security MCQs.',
    ],
    code: '',
    codeLabel: 'QA MCQs',
    interviewTip: 'Aim for 85%+ and review explanations for every wrong answer.',
    visual: {
      title: '50 QA MCQs',
      flow: [],
      caption: 'Interactive 3-option Software QA MCQ test.',
    },
    analogy: 'Quick drill before your QA technical rounds.',
    oneLiners: [],
  },
];
