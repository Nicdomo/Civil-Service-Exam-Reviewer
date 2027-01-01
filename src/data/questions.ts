import {ExamLevel, ReviewerQuestion} from '../types';

/**
 * Sample Philippine Civil Service Examination question bank.
 * Uses the exact requested JSON schema:
 * { id, level, subject, topic, question, choices, correctIndex, explanation }
 *
 * Distribution:
 * - 185 shared items ("both"): Verbal Ability (61), Numerical Ability (46), General Information (78)
 * - 93 Professional-exclusive items ("pro"): Analytical Ability (81), Numerical Ability (10), General Information (2)
 * - 28 Sub-Professional-exclusive items ("subpro"): Clerical Ability (21), Numerical Ability (6), General Information (1)
 * Total: 306 questions (278 eligible for Professional, 213 eligible for Sub-Professional).
 */
export const SAMPLE_QUESTIONS: ReviewerQuestion[] = [
  {
    id: 'num-001',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 3, 6, 11, 18, 27, ___?',
    choices: ['36', '38', '40', '42'],
    correctIndex: 1,
    explanation:
      'The differences increase by consecutive odd numbers: +3, +5, +7, +9, so +11 gives 38.',
  },
  {
    id: 'ver-001',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Neither the department head nor the regional directors ___ notified about the rescheduled briefing until Friday morning.',
    choices: ['was', 'were', 'has been', 'is'],
    correctIndex: 1,
    explanation:
      'In "neither...nor" constructions, the verb agrees with the subject closest to it. Because "regional directors" is plural and the sentence describes a past event, "were" is correct.',
  },
  {
    id: 'gen-001',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under R.A. 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees), within how many working days must public officials respond to letters, telegrams, or other means of communication sent by the public?',
    choices: ['5 working days', '10 working days', '15 working days', '30 working days'],
    correctIndex: 2,
    explanation:
      'Section 5(a) of R.A. 6713 mandates all public officials and employees to respond to letters, telegrams, or other means of communications sent by the public within 15 working days from receipt.',
  },
  {
    id: 'num-002',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A municipal office allocated ₱48,000 for supplies and spent 35% of it during the first quarter. How much of the budget remains?',
    choices: ['₱16,800', '₱28,800', '₱31,200', '₱33,600'],
    correctIndex: 2,
    explanation:
      '35% of ₱48,000 equals ₱16,800 spent. Subtracting ₱16,800 from ₱48,000 leaves ₱31,200 (or 65% of the original allocation).',
  },
  {
    id: 'ana-001',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'LEGISLATURE : STATUTE :: JUDICIARY : ___',
    choices: ['Petition', 'Verdict', 'Campaign', 'Archive'],
    correctIndex: 1,
    explanation:
      'This analogy links a branch of government to its characteristic formal output. The legislature enacts a statute, whereas the judiciary renders a verdict.',
  },
  {
    id: 'cle-001',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing the following names in standard alphabetical order (surname first, then given name), which name should be placed THIRD?',
    choices: [
      'Cruz, Angela',
      'Cruz, Maria Elena',
      'Santos, Carlo D.',
      'Santos, David',
    ],
    correctIndex: 2,
    explanation:
      'Filing strictly by surname then given name gives: (1) Cruz, Angela, (2) Cruz, Maria Elena, (3) Santos, Carlo D., and (4) Santos, David. Santos, Carlo D. is placed third.',
  },
  {
    id: 'num-003',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 5, 11, 17, 23, 29, ___?',
    choices: ['35', '36', '38', '41'],
    explanation:
      'Step 1: Find the difference between consecutive terms: 11 - 5 = 6, 17 - 11 = 6, 23 - 17 = 6, 29 - 23 = 6. Step 2: The sequence increases by a constant +6. Step 3: Add 6 to the last term: 29 + 6 = 35.',
    correctIndex: 0,
  },
  {
    id: 'num-004',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 2, 6, 18, 54, 162, ___?',
    choices: ['324', '432', '486', '512'],
    explanation:
      'Step 1: Find the ratio between consecutive terms: 6 ÷ 2 = 3, 18 ÷ 6 = 3, 54 ÷ 18 = 3, 162 ÷ 54 = 3. Step 2: Each term is multiplied by 3. Step 3: Multiply the last term by 3: 162 × 3 = 486.',
    correctIndex: 2,
  },
  {
    id: 'num-005',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 1, 4, 9, 16, 25, 36, ___?',
    choices: ['42', '49', '54', '56'],
    explanation:
      'Step 1: Recognize consecutive perfect squares: 1² = 1, 2² = 4, 3² = 9, 4² = 16, 5² = 25, 6² = 36. Step 2: Compute the next square: 7² = 7 × 7 = 49.',
    correctIndex: 1,
  },
  {
    id: 'num-006',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 4, 7, 13, 22, 34, ___?',
    choices: ['43', '46', '48', '49'],
    explanation:
      'Step 1: Compute consecutive differences: 7 - 4 = +3, 13 - 7 = +6, 22 - 13 = +9, 34 - 22 = +12. Step 2: The differences increase by +3 each time, so the next difference is 12 + 3 = +15. Step 3: Add 15 to the last term: 34 + 15 = 49.',
    correctIndex: 3,
  },
  {
    id: 'num-007',
    level: 'subpro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 100, 93, 86, 79, 72, ___?',
    choices: ['65', '64', '63', '62'],
    explanation:
      'Step 1: Compute consecutive differences: 93 - 100 = -7, 86 - 93 = -7, 79 - 86 = -7, 72 - 79 = -7. Step 2: The sequence decreases by a constant 7. Step 3: Subtract 7 from the last term: 72 - 7 = 65.',
    correctIndex: 0,
  },
  {
    id: 'num-008',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 2, 5, 11, 23, 47, ___?',
    choices: ['71', '93', '94', '95'],
    explanation:
      'Step 1: Test the pattern "multiply by 2, then add 1": (2 × 2) + 1 = 5, (5 × 2) + 1 = 11, (11 × 2) + 1 = 23, (23 × 2) + 1 = 47. Step 2: Apply the rule to the last term: (47 × 2) + 1 = 94 + 1 = 95.',
    correctIndex: 3,
  },
  {
    id: 'num-009',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 10, 30, 15, 45, 22.5, ___?',
    choices: ['45', '65.5', '67.5', '90'],
    explanation:
      'Step 1: Identify the alternating operations: 10 × 3 = 30, 30 ÷ 2 = 15, 15 × 3 = 45, 45 ÷ 2 = 22.5. Step 2: The next operation in the alternating pattern (×3, ÷2) is ×3. Step 3: Multiply 22.5 × 3 = 67.5.',
    correctIndex: 2,
  },
  {
    id: 'num-010',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 1, 1, 2, 3, 5, 8, 13, ___?',
    choices: ['18', '21', '22', '26'],
    explanation:
      'Step 1: This is the Fibonacci sequence, where each term equals the sum of the two previous terms: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. Step 2: Add the last two terms: 8 + 13 = 21.',
    correctIndex: 1,
  },
  {
    id: 'num-011',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 0, 7, 26, 63, 124, ___?',
    choices: ['215', '216', '217', '224'],
    explanation:
      'Step 1: Compare each term to consecutive cubes: 1³ - 1 = 1 - 1 = 0, 2³ - 1 = 8 - 1 = 7, 3³ - 1 = 27 - 1 = 26, 4³ - 1 = 64 - 1 = 63, 5³ - 1 = 125 - 1 = 124. Step 2: Compute the 6th term: 6³ - 1 = 216 - 1 = 215.',
    correctIndex: 0,
  },
  {
    id: 'num-012',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 80, 76, 68, 56, 40, ___?',
    choices: ['16', '20', '24', '28'],
    explanation:
      'Step 1: Compute consecutive differences: 76 - 80 = -4, 68 - 76 = -8, 56 - 68 = -12, 40 - 56 = -16. Step 2: The amount subtracted increases by 4 each step, so the next difference is -16 - 4 = -20. Step 3: Subtract 20 from the last term: 40 - 20 = 20.',
    correctIndex: 1,
  },
  {
    id: 'num-013',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'Find the missing number in the series: 12, 15, 19, 24, ___, 37',
    choices: ['28', '29', '30', '31'],
    explanation:
      'Step 1: Find the differences between the known consecutive terms: 15 - 12 = +3, 19 - 15 = +4, 24 - 19 = +5. Step 2: The differences increase by +1 each time, so add +6 to 24: 24 + 6 = 30. Step 3: Check with the next term by adding +7: 30 + 7 = 37, which matches.',
    correctIndex: 2,
  },
  {
    id: 'num-014',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 3, 9, 6, 18, 12, 36, ___?',
    choices: ['18', '20', '22', '24'],
    explanation:
      'Step 1: Split into two interleaved sequences. Odd positions (1st, 3rd, 5th, 7th): 3, 6, 12, ___. Even positions (2nd, 4th, 6th): 9, 18, 36. Step 2: Each subsequence doubles at every step (6 = 3 × 2, 12 = 6 × 2; 18 = 9 × 2, 36 = 18 × 2). Step 3: The 7th term belongs to the odd-position sequence, so 12 × 2 = 24.',
    correctIndex: 3,
  },
  {
    id: 'num-015',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 1/2, 1/4, 1/8, 1/16, ___?',
    choices: ['1/32', '1/24', '1/20', '1/18'],
    explanation:
      'Step 1: Notice each term is multiplied by 1/2 (equivalently, the denominator doubles): 1/2 × 1/2 = 1/4, 1/4 × 1/2 = 1/8, 1/8 × 1/2 = 1/16. Step 2: Multiply the last term by 1/2: 1/16 × 1/2 = 1/32.',
    correctIndex: 0,
  },
  {
    id: 'num-016',
    level: 'subpro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 1.5, 2.75, 4.0, 5.25, 6.5, ___?',
    choices: ['7.25', '7.5', '7.75', '8.0'],
    explanation:
      'Step 1: Subtract consecutive terms: 2.75 - 1.5 = 1.25, 4.0 - 2.75 = 1.25, 5.25 - 4.0 = 1.25, 6.5 - 5.25 = 1.25. Step 2: The sequence increases by a constant +1.25. Step 3: Add 1.25 to the last term: 6.5 + 1.25 = 7.75.',
    correctIndex: 2,
  },
  {
    id: 'num-017',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 2, 3, 7, 16, 32, 57, ___?',
    choices: ['89', '93', '97', '102'],
    explanation:
      'Step 1: Compute consecutive differences: 3 - 2 = +1 (1²), 7 - 3 = +4 (2²), 16 - 7 = +9 (3²), 32 - 16 = +16 (4²), 57 - 32 = +25 (5²). Step 2: The differences are consecutive perfect squares, so the next difference is 6² = +36. Step 3: Add 36 to the last term: 57 + 36 = 93.',
    correctIndex: 1,
  },
  {
    id: 'num-018',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 144, 72, 36, 18, 9, ___?',
    choices: ['2.25', '3', '4', '4.5'],
    explanation:
      'Step 1: Check the ratio between consecutive terms: 72 ÷ 144 = 0.5, 36 ÷ 72 = 0.5, 18 ÷ 36 = 0.5, 9 ÷ 18 = 0.5. Step 2: Each term is divided by 2. Step 3: Divide the last term by 2: 9 ÷ 2 = 4.5.',
    correctIndex: 3,
  },
  {
    id: 'num-019',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 3, 8, 23, 68, 203, ___?',
    choices: ['608', '609', '610', '612'],
    explanation:
      'Step 1: Test the rule "multiply by 3, then subtract 1": (3 × 3) - 1 = 8, (8 × 3) - 1 = 23, (23 × 3) - 1 = 68, (68 × 3) - 1 = 203. (Differences also triple: +5, +15, +45, +135.) Step 2: Apply the rule to the last term: (203 × 3) - 1 = 609 - 1 = 608.',
    correctIndex: 0,
  },
  {
    id: 'num-020',
    level: 'subpro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: 14, 20, 17, 23, 20, 26, ___?',
    choices: ['22', '23', '29', '32'],
    explanation:
      'Step 1: Find consecutive differences: 20 - 14 = +6, 17 - 20 = -3, 23 - 17 = +6, 20 - 23 = -3, 26 - 20 = +6. Step 2: The pattern alternates +6 and -3, so the next step is -3. Step 3: Subtract 3 from the last term: 26 - 3 = 23.',
    correctIndex: 1,
  },
  {
    id: 'num-021',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'Find the missing number in the series: 1, 3, 7, 15, 31, ___, 127',
    choices: ['47', '59', '62', '63'],
    explanation:
      'Step 1: Find consecutive differences: 3 - 1 = +2, 7 - 3 = +4, 15 - 7 = +8, 31 - 15 = +16. Step 2: The added amount doubles each time (equivalently, each term is 2n + 1), so add +32 to 31: 31 + 32 = 63. Step 3: Verify with the final term by adding +64: 63 + 64 = 127, which matches.',
    correctIndex: 3,
  },
  {
    id: 'num-022',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What comes next in the series: -11, -6, -1, 4, 9, ___?',
    choices: ['12', '13', '14', '15'],
    explanation:
      'Step 1: Compute consecutive differences: -6 - (-11) = +5, -1 - (-6) = +5, 4 - (-1) = +5, 9 - 4 = +5. Step 2: The sequence increases by a constant +5. Step 3: Add 5 to the last term: 9 + 5 = 14.',
    correctIndex: 2,
  },
  {
    id: 'gen-002',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 8(A) of R.A. 6713, on or before what date every year must covered public officials and employees file their annual Statement of Assets, Liabilities, and Net Worth (SALN)?',
    choices: ['April 30', 'May 15', 'May 30', 'June 30'],
    explanation:
      'Step 1: Recall the three statutory SALN filing milestones under Section 8(A): (a) within 30 days after assumption of office, (b) annually thereafter, and (c) within 30 days after separation. Step 2: Count 4 full months from the December 31 year-end reporting cutoff: January (1), February (2), March (3), April (4). Step 3: The annual deadline falls on the last day of the 4th month: April 30.',
    correctIndex: 0,
  },
  {
    id: 'gen-003',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'A newly appointed public official assumes office on June 10. Under Section 8(A) of R.A. 6713, which requires filing within 30 days after assumption of office, what is the latest date to file the initial SALN?',
    choices: ['July 10', 'July 11', 'July 15', 'July 20'],
    explanation:
      'Step 1: June has 30 calendar days. Days remaining in June after June 10: 30 - 10 = 20 days. Step 2: Subtract those 20 days from the 30-day statutory period: 30 - 20 = 10 days left in July. Step 3: Counting 10 days into July gives July 10.',
    correctIndex: 0,
  },
  {
    id: 'gen-004',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'A permanent government employee separates from service on October 12. Under Section 8(A)(c) of R.A. 6713 (30 days after separation), what is the latest date to file the exit SALN?',
    choices: ['November 10', 'November 11', 'November 12', 'November 15'],
    explanation:
      'Step 1: October has 31 calendar days. Days remaining in October after October 12: 31 - 12 = 19 days. Step 2: Subtract those 19 days from the 30-day deadline: 30 - 19 = 11 days remaining in November. Step 3: The latest filing date is November 11.',
    correctIndex: 1,
  },
  {
    id: 'gen-005',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 9 (Divestment) of R.A. 6713, when a conflict of interest arises, within how many days from assumption of office must a public official resign from a position in any private business enterprise?',
    choices: ['15 days', '30 days', '45 days', '60 days'],
    explanation:
      'Step 1: Separate the two deadlines under Section 9: resignation from private office comes first, followed by divestment of shareholdings or interests. Step 2: The statutory period to resign from a private business position is 30 days (1 month), while divestment of shareholdings allows 60 days (2 months). Step 3: Thus, resignation must occur within 30 days.',
    correctIndex: 1,
  },
  {
    id: 'gen-006',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'An official assumes office on March 1 while owning shares in a private supplier that creates a conflict of interest. Under Section 9 of R.A. 6713 (60 days to divest), what is the deadline to divest those shareholdings?',
    choices: ['April 28', 'April 29', 'April 30', 'May 1'],
    explanation:
      'Step 1: March has 31 calendar days. Days remaining in March after March 1: 31 - 1 = 30 days. Step 2: Subtract those 30 days from the 60-day divestment period: 60 - 30 = 30 days left in April. Step 3: April has 30 days, so the exact deadline is April 30.',
    correctIndex: 2,
  },
  {
    id: 'gen-007',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 5(b) of R.A. 6713, heads of government offices and government-owned or controlled corporations must submit their annual performance report within how many working days from the end of the year?',
    choices: ['15 working days', '20 working days', '30 working days', '45 working days'],
    explanation:
      'Step 1: Distinguish the two working-day deadlines in Section 5: Section 5(a) sets 15 working days to reply to letters/requests, while Section 5(b) covers annual agency performance reports. Step 2: Section 5(b) allows 3 times the 15-working-day reply period to compile the full-year report: 3 × 15 = 45 working days from the end of the year.',
    correctIndex: 3,
  },
  {
    id: 'gen-008',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 5(c) of R.A. 6713, all official papers and documents must be processed within a reasonable time and must contain, as far as practicable, no more than how many signatories?',
    choices: ['2 signatories', '3 signatories', '4 signatories', '5 signatories'],
    explanation:
      'Step 1: Section 5(c) aims to streamline paperwork and reduce bottlenecks in government offices. Step 2: It caps the signatories on official documents at no more than 3 signatories whenever practicable, with the next-in-rank or officer-in-charge signing if a principal is absent.',
    correctIndex: 1,
  },
  {
    id: 'gen-009',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 8(C)(4) of R.A. 6713, for how many years after receipt must filed SALNs remain available to the public before they may be destroyed (assuming no pending investigation)?',
    choices: ['3 years', '5 years', '7 years', '10 years'],
    explanation:
      'Step 1: Recall the transparency retention period in Section 8(C)(4) of R.A. 6713. Step 2: Filed statements must stay accessible for public inspection for 10 full years (1 decade) from receipt; only after 10 years may they be destroyed unless needed for an ongoing investigation.',
    correctIndex: 3,
  },
  {
    id: 'gen-010',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 8(C)(2) of R.A. 6713, a filed SALN must be made available for copying or reproduction by the public after how many working days from the time it was filed?',
    choices: ['5 working days', '10 working days', '15 working days', '20 working days'],
    explanation:
      'Step 1: Compare the key working-day counts in R.A. 6713: 10 working days (SALN public copying availability), 15 working days (replying to letters/requests), and 45 working days (annual agency performance report). Step 2: Under Section 8(C)(2), statements become available for copying after 10 working days from filing.',
    correctIndex: 1,
  },
  {
    id: 'gen-011',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'An employee earning ₱32,000 per month is found administratively liable for a general violation of R.A. 6713 (outside Sections 7, 8, and 9). Under Section 11(a), the fine cannot exceed the equivalent of 6 months’ salary. What is the maximum fine?',
    choices: ['₱96,000', '₱128,000', '₱160,000', '₱192,000'],
    explanation:
      'Step 1: Identify the monthly salary = ₱32,000 and the statutory cap multiplier = 6 months. Step 2: Multiply: 6 × ₱32,000 = (6 × ₱30,000) + (6 × ₱2,000) = ₱180,000 + ₱12,000 = ₱192,000.',
    correctIndex: 3,
  },
  {
    id: 'gen-012',
    level: 'pro',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 11(b) of R.A. 6713, any public official or employee violating Sections 7, 8, or 9 faces a fine not exceeding ₱5,000, imprisonment not exceeding how many years, or both?',
    choices: ['5 years', '6 years', '8 years', '10 years'],
    explanation:
      'Step 1: Section 11(b) covers prohibited acts (Section 7), SALN disclosure violations (Section 8), and divestment failures (Section 9). Step 2: The criminal penalty sets matching "5" limits: imprisonment not exceeding 5 years, a fine not exceeding ₱5,000, or both (plus possible disqualification to hold public office).',
    correctIndex: 0,
  },
  {
    id: 'gen-013',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'In a SALN filed under Section 8 of R.A. 6713, an official declares real properties worth ₱1,850,000, personal properties worth ₱420,000, and total liabilities of ₱690,000. What is the official’s Net Worth?',
    choices: ['₱1,460,000', '₱1,580,000', '₱1,680,000', '₱2,960,000'],
    explanation:
      'Step 1: Compute Total Assets by adding real and personal properties: ₱1,850,000 + ₱420,000 = ₱2,270,000. Step 2: Apply Net Worth = Total Assets - Total Liabilities: ₱2,270,000 - ₱690,000 = ₱1,580,000. Step 3: Check: ₱1,580,000 + ₱690,000 = ₱2,270,000.',
    correctIndex: 1,
  },
  {
    id: 'gen-014',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Section 4 of R.A. 6713 lists how many official Norms of Conduct that every public official and employee must observe in the performance of official duties?',
    choices: ['6', '7', '8', '10'],
    explanation:
      'Step 1: Enumerate each paragraph under Section 4(A): (1) Commitment to public interest, (2) Professionalism, (3) Justness and sincerity, (4) Political neutrality, (5) Responsiveness to the public, (6) Nationalism and patriotism, (7) Commitment to democracy, and (8) Simple living. Step 2: Total count = 8 norms of conduct.',
    correctIndex: 2,
  },
  {
    id: 'gen-015',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 7(b) of R.A. 6713, how long after resignation, retirement, or separation are former public officials prohibited from engaging in private practice of their profession on matters pending before their former office?',
    choices: ['3 months', '4 months', '6 months', '1 year'],
    explanation:
      'Step 1: Check the post-employment restriction in Section 7(b) (prohibiting "revolving door" influence after leaving office). Step 2: The law specifies a cooling-off period of 1 year (12 months) after resignation, retirement, or separation from public office.',
    correctIndex: 3,
  },
  {
    id: 'gen-016',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 3(k) of R.A. 6713, the term "relatives" refers to persons related to a public official or employee within which civil degree of consanguinity or affinity?',
    choices: ['Second civil degree', 'Third civil degree', 'Fourth civil degree', 'Fifth civil degree'],
    explanation:
      'Step 1: Recall how civil degrees count relatives (e.g., parents/children = 1st, siblings/grandparents = 2nd, aunts/uncles/nieces/nephews = 3rd, first cousins = 4th). Step 2: Section 3(k) defines "relatives" up to the fourth civil degree of consanguinity or affinity, including bilas, inso, and balae.',
    correctIndex: 2,
  },
  {
    id: 'gen-017',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 11(a) of R.A. 6713, what is the maximum duration of administrative suspension for a violation of the Code (short of removal from office)?',
    choices: ['3 months', '6 months', '1 year', '2 years'],
    explanation:
      'Step 1: Compare the two non-dismissal administrative penalties in Section 11(a): fine cap = 6 months’ salary (0.5 year), and suspension cap = 1 year (12 months). Step 2: Therefore, administrative suspension may not exceed 1 year.',
    correctIndex: 2,
  },
  {
    id: 'gen-018',
    level: 'subpro',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 9 of R.A. 6713, an official must resign from a conflicting private enterprise within 30 days and divest shareholdings within 60 days from assumption of office. How many extra days beyond the resignation deadline are allowed to complete divestment?',
    choices: ['30 days', '45 days', '60 days', '90 days'],
    explanation:
      'Step 1: Identify both Section 9 deadlines: divestment deadline = 60 days; resignation deadline = 30 days. Step 2: Subtract the earlier deadline from the later deadline: 60 - 30 = 30 additional days.',
    correctIndex: 0,
  },
  {
    id: 'gen-019',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Under Section 8(A) of R.A. 6713, which of the following groups is explicitly EXEMPT from filing a Statement of Assets, Liabilities, and Net Worth (SALN)?',
    choices: [
      'Laborers, casual or temporary workers, and those serving in an honorary capacity',
      'Newly hired permanent administrative officers',
      'Elected municipal and barangay officials',
      'Division chiefs in government-owned corporations',
    ],
    explanation:
      'Step 1: Section 8(A) states the general rule: all public officials and employees must file a SALN under oath. Step 2: It lists exactly 3 exempt categories: (1) those serving in an honorary capacity, (2) laborers, and (3) casual or temporary workers. Permanent, elected, and executive personnel are required to file.',
    correctIndex: 0,
  },
  {
    id: 'gen-020',
    level: 'pro',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'A public official files an annual SALN on April 25, 2026. If there is no pending investigation involving it, what is the earliest date the agency may destroy the document under Section 8(C)(4) of R.A. 6713?',
    choices: ['April 25, 2031', 'April 25, 2034', 'April 25, 2035', 'April 25, 2036'],
    explanation:
      'Step 1: Section 8(C)(4) sets a 10-year retention period from receipt before a filed SALN may be destroyed. Step 2: Add 10 years to the filing year: 2026 + 10 = 2036. Step 3: Keeping the month and day unchanged gives April 25, 2036.',
    correctIndex: 3,
  },
  {
    id: 'gen-021',
    level: 'both',
    subject: 'General Information',
    topic: 'R.A. 6713',
    question:
      'Republic Act No. 6713 was approved on February 20, 1989. As of February 20, 2026, how many years had passed since its approval?',
    choices: ['35 years', '36 years', '37 years', '38 years'],
    explanation:
      'Step 1: Confirm that the month and day match (February 20 to February 20), so a full year count applies. Step 2: Subtract the approval year from 2026: 2026 - 1989 = 37 years.',
    correctIndex: 2,
  },
  {
    id: 'num-023',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A printer originally priced at ₱8,500 is sold at a 20% discount during a procurement sale. How much does the office pay?',
    choices: ['₱6,400', '₱6,800', '₱7,000', '₱7,200'],
    explanation:
      'Step 1: Compute the discount amount: 20% of ₱8,500 = 0.20 × 8,500 = ₱1,700. Step 2: Subtract the discount from the original price: ₱8,500 - ₱1,700 = ₱6,800. (Check: 80% of ₱8,500 = 0.80 × 8,500 = ₱6,800.)',
    correctIndex: 1,
  },
  {
    id: 'num-024',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A ₱45,000 barangay project budget is divided among health, sanitation, and livelihood programs in the ratio 4 : 3 : 2. How much is allocated to sanitation?',
    choices: ['₱10,000', '₱15,000', '₱20,000', '₱22,500'],
    explanation:
      'Step 1: Add the ratio parts: 4 + 3 + 2 = 9 total parts. Step 2: Find the value of 1 part: ₱45,000 ÷ 9 = ₱5,000. Step 3: Multiply by sanitation’s 3 parts: 3 × ₱5,000 = ₱15,000. (Check: ₱20,000 + ₱15,000 + ₱10,000 = ₱45,000.)',
    correctIndex: 1,
  },
  {
    id: 'num-025',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A service van travels at a constant speed of 60 km/h for 3 hours and 20 minutes. What total distance does it cover?',
    choices: ['190 km', '195 km', '200 km', '210 km'],
    explanation:
      'Step 1: Convert 20 minutes to hours: 20 ÷ 60 = 1/3 hour. Total time = 3 + 1/3 = 10/3 hours. Step 2: Apply Distance = Speed × Time: 60 × (10/3) = 600 ÷ 3 = 200 km. (Check: 60 × 3 = 180 km plus 60 × 1/3 = 20 km gives 200 km.)',
    correctIndex: 2,
  },
  {
    id: 'num-026',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A cooperative member deposits ₱25,000 in an account earning 4% simple annual interest. How much total interest is earned after 3 years?',
    choices: ['₱3,000', '₱3,500', '₱4,000', '₱4,500'],
    explanation:
      'Step 1: Use the simple interest formula I = P × r × t, where P = ₱25,000, r = 0.04, and t = 3 years. Step 2: Compute annual interest: ₱25,000 × 0.04 = ₱1,000 per year. Step 3: Multiply by 3 years: ₱1,000 × 3 = ₱3,000.',
    correctIndex: 0,
  },
  {
    id: 'num-027',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'An applicant scored 79, 83, 75, and 77 on the first four practice quizzes. What score is needed on the fifth quiz to reach an average of exactly 80?',
    choices: ['82', '84', '85', '86'],
    explanation:
      'Step 1: Compute the total points required for an average of 80 across 5 quizzes: 5 × 80 = 400. Step 2: Sum the first four scores: 79 + 83 + 75 + 77 = 162 + 152 = 314. Step 3: Subtract from 400: 400 - 314 = 86.',
    correctIndex: 3,
  },
  {
    id: 'num-028',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Clerk A can encode a batch of forms in 6 hours, while Clerk B can encode the same batch in 3 hours. Working together at their constant rates, how long will they take to finish one batch?',
    choices: ['2 hours', '2.5 hours', '3 hours', '4.5 hours'],
    explanation:
      'Step 1: Find each clerk’s hourly work rate: Clerk A = 1/6 batch/hour and Clerk B = 1/3 = 2/6 batch/hour. Step 2: Add their rates: 1/6 + 2/6 = 3/6 = 1/2 batch/hour. Step 3: Take the reciprocal to get time: 1 ÷ (1/2) = 2 hours.',
    correctIndex: 0,
  },
  {
    id: 'num-029',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A municipal library had 1,200 books last year and now has 1,500 books. What is the percentage increase in its collection?',
    choices: ['20%', '22%', '25%', '30%'],
    explanation:
      'Step 1: Compute the increase: 1,500 - 1,200 = 300 books. Step 2: Divide by the original number of books: 300 ÷ 1,200 = 0.25. Step 3: Convert to percent: 0.25 × 100% = 25%.',
    correctIndex: 2,
  },
  {
    id: 'num-030',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Maria is currently 3 times as old as her son. In 12 years, she will be twice as old as her son. How old is her son right now?',
    choices: ['10 years old', '12 years old', '14 years old', '16 years old'],
    explanation:
      'Step 1: Let the son’s current age be x, so Maria’s current age is 3x. Step 2: Write the equation for 12 years from now: 3x + 12 = 2(x + 12). Step 3: Simplify: 3x + 12 = 2x + 24, so x = 12 years old. (Check: now 12 and 36; in 12 years, 24 and 48, and 48 = 2 × 24.)',
    correctIndex: 1,
  },
  {
    id: 'num-031',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Bond paper costs ₱240 per ream when bought individually, or ₱2,160 for a box of 10 reams. How much is saved per ream by purchasing a full box?',
    choices: ['₱18', '₱20', '₱24', '₱26'],
    explanation:
      'Step 1: Find the unit price inside the box: ₱2,160 ÷ 10 = ₱216 per ream. Step 2: Subtract from the individual price: ₱240 - ₱216 = ₱24 saved per ream.',
    correctIndex: 2,
  },
  {
    id: 'num-032',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'If 5 identical photocopy machines produce 3,000 copies in 10 minutes, how many copies can 8 of those machines produce in 10 minutes?',
    choices: ['4,200', '4,500', '4,600', '4,800'],
    explanation:
      'Step 1: Find the output per machine in 10 minutes: 3,000 ÷ 5 = 600 copies per machine. Step 2: Multiply by 8 machines: 8 × 600 = 4,800 copies.',
    correctIndex: 3,
  },
  {
    id: 'num-033',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'After a 15% increase, an office’s monthly internet bill became ₱2,760. What was the monthly bill before the increase?',
    choices: ['₱2,400', '₱2,450', '₱2,500', '₱2,520'],
    explanation:
      'Step 1: Let the original bill be x. After a 15% increase, the new bill is 115% of x, so 1.15x = ₱2,760. Step 2: Solve for x: x = 2,760 ÷ 1.15 = ₱2,400. (Check: ₱2,400 × 0.15 = ₱360; ₱2,400 + ₱360 = ₱2,760.)',
    correctIndex: 0,
  },
  {
    id: 'num-034',
    level: 'subpro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'An aide buys 6 folders at ₱18 each and 4 pens at ₱25 each, paying with a ₱500 bill. How much change should be received?',
    choices: ['₱282', '₱292', '₱298', '₱302'],
    explanation:
      'Step 1: Compute cost of folders: 6 × ₱18 = ₱108. Step 2: Compute cost of pens: 4 × ₱25 = ₱100. Step 3: Total cost: ₱108 + ₱100 = ₱208. Step 4: Subtract from ₱500: ₱500 - ₱208 = ₱292.',
    correctIndex: 1,
  },
  {
    id: 'num-035',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'The sum of three consecutive even integers is 90. What is the largest of the three integers?',
    choices: ['28', '30', '32', '34'],
    explanation:
      'Step 1: Represent the three consecutive even integers as x, x + 2, and x + 4. Step 2: Set up the sum: x + (x + 2) + (x + 4) = 90 → 3x + 6 = 90 → 3x = 84 → x = 28. Step 3: The integers are 28, 30, and 32, so the largest is 32.',
    correctIndex: 2,
  },
  {
    id: 'num-036',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A rectangular community garden measures 18 meters long and 12 meters wide. If fencing costs ₱150 per meter, how much will it cost to fence all four sides?',
    choices: ['₱4,500', '₱7,200', '₱8,400', '₱9,000'],
    explanation:
      'Step 1: Find the perimeter: P = 2 × (length + width) = 2 × (18 + 12) = 2 × 30 = 60 meters. Step 2: Multiply by the cost per meter: 60 × ₱150 = ₱9,000.',
    correctIndex: 3,
  },
  {
    id: 'num-037',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A laboratory mixes 2 liters of a 10% saline solution with 3 liters of a 20% saline solution. What is the concentration of the resulting 5-liter mixture?',
    choices: ['16%', '17%', '18%', '19%'],
    explanation:
      'Step 1: Compute salt in the first solution: 2 × 0.10 = 0.2 L. Step 2: Compute salt in the second solution: 3 × 0.20 = 0.6 L. Step 3: Add total salt: 0.2 + 0.6 = 0.8 L in 2 + 3 = 5 L total. Step 4: Concentration = (0.8 ÷ 5) × 100% = 0.16 × 100% = 16%.',
    correctIndex: 0,
  },
  {
    id: 'num-038',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'An employee earns ₱120 per hour for the first 40 hours in a week and 1.25 times that rate for overtime hours. What is the gross pay for a 46-hour week?',
    choices: ['₱5,520', '₱5,700', '₱5,820', '₱5,900'],
    explanation:
      'Step 1: Regular pay for 40 hours: 40 × ₱120 = ₱4,800. Step 2: Overtime hours: 46 - 40 = 6 hours. Overtime hourly rate: ₱120 × 1.25 = ₱150. Step 3: Overtime pay: 6 × ₱150 = ₱900. Step 4: Total gross pay: ₱4,800 + ₱900 = ₱5,700.',
    correctIndex: 1,
  },
  {
    id: 'num-039',
    level: 'subpro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A records team archived 3/8 of its files on Monday and 1/4 of the total files on Tuesday. What fraction of the files remains unarchived?',
    choices: ['1/4', '1/3', '3/8', '5/8'],
    explanation:
      'Step 1: Rewrite 1/4 with denominator 8: 1/4 = 2/8. Step 2: Add the archived fractions: 3/8 + 2/8 = 5/8. Step 3: Subtract from 1 whole (8/8): 8/8 - 5/8 = 3/8 remaining.',
    correctIndex: 2,
  },
  {
    id: 'num-040',
    level: 'pro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Two delivery trucks leave the same depot at the same time in opposite directions. Truck A travels at 50 km/h and Truck B at 70 km/h. After how many hours will they be 420 km apart?',
    choices: ['2.5 hours', '3 hours', '3.25 hours', '3.5 hours'],
    explanation:
      'Step 1: Because they move in opposite directions, add their speeds to find the separation rate: 50 + 70 = 120 km/h. Step 2: Divide total distance by separation rate: 420 ÷ 120 = 3.5 hours. (Check: 50 × 3.5 = 175 km and 70 × 3.5 = 245 km; 175 + 245 = 420 km.)',
    correctIndex: 3,
  },
  {
    id: 'num-041',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A seminar sold 100 tickets in total. Regular tickets cost ₱150 and student tickets cost ₱100. If total ticket sales reached ₱13,500, how many student tickets were sold?',
    choices: ['30', '35', '40', '45'],
    explanation:
      'Step 1: Let s be the number of student tickets, so regular tickets = 100 - s. Step 2: Write the revenue equation: 150(100 - s) + 100s = 13,500. Step 3: Expand and solve: 15,000 - 150s + 100s = 13,500 → 15,000 - 50s = 13,500 → 50s = 1,500 → s = 30. (Check: 30 × ₱100 + 70 × ₱150 = ₱3,000 + ₱10,500 = ₱13,500.)',
    correctIndex: 0,
  },
  {
    id: 'num-042',
    level: 'subpro',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A rectangular hallway measuring 6 meters by 4 meters is to be tiled completely with square tiles that are 0.5 meter on each side. How many tiles are needed?',
    choices: ['84', '96', '104', '120'],
    explanation:
      'Step 1: Compute hallway area: 6 × 4 = 24 m². Step 2: Compute the area of one square tile: 0.5 × 0.5 = 0.25 m². Step 3: Divide hallway area by tile area: 24 ÷ 0.25 = 96 tiles. (Check: 12 tiles along 6 m × 8 tiles along 4 m = 96 tiles.)',
    correctIndex: 1,
  },
  {
    id: 'ana-002',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'STANZA : POEM :: CHAPTER : ___',
    choices: ['Library', 'Novel', 'Index', 'Glossary'],
    explanation:
      'Step 1: Define the relation: a STANZA is a structural subdivision of a POEM (part → whole). Step 2: Apply the same rule: a CHAPTER is a structural subdivision of a ___. Step 3: Only "Novel" is the whole literary work divided into chapters ("Library" holds books; "Index" and "Glossary" are reference sections).',
    correctIndex: 1,
  },
  {
    id: 'ana-003',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'GAVEL : JUDGE :: TROWEL : ___',
    choices: ['Mason', 'Tailor', 'Pilot', 'Pianist'],
    explanation:
      'Step 1: Define the relation: a GAVEL is a signature hand tool used by a JUDGE (tool → user). Step 2: Apply the same rule: a TROWEL is a hand tool used to spread mortar or soil by a ___. Step 3: Among the choices, a "Mason" uses a trowel.',
    correctIndex: 0,
  },
  {
    id: 'ana-004',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'EPHEMERAL : PERMANENT :: OPAQUE : ___',
    choices: ['Dense', 'Muted', 'Transparent', 'Rigid'],
    explanation:
      'Step 1: Define the relation: EPHEMERAL (short-lived) is the opposite of PERMANENT (lasting) (antonyms). Step 2: Apply the same rule: OPAQUE (blocking light completely) is the opposite of ___. Step 3: "Transparent" (allowing light to pass through clearly) is the exact antonym.',
    correctIndex: 2,
  },
  {
    id: 'ana-005',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'WARM : SCORCHING :: CHILLY : ___',
    choices: ['Mild', 'Breezy', 'Damp', 'Frigid'],
    explanation:
      'Step 1: Define the relation: SCORCHING is an extreme degree of WARM (moderate → intense). Step 2: Apply the same intensity step: an extreme degree of CHILLY is ___. Step 3: "Frigid" means intensely cold, matching the degree jump ("Mild" decreases intensity; "Breezy" and "Damp" change category).',
    correctIndex: 3,
  },
  {
    id: 'ana-006',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'CURATOR : MUSEUM :: ASTRONOMER : ___',
    choices: ['Observatory', 'Greenhouse', 'Aquarium', 'Quarry'],
    explanation:
      'Step 1: Define the relation: a CURATOR works in and manages collections at a MUSEUM (profession → workplace). Step 2: Apply the same rule: an ASTRONOMER conducts observations at an ___. Step 3: "Observatory" is the matching workplace.',
    correctIndex: 0,
  },
  {
    id: 'ana-007',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'DROUGHT : FAMINE :: NEGLIGENCE : ___',
    choices: ['Discipline', 'Accident', 'Caution', 'Procedure'],
    explanation:
      'Step 1: Define the relation: a DROUGHT can directly lead to a FAMINE (cause → adverse effect). Step 2: Apply the same rule: NEGLIGENCE (failure to take proper care) can directly lead to an ___. Step 3: "Accident" is the direct negative consequence.',
    correctIndex: 1,
  },
  {
    id: 'ana-008',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'CANDID : FRANK :: PRUDENT : ___',
    choices: ['Reckless', 'Abrupt', 'Cautious', 'Boastful'],
    explanation:
      'Step 1: Define the relation: CANDID and FRANK are close synonyms meaning open and honest. Step 2: Apply the same rule: find a close synonym for PRUDENT (exercising good judgment). Step 3: "Cautious" matches closely ("Reckless" is an antonym).',
    correctIndex: 2,
  },
  {
    id: 'ana-009',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'SEISMOLOGY : EARTHQUAKES :: ENTOMOLOGY : ___',
    choices: ['Fossils', 'Birds', 'Fungi', 'Insects'],
    explanation:
      'Step 1: Define the relation: SEISMOLOGY is the scientific study of EARTHQUAKES (discipline → subject studied). Step 2: Recall the Greek root "entomon" (insect), so ENTOMOLOGY is the scientific study of ___. Step 3: "Insects" matches (fossils = paleontology, birds = ornithology, fungi = mycology).',
    correctIndex: 3,
  },
  {
    id: 'ana-010',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'BAROMETER : PRESSURE :: ANEMOMETER : ___',
    choices: ['Wind speed', 'Temperature', 'Humidity', 'Elevation'],
    explanation:
      'Step 1: Define the relation: a BAROMETER measures atmospheric PRESSURE (instrument → quantity measured). Step 2: Apply the same rule: an ANEMOMETER measures ___. Step 3: "Wind speed" is correct (temperature = thermometer, humidity = hygrometer, elevation = altimeter).',
    correctIndex: 0,
  },
  {
    id: 'ana-011',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'FLOCK : BIRDS :: POD : ___',
    choices: ['Lions', 'Whales', 'Wolves', 'Bees'],
    explanation:
      'Step 1: Define the relation: a FLOCK is the collective noun for a group of BIRDS (group term → animal). Step 2: Apply the same rule: a POD is the collective noun for a group of ___. Step 3: "Whales" matches (lions = pride, wolves = pack, bees = swarm).',
    correctIndex: 1,
  },
  {
    id: 'ana-012',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'ARCHITECT : BLUEPRINT :: COMPOSER : ___',
    choices: ['Stage', 'Baton', 'Score', 'Ticket'],
    explanation:
      'Step 1: Define the relation: an ARCHITECT drafts a BLUEPRINT representing the planned design (creator → written plan/notation). Step 2: Apply the same rule: a COMPOSER writes a musical ___. Step 3: "Score" is the written notation of a musical composition.',
    correctIndex: 2,
  },
  {
    id: 'ana-013',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'CURTAIL : DURATION :: DILUTE : ___',
    choices: ['Volume', 'Container', 'Temperature', 'Concentration'],
    explanation:
      'Step 1: Define the relation: to CURTAIL means to reduce a thing’s DURATION (verb of reduction → attribute reduced). Step 2: Apply the same rule: to DILUTE a liquid means to reduce its ___. Step 3: Diluting lowers "Concentration" (while actually increasing total volume).',
    correctIndex: 3,
  },
  {
    id: 'ana-014',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'SILO : GRAIN :: RESERVOIR : ___',
    choices: ['Water', 'Timber', 'Coal', 'Cloth'],
    explanation:
      'Step 1: Define the relation: a SILO is a storage structure built to hold GRAIN (storage facility → stored commodity). Step 2: Apply the same rule: a RESERVOIR is a storage basin built to hold ___. Step 3: "Water" is the exact match.',
    correctIndex: 0,
  },
  {
    id: 'ana-015',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'AMPERE : ELECTRIC CURRENT :: DECIBEL : ___',
    choices: ['Light flux', 'Sound intensity', 'Magnetic force', 'Mass density'],
    explanation:
      'Step 1: Define the relation: AMPERE is the measurement unit for ELECTRIC CURRENT (unit → physical quantity). Step 2: Apply the same rule: DECIBEL is the measurement unit for ___. Step 3: "Sound intensity" is correct (light flux = lumen, magnetic force/field = tesla).',
    correctIndex: 1,
  },
  {
    id: 'ana-016',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'FLOUR : BREAD :: GRAPE : ___',
    choices: ['Orchard', 'Barrel', 'Wine', 'Seed'],
    explanation:
      'Step 1: Define the relation: FLOUR is a primary raw ingredient processed into BREAD (ingredient → finished product). Step 2: Apply the same rule: GRAPE is the primary ingredient fermented into ___. Step 3: "Wine" is the finished product.',
    correctIndex: 2,
  },
  {
    id: 'ana-017',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'DIPLOMAT : TACT :: ARBITRATOR : ___',
    choices: ['Favoritism', 'Secrecy', 'Haste', 'Impartiality'],
    explanation:
      'Step 1: Define the relation: TACT is the essential defining virtue expected of a DIPLOMAT (role → essential trait). Step 2: Apply the same rule: the essential virtue expected of an ARBITRATOR resolving disputes is ___. Step 3: "Impartiality" (neutral fairness) is required ("Favoritism" is its opposite).',
    correctIndex: 3,
  },
  {
    id: 'ana-018',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'DROUGHT : RAIN :: FAMINE : ___',
    choices: ['Food', 'Shelter', 'Fuel', 'Clothing'],
    explanation:
      'Step 1: Define the relation: a DROUGHT is defined by a severe shortage of RAIN (condition of scarcity → thing lacking). Step 2: Apply the same rule: a FAMINE is defined by a severe shortage of ___. Step 3: "Food" is the exact match.',
    correctIndex: 0,
  },
  {
    id: 'ana-019',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'HYPOTHESIS : EXPERIMENT :: DRAFT : ___',
    choices: ['Title', 'Revision', 'Margin', 'Cover'],
    explanation:
      'Step 1: Define the relation: a HYPOTHESIS is an initial proposal tested and refined through an EXPERIMENT (initial version → refinement process). Step 2: Apply the same rule: a DRAFT is an initial piece of writing refined through ___. Step 3: "Revision" is the corresponding process.',
    correctIndex: 1,
  },
  {
    id: 'ana-020',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'SCABBARD : SWORD :: HOLSTER : ___',
    choices: ['Helmet', 'Shield', 'Pistol', 'Saddle'],
    explanation:
      'Step 1: Define the relation: a SCABBARD is the fitted sheath designed to carry and protect a SWORD (sheath/case → weapon held). Step 2: Apply the same rule: a HOLSTER is the fitted case designed to hold a ___. Step 3: "Pistol" matches.',
    correctIndex: 2,
  },
  {
    id: 'ana-021',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Word Analogy',
    question: 'AUDITOR : LEDGER :: EDITOR : ___',
    choices: ['Printing press', 'Bookshelf', 'Typeface', 'Manuscript'],
    explanation:
      'Step 1: Define the relation: an AUDITOR systematically reviews and verifies a LEDGER (reviewer → document examined). Step 2: Apply the same rule: an EDITOR systematically reviews and refines a ___. Step 3: "Manuscript" is the written document reviewed.',
    correctIndex: 3,
  },
  {
    id: 'cle-002',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing the following names in standard alphabetical order, which name should be placed FIRST?',
    choices: ['Reyes, Marco', 'Reyes, Mario', 'Reyes, Mateo', 'Reyes, Miguel'],
    explanation:
      'Step 1: All surnames (Unit 1) are identical ("Reyes"), so compare given names (Unit 2) letter by letter. Step 2: Compare the 2nd letter: "a" (Marco, Mario, Mateo) comes before "i" (Miguel). Step 3: Compare the 3rd and 4th letters among the "Ma-" names: "r-c" (Marco) < "r-i" (Mario) < "t" (Mateo). Order: (1) Reyes, Marco, (2) Reyes, Mario, (3) Reyes, Mateo, (4) Reyes, Miguel.',
    correctIndex: 0,
  },
  {
    id: 'cle-003',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Applying the "nothing before something" rule in standard unit-by-unit filing, which name should be placed SECOND?',
    choices: ['Bautista, Ana', 'Bautista, Ana Marie', 'Bautista, Anabel', 'Bautista, Analyn'],
    explanation:
      'Step 1: All surnames (Unit 1) are "Bautista". Compare Unit 2: "Ana" (nothing follows) precedes "Anabel" and "Analyn" ("b" < "l"). Step 2: Between the two records whose Unit 2 is "Ana", compare Unit 3: no middle name (nothing) precedes "Marie". Step 3: Sorted order: (1) Bautista, Ana, (2) Bautista, Ana Marie, (3) Bautista, Anabel, (4) Bautista, Analyn. So Bautista, Ana Marie is second.',
    correctIndex: 1,
  },
  {
    id: 'cle-004',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'In standard alphabetical filing order (nothing before something), which name should be placed THIRD?',
    choices: ['Garcia, Luis', 'Garcia, Luis A.', 'Garcia, Luis B.', 'Garcia, Luis Ben'],
    explanation:
      'Step 1: Units 1 ("Garcia") and 2 ("Luis") are identical for all four names. Step 2: Compare Unit 3: no initial (nothing) comes 1st, "A" comes 2nd, "B" (nothing after B) comes 3rd, and "Ben" comes 4th. Step 3: Order: (1) Garcia, Luis, (2) Garcia, Luis A., (3) Garcia, Luis B., (4) Garcia, Luis Ben. Thus, Garcia, Luis B. is third.',
    correctIndex: 2,
  },
  {
    id: 'cle-005',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing business names alphabetically (disregarding leading articles such as "The"), which name should be placed FIRST?',
    choices: ['Makati Print Hub', 'Manila Paper Co.', 'The Metro Press', 'The Cebu Ink Shop'],
    explanation:
      'Step 1: Disregard the initial article "The" and index by the first key word: (a) "Makati Print Hub" → Makati, (b) "Manila Paper Co." → Manila, (c) "The Metro Press" → Metro, (d) "The Cebu Ink Shop" → Cebu. Step 2: Sort alphabetically: (1) Cebu, (2) Makati, (3) Manila, (4) Metro. Step 3: Therefore, The Cebu Ink Shop is placed first.',
    correctIndex: 3,
  },
  {
    id: 'cle-006',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Ignoring spaces inside compound surname prefixes (treating each surname as one indexing unit), which name should be placed THIRD?',
    choices: ['De Leon, Rosa', 'De la Cruz, Rosa', 'Del Rosario, Rosa', 'Dela Vega, Rosa'],
    explanation:
      'Step 1: Collapse each surname prefix into a single indexing unit: "deleon", "delacruz", "delrosario", "delavega". Step 2: Compare letter by letter starting at letter 4 (after "del"): "ac" (De la Cruz) < "av" (Dela Vega) < "e" (De Leon) < "r" (Del Rosario). Step 3: Order: (1) De la Cruz, Rosa, (2) Dela Vega, Rosa, (3) De Leon, Rosa, (4) Del Rosario, Rosa. Thus, De Leon, Rosa is third.',
    correctIndex: 0,
  },
  {
    id: 'cle-007',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Disregarding personal titles (Dr., Atty., Engr., Prof.) during indexing, which name should be filed FIRST?',
    choices: ['Atty. Bea Navarro', 'Engr. Diego Lim', 'Dr. Carlos Mendoza', 'Prof. Ana Villanueva'],
    explanation:
      'Step 1: Drop all courtesy/professional titles and reverse to Surname, Given Name: Navarro, Bea; Lim, Diego; Mendoza, Carlos; Villanueva, Ana. Step 2: Sort by surname (Unit 1): (1) Lim, (2) Mendoza, (3) Navarro, (4) Villanueva. Step 3: Therefore, Engr. Diego Lim is filed first.',
    correctIndex: 1,
  },
  {
    id: 'cle-008',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Treating hyphens as ignored punctuation so hyphenated surnames form a single indexing unit, which name should be placed SECOND?',
    choices: ['Ramos, Elena', 'Ramoso, Elena', 'Ramos-Cruz, Elena', 'Ramos-Dizon, Elena'],
    explanation:
      'Step 1: Convert each surname (Unit 1) into a continuous indexing string: "ramos", "ramoso", "ramoscruz", "ramosdizon". Step 2: Compare after the shared prefix "ramos": nothing (Ramos) < "c" (Ramos-Cruz) < "d" (Ramos-Dizon) < "o" (Ramoso). Step 3: Order: (1) Ramos, Elena, (2) Ramos-Cruz, Elena, (3) Ramos-Dizon, Elena, (4) Ramoso, Elena. So Ramos-Cruz, Elena is second.',
    correctIndex: 2,
  },
  {
    id: 'cle-009',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing the following names in standard alphabetical order, which name should be placed FOURTH (last)?',
    choices: ['Torres, Ramon', 'Torres, Ramon, Jr.', 'Torres, Ramon, Sr.', 'Torres, Ramona'],
    explanation:
      'Step 1: All surnames (Unit 1) are "Torres". Compare Unit 2 letter by letter: "Ramon" (5 letters) precedes "Ramona" (6 letters) by the nothing-before-something rule. Step 2: Among the three "Ramon" entries, compare suffixes (Unit 3): no suffix (nothing) < "Jr" < "Sr". Step 3: Order: (1) Torres, Ramon, (2) Torres, Ramon, Jr., (3) Torres, Ramon, Sr., (4) Torres, Ramona. Thus, Torres, Ramona is fourth.',
    correctIndex: 3,
  },
  {
    id: 'cle-010',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Under standard filing rules where numeric characters precede alphabetic characters in ascending numerical order, which business name should be filed FIRST?',
    choices: ['7-Eleven Store', '24-Hour Copy Center', 'Ace Stationery', 'Alpha Office Supply'],
    explanation:
      'Step 1: Separate numeric starting units from alphabetic starting units: numbers (7, 24) come before letters (Ace, Alpha). Step 2: Order numeric units in ascending numerical value: 7 < 24. Step 3: Full order: (1) 7-Eleven Store, (2) 24-Hour Copy Center, (3) Ace Stationery, (4) Alpha Office Supply. So 7-Eleven Store is first.',
    correctIndex: 0,
  },
  {
    id: 'cle-011',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Applying unit-by-unit filing rules (single letters precede longer words starting with the same letter), which name should be filed FIRST?',
    choices: ['ABS Publishing', 'A B S Trading', 'Abacus Books', 'Abbott Supplies'],
    explanation:
      'Step 1: Identify Unit 1 for each name: "ABS" (3 letters), "A" (1 letter, separated by spaces), "Abacus" (6 letters), "Abbott" (6 letters). Step 2: Sort Unit 1 letter by letter: "A" (nothing after A) < "Abacus" ("aba") < "Abbott" ("abb") < "ABS" ("abs"). Step 3: Therefore, A B S Trading is filed first.',
    correctIndex: 1,
  },
  {
    id: 'cle-012',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When four branches share the exact same business name, file them alphabetically by city. Which branch should be placed THIRD?',
    choices: [
      'Lumen Clinic — Baguio City',
      'Lumen Clinic — Cebu City',
      'Lumen Clinic — Davao City',
      'Lumen Clinic — Iloilo City',
    ],
    explanation:
      'Step 1: Because "Lumen Clinic" is identical across all records, use the city name as the tie-breaker. Step 2: Compare initial letters of each city: B (Baguio) < C (Cebu) < D (Davao) < I (Iloilo). Step 3: Order: (1) Baguio City, (2) Cebu City, (3) Davao City, (4) Iloilo City. Thus, Lumen Clinic — Davao City is third.',
    correctIndex: 2,
  },
  {
    id: 'cle-013',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Disregarding apostrophes inside surnames when filing alphabetically, which name should be placed FOURTH (last)?',
    choices: ["O'Brien, Paul", 'Ocampo, Paul', 'Ochoa, Paul', "O'Connor, Paul"],
    explanation:
      'Step 1: Remove apostrophes to form continuous Unit 1 strings: "obrien", "ocampo", "ochoa", "oconnor". Step 2: Compare letter by letter: "ob-" (O\'Brien) < "oc-" (Ocampo, Ochoa, O\'Connor). Step 3: Compare the 3rd letter among the "oc-" surnames: "a" (Ocampo) < "h" (Ochoa) < "o" (O\'Connor). Order: (1) O\'Brien, (2) Ocampo, (3) Ochoa, (4) O\'Connor. So O\'Connor, Paul is fourth.',
    correctIndex: 3,
  },
  {
    id: 'cle-014',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When indexing "Mac" and "Mc" surnames strictly letter by letter as spelled, which name should be placed FIRST?',
    choices: ['MacArthur, Ian', 'Maceda, Ian', 'McBride, Ian', 'McDonald, Ian'],
    explanation:
      'Step 1: Do not expand "Mc" to "Mac"; compare Unit 1 strictly as spelled. Step 2: Compare the 2nd letter: "a" (MacArthur, Maceda) comes before "c" (McBride, McDonald). Step 3: Compare the 4th letter of the "Mac-" names: "A" (MacArthur) comes before "e" (Maceda). Full order: (1) MacArthur, Ian, (2) Maceda, Ian, (3) McBride, Ian, (4) McDonald, Ian.',
    correctIndex: 0,
  },
  {
    id: 'cle-015',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Filing abbreviations strictly letter by letter as written (without spelling out "St."), which name should be placed SECOND?',
    choices: ['Saint Claire Academy', 'Salazar Drugstore', 'Santos Pharmacy', 'St. Luke Hospital'],
    explanation:
      'Step 1: Extract Unit 1 as written (ignoring the period): "saint", "salazar", "santos", "st". Step 2: Compare the 2nd letter: "a" (Saint, Salazar, Santos) precedes "t" (St.). Step 3: Compare the 3rd letter of the "Sa-" names: "i" (Saint) < "l" (Salazar) < "n" (Santos). Order: (1) Saint Claire Academy, (2) Salazar Drugstore, (3) Santos Pharmacy, (4) St. Luke Hospital.',
    correctIndex: 1,
  },
  {
    id: 'cle-016',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing the following names in standard alphabetical order, which name should be placed THIRD?',
    choices: ['Lopez, Catherine', 'Lopez, Katherine', 'Lopez, Kathryn', 'Lopez, Katrina'],
    explanation:
      'Step 1: All surnames (Unit 1) are "Lopez". Compare Unit 2: "Catherine" ("C") comes 1st before all "K" names. Step 2: Compare the 4th letter among the "Kat-" names: "h" (Katherine, Kathryn) precedes "r" (Katrina). Step 3: Compare the 5th letter between "Katherine" and "Kathryn": "e" < "r". Order: (1) Catherine, (2) Katherine, (3) Kathryn, (4) Katrina. So Lopez, Kathryn is third.',
    correctIndex: 2,
  },
  {
    id: 'cle-017',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing the following business names in standard alphabetical order, which name should be placed FOURTH (last)?',
    choices: [
      'Banaag Print Shop',
      'Banahaw Water Refilling',
      'Banaue Travel Tours',
      'Banawe Auto Parts',
    ],
    explanation:
      'Step 1: All four first words share the 4-letter prefix "Bana-". Step 2: Compare the 5th letter of each name: "a" (Banaag) < "h" (Banahaw) < "u" (Banaue) < "w" (Banawe). Step 3: Full order: (1) Banaag Print Shop, (2) Banahaw Water Refilling, (3) Banaue Travel Tours, (4) Banawe Auto Parts. Thus, Banawe Auto Parts is fourth.',
    correctIndex: 3,
  },
  {
    id: 'cle-018',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'In standard alphabetical filing order (nothing before something), which name should be placed FIRST?',
    choices: ['Aquino, Jose', 'Aquino, Jose A.', 'Aquino, Jose P.', 'Aquino, Josefina'],
    explanation:
      'Step 1: All surnames (Unit 1) are "Aquino". Compare Unit 2: "Jose" (4 letters) precedes "Josefina" (8 letters). Step 2: Among the three "Jose" entries, compare Unit 3: no middle initial (nothing) < "A" < "P". Step 3: Order: (1) Aquino, Jose, (2) Aquino, Jose A., (3) Aquino, Jose P., (4) Aquino, Josefina. So Aquino, Jose is first.',
    correctIndex: 0,
  },
  {
    id: 'cle-019',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Using standard unit-by-unit alphabetical filing, which business name should be placed SECOND?',
    choices: [
      'North Bay Motors',
      'North Star Freight',
      'Northern Feeds',
      'Northgate Logistics',
    ],
    explanation:
      'Step 1: Compare Unit 1 for each business: "North" (5 letters) appears twice, followed by "Northern" ("e") and "Northgate" ("g"). Step 2: Break the tie between the two "North" names using Unit 2: "Bay" ("B") < "Star" ("S"). Step 3: Order: (1) North Bay Motors, (2) North Star Freight, (3) Northern Feeds, (4) Northgate Logistics. Thus, North Star Freight is second.',
    correctIndex: 1,
  },
  {
    id: 'cle-020',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'Ignoring hyphens inside surnames when filing alphabetically, which name should be placed THIRD?',
    choices: [
      'Soria, Gabriel',
      'Soriano, Gabriel',
      'Soriano-Vega, Gabriel',
      'Soriao, Gabriel',
    ],
    explanation:
      'Step 1: Form continuous Unit 1 strings: "soria", "soriano", "sorianovega", "soriao". Step 2: Compare after the shared 5-letter prefix "soria": nothing (Soria) < "n" (Soriano, Soriano-Vega) < "o" (Soriao). Step 3: Between "soriano" and "sorianovega", nothing precedes "vega". Order: (1) Soria, (2) Soriano, (3) Soriano-Vega, (4) Soriao. So Soriano-Vega, Gabriel is third.',
    correctIndex: 2,
  },
  {
    id: 'cle-021',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question:
      'When filing the following names in standard alphabetical order, which name should be placed FOURTH (last)?',
    choices: [
      'Villacorta, Paolo',
      'Villamor, Paolo',
      'Villanueva, Paolo',
      'Villareal, Paolo',
    ],
    explanation:
      'Step 1: All four surnames share the 5-letter prefix "Villa-". Step 2: Compare the 6th letter of each surname: "c" (Villacorta) < "m" (Villamor) < "n" (Villanueva) < "r" (Villareal). Step 3: Order: (1) Villacorta, (2) Villamor, (3) Villanueva, (4) Villareal. Therefore, Villareal, Paolo is fourth.',
    correctIndex: 3,
  },
  {
    id: 'ver-002',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The stack of signed vouchers awaiting verification ___ placed inside the locked cabinet before closing time.',
    choices: ['was', 'were', 'are', 'have been'],
    explanation:
      'Step 1: Strip the intervening phrase "of signed vouchers awaiting verification" to find the true subject: "stack" (singular). Step 2: Check the tense clue "before closing time" (past context). Step 3: Only "was" is both singular and past tense.',
    correctIndex: 0,
  },
  {
    id: 'ver-003',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Each of the municipal offices submitting quarterly reports ___ required to attach a certified summary sheet.',
    choices: ['are', 'is', 'were', 'have been'],
    explanation:
      'Step 1: Identify the grammatical subject: the indefinite pronoun "Each" (always singular, even when followed by a plural noun like "offices"). Step 2: Match a singular present-tense verb. Step 3: Only "is" agrees with "Each".',
    correctIndex: 1,
  },
  {
    id: 'ver-004',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The auditor recommended that the treasurer ___ the bank reconciliation statement immediately.',
    choices: ['submits', 'submitted', 'submit', 'submitting'],
    explanation:
      'Step 1: Recognize the mandative subjunctive triggered by "recommended that". Step 2: In a subjunctive "that"-clause expressing a recommendation, use the base (uninflected) verb form regardless of whether the subject ("the treasurer") is singular. Step 3: Therefore, "submit" is correct.',
    correctIndex: 2,
  },
  {
    id: 'ver-005',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Although the new online portal initially seemed ___, applicants quickly mastered it after a brief demonstration.',
    choices: ['effortless', 'familiar', 'straightforward', 'daunting'],
    explanation:
      'Step 1: Spot the contrast signal "Although". Step 2: The second clause states that applicants "quickly mastered it", so the blank must mean intimidating or seemingly difficult. Step 3: "Effortless", "familiar", and "straightforward" agree rather than contrast; only "daunting" fits.',
    correctIndex: 3,
  },
  {
    id: 'ver-006',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The committee selected the candidate ___ the panel judged most qualified for the policy analyst post.',
    choices: ['whom', 'who', 'whose', 'which'],
    explanation:
      'Step 1: Isolate the subordinate clause: "the panel judged [___] most qualified". Step 2: Test subject vs. object case: "the panel judged him/her" (object position, not subject). Step 3: Use the objective relative pronoun "whom" for a person ("whose" shows possession; "which" refers to things).',
    correctIndex: 0,
  },
  {
    id: 'ver-007',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'If the unit had backed up its ledger earlier, the system outage ___ no permanent loss of records.',
    choices: ['will cause', 'would have caused', 'would cause', 'had caused'],
    explanation:
      'Step 1: Identify the conditional structure: the "if"-clause uses past perfect ("had backed up"), signaling a third conditional (unreal past event). Step 2: The result clause must follow the pattern "would have + past participle". Step 3: "would have caused" is the only matching form.',
    correctIndex: 1,
  },
  {
    id: 'ver-008',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The number of applicants taking the computerized examination ___ steadily over the past three years.',
    choices: ['have risen', 'are rising', 'has risen', 'were rising'],
    explanation:
      'Step 1: Apply the rule distinguishing "the number of" (singular) from "a number of" (plural). Here the subject is "The number" (singular). Step 2: Match the time clue "over the past three years" (present perfect tense). Step 3: "has risen" is both singular and present perfect.',
    correctIndex: 2,
  },
  {
    id: 'ver-009',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Heavy monsoon rains flooded several access roads; ___, the barangay health team delivered the vaccines on schedule.',
    choices: ['consequently', 'therefore', 'likewise', 'nevertheless'],
    explanation:
      'Step 1: Compare the two clauses: severe flooding (obstacle) vs. delivering vaccines on schedule (successful outcome). Step 2: Choose a transition that signals contrast/despite that. Step 3: "Consequently" and "therefore" show cause-and-effect, and "likewise" shows similarity; only "nevertheless" expresses contrast.',
    correctIndex: 3,
  },
  {
    id: 'ver-010',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'All accredited suppliers must strictly comply ___ the technical specifications listed in the bidding documents.',
    choices: ['with', 'to', 'for', 'on'],
    explanation:
      'Step 1: Identify the target verb: "comply". Step 2: Recall the standard English prepositional idiom: one complies "with" rules, laws, or specifications (whereas one adheres "to" them). Step 3: Therefore, "with" is correct.',
    correctIndex: 0,
  },
  {
    id: 'ver-011',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'To preserve public trust, every hearing officer must remain ___ and base rulings solely on verified evidence.',
    choices: ['partisan', 'impartial', 'arbitrary', 'hesitant'],
    explanation:
      'Step 1: Use the context clue "base rulings solely on verified evidence" (fair, unbiased). Step 2: Eliminate "partisan" (biased), "arbitrary" (random/unfair), and "hesitant" (unsure). Step 3: "Impartial" means unbiased and objective.',
    correctIndex: 1,
  },
  {
    id: 'ver-012',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'By the time the regional director arrived for the inspection, the staff ___ all archived folders chronologically.',
    choices: ['arrange', 'have arranged', 'had arranged', 'are arranging'],
    explanation:
      'Step 1: Establish the timeline of two past events: (a) the staff arranged the folders, and (b) the director arrived ("arrived", simple past). Step 2: The earlier completed action takes the past perfect tense ("had + past participle"). Step 3: Only "had arranged" is past perfect.',
    correctIndex: 2,
  },
  {
    id: 'ver-013',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The revised handbook aims not only to clarify filing procedures ___ to shorten client waiting times.',
    choices: ['and also', 'or else', 'nor yet', 'but also'],
    explanation:
      'Step 1: Identify the correlative conjunction started by "not only". Step 2: The standard correlative pair is "not only ... but also", linking two parallel infinitive phrases ("to clarify..." and "to shorten..."). Step 3: "but also" completes the pair accurately.',
    correctIndex: 3,
  },
  {
    id: 'ver-014',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The project coordinator, along with four field engineers, ___ scheduled to inspect the bridge site tomorrow.',
    choices: ['is', 'are', 'were', 'have been'],
    explanation:
      'Step 1: Phrases introduced by "along with", "together with", or "as well as" do not make a singular subject plural. Step 2: The true subject is "The project coordinator" (singular), with future-planned time cue "tomorrow". Step 3: Use the singular present verb "is".',
    correctIndex: 0,
  },
  {
    id: 'ver-015',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The amended zoning ordinance will directly ___ commercial permits issued near the coastal buffer zone.',
    choices: ['effect', 'affect', 'affliction', 'effective'],
    explanation:
      'Step 1: After the modal verb "will directly", the blank requires a base verb meaning "to influence or have an impact on". Step 2: Distinguish "affect" (verb: to influence) from "effect" (usually a noun meaning result; as a verb it means to bring about/implement). Step 3: "affect" fits the meaning and grammar.',
    correctIndex: 1,
  },
  {
    id: 'ver-016',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Because the agenda was packed with urgent resolutions, the chairperson asked each speaker to deliver a ___ summary.',
    choices: ['verbose', 'lengthy', 'concise', 'repetitive'],
    explanation:
      'Step 1: Identify the cause-and-effect clue: "packed with urgent resolutions" means time is limited. Step 2: Speakers therefore need to keep summaries brief and clear. Step 3: "Verbose", "lengthy", and "repetitive" all mean overly wordy; only "concise" means brief yet clear.',
    correctIndex: 2,
  },
  {
    id: 'ver-017',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The agency updated ___ citizen’s charter so that frontline service steps are easier to follow.',
    choices: ["it's", 'their', 'our', 'its'],
    explanation:
      'Step 1: Match the antecedent "The agency" (singular third-person entity) to a possessive determiner. Step 2: Eliminate "it\'s" (contraction of "it is"), "their" (plural), and "our" (first-person plural). Step 3: "its" (no apostrophe) is the correct singular possessive form.',
    correctIndex: 3,
  },
  {
    id: 'ver-018',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'After working at the frontline help desk for five years, she is accustomed to ___ inquiries calmly.',
    choices: ['handling', 'handle', 'handled', 'handles'],
    explanation:
      'Step 1: Check the expression "be accustomed to". Here "to" acts as a preposition rather than part of an infinitive. Step 2: Prepositions must be followed by a noun or a gerund (verb + -ing). Step 3: "handling" is the only gerund form.',
    correctIndex: 0,
  },
  {
    id: 'ver-019',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'The computerized exam interface is slightly different ___ the traditional pen-and-paper test layout.',
    choices: ['than', 'from', 'with', 'over'],
    explanation:
      'Step 1: Identify the adjective of comparison: "different". Step 2: In standard formal English usage tested on civil service exams, items are compared as "different from" another item. Step 3: "from" is the correct preposition.',
    correctIndex: 1,
  },
  {
    id: 'ver-020',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Because the procurement request lacked the required cost estimate, the finance division had to ___ approval pending completion.',
    choices: ['accelerate', 'endorse', 'defer', 'expedite'],
    explanation:
      'Step 1: Analyze the cause-and-effect clue: the request "lacked the required cost estimate" ("pending completion"). Step 2: An incomplete request cannot be approved immediately, so approval must be postponed. Step 3: "Accelerate", "endorse", and "expedite" move it forward; only "defer" means postpone.',
    correctIndex: 2,
  },
  {
    id: 'ver-021',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Sentence Completion',
    question:
      'Approximately two-thirds of the submitted applications currently ___ complete documentation for final review.',
    choices: ['meets', 'has met', 'was meeting', 'contain'],
    explanation:
      'Step 1: Apply the fraction agreement rule: when a fraction ("two-thirds") modifies a countable plural noun ("applications"), the verb takes the plural form. Step 2: Eliminate singular verbs: "meets", "has met", and "was meeting" are all singular. Step 3: Only "contain" is plural and fits the present time cue "currently".',
    correctIndex: 3,
  },
  {
    id: 'gen-022',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which provision of the 1987 Philippine Constitution mandates that "The State shall protect and advance the right of the people to a balanced and healthful ecology in accord with the rhythm and harmony of nature"?',
    choices: [
      'Article II, Section 16',
      'Article III, Section 12',
      'Article XII, Section 2',
      'Article XIV, Section 1',
    ],
    explanation:
      'Step 1: Distinguish the constitutional articles: Article II contains the Declaration of Principles and State Policies, Article III is the Bill of Rights, Article XII covers National Economy and Patrimony, and Article XIV covers Education. Step 2: The right to a balanced and healthful ecology is a State Policy anchored in Article II, Section 16.',
    correctIndex: 0,
  },
  {
    id: 'gen-023',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which Philippine law is officially titled the "Ecological Solid Waste Management Act of 2000"?',
    choices: ['R.A. 8749', 'R.A. 9003', 'R.A. 9275', 'R.A. 6969'],
    explanation:
      'Step 1: Match each landmark environmental statute to its scope: R.A. 6969 (toxic/hazardous wastes), R.A. 8749 (Clean Air), R.A. 9003 (Ecological Solid Waste Management), R.A. 9275 (Clean Water). Step 2: Therefore, R.A. 9003 (approved January 26, 2001) is the Ecological Solid Waste Management Act of 2000.',
    correctIndex: 1,
  },
  {
    id: 'gen-024',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Under Section 20 of R.A. 9003, LGUs must divert at least 25% of all solid waste from disposal facilities through reuse, recycling, and composting. If a municipality generates 80 tons of solid waste per day, what is the minimum daily tonnage it must divert?',
    choices: ['10 tons', '15 tons', '20 tons', '25 tons'],
    explanation:
      'Step 1: Identify total daily waste = 80 tons and minimum diversion rate = 25% (0.25). Step 2: Multiply: 80 × 0.25 = 80 ÷ 4 = 20 tons per day. Step 3: Check: 20 ÷ 80 = 0.25 = 25%.',
    correctIndex: 2,
  },
  {
    id: 'gen-025',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Under Section 20 of R.A. 9003, after reaching the initial 25% waste diversion goal within 5 years of effectivity, how often must the solid waste diversion goals be increased thereafter?',
    choices: ['Every 1 year', 'Every 2 years', 'Every 3 years', 'Every 5 years'],
    explanation:
      'Step 1: Recall the two time intervals in Section 20 of R.A. 9003: initial target = 25% within 5 years after effectivity. Step 2: Subsequent increases in diversion goals are mandated every 3 years thereafter.',
    correctIndex: 2,
  },
  {
    id: 'gen-026',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'The Philippine Clean Air Act (R.A. 8749) was enacted in 1999, while the Philippine Clean Water Act (R.A. 9275) was enacted in 2004. How many calendar years apart were these two laws enacted?',
    choices: ['5 years', '6 years', '7 years', '8 years'],
    explanation:
      'Step 1: Note the enactment years: R.A. 8749 = 1999; R.A. 9275 = 2004. Step 2: Subtract the earlier year from the later year: 2004 - 1999 = 5 years.',
    correctIndex: 0,
  },
  {
    id: 'gen-027',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Under the Philippine Clean Air Act of 1999 (R.A. 8749), which waste-burning process emitting poisonous and toxic fumes is generally banned?',
    choices: ['Composting', 'Incineration', 'Reforestation', 'Rainwater harvesting'],
    explanation:
      'Step 1: Evaluate each practice for toxic air emissions: composting, reforestation, and rainwater harvesting do not burn waste. Step 2: Section 20 of R.A. 8749 specifically bans incineration defined as the burning of municipal, biomedical, and hazardous waste that emits poisonous and toxic fumes.',
    correctIndex: 1,
  },
  {
    id: 'gen-028',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which Philippine law enacted in 2004 provides for comprehensive water quality management across all water bodies in the country?',
    choices: ['R.A. 6969', 'R.A. 7586', 'R.A. 8749', 'R.A. 9275'],
    explanation:
      'Step 1: Match each law to its year and domain: R.A. 6969 (1990, toxic substances), R.A. 7586 (1992, NIPAS protected areas), R.A. 8749 (1999, Clean Air), R.A. 9275 (2004, Clean Water). Step 2: R.A. 9275 is the Philippine Clean Water Act of 2004.',
    correctIndex: 3,
  },
  {
    id: 'gen-029',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which law regulates, restricts, or prohibits the importation, manufacture, processing, sale, distribution, use, and disposal of chemical substances and hazardous or nuclear wastes in the Philippines?',
    choices: ['R.A. 9003', 'R.A. 9147', 'R.A. 9275', 'R.A. 6969'],
    explanation:
      'Step 1: Eliminate solid waste (R.A. 9003), wildlife protection (R.A. 9147), and water quality (R.A. 9275). Step 2: R.A. 6969 is the Toxic Substances and Hazardous and Nuclear Wastes Control Act of 1990.',
    correctIndex: 3,
  },
  {
    id: 'gen-030',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Under Presidential Decree No. 1586 (Philippine Environmental Impact Statement System), what document must a proponent secure before undertaking an environmentally critical project?',
    choices: [
      'Environmental Compliance Certificate (ECC)',
      'Special Land Use Permit',
      'Sanitary Operating License',
      'Building Occupancy Permit',
    ],
    explanation:
      'Step 1: P.D. 1586 establishes the Environmental Impact Statement (EIS) System to evaluate ecological effects before project execution. Step 2: Approval is issued by the DENR in the form of an Environmental Compliance Certificate (ECC).',
    correctIndex: 0,
  },
  {
    id: 'gen-031',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'The original NIPAS Act (R.A. 7586) was enacted on June 1, 1992, and the Expanded NIPAS Act (R.A. 11038) was signed on June 22, 2018. How many full years elapsed between the two laws?',
    choices: ['24 years', '26 years', '28 years', '30 years'],
    explanation:
      'Step 1: Compare the month and day: June 22 is after June 1, so the full year anniversary in 2018 had already passed. Step 2: Subtract the years: 2018 - 1992 = 26 full years (plus 21 days).',
    correctIndex: 1,
  },
  {
    id: 'gen-032',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which Philippine law is dedicated to the conservation and protection of wildlife resources and their habitats?',
    choices: ['R.A. 6969', 'R.A. 8749', 'R.A. 9147', 'R.A. 9512'],
    explanation:
      'Step 1: Match each statute: R.A. 6969 (toxic/hazardous wastes), R.A. 8749 (Clean Air), R.A. 9147 (Wildlife Resources Conservation and Protection), R.A. 9512 (Environmental Awareness and Education). Step 2: R.A. 9147 (approved July 30, 2001) protects wildlife resources.',
    correctIndex: 2,
  },
  {
    id: 'gen-033',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which law mandates the integration of environmental awareness and education into school curricula at all levels in the Philippines?',
    choices: ['R.A. 7586', 'R.A. 8749', 'R.A. 9003', 'R.A. 9512'],
    explanation:
      'Step 1: Rule out protected areas (R.A. 7586), air quality (R.A. 8749), and solid waste (R.A. 9003). Step 2: R.A. 9512, enacted on December 12, 2008, is the National Environmental Awareness and Education Act of 2008.',
    correctIndex: 3,
  },
  {
    id: 'gen-034',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Republic Act No. 9729 (Climate Change Act of 2009) created which lead policy-making body to coordinate and monitor government climate change programs?',
    choices: [
      'Climate Change Commission',
      'Philippine Atmospheric Council',
      'National Forestry Board',
      'Energy Conservation Authority',
    ],
    explanation:
      'Step 1: Identify the statutory institution established under R.A. 9729 (approved October 23, 2009). Step 2: The law created the Climate Change Commission, attached to the Office of the President, as the sole policy-making body on climate change.',
    correctIndex: 0,
  },
  {
    id: 'gen-035',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'A barangay collects 120 kg of solid waste per day and successfully diverts 30% through recycling and composting under R.A. 9003. How many kilograms still go to final disposal each day?',
    choices: ['36 kg', '84 kg', '90 kg', '96 kg'],
    explanation:
      'Step 1: Compute waste diverted: 30% of 120 kg = 0.30 × 120 = 36 kg. Step 2: Subtract diverted waste from total waste: 120 - 36 = 84 kg remaining for disposal. (Check: 70% × 120 = 84 kg.)',
    correctIndex: 1,
  },
  {
    id: 'gen-036',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'In the ecological solid waste management hierarchy (Reduce, Reuse, Recycle), which action is the highest-priority strategy for minimizing waste?',
    choices: ['Landfill disposal', 'Recycle', 'Reduce (source reduction)', 'Open burning'],
    explanation:
      'Step 1: Order the ecological waste hierarchy from most preferred to least preferred: (1) Reduce (preventing waste at the source), (2) Reuse, (3) Recycle/Compost, (4) Safe disposal. Step 2: Source reduction ("Reduce") avoids generating waste altogether and is the top priority.',
    correctIndex: 2,
  },
  {
    id: 'gen-037',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Under Section 32 of R.A. 9003, at what level must a Materials Recovery Facility (MRF) be established to receive, sort, compost, and store recyclable waste?',
    choices: [
      'Only highly urbanized cities',
      'Only national government offices',
      'Only private manufacturing plants',
      'Every barangay or cluster of barangays',
    ],
    explanation:
      'Step 1: R.A. 9003 emphasizes decentralized waste recovery close to the source. Step 2: Section 32 mandates that a Materials Recovery Facility (MRF) be established in every barangay or cluster of barangays.',
    correctIndex: 3,
  },
  {
    id: 'gen-038',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which primary executive department is responsible for the conservation, management, development, and proper use of the Philippines’ environment and natural resources?',
    choices: [
      'Department of Environment and Natural Resources (DENR)',
      'Department of Public Works and Highways (DPWH)',
      'Department of the Interior and Local Government (DILG)',
      'Department of Science and Technology (DOST)',
    ],
    explanation:
      'Step 1: Match each agency to its core mandate: DPWH (infrastructure), DILG (local governance/safety), DOST (science/technology). Step 2: The DENR is the primary agency tasked with protecting the environment and natural resources.',
    correctIndex: 0,
  },
  {
    id: 'gen-039',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'A barangay reforestation drive plants 250 seedlings per hectare across 4 hectares. If 88% of the seedlings survive after one year, how many seedlings are alive?',
    choices: ['760 seedlings', '880 seedlings', '900 seedlings', '920 seedlings'],
    explanation:
      'Step 1: Calculate total seedlings planted: 250 × 4 = 1,000 seedlings. Step 2: Apply the 88% survival rate: 0.88 × 1,000 = 880 seedlings surviving.',
    correctIndex: 1,
  },
  {
    id: 'gen-040',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Which greenhouse gas emitted primarily by burning fossil fuels (coal, oil, and natural gas) is the largest driver of human-induced global warming?',
    choices: ['Nitrogen (N₂)', 'Oxygen (O₂)', 'Carbon dioxide (CO₂)', 'Argon (Ar)'],
    explanation:
      'Step 1: Separate non-greenhouse major atmospheric gases from heat-trapping greenhouse gases: N₂ (~78%), O₂ (~21%), and Ar (~0.9%) do not trap infrared radiation significantly. Step 2: Carbon dioxide (CO₂) is the primary long-lived greenhouse gas released by fossil fuel combustion.',
    correctIndex: 2,
  },
  {
    id: 'gen-041',
    level: 'both',
    subject: 'General Information',
    topic: 'Environment Management and Protection',
    question:
      'Presidential Decree No. 1586 (Philippine Environmental Impact Statement System) was signed on June 11, 1978. As of June 11, 2026, how many years had passed since it was signed?',
    choices: ['45 years', '46 years', '47 years', '48 years'],
    explanation:
      'Step 1: Verify that the month and day match (June 11 to June 11), so an exact whole-year difference applies. Step 2: Subtract the signing year from 2026: 2026 - 1978 = 48 years.',
    correctIndex: 3,
  },
  {
    id: 'gen-042',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Under Article XIII, Section 17 of the 1987 Philippine Constitution, the independent Commission on Human Rights (CHR) is composed of a Chairperson and 4 Members. How many total officials make up the Commission?',
    choices: ['5', '7', '9', '11'],
    explanation:
      'Step 1: List the constitutional composition under Article XIII, Section 17: 1 Chairperson + 4 Members. Step 2: Add: 1 + 4 = 5 total members.',
    correctIndex: 0,
  },
  {
    id: 'gen-043',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Article XIII, Section 17 of the 1987 Constitution requires that a majority of the 5-member Commission on Human Rights be members of the Philippine Bar. What is the minimum number of lawyers required?',
    choices: ['2', '3', '4', '5'],
    explanation:
      'Step 1: Find half of the 5-member Commission: 5 ÷ 2 = 2.5. Step 2: A strict majority must exceed half (> 2.5). Step 3: Rounding up to the next whole person gives a minimum of 3 lawyers.',
    correctIndex: 1,
  },
  {
    id: 'gen-044',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'The Universal Declaration of Human Rights (UDHR), adopted by the United Nations General Assembly on December 10, 1948, consists of a Preamble and how many Articles?',
    choices: ['18', '24', '30', '36'],
    explanation:
      'Step 1: Recall the landmark structure of UN General Assembly Resolution 217 A (UDHR). Step 2: It sets forth fundamental civil, political, economic, social, and cultural rights across 30 Articles following its Preamble.',
    correctIndex: 2,
  },
  {
    id: 'gen-045',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'The Universal Declaration of Human Rights (UDHR) was adopted on December 10, 1948. On December 10, 2026, how many years had passed since its adoption?',
    choices: ['75 years', '76 years', '77 years', '78 years'],
    explanation:
      'Step 1: Check that the month and day match (December 10 to December 10), so an exact whole-year count applies. Step 2: Subtract: 2026 - 1948 = 78 years.',
    correctIndex: 3,
  },
  {
    id: 'gen-046',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which provision of the 1987 Philippine Constitution declares that "The Philippines renounces war as an instrument of national policy"?',
    choices: [
      'Article II, Section 2',
      'Article III, Section 1',
      'Article VI, Section 23',
      'Article XI, Section 1',
    ],
    explanation:
      'Step 1: Match each article: Article II (Declaration of Principles and State Policies), Article III (Bill of Rights), Article VI (Legislative Department), Article XI (Accountability of Public Officers). Step 2: The renunciation of war and adoption of generally accepted principles of international law appear in Article II, Section 2.',
    correctIndex: 0,
  },
  {
    id: 'gen-047',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Under R.A. 9262 (Anti-VAWC Act of 2004), a Barangay Protection Order (BPO) is effective for 15 days and is non-extendible. If a BPO is issued on May 4, on what date does it expire?',
    choices: ['May 18', 'May 19', 'May 20', 'June 3'],
    explanation:
      'Step 1: Identify the issue date (May 4) and statutory duration (15 calendar days). Step 2: Add 15 days to May 4: 4 + 15 = 19. Step 3: Since May has 31 days (19 ≤ 31), the BPO expires on May 19.',
    correctIndex: 1,
  },
  {
    id: 'gen-048',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Under R.A. 9262, a Barangay Protection Order (BPO) lasts 15 days while a court-issued Temporary Protection Order (TPO) lasts 30 days. How many additional days does a TPO remain effective compared to a BPO?',
    choices: ['5 days', '10 days', '15 days', '20 days'],
    explanation:
      'Step 1: Note both durations: TPO = 30 days; BPO = 15 days. Step 2: Subtract the shorter duration from the longer duration: 30 - 15 = 15 additional days.',
    correctIndex: 2,
  },
  {
    id: 'gen-049',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which Philippine law enacted in 2004 protects women and their children from physical, sexual, psychological, and economic violence committed by intimate partners?',
    choices: ['R.A. 7277', 'R.A. 7610', 'R.A. 9208', 'R.A. 9262'],
    explanation:
      'Step 1: Match each law to its primary protection focus: R.A. 7277 (persons with disabilities), R.A. 7610 (child abuse and exploitation), R.A. 9208 (human trafficking), R.A. 9262 (violence against women and their children). Step 2: R.A. 9262 is the Anti-VAWC Act of 2004.',
    correctIndex: 3,
  },
  {
    id: 'gen-050',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which law approved on June 17, 1992 is known as the "Special Protection of Children Against Abuse, Exploitation and Discrimination Act"?',
    choices: ['R.A. 7610', 'R.A. 9262', 'R.A. 9710', 'R.A. 9745'],
    explanation:
      'Step 1: Filter out women-specific and torture statutes: R.A. 9262 (Anti-VAWC), R.A. 9710 (Magna Carta of Women), R.A. 9745 (Anti-Torture). Step 2: R.A. 7610 specifically provides stronger deterrence and special protection for children.',
    correctIndex: 0,
  },
  {
    id: 'gen-051',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which comprehensive human rights law enacted in 2009 is known as "The Magna Carta of Women"?',
    choices: ['R.A. 9208', 'R.A. 9710', 'R.A. 9745', 'R.A. 10353'],
    explanation:
      'Step 1: Match each law: R.A. 9208 (Anti-Trafficking, 2003), R.A. 9710 (Magna Carta of Women, Aug. 14, 2009), R.A. 9745 (Anti-Torture, Nov. 10, 2009), R.A. 10353 (Anti-Enforced Disappearance, 2012). Step 2: R.A. 9710 is the Magna Carta of Women.',
    correctIndex: 1,
  },
  {
    id: 'gen-052',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which Philippine law enacted on November 10, 2009 penalizes torture and other cruel, inhuman, or degrading treatment or punishment?',
    choices: ['R.A. 7277', 'R.A. 7610', 'R.A. 9745', 'R.A. 11313'],
    explanation:
      'Step 1: Eliminate disability rights (R.A. 7277), child protection (R.A. 7610), and gender-based sexual harassment (R.A. 11313). Step 2: R.A. 9745 is the Anti-Torture Act of 2009.',
    correctIndex: 2,
  },
  {
    id: 'gen-053',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Enacted in December 2012, which landmark law criminalized enforced or involuntary disappearance—making the Philippines the first country in Asia with such a standalone statute?',
    choices: ['R.A. 9208', 'R.A. 9262', 'R.A. 9710', 'R.A. 10353'],
    explanation:
      'Step 1: Recall the enactment sequence: R.A. 9208 (2003, trafficking), R.A. 9262 (2004, VAWC), R.A. 9710 (2009, Magna Carta of Women), R.A. 10353 (2012, enforced disappearance). Step 2: R.A. 10353 is the Anti-Enforced or Involuntary Disappearance Act of 2012.',
    correctIndex: 3,
  },
  {
    id: 'gen-054',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which law established the Bangsamoro Autonomous Region in Muslim Mindanao (BARMM) as part of the comprehensive peace framework in Mindanao?',
    choices: ['R.A. 11054', 'R.A. 11313', 'R.A. 9745', 'R.A. 7610'],
    explanation:
      'Step 1: Match each law: R.A. 11054 (Bangsamoro Organic Law, July 26, 2018), R.A. 11313 (Safe Spaces Act, 2019), R.A. 9745 (Anti-Torture, 2009), R.A. 7610 (Child Protection, 1992). Step 2: R.A. 11054 provides the organic law for BARMM.',
    correctIndex: 0,
  },
  {
    id: 'gen-055',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which law enacted in 2019—commonly called the "Bawal Bastos" Law—penalizes gender-based sexual harassment in streets, public spaces, online platforms, workplaces, and schools?',
    choices: ['R.A. 9208', 'R.A. 11313', 'R.A. 9710', 'R.A. 10353'],
    explanation:
      'Step 1: Identify the 2019 statute targeting gender-based harassment across physical and online spaces. Step 2: R.A. 11313 (approved April 17, 2019) is the Safe Spaces Act ("Bawal Bastos" Law).',
    correctIndex: 1,
  },
  {
    id: 'gen-056',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which Philippine law enacted on March 24, 1992 is titled the "Magna Carta for Disabled Persons"?',
    choices: ['R.A. 6713', 'R.A. 6969', 'R.A. 7277', 'R.A. 9262'],
    explanation:
      'Step 1: Eliminate public ethics (R.A. 6713), toxic substances (R.A. 6969), and Anti-VAWC (R.A. 9262). Step 2: R.A. 7277 guarantees rehabilitation, equal rights, and societal integration for persons with disabilities.',
    correctIndex: 2,
  },
  {
    id: 'gen-057',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'Which law approved on May 26, 2003 instituted policies and protection mechanisms to eliminate trafficking in persons, especially women and children?',
    choices: ['R.A. 7277', 'R.A. 7610', 'R.A. 8749', 'R.A. 9208'],
    explanation:
      'Step 1: Rule out disability rights (R.A. 7277), child protection (R.A. 7610), and Clean Air (R.A. 8749). Step 2: R.A. 9208 is the Anti-Trafficking in Persons Act of 2003.',
    correctIndex: 3,
  },
  {
    id: 'gen-058',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'On what annual date is International Human Rights Day observed worldwide to commemorate the adoption of the UDHR in 1948?',
    choices: ['December 10', 'March 8', 'June 12', 'October 24'],
    explanation:
      'Step 1: Recall the exact adoption date of the UN Universal Declaration of Human Rights (December 10, 1948). Step 2: Match each other date to avoid confusion: March 8 (International Women’s Day), June 12 (Philippine Independence Day), October 24 (United Nations Day). Step 3: International Human Rights Day is December 10.',
    correctIndex: 0,
  },
  {
    id: 'gen-059',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'In peace education, which concept describes a condition marked not only by the absence of war or direct violence, but also by social justice, equality, and harmonious human relationships?',
    choices: ['Negative peace', 'Positive peace', 'Armed neutrality', 'Ceasefire truce'],
    explanation:
      'Step 1: Distinguish the two core peace-studies definitions: "negative peace" means merely the absence of war or direct violence, while "ceasefire truce" is only a temporary halt to fighting. Step 2: "Positive peace" goes further by addressing root causes of conflict through justice, equity, and respect for human rights.',
    correctIndex: 1,
  },
  {
    id: 'gen-060',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'The Anti-VAWC Act (R.A. 9262) was enacted in 2004, and the Safe Spaces Act (R.A. 11313) was signed in 2019. How many calendar years elapsed between these two laws?',
    choices: ['13 years', '14 years', '15 years', '16 years'],
    explanation:
      'Step 1: Note the enactment years: R.A. 9262 = 2004; R.A. 11313 = 2019. Step 2: Subtract the earlier year from the later year: 2019 - 2004 = 15 calendar years.',
    correctIndex: 2,
  },
  {
    id: 'gen-061',
    level: 'both',
    subject: 'General Information',
    topic: 'Peace and Human Rights Issues and Concepts',
    question:
      'The Bangsamoro Organic Law (R.A. 11054) was signed on July 26, 2018. As of July 26, 2026, how many full years had passed since its signing?',
    choices: ['5 years', '6 years', '7 years', '8 years'],
    explanation:
      'Step 1: Confirm the month and day match exactly (July 26 to July 26). Step 2: Subtract: 2026 - 2018 = 8 full years.',
    correctIndex: 3,
  },
  {
    id: 'gen-062',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'The 1987 Philippine Constitution was ratified on February 2, 1987. As of February 2, 2027, how many full years will have passed since its ratification?',
    choices: ['40 years', '38 years', '39 years', '41 years'],
    explanation:
      'Step 1: Confirm the month and day match exactly (February 2 to February 2). Step 2: Subtract the ratification year from the target year: 2027 - 1987 = 40 full years.',
    correctIndex: 0,
  },
  {
    id: 'gen-063',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VI, Sections 2 and 4 of the 1987 Philippine Constitution, Senators serve a 6-year term and may serve at most 2 consecutive terms. What is the maximum number of consecutive years one Senator may serve?',
    choices: ['6 years', '9 years', '12 years', '18 years'],
    explanation:
      'Step 1: Identify the term length (6 years per term) and the consecutive limit (2 terms). Step 2: Multiply: 6 × 2 = 12 consecutive years.',
    correctIndex: 2,
  },
  {
    id: 'gen-064',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VI, Section 5(2) of the 1987 Constitution, party-list representatives must constitute 20% of the total House of Representatives membership. If the House has 300 total seats including party-list seats, how many seats correspond to 20%?',
    choices: ['50 seats', '60 seats', '75 seats', '80 seats'],
    explanation:
      'Step 1: Convert 20% to a decimal: 20% = 0.20. Step 2: Multiply by the total number of seats: 300 × 0.20 = 60 seats.',
    correctIndex: 1,
  },
  {
    id: 'gen-065',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VI, Section 7 of the 1987 Constitution, Members of the House of Representatives serve 3-year terms and may not serve for more than 3 consecutive terms. What is the maximum number of consecutive years a Representative may serve?',
    choices: ['3 years', '6 years', '8 years', '9 years'],
    explanation:
      'Step 1: Identify the term length (3 years per term) and the consecutive limit (3 terms). Step 2: Multiply: 3 × 3 = 9 consecutive years.',
    correctIndex: 3,
  },
  {
    id: 'gen-066',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'To override a presidential veto under Article VI, Section 27(1) of the 1987 Constitution, each House of Congress must repass the bill by a two-thirds vote of all its members. In the 24-member Senate, how many votes are needed to reach two-thirds?',
    choices: ['13 votes', '16 votes', '18 votes', '20 votes'],
    explanation:
      'Step 1: Divide 24 by 3 to find one-third: 24 ÷ 3 = 8. Step 2: Multiply by 2 to find two-thirds: 8 × 2 = 16 votes.',
    correctIndex: 1,
  },
  {
    id: 'gen-067',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VI, Section 18 of the 1987 Constitution, the Commission on Appointments consists of the Senate President as ex officio Chairman, 12 Senators, and 12 Members of the House of Representatives. How many total members sit on the Commission?',
    choices: ['25 members', '24 members', '26 members', '27 members'],
    explanation:
      'Step 1: List the membership groups: 1 Senate President, 12 Senators, and 12 House Representatives. Step 2: Add them together: 1 + 12 + 12 = 25 members.',
    correctIndex: 0,
  },
  {
    id: 'gen-068',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under the 1987 Constitution, the minimum age on election day is 40 years for President, 35 years for Senator, and 25 years for a District Representative. What is the difference between the minimum age for President and for a Representative?',
    choices: ['5 years', '10 years', '15 years', '20 years'],
    explanation:
      'Step 1: Note the minimum ages: President = 40 years; District Representative = 25 years. Step 2: Subtract: 40 - 25 = 15 years.',
    correctIndex: 2,
  },
  {
    id: 'gen-069',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VII, Section 18 of the 1987 Constitution, the President must submit a report to Congress within 48 hours of declaring martial law, which initially cannot exceed 60 days. How many full days equal 48 hours?',
    choices: ['5 days', '4 days', '3 days', '2 days'],
    explanation:
      'Step 1: Use the conversion 1 day = 24 hours. Step 2: Divide 48 hours by 24 hours per day: 48 ÷ 24 = 2 full days.',
    correctIndex: 3,
  },
  {
    id: 'gen-070',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VII, Section 4 of the 1987 Constitution, a Vice-President who succeeds as President and serves more than 4 years cannot be elected to the same office later. If a President leaves office after serving 1 year and 6 months of a 6-year term, how much time remains in that term?',
    choices: ['4 years and 6 months', '3 years and 6 months', '4 years exactly', '5 years and 6 months'],
    explanation:
      'Step 1: Convert the 6-year term into 5 years and 12 months to borrow for subtraction. Step 2: Subtract 1 year and 6 months: (5 - 1) years and (12 - 6) months = 4 years and 6 months, which exceeds the 4-year threshold.',
    correctIndex: 0,
  },
  {
    id: 'gen-071',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VIII, Section 4(1) of the 1987 Constitution, the Supreme Court is composed of a Chief Justice and 14 Associate Justices. What is the total number of Justices on the Supreme Court?',
    choices: ['12', '14', '15', '17'],
    explanation:
      'Step 1: Count the Chief Justice (1) and Associate Justices (14). Step 2: Add them together: 1 + 14 = 15 Justices.',
    correctIndex: 2,
  },
  {
    id: 'gen-072',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VIII, Sections 7(1) and 11 of the 1987 Constitution, a Supreme Court Justice must be at least 40 years old upon appointment and must retire at age 70. What is the maximum number of years a Justice appointed on their 40th birthday can serve?',
    choices: ['25 years', '30 years', '35 years', '40 years'],
    explanation:
      'Step 1: Identify the mandatory retirement age (70) and the appointment age (40). Step 2: Subtract: 70 - 40 = 30 years.',
    correctIndex: 1,
  },
  {
    id: 'gen-073',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VIII, Section 15(1) of the 1987 Constitution, cases must be decided within 24 months for the Supreme Court, 12 months for lower collegiate courts, and 3 months for other lower courts. How many times longer is the Supreme Court decision period than that of other lower courts?',
    choices: ['2 times', '4 times', '6 times', '8 times'],
    explanation:
      'Step 1: Note both periods: Supreme Court = 24 months; other lower courts = 3 months. Step 2: Divide: 24 ÷ 3 = 8 times longer.',
    correctIndex: 3,
  },
  {
    id: 'gen-074',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article VIII, Section 8(1) of the 1987 Constitution, the Judicial and Bar Council (JBC) has 3 ex officio members and 4 regular members from the IBP, academe, retired bench, and private sector. What is the total size of the JBC?',
    choices: ['5 members', '7 members', '9 members', '11 members'],
    explanation:
      'Step 1: Identify the two member groups: 3 ex officio members and 4 regular members. Step 2: Add them: 3 + 4 = 7 members.',
    correctIndex: 1,
  },
  {
    id: 'gen-075',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article IX of the 1987 Constitution, the Civil Service Commission has 3 members, the Commission on Elections has 7 members, and the Commission on Audit has 3 members. What is the combined total across all three Constitutional Commissions?',
    choices: ['13 members', '11 members', '15 members', '17 members'],
    explanation:
      'Step 1: List each commission size: CSC = 3, COMELEC = 7, COA = 3. Step 2: Add them together: 3 + 7 + 3 = 13 members.',
    correctIndex: 0,
  },
  {
    id: 'gen-076',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article IX of the 1987 Constitution, a regular member of a Constitutional Commission serves a single 7-year term without reappointment. If a Civil Service Commissioner takes office at age 48 and completes the full term, at what age does the term end?',
    choices: ['53 years old', '54 years old', '55 years old', '56 years old'],
    explanation:
      'Step 1: Start with the age upon taking office (48). Step 2: Add the 7-year regular term: 48 + 7 = 55 years old.',
    correctIndex: 2,
  },
  {
    id: 'gen-077',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article XI, Section 3 of the 1987 Constitution, a vote of at least one-third of all Members of the House of Representatives is needed to affirm Articles of Impeachment. If the House has 315 members, what is the minimum number of votes required?',
    choices: ['95 votes', '100 votes', '110 votes', '105 votes'],
    explanation:
      'Step 1: Apply the one-third threshold to 315 members. Step 2: Divide 315 by 3: 315 ÷ 3 = 105 votes.',
    correctIndex: 3,
  },
  {
    id: 'gen-078',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article XII, Section 11 of the 1987 Constitution, a public utility franchise may only be granted to corporations with at least 60% Filipino-owned capital. If a public utility has ₱50,000,000 in capital stock, what is the minimum amount that must be Filipino-owned?',
    choices: ['₱30,000,000', '₱20,000,000', '₱25,000,000', '₱35,000,000'],
    explanation:
      'Step 1: Convert 60% to a decimal: 60% = 0.60. Step 2: Multiply by the total capital: ₱50,000,000 × 0.60 = ₱30,000,000.',
    correctIndex: 0,
  },
  {
    id: 'gen-079',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article XVII, Section 1(1) of the 1987 Constitution, Congress may propose constitutional amendments upon a vote of three-fourths of all its members. In a hypothetical 320-member assembly, how many votes equal exactly three-fourths?',
    choices: ['200 votes', '213 votes', '240 votes', '256 votes'],
    explanation:
      'Step 1: Divide 320 by 4 to find one-fourth: 320 ÷ 4 = 80. Step 2: Multiply by 3 to find three-fourths: 80 × 3 = 240 votes.',
    correctIndex: 2,
  },
  {
    id: 'gen-080',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article XVII, Section 2 of the 1987 Constitution, a People’s Initiative petition requires signatures from at least 12% of the total registered voters nationwide. If an electorate has 60,000,000 registered voters, how many signatures meet the 12% threshold?',
    choices: ['6,000,000 signatures', '7,200,000 signatures', '8,400,000 signatures', '9,000,000 signatures'],
    explanation:
      'Step 1: Convert 12% to a decimal: 12% = 0.12. Step 2: Multiply by 60,000,000: 60,000,000 × 0.12 = 7,200,000 signatures (10% is 6,000,000 plus 2% of 1,200,000).',
    correctIndex: 1,
  },
  {
    id: 'gen-081',
    level: 'both',
    subject: 'General Information',
    topic: 'Philippine Constitution',
    question:
      'Under Article XVII, Section 4 of the 1987 Constitution, a plebiscite to ratify a proposed amendment must be held not earlier than 60 days nor later than 90 days after approval. How many days wide is this permissible window from day 60 to day 90?',
    choices: ['15 days', '20 days', '25 days', '30 days'],
    explanation:
      'Step 1: Identify the earliest allowable day (60) and latest allowable day (90). Step 2: Subtract: 90 - 60 = 30 days.',
    correctIndex: 3,
  },
  {
    id: 'ana-022',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'All municipal auditors are licensed CPAs. All licensed CPAs in the division completed the integrity seminar. If Rico is a municipal auditor in the division, which statement MUST be true?',
    choices: [
      'Rico completed the integrity seminar.',
      'All seminar attendees are municipal auditors.',
      'No licensed CPA is a municipal auditor.',
      'Some municipal auditors in the division skipped the seminar.',
    ],
    explanation:
      'Step 1: Represent the premises as subset inclusions: Auditors ⊆ Licensed CPAs, and (Licensed CPAs in division) ⊆ Completed Seminar. Step 2: Since Rico ∈ Auditors and Rico ∈ Division, it follows that Rico ∈ (Licensed CPAs in division), so Rico ∈ Completed Seminar.',
    correctIndex: 0,
  },
  {
    id: 'ana-023',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'If a procurement file lacks an approved purchase request, the cashier cannot release payment. The cashier released payment for File K. What MUST be true?',
    choices: [
      'File K was approved by the mayor.',
      'The supplier gave a discount on File K.',
      'File K does not lack an approved purchase request.',
      'File K must be audited the same day.',
    ],
    explanation:
      'Step 1: Write the conditional as P → Q, where P = "lacks approved PR" and Q = "cashier cannot release payment." Step 2: Payment was released, so ¬Q is true. Step 3: By the contrapositive (¬Q → ¬P), ¬P must be true: File K does not lack an approved purchase request.',
    correctIndex: 2,
  },
  {
    id: 'ana-024',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Five folders (A, B, C, D, E) are ranked from thickest to thinnest. A is thicker than B. C is thinner than D. B is thicker than D. E is thickest overall. Which folder is in the 3rd (middle) position?',
    choices: ['A', 'B', 'C', 'D'],
    explanation:
      'Step 1: Express comparisons as inequalities: E is #1, A > B, B > D, and D > C. Step 2: Chain the remaining four: A > B > D > C. Step 3: Full ranking from 1st to 5th is E, A, B, D, C, so B is in the 3rd (middle) position.',
    correctIndex: 1,
  },
  {
    id: 'ana-025',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Among 50 employees in a branch, 32 know Spreadsheet Modeling, 27 know SQL Queries, and 14 know both. How many employees know neither skill?',
    choices: ['2', '3', '4', '5'],
    explanation:
      'Step 1: Apply inclusion-exclusion to find those with at least one skill: |A ∪ B| = 32 + 27 - 14 = 45. Step 2: Subtract from total employees: 50 - 45 = 5 employees know neither skill.',
    correctIndex: 3,
  },
  {
    id: 'ana-026',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'If the regional office upgrades its servers (U), backups run hourly (B). If backups run hourly (B), audit recovery takes under 2 hours (R). If audit recovery does NOT take under 2 hours (¬R), which MUST follow?',
    choices: [
      'B is true, and U is false.',
      'U is false (the office did not upgrade its servers).',
      'B is true, and U is true.',
      'Neither U nor B can be determined.',
    ],
    explanation:
      'Step 1: Chain the conditionals: U → B → R, which implies U → R. Step 2: Apply the contrapositive to ¬R: ¬R → ¬B → ¬U. Therefore, both B and U are false, so U must be false.',
    correctIndex: 1,
  },
  {
    id: 'ana-027',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Which statement logically disproves the claim: "Every submitted leave form has a supervisor signature"?',
    choices: [
      'At least one submitted leave form lacks a supervisor signature.',
      'No submitted leave form has a supervisor signature.',
      'Most submitted leave forms have a supervisor signature.',
      'Some unsigned papers are not leave forms.',
    ],
    explanation:
      'Step 1: Translate the claim symbolically: ∀x (LeaveForm(x) → Signed(x)). Step 2: Negate the universal statement: ¬∀x (L(x) → S(x)) ≡ ∃x (L(x) ∧ ¬S(x)). That means at least one submitted leave form lacks a supervisor signature.',
    correctIndex: 0,
  },
  {
    id: 'ana-028',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'No unverified records are stored in Vault X. All payroll backups from 2025 are stored in Vault X. Which conclusion MUST be true?',
    choices: [
      'All verified records are 2025 payroll backups.',
      'Some 2025 payroll backups are unverified.',
      'No 2025 payroll backup is unverified.',
      'Vault X contains only 2025 payroll backups.',
    ],
    explanation:
      'Step 1: Write the set relations: VaultX ∩ Unverified = ∅, and Backups2025 ⊆ VaultX. Step 2: Because Backups2025 lies entirely inside VaultX, it cannot overlap with Unverified: Backups2025 ∩ Unverified = ∅. Hence no 2025 payroll backup is unverified.',
    correctIndex: 2,
  },
  {
    id: 'ana-029',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Three boxes (A, B, and C) are sealed, and exactly one holds a key. Box A says: "The key is in A." Box B says: "The key is not in B." Box C says: "The key is not in A." If EXACTLY ONE label is true, which box holds the key?',
    choices: ['Box A', 'Box C', 'Either Box A or Box C', 'Box B'],
    explanation:
      'Step 1: Test Key in A: A=True, B=True, C=False (2 true — invalid). Step 2: Test Key in B: A=False, B=False, C=True (1 true — valid). Step 3: Test Key in C: A=False, B=True, C=True (2 true — invalid). Only Box B yields exactly 1 true label.',
    correctIndex: 3,
  },
  {
    id: 'ana-030',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Five delegates (P, Q, R, S, T) sit in a row numbered 1 to 5 from left to right. Q is in seat 4, and P sits immediately to the left of Q. T sits at one end of the row, and S does NOT sit next to R. Which seat MUST T occupy?',
    choices: ['Seat 1', 'Seat 2', 'Seat 3', 'Seat 5'],
    explanation:
      'Step 1: Place P at seat 3 and Q at seat 4, leaving seats 1, 2, and 5 open. Step 2: Test T at seat 5; then S and R must occupy adjacent seats 1 and 2, violating the rule. Step 3: Place T at seat 1; then S and R occupy seats 2 and 5, which are non-adjacent. So T must occupy Seat 1.',
    correctIndex: 0,
  },
  {
    id: 'ana-031',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'A supply drawer holds 8 blue pens, 10 black pens, and 6 red pens mixed together. Without looking, what is the minimum number of pens you must draw to guarantee having at least 3 pens of the SAME color?',
    choices: ['4 pens', '6 pens', '7 pens', '9 pens'],
    explanation:
      'Step 1: Find the worst-case count before reaching 3 of one color: drawing 2 blue + 2 black + 2 red = 6 pens. Step 2: By the pigeonhole principle, the next pen (6 + 1 = 7) must match one of the 3 colors, guaranteeing 3 of the same color.',
    correctIndex: 2,
  },
  {
    id: 'ana-032',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Some senior inspectors are certified divers. All certified divers undergo annual medical exams. Which statement MUST be true?',
    choices: [
      'All senior inspectors undergo annual medical exams.',
      'Some senior inspectors undergo annual medical exams.',
      'All people who take annual medical exams are senior inspectors.',
      'No certified diver is a senior inspector.',
    ],
    explanation:
      'Step 1: "Some" guarantees at least one individual x where x ∈ Inspectors and x ∈ Divers. Step 2: Since Divers ⊆ AnnualExams, x ∈ AnnualExams. Step 3: Thus x ∈ (Inspectors ∩ AnnualExams), proving that some senior inspectors undergo annual medical exams.',
    correctIndex: 1,
  },
  {
    id: 'ana-033',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Either the generator failed OR the main breaker tripped. Inspection confirms the main breaker did NOT trip. What MUST be true?',
    choices: [
      'Both the generator failed and the main breaker tripped.',
      'Neither event occurred.',
      'The building had excess voltage.',
      'The generator failed.',
    ],
    explanation:
      'Step 1: Write the disjunction as G ∨ B (G = generator failed, B = breaker tripped). Step 2: We are given ¬B. Step 3: By disjunctive syllogism ((G ∨ B) ∧ ¬B ⇒ G), G must be true: the generator failed.',
    correctIndex: 3,
  },
  {
    id: 'ana-034',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'A notice states: "A voucher is NOT valid if it lacks the treasurer’s seal OR misses the payee’s signature." Assuming no other defects, when IS a voucher valid?',
    choices: [
      'It has the treasurer’s seal AND has the payee’s signature.',
      'It has the treasurer’s seal OR has the payee’s signature.',
      'It lacks the treasurer’s seal AND misses the payee’s signature.',
      'It lacks the treasurer’s seal OR misses the payee’s signature.',
    ],
    explanation:
      'Step 1: Express "not valid" as ¬S ∨ ¬P, where S = has seal and P = has signature. Step 2: Negate using De Morgan’s Law: ¬(¬S ∨ ¬P) ≡ S ∧ P. Thus, the voucher is valid when it has BOTH the seal AND the signature.',
    correctIndex: 0,
  },
  {
    id: 'ana-035',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Whenever it rains heavily, the courtyard floods. Today the courtyard is flooded, so Ben concludes it must have rained heavily today. Why is Ben’s reasoning flawed?',
    choices: [
      'He denied the antecedent without checking.',
      'He assumed rain and flooding never occur together.',
      'He affirmed the consequent; another cause could have flooded the courtyard.',
      'He reversed a universal negative statement.',
    ],
    explanation:
      'Step 1: Map the premise as R → F (heavy rain → courtyard floods). Step 2: Ben observes F (the consequent) and infers R (the antecedent). Step 3: This is the fallacy of affirming the consequent because F can occur for another reason (such as a broken pipe).',
    correctIndex: 2,
  },
  {
    id: 'ana-036',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'An agency conducts inventory checks strictly every 4 days. If the 1st check falls on a Tuesday, on what day of the week will the 6th check fall?',
    choices: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'],
    explanation:
      'Step 1: Count intervals from the 1st to the 6th check: 6 - 1 = 5 intervals. Step 2: Multiply by 4 days: 5 × 4 = 20 days elapsed. Step 3: Find the remainder modulo 7: 20 = 2(7) + 6, so advance 6 days after Tuesday (equivalent to 1 day back) to land on Monday.',
    correctIndex: 1,
  },
  {
    id: 'ana-037',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Pointing to a framed photo, Elena says, "That woman is the only daughter of my mother’s husband." Assuming Elena has no sisters, who is the woman in the photo?',
    choices: ['Elena’s mother', 'Elena’s aunt', 'Elena’s cousin', 'Elena herself'],
    explanation:
      'Step 1: Simplify "my mother’s husband" → Elena’s father. Step 2: Evaluate "the only daughter of Elena’s father." Since Elena is female and has no sisters, the only daughter is Elena herself.',
    correctIndex: 3,
  },
  {
    id: 'ana-038',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Passing the medical exam is necessary, though not sufficient, for deployment abroad. If Paulo has already been deployed abroad, which statement MUST be true?',
    choices: [
      'Paulo passed the medical exam.',
      'Everyone who passed the medical exam was deployed.',
      'Paulo failed one other requirement.',
      'No one else can be deployed this year.',
    ],
    explanation:
      'Step 1: A necessary condition means you cannot achieve the result without it: Deployed → PassedMedical. Step 2: Given Deployed is true, Modus Ponens yields PassedMedical is true. (Because it is not sufficient, PassedMedical does not imply Deployed.)',
    correctIndex: 0,
  },
  {
    id: 'ana-039',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'In a team of 40 officers, 24 speak Ilocano, 19 speak Cebuano, and every officer speaks at least one of those two languages. How many officers speak BOTH languages?',
    choices: ['1', '2', '3', '5'],
    explanation:
      'Step 1: Because everyone speaks at least one language, |I ∪ C| = 40. Step 2: Rearrange inclusion-exclusion: |I ∩ C| = |I| + |C| - |I ∪ C|. Step 3: Compute: 24 + 19 - 40 = 43 - 40 = 3 officers.',
    correctIndex: 2,
  },
  {
    id: 'ana-040',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'Four offices processed permits last week. Finance processed fewer than Operations. Legal processed more than Operations. HR processed more than Finance, but fewer than Operations. Which office processed the SECOND MOST permits?',
    choices: ['Legal', 'Operations', 'HR', 'Finance'],
    explanation:
      'Step 1: Write inequalities: F < O, L > O, and F < H < O. Step 2: Combine into one strict chain: L > O > H > F. Step 3: Ranked from most to least (1=Legal, 2=Operations, 3=HR, 4=Finance), Operations processed the second most.',
    correctIndex: 1,
  },
  {
    id: 'ana-041',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Logic',
    question:
      'A memo states: "An employee receives the hazard allowance if and only if they are assigned to field duty." Which scenario violates this rule?',
    choices: [
      'Jun is on field duty and receives the hazard allowance.',
      'Lia is not on field duty and does not receive the hazard allowance.',
      'Kaye is on field duty and receives the hazard allowance.',
      'Miko is not on field duty, yet he receives the hazard allowance.',
    ],
    explanation:
      'Step 1: A biconditional (A ↔ F) requires A and F to share the same truth value (both True or both False). Step 2: Check each case: Jun (T, T), Lia (F, F), Kaye (T, T) all satisfy A ↔ F. Step 3: Miko has (F, T), so he violates the rule.',
    correctIndex: 3,
  },
  {
    id: 'ver-022',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) As a result, residents now complete their permit renewals in under twenty minutes. (2) Previously, applicants waited nearly half a day in crowded hallways just to submit basic forms. (3) To fix this bottleneck, the city launched an online queue and document-upload portal. (4) This shift reduced manual encoding errors and freed staff to assist senior citizens in person.',
    choices: ['2-3-4-1', '3-2-4-1', '2-4-3-1', '3-4-2-1'],
    explanation:
      'Step 1: Identify the problem opening → (2) "Previously, applicants waited..." Step 2: Link the solution via "this bottleneck" → (3). Step 3: Link the immediate effect via "This shift" → (4). Step 4: Conclude with the final outcome "As a result" → (1). Order: 2-3-4-1.',
    correctIndex: 0,
  },
  {
    id: 'ver-023',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Finally, seal the envelope securely and submit it to the receiving window before the deadline. (2) Preparing a complete scholarship packet takes only a few careful steps. (3) Next, attach certified true copies of your grades and proof of family income. (4) First, download and fill out the official application form in black ink.',
    choices: ['4-3-1-2', '2-3-4-1', '2-4-3-1', '4-2-3-1'],
    explanation:
      'Step 1: Topic sentence introducing the steps → (2). Step 2: Follow sequence markers: "First" → (4), "Next" → (3), "Finally" → (1). Order: 2-4-3-1.',
    correctIndex: 2,
  },
  {
    id: 'ver-024',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) These warm currents carry moisture upward until they cool and condense into thick rain clouds. (2) When sunlight heats the ocean surface, vast amounts of water evaporate into the air. (3) Once those clouds grow heavy enough, gravity pulls the moisture back down as steady rainfall. (4) The water cycle relies on a continuous loop driven by solar energy and gravity.',
    choices: ['2-4-1-3', '4-2-1-3', '4-1-2-3', '2-1-3-4'],
    explanation:
      'Step 1: General topic sentence defining the loop → (4). Step 2: First stage (evaporation) → (2). Step 3: Connect "These warm currents" to rising heated air (condensation) → (1). Step 4: Connect "those clouds" to precipitation → (3). Order: 4-2-1-3.',
    correctIndex: 1,
  },
  {
    id: 'ver-025',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) However, these short-term gains fade quickly without proper rest and balanced meals. (2) Many office workers rely on extra cups of strong coffee to push through afternoon slumps. (3) Therefore, combining brief walking breaks with steady sleep habits yields far better focus. (4) The caffeine temporarily sharpens alertness by blocking drowsiness signals in the brain.',
    choices: ['4-2-1-3', '2-1-4-3', '2-4-3-1', '2-4-1-3'],
    explanation:
      'Step 1: Opening observation introducing coffee → (2). Step 2: Explain "The caffeine" effect → (4). Step 3: Pivot with contrast marker "However, these short-term gains" → (1). Step 4: Close with conclusion marker "Therefore" → (3). Order: 2-4-1-3.',
    correctIndex: 3,
  },
  {
    id: 'ver-026',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) That early success encouraged neighboring barangays to adopt the same compost schedule. (2) Last year, Barangay Mabini began separating kitchen scraps from plastic waste at every household. (3) Within three months, its weekly landfill collection dropped by nearly forty percent. (4) Today, five adjoining communities share one central nursery fertilized entirely by those scraps.',
    choices: ['2-3-1-4', '3-2-1-4', '2-1-3-4', '1-2-3-4'],
    explanation:
      'Step 1: Chronological start "Last year" → (2). Step 2: Follow-up "Within three months" showing the drop → (3). Step 3: Refer back to "That early success" → (1). Step 4: Finish in the present "Today" → (4). Order: 2-3-1-4.',
    correctIndex: 0,
  },
  {
    id: 'ver-027',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'To form a coherent paragraph, which sentence should come FIRST? (1) They store rainwater inside their thick, spongy stems to survive dry spells. (2) For this reason, desert travelers often look to them as clues to underground moisture. (3) Succulents have evolved remarkable adaptations for living in arid regions. (4) In addition, their waxy outer skin slows evaporation under harsh midday sun.',
    choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
    explanation:
      'Step 1: Eliminate sentences requiring prior referents: (1) uses "They," (2) uses "For this reason/them," and (4) uses "In addition." Step 2: Sentence (3) introduces the noun "Succulents" and the main idea, placing it 1st in the order 3-1-4-2.',
    correctIndex: 2,
  },
  {
    id: 'ver-028',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) By dusk, the crew had cleared every fallen branch and restored safe passage along the highway. (2) Heavy monsoon winds toppled three acacia trees across the provincial road at dawn. (3) Chain-saw operators arrived by mid-morning to cut the massive trunks into movable logs. (4) Passing motorists immediately called the local disaster desk to warn incoming traffic.',
    choices: ['2-3-4-1', '2-4-3-1', '4-2-3-1', '2-4-1-3'],
    explanation:
      'Step 1: Order by time anchors from earliest to latest: "at dawn" → (2). Step 2: "immediately called" → (4). Step 3: "by mid-morning" → (3). Step 4: "By dusk" → (1). Order: 2-4-3-1.',
    correctIndex: 1,
  },
  {
    id: 'ver-029',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Second, keep digital backups on an encrypted external drive stored away from the office. (2) Protecting sensitive citizen records requires a layered security plan. (3) Third, audit access logs every month so unauthorized logins are spotted early. (4) First, grant employees access strictly to the files needed for their specific duties.',
    choices: ['4-1-3-2', '2-1-4-3', '4-2-1-3', '2-4-1-3'],
    explanation:
      'Step 1: General topic sentence naming the plan → (2). Step 2: Follow ordinal markers in numeric order: "First" → (4), "Second" → (1), "Third" → (3). Order: 2-4-1-3.',
    correctIndex: 3,
  },
  {
    id: 'ver-030',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Unlike passive rereading, this practice forces the brain to strengthen memory pathways. (2) Students who quiz themselves regularly recall material far longer than peers who only highlight notes. (3) Even spending ten minutes answering practice cards after a lecture produces measurable gains. (4) Over an entire semester, those brief daily sessions translate into calmer exam performance.',
    choices: ['2-1-3-4', '1-2-3-4', '2-3-1-4', '2-1-4-3'],
    explanation:
      'Step 1: Main claim introducing self-quizzing → (2). Step 2: Link "this practice" to explain why it works → (1). Step 3: Give a concrete daily example ("ten minutes") → (3). Step 4: Connect "those brief daily sessions" to the semester result → (4). Order: 2-1-3-4.',
    correctIndex: 0,
  },
  {
    id: 'ver-031',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'To form a coherent paragraph, which sentence should come LAST? (1) Before printing the final memo, Elena checked every figure against the approved budget sheet. (2) Satisfied that all totals matched, she routed the signed copy to the division chief. (3) She started the draft early Tuesday by outlining the quarterly targets from the meeting notes. (4) After receiving feedback from accounting, she revised two footnotes for greater clarity.',
    choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
    explanation:
      'Step 1: Trace the drafting timeline: started draft → (3), revised footnotes after feedback → (4), checked figures before printing → (1). Step 2: Routing the signed copy once totals matched closes the sequence → (2). Order: 3-4-1-2, so Sentence 2 comes last.',
    correctIndex: 1,
  },
  {
    id: 'ver-032',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) It allows distant islands to coordinate disaster warnings in real time rather than by slow mail. (2) Before undersea fiber cables reached the region, coastal towns depended on intermittent radio signals. (3) That reliable link also opened remote learning doors for students living far from major cities. (4) Modern broadband infrastructure has transformed everyday life across the archipelago.',
    choices: ['2-4-1-3', '4-1-2-3', '4-2-1-3', '4-2-3-1'],
    explanation:
      'Step 1: Broad thesis statement introducing broadband → (4). Step 2: Historical contrast ("Before undersea fiber cables") → (2). Step 3: Primary benefit ("It allows...") → (1). Step 4: Additive marker "also" ("That reliable link also...") → (3). Order: 4-2-1-3.',
    correctIndex: 2,
  },
  {
    id: 'ver-033',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Consequently, the roots suffocate, turning healthy green leaves yellow within days. (2) Overwatering is one of the most common mistakes made by new indoor gardeners. (3) To prevent this problem, let the top inch of soil dry out before watering again. (4) When potting soil stays soggy, excess moisture pushes out the oxygen pockets roots need to breathe.',
    choices: ['2-1-4-3', '4-2-1-3', '2-4-3-1', '2-4-1-3'],
    explanation:
      'Step 1: Introduce the common mistake → (2). Step 2: State the cause (soggy soil removes oxygen) → (4). Step 3: Follow with the direct effect "Consequently" → (1). Step 4: End with the remedy "To prevent this problem" → (3). Order: 2-4-1-3.',
    correctIndex: 3,
  },
  {
    id: 'ver-034',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'To form a coherent paragraph, which sentence should come THIRD? (1) After completing the brief walk-through, the facilitator distributes a feedback checklist. (2) Every orientation session opens with a fifteen-minute overview of office safety exits. (3) Those completed checklists are then tallied by HR before the end of the week. (4) Participants follow that overview with a guided walk-through of the building floor plan.',
    choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
    explanation:
      'Step 1: Opening ("opens with... overview") → (2). Step 2: Link "that overview" to the walk-through → (4). Step 3: Link "After completing the brief walk-through" to distributing checklists → (1). Step 4: Link "Those completed checklists" to HR tallying → (3). Order: 2-4-1-3, so position 3 is Sentence 1.',
    correctIndex: 0,
  },
  {
    id: 'ver-035',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Because each book must be repaired by hand, restoring a single volume can take several weeks. (2) Librarians also store fragile editions inside climate-controlled rooms to halt further decay. (3) Preserving centuries-old manuscripts demands both patience and specialized care. (4) Humid air and bright light slowly weaken historic paper and fade delicate ink.',
    choices: ['3-1-4-2', '4-3-1-2', '3-4-1-2', '3-4-2-1'],
    explanation:
      'Step 1: Topic sentence introducing manuscript preservation → (3). Step 2: Explain why care is needed (humidity and light damage) → (4). Step 3: First care task (hand repair) → (1). Step 4: Second task signaled by "also" (climate-controlled storage) → (2). Order: 3-4-1-2.',
    correctIndex: 2,
  },
  {
    id: 'ver-036',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Meanwhile, rural cooperatives focus on direct-to-buyer shipping to widen their market reach. (2) Small farmers across the province are testing new ways to increase household earnings. (3) Eventually, blending both strategies can raise incomes while keeping food affordable locally. (4) Some growers plant high-value herbs alongside rice to diversify what they harvest each season.',
    choices: ['2-1-4-3', '2-4-1-3', '4-2-1-3', '2-4-3-1'],
    explanation:
      'Step 1: General opening naming "new ways" → (2). Step 2: Strategy 1 ("Some growers...") → (4). Step 3: Strategy 2 ("Meanwhile, rural cooperatives...") → (1). Step 4: Conclusion tying together "both strategies" → (3). Order: 2-4-1-3.',
    correctIndex: 1,
  },
  {
    id: 'ver-037',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) By afternoon, those damp wooden crates begin to warp, making stacks unstable. (2) Warehouse supervisors therefore place every cardboard and wood pallet on raised plastic skids. (3) Morning humidity often pools along concrete storeroom floors near loading docks. (4) This simple barrier keeps merchandise dry and prevents costly water damage.',
    choices: ['1-3-2-4', '3-2-1-4', '3-1-4-2', '3-1-2-4'],
    explanation:
      'Step 1: Morning cause ("Morning humidity pools") → (3). Step 2: Afternoon effect ("those damp wooden crates") → (1). Step 3: Action marked by "therefore" → (2). Step 4: Outcome naming "This simple barrier" → (4). Order: 3-1-2-4.',
    correctIndex: 3,
  },
  {
    id: 'ver-038',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) Although its wings look delicate, the monarch butterfly migrates thousands of kilometers each autumn. (2) Cooler daylight cues the insect to stop reproducing and conserve energy for travel. (3) Along the route, it pauses at milkweed patches and blooming meadows to refuel with nectar. (4) After weeks of gliding on high winds, the travelers cluster together inside sheltered mountain forests.',
    choices: ['1-2-3-4', '2-1-3-4', '1-3-2-4', '1-2-4-3'],
    explanation:
      'Step 1: Topic introduction naming the monarch butterfly → (1). Step 2: Journey trigger ("Cooler daylight cues") → (2). Step 3: Mid-trip detail ("Along the route") → (3). Step 4: Destination ("After weeks of gliding") → (4). Order: 1-2-3-4.',
    correctIndex: 0,
  },
  {
    id: 'ver-039',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) In contrast, formal memoranda follow a fixed header listing date, recipient, subject, and sender. (2) Informal emails between coworkers often skip rigid headings and open with a quick greeting. (3) Choosing the right format ensures the reader understands the message’s urgency immediately. (4) Written workplace messages vary widely in tone and layout depending on their purpose.',
    choices: ['2-4-1-3', '4-1-2-3', '4-2-1-3', '4-2-3-1'],
    explanation:
      'Step 1: Broad topic sentence on message variation → (4). Step 2: First side of the comparison (informal emails) → (2). Step 3: Pivot using "In contrast" (formal memos) → (1). Step 4: Concluding takeaway → (3). Order: 4-2-1-3.',
    correctIndex: 2,
  },
  {
    id: 'ver-040',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'To form a coherent paragraph, which sentence should come SECOND? (1) In the final stage, quality testers inspect every seam for loose threads before boxing. (2) Locally woven abaca bags pass through three distinct stations before reaching the storefront. (3) Next, skilled artisans stitch the dried fibers together into sturdy tote patterns. (4) The process begins when harvesters strip and sun-dry raw abaca stalks into pale strands.',
    choices: ['Sentence 3', 'Sentence 4', 'Sentence 1', 'Sentence 2'],
    explanation:
      'Step 1: Intro identifying "three distinct stations" → (2). Step 2: Stage 1 ("The process begins") → (4). Step 3: Stage 2 ("Next, skilled artisans stitch the dried fibers") → (3). Step 4: Stage 3 ("In the final stage") → (1). Order: 2-4-3-1, so position 2 is Sentence 4.',
    correctIndex: 1,
  },
  {
    id: 'ver-041',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Paragraph Organization',
    question:
      'Arrange the sentences into a logical paragraph: (1) When the buzzer sounds, each pair switches roles so both partners practice active listening. (2) At the start of the workshop, participants pair up to discuss a common workplace challenge. (3) Finally, volunteers summarize one fresh idea their partner shared with the entire room. (4) For the first five minutes, one person speaks uninterrupted while the other takes brief notes.',
    choices: ['4-2-1-3', '2-1-4-3', '2-4-3-1', '2-4-1-3'],
    explanation:
      'Step 1: Opening ("At the start of the workshop") → (2). Step 2: First timed turn ("For the first five minutes") → (4). Step 3: Role reversal ("When the buzzer sounds, each pair switches roles") → (1). Step 4: Closing share-out ("Finally") → (3). Order: 2-4-1-3.',
    correctIndex: 3,
  },
  {
    id: 'ana-042',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows monthly barangay clearance releases (units) across five districts from January to June.\n\n| District | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| North | 42 | 48 | 45 | 50 | 55 | 60 | 300 |\n| South | 36 | 40 | 38 | 44 | 42 | 50 | 250 |\n| East | 28 | 30 | 32 | 35 | 37 | 38 | 200 |\n| West | 24 | 22 | 25 | 26 | 28 | 25 | 150 |\n| Central | 20 | 20 | 20 | 15 | 13 | 12 | 100 |\n| Total | 150 | 160 | 160 | 170 | 175 | 185 | 1,000 |\n\nWhat percentage of the overall total clearances was issued by the North district?',
    choices: ['30.0%', '25.0%', '32.5%', '28.0%'],
    explanation:
      'Step 1: Read the North district total (300) and the grand total (1,000). Step 2: Divide part by whole: 300 ÷ 1,000 = 0.30. Step 3: Convert to percentage: 0.30 × 100% = 30.0%.',
    correctIndex: 0,
  },
  {
    id: 'ana-043',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows monthly barangay clearance releases (units) across five districts from January to June.\n\n| District | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| North | 42 | 48 | 45 | 50 | 55 | 60 | 300 |\n| South | 36 | 40 | 38 | 44 | 42 | 50 | 250 |\n| East | 28 | 30 | 32 | 35 | 37 | 38 | 200 |\n| West | 24 | 22 | 25 | 26 | 28 | 25 | 150 |\n| Central | 20 | 20 | 20 | 15 | 13 | 12 | 100 |\n| Total | 150 | 160 | 160 | 170 | 175 | 185 | 1,000 |\n\nWhat was the percentage increase in total clearances across all districts from January to June (rounded to one decimal place)?',
    choices: ['18.9%', '21.5%', '23.3%', '25.0%'],
    explanation:
      'Step 1: Read the monthly totals: January = 150; June = 185. Step 2: Find the increase: 185 - 150 = 35. Step 3: Divide by the starting value (January): 35 ÷ 150 = 0.2333... ≈ 23.3%.',
    correctIndex: 2,
  },
  {
    id: 'ana-044',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows monthly barangay clearance releases (units) across five districts from January to June.\n\n| District | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| North | 42 | 48 | 45 | 50 | 55 | 60 | 300 |\n| South | 36 | 40 | 38 | 44 | 42 | 50 | 250 |\n| East | 28 | 30 | 32 | 35 | 37 | 38 | 200 |\n| West | 24 | 22 | 25 | 26 | 28 | 25 | 150 |\n| Central | 20 | 20 | 20 | 15 | 13 | 12 | 100 |\n| Total | 150 | 160 | 160 | 170 | 175 | 185 | 1,000 |\n\nWhat is the average (mean) monthly clearances issued by the South district over the six months (rounded to one decimal place)?',
    choices: ['40.0', '41.7', '42.5', '43.2'],
    explanation:
      'Step 1: Read the South district 6-month total: 36 + 40 + 38 + 44 + 42 + 50 = 250. Step 2: Divide by 6 months: 250 ÷ 6 = 41.666... ≈ 41.7.',
    correctIndex: 1,
  },
  {
    id: 'ana-045',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows monthly barangay clearance releases (units) across five districts from January to June.\n\n| District | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| North | 42 | 48 | 45 | 50 | 55 | 60 | 300 |\n| South | 36 | 40 | 38 | 44 | 42 | 50 | 250 |\n| East | 28 | 30 | 32 | 35 | 37 | 38 | 200 |\n| West | 24 | 22 | 25 | 26 | 28 | 25 | 150 |\n| Central | 20 | 20 | 20 | 15 | 13 | 12 | 100 |\n| Total | 150 | 160 | 160 | 170 | 175 | 185 | 1,000 |\n\nWhat is the simplest ratio of total clearances issued by the East district to total clearances issued by the West district?',
    choices: ['5 : 4', '3 : 2', '2 : 1', '4 : 3'],
    explanation:
      'Step 1: Read both district totals: East = 200; West = 150. Step 2: Write the ratio 200 : 150 and divide both terms by their GCD (50). Step 3: (200 ÷ 50) : (150 ÷ 50) = 4 : 3.',
    correctIndex: 3,
  },
  {
    id: 'ana-046',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows monthly barangay clearance releases (units) across five districts from January to June.\n\n| District | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| North | 42 | 48 | 45 | 50 | 55 | 60 | 300 |\n| South | 36 | 40 | 38 | 44 | 42 | 50 | 250 |\n| East | 28 | 30 | 32 | 35 | 37 | 38 | 200 |\n| West | 24 | 22 | 25 | 26 | 28 | 25 | 150 |\n| Central | 20 | 20 | 20 | 15 | 13 | 12 | 100 |\n| Total | 150 | 160 | 160 | 170 | 175 | 185 | 1,000 |\n\nBy how many units did Q2 (April–June) total clearances exceed Q1 (January–March) total clearances?',
    choices: ['50 units', '60 units', '65 units', '70 units'],
    explanation:
      'Step 1: Sum Q1 monthly totals: 150 + 160 + 160 = 470. Step 2: Sum Q2 monthly totals: 170 + 175 + 185 = 530. Step 3: Subtract Q1 from Q2: 530 - 470 = 60 units.',
    correctIndex: 1,
  },
  {
    id: 'ana-047',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows municipal solar generation (MWh) at four sites across four quarters.\n\n| Site | Q1 | Q2 | Q3 | Q4 | Total |\n| --- | --- | --- | --- | --- | --- |\n| Site A (Roof) | 120 | 150 | 140 | 110 | 520 |\n| Site B (Park) | 90 | 110 | 130 | 100 | 430 |\n| Site C (Dock) | 80 | 95 | 105 | 90 | 370 |\n| Site D (Hill) | 60 | 75 | 85 | 60 | 280 |\n| Total | 350 | 430 | 460 | 360 | 1,600 |\n\nExpressed as a decimal, what share of total annual generation came from Site A (Roof)?',
    choices: ['0.269', '0.294', '0.325', '0.350'],
    explanation:
      'Step 1: Read Site A annual total (520 MWh) and the grand total (1,600 MWh). Step 2: Divide part by whole: 520 ÷ 1,600 = 52 ÷ 160 = 13 ÷ 40 = 0.325.',
    correctIndex: 2,
  },
  {
    id: 'ana-048',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows municipal solar generation (MWh) at four sites across four quarters.\n\n| Site | Q1 | Q2 | Q3 | Q4 | Total |\n| --- | --- | --- | --- | --- | --- |\n| Site A (Roof) | 120 | 150 | 140 | 110 | 520 |\n| Site B (Park) | 90 | 110 | 130 | 100 | 430 |\n| Site C (Dock) | 80 | 95 | 105 | 90 | 370 |\n| Site D (Hill) | 60 | 75 | 85 | 60 | 280 |\n| Total | 350 | 430 | 460 | 360 | 1,600 |\n\nWhat was the percentage drop in Site D (Hill)’s output from Q3 to Q4 (rounded to one decimal place)?',
    choices: ['29.4%', '23.1%', '21.4%', '14.3%'],
    explanation:
      'Step 1: Read Site D values: Q3 = 85 MWh; Q4 = 60 MWh. Step 2: Compute the drop: 85 - 60 = 25 MWh. Step 3: Divide by Q3 output: 25 ÷ 85 = 0.2941... ≈ 29.4%.',
    correctIndex: 0,
  },
  {
    id: 'ana-049',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows municipal solar generation (MWh) at four sites across four quarters.\n\n| Site | Q1 | Q2 | Q3 | Q4 | Total |\n| --- | --- | --- | --- | --- | --- |\n| Site A (Roof) | 120 | 150 | 140 | 110 | 520 |\n| Site B (Park) | 90 | 110 | 130 | 100 | 430 |\n| Site C (Dock) | 80 | 95 | 105 | 90 | 370 |\n| Site D (Hill) | 60 | 75 | 85 | 60 | 280 |\n| Total | 350 | 430 | 460 | 360 | 1,600 |\n\nHow many more MWh did Site A (Roof) generate during the full year compared with Site D (Hill)?',
    choices: ['180 MWh', '200 MWh', '220 MWh', '240 MWh'],
    explanation:
      'Step 1: Read annual totals: Site A = 520 MWh; Site D = 280 MWh. Step 2: Subtract: 520 - 280 = 240 MWh.',
    correctIndex: 3,
  },
  {
    id: 'ana-050',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows municipal solar generation (MWh) at four sites across four quarters.\n\n| Site | Q1 | Q2 | Q3 | Q4 | Total |\n| --- | --- | --- | --- | --- | --- |\n| Site A (Roof) | 120 | 150 | 140 | 110 | 520 |\n| Site B (Park) | 90 | 110 | 130 | 100 | 430 |\n| Site C (Dock) | 80 | 95 | 105 | 90 | 370 |\n| Site D (Hill) | 60 | 75 | 85 | 60 | 280 |\n| Total | 350 | 430 | 460 | 360 | 1,600 |\n\nWhat is the average output per site (in MWh) during Q2?',
    choices: ['102.5 MWh', '107.5 MWh', '110.0 MWh', '115.0 MWh'],
    explanation:
      'Step 1: Sum or read the Q2 total: 150 + 110 + 95 + 75 = 430 MWh. Step 2: Divide by 4 sites: 430 ÷ 4 = 107.5 MWh.',
    correctIndex: 1,
  },
  {
    id: 'ana-051',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows municipal solar generation (MWh) at four sites across four quarters.\n\n| Site | Q1 | Q2 | Q3 | Q4 | Total |\n| --- | --- | --- | --- | --- | --- |\n| Site A (Roof) | 120 | 150 | 140 | 110 | 520 |\n| Site B (Park) | 90 | 110 | 130 | 100 | 430 |\n| Site C (Dock) | 80 | 95 | 105 | 90 | 370 |\n| Site D (Hill) | 60 | 75 | 85 | 60 | 280 |\n| Total | 350 | 430 | 460 | 360 | 1,600 |\n\nIf every 1 MWh earns ₱5,000 in grid credits, what is the total annual credit value generated by Site B (Park)?',
    choices: ['₱1,850,000', '₱2,050,000', '₱2,150,000', '₱2,600,000'],
    explanation:
      'Step 1: Read Site B annual output: 430 MWh. Step 2: Multiply by ₱5,000 per MWh: 430 × ₱5,000 = ₱2,150,000.',
    correctIndex: 2,
  },
  {
    id: 'ana-052',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows daily commuter ridership (passengers) across four bus routes from Monday to Friday.\n\n| Route | Mon | Tue | Wed | Thu | Fri | Total |\n| --- | --- | --- | --- | --- | --- | --- |\n| Route 1 (Coastal) | 420 | 410 | 430 | 440 | 500 | 2,200 |\n| Route 2 (Highland) | 300 | 320 | 310 | 330 | 340 | 1,600 |\n| Route 3 (Market) | 510 | 480 | 490 | 500 | 520 | 2,500 |\n| Route 4 (Campus) | 370 | 390 | 400 | 380 | 360 | 1,900 |\n| Total | 1,600 | 1,600 | 1,630 | 1,650 | 1,720 | 8,200 |\n\nWhat percentage of the 5-day grand total ridership was carried by Route 3 (Market) (rounded to one decimal place)?',
    choices: ['30.5%', '26.8%', '23.2%', '19.5%'],
    explanation:
      'Step 1: Read Route 3 total (2,500) and the grand total (8,200). Step 2: Divide: 2,500 ÷ 8,200 = 0.30487... Step 3: Convert to percentage: 0.30487... × 100% ≈ 30.5%.',
    correctIndex: 0,
  },
  {
    id: 'ana-053',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows daily commuter ridership (passengers) across four bus routes from Monday to Friday.\n\n| Route | Mon | Tue | Wed | Thu | Fri | Total |\n| --- | --- | --- | --- | --- | --- | --- |\n| Route 1 (Coastal) | 420 | 410 | 430 | 440 | 500 | 2,200 |\n| Route 2 (Highland) | 300 | 320 | 310 | 330 | 340 | 1,600 |\n| Route 3 (Market) | 510 | 480 | 490 | 500 | 520 | 2,500 |\n| Route 4 (Campus) | 370 | 390 | 400 | 380 | 360 | 1,900 |\n| Total | 1,600 | 1,600 | 1,630 | 1,650 | 1,720 | 8,200 |\n\nWhat is the median daily ridership on Route 1 (Coastal) from Monday to Friday?',
    choices: ['410', '420', '440', '430'],
    explanation:
      'Step 1: List Route 1 daily counts: 420, 410, 430, 440, 500. Step 2: Sort in ascending order: 410, 420, 430, 440, 500. Step 3: Select the middle (3rd) value: 430 passengers.',
    correctIndex: 3,
  },
  {
    id: 'ana-054',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows daily commuter ridership (passengers) across four bus routes from Monday to Friday.\n\n| Route | Mon | Tue | Wed | Thu | Fri | Total |\n| --- | --- | --- | --- | --- | --- | --- |\n| Route 1 (Coastal) | 420 | 410 | 430 | 440 | 500 | 2,200 |\n| Route 2 (Highland) | 300 | 320 | 310 | 330 | 340 | 1,600 |\n| Route 3 (Market) | 510 | 480 | 490 | 500 | 520 | 2,500 |\n| Route 4 (Campus) | 370 | 390 | 400 | 380 | 360 | 1,900 |\n| Total | 1,600 | 1,600 | 1,630 | 1,650 | 1,720 | 8,200 |\n\nOn Friday, Route 4 (Campus) carried what percentage of that day’s total ridership (rounded to one decimal place)?',
    choices: ['19.8%', '20.9%', '22.4%', '23.1%'],
    explanation:
      'Step 1: Read Friday values: Route 4 = 360; Friday total = 1,720. Step 2: Divide: 360 ÷ 1,720 = 0.2093... Step 3: Convert to percentage: 0.2093 × 100% ≈ 20.9%.',
    correctIndex: 1,
  },
  {
    id: 'ana-055',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows daily commuter ridership (passengers) across four bus routes from Monday to Friday.\n\n| Route | Mon | Tue | Wed | Thu | Fri | Total |\n| --- | --- | --- | --- | --- | --- | --- |\n| Route 1 (Coastal) | 420 | 410 | 430 | 440 | 500 | 2,200 |\n| Route 2 (Highland) | 300 | 320 | 310 | 330 | 340 | 1,600 |\n| Route 3 (Market) | 510 | 480 | 490 | 500 | 520 | 2,500 |\n| Route 4 (Campus) | 370 | 390 | 400 | 380 | 360 | 1,900 |\n| Total | 1,600 | 1,600 | 1,630 | 1,650 | 1,720 | 8,200 |\n\nWhat is the range of total daily ridership across the five weekdays?',
    choices: ['120 passengers', '90 passengers', '100 passengers', '150 passengers'],
    explanation:
      'Step 1: Identify the highest daily total (Friday = 1,720) and lowest daily total (Monday/Tuesday = 1,600). Step 2: Subtract: 1,720 - 1,600 = 120 passengers.',
    correctIndex: 0,
  },
  {
    id: 'ana-056',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows daily commuter ridership (passengers) across four bus routes from Monday to Friday.\n\n| Route | Mon | Tue | Wed | Thu | Fri | Total |\n| --- | --- | --- | --- | --- | --- | --- |\n| Route 1 (Coastal) | 420 | 410 | 430 | 440 | 500 | 2,200 |\n| Route 2 (Highland) | 300 | 320 | 310 | 330 | 340 | 1,600 |\n| Route 3 (Market) | 510 | 480 | 490 | 500 | 520 | 2,500 |\n| Route 4 (Campus) | 370 | 390 | 400 | 380 | 360 | 1,900 |\n| Total | 1,600 | 1,600 | 1,630 | 1,650 | 1,720 | 8,200 |\n\nWhat is the simplest ratio of Monday ridership on Route 2 (Highland) to Friday ridership on Route 1 (Coastal)?',
    choices: ['2 : 5', '3 : 4', '3 : 5', '4 : 5'],
    explanation:
      'Step 1: Read both values: Route 2 Monday = 300; Route 1 Friday = 500. Step 2: Write 300 : 500 and divide both terms by their GCD (100): 3 : 5.',
    correctIndex: 2,
  },
  {
    id: 'ana-057',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows six-month unit sales of office printers across five regions.\n\n| Region | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Region I | 28 | 35 | 32 | 40 | 42 | 48 | 225 |\n| Region II | 18 | 22 | 20 | 24 | 26 | 25 | 135 |\n| Region III | 45 | 42 | 48 | 50 | 55 | 60 | 300 |\n| Region IV | 30 | 31 | 35 | 36 | 38 | 40 | 210 |\n| Region V | 19 | 20 | 25 | 20 | 24 | 22 | 130 |\n| Total | 140 | 150 | 160 | 170 | 185 | 195 | 1,000 |\n\nExpressed as a decimal, what share of the overall 6-month total was sold in Region I?',
    choices: ['0.135', '0.225', '0.210', '0.300'],
    explanation:
      'Step 1: Read Region I total (225) and overall grand total (1,000). Step 2: Divide part by whole: 225 ÷ 1,000 = 0.225.',
    correctIndex: 1,
  },
  {
    id: 'ana-058',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows six-month unit sales of office printers across five regions.\n\n| Region | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Region I | 28 | 35 | 32 | 40 | 42 | 48 | 225 |\n| Region II | 18 | 22 | 20 | 24 | 26 | 25 | 135 |\n| Region III | 45 | 42 | 48 | 50 | 55 | 60 | 300 |\n| Region IV | 30 | 31 | 35 | 36 | 38 | 40 | 210 |\n| Region V | 19 | 20 | 25 | 20 | 24 | 22 | 130 |\n| Total | 140 | 150 | 160 | 170 | 185 | 195 | 1,000 |\n\nCombined sales of Region II and Region V represent what percentage of the grand total?',
    choices: ['22.5%', '24.0%', '25.5%', '26.5%'],
    explanation:
      'Step 1: Add Region II (135) and Region V (130): 135 + 130 = 265 units. Step 2: Divide by grand total (1,000): 265 ÷ 1,000 = 0.265 = 26.5%.',
    correctIndex: 3,
  },
  {
    id: 'ana-059',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows six-month unit sales of office printers across five regions.\n\n| Region | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Region I | 28 | 35 | 32 | 40 | 42 | 48 | 225 |\n| Region II | 18 | 22 | 20 | 24 | 26 | 25 | 135 |\n| Region III | 45 | 42 | 48 | 50 | 55 | 60 | 300 |\n| Region IV | 30 | 31 | 35 | 36 | 38 | 40 | 210 |\n| Region V | 19 | 20 | 25 | 20 | 24 | 22 | 130 |\n| Total | 140 | 150 | 160 | 170 | 185 | 195 | 1,000 |\n\nWhat is the average monthly unit sales in Region III over the six-month period?',
    choices: ['50 units', '45 units', '52 units', '55 units'],
    explanation:
      'Step 1: Read Region III total: 45 + 42 + 48 + 50 + 55 + 60 = 300 units. Step 2: Divide by 6 months: 300 ÷ 6 = 50 units.',
    correctIndex: 0,
  },
  {
    id: 'ana-060',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows six-month unit sales of office printers across five regions.\n\n| Region | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Region I | 28 | 35 | 32 | 40 | 42 | 48 | 225 |\n| Region II | 18 | 22 | 20 | 24 | 26 | 25 | 135 |\n| Region III | 45 | 42 | 48 | 50 | 55 | 60 | 300 |\n| Region IV | 30 | 31 | 35 | 36 | 38 | 40 | 210 |\n| Region V | 19 | 20 | 25 | 20 | 24 | 22 | 130 |\n| Total | 140 | 150 | 160 | 170 | 185 | 195 | 1,000 |\n\nIf Region IV sells 10% more units in July than it sold in June, how many units will it sell in July?',
    choices: ['41 units', '42 units', '44 units', '48 units'],
    explanation:
      'Step 1: Read Region IV sales in June: 40 units. Step 2: Compute 10% of 40: 40 × 0.10 = 4 units. Step 3: Add to June sales: 40 + 4 = 44 units.',
    correctIndex: 2,
  },
  {
    id: 'ana-061',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The table below shows six-month unit sales of office printers across five regions.\n\n| Region | Jan | Feb | Mar | Apr | May | Jun | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Region I | 28 | 35 | 32 | 40 | 42 | 48 | 225 |\n| Region II | 18 | 22 | 20 | 24 | 26 | 25 | 135 |\n| Region III | 45 | 42 | 48 | 50 | 55 | 60 | 300 |\n| Region IV | 30 | 31 | 35 | 36 | 38 | 40 | 210 |\n| Region V | 19 | 20 | 25 | 20 | 24 | 22 | 130 |\n| Total | 140 | 150 | 160 | 170 | 185 | 195 | 1,000 |\n\nBy how many percentage points does Region III’s share of the grand total exceed Region V’s share?',
    choices: ['13.0 percentage points', '15.0 percentage points', '16.5 percentage points', '17.0 percentage points'],
    explanation:
      'Step 1: Compute Region III share: 300 ÷ 1,000 = 30.0%. Step 2: Compute Region V share: 130 ÷ 1,000 = 13.0%. Step 3: Subtract: 30.0% - 13.0% = 17.0 percentage points.',
    correctIndex: 3,
  },
  {
    id: 'ana-062',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows a barangay’s ₱20,000,000 annual development budget breakdown.\n\n[PIE_CHART: Barangay Annual Development Budget (₱20,000,000)]\n- Infrastructure: 40.0%\n- Health Services: 25.0%\n- Education Support: 15.0%\n- Livelihood Programs: 12.0%\n- Disaster Preparedness: 8.0%\n[/PIE_CHART]\n\nIf the barangay reduces its Health Services allocation by 20%, how much money will be saved?',
    choices: ['₱1,000,000', '₱1,250,000', '₱2,000,000', '₱4,000,000'],
    explanation:
      'Step 1: Find the Health Services allocation: 25.0% × ₱20,000,000 = 0.25 × ₱20,000,000 = ₱5,000,000. Step 2: Compute 20% savings on that slice: 0.20 × ₱5,000,000 = ₱1,000,000.',
    correctIndex: 0,
  },
  {
    id: 'ana-063',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows a barangay’s ₱20,000,000 annual development budget breakdown.\n\n[PIE_CHART: Barangay Annual Development Budget (₱20,000,000)]\n- Infrastructure: 40.0%\n- Health Services: 25.0%\n- Education Support: 15.0%\n- Livelihood Programs: 12.0%\n- Disaster Preparedness: 8.0%\n[/PIE_CHART]\n\nWhat is the central angle (in degrees) of the Infrastructure sector on the pie chart?',
    choices: ['90°', '120°', '144°', '150°'],
    explanation:
      'Step 1: A full circle measures 360°. Step 2: Multiply the Infrastructure share (40.0% = 0.40) by 360°: 0.40 × 360° = 144°.',
    correctIndex: 2,
  },
  {
    id: 'ana-064',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows a barangay’s ₱20,000,000 annual development budget breakdown.\n\n[PIE_CHART: Barangay Annual Development Budget (₱20,000,000)]\n- Infrastructure: 40.0%\n- Health Services: 25.0%\n- Education Support: 15.0%\n- Livelihood Programs: 12.0%\n- Disaster Preparedness: 8.0%\n[/PIE_CHART]\n\nHow much more money is allocated to Health Services than to Livelihood Programs?',
    choices: ['₱2,400,000', '₱2,600,000', '₱3,000,000', '₱3,400,000'],
    explanation:
      'Step 1: Subtract the percentage shares: 25.0% - 12.0% = 13.0%. Step 2: Multiply by the total budget: 0.13 × ₱20,000,000 = ₱2,600,000 (check: ₱5,000,000 - ₱2,400,000 = ₱2,600,000).',
    correctIndex: 1,
  },
  {
    id: 'ana-065',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows a barangay’s ₱20,000,000 annual development budget breakdown.\n\n[PIE_CHART: Barangay Annual Development Budget (₱20,000,000)]\n- Infrastructure: 40.0%\n- Health Services: 25.0%\n- Education Support: 15.0%\n- Livelihood Programs: 12.0%\n- Disaster Preparedness: 8.0%\n[/PIE_CHART]\n\nWhat is the combined allocation for Education Support and Disaster Preparedness?',
    choices: ['₱3,600,000', '₱4,000,000', '₱4,200,000', '₱4,600,000'],
    explanation:
      'Step 1: Add the two percentage shares: 15.0% + 8.0% = 23.0%. Step 2: Multiply by the total budget: 0.23 × ₱20,000,000 = ₱4,600,000.',
    correctIndex: 3,
  },
  {
    id: 'ana-066',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows a barangay’s ₱20,000,000 annual development budget breakdown.\n\n[PIE_CHART: Barangay Annual Development Budget (₱20,000,000)]\n- Infrastructure: 40.0%\n- Health Services: 25.0%\n- Education Support: 15.0%\n- Livelihood Programs: 12.0%\n- Disaster Preparedness: 8.0%\n[/PIE_CHART]\n\nIf the Disaster Preparedness budget is increased by 25%, what will its new allocation be?',
    choices: ['₱1,850,000', '₱2,000,000', '₱2,100,000', '₱2,400,000'],
    explanation:
      'Step 1: Find the current Disaster Preparedness budget: 0.08 × ₱20,000,000 = ₱1,600,000. Step 2: Add a 25% increase: ₱1,600,000 × 0.25 = ₱400,000. Step 3: Total new allocation: ₱1,600,000 + ₱400,000 = ₱2,000,000.',
    correctIndex: 1,
  },
  {
    id: 'ana-067',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A cooperative prepared its ₱40,000,000 annual operating expense budget as shown in the pie chart below.\n\n[PIE_CHART: Cooperative Operating Expenses (₱40,000,000)]\n- Salaries and Wages: 45.0%\n- Raw Materials: 22.5%\n- Utilities: 15.0%\n- Logistics and Delivery: 10.0%\n- Administrative Fees: 7.5%\n[/PIE_CHART]\n\nIf the Utilities expense is cut by 15% next year, how much money will the cooperative save?',
    choices: ['₱600,000', '₱750,000', '₱900,000', '₱1,200,000'],
    explanation:
      'Step 1: Calculate current Utilities expense: 0.15 × ₱40,000,000 = ₱6,000,000. Step 2: Compute the 15% cut: 0.15 × ₱6,000,000 = ₱900,000.',
    correctIndex: 2,
  },
  {
    id: 'ana-068',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A cooperative prepared its ₱40,000,000 annual operating expense budget as shown in the pie chart below.\n\n[PIE_CHART: Cooperative Operating Expenses (₱40,000,000)]\n- Salaries and Wages: 45.0%\n- Raw Materials: 22.5%\n- Utilities: 15.0%\n- Logistics and Delivery: 10.0%\n- Administrative Fees: 7.5%\n[/PIE_CHART]\n\nWhat is the average monthly spending on Salaries and Wages?',
    choices: ['₱1,500,000', '₱1,200,000', '₱1,800,000', '₱2,000,000'],
    explanation:
      'Step 1: Find annual Salaries and Wages: 0.45 × ₱40,000,000 = ₱18,000,000. Step 2: Divide by 12 months: ₱18,000,000 ÷ 12 = ₱1,500,000 per month.',
    correctIndex: 0,
  },
  {
    id: 'ana-069',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A cooperative prepared its ₱40,000,000 annual operating expense budget as shown in the pie chart below.\n\n[PIE_CHART: Cooperative Operating Expenses (₱40,000,000)]\n- Salaries and Wages: 45.0%\n- Raw Materials: 22.5%\n- Utilities: 15.0%\n- Logistics and Delivery: 10.0%\n- Administrative Fees: 7.5%\n[/PIE_CHART]\n\nWhat is the simplest ratio of Raw Materials spending to Administrative Fees spending?',
    choices: ['2 : 1', '5 : 2', '4 : 1', '3 : 1'],
    explanation:
      'Step 1: Compare the percentages directly: 22.5% : 7.5%. Step 2: Divide both sides by 7.5: (22.5 ÷ 7.5) : (7.5 ÷ 7.5) = 3 : 1.',
    correctIndex: 3,
  },
  {
    id: 'ana-070',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A cooperative prepared its ₱40,000,000 annual operating expense budget as shown in the pie chart below.\n\n[PIE_CHART: Cooperative Operating Expenses (₱40,000,000)]\n- Salaries and Wages: 45.0%\n- Raw Materials: 22.5%\n- Utilities: 15.0%\n- Logistics and Delivery: 10.0%\n- Administrative Fees: 7.5%\n[/PIE_CHART]\n\nIf Logistics and Delivery is reduced by 10% and those savings are transferred to Raw Materials, what will the new Raw Materials budget be?',
    choices: ['₱9,400,000', '₱9,040,000', '₱9,600,000', '₱9,900,000'],
    explanation:
      'Step 1: Find current Logistics and Delivery: 0.10 × ₱40,000,000 = ₱4,000,000. Step 2: Calculate 10% savings: 0.10 × ₱4,000,000 = ₱400,000. Step 3: Find current Raw Materials: 0.225 × ₱40,000,000 = ₱9,000,000. Step 4: Add the transfer: ₱9,000,000 + ₱400,000 = ₱9,400,000.',
    correctIndex: 0,
  },
  {
    id: 'ana-071',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A cooperative prepared its ₱40,000,000 annual operating expense budget as shown in the pie chart below.\n\n[PIE_CHART: Cooperative Operating Expenses (₱40,000,000)]\n- Salaries and Wages: 45.0%\n- Raw Materials: 22.5%\n- Utilities: 15.0%\n- Logistics and Delivery: 10.0%\n- Administrative Fees: 7.5%\n[/PIE_CHART]\n\nWhat is the central angle of the Administrative Fees slice on the pie chart?',
    choices: ['21.6°', '24.0°', '27.0°', '30.0°'],
    explanation:
      'Step 1: Convert 7.5% to a decimal: 7.5% = 0.075. Step 2: Multiply by 360°: 0.075 × 360° = 27.0°.',
    correctIndex: 2,
  },
  {
    id: 'ana-072',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows the distribution of 12,000 cataloged books at a city library.\n\n[PIE_CHART: City Library Collection (12,000 Books)]\n- Fiction & Literature: 35.0%\n- Science & Technology: 20.0%\n- History & Social Studies: 18.0%\n- Reference & Law: 15.0%\n- Children’s Books: 12.0%\n[/PIE_CHART]\n\nHow many more books are in Fiction & Literature than in Science & Technology?',
    choices: ['1,500 books', '1,800 books', '2,100 books', '2,400 books'],
    explanation:
      'Step 1: Subtract the percentage shares: 35.0% - 20.0% = 15.0%. Step 2: Multiply by the total collection: 0.15 × 12,000 = 1,800 books.',
    correctIndex: 1,
  },
  {
    id: 'ana-073',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows the distribution of 12,000 cataloged books at a city library.\n\n[PIE_CHART: City Library Collection (12,000 Books)]\n- Fiction & Literature: 35.0%\n- Science & Technology: 20.0%\n- History & Social Studies: 18.0%\n- Reference & Law: 15.0%\n- Children’s Books: 12.0%\n[/PIE_CHART]\n\nIf 25% of the Reference & Law books are digitized and moved off-site, how many Reference & Law books remain on the shelves?',
    choices: ['450 books', '900 books', '1,200 books', '1,350 books'],
    explanation:
      'Step 1: Find total Reference & Law books: 0.15 × 12,000 = 1,800 books. Step 2: Keep the remaining 75% (100% - 25%): 0.75 × 1,800 = 1,350 books.',
    correctIndex: 3,
  },
  {
    id: 'ana-074',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows the distribution of 12,000 cataloged books at a city library.\n\n[PIE_CHART: City Library Collection (12,000 Books)]\n- Fiction & Literature: 35.0%\n- Science & Technology: 20.0%\n- History & Social Studies: 18.0%\n- Reference & Law: 15.0%\n- Children’s Books: 12.0%\n[/PIE_CHART]\n\nWhat is the combined central angle of Science & Technology and Children’s Books on the pie chart?',
    choices: ['115.2°', '108.0°', '118.8°', '126.0°'],
    explanation:
      'Step 1: Add the two shares: 20.0% + 12.0% = 32.0%. Step 2: Multiply by 360°: 0.32 × 360° = 115.2°.',
    correctIndex: 0,
  },
  {
    id: 'ana-075',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows the distribution of 12,000 cataloged books at a city library.\n\n[PIE_CHART: City Library Collection (12,000 Books)]\n- Fiction & Literature: 35.0%\n- Science & Technology: 20.0%\n- History & Social Studies: 18.0%\n- Reference & Law: 15.0%\n- Children’s Books: 12.0%\n[/PIE_CHART]\n\nWhat is the combined number of books in History & Social Studies and Children’s Books?',
    choices: ['3,000 books', '3,360 books', '3,600 books', '3,960 books'],
    explanation:
      'Step 1: Add both percentages: 18.0% + 12.0% = 30.0%. Step 2: Multiply by 12,000 total books: 0.30 × 12,000 = 3,600 books.',
    correctIndex: 2,
  },
  {
    id: 'ana-076',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'The pie chart below shows the distribution of 12,000 cataloged books at a city library.\n\n[PIE_CHART: City Library Collection (12,000 Books)]\n- Fiction & Literature: 35.0%\n- Science & Technology: 20.0%\n- History & Social Studies: 18.0%\n- Reference & Law: 15.0%\n- Children’s Books: 12.0%\n[/PIE_CHART]\n\nIf the library purchases 600 additional Science & Technology books, what will the new Science & Technology total be?',
    choices: ['2,800 books', '3,000 books', '3,200 books', '3,400 books'],
    explanation:
      'Step 1: Compute current Science & Technology books: 0.20 × 12,000 = 2,400 books. Step 2: Add the 600 new books: 2,400 + 600 = 3,000 books.',
    correctIndex: 1,
  },
  {
    id: 'ana-077',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A provincial hospital uses 250,000 kWh of electricity per month, distributed as shown in the pie chart below.\n\n[PIE_CHART: Monthly Hospital Energy Use (250,000 kWh)]\n- Air Conditioning: 48.0%\n- Medical Equipment: 24.0%\n- Lighting: 14.0%\n- Water Heating & Laundry: 8.0%\n- Office Electronics: 6.0%\n[/PIE_CHART]\n\nUpgrading to LED fixtures reduces Lighting energy use by 30%. How many kWh per month will be saved?',
    choices: ['7,500 kWh', '8,400 kWh', '9,800 kWh', '10,500 kWh'],
    explanation:
      'Step 1: Compute monthly Lighting consumption: 0.14 × 250,000 = 35,000 kWh. Step 2: Calculate 30% savings: 0.30 × 35,000 = 10,500 kWh per month.',
    correctIndex: 3,
  },
  {
    id: 'ana-078',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A provincial hospital uses 250,000 kWh of electricity per month, distributed as shown in the pie chart below.\n\n[PIE_CHART: Monthly Hospital Energy Use (250,000 kWh)]\n- Air Conditioning: 48.0%\n- Medical Equipment: 24.0%\n- Lighting: 14.0%\n- Water Heating & Laundry: 8.0%\n- Office Electronics: 6.0%\n[/PIE_CHART]\n\nIf electricity costs ₱10 per kWh, what is the hospital’s monthly electricity bill for Medical Equipment?',
    choices: ['₱600,000', '₱480,000', '₱500,000', '₱720,000'],
    explanation:
      'Step 1: Find monthly Medical Equipment usage: 0.24 × 250,000 = 60,000 kWh. Step 2: Multiply by ₱10 per kWh: 60,000 × ₱10 = ₱600,000.',
    correctIndex: 0,
  },
  {
    id: 'ana-079',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A provincial hospital uses 250,000 kWh of electricity per month, distributed as shown in the pie chart below.\n\n[PIE_CHART: Monthly Hospital Energy Use (250,000 kWh)]\n- Air Conditioning: 48.0%\n- Medical Equipment: 24.0%\n- Lighting: 14.0%\n- Water Heating & Laundry: 8.0%\n- Office Electronics: 6.0%\n[/PIE_CHART]\n\nWhat is the simplest ratio of Air Conditioning energy use to Office Electronics energy use?',
    choices: ['6 : 1', '7 : 1', '8 : 1', '9 : 1'],
    explanation:
      'Step 1: Compare the percentages directly: 48.0% : 6.0%. Step 2: Divide both terms by 6: (48 ÷ 6) : (6 ÷ 6) = 8 : 1.',
    correctIndex: 2,
  },
  {
    id: 'ana-080',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A provincial hospital uses 250,000 kWh of electricity per month, distributed as shown in the pie chart below.\n\n[PIE_CHART: Monthly Hospital Energy Use (250,000 kWh)]\n- Air Conditioning: 48.0%\n- Medical Equipment: 24.0%\n- Lighting: 14.0%\n- Water Heating & Laundry: 8.0%\n- Office Electronics: 6.0%\n[/PIE_CHART]\n\nWhat is the central angle of the Water Heating & Laundry sector on the pie chart?',
    choices: ['24.0°', '28.8°', '30.6°', '32.4°'],
    explanation:
      'Step 1: Convert 8.0% to a decimal: 8.0% = 0.08. Step 2: Multiply by 360°: 0.08 × 360° = 28.8°.',
    correctIndex: 1,
  },
  {
    id: 'ana-081',
    level: 'pro',
    subject: 'Analytical Ability',
    topic: 'Data Interpretation',
    question:
      'A provincial hospital uses 250,000 kWh of electricity per month, distributed as shown in the pie chart below.\n\n[PIE_CHART: Monthly Hospital Energy Use (250,000 kWh)]\n- Air Conditioning: 48.0%\n- Medical Equipment: 24.0%\n- Lighting: 14.0%\n- Water Heating & Laundry: 8.0%\n- Office Electronics: 6.0%\n[/PIE_CHART]\n\nIf Air Conditioning usage is reduced by 12.5% (one-eighth), what will the hospital’s new total monthly consumption be?',
    choices: ['220,000 kWh', '225,000 kWh', '230,000 kWh', '235,000 kWh'],
    explanation:
      'Step 1: Calculate current Air Conditioning usage: 0.48 × 250,000 = 120,000 kWh. Step 2: Find the 12.5% (1/8) reduction: 120,000 ÷ 8 = 15,000 kWh. Step 3: Subtract from the monthly total: 250,000 - 15,000 = 235,000 kWh.',
    correctIndex: 3,
  },
  {
    id: 'ver-042',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Pumasok siya ______ maaga upang makapaghanda ______ ulat para sa pulong ng komite.',
    choices: ['ng – nang', 'nang – ng', 'nang – nang', 'ng – ng'],
    explanation:
      'Ang unang patlang ay sumasagot sa tanong na "paano/kailan pumasok?" kaya pang-abay na "nang" ang tama ("nang maaga"). Ang ikalawang patlang ay pananda ng tuwirang layon na pangngalang "ulat" kaya "ng" ang tama ("ng ulat").',
    correctIndex: 1,
  },
  {
    id: 'ver-043',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Naglakad sila ______ mabilis ______ dumating ang malakas na buhos ng ulan.',
    choices: ['ng – ng', 'ng – nang', 'nang – nang', 'nang – ng'],
    explanation:
      'Sa unang patlang, ang "mabilis" ay naglalarawan sa kilos na "naglakad" (pang-abay na pamaraan) kaya "nang". Sa ikalawang patlang, ang salita ay katumbas ng "noong" (kailan dumating) kaya "nang" din ang wasto.',
    correctIndex: 2,
  },
  {
    id: 'ver-044',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Sumama sa outreach program ang bagong empleyado, at inaasahang dadalo ______ ang kaniyang superbisor.',
    choices: ['rin', 'din', 'raw', 'daw'],
    explanation:
      'Ang diwa ng pangungusap ay "also/pati" (hindi sabi-sabi), kaya pumili lamang sa "din" o "rin". Ang sinusundang salitang "dadalo" ay nagtatapos sa patinig na "o", kaya "rin" ang wastong anyo.',
    correctIndex: 0,
  },
  {
    id: 'ver-045',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Ayon sa anunsiyo, ipagpapaliban ______ ang pagsusulit sa susunod na Linggo dahil sa bagyo.',
    choices: ['rin', 'raw', 'din', 'daw'],
    explanation:
      'Ang pahayag ay impormasyong narinig o galing sa iba ("Ayon sa anunsiyo"), kaya "daw" o "raw" ang angkop. Ang sinusundang salitang "ipagpapaliban" ay nagtatapos sa katinig na "n", kaya "daw" ang tama.',
    correctIndex: 3,
  },
  {
    id: 'ver-046',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Maaari mo nang ilagay ang mga dokumento ______ sa ibabaw ng mesa ng kalihim.',
    choices: ['dito', 'rito', 'roon', 'doon'],
    explanation:
      'Ang lugar na tinutukoy ay malapit sa nagsasalita (katumbas ng "here"), kaya "dito" o "rito". Dahil ang sinusundang salitang "dokumento" ay nagtatapos sa patinig na "o", ang pamantayang gamit ay "rito".',
    correctIndex: 1,
  },
  {
    id: 'ver-047',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: ______ ba tayong sapat na badyet para sa seminar? Oo, ______ pang natitirang pondo mula sa unang kwarter.',
    choices: ['Mayroon – mayroon', 'May – may', 'May – mayroon', 'Mayroon – may'],
    explanation:
      'Kapag ang patlang ay sinusundan ng katagang gaya ng "ba" o "pa" (pang), "mayroon" ang dapat gamitin. Parehong sinusundan ng kataga ("ba" at "pang") ang dalawang patlang kaya "Mayroon – mayroon".',
    correctIndex: 0,
  },
  {
    id: 'ver-048',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: ______ bagong tuntunin ang opisina, kaya ______ ako dapat gawing pagbabago sa ulat.',
    choices: ['Mayroon – may', 'Mayroon – mayroon', 'May – mayroon', 'May – may'],
    explanation:
      'Ang unang patlang ay sinusundan ng pariralang pangngalan ("bagong tuntunin"), kaya "May". Ang ikalawang patlang ay sinusundan ng panghalip panao ("ako"), kaya "mayroon".',
    correctIndex: 2,
  },
  {
    id: 'ver-049',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Tatanungin ko muna ang aking tagapayo ______ maaari ______ isumite ang papel nang maaga.',
    choices: ['kong – kung', 'kong – kong', 'kung – kung', 'kung – kong'],
    explanation:
      'Ang unang patlang ay pangatnig na panubali (katumbas ng "if" / "whether"), kaya "kung". Ang ikalawang patlang ay panghalip na "ko" na may pang-angkop na "-ng", kaya "kong".',
    correctIndex: 3,
  },
  {
    id: 'ver-050',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Isara mo nang marahan ang ______ dahil nakaharang sa ______ ang malaking kahon ng papel.',
    choices: ['pintuan – pinto', 'pinto – pintuan', 'pinto – pinto', 'pintuan – pintuan'],
    explanation:
      'Ang mismong bahaging isinasara o binubuksan ay ang "pinto". Ang espasyo o lagusang kinakabitan ng pinto na nahaharangan ng kahon ay ang "pintuan".',
    correctIndex: 1,
  },
  {
    id: 'ver-051',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Huwag kang magmadali sa pag-akyat sa ______ dahil may mga lumang baitang sa ______ ng gusali.',
    choices: ['hagdan – hagdanan', 'hagdanan – hagdan', 'hagdan – hagdan', 'hagdanan – hagdanan'],
    explanation:
      'Ang mismong mga baitang na inaakyatan ay tinatawag na "hagdan". Ang bahagi ng gusali na kinalalagyan ng mga baitang ay ang "hagdanan".',
    correctIndex: 0,
  },
  {
    id: 'ver-052',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: ______ mo ng malinis na basahan ang natapong kape, saka mo ______ ng waks ang mesa.',
    choices: ['Pahiran – pahirin', 'Pahirin – pahirin', 'Pahirin – pahiran', 'Pahiran – pahiran'],
    explanation:
      'Upang alisin o punasin ang natapong kape, gamitin ang "pahirin". Upang lagyan ng waks ang ibabaw ng mesa, gamitin ang "pahiran".',
    correctIndex: 2,
  },
  {
    id: 'ver-053',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Pakisuyong ______ mo ang bakuran at ______ ang mga tuyong dahon bago dumating ang mga bisita.',
    choices: ['walisin – walisan', 'walisin – walisin', 'walisan – walisan', 'walisan – walisin'],
    explanation:
      'Ang "walisan" ay tumutukoy sa lugar na lilinisin ("ang bakuran"). Ang "walisin" ay tumutukoy sa mismong dumi o bagay na aalisin ("ang mga tuyong dahon").',
    correctIndex: 3,
  },
  {
    id: 'ver-054',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Nais naming ______ ang bagong sistema ng pag-file upang malaman kung mas mabilis ito kaysa luma.',
    choices: ['subukan', 'subukin', 'subukanan', 'subok'],
    explanation:
      'Pag-ibahin ang kahulugan: "subukin" = suriin ang husay o bisa ng isang bagay; "subukan" = manmanan nang palihim. Dahil sinusuri ang bilis ng sistema ng pag-file, "subukin" ang tama.',
    correctIndex: 1,
  },
  {
    id: 'ver-055',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Bago ka umalis ng tanggapan, ______ mo ng maikling paalala ang kapalit mo para sa susunod na turno.',
    choices: ['iwanan', 'iwan', 'iniwan', 'iwanang'],
    explanation:
      'Ang "iwan" ay umalis nang hindi kasama ang isang tao o bagay. Ang "iwanan" ay magbigay o maglagay ng bagay ("maikling paalala") para sa isang tao ("ang kapalit mo"), kaya "iwanan" ang wasto.',
    correctIndex: 0,
  },
  {
    id: 'ver-056',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Ayon sa siruhano, kailangang ______ agad ang apendiks ng pasyente upang hindi ito pumutok.',
    choices: ['operahan', 'inoperahan', 'operahin', 'maoperahan'],
    explanation:
      'Ang "operahin" ay ginagamit kapag ang tuon ay tiyak na bahagi ng katawan o sakit ("ang apendiks"). Ang "operahan" ay ginagamit kapag ang tuon ay ang mismong tao o pasyente.',
    correctIndex: 2,
  },
  {
    id: 'ver-057',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: ______ mo ang payo ng iyong guro at ______ mo ang kaniyang dinaanan papunta sa silid-aklatan.',
    choices: ['Sundan – sundin', 'Sundan – sundan', 'Sundin – sundin', 'Sundin – sundan'],
    explanation:
      'Sa pagtalima sa payo o tuntunin, gamitin ang "sundin" ("Sundin mo ang payo"). Sa pagsunod sa bakas o direksiyon ng dinaanan, gamitin ang "sundan" ("sundan mo ang kaniyang dinaanan").',
    correctIndex: 3,
  },
  {
    id: 'ver-058',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Dumating nang maaga ______ Bea at Carlo dala ang mga kopya ng kontrata na inihanda ______ Atty. Santos at Bb. Reyes.',
    choices: ['sina – nila', 'sina – nina', 'sila – nila', 'sila – nina'],
    explanation:
      'Ang "sila" at "nila" ay mga panghalip panao na hindi dapat sinusundan ng tiyak na pangalan ng tao. Dahil parehong tiyak na pangalan ang sumusunod ("Bea at Carlo"; "Atty. Santos at Bb. Reyes"), "sina – nina" ang tama.',
    correctIndex: 1,
  },
  {
    id: 'ver-059',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Wala siyang ibang hangad ______ ang matulungan ang kaniyang mga magulang na makabangon sa kahirapan.',
    choices: ['kundi', 'kung di', 'kungdi', 'kundiyan'],
    explanation:
      'Ang "kundi" ay iisang salitang pangatnig na nangangahulugang "maliban sa" o "kundi lamang". Ang "kung di" ay pinaikling "kung hindi" (if not), na hindi akma sa diwa ng pangungusap.',
    correctIndex: 0,
  },
  {
    id: 'ver-060',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: ______ mo ang alikabok sa estante at saka mo ______ ang salamin ng bintana.',
    choices: ['Punasan – punasin', 'Punasin – punasin', 'Punasin – punasan', 'Punasan – punasan'],
    explanation:
      'Gamitin ang "punasin" kapag ang tinutukoy ay ang dumi o bagay na aalisin ("ang alikabok"). Gamitin ang "punasan" kapag ang tinutukoy ay ang ibabaw o bagay na lilinisin ("ang salamin ng bintana").',
    correctIndex: 2,
  },
  {
    id: 'ver-061',
    level: 'both',
    subject: 'Verbal Ability',
    topic: 'Filipino',
    question:
      'Wastong gamit ng salita: Bilang bagong empleyadong ______, ayaw niyang ______ ang pagkakataong makapaglingkod sa bayan.',
    choices: [
      'tiga-Davao – bitawan',
      'taga-Davao – bitawan',
      'tiga-Davao – bitiwan',
      'taga-Davao – bitiwan',
    ],
    explanation:
      'Ang pamantayang unlapi para sa pinagmulang lugar ay "taga-" (hindi "tiga-"), kaya "taga-Davao". Ang "bitiwan" (mula sa "bitiw") ay nangangahulugang pakawalan o isuko (tulad ng pagkakataon); ang "bitawan" ay pook ng sabong.',
    correctIndex: 3,
  },
  // Added Numerical Ability (both) — Number Sequence (+7) & Word Problem (+7)
  {
    id: 'num-043',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 4, 9, 19, 39, 79, ___?',
    choices: ['149', '159', '169', '179'],
    explanation:
      'Step 1: Find the rule between consecutive terms: 4 × 2 + 1 = 9; 9 × 2 + 1 = 19; 19 × 2 + 1 = 39; 39 × 2 + 1 = 79. Step 2: Apply the same rule to 79: 79 × 2 + 1 = 158 + 1 = 159.',
    correctIndex: 1,
  },
  {
    id: 'num-044',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 2, 6, 12, 20, 30, 42, ___?',
    choices: ['52', '54', '56', '60'],
    explanation:
      'Step 1: Compute the differences between consecutive terms: 6 − 2 = 4, 12 − 6 = 6, 20 − 12 = 8, 30 − 20 = 10, 42 − 30 = 12. Step 2: The difference increases by 2 each step, so the next difference is 12 + 2 = 14. Step 3: 42 + 14 = 56.',
    correctIndex: 2,
  },
  {
    id: 'num-045',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 100, 96, 88, 76, 60, ___?',
    choices: ['36', '40', '44', '48'],
    explanation:
      'Step 1: Compute the step changes: 96 − 100 = −4, 88 − 96 = −8, 76 − 88 = −12, 60 − 76 = −16. Step 2: Each drop grows by 4, so the next change is −20. Step 3: 60 − 20 = 40.',
    correctIndex: 1,
  },
  {
    id: 'num-046',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 1, 4, 9, 16, 25, 36, ___?',
    choices: ['42', '48', '49', '64'],
    explanation:
      'Step 1: Notice these are consecutive perfect squares: 1² = 1, 2² = 4, 3² = 9, 4² = 16, 5² = 25, 6² = 36. Step 2: The next term is 7² = 7 × 7 = 49.',
    correctIndex: 2,
  },
  {
    id: 'num-047',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 3, 5, 9, 17, 33, ___?',
    choices: ['49', '57', '65', '66'],
    explanation:
      'Step 1: Find the differences: 5 − 3 = 2, 9 − 5 = 4, 17 − 9 = 8, 33 − 17 = 16. Step 2: The differences double each time, so the next difference is 16 × 2 = 32. Step 3: 33 + 32 = 65.',
    correctIndex: 2,
  },
  {
    id: 'num-048',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 81, 27, 54, 18, 36, 12, ___?',
    choices: ['4', '18', '24', '36'],
    explanation:
      'Step 1: Check the alternating operations: 81 ÷ 3 = 27, 27 × 2 = 54, 54 ÷ 3 = 18, 18 × 2 = 36, 36 ÷ 3 = 12. Step 2: The next operation is × 2: 12 × 2 = 24.',
    correctIndex: 2,
  },
  {
    id: 'num-049',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Number Sequence',
    question: 'What number comes next in the sequence: 5, 8, 13, 21, 34, ___?',
    choices: ['47', '52', '55', '60'],
    explanation:
      'Step 1: Each term equals the sum of the two previous terms: 5 + 8 = 13, 8 + 13 = 21, 13 + 21 = 34. Step 2: Next term = 21 + 34 = 55.',
    correctIndex: 2,
  },
  {
    id: 'num-050',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A barong shirt originally priced at ₱850 is placed on a 20% discount sale. What is its sale price?',
    choices: ['₱650', '₱680', '₱700', '₱720'],
    explanation:
      'Step 1: Compute the discount amount: 20% of ₱850 = 0.20 × 850 = ₱170. Step 2: Subtract the discount from the original price: ₱850 − ₱170 = ₱680.',
    correctIndex: 1,
  },
  {
    id: 'num-051',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Two buses leave the same terminal at the same time in opposite directions at 55 km/h and 65 km/h. How far apart are they after 2.5 hours?',
    choices: ['250 km', '275 km', '300 km', '325 km'],
    explanation:
      'Step 1: Since they travel in opposite directions, add their speeds: 55 + 65 = 120 km/h. Step 2: Multiply combined speed by time: 120 × 2.5 = 300 km.',
    correctIndex: 2,
  },
  {
    id: 'num-052',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'In a barangay assembly of 120 residents, the ratio of women to men is 7 : 5. How many women attended?',
    choices: ['50', '60', '70', '84'],
    explanation:
      'Step 1: Sum the ratio parts: 7 + 5 = 12 parts. Step 2: Value of 1 part = 120 ÷ 12 = 10 residents. Step 3: Number of women = 7 × 10 = 70.',
    correctIndex: 2,
  },
  {
    id: 'num-053',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Ana can encode a monthly report in 6 hours, and Ben can encode the same report in 3 hours. Working together at those rates, how many hours will they take to finish it?',
    choices: ['1.5 hours', '2 hours', '3 hours', '4.5 hours'],
    explanation:
      'Step 1: Add their hourly work rates: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 of the report per hour. Step 2: Take the reciprocal to get total time: 1 ÷ (1/2) = 2 hours.',
    correctIndex: 1,
  },
  {
    id: 'num-054',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A rectangular community garden is 18 meters long and 12 meters wide. If fencing costs ₱150 per meter, how much will it cost to fence its entire perimeter?',
    choices: ['₱4,500', '₱6,000', '₱8,400', '₱9,000'],
    explanation:
      'Step 1: Compute the perimeter: P = 2 × (length + width) = 2 × (18 + 12) = 2 × 30 = 60 meters. Step 2: Multiply by the cost per meter: 60 × ₱150 = ₱9,000.',
    correctIndex: 3,
  },
  {
    id: 'num-055',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'Carlo scored 84, 78, 92, and 86 on four quizzes. What score must he earn on the fifth quiz to reach an exact average of 85?',
    choices: ['82', '85', '87', '90'],
    explanation:
      'Step 1: Find the target total for 5 quizzes: 5 × 85 = 425. Step 2: Sum the first four scores: 84 + 78 + 92 + 86 = 340. Step 3: Subtract: 425 − 340 = 85.',
    correctIndex: 1,
  },
  {
    id: 'num-056',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Word Problem',
    question:
      'A cooperative invested ₱20,000 at 6% simple annual interest. What is the total amount (principal plus interest) after 3 years?',
    choices: ['₱21,200', '₱23,000', '₱23,600', '₱26,000'],
    explanation:
      'Step 1: Calculate simple interest: I = P × r × t = 20,000 × 0.06 × 3 = ₱3,600. Step 2: Add interest to principal: ₱20,000 + ₱3,600 = ₱23,600.',
    correctIndex: 2,
  },
  // Added Numerical Ability (both) — Basic Operations (+20)
  {
    id: 'num-057',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Evaluate: 24 + 6 × (9 - 4) ÷ 3',
    choices: ['30', '34', '44', '50'],
    explanation:
      'Step 1: Compute inside parentheses: 9 - 4 = 5. Step 2: Perform multiplication and division left to right: 6 × 5 = 30, then 30 ÷ 3 = 10. Step 3: Add: 24 + 10 = 34.',
    correctIndex: 1,
  },
  {
    id: 'num-058',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Evaluate: 5² - 3 × (4 + 2) + 8 ÷ 2',
    choices: ['7', '11', '19', '27'],
    explanation:
      'Step 1: Compute inside parentheses: 4 + 2 = 6. Step 2: Evaluate the exponent: 5² = 25. Step 3: Perform multiplication and division: 3 × 6 = 18 and 8 ÷ 2 = 4. Step 4: Add and subtract left to right: 25 - 18 + 4 = 7 + 4 = 11.',
    correctIndex: 1,
  },
  {
    id: 'num-059',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Evaluate: 48 ÷ 6 × 2 + 5 × (10 - 7)',
    choices: ['19', '27', '31', '39'],
    explanation:
      'Step 1: Compute inside parentheses: 10 - 7 = 3. Step 2: Perform division and multiplication left to right: 48 ÷ 6 = 8, then 8 × 2 = 16; also 5 × 3 = 15. Step 3: Add: 16 + 15 = 31.',
    correctIndex: 2,
  },
  {
    id: 'num-060',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Evaluate: 2 × [18 - 3 × (2 + 1)] + 6',
    choices: ['18', '24', '30', '96'],
    explanation:
      'Step 1: Compute the innermost parentheses: 2 + 1 = 3. Step 2: Multiply inside brackets: 3 × 3 = 9. Step 3: Subtract inside brackets: 18 - 9 = 9. Step 4: Multiply and add: 2 × 9 + 6 = 18 + 6 = 24.',
    correctIndex: 1,
  },
  {
    id: 'num-061',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'By how much must 8.375 be increased to reach 20?',
    choices: ['11.375', '11.625', '12.375', '12.625'],
    explanation:
      'Step 1: Rewrite 20 as 20.000 to align decimal places. Step 2: Subtract: 20.000 - 8.375 = 11.625. Step 3: Check by adding back: 8.375 + 11.625 = 20.000.',
    correctIndex: 1,
  },
  {
    id: 'num-062',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: 14.5 - 3.86 + 2.14',
    choices: ['8.50', '10.64', '12.68', '12.78'],
    explanation:
      'Step 1: Align decimals and subtract left to right: 14.50 - 3.86 = 10.64. Step 2: Add 2.14: 10.64 + 2.14 = 12.78.',
    correctIndex: 3,
  },
  {
    id: 'num-063',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'What is the difference between 12 and 4.085?',
    choices: ['7.085', '7.915', '8.085', '8.915'],
    explanation:
      'Step 1: Rewrite 12 as 12.000 to align three decimal places. Step 2: Subtract: 12.000 - 4.085 = 7.915. Step 3: Check: 4.085 + 7.915 = 12.000.',
    correctIndex: 1,
  },
  {
    id: 'num-064',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: 0.96 ÷ 0.8',
    choices: ['0.012', '0.12', '1.2', '12'],
    explanation:
      'Step 1: Shift both decimal points 1 place right so the divisor is a whole number: 9.6 ÷ 8. Step 2: Divide: 9.6 ÷ 8 = 1.2.',
    correctIndex: 2,
  },
  {
    id: 'num-065',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: 0.6 × 0.04',
    choices: ['0.0024', '0.024', '0.24', '2.4'],
    explanation:
      'Step 1: Multiply ignoring decimals: 6 × 4 = 24. Step 2: Count total decimal places: 1 + 2 = 3 places. Step 3: Place the decimal point: 0.024.',
    correctIndex: 1,
  },
  {
    id: 'num-066',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: 2.5 × 0.16',
    choices: ['0.04', '0.4', '4.0', '40'],
    explanation:
      'Step 1: Multiply ignoring decimals: 25 × 16 = 400. Step 2: Count total decimal places: 1 + 2 = 3 places. Step 3: Place the decimal point: 0.400 = 0.4.',
    correctIndex: 1,
  },
  {
    id: 'num-067',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: (1.5 × 0.6) ÷ 0.09',
    choices: ['0.1', '1', '10', '100'],
    explanation:
      'Step 1: Multiply inside parentheses: 1.5 × 0.6 = 0.9. Step 2: Shift both decimal points 2 places right: 90 ÷ 9. Step 3: Divide: 90 ÷ 9 = 10.',
    correctIndex: 2,
  },
  {
    id: 'num-068',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'What is the sum of \\frac{2}{5} + \\frac{3}{4}?',
    choices: ['\\frac{5}{9}', '\\frac{6}{20}', '1\\frac{1}{20}', '1\\frac{3}{20}'],
    explanation:
      'Step 1: Find the LCD of 5 and 4, which is 20. Step 2: Convert both fractions: \\frac{2}{5} = \\frac{8}{20} and \\frac{3}{4} = \\frac{15}{20}. Step 3: Add: \\frac{8}{20} + \\frac{15}{20} = \\frac{23}{20} = 1\\frac{3}{20}.',
    correctIndex: 3,
  },
  {
    id: 'num-069',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: \\frac{5}{6} - \\frac{3}{8}',
    choices: ['\\frac{1}{4}', '\\frac{7}{24}', '\\frac{11}{24}', '\\frac{13}{24}'],
    explanation:
      'Step 1: Find the LCD of 6 and 8, which is 24. Step 2: Convert both fractions: \\frac{5}{6} = \\frac{20}{24} and \\frac{3}{8} = \\frac{9}{24}. Step 3: Subtract: \\frac{20}{24} - \\frac{9}{24} = \\frac{11}{24}.',
    correctIndex: 2,
  },
  {
    id: 'num-070',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: \\frac{5}{6} × \\frac{9}{10}',
    choices: ['\\frac{1}{2}', '\\frac{5}{8}', '\\frac{3}{4}', '\\frac{4}{5}'],
    explanation:
      'Step 1: Cross-cancel common factors: 5 and 10 divide by 5 (giving 1 and 2); 9 and 6 divide by 3 (giving 3 and 2). Step 2: Multiply the reduced fractions: \\frac{1}{2} × \\frac{3}{2} = \\frac{3}{4}.',
    correctIndex: 2,
  },
  {
    id: 'num-071',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Compute: \\frac{5}{8} ÷ \\frac{5}{16}',
    choices: ['\\frac{1}{2}', '1', '2', '4'],
    explanation:
      'Step 1: Keep the first fraction, change division to multiplication, and flip the second fraction: \\frac{5}{8} × \\frac{16}{5}. Step 2: Cross-cancel: 5 cancels with 5 (giving 1 and 1), and 16 ÷ 8 = 2. Step 3: Multiply: 1 × 2 = 2.',
    correctIndex: 2,
  },
  {
    id: 'num-072',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'What is 35% of 160?',
    choices: ['48', '52', '56', '64'],
    explanation:
      'Step 1: Convert 35% to decimal form: 0.35. Step 2: Break it down: 30% of 160 = 48 and 5% of 160 = 8. Step 3: Add: 48 + 8 = 56.',
    correctIndex: 2,
  },
  {
    id: 'num-073',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: '18 is what percent of 72?',
    choices: ['18%', '20%', '25%', '30%'],
    explanation:
      'Step 1: Write the ratio as a fraction: \\frac{18}{72}. Step 2: Simplify by dividing numerator and denominator by 18: \\frac{1}{4} = 0.25. Step 3: Convert to a percentage: 0.25 × 100% = 25%.',
    correctIndex: 2,
  },
  {
    id: 'num-074',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'What is 320 increased by 12.5%?',
    choices: ['340', '350', '352', '360'],
    explanation:
      'Step 1: Recognize that 12.5% equals \\frac{1}{8}. Step 2: Compute the increase: \\frac{1}{8} × 320 = 40. Step 3: Add the increase to the original value: 320 + 40 = 360.',
    correctIndex: 3,
  },
  {
    id: 'num-075',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Evaluate: (\\frac{3}{4} - \\frac{1}{2}) ÷ (\\frac{3}{4} + \\frac{1}{2})',
    choices: ['\\frac{1}{5}', '\\frac{1}{4}', '\\frac{4}{5}', '5'],
    explanation:
      'Step 1: Simplify the first bracket using LCD 4: \\frac{3}{4} - \\frac{2}{4} = \\frac{1}{4}. Step 2: Simplify the second bracket using LCD 4: \\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}. Step 3: Divide by multiplying by the reciprocal: \\frac{1}{4} × \\frac{4}{5} = \\frac{1}{5}.',
    correctIndex: 0,
  },
  {
    id: 'num-076',
    level: 'both',
    subject: 'Numerical Ability',
    topic: 'Basic Operations',
    question: 'Evaluate: (2\\frac{1}{2} + \\frac{3}{4}) × \\frac{4}{13}',
    choices: ['\\frac{1}{2}', '\\frac{13}{16}', '1', '1\\frac{1}{4}'],
    explanation:
      'Step 1: Convert the mixed number to an improper fraction: 2\\frac{1}{2} = \\frac{5}{2} = \\frac{10}{4}. Step 2: Add inside parentheses: \\frac{10}{4} + \\frac{3}{4} = \\frac{13}{4}. Step 3: Multiply by \\frac{4}{13}: \\frac{13}{4} × \\frac{4}{13} = 1.',
    correctIndex: 2,
  },
  // Added Clerical Ability (subpro) — Alphabetical Filing (+10), Spelling (+10), Clerical Operations (+10)
  {
    id: 'cle-022',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which of the following names should come FIRST?',
    choices: ['Cruz, Ramon A.', 'Cruz, Ramona', 'Cruz, Ramon', 'Cruz, Ramon Alberto'],
    explanation:
      'Step 1: Unit 1 ("Cruz") is identical for all entries. Step 2: Compare Unit 2: "Ramon" comes before "Ramona" (nothing comes before something). Step 3: Among the "Ramon" entries, no middle initial comes first, so "Cruz, Ramon" is first.',
    correctIndex: 2,
  },
  {
    id: 'cle-023',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which of the following names should come SECOND?',
    choices: ['Santos, Elena', 'Santos, Eduardo', 'Santos, E. M.', 'Santos, Ernesto'],
    explanation:
      'Step 1: Unit 1 ("Santos") is the same. Step 2: Sort Unit 2 using the nothing-before-something rule: (1) E. M., (2) Eduardo, (3) Elena, (4) Ernesto. Step 3: Therefore, "Santos, Eduardo" is second.',
    correctIndex: 1,
  },
  {
    id: 'cle-024',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which business name should come FIRST?',
    choices: ['The Ayala Clinic', 'Baguio Optics', 'The Arco Pharmacy', 'Alabang Dental'],
    explanation:
      'Step 1: Disregard the initial article "The" when indexing. Step 2: Compare the first key words: Alabang, Arco, Ayala, Baguio. Step 3: Alphabetical order places "Alabang Dental" first.',
    correctIndex: 3,
  },
  {
    id: 'cle-025',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which of the following names should come LAST?',
    choices: ['Dela Cruz, Ana', 'De Jesus, Mark', 'Delgado, Jose', 'De Leon, Carla'],
    explanation:
      'Step 1: Treat surname prefixes as part of Unit 1: De Jesus, Dela Cruz, De Leon, Delgado. Step 2: Compare letter by letter: "dejesus" < "delacruz" < "deleon" < "delgado". Step 3: Therefore, "Delgado, Jose" is last.',
    correctIndex: 2,
  },
  {
    id: 'cle-026',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically (disregarding courtesy and professional titles), which name should come FIRST?',
    choices: ['Dr. Mateo Reyes', 'Engr. Paolo Reyes', 'Atty. Carlo Reyes', 'Mayor Luis Reyes'],
    explanation:
      'Step 1: Disregard titles (Dr., Engr., Atty., Mayor) and index by surname ("Reyes"). Step 2: Sort by first name: Carlo, Luis, Mateo, Paolo. Step 3: Therefore, "Atty. Carlo Reyes" is placed first.',
    correctIndex: 2,
  },
  {
    id: 'cle-027',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which company name should come THIRD?',
    choices: ['BDO Life', 'Bayan Bank', 'Bata Shoe Co.', 'Best Mart'],
    explanation:
      'Step 1: Compare Unit 1 letter by letter: "Bata" < "Bayan" < "BDO" < "Best" (B-a-t, B-a-y, B-d, B-e). Step 2: Order: (1) Bata Shoe Co., (2) Bayan Bank, (3) BDO Life, (4) Best Mart. Step 3: "BDO Life" is third.',
    correctIndex: 0,
  },
  {
    id: 'cle-028',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which of the following names should come FIRST?',
    choices: ['Mendoza, Jay', 'Mendoza, J. B.', 'Mendoza, Jacob', 'Mendoza, J.'],
    explanation:
      'Step 1: Unit 1 ("Mendoza") is identical. Step 2: Apply nothing-before-something to Unit 2: "J." < "J. B." < "Jacob" < "Jay". Step 3: Therefore, "Mendoza, J." is placed first.',
    correctIndex: 3,
  },
  {
    id: 'cle-029',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which establishment should come LAST?',
    choices: ['North Gate Hardware', 'New Era Books', 'National Grid Corp.', 'Norte Café'],
    explanation:
      'Step 1: Compare Unit 1 letter by letter: "National" (N-a) < "New" (N-e) < "Norte" (N-o-r-t-e) < "North" (N-o-r-t-h). Step 2: Since "h" follows "e", "North Gate Hardware" comes last.',
    correctIndex: 0,
  },
  {
    id: 'cle-030',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically (spelling out standard abbreviations), which entry should come FIRST?',
    choices: ['San Juan Bakery', 'Santa Rosa Water', 'St. Luke’s Press', 'Saint Mary’s Clinic'],
    explanation:
      'Step 1: Spell out "St." as "Saint" before alphabetizing. Step 2: Compare: "Saint Luke’s" < "Saint Mary’s" < "San Juan" < "Santa Rosa". Step 3: Therefore, "St. Luke’s Press" comes first.',
    correctIndex: 2,
  },
  {
    id: 'cle-031',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Alphabetical Filing',
    question: 'When filed alphabetically, which of the following names should come SECOND?',
    choices: ['Ramos, Nina', 'Ramos, Noel', 'Ramos, N.', 'Ramos, Nicanor'],
    explanation:
      'Step 1: Unit 1 ("Ramos") is identical. Step 2: Order Unit 2: (1) N., (2) Nicanor, (3) Nina, (4) Noel. Step 3: Therefore, "Ramos, Nicanor" is second.',
    correctIndex: 3,
  },
  {
    id: 'cle-032',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['accomodate', 'accommodate', 'acommodate', 'accommodatte'],
    explanation:
      'Step 1: Recall the double-consonant pattern in "accommodate": double "c" and double "m", with a single "t" at the end (a-c-c-o-m-m-o-d-a-t-e). Step 2: Therefore, "accommodate" is correctly spelled.',
    correctIndex: 1,
  },
  {
    id: 'cle-033',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['seperate', 'sepparate', 'separate', 'seperat'],
    explanation:
      'Step 1: Remember "there is a rat in separate" (s-e-p-a-r-a-t-e), with an "a" after the "p" instead of an "e". Step 2: Therefore, "separate" is the correct spelling.',
    correctIndex: 2,
  },
  {
    id: 'cle-034',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['occurence', 'occurrance', 'ocurance', 'occurrence'],
    explanation:
      'Step 1: "Occurrence" uses double "c", double "r", and the "-ence" suffix (o-c-c-u-r-r-e-n-c-e). Step 2: Therefore, "occurrence" is correctly spelled.',
    correctIndex: 3,
  },
  {
    id: 'cle-035',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['maintainance', 'maintenance', 'maintenence', 'mantainance'],
    explanation:
      'Step 1: Although derived from "maintain", the noun drops the "i" and uses "-tenance" (m-a-i-n-t-e-n-a-n-c-e). Step 2: Therefore, "maintenance" is correct.',
    correctIndex: 1,
  },
  {
    id: 'cle-036',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['neccessary', 'necesary', 'necessary', 'neccesary'],
    explanation:
      'Step 1: Remember "one collar (c), two sleeves (s)" for "necessary" (n-e-c-e-s-s-a-r-y). Step 2: Therefore, "necessary" is correctly spelled.',
    correctIndex: 2,
  },
  {
    id: 'cle-037',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['privilege', 'priviledge', 'privelege', 'privilage'],
    explanation:
      'Step 1: "Privilege" has no "d" before the "g" and ends in "-lege" (p-r-i-v-i-l-e-g-e). Step 2: Therefore, "privilege" is correctly spelled.',
    correctIndex: 0,
  },
  {
    id: 'cle-038',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['bureacracy', 'burocracy', 'bureaucracy', 'bureaecracy'],
    explanation:
      'Step 1: Start from "bureau" (b-u-r-e-a-u) and add "-cracy" (rule/administration). Step 2: Combining them gives "bureaucracy".',
    correctIndex: 2,
  },
  {
    id: 'cle-039',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['embarassment', 'embarrasment', 'embarasment', 'embarrassment'],
    explanation:
      'Step 1: "Embarrassment" keeps both double consonants: double "r" and double "s" (e-m-b-a-r-r-a-s-s-m-e-n-t). Step 2: Therefore, "embarrassment" is correct.',
    correctIndex: 3,
  },
  {
    id: 'cle-040',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['definately', 'definitely', 'definatly', 'definitly'],
    explanation:
      'Step 1: Build from the root word "finite" (d-e-f-i-n-i-t-e-l-y), never with an "a". Step 2: Therefore, "definitely" is correctly spelled.',
    correctIndex: 1,
  },
  {
    id: 'cle-041',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Spelling',
    question: 'Choose the CORRECTLY spelled word.',
    choices: ['liason', 'liaisson', 'liaison', 'lieson'],
    explanation:
      'Step 1: "Liaison" has two "i" letters framing the "a" and a single "s" (l-i-a-i-s-o-n). Step 2: Therefore, "liaison" is the correct spelling.',
    correctIndex: 2,
  },
  {
    id: 'cle-042',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'Which code matches the reference document number PH-2026-0849-B EXACTLY?',
    choices: ['PH-2026-0894-B', 'PH-2026-0849-B', 'PH-2026-0489-B', 'PH-2026-8049-B'],
    explanation:
      'Step 1: Compare each segment character by character: "PH" – "2026" – "0849" – "B". Step 2: The other choices transpose the middle digits (0894, 0489, 8049). Only "PH-2026-0849-B" matches exactly.',
    correctIndex: 1,
  },
  {
    id: 'cle-043',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'What is the primary purpose of preparing a cross-reference sheet in an office filing system?',
    choices: [
      'To replace an original document that was destroyed',
      'To help locate a record filed under another name or subject heading',
      'To permanently archive expired confidential memos',
      'To record the total cost of office supplies issued',
    ],
    explanation:
      'Step 1: Records that may be requested under more than one name or topic are filed once (under the primary heading). Step 2: A cross-reference sheet points staff from an alternate heading to the exact location of the original file.',
    correctIndex: 1,
  },
  {
    id: 'cle-044',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'Which telephone number matches (02) 8524-7193 EXACTLY?',
    choices: ['(02) 8524-7913', '(02) 8542-7193', '(02) 8524-7193', '(02) 8254-7193'],
    explanation:
      'Step 1: Check area code (02), prefix (8524), and line digits (7193). Step 2: Only "(02) 8524-7193" matches without any digit transposition.',
    correctIndex: 2,
  },
  {
    id: 'cle-045',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'What should a records clerk do FIRST upon receiving an urgent incoming official letter?',
    choices: [
      'Place it at the bottom of the outgoing tray',
      'File it directly inside the year-end storage box',
      'Date-stamp and log it in the incoming records register',
      'Discard the envelope without recording the sender',
    ],
    explanation:
      'Step 1: Incoming official correspondence must establish an audit trail of date and time received. Step 2: Date-stamping and logging it in the incoming register comes first before routing it for action.',
    correctIndex: 2,
  },
  {
    id: 'cle-046',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'Which voucher amount matches ₱14,680.50 EXACTLY?',
    choices: ['₱14,860.50', '₱14,608.50', '₱14,680.05', '₱14,680.50'],
    explanation:
      'Step 1: Verify the thousands/hundreds (14,680) and centavos (.50). Step 2: The distractors swap digits (860, 608) or shift the decimal (.05). Only "₱14,680.50" is identical.',
    correctIndex: 3,
  },
  {
    id: 'cle-047',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'Using straight-numeric filing order, which file number comes FIRST?',
    choices: ['2045', '2054', '2040', '2009'],
    explanation:
      'Step 1: Straight-numeric filing arranges records from the lowest number to the highest number. Step 2: Comparing 2009 < 2040 < 2045 < 2054 shows 2009 comes first.',
    correctIndex: 3,
  },
  {
    id: 'cle-048',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'A sealed envelope marked "CONFIDENTIAL" arrives at the reception desk. How should the clerk handle it?',
    choices: [
      'Open it to read and summarize it for the general bulletin board',
      'Leave it open on the receiving counter for anyone to pick up',
      'Deliver it unopened directly to the addressee or authorized representative',
      'Photocopy the contents for all division staff before logging',
    ],
    explanation:
      'Step 1: Confidential mail carries restricted access rules to protect privacy and official integrity. Step 2: It must remain sealed and be handed directly to the addressee or an authorized delegate.',
    correctIndex: 2,
  },
  {
    id: 'cle-049',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'Compare each pair of employee names. Which pair is COMPLETELY IDENTICAL?',
    choices: [
      'Ma. Teresa Villanueva  |  Ma. Theresa Villanueva',
      'Ma. Teresa Villanueva  |  Ma. Teresa Villaneuva',
      'Ma. Teresa Villanueva  |  Ma. Teresa Villanueva',
      'Ma. Teresa Villanueva  |  Ma. Teressa Villanueva',
    ],
    explanation:
      'Step 1: Check every letter in "Ma. Teresa Villanueva": one "h"-free "Teresa", single "s", and "-nueva" (u-e-v-a). Step 2: Only the third pair matches identically on both sides.',
    correctIndex: 2,
  },
  {
    id: 'cle-050',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'In a formal business letter, what does the notation "cc:" followed by a name indicate?',
    choices: [
      'The letter is confidential and restricted to the sender only',
      'A copy of the letter is also being sent to the listed person',
      'The sender requests a credit check before replying',
      'The original recipient must cancel the enclosed meeting',
    ],
    explanation:
      'Step 1: "cc:" stands for "carbon copy" (or courtesy copy) in office correspondence. Step 2: It tells the recipient who else received an identical copy of the letter.',
    correctIndex: 1,
  },
  {
    id: 'cle-051',
    level: 'subpro',
    subject: 'Clerical Ability',
    topic: 'Clerical Operations',
    question: 'In standard chronological filing for monthly office reports, which report is placed at the FRONT (top) of the folder?',
    choices: [
      'The oldest report in the folder',
      'The report with the fewest pages',
      'The most recent report',
      'A randomly selected baseline report',
    ],
    explanation:
      'Step 1: Chronological office files arrange documents by date with the latest item on top for quick retrieval. Step 2: Therefore, the most recent report belongs at the front of the folder.',
    correctIndex: 2,
  },
];

