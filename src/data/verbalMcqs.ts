import { SecurityMcq } from './securityMcqs';
import { VERBAL_MCQS_EXTRA } from './verbalMcqsExtra';

const VERBAL_MCQS_BASE: SecurityMcq[] = [
  // ─── Subject-Verb Agreement & Tenses (1–12) ───
  { id: 1, category: 'Grammar', question: 'Each of the servers ___ updated last night.', options: ['was', 'were', 'are'], answer: 0, explanation: '`Each` is always singular and takes a singular verb (`was`).' },
  { id: 2, category: 'Grammar', question: 'The manager, along with her interns, ___ attending the review.', options: ['are', 'is', 'were'], answer: 1, explanation: 'Ignore `along with...`; match the verb to the first subject (`manager` → `is`).' },
  { id: 3, category: 'Grammar', question: 'Neither the lead nor the developers ___ notified yet.', options: ['was', 'is', 'were'], answer: 2, explanation: 'With `neither...nor`, match the verb to the nearest subject (`developers` → `were`).' },
  { id: 4, category: 'Grammar', question: 'A number of bugs ___ found during regression testing.', options: ['were', 'was', 'is'], answer: 0, explanation: '`A number of` takes a plural verb (`were`); `The number of` takes singular.' },
  { id: 5, category: 'Grammar', question: 'The number of open tickets ___ decreased this week.', options: ['have', 'has', 'are'], answer: 1, explanation: '`The number of` refers to one total count, so it takes a singular verb (`has`).' },
  { id: 6, category: 'Tenses', question: 'She has been working in IT security ___ 2023.', options: ['for', 'from', 'since'], answer: 2, explanation: '`since` marks a specific starting point; `for` marks a duration.' },
  { id: 7, category: 'Tenses', question: 'They have tested the build ___ three hours.', options: ['since', 'for', 'by'], answer: 1, explanation: '`for` is used for lengths/durations of time.' },
  { id: 8, category: 'Tenses', question: 'By the time we reached the office, the deployment ___ already finished.', options: ['has', 'was', 'had'], answer: 2, explanation: 'Use Past Perfect (`had + V3`) for the earlier of two past actions.' },
  { id: 9, category: 'Tenses', question: 'If I ___ you, I would enable MFA immediately.', options: ['was', 'am', 'were'], answer: 2, explanation: 'In unreal 2nd conditionals, use `were` for all subjects.' },
  { id: 10, category: 'Tenses', question: 'If he had checked the logs, he ___ the leak.', options: ['would spot', 'would have spotted', 'will spot'], answer: 1, explanation: '3rd conditional formula: `If + had V3, would have + V3`.' },
  { id: 11, category: 'Tenses', question: 'Hardly had he clicked Submit ___ the server timed out.', options: ['than', 'then', 'when'], answer: 2, explanation: '`Hardly/Scarcely` always pairs with `when` (`No sooner` pairs with `than`).' },
  { id: 12, category: 'Tenses', question: 'No sooner did the alarm ring ___ the team logged in.', options: ['when', 'than', 'then'], answer: 1, explanation: '`No sooner` always pairs with `than`.' },

  // ─── Articles, Prepositions & Parallelism (13–24) ───
  { id: 13, category: 'Prepositions', question: 'She is ___ honest and detail-oriented engineer.', options: ['a', 'an', 'the'], answer: 1, explanation: 'Silent `h` in `honest` starts with a vowel sound → `an`.' },
  { id: 14, category: 'Prepositions', question: 'He joined ___ university in Pune last year.', options: ['a', 'an', 'no article'], answer: 0, explanation: '`university` starts with a consonant `"yu"` sound → `a`.' },
  { id: 15, category: 'Prepositions', question: 'I prefer Python ___ Bash for complex log parsing.', options: ['than', 'to', 'over than'], answer: 1, explanation: '`prefer`, `senior`, and `junior` always take `to` (never `than`).' },
  { id: 16, category: 'Prepositions', question: 'This security guide comprises ___ six modules.', options: ['of', 'no preposition', 'about'], answer: 1, explanation: '`comprise` means "consist of" — never write `comprise of`.' },
  { id: 17, category: 'Prepositions', question: 'Let us discuss ___ the new firewall policy.', options: ['about', 'on', 'no preposition'], answer: 2, explanation: '`discuss` does not take `about`.' },
  { id: 18, category: 'Prepositions', question: 'He is very good ___ spotting edge-case bugs.', options: ['at', 'in', 'on'], answer: 0, explanation: 'Fixed collocation: `good AT` a skill.' },
  { id: 19, category: 'Prepositions', question: 'The user was accused ___ sharing credentials.', options: ['for', 'of', 'with'], answer: 1, explanation: 'Fixed collocation: `accused OF`.' },
  { id: 20, category: 'Grammar', question: 'Between you and ___, this script needs input validation.', options: ['I', 'me', 'myself'], answer: 1, explanation: 'Use the object pronoun (`me`) after prepositions like `between`.' },
  { id: 21, category: 'Grammar', question: 'Pick the correct parallel sentence:', options: ['She likes reading, coding, and to jog.', 'She likes reading, coding, and jogging.', 'She likes read, coding, and jog.'], answer: 1, explanation: 'All items in a list must share the same form (`-ing`).' },
  { id: 22, category: 'Grammar', question: 'The engineer ___ wrote this patch won praise.', options: ['who', 'whom', 'whose'], answer: 0, explanation: 'Substitute `he/she` → `who` (`he wrote this patch`).' },
  { id: 23, category: 'Grammar', question: 'The reviewer to ___ I sent the PR approved it.', options: ['who', 'whom', 'which'], answer: 1, explanation: 'Substitute `him/her` → `whom` (`I sent the PR to him`).' },
  { id: 24, category: 'Grammar', question: 'Everyone forgot ___ badge at the security desk.', options: ['his or her', 'they', 'their own’s'], answer: 0, explanation: '`Everyone` is grammatically singular in formal exam grammar.' },

  // ─── Synonyms, Antonyms & Homophones (25–36) ───
  { id: 25, category: 'Vocabulary', question: 'Choose the SYNONYM of **BENIGN**:', options: ['Harmless', 'Dangerous', 'Angry'], answer: 0, explanation: 'Root `bene` = good → `benign` means harmless/gentle.' },
  { id: 26, category: 'Vocabulary', question: 'Choose the SYNONYM of **CREDIBLE**:', options: ['Fake', 'Believable', 'Silent'], answer: 1, explanation: 'Root `cred` = trust/believe → `credible` means believable.' },
  { id: 27, category: 'Vocabulary', question: 'Choose the SYNONYM of **CONCISE**:', options: ['Wordy', 'Brief & clear', 'Confusing'], answer: 1, explanation: '`concise` means giving a lot of information clearly in few words.' },
  { id: 28, category: 'Vocabulary', question: 'Choose the SYNONYM of **MITIGATE**:', options: ['Worsen', 'Reduce severity', 'Ignore'], answer: 1, explanation: '`mitigate` means make less severe or less painful.' },
  { id: 29, category: 'Vocabulary', question: 'Choose the ANTONYM of **MALICIOUS**:', options: ['Benevolent', 'Harmful', 'Careless'], answer: 0, explanation: '`malicious` (harmful) ↔ `benevolent` (kind/well-meaning).' },
  { id: 30, category: 'Vocabulary', question: 'Choose the ANTONYM of **OBSOLETE**:', options: ['Outdated', 'Modern / Current', 'Broken'], answer: 1, explanation: '`obsolete` (no longer used) ↔ `modern / current`.' },
  { id: 31, category: 'Vocabulary', question: 'Choose the ANTONYM of **TRANSPARENT**:', options: ['Clear', 'Opaque', 'Open'], answer: 1, explanation: '`transparent` (clear) ↔ `opaque` (unclear / not see-through).' },
  { id: 32, category: 'Vocabulary', question: 'Choose the ANTONYM of **DILIGENT**:', options: ['Hardworking', 'Careful', 'Negligent / Lazy'], answer: 2, explanation: '`diligent` (careful & hardworking) ↔ `negligent / lazy`.' },
  { id: 33, category: 'Vocabulary', question: 'The downtime had a serious ___ on customer trust.', options: ['affect', 'effect', 'except'], answer: 1, explanation: 'RAVEN trick: `Affect` = Verb, `Effect` = Noun (`a serious effect`).' },
  { id: 34, category: 'Vocabulary', question: 'All endpoints passed ___ the legacy login route.', options: ['accept', 'except', 'expect'], answer: 1, explanation: '`except` means excluding; `accept` means receive.' },
  { id: 35, category: 'Vocabulary', question: 'Least privilege is a core security ___.', options: ['principal', 'principle', 'practice'], answer: 1, explanation: '`principle` = rule/fundamental belief; `principal` = head/main.' },
  { id: 36, category: 'Vocabulary', question: 'Thank you for the kind ___ on my presentation.', options: ['complement', 'compliment', 'complaint'], answer: 1, explanation: '`compliment` = praise (`I` love praise); `complement` = completes.' },

  // ─── Idioms, Voice, Speech & Para Jumbles (37–50) ───
  { id: 37, category: 'Idioms', question: 'Meaning of **"break the ice"**:', options: ['Start friendly conversation', 'Cool a server', 'Cancel a meeting'], answer: 0, explanation: '`Break the ice` means relieve tension and get people talking.' },
  { id: 38, category: 'Idioms', question: 'Meaning of **"cut corners"**:', options: ['Draw triangles', 'Skip steps to save time/money', 'Upgrade security'], answer: 1, explanation: '`Cut corners` means doing something carelessly to save effort.' },
  { id: 39, category: 'Idioms', question: 'Meaning of **"burn the midnight oil"**:', options: ['Work late into the night', 'Waste electricity', 'Fix a lamp'], answer: 0, explanation: 'Refers to studying or working hard late at night.' },
  { id: 40, category: 'Idioms', question: 'Meaning of **"once in a blue moon"**:', options: ['Every weekend', 'Very rarely', 'Twice a day'], answer: 1, explanation: 'Used for events that almost never happen.' },
  { id: 41, category: 'Idioms', question: 'Meaning of **"hit the nail on the head"**:', options: ['Build a table', 'Be completely accurate', 'Miss a deadline'], answer: 1, explanation: 'Describes stating the exact truth or root cause.' },
  { id: 42, category: 'Idioms', question: 'Meaning of **"spill the beans"**:', options: ['Reveal a secret', 'Cook dinner', 'Drop logs'], answer: 0, explanation: 'Means disclosing confidential info accidentally or early.' },
  { id: 43, category: 'Voice & Speech', question: 'Passive voice of "The engineer fixed the bug":', options: ['The bug is fixed by the engineer.', 'The bug was fixed by the engineer.', 'The bug had been fixed by the engineer.'], answer: 1, explanation: 'Keep the SAME tense (Past Simple → `was fixed`).' },
  { id: 44, category: 'Voice & Speech', question: 'Indirect speech of: He said, "I am ready today."', options: ['He said that he was ready that day.', 'He said that he is ready today.', 'He said that he was ready tomorrow.'], answer: 0, explanation: 'Shift tense back (`am → was`) and `today → that day`.' },
  { id: 45, category: 'Voice & Speech', question: 'In Active → Passive conversion, the tense of the sentence:', options: ['Always changes to Past', 'Never changes', 'Always adds "will"'], answer: 1, explanation: 'Voice changes focus from doer to object while keeping tense identical.' },
  { id: 46, category: 'Logic & RC', question: 'Which word is LEAST likely to start an opening sentence in a Para Jumble?', options: ['Technology', 'Therefore', 'Cybersecurity'], answer: 1, explanation: '`Therefore` is a conclusion connector referring to an earlier sentence.' },
  { id: 47, category: 'Logic & RC', question: 'Fill blank: "___ the app looked fast, it failed every security test."', options: ['Because', 'Although', 'Therefore'], answer: 1, explanation: '`Although` signals the contrast between fast (+) and failed (−).' },
  { id: 48, category: 'Logic & RC', question: 'Which word in an RC option often signals an EXTREME distractor?', options: ['Usually', 'Always / Never', 'May'], answer: 1, explanation: 'Absolute words (`always, never, only`) are frequently wrong unless explicitly stated.' },
  { id: 49, category: 'Logic & RC', question: 'Choose the correct collocation: "We need to ___ a quick decision."', options: ['do', 'make', 'run'], answer: 1, explanation: 'Natural English collocation: `make a decision` / `make a mistake`.' },
  { id: 50, category: 'Logic & RC', question: 'Arrange: P. "Therefore, patch promptly." Q. "Unpatched servers are easy targets."', options: ['P → Q', 'Q → P', 'Cannot be ordered'], answer: 1, explanation: 'Cause/problem (`Q`) always precedes the conclusion (`P` starting with `Therefore`).' },
];

export const VERBAL_MCQS: SecurityMcq[] = [
  ...VERBAL_MCQS_BASE,
  ...VERBAL_MCQS_EXTRA,
];
