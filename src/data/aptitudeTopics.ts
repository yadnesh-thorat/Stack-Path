import extraQuestions from './aptitudeQuestions.json';

export interface AptitudeFormula {
  name: string;
  formula: string;
}

export interface AptitudeExample {
  question: string;
  shortcut: string;
  answer: string;
}

export interface AptitudeTopic {
  id: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  formulas: AptitudeFormula[];
  tricks: string[];
  examples: AptitudeExample[];
}

const BASE_APTITUDE_TOPICS: AptitudeTopic[] = [
  {
    id: 1,
    category: '1. Numbers & Percentages',
    level: 'Beginner',
    title: 'Percentages & Successive Change Tricks',
    summary:
      'Convert percentages to fractions (`12.5% = 1/8`, `16.66% = 1/6`, `37.5% = 3/8`) to solve placement aptitude questions in seconds without heavy multiplication.',
    formulas: [
      { name: 'Percentage Change', formula: '((New - Old) / Old) × 100' },
      { name: 'Successive % Change', formula: 'a + b + (a × b) / 100' },
      { name: 'Price Up by x%, Cut Consumption', formula: '(x / (100 + x)) × 100 %' },
      { name: 'A is x% more than B -> B less than A', formula: '(x / (100 + x)) × 100 %' },
    ],
    tricks: [
      'Memorize key fractions: `1/4 = 25%`, `1/5 = 20%`, `1/6 = 16.67%`, `1/7 = 14.28%`, `1/8 = 12.5%`, `1/9 = 11.11%`, `1/12 = 8.33%`.',
      'If a number increases by `x%` and decreases by `x%`, there is ALWAYS a net **loss** of `(x² / 100)%`.',
    ],
    examples: [
      {
        question: 'A salary is increased by 20% and then decreased by 20%. What is the net % change?',
        shortcut: 'Equal +x% and -x% -> always -(x² / 100)% = -(20² / 100)% = -4%.',
        answer: '4% decrease',
      },
      {
        question: 'If sugar price rises by 25%, by how much % should consumption drop to keep spending same?',
        shortcut: '25% = 1/4 increase (4 -> 5). To return 5 -> 4, drop = 1/5 = 20%.',
        answer: '20%',
      },
      {
        question: 'In an exam, 35% failed in Math, 25% in English, and 10% in both. Find % who passed both.',
        shortcut: 'Failed in at least one = 35 + 25 - 10 = 50%. Passed both = 100 - 50 = 50%.',
        answer: '50%',
      },
    ],
  },
  {
    id: 2,
    category: '1. Numbers & Percentages',
    level: 'Beginner',
    title: 'Profit, Loss & Discount Shortcuts',
    summary:
      'Profit and Loss are always calculated on **Cost Price (CP)**, while Discount is always calculated on **Marked Price (MP)**.',
    formulas: [
      { name: 'Profit % / Loss %', formula: '((SP - CP) / CP) × 100' },
      { name: 'SP from Profit/Loss %', formula: 'SP = CP × (100 ± P/L) / 100' },
      { name: 'CP to MP Ratio', formula: 'CP / MP = (100 - Discount%) / (100 + Profit%)' },
      { name: 'Dishonest Dealer Profit %', formula: '(Error / (TrueWeight - Error)) × 100' },
    ],
    tricks: [
      'Use `CP / MP = (100 - D%) / (100 + P%)` to jump straight between Discount and Profit without assuming `CP = 100`.',
      'If two items are sold at the **same SP**, one at `x%` profit and one at `x%` loss -> overall **loss** of `(x² / 100)%`.',
    ],
    examples: [
      {
        question: 'A shopkeeper uses a 900g weight instead of 1000g and sells at CP. Find his profit %.',
        shortcut: 'Error = 100g, True sold = 900g -> Profit% = (100 / 900) × 100 = 11.11%.',
        answer: '11.11% profit',
      },
      {
        question: 'After a 20% discount on MP, a trader still earns 20% profit. If CP is ₹400, find MP.',
        shortcut: 'CP / MP = (100 - 20) / (100 + 20) = 80 / 120 = 2 / 3 -> MP = 400 × (3/2) = ₹600.',
        answer: '₹600',
      },
      {
        question: 'Cost price of 15 articles equals selling price of 12 articles. Find profit %.',
        shortcut: 'Profit% = ((15 - 12) / 12) × 100 = (3 / 12) × 100 = 25%.',
        answer: '25%',
      },
    ],
  },
  {
    id: 3,
    category: '1. Numbers & Percentages',
    level: 'Beginner',
    title: 'Unit Digit, Divisibility & Remainder Tricks',
    summary:
      'Cyclicity of unit digits (`4` cycle) and modular divisibility rules let you solve huge power expressions in 5 seconds.',
    formulas: [
      { name: 'Divisible by 3 / 9', formula: 'Sum of digits divisible by 3 / 9' },
      { name: 'Divisible by 4 / 8', formula: 'Last 2 digits / Last 3 digits divisible by 4 / 8' },
      { name: 'Divisible by 11', formula: '|(Sum of odd pos digits) - (Sum of even pos digits)| = 0 or 11k' },
      { name: 'Unit Digit Cyclicity', formula: 'Divide exponent by 4; if remainder = 0, use power 4' },
    ],
    tricks: [
      'Digits `0, 1, 5, 6` ALWAYS end in the same digit for any positive integer power.',
      'Digits `4` and `9` repeat every 2 powers (`4^odd = 4`, `4^even = 6`; `9^odd = 9`, `9^even = 1`).',
    ],
    examples: [
      {
        question: 'Find the unit digit of 7^2025.',
        shortcut: 'Divide 2025 by 4 -> remainder is 1. So unit digit = 7^1 = 7.',
        answer: '7',
      },
    ],
  },
  {
    id: 4,
    category: '2. Ratio, Average & Interest',
    level: 'Beginner',
    title: 'Simple & Compound Interest (2-Yr & 3-Yr Difference)',
    summary:
      'Master the direct `CI - SI` difference formulas and the `Tree Method` to avoid messy `(1 + r/100)^n` powers.',
    formulas: [
      { name: 'Simple Interest (SI)', formula: '(P × R × T) / 100' },
      { name: 'Compound Interest (CI)', formula: 'P × (1 + R/100)^T - P' },
      { name: 'CI - SI for 2 Years', formula: 'P × (R / 100)²' },
      { name: 'CI - SI for 3 Years', formula: 'P × (R / 100)² × (3 + R / 100)' },
    ],
    tricks: [
      'For **2 years** CI effective rate = `2R + R²/100 %` (e.g., `10%` for 2 yrs = `21%`, `5%` for 2 yrs = `10.25%`).',
      'Money doubles in `T` years at CI -> becomes `2^k` times in `k × T` years.',
    ],
    examples: [
      {
        question: 'Find the difference between CI and SI on ₹10,000 at 10% p.a. for 2 years.',
        shortcut: 'Diff = P × (R/100)² = 10000 × (10/100)² = 10000 × 0.01 = ₹100.',
        answer: '₹100',
      },
    ],
  },
  {
    id: 5,
    category: '2. Ratio, Average & Interest',
    level: 'Intermediate',
    title: 'Averages, Ages & Alligation (Mixtures) Rule',
    summary:
      'Use deviation from mean for fast averages and the Criss-Cross Alligation diagram for weighted averages and mixtures.',
    formulas: [
      { name: 'Average', formula: 'Sum of observations / Number of observations' },
      { name: 'Alligation Ratio', formula: '(Cheap : Dear) = (Dear - Mean) : (Mean - Cheap)' },
      { name: 'Replacement After n Ops', formula: 'Final Milk = Initial × (1 - Removed / Total)^n' },
    ],
    tricks: [
      'If a new person joins and average of `N` people increases by `d`, new person\'s value = `Old Avg + (N + 1) × d`.',
      'Age difference between two people NEVER changes over time — keep the difference equal in ratio problems!',
    ],
    examples: [
      {
        question: 'Average of 10 numbers is 20. One new number makes the average 22. Find the new number.',
        shortcut: 'New = 20 + 11 × 2 = 42.',
        answer: '42',
      },
    ],
  },
  {
    id: 6,
    category: '3. Time, Work & Speed',
    level: 'Intermediate',
    title: 'Time & Work (LCM Efficiency Method) + Pipes',
    summary:
      'Skip fractions (`1/A + 1/B`)! Assume **Total Work = LCM of days** so every person\'s daily work is a clean integer.',
    formulas: [
      { name: 'A & B Together (2 people)', formula: '(A × B) / (A + B) days' },
      { name: 'Chain Rule (MDH)', formula: '(M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2' },
      { name: 'Efficiency Ratio', formula: 'Efficiency ∝ 1 / Time' },
    ],
    tricks: [
      'Let `Total Work = LCM(days)`. Efficiency = `Total Work / Days`.',
      'For Pipes & Cisterns, outlet/leak pipes simply have **negative** efficiency!',
    ],
    examples: [
      {
        question: 'A finishes work in 12 days, B in 18 days. How many days working together?',
        shortcut: 'Total Work = LCM(12, 18) = 36 units. A = 3/day, B = 2/day -> Together = 5/day -> 36/5 = 7.2 days.',
        answer: '7.2 days',
      },
    ],
  },
  {
    id: 7,
    category: '3. Time, Work & Speed',
    level: 'Intermediate',
    title: 'Time, Speed, Distance, Trains & Boats',
    summary:
      'Convert units cleanly (`km/h × 5/18 = m/s`) and use relative speed for trains/meeting problems.',
    formulas: [
      { name: 'km/h <-> m/s', formula: 'km/h × (5/18) = m/s  |  m/s × (18/5) = km/h' },
      { name: 'Avg Speed (Equal Dist)', formula: '(2 × x × y) / (x + y)' },
      { name: 'Relative Speed', formula: 'Same dir: |v1 - v2|  |  Opposite dir: v1 + v2' },
      { name: 'Boats & Streams', formula: 'Downstream = B + S  |  Upstream = B - S' },
    ],
    tricks: [
      'When distance is constant, `Speed` and `Time` are inversely proportional (`v1/v2 = t2/t1`).',
      'Train crossing a pole: `Distance = Train Length`. Crossing a bridge: `Distance = Train + Bridge`.',
    ],
    examples: [
      {
        question: 'A car goes A to B at 60 km/h and returns at 40 km/h. Find average speed.',
        shortcut: 'Equal distance -> 2×60×40 / (60+40) = 4800 / 100 = 48 km/h.',
        answer: '48 km/h',
      },
    ],
  },
  {
    id: 8,
    category: '4. Counting & Probability',
    level: 'Intermediate',
    title: 'Permutations, Combinations & Probability Tricks',
    summary:
      'Use **Permutation (`nPr`)** when order matters (arrangements, passwords) and **Combination (`nCr`)** when order does not matter (teams, handshakes).',
    formulas: [
      { name: 'nPr / nCr', formula: 'nPr = n! / (n-r)!   |   nCr = n! / (r!(n-r)!)' },
      { name: 'Circular Arrangement', formula: '(n - 1)!  (or (n - 1)!/2 for necklace)' },
      { name: 'At Least One Probability', formula: 'P(at least 1) = 1 - P(none)' },
      { name: 'Handshakes / Diagonals', formula: 'n(n - 1)/2 handshakes  |  n(n - 3)/2 diagonals' },
    ],
    tricks: [
      'Always solve "at least one" probability questions via `1 - P(none)` — it is 5x faster.',
      'For word arrangements with repeated letters (e.g., `APPLE`), divide by `k!` for each repeated letter (`5!/2! = 60`).',
    ],
    examples: [
      {
        question: 'Two dice are thrown. Find the probability of getting a sum >= 10.',
        shortcut: 'Favorable: (4,6),(5,5),(6,4),(5,6),(6,5),(6,6) = 6 out of 36 -> 6/36 = 1/6.',
        answer: '1/6',
      },
    ],
  },
  {
    id: 9,
    category: '5. Logical & Reasoning',
    level: 'Beginner',
    title: 'Clocks, Calendars & Number Series Formulas',
    summary:
      'Solve clock angle and calendar day-of-week questions in seconds with two exact formulas.',
    formulas: [
      { name: 'Clock Angle at H:M', formula: 'θ = |30H - 5.5M|  (if > 180°, take 360° - θ)' },
      { name: 'Calendar Odd Days', formula: '100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0' },
      { name: 'Hands Coincide / 180°', formula: '11 times in 12 hrs (22 times in 24 hrs)' },
    ],
    tricks: [
      'For Number Series: check `difference`, `difference of difference`, `×n ± k`, or `squares/cubes ± 1`.',
      'Century years (1700, 1800, 1900) are leap years ONLY if divisible by **400** (so 2000 is leap, 1900 is not).',
    ],
    examples: [
      {
        question: 'Find the angle between the hour and minute hands at 3:40.',
        shortcut: '|30(3) - 5.5(40)| = |90 - 220| = 130°.',
        answer: '130°',
      },
      {
        question: 'What was the day of the week on 15 August 1947?',
        shortcut: '1900 = 1 odd day, 46 yrs (11 leap + 35 ord = 57 ≡ 1), Jan–Aug15 = 3+0+3+2+3+2+3+15 ≡ 3. Total = 1+1+3 = 5 -> Friday.',
        answer: 'Friday',
      },
    ],
  },
  {
    id: 10,
    category: '5. Logical & Reasoning',
    level: 'Intermediate',
    title: 'Progressions (AP, GP) & Logarithms Formulas',
    summary:
      'Arithmetic and Geometric Progressions plus Log identities appear frequently in coding & quantitative aptitude rounds.',
    formulas: [
      { name: 'AP nth Term & Sum', formula: 'Tn = a + (n-1)d  |  Sn = (n/2)(2a + (n-1)d)' },
      { name: 'GP nth Term & Inf Sum', formula: 'Tn = a·r^(n-1)  |  S∞ = a / (1 - r) for |r| < 1' },
      { name: 'Sum of 1..n / Squares', formula: 'n(n+1)/2  |  n(n+1)(2n+1)/6' },
      { name: 'Log Identities', formula: 'log(ab) = log a + log b  |  log_b(a) = log a / log b' },
    ],
    tricks: [
      'Sum of first `n` odd numbers is ALWAYS `n²` (e.g., `1+3+5+7 = 4² = 16`).',
      'If `a, b, c` are in AP -> `2b = a + c`; if in GP -> `b² = a·c`.',
    ],
    examples: [
      {
        question: 'Find the sum of the infinite series 1 + 1/2 + 1/4 + 1/8 + ...',
        shortcut: 'a = 1, r = 1/2 -> S∞ = 1 / (1 - 1/2) = 2.',
        answer: '2',
      },
      {
        question: 'Find the 10th term of the AP: 5, 9, 13, 17, ...',
        shortcut: 'a = 5, d = 4 -> T10 = 5 + 9×4 = 41.',
        answer: '41',
      },
    ],
  },
  {
    id: 11,
    category: '6. Geometry & Mensuration',
    level: 'Intermediate',
    title: '2D & 3D Mensuration Area & Volume Formulas',
    summary:
      'Quickly recall perimeter, area, surface area, and volume formulas for triangles, circles, cylinders, cones, and spheres.',
    formulas: [
      { name: 'Equilateral Triangle Area', formula: '(√3 / 4) × a²' },
      { name: 'Circle Area / Circumference', formula: 'πr²  |  2πr' },
      { name: 'Cylinder Vol / CSA', formula: 'πr²h  |  2πrh' },
      { name: 'Cone / Sphere Volume', formula: '(1/3)πr²h  |  (4/3)πr³' },
    ],
    tricks: [
      'If circle radius increases by `x%`, area increases by `2x + x²/100 %` (same successive % trick!).',
      'Pythagorean triplets to memorize: `(3,4,5)`, `(5,12,13)`, `(8,15,17)`, `(7,24,25)`.',
    ],
    examples: [
      {
        question: 'If the radius of a circle is increased by 10%, find the % increase in area.',
        shortcut: 'Successive +10% twice: 10 + 10 + (10×10)/100 = 21%.',
        answer: '21%',
      },
      {
        question: 'A right triangle has legs 5 cm and 12 cm. Find its hypotenuse.',
        shortcut: 'Standard Pythagorean triplet (5, 12, 13).',
        answer: '13 cm',
      },
    ],
  },
  {
    id: 12,
    category: '7. English & Verbal Ability',
    level: 'Beginner',
    title: 'Grammar & Error Spotting Rules',
    summary:
      'High-frequency grammar rules tested in TCS NQT, Infosys, Wipro, Accenture, and banking exams: Subject-Verb Agreement, Tenses, Prepositions, and Pronouns.',
    formulas: [
      { name: 'Either...or / Neither...nor', formula: 'Verb agrees with the NEARER subject' },
      { name: 'Along with / As well as', formula: 'Verb agrees with the FIRST subject' },
      { name: 'Each / Everyone / Either', formula: 'Always takes a SINGULAR verb' },
      { name: 'Since vs For', formula: 'Since = point in time (2020) | For = duration (3 yrs)' },
    ],
    tricks: [
      'Always strip prepositional phrases (`of the students`, `with his friends`) to find the real subject.',
      'After `did / do / does`, always use the base verb (`V1`): "She did not *go*", never "went".',
      'Watch parallel structure in lists: "He likes reading, swimming, and *running*."',
    ],
    examples: [
      {
        question: 'Spot the error: "Neither the manager nor the employees was present at the meeting."',
        shortcut: 'With `Neither...nor`, verb agrees with nearer subject (`employees` = plural) -> use `were`.',
        answer: 'Replace "was" with "were"',
      },
    ],
  },
  {
    id: 13,
    category: '7. English & Verbal Ability',
    level: 'Beginner',
    title: 'Synonyms, Antonyms, Idioms & One-Word Substitution',
    summary:
      'Learn root words (`bene-` good, `mal-` bad, `omni-` all, `chron-` time) and high-frequency placement vocabulary, idioms, and one-word substitutions.',
    formulas: [
      { name: 'bene- / mal-', formula: 'bene = good (benevolent) | mal = bad (malicious)' },
      { name: 'phil- / mis-', formula: 'phil = love (philanthropist) | mis = hate (misanthrope)' },
      { name: 'omni- / pan-', formula: 'omni = all (omniscient) | pan = all (panacea)' },
      { name: 'a- / anti-', formula: 'a = without (apathy) | anti = against (antipathy)' },
    ],
    tricks: [
      'Use tone elimination: if the word sounds negative (prefix `mal-`, `mis-`, `dys-`), eliminate positive synonyms immediately.',
      'For idioms, avoid the literal meaning — pick the figurative everyday sense.',
    ],
    examples: [
      {
        question: 'Choose the synonym of "ABUNDANT": (A) Scarce (B) Plentiful (C) Fragile (D) Brief',
        shortcut: 'Abundant = existing in large quantities -> Plentiful (Scarce is the antonym).',
        answer: '(B) Plentiful',
      },
    ],
  },
  {
    id: 14,
    category: '7. English & Verbal Ability',
    level: 'Intermediate',
    title: 'Sentence Correction, Voice & Direct/Indirect Speech',
    summary:
      'Master Active-to-Passive Voice tense conversions, Direct-to-Indirect Speech backshifts, Articles (`a`, `an`, `the`), and Conditionals.',
    formulas: [
      { name: 'Active → Passive (Simple Present)', formula: 'Obj + is/am/are + V3 + by + Subj' },
      { name: 'Active → Passive (Simple Past)', formula: 'Obj + was/were + V3 + by + Subj' },
      { name: 'Speech Backshift', formula: 'Present → Past | Will → Would | Today → That day' },
      { name: '2nd Conditional (Hypothetical)', formula: 'If + Subject + were/V2, Subject + would + V1' },
    ],
    tricks: [
      'In Passive Voice, ALWAYS look for the `be` verb + `V3` (past participle) — eliminate options missing `V3`.',
      'Use `an` before vowel SOUNDS, not just vowel letters: "an hour", "an MBA", "a university".',
    ],
    examples: [
      {
        question: 'Change to Passive: "The team completed the project yesterday."',
        shortcut: 'Simple Past -> Obj ("The project") + was + V3 ("completed") + by the team yesterday.',
        answer: 'The project was completed by the team yesterday.',
      },
    ],
  },
  {
    id: 15,
    category: '7. English & Verbal Ability',
    level: 'Intermediate',
    title: 'Reading Comprehension & Para Jumbles',
    summary:
      'Solve sentence rearrangement (PQRS) and reading comprehension passages rapidly using pronoun links, connectors, and topic-sentence anchors.',
    formulas: [
      { name: 'Opening Sentence Rule', formula: 'Independent noun/definition; never starts with He/This/Therefore' },
      { name: 'Mandatory Pair', formula: 'Noun introduced (A) → Pronoun referring to it (B)' },
      { name: 'Connector Flow', formula: 'Cause → Effect (Therefore/Hence) | Contrast (However/But)' },
      { name: 'Chronology', formula: 'Past → Present → Future (Full Name → Last Name)' },
    ],
    tricks: [
      'In Para Jumbles, find **one mandatory pair** (e.g., `Q-R`) first and eliminate 2–3 wrong options instantly.',
      'In RC, read the **question stem first**, then scan for keywords — avoid memorizing every example in the passage.',
    ],
    examples: [
      {
        question: 'Arrange: (P) It saves hours of manual testing. (Q) Automation is vital in CI/CD. (R) Therefore, teams adopt Playwright early.',
        shortcut: 'Q introduces "Automation" -> P uses pronoun "It" -> R concludes with "Therefore".',
        answer: 'Q - P - R',
      },
    ],
  },
  {
    id: 16,
    category: '8. Logical & Verbal Reasoning',
    level: 'Beginner',
    title: 'Syllogisms & Venn Diagrams',
    summary:
      'Draw the **minimum overlapping Venn diagram** for every premise and check whether a conclusion holds in ALL possible diagrams.',
    formulas: [
      { name: 'All A are B', formula: 'Circle A completely inside Circle B' },
      { name: 'Some A are B', formula: 'A and B overlap (at least 1 common element)' },
      { name: 'No A is B', formula: 'A and B completely disjoint (never touch)' },
      { name: 'Either-Or Pair', formula: 'Both false individually + Same terms + Some/No or All/Some Not' },
    ],
    tricks: [
      'A definite conclusion from two **positive** statements can NEVER be negative (`No` / `Some not`).',
      'From two **negative** statements (`No A is B`, `No B is C`), NO definite conclusion follows between A and C.',
    ],
    examples: [
      {
        question: 'Statements: All cats are dogs. All dogs are birds. Conclusion: All cats are birds.',
        shortcut: 'Cats ⊂ Dogs ⊂ Birds => Cats ⊂ Birds is ALWAYS true.',
        answer: 'Conclusion follows',
      },
    ],
  },
  {
    id: 17,
    category: '8. Logical & Verbal Reasoning',
    level: 'Beginner',
    title: 'Blood Relations & Direction Sense',
    summary:
      'Decode complex family trees and compass/shadow movement questions with standard notation and Pythagoras shortcuts.',
    formulas: [
      { name: 'Shortest Distance', formula: '√((Net East-West)² + (Net North-South)²)' },
      { name: 'Right / Left Turn', formula: 'Right = +90° Clockwise | Left = -90° Anticlockwise' },
      { name: 'Morning Shadow', formula: 'Sun in East → Shadow always falls WEST' },
      { name: 'Evening Shadow', formula: 'Sun in West → Shadow always falls EAST' },
    ],
    tricks: [
      'For Blood Relations: use `+` for male, `-` for female, `=` for married couple, vertical line for parent→child.',
      'In Direction Sense, cancel opposite moves first: `N 10, S 4 => N 6`; `E 8, W 0 => E 8`; then `√(6²+8²) = 10`.',
    ],
    examples: [
      {
        question: 'A person walks 6 km North, then turns right and walks 8 km East. Distance from start?',
        shortcut: 'Right angle triangle (6, 8, 10) -> √(36 + 64) = 10 km.',
        answer: '10 km (North-East)',
      },
    ],
  },
  {
    id: 18,
    category: '8. Logical & Verbal Reasoning',
    level: 'Beginner',
    title: 'Coding-Decoding, Letter Series & Analogies',
    summary:
      'Use the **EJOTY** alphabet position trick (`5, 10, 15, 20, 25`) and opposite-letter pairs (`sum = 27`) to crack letter codes in seconds.',
    formulas: [
      { name: 'EJOTY Anchor Positions', formula: 'E=5, J=10, O=15, T=20, Y=25' },
      { name: 'Opposite Letter Pair', formula: 'Position(A) + Position(Z) = 1 + 26 = 27' },
      { name: 'Common Shifts', formula: '+k, -k, alternating +1/-1, reverse word then shift' },
    ],
    tricks: [
      'Memorize opposite pairs with mnemonics: `AZ` (Azad), `BY` (Boy), `CX` (Crux), `DW` (Dew), `EV` (Evening), `FU` (Fun), `GT` (GT Road), `HS` (High School), `IR` (Indian Rail), `JQ` (Jungle Queen), `KP` (Keep), `LO` (Love), `MN` (Man).',
    ],
    examples: [
      {
        question: 'If CAT = 24 and DOG = 26, find BAT.',
        shortcut: 'Sum of positions: C(3)+A(1)+T(20)=24. So B(2)+A(1)+T(20)=23.',
        answer: '23',
      },
    ],
  },
  {
    id: 19,
    category: '8. Logical & Verbal Reasoning',
    level: 'Intermediate',
    title: 'Seating Arrangement, Rankings & Data Sufficiency',
    summary:
      'Solve circular/linear seating puzzles, row ranking counts, and Data Sufficiency ("Is I alone enough? II alone? Both?") systematically.',
    formulas: [
      { name: 'Total People in Row', formula: 'Total = Left Rank + Right Rank - 1' },
      { name: 'Circular Facing Center', formula: 'Left = Clockwise | Right = Anticlockwise' },
      { name: 'Circular Facing Outward', formula: 'Left = Anticlockwise | Right = Clockwise' },
      { name: 'People Between (No Overlap)', formula: 'Total - (Left + Right)' },
    ],
    tricks: [
      'In Data Sufficiency, **never waste time computing the exact number** — stop as soon as you know whether a UNIQUE answer exists.',
      'Start seating puzzles with the **most definite clue** ("A sits 2nd to the right of B"), not negative clues ("C is not next to D").',
    ],
    examples: [
      {
        question: 'Ravi is 14th from the left and 17th from the right in a row. How many total people are in the row?',
        shortcut: 'Total = 14 + 17 - 1 = 30.',
        answer: '30',
      },
    ],
  },
  {
    id: 20,
    category: '9. Remaining Quantitative & DI',
    level: 'Beginner',
    title: 'Ratio, Proportion, Partnership & Mixtures',
    summary:
      'Combine multi-part ratios (`A:B` and `B:C`), split partnership profits by `Capital × Time`, and solve fourth/mean proportion questions cleanly.',
    formulas: [
      { name: 'Partnership Profit Ratio', formula: 'Profit₁ : Profit₂ = (C₁ × T₁) : (C₂ × T₂)' },
      { name: 'Mean Proportional', formula: '√(a × b)' },
      { name: 'Fourth Proportional', formula: 'd = (b × c) / a  (where a:b :: c:d)' },
      { name: 'Third Proportional', formula: 'c = b² / a  (where a:b :: b:c)' },
    ],
    tricks: [
      'To merge `A:B = 2:3` and `B:C = 4:5`, multiply so the common term `B` matches (`LCM(3,4)=12`) -> `A:B:C = 8:12:15`.',
    ],
    examples: [
      {
        question: 'A invests ₹4000 for 6 months and B invests ₹6000 for 4 months. Find profit share ratio.',
        shortcut: '(4000×6) : (6000×4) = 24000 : 24000 = 1 : 1.',
        answer: '1 : 1',
      },
    ],
  },
  {
    id: 21,
    category: '9. Remaining Quantitative & DI',
    level: 'Beginner',
    title: 'LCM, HCF, Surds & Indices',
    summary:
      'High-yield number-theory formulas for bells ringing together, fraction LCM/HCF, and exponent/surd simplification.',
    formulas: [
      { name: 'Product Rule (2 numbers)', formula: 'LCM(a, b) × HCF(a, b) = a × b' },
      { name: 'LCM of Fractions', formula: 'LCM(numerators) / HCF(denominators)' },
      { name: 'HCF of Fractions', formula: 'HCF(numerators) / LCM(denominators)' },
      { name: 'Index Laws', formula: 'a^m · a^n = a^(m+n) | (a^m)^n = a^(mn) | a^(-n) = 1/a^n' },
    ],
    tricks: [
      '"Least number divisible by x, y, z leaving remainder r" = `LCM(x, y, z) + r`.',
      'For bells ringing at intervals `t₁, t₂, t₃`, they toll together again every `LCM(t₁, t₂, t₃)` seconds.',
    ],
    examples: [
      {
        question: 'HCF and LCM of two numbers are 6 and 72. If one number is 18, find the other.',
        shortcut: 'Other = (LCM × HCF) / 18 = (72 × 6) / 18 = 24.',
        answer: '24',
      },
    ],
  },
  {
    id: 22,
    category: '9. Remaining Quantitative & DI',
    level: 'Intermediate',
    title: 'Quadratic Equations & Inequalities',
    summary:
      'Use Vieta\'s sum/product formulas and the sign-comparison trick to compare roots of two quadratics in under 15 seconds.',
    formulas: [
      { name: 'Quadratic Formula', formula: 'x = (-b ± √(b² - 4ac)) / 2a' },
      { name: 'Sum & Product of Roots', formula: 'α + β = -b / a   |   α × β = c / a' },
      { name: 'Discriminant (D = b² - 4ac)', formula: 'D>0 real distinct | D=0 equal | D<0 complex' },
      { name: 'Sign Shortcut (+, +) / (-, +)', formula: 'ax²+bx+c=0: (+,+) → both roots (-,-) | (-,+) → (+,+)' },
    ],
    tricks: [
      'When both equations have constant term `c < 0` (`(±, -)`), each equation has 1 positive & 1 negative root -> answer is almost always **No relation (x = y or can\'t be determined)**!',
    ],
    examples: [
      {
        question: 'Solve x² - 7x + 12 = 0.',
        shortcut: 'Signs (-, +) -> both positive roots. Factors of 12 summing to 7: 3 & 4.',
        answer: 'x = 3, 4',
      },
    ],
  },
  {
    id: 23,
    category: '9. Remaining Quantitative & DI',
    level: 'Intermediate',
    title: 'Data Interpretation (Tables, Bar, Pie & Line Charts)',
    summary:
      'Crack DI sets rapidly by converting pie-chart degrees to percentages, approximating ratios, and spotting growth trends without exact long division.',
    formulas: [
      { name: 'Degrees ↔ Percent (Pie)', formula: '1% = 3.6°   |   % = (Degrees / 360) × 100' },
      { name: '% Growth Rate', formula: '((Current - Previous) / Previous) × 100' },
      { name: 'CAGR (Approx)', formula: '((Final / Initial)^(1/n) - 1) × 100' },
      { name: 'Share of Total', formula: '(Part / Total) × 100' },
    ],
    tricks: [
      'Round numbers to 2–3 significant digits when options are spaced >5% apart (e.g., `487 / 1992 ≈ 490 / 2000 = 24.5%`).',
      'Compare fractions `a/b` vs `c/d` by cross-multiplying (`a×d` vs `c×b`) instead of dividing.',
    ],
    examples: [
      {
        question: 'In a pie chart of total budget ₹72,000, R&D occupies 90°. Find the R&D budget.',
        shortcut: '90° / 360° = 1/4 of total -> 72,000 / 4 = ₹18,000.',
        answer: '₹18,000',
      },
    ],
  },
];

export const APTITUDE_TOPICS: AptitudeTopic[] = BASE_APTITUDE_TOPICS.map((topic) => {
  const extra = (extraQuestions as Record<string, AptitudeExample[]>)[String(topic.id)] || [];
  return {
    ...topic,
    examples: [...topic.examples, ...extra],
  };
});
