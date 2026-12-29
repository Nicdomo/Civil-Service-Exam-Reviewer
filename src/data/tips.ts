export type TipCategory =
  | 'Verbal Ability'
  | 'Numerical Ability'
  | 'Analytical Ability'
  | 'Clerical Ability'
  | 'General Information'
  | 'Exam Strategy';

export interface ExamTipCard {
  id: string;
  order: number;
  unlockXp: number;
  category: TipCategory;
  title: string;
  trap: string;
  strategy: string;
  example: string;
}

export const TIP_UNLOCK_INTERVAL_XP = 100;

export const TIP_CATEGORIES: TipCategory[] = [
  'Verbal Ability',
  'Numerical Ability',
  'Analytical Ability',
  'Clerical Ability',
  'General Information',
  'Exam Strategy',
];

/**
 * 24 original Philippine Civil Service Exam strategy flashcards.
 * Interleaved evenly across all 6 categories (4 cards each) so early unlocks
 * at 100–600 XP immediately strengthen every part of the exam.
 */
export const EXAM_TIP_CARDS: ExamTipCard[] = [
  // Round 1: 100–600 XP
  {
    id: 'tip-01',
    order: 1,
    unlockXp: 100,
    category: 'Verbal Ability',
    title: 'Matching the Nearest Noun Instead of the Subject',
    trap: 'Picking a verb that agrees with the noun right next to the blank—especially inside "of", "along with", or "as well as" phrases.',
    strategy: 'Mentally cross out every prepositional phrase and parenthetical clause first, then match the verb strictly to the true head subject.',
    example: '"The box [of donated books and pens] IS heavy." Cross out "of donated books and pens"—the subject is singular "box".',
  },
  {
    id: 'tip-02',
    order: 2,
    unlockXp: 200,
    category: 'Numerical Ability',
    title: 'Forgetting to Reverse Successive Percent Changes',
    trap: 'Assuming a 20% increase followed by a 20% decrease returns a price to its original value.',
    strategy: 'Multiply the decimal factors directly (1.20 × 0.80 = 0.96). Each percent applies to the NEW running base, never the original number.',
    example: '₱1,000 + 20% = ₱1,200. Then ₱1,200 − 20% (₱240) = ₱960—a net 4% decrease, not 0%.',
  },
  {
    id: 'tip-03',
    order: 3,
    unlockXp: 300,
    category: 'Analytical Ability',
    title: 'Confusing "Some" with "All" in Syllogisms',
    trap: 'Treating "All A are B" as automatically implying "All B are A", or assuming an overlap exists when statements never link the middle term.',
    strategy: 'Sketch two quick overlapping or nested circles for every premise. A conclusion is valid only if it holds in EVERY possible drawing—not just the neatest one.',
    example: '"All clerks are citizens. All teachers are citizens." Both sit inside Citizens, so they do NOT have to overlap each other.',
  },
  {
    id: 'tip-04',
    order: 4,
    unlockXp: 400,
    category: 'Clerical Ability',
    title: 'Misplacing Prefixes & Titles When Filing',
    trap: 'Alphabetizing "Dr. Santos", "The Reyes Co.", or "St. Luke\'s" under D, T, or S without applying standard filing rules.',
    strategy: 'Ignore initial articles ("A", "An", "The") and courtesy titles ("Dr.", "Mr.", "Atty."). File individuals by surname first, then given name, then middle initial.',
    example: 'Index "The Manila Press" as "Manila Press, The", and "Dr. Maria Cruz" as "Cruz, Maria (Dr.)".',
  },
  {
    id: 'tip-05',
    order: 5,
    unlockXp: 500,
    category: 'General Information',
    title: 'Mixing Up the Three Branches of Government',
    trap: 'Choosing the Supreme Court for lawmaking or Congress for executing laws when wording sounds authoritative and official.',
    strategy: 'Anchor each branch to one verb: Legislative (Congress) ENACTS, Executive (President) ENFORCES, Judicial (Courts) INTERPRETS.',
    example: 'Impeachment trial power belongs to the Senate (Legislative), while declaring a law unconstitutional belongs to the Supreme Court (Judicial).',
  },
  {
    id: 'tip-06',
    order: 6,
    unlockXp: 600,
    category: 'Exam Strategy',
    title: 'Getting Stuck on One Tough Item Too Early',
    trap: 'Spending 4 minutes grinding on a hard word problem or logic puzzle and running out of time for easy items at the end.',
    strategy: 'Use the 60-second rule: if you have no clear path in one minute, pick your best eliminated guess, flag the item, and return only after finishing the deck.',
    example: 'Every CSE item is worth 1 point—an easy spelling or synonym item counts exactly the same as a 5-line algebra problem.',
  },

  // Round 2: 700–1,200 XP
  {
    id: 'tip-07',
    order: 7,
    unlockXp: 700,
    category: 'Verbal Ability',
    title: 'Answering Synonyms When Asked for Antonyms',
    trap: 'Spotting the exact match synonym in Choice A and shading it before noticing the stem asked for the word OPPOSITE in meaning.',
    strategy: 'Underline or mentally tag "OPPOSITE", "NOT", "EXCEPT", or "BEST" before reading a single choice—then label each choice (+) or (−) relative to the stem.',
    example: 'For an antonym of "meticulous" (+careful), eliminate "thorough" (+) and "precise" (+); pick the (−) word like "sloppy".',
  },
  {
    id: 'tip-08',
    order: 8,
    unlockXp: 800,
    category: 'Numerical Ability',
    title: 'Adding Rates Wrong in Work Problems',
    trap: 'Averaging the hours (e.g., 4 hrs and 6 hrs → 5 hrs) when two workers finish a job together.',
    strategy: 'Convert each person to a 1-hour work rate (1/A + 1/B), add the fractions, and flip the final answer. Together time is always LESS than the faster worker alone.',
    example: '1/4 + 1/6 = 5/12 job/hr → flip to 12/5 = 2.4 hours (clearly shorter than 4 hours).',
  },
  {
    id: 'tip-09',
    order: 9,
    unlockXp: 900,
    category: 'Analytical Ability',
    title: 'Adding Outside Facts to Assumptions & Conclusions',
    trap: 'Choosing an option that sounds true in real life even though the short passage never states or requires it.',
    strategy: 'Test the passage strictly on its own terms. For assumptions, negate the choice—if the argument falls apart, that choice is the hidden requirement.',
    example: 'Claim: "Install solar lights to cut night accidents." Hidden assumption: "Poor lighting currently contributes to night accidents."',
  },
  {
    id: 'tip-10',
    order: 10,
    unlockXp: 1000,
    category: 'Clerical Ability',
    title: 'Skimming Look-Alike Letters & Doubled Consonants',
    trap: 'Reading what your brain expects instead of the exact characters printed on the line in spelling and proofreading questions.',
    strategy: 'Check long words backwards or break them into syllables. Pay special attention to commonly swapped vowel pairs (ie/ei) and double letters.',
    example: 'Split "ac-com-mo-date" (2 c\'s, 2 m\'s), "oc-cur-rence" (2 c\'s, 2 r\'s), and "ne-ces-sa-ry" (1 c, 2 s\'s).',
  },
  {
    id: 'tip-11',
    order: 11,
    unlockXp: 1100,
    category: 'General Information',
    title: 'Confusing RA 6713 Norms of Conduct',
    trap: 'Picking "professionalism" for every ethics question because all eight norms sound positive and similar.',
    strategy: 'Match the keyword cue: refusing gifts → Simple Living / Integrity; equal service to all → Justness & Sincerity; no party favoritism → Political Neutrality.',
    example: 'Prioritizing public interest over personal gain in official decisions maps directly to "Commitment to Public Interest".',
  },
  {
    id: 'tip-12',
    order: 12,
    unlockXp: 1200,
    category: 'Exam Strategy',
    title: 'Leaving Blank Items When There Is No Penalty',
    trap: 'Leaving tough or unfinished questions empty because you are unsure of the exact answer.',
    strategy: 'The Civil Service Exam scores right answers only—zero deduction for wrong guesses. Always eliminate 1–2 obvious distractors and shade your best choice.',
    example: 'Eliminating 2 choices raises a random guess from 25% to 50% expected accuracy—critical when pushing past the 80.00% passing line.',
  },

  // Round 3: 1,300–1,800 XP
  {
    id: 'tip-13',
    order: 13,
    unlockXp: 1300,
    category: 'Verbal Ability',
    title: 'Overlooking Transition Words in Paragraph Order',
    trap: 'Putting sentences together based on vague topic similarity instead of pronoun and signal-word links.',
    strategy: 'Find the standalone topic sentence first (no starting "This", "However", or "They"). Then pair pronouns to their nouns and follow sequence markers.',
    example: 'If sentence C starts with "Consequently, these delays...", it MUST follow the sentence that introduces specific "delays".',
  },
  {
    id: 'tip-14',
    order: 14,
    unlockXp: 1400,
    category: 'Numerical Ability',
    title: 'Missing Alternating Patterns in Number Series',
    trap: 'Computing only consecutive differences when the sequence actually jumps up and down in two separate interwoven patterns.',
    strategy: 'Always check differences first. If signs alternate erratically, split odd-positioned terms (1st, 3rd, 5th) and even-positioned terms (2nd, 4th, 6th).',
    example: '2, 20, 4, 18, 8, 16, ? → Odd terms double (2, 4, 8 → 16); even terms drop by 2 (20, 18, 16). Answer: 16.',
  },
  {
    id: 'tip-15',
    order: 15,
    unlockXp: 1500,
    category: 'Analytical Ability',
    title: 'Misreading Units & Totals in Tables and Charts',
    trap: 'Subtracting raw pie-chart percentages directly when asked for a peso or headcount difference—or ignoring "in thousands" table headers.',
    strategy: 'Read the chart title, legend, and unit note BEFORE touching numbers. Combine percentage differences first, then multiply by the total once.',
    example: 'Instead of 35% of ₱80,000 minus 20% of ₱80,000, compute (35% − 20%) = 15% × ₱80,000 = ₱12,000 in one step.',
  },
  {
    id: 'tip-16',
    order: 16,
    unlockXp: 1600,
    category: 'Clerical Ability',
    title: 'Forgetting "Nothing Before Something" in Filing',
    trap: 'Ordering "Santos-Cruz" before "Santos" or treating hyphens and spaces inconsistently across business names.',
    strategy: 'Apply the cardinal filing rule: compare letter by letter within each unit, and a shorter completed unit always precedes a longer one.',
    example: '"Tan, A." comes before "Tan, Ana"; "De la Cruz" is treated as a unit following standard agency filing order.',
  },
  {
    id: 'tip-17',
    order: 17,
    unlockXp: 1700,
    category: 'General Information',
    title: 'Misreading Constitutional Term Limits & Ages',
    trap: 'Mixing up minimum ages and term limits across President, Vice President, Senators, and House Representatives.',
    strategy: 'Memorize as clean pairs: President/VP (40 yrs, 6-yr term), Senator (35 yrs, 6-yr term), Representative (25 yrs, 3-yr term).',
    example: 'All national officials must be natural-born citizens; local chief executives have different age and term caps.',
  },
  {
    id: 'tip-18',
    order: 18,
    unlockXp: 1800,
    category: 'Exam Strategy',
    title: 'Using Algebra When Plugging Choices Is Faster',
    trap: 'Writing complex multi-variable equations from scratch on word problems when all four candidate answers are already right in front of you.',
    strategy: 'Backsolve from the middle numeric choice (usually B or C after ordering mentally). If it comes out too high, immediately switch smaller—often solving in one try.',
    example: 'Checking a middle age or price choice takes ~15 seconds and removes sign errors completely.',
  },

  // Round 4: 1,900–2,400 XP
  {
    id: 'tip-19',
    order: 19,
    unlockXp: 1900,
    category: 'Verbal Ability',
    title: 'Falling for Extreme Wording in Reading Comprehension',
    trap: 'Selecting answers with dramatic absolutes like "always", "never", "solely", or "completely" when the passage only suggests a modest trend.',
    strategy: 'Distractors often exaggerate or narrow the author\'s claim. Favor measured verbs like "suggests", "often", "may", or "primarily" that match the passage tone.',
    example: 'If a paragraph says "remote work can reduce commuting stress", reject "remote work eliminates all employee stress".',
  },
  {
    id: 'tip-20',
    order: 20,
    unlockXp: 2000,
    category: 'Numerical Ability',
    title: 'Solving Distance Problems With Mixed Units',
    trap: 'Plugging minutes directly into a km/h speed formula without converting time to hours first.',
    strategy: 'Align units before multiplying: convert minutes ÷ 60 to hours (or km/h to m/s). Verify with a quick reasonableness check.',
    example: 'At 60 km/h for 45 minutes: convert 45 min = 0.75 hr → 60 × 0.75 = 45 km (not 60 × 45 = 2,700 km!).',
  },
  {
    id: 'tip-21',
    order: 21,
    unlockXp: 2100,
    category: 'Analytical Ability',
    title: 'Reversing Cause and Effect in Logic Prompts',
    trap: 'Assuming that because event A happened right before event B, A necessarily caused B—ignoring a shared third factor.',
    strategy: 'Ask two quick checks: (1) Could B have caused A? (2) Could a third event C have triggered both? Only choose causality when evidence links them.',
    example: '"Ice cream sales and drownings both rise in April." Neither causes the other—hot summer weather drives both.',
  },
  {
    id: 'tip-22',
    order: 22,
    unlockXp: 2200,
    category: 'Clerical Ability',
    title: 'Rushing Number & Code Comparison Items',
    trap: 'Comparing 8-digit reference numbers as one blurry glance, missing transposed middle digits like "58" vs. "85".',
    strategy: 'Chunk codes into groups of 3 or 4 digits and read both left-to-right AND check the last 3 digits first—exam writers love hiding typos near the end.',
    example: 'Split 20248591 vs 20245891 into "2024 | 85 | 91" vs "2024 | 58 | 91"—the swap pops out instantly.',
  },
  {
    id: 'tip-23',
    order: 23,
    unlockXp: 2300,
    category: 'General Information',
    title: 'Ignoring Human Rights & Peace/Environment Keywords',
    trap: 'Treating Bill of Rights and environmental questions as vague trivia rather than matching the exact protected principle.',
    strategy: 'Tie each scenario to its core guarantee: warrantless search → Privacy & Due Process; arrest warnings → Miranda Rights; sustainable resource use → RA 9003 / Clean Air Act.',
    example: 'RA 9003 specifically focuses on Ecological Solid Waste Management (segregation at source, MRFs, and recycling).',
  },
  {
    id: 'tip-24',
    order: 24,
    unlockXp: 2400,
    category: 'Exam Strategy',
    title: 'Shading Fatigue & Misaligned Answer Bubbles',
    trap: 'Skipping one question on the booklet and accidentally shifting every following answer down by one row on the answer sheet.',
    strategy: 'Verify your item number matches the bubble row every 5 questions—and always verify immediately after skipping or returning to a flagged item.',
    example: 'On timed mocks, pause every 25 items to glance at both your question counter and remaining clock before accelerating.',
  },
];

