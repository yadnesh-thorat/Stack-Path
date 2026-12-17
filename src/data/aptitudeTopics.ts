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
];

export const APTITUDE_TOPICS: AptitudeTopic[] = BASE_APTITUDE_TOPICS.map((topic) => {
  const extra = (extraQuestions as Record<string, AptitudeExample[]>)[String(topic.id)] || [];
  return {
    ...topic,
    examples: [...topic.examples, ...extra],
  };
});