export const LEVEL_LABELS: Record<ExamLevel, string> = {
  pro: 'Professional',
  subpro: 'Sub-Professional',
};

export const LEVEL_DESCRIPTIONS: Record<ExamLevel, string> = {
  pro: 'First- & second-level eligibility, including Analytical Ability.',
  subpro: 'First-level clerical eligibility, including Clerical Ability.',
};

export const OFFICIAL_LEVEL_SPECS: Record<
  ExamLevel,
  {officialItems: number; officialTime: string; exclusiveSubject: string}
> = {
  pro: {
    officialItems: 170,
    officialTime: '3 hrs 10 mins',
    exclusiveSubject: 'Analytical Ability',
  },
  subpro: {
    officialItems: 165,
    officialTime: '2 hrs 40 mins',
    exclusiveSubject: 'Clerical Ability',
  },
};

export const SUBJECT_ORDER = [
  'Verbal Ability',
  'Numerical Ability',
  'Analytical Ability',
  'Clerical Ability',
  'General Information',
];

export function getQuestionsForLevel(
  level: ExamLevel,
  subjectFilter: string | null = null,
  topicFilter: string | null = null,
): ReviewerQuestion[] {
  return SAMPLE_QUESTIONS.filter((question) => {
    const matchesLevel = question.level === 'both' || question.level === level;
    const matchesSubject = subjectFilter === null || question.subject === subjectFilter;
    const matchesTopic = topicFilter === null || question.topic === topicFilter;
    return matchesLevel && matchesSubject && matchesTopic;
  });
}

export function getSubjectsForLevel(level: ExamLevel): {subject: string; count: number}[] {
  const counts = new Map<string, number>();
  for (const question of getQuestionsForLevel(level)) {
    counts.set(question.subject, (counts.get(question.subject) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => {
      const idxA = SUBJECT_ORDER.indexOf(a[0]);
      const idxB = SUBJECT_ORDER.indexOf(b[0]);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    })
    .map(([subject, count]) => ({subject, count}));
}

export function getTopicsForSubject(
  level: ExamLevel,
  subject: string,
): {topic: string; count: number}[] {
  const counts = new Map<string, number>();
  for (const question of getQuestionsForLevel(level, subject)) {
    counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([topic, count]) => ({topic, count}));
}

export function formatLevelTag(level: ReviewerQuestion['level']): string {
  if (level === 'both') return 'Both Levels';
  return level === 'pro' ? 'Professional' : 'Sub-Professional';
}