export function getUnlockedTipCount(totalXp: number): number {
  const safeXp = Math.max(0, Math.floor(totalXp));
  return Math.min(EXAM_TIP_CARDS.length, Math.floor(safeXp / TIP_UNLOCK_INTERVAL_XP));
}

export function getTipUnlockProgress(totalXp: number): {
  unlockedCount: number;
  totalCount: number;
  allUnlocked: boolean;
  nextCard: ExamTipCard | null;
  xpIntoCurrentTier: number;
  xpRemainingToNext: number;
  progressToNextPct: number;
} {
  const safeXp = Math.max(0, Math.floor(totalXp));
  const totalCount = EXAM_TIP_CARDS.length;
  const unlockedCount = getUnlockedTipCount(safeXp);
  const allUnlocked = unlockedCount >= totalCount;
  const nextCard = allUnlocked ? null : EXAM_TIP_CARDS[unlockedCount];
  const xpIntoCurrentTier = allUnlocked
    ? TIP_UNLOCK_INTERVAL_XP
    : safeXp % TIP_UNLOCK_INTERVAL_XP;
  const xpRemainingToNext = allUnlocked
    ? 0
    : nextCard
      ? Math.max(0, nextCard.unlockXp - safeXp)
      : 0;
  const progressToNextPct = allUnlocked
    ? 100
    : Math.min(100, Math.round((xpIntoCurrentTier / TIP_UNLOCK_INTERVAL_XP) * 100));

  return {
    unlockedCount,
    totalCount,
    allUnlocked,
    nextCard,
    xpIntoCurrentTier,
    xpRemainingToNext,
    progressToNextPct,
  };
}

export function getNewlyUnlockedTipCards(prevXp: number, nextXp: number): ExamTipCard[] {
  const prevCount = getUnlockedTipCount(prevXp);
  const nextCount = getUnlockedTipCount(nextXp);
  if (nextCount <= prevCount) return [];
  return EXAM_TIP_CARDS.slice(prevCount, nextCount);
}
