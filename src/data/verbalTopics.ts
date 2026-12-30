import { SecurityTopic } from './securityTopics';

export const VERBAL_TOPICS: SecurityTopic[] = [
  // ─── 1. Grammar & Error Spotting ───
  {
    id: 1,
    category: '1. Grammar & Error Spotting',
    level: 'Beginner',
    title: 'Subject-Verb Agreement (Golden Rules & Tricks)',
    summary:
      'A singular subject takes a **singular verb** (`is, was, has, goes`), and a plural subject takes a **plural verb** (`are, were, have, go`). Most aptitude error-spotting traps hide distracting phrases between the subject and the verb.',
    keyPoints: [
      '**Ignore middle phrases**: `as well as, along with, together with, besides` — match the verb to the **first subject**.',
      '**`Either...or` / `Neither...nor`**: Match the verb to the **nearest subject**.',
      '**Indefinite pronouns**: `Each, Every, Everyone, Someone, Nobody, One of the` → always **singular** verb (`is / has`).',
      '**Collective nouns** (`team, jury, committee`): Singular when acting as **one unit**, plural when members act individually.',
    ],
    code: `# Quick Worked Examples
WRONG: The manager, along with his developers, ARE joining.
RIGHT: The manager, along with his developers, IS joining.  (1st subject = manager)

WRONG: Neither the lead nor the interns WAS notified.
RIGHT: Neither the lead nor the interns WERE notified.       (nearest = interns)

WRONG: Each of the servers HAVE a firewall.
RIGHT: Each of the servers HAS a firewall.                   (Each = singular)`,
    codeLabel: 'Examples',
    interviewTip: 'Cross out prepositional phrases (`of the...`, `along with...`) mentally to spot the true subject in 2 seconds.',
    visual: {
      title: 'Subject-Verb Shortcut',
      flow: [
        { label: 'Strip Middle', sub: 'Ignore "along with"', tone: 'muted' },
        { label: 'Or / Nor Rule', sub: 'Match nearest', tone: 'accent' },
        { label: 'Each / Every', sub: 'Always singular', tone: 'ok' },
        { label: 'Verify Verb', sub: 'is/are · has/have', tone: 'warn' },
      ],
      caption: 'Cross out extra words and match verb strictly to the real subject.',
    },
    analogy: 'Think of distracting phrases like background noise — mute them so you hear the main subject clearly.',
    oneLiners: [
      { q: 'Each of the boys ___ ready. (is/are)', a: '`is` — `Each` is always singular.' },
      { q: 'A number of vs The number of?', a: '`A number of` takes a **plural** verb (`are`); `The number of` takes a **singular** verb (`is`).' },
    ],
  },
  {
    id: 2,
    category: '1. Grammar & Error Spotting',
    level: 'Beginner',
    title: 'Tenses & Conditionals (Zero, 1st, 2nd, 3rd)',
    summary:
      'Tense errors appear in almost every aptitude exam. Look for **time clue words** (`yesterday, since, for, already, by tomorrow`) and memorize the **4 conditional patterns**.',
    keyPoints: [
      '**`since`** = exact starting point (`since Monday / since 2022`). **`for`** = duration (`for 3 hours / for 5 years`).',
      '**Past Simple** for finished time words (`yesterday, last week, ago`). **Present Perfect** (`has/have + V3`) when connected to now.',
      '**2 past actions**: Earlier action = `had + V3` (Past Perfect); later action = `V2` (Past Simple).',
      '**Conditionals**: 1st (`If + V1, will + V1`), 2nd (`If + V2/were, would + V1`), 3rd (`If + had V3, would have V3`).',
    ],
    code: `# Worked Examples
WRONG: I am working here since 2022.
RIGHT: I HAVE BEEN working here since 2022.

WRONG: By the time we reached, the train left.
RIGHT: By the time we reached, the train HAD LEFT.

WRONG: If I was you, I would patch it now.
RIGHT: If I WERE you, I would patch it now.          (2nd conditional)

WRONG: If he had studied, he would pass.
RIGHT: If he had studied, he WOULD HAVE PASSED.      (3rd conditional)`,
    codeLabel: 'Examples',
    interviewTip: 'Spot `would have + V3` immediately — the `if` clause must use **`had + V3`** (never `would have`).',
    visual: {
      title: 'Conditional Formula Cheat Sheet',
      flow: [
        { label: '1st (Real)', sub: 'V1 → will V1', tone: 'ok' },
        { label: '2nd (Unreal)', sub: 'were/V2 → would V1', tone: 'accent' },
        { label: '3rd (Past)', sub: 'had V3 → would have V3', tone: 'warn' },
      ],
      caption: 'Never put `will` or `would` inside the `if` clause in standard exam grammar.',
    },
    analogy: '`had + V3` is the rewind button showing which past event happened first.',
    oneLiners: [
      { q: 'Since vs For?', a: '`since` = point in time (`since 9 AM`); `for` = length of time (`for 2 hours`).' },
      { q: 'Hardly had he arrived ___ it started raining.', a: '`when` (pairs: `Hardly/Scarcely...when`, `No sooner...than`).' },
    ],
  },
  {
    id: 3,
    category: '1. Grammar & Error Spotting',
    level: 'Beginner',
    title: 'Articles (a, an, the) & High-Yield Prepositions',
    summary:
      'Use **`a / an` by SOUND**, not by spelling letter! Memorize fixed **preposition pairs** that appear repeatedly in placement tests.',
    keyPoints: [
      '**Sound rule**: `an hour` (vowel sound), `an MBA`, `an honest man`, `a university` (`you` sound), `a European`.',
      '**`the`**: Specific/unique nouns, superlatives (`the best`), rivers/oceans, and second mention.',
      '**No `the`**: Before proper names, sports (`play cricket`), meals (`eat lunch`), languages.',
      '**Fixed Prepositions**: `good AT`, `fond OF`, `accused OF`, `abstain FROM`, `senior/junior/prefer TO`, `angry WITH (person) / AT (thing)`, `consist OF` (= `comprise`, never `comprise of`!).',
    ],
    code: `# Classic Exam Traps
WRONG: She is senior than me.
RIGHT: She is senior TO me.          (senior/junior/prefer -> TO)

WRONG: The team comprises of 5 members.
RIGHT: The team comprises 5 members.  (OR "consists OF")

WRONG: He is an university student.
RIGHT: He is A university student.    ("yu" consonant sound)

WRONG: Discuss about the issue.
RIGHT: Discuss the issue.             (no "about" after discuss)`,
    codeLabel: 'Examples',
    interviewTip: 'Redundant prepositions (`discuss about`, `return back`, `enter into a room`, `comprise of`) are easy marks in error spotting.',
    visual: {
      title: 'Quick Article & Prep Check',
      flow: [
        { label: 'a / an', sub: 'Check first SOUND', tone: 'accent' },
        { label: 'the', sub: 'Specific / Superlative', tone: 'ok' },
        { label: 'Latin Adjs', sub: 'senior/prefer → TO', tone: 'warn' },
        { label: 'Drop Extra', sub: 'No "discuss about"', tone: 'muted' },
      ],
      caption: 'Say the word out loud to pick `a` vs `an` accurately every time.',
    },
    analogy: 'Prepositions are fixed dance partners — `prefer` always dances with `TO`, never `than`.',
    oneLiners: [
      { q: 'I prefer tea ___ coffee. (than / to)', a: '`to` (`prefer` always takes `to`).' },
      { q: 'He is ___ honest engineer. (a / an)', a: '`an` (silent `h` gives a vowel sound).' },
    ],
  },
  {
    id: 4,
    category: '1. Grammar & Error Spotting',
    level: 'Intermediate',
    title: 'Parallelism, Pronouns & Modifier Traps',
    summary:
      'Items in a list or comparison must share the **same grammatical form** (**Parallelism**). Pronouns must clearly match their noun in number and case (`I/me`, `who/whom`).',
    keyPoints: [
      '**Parallelism**: `reading, writing, and coding` (all `-ing`), NOT `reading, writing, and to code`.',
      '**`who` vs `whom` trick**: Substitute `he` → `who`; substitute `him` → `whom`.',
      '**Pronoun case after prepositions**: `between you and ME` (never `between you and I`).',
      '**Dangling modifier**: `Walking down the street, the tree fell` (WRONG — tree wasn’t walking!). Put the true doer right after the comma.',
    ],
    code: `# Worked Examples
WRONG: She likes swimming, jogging, and to cycle.
RIGHT: She likes swimming, jogging, and CYCLING.

WRONG: This secret is between you and I.
RIGHT: This secret is between you and ME.

WRONG: Having finished the report, the laptop was closed.
RIGHT: Having finished the report, RAVI closed the laptop.`,
    codeLabel: 'Examples',
    interviewTip: 'Use the `he/him` test for `who/whom` — it solves 100% of pronoun questions effortlessly.',
    visual: {
      title: 'Sentence Polish Check',
      flow: [
        { label: 'Lists Match', sub: '-ing, -ing, -ing', tone: 'accent' },
        { label: 'Who / Whom', sub: 'he → who · him → whom', tone: 'ok' },
        { label: 'After Prep', sub: 'between you & ME', tone: 'warn' },
        { label: 'Modifier', sub: 'Doer after comma', tone: 'ok' },
      ],
      caption: 'Clean structure instantly flags awkward error-spotting options.',
    },
    analogy: 'Parallelism is like lining up matching puzzle pieces in the same direction.',
    oneLiners: [
      { q: 'Between you and ___ (I / me)?', a: '`me` — object pronoun follows a preposition (`between`).' },
      { q: 'Quick test for `who` vs `whom`?', a: 'If `he/she` fits use `who`; if `him/her` fits use `whom`.' },
    ],
  },

  // ─── 2. Vocabulary & Usage ───
  {
    id: 5,
    category: '2. Vocabulary & Usage',
    level: 'Beginner',
    title: 'Root Words, Prefixes & Suffixes (Fast Vocab Trick)',
    summary:
      'Instead of memorizing 5,000 random words, learn **high-frequency Latin/Greek roots** to decode unfamiliar synonyms and antonyms during exams.',
    keyPoints: [
      '`bene` = good (`benevolent, benefit`), `mal` = bad (`malicious, malware`).',
      '`chrono` = time (`chronological`), `auto` = self, `omni` = all (`omniscient`), `multi` = many.',
      '`phobia` = fear, `phile` = love, `cide` = kill, `cred` = believe (`credible, credential`).',
      'Tone trick: Check if the prefix feels **positive (+)** or **negative (−)** to eliminate wrong synonym/antonym choices fast.',
    ],
    code: `# High-Yield Root Families
bene (good)   -> benevolent (kind), benign (harmless)
mal (bad)     -> malicious (harmful), malfunction
cred (trust)  -> credible (believable), incredulous (skeptical)
ver (truth)   -> verify, verdict, veracity
loq (speak)   -> eloquent (fluent), loquacious (talkative)
ami/am (love) -> amicable (friendly), amiable`,
    codeLabel: 'Root Map',
    interviewTip: 'For **Antonyms**, first check whether the word is `+` or `−`, then immediately cross out choices with the same polarity.',
    visual: {
      title: 'Word Decoding Flow',
      flow: [
        { label: 'Split Prefix', sub: 'un- / dis- / mal-', tone: 'muted' },
        { label: 'Spot Root', sub: 'cred / ver / bene', tone: 'accent' },
        { label: 'Check Tone', sub: 'Positive + or Neg −', tone: 'warn' },
        { label: 'Eliminate', sub: 'Pick best match', tone: 'ok' },
      ],
      caption: 'Even unknown words often reveal their meaning through prefix + root.',
    },
    analogy: 'Roots are like LEGO bricks — learn 30 core bricks and you can recognize hundreds of words.',
    oneLiners: [
      { q: 'Meaning of `benign` vs `malicious`?', a: '`benign` = harmless/kind (`bene`); `malicious` = intending harm (`mal`).' },
      { q: 'Meaning of `eloquent`?', a: 'Fluent and persuasive in speaking/writing (`loq` = speak).' },
    ],
  },
  {
    id: 6,
    category: '2. Vocabulary & Usage',
    level: 'Intermediate',
    title: 'High-Yield Idioms & Phrases for Placement Exams',
    summary:
      'Idioms never mean the **literal** words! Use context clues and memorize the top idioms that show up repeatedly in TCS, Infosys, Wipro, Accenture, and technical aptitude tests.',
    keyPoints: [
      '**Break the ice**: Start a friendly conversation / ease tension.',
      '**Bite the bullet**: Face a difficult task bravely.',
      '**Burn the midnight oil**: Work or study late into the night.',
      '**Piece of cake**: Very easy task. **Once in a blue moon**: Very rarely.',
      '**Spill the beans**: Reveal a secret accidentally. **Under the weather**: Feeling slightly ill.',
    ],
    code: `# More Must-Know Idioms
Cut corners          -> Do something cheaply/carelessly to save time
Hit the nail on head -> Describe the exact issue accurately
Cost an arm & a leg  -> Extremely expensive
Call it a day        -> Stop working for the day
In hot water         -> In serious trouble
Let the cat out      -> Reveal a secret`,
    codeLabel: 'Idiom List',
    interviewTip: 'Always eliminate the option that repeats the **literal** word from the idiom (e.g., "cake" or "ice").',
    visual: {
      title: 'Idiom Strategy',
      flow: [
        { label: 'Drop Literal', sub: 'Ignore "ice/cake"', tone: 'warn' },
        { label: 'Read Context', sub: 'Sentence clue', tone: 'accent' },
        { label: 'Match Tone', sub: 'Easy / Rare / Risk', tone: 'muted' },
        { label: 'Select Meaning', sub: 'Figurative fit', tone: 'ok' },
      ],
      caption: 'Exam distractors often use literal wording to trick rushed readers.',
    },
    analogy: 'Idioms are shortcuts in speech — like emojis written in words.',
    oneLiners: [
      { q: 'Meaning of `cut corners`?', a: 'Skip important steps to save time or money, reducing quality/safety.' },
      { q: 'Meaning of `once in a blue moon`?', a: 'Something that happens very rarely.' },
    ],
  },
  {
    id: 7,
    category: '2. Vocabulary & Usage',
    level: 'Beginner',
    title: 'Confusing Words & Homophones (Exam Favorites)',
    summary:
      'Words that sound alike (**homophones**) are classic fill-in-the-blank traps. Learn the quick memory hooks below.',
    keyPoints: [
      '**Accept** (receive) vs **Except** (exclude).',
      '**Affect** (verb = **A**ction!) vs **Effect** (noun = **E**nd result!).',
      '**Principal** (head/main — ends in `pal`) vs **Principle** (rule/belief — ends in `le`).',
      '**Complement** (completes/pairs well) vs **Compliment** (praise — `I` like compliments!).',
      '**Advice** (noun) vs **Advise** (verb). **Practice** (noun) vs **Practise** (UK verb).',
    ],
    code: `# Memory Hook Examples
The outage will AFFECT (verb) users.
The outage had a huge EFFECT (noun) on sales.

My school PRINCIPAL is my pal.
Least privilege is a core security PRINCIPLE (rule).

Everyone passed EXCEPT Ravi.
Please ACCEPT this invite.`,
    codeLabel: 'Memory Hooks',
    interviewTip: 'Remember **R.A.V.E.N.**: **R**emember **A**ffect = **V**erb, **E**ffect = **N**oun!',
    visual: {
      title: 'Top Homophone Pairs',
      flow: [
        { label: 'Affect / Effect', sub: 'Verb / Noun', tone: 'accent' },
        { label: 'Principal / -ple', sub: 'Head / Rule', tone: 'ok' },
        { label: 'Accept / Except', sub: 'Take / Exclude', tone: 'warn' },
        { label: 'Advice / Advise', sub: 'Noun / Verb', tone: 'muted' },
      ],
      caption: 'One-word memory hooks prevent silly mistakes under timer pressure.',
    },
    analogy: 'You **praise** someone with a compl**i**ment (`i` = I love praise); a wine **comple**tes dinner with a **comple**ment.',
    oneLiners: [
      { q: 'Affect vs Effect trick?', a: 'RAVEN — **A**ffect is a **V**erb (action), **E**ffect is a **N**oun (result).' },
      { q: 'Principal vs Principle?', a: '**Principal** = main/head person; **Principle** = rule or fundamental truth.' },
    ],
  },

  // ─── 3. Reading & Sentence Logic ───
  {
    id: 8,
    category: '3. Reading & Sentence Logic',
    level: 'Intermediate',
    title: 'Para Jumbles (PQRS Rearrangement Tricks)',
    summary:
      'Don’t read and guess randomly! Solve PQRS Para Jumbles fast by finding the **opening sentence**, linking **mandatory pairs**, and matching **pronoun/time clues**.',
    keyPoints: [
      '**Step 1 (Opener)**: Introduces a noun/topic broadly. Rarely starts with `However, Therefore, This, He, They, Also`.',
      '**Step 2 (Mandatory Pair)**: Link `Noun → Pronoun` (`Ravi...` → `He...`), `Full Name → Short Name`, or `Problem → Solution`.',
      '**Step 3 (Transitions)**: `Firstly → Secondly → Finally`; `Although/However` signals a contrast twist.',
      '**Step 4 (Check Options)**: Use your 1st letter or 1 strong pair to eliminate 2–3 choices instantly!',
    ],
    code: `# Quick PQRS Example
P. Therefore, teams enforce least privilege and MFA.
Q. Cyberattacks often start with a single stolen password.
R. However, limiting access stops attackers from spreading.
S. They use that account to search for sensitive databases.

Link clues:
  Opener -> Q ("Cyberattacks", introduces topic)
  Q -> S ("a stolen password" -> "They use that account")
  S -> R ("However, limiting access...")
  R -> P ("Therefore, teams enforce...")
Order: Q - S - R - P`,
    codeLabel: 'PQRS Walkthrough',
    interviewTip: 'Never test all 24 permutations — find **one mandatory pair** (e.g., `Q → S`) and scan the options immediately.',
    visual: {
      title: 'PQRS 4-Step Method',
      flow: [
        { label: '1. Opener', sub: 'Introduces noun', tone: 'accent' },
        { label: '2. Noun → Pron', sub: 'Mandatory pair', tone: 'ok' },
        { label: '3. Connectors', sub: 'However/Therefore', tone: 'warn' },
        { label: '4. Closer', sub: 'Result / Summary', tone: 'muted' },
      ],
      caption: 'One solid mandatory pair eliminates most distractors in seconds.',
    },
    analogy: 'Like solving a comic strip — find the frame that introduces the character first, then match arrows and speech clues.',
    oneLiners: [
      { q: 'Words that rarely open a paragraph?', a: '`However, Therefore, Thus, Moreover, This, These, He, She, They`.' },
      { q: 'Best shortcut for PQRS?', a: 'Lock the **opening sentence** or **one mandatory Noun → Pronoun pair**, then check options.' },
    ],
  },
  {
    id: 9,
    category: '3. Reading & Sentence Logic',
    level: 'Intermediate',
    title: 'Reading Comprehension (RC) Speed Strategy',
    summary:
      'In timed aptitude tests, **read the questions FIRST**, then skim the passage for keywords, topic sentences, and author tone instead of memorizing every word.',
    keyPoints: [
      '**Main Idea**: Check the **first sentence** and **last paragraph** — avoid options that are too narrow or extreme.',
      '**Extreme Words Warning**: Options with `always, never, only, completely, all` are usually wrong unless explicitly stated.',
      '**Tone Questions**: Look at adjectives — Neutral/Analytical/Objective vs Critical/Sarcastic/Optimistic.',
      '**Inference**: Must be **100% logically supported** by the passage (don’t bring outside assumptions).',
    ],
    code: `# Fast RC Workflow (3 mins/passage)
1. Scan questions first (20 sec) -> note keywords/names
2. Read 1st sentence of each paragraph (structure map)
3. Locate exact sentence for each factual question
4. Eliminate extreme choices (always/never/only)
5. Double-check scope before clicking`,
    codeLabel: 'RC Playbook',
    interviewTip: 'For technical/business passages, the author’s tone is usually **analytical, balanced, or informative** — rarely wildly emotional.',
    visual: {
      title: 'Speed RC Flow',
      flow: [
        { label: 'Scan Qs', sub: 'Spot keywords', tone: 'accent' },
        { label: 'Skim Structure', sub: 'Topic sentences', tone: 'muted' },
        { label: 'Match Evidence', sub: 'No guessing', tone: 'ok' },
        { label: 'Drop Extremes', sub: 'Avoid always/only', tone: 'warn' },
      ],
      caption: 'Anchor every answer directly to a line in the passage.',
    },
    analogy: 'Use the passage like an open-book reference — know *where* the answer lives instead of memorizing the page.',
    oneLiners: [
      { q: 'Trap words in RC options?', a: 'Absolute/extreme words like `always, never, only, totally, impossible`.' },
      { q: 'Where is the main idea usually found?', a: 'Opening thesis sentence and concluding paragraph.' },
    ],
  },
  {
    id: 10,
    category: '3. Reading & Sentence Logic',
    level: 'Beginner',
    title: 'Active/Passive Voice & Direct/Indirect Speech',
    summary:
      'Voice and speech conversions follow strict mechanical formulas. **Check the tense first** — in Active↔Passive the **tense NEVER changes**!',
    keyPoints: [
      '**Active → Passive**: Swap `Subject` & `Object`, keep **same tense**, add `be-verb + V3` (`wrote` → `was written`).',
      '**Direct → Indirect**: Remove quotes, add `that` (statements), shift tense **one step back** (`is → was`, `will → would`, `V1 → V2`).',
      '**Time word shifts**: `now → then`, `today → that day`, `yesterday → the previous day`, `tomorrow → the next day`.',
    ],
    code: `# Active -> Passive (tense stays SAME!)
Active:  The engineer patched the server.       (Past Simple)
Passive: The server WAS PATCHED by the engineer.(Past Simple + V3)

# Direct -> Indirect (shift tense BACK!)
Direct:   He said, "I am fixing the bug today."
Indirect: He said that he WAS fixing the bug THAT DAY.`,
    codeLabel: 'Conversion Rules',
    interviewTip: 'In Active↔Passive MCQs, immediately eliminate any option that switches tense (e.g., Past → Present).',
    visual: {
      title: 'Voice & Speech Rules',
      flow: [
        { label: 'Active → Passive', sub: 'Object + be + V3', tone: 'accent' },
        { label: 'Tense in Voice', sub: 'NEVER changes', tone: 'ok' },
        { label: 'Direct → Indirect', sub: 'Shift tense back', tone: 'warn' },
        { label: 'Time Words', sub: 'today → that day', tone: 'muted' },
      ],
      caption: 'One tense check eliminates 2 wrong options immediately.',
    },
    analogy: 'Passive voice flips the camera from the *doer* to the *object*; Indirect speech rewinds the clock one step back.',
    oneLiners: [
      { q: 'Does tense change in Active to Passive?', a: 'No — tense ALWAYS stays the same; only `be + V3` changes.' },
      { q: '`tomorrow` becomes ___ in indirect speech?', a: '`the next day` (or `the following day`).' },
    ],
  },
  {
    id: 11,
    category: '3. Reading & Sentence Logic',
    level: 'Intermediate',
    title: 'Sentence Improvement & Cloze Test Shortcuts',
    summary:
      'Cloze tests and fill-in-the-blanks measure **grammar + context + collocation** together. Always read one sentence **before and after** the blank.',
    keyPoints: [
      '**Part of speech check**: Do you need a noun, verb, adjective, or adverb (`-ly`) in the blank?',
      '**Contrast signals**: `but, although, however, yet, despite` → opposite meaning in the blank!',
      '**Agreement signals**: `and, moreover, therefore, similarly, because` → same direction meaning.',
      '**Collocations**: Natural pairs like `make a decision`, `take a risk`, `heavy rain`, `strong password`.',
    ],
    code: `# Clue-word Example
"Although the script ran quickly, it was ___ due to missing validation."
Clue: "Although" = contrast (+) -> (-)
Best fit: "insecure" / "vulnerable" (NOT "fast" or "reliable")`,
    codeLabel: 'Cloze Example',
    interviewTip: 'Determine **Part of Speech + Polarity (+/-)** before checking the exact definition.',
    visual: {
      title: 'Cloze Blank Solver',
      flow: [
        { label: 'Part of Speech', sub: 'Noun/Verb/Adj/Adv', tone: 'muted' },
        { label: 'Signal Word', sub: 'Although vs And', tone: 'accent' },
        { label: 'Polarity', sub: 'Positive + / Neg −', tone: 'warn' },
        { label: 'Collocation', sub: 'Natural pairing', tone: 'ok' },
      ],
      caption: 'Clue words tell you the exact direction before you read the options.',
    },
    analogy: 'Think of `although` as a U-turn sign and `therefore` as a straight-ahead arrow.',
    oneLiners: [
      { q: 'Meaning of `although / despite` in a blank?', a: 'Signals a **contrast** between the two halves of the sentence.' },
      { q: 'Common collocation: `___ a mistake` (do / make)?', a: '`make a mistake` (and `make a decision`, `do homework`).' },
    ],
  },

  // ─── 4. MCQ Practice (400 Questions, 3 Options) ───
  {
    id: 12,
    category: '4. MCQ Practice (400 Qs)',
    level: 'Intermediate',
    title: '400 Verbal Ability & English MCQs (3 Options)',
    summary:
      'Practice **400 interactive Verbal Ability & English MCQs** with **3 options (`A`, `B`, `C`)**: Synonyms, Antonyms, One-Word Substitutions, Spellings, Idioms, Prepositions, Grammar, Tenses, Voice/Speech, and Para Jumbles.',
    keyPoints: [
      '400 curated questions with strictly 3 options (`A`, `B`, `C`).',
      'Inline **See Result** & **Next** right on each question row + 25-per-page pagination.',
      'Separate saved progress with **Latest 5**, **All Previous**, and **Submit All 400**.',
    ],
    code: '',
    codeLabel: 'Verbal MCQs',
    interviewTip: 'Read the 1-line grammar rule explanation after every wrong answer.',
    visual: {
      title: '400 Verbal MCQs',
      flow: [],
      caption: 'Interactive 3-option Verbal Ability MCQ practice.',
    },
    analogy: 'Complete daily drill for placement and interview English rounds.',
    oneLiners: [],
  },
];
