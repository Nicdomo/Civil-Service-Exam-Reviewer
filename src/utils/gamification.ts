import {getQuestionsForLevel, getSubjectsForLevel, getTopicsForSubject} from '../data/questions';
import {getBlueprintTotal} from './blueprint';
import {
  BadgeDefinition,
  BadgeId,
  ExamAttempt,
  ExamLevel,
  ExamReadinessSummary,
  ExamRewardsSummary,
  GamificationState,
  ReadinessPillar,
  ReadinessTierId,
  RecentAttemptEntry,
  ReviewerQuestion,
  RewardToast,
  SubjectReadinessInfo,
  TopicMasteryInfo,
  TopicReadinessInfo,
} from '../types';

export const DEFAULT_DAILY_GOAL = 20;
export const MASTERY_THRESHOLD = 80;
export const READY_THRESHOLD = 83;
export const SUBJECT_MIN_ITEMS = 25;
export const TOPIC_MIN_ITEMS = 5;
export const RECENT_SUBJECT_WINDOW = 40;
export const REQUIRED_ELIGIBLE_MOCKS_PASSED = 2;
export const MASTERY_COVERAGE_RATIO = 0.75;
export const MIN_MASTERY_ATTEMPTS = 5;

const EXPECTED_SECONDS_PER_ITEM: Record<ExamLevel, number> = {
  pro: 11400 / 150, // 3h 10m / 150 items = 76s/item
  subpro: 9600 / 145, // 2h 40m / 145 items ≈ 66.2s/item
};

export function getRequiredSubjectItems(totalItems: number): number {
  return totalItems <= 0 ? 0 : Math.min(totalItems, SUBJECT_MIN_ITEMS);
}

export function getRequiredTopicItems(totalItems: number): number {
  return totalItems <= 0 ? 0 : Math.min(totalItems, TOPIC_MIN_ITEMS);
}

export function getRequiredCoverageItems(totalItems: number): number {
  return totalItems <= 0 ? 0 : Math.min(totalItems, SUBJECT_MIN_ITEMS);
}

export function makeSubjectKey(level: ExamLevel, subject: string): string {
  return `${level}::${subject}`;
}

export function isMistakeDueToday(
  state: GamificationState,
  questionId: string,
  todayKey: string = getDateKey(),
): boolean {
  if (!state.mistakeIds.includes(questionId)) return false;
  const addedDate = state.mistakeAddedDateById?.[questionId];
  // Legacy mistakes without a recorded date are eligible to clear right away
  if (!addedDate) return true;
  return addedDate < todayKey;
}

function appendRecentAttempt(
  prevMap: Record<string, RecentAttemptEntry[]>,
  level: ExamLevel,
  subject: string,
  questionId: string,
  isCorrect: boolean,
  dateKey: string,
): Record<string, RecentAttemptEntry[]> {
  const key = makeSubjectKey(level, subject);
  const existing = prevMap[key] ?? [];
  // Keep only the first attempt per question per calendar day so same-day retries cannot inflate accuracy
  if (existing.some((entry) => entry.questionId === questionId && entry.dateKey === dateKey)) {
    return prevMap;
  }
  const nextList = [...existing, {questionId, isCorrect, dateKey}].slice(-RECENT_SUBJECT_WINDOW);
  return {
    ...prevMap,
    [key]: nextList,
  };
}

function computeRollingAccuracyFromEntries(
  entries: RecentAttemptEntry[] | undefined,
  questionIdSet: Set<string>,
  fallbackAttempted: number,
  fallbackCorrect: number,
): number | null {
  if (entries && entries.length > 0) {
    const matched = entries.filter((entry) => questionIdSet.has(entry.questionId));
    if (matched.length > 0) {
      const right = matched.filter((entry) => entry.isCorrect).length;
      return (right / matched.length) * 100;
    }
  }
  return fallbackAttempted > 0 ? (fallbackCorrect / fallbackAttempted) * 100 : null;
}

export const XP_VALUES = {
  practiceCorrect: 10,
  practiceAttempt: 2,
  comboBonusStep: 5,
  maxPracticePerItem: 25,
  mistakeCleared: 15,
  dailyGoalBonus: 50,
  topicMasteredBonus: 75,
  mockBase: 40,
  mockPerCorrect: 10,
  mockPassBonus: 100,
};

export const MIN_SUBJECT_SAMPLE = 5;

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {id: 'first-step', title: 'First Step', description: 'Answer your first question', target: 1},
  {id: 'warming-up', title: 'Warming Up', description: 'Hit your daily question goal', target: 1},
  {id: 'streak-3', title: '3-Day Spark', description: 'Reach a 3-day study streak', target: 3},
  {id: 'streak-7', title: 'Weekly Regular', description: 'Reach a 7-day study streak', target: 7},
  {id: 'streak-14', title: 'Iron Habit', description: 'Reach a 14-day study streak', target: 14},
  {id: 'combo-5', title: 'Combo Starter', description: 'Get 5 right answers in a row', target: 5},
  {id: 'combo-10', title: 'Hot Streak', description: 'Get 10 right answers in a row', target: 10},
  {
    id: 'mistake-sweeper',
    title: 'Mistake Sweeper',
    description: 'Clear 10 missed questions',
    target: 10,
  },
  {
    id: 'topic-master',
    title: 'Topic Master',
    description: 'Master 1 topic at 80.00%+',
    target: 1,
  },
  {
    id: 'halfway-scholar',
    title: 'Halfway Scholar',
    description: 'Master half of your track topics',
    target: 1,
  },
  {
    id: 'mock-finisher',
    title: 'Mock Finisher',
    description: 'Complete a timed Mock Exam',
    target: 1,
  },
  {
    id: 'pass-club',
    title: '80% Club',
    description: 'Pass a Mock Exam at 80.00%+',
    target: 1,
  },
];

export function getDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey: string, delta: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + delta);
  return getDateKey(dt);
}

export function diffDaysBetweenKeys(fromKey: string, toKey: string): number {
  const [y1, m1, d1] = fromKey.split('-').map(Number);
  const [y2, m2, d2] = toKey.split('-').map(Number);
  const a = new Date(y1, (m1 || 1) - 1, d1 || 1).getTime();
  const b = new Date(y2, (m2 || 1) - 1, d2 || 1).getTime();
  return Math.round((b - a) / (24 * 60 * 60 * 1000));
}

export function createInitialGamificationState(): GamificationState {
  return {
    version: 1,
    totalXp: 0,
    currentCombo: 0,
    bestCombo: 0,
    dailyGoal: DEFAULT_DAILY_GOAL,
    dailyCountsByDate: {},
    dailyGoalBonusClaimedDates: [],
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    streakShields: 0,
    shieldEarnedAtStreak: 0,
    targetExamDate: null,
    mistakeIds: [],
    mistakeAddedDateById: {},
    mistakesClearedTotal: 0,
    questionOutcomes: {},
    recentAttemptsBySubject: {},
    masteredTopics: [],
    unlockedBadges: {},
    mockExamsCompleted: 0,
    mockExamsPassed: 0,
  };
}

export function computeExamReadiness(
  level: ExamLevel,
  state: GamificationState,
  attempts: ExamAttempt[],
): ExamReadinessSummary {
  const subjectEntries = getSubjectsForLevel(level);
  const mistakeSet = new Set(state.mistakeIds);
  const todayKey = getDateKey();

  let totalEligibleItems = 0;
  let totalAttemptedItems = 0;
  let totalCorrectItems = 0;
  let trackMistakeCount = 0;
  let dueMistakesCount = 0;
  let scheduledMistakesCount = 0;
  let masteredTopicsCount = 0;
  let totalTopicsCount = 0;
  let sumWeightedSubjectAccuracy = 0;
  let readySubjectsCount = 0;

  const subjects: SubjectReadinessInfo[] = subjectEntries.map(({subject}) => {
    const topicEntries = getTopicsForSubject(level, subject);
    const subjectRecentEntries = state.recentAttemptsBySubject?.[makeSubjectKey(level, subject)];
    const subjectQuestionIds = new Set<string>();
    let subjectTotal = 0;
    let subjectAttempted = 0;
    let subjectCorrect = 0;
    let subjectMistakes = 0;
    let subjectMasteredTopics = 0;

    const topics: TopicReadinessInfo[] = topicEntries.map(({topic}) => {
      const qs = getQuestionsForLevel(level, subject, topic);
      const topicIds = new Set<string>();
      let attempted = 0;
      let correct = 0;
      let mistakes = 0;

      for (const q of qs) {
        topicIds.add(q.id);
        subjectQuestionIds.add(q.id);
        if (Object.prototype.hasOwnProperty.call(state.questionOutcomes, q.id)) {
          attempted += 1;
          if (state.questionOutcomes[q.id]) {
            correct += 1;
          }
        }
        if (mistakeSet.has(q.id)) {
          mistakes += 1;
          if (isMistakeDueToday(state, q.id, todayKey)) {
            dueMistakesCount += 1;
          } else {
            scheduledMistakesCount += 1;
          }
        }
      }

      const acc = computeRollingAccuracyFromEntries(
        subjectRecentEntries,
        topicIds,
        attempted,
        correct,
      );
      const minRequired = getRequiredTopicItems(qs.length);
      let status: TopicReadinessInfo['status'] = 'new';
      if (attempted === 0) {
        status = 'new';
      } else if (
        attempted >= minRequired &&
        acc !== null &&
        acc >= MASTERY_THRESHOLD &&
        mistakes === 0
      ) {
        status = 'mastered';
        subjectMasteredTopics += 1;
      } else if (acc !== null && acc >= MASTERY_THRESHOLD) {
        status = 'on-track';
      } else {
        status = 'needs-work';
      }

      subjectTotal += qs.length;
      subjectAttempted += attempted;
      subjectCorrect += correct;
      subjectMistakes += mistakes;

      return {
        topic,
        subject,
        totalItems: qs.length,
        attemptedItems: attempted,
        correctItems: correct,
        accuracyPct: acc,
        mistakeCount: mistakes,
        status,
      };
    });

    const subjectAcc = computeRollingAccuracyFromEntries(
      subjectRecentEntries,
      subjectQuestionIds,
      subjectAttempted,
      subjectCorrect,
    );
    const minSubSample = getRequiredSubjectItems(subjectTotal);
    const coveragePct = minSubSample > 0 ? Math.min(100, (subjectAttempted / minSubSample) * 100) : 0;
    const allTopicsStarted = topics.length > 0 && topics.every((t) => t.attemptedItems > 0);
    const confidence = minSubSample > 0 ? Math.min(1, subjectAttempted / minSubSample) : 0;
    const weightedAcc = (subjectAcc ?? 0) * confidence;
    sumWeightedSubjectAccuracy += weightedAcc;

    let subjectStatus: SubjectReadinessInfo['status'] = 'new';
    if (subjectAttempted === 0) {
      subjectStatus = 'new';
    } else if (
      subjectAttempted >= minSubSample &&
      subjectAcc !== null &&
      subjectAcc >= MASTERY_THRESHOLD &&
      subjectMistakes === 0 &&
      allTopicsStarted
    ) {
      subjectStatus = 'ready';
      readySubjectsCount += 1;
    } else if (subjectAcc !== null && subjectAcc >= MASTERY_THRESHOLD) {
      subjectStatus = 'on-track';
    } else {
      subjectStatus = 'needs-work';
    }

    totalEligibleItems += subjectTotal;
    totalAttemptedItems += subjectAttempted;
    totalCorrectItems += subjectCorrect;
    trackMistakeCount += subjectMistakes;
    masteredTopicsCount += subjectMasteredTopics;
    totalTopicsCount += topics.length;

    return {
      subject,
      totalItems: subjectTotal,
      attemptedItems: subjectAttempted,
      correctItems: subjectCorrect,
      accuracyPct: subjectAcc,
      coveragePct,
      confidence,
      mistakeCount: subjectMistakes,
      masteredTopics: subjectMasteredTopics,
      totalTopics: topics.length,
      status: subjectStatus,
      topics,
    };
  });

  // Pillar 1: Recent Accuracy (40 pts, equal 4-subject avg, confidence capped at 25 items/subject)
  const avgWeightedSubjectAcc =
    subjects.length > 0 ? sumWeightedSubjectAccuracy / subjects.length : 0;
  const accuracyScore = (avgWeightedSubjectAcc / 100) * 40;

  // Pillar 2: Subject Balance (20 pts — equal minimum floor across all 4 subjects)
  const balanceScore = subjects.length > 0 ? (readySubjectsCount / subjects.length) * 20 : 0;

  // Pillar 3: Timed Mock Proof (30 pts — latest up to 3 full-length mocks completed on time)
  const blueprintTotal = getBlueprintTotal(level);
  const allLevelMocks = attempts
    .filter((a) => a.mode === 'mock' && a.level === level)
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
  const eligibleMocks = allLevelMocks
    .filter((a) => a.totalQuestions >= blueprintTotal && !a.timedOut)
    .slice(0, 3);
  const passedEligibleMockCount = eligibleMocks.filter((m) => m.passed).length;
  const recentMockAvgPct =
    eligibleMocks.length > 0
      ? eligibleMocks.reduce((sum, m) => sum + m.percentage, 0) / eligibleMocks.length
      : null;
  const mockScore = recentMockAvgPct !== null ? (recentMockAvgPct / 100) * 30 : 0;

  const pacingStatus: 'on-pace' | 'watch-pacing' | null =
    eligibleMocks.length > 0
      ? (() => {
          const avgSecPerItem =
            eligibleMocks.reduce(
              (sum, m) => sum + m.elapsedSeconds / Math.max(1, m.totalQuestions),
              0,
            ) / eligibleMocks.length;
          return avgSecPerItem <= EXPECTED_SECONDS_PER_ITEM[level] ? 'on-pace' : 'watch-pacing';
        })()
      : null;

  // Pillar 4: Mistake Review (10 pts — delayed next-day clearing, independent of bank size)
  const mistakeScore =
    totalAttemptedItems === 0
      ? 0
      : Math.max(0, 1 - trackMistakeCount / Math.max(10, totalAttemptedItems)) * 10;

  const overallPct = Math.min(
    100,
    Math.max(0, Math.round((accuracyScore + balanceScore + mockScore + mistakeScore) * 10) / 10),
  );

  // Guardrails for Exam Ready (83%+ AND all 4 subjects ready AND 2+ of last 3 full on-time mocks passed)
  const guardrailSubjects = subjects.filter((s) => s.status !== 'ready').map((s) => s.subject);
  const guardrailReasons: string[] = [];
  if (guardrailSubjects.length > 0) {
    guardrailReasons.push(
      `Bring ${guardrailSubjects.join(', ')} to 25+ items, 80.00%+, and 0 queued mistakes`,
    );
  }
  if (passedEligibleMockCount < REQUIRED_ELIGIBLE_MOCKS_PASSED) {
    const mocksNeeded = REQUIRED_ELIGIBLE_MOCKS_PASSED - passedEligibleMockCount;
    guardrailReasons.push(
      `Pass ${mocksNeeded} more full ${blueprintTotal}-item timed ${mocksNeeded === 1 ? 'mock' : 'mocks'} on time at 80.00%+`,
    );
  }

  const isCappedByGuardrail = overallPct >= MASTERY_THRESHOLD && guardrailReasons.length > 0;

  let tierId: ReadinessTierId = 'getting-started';
  let tierLabel = 'Getting Started';
  let tierTagline = 'Start practicing across every subject to build your baseline.';

  if (overallPct >= READY_THRESHOLD && guardrailReasons.length === 0) {
    tierId = 'ready';
    tierLabel = 'Exam Ready';
    tierTagline = '83%+ readiness, balanced subjects, and proven timed mock consistency.';
  } else if (overallPct >= MASTERY_THRESHOLD) {
    tierId = 'borderline';
    tierLabel = 'Borderline';
    tierTagline =
      guardrailReasons.length > 0
        ? `At ${Math.round(overallPct)}%, but remaining milestones still block Exam Ready.`
        : 'Close to the strict 80.00% cutoff—build margin to 83%+ to be comfortably ready.';
  } else if (overallPct >= 65) {
    tierId = 'almost-ready';
    tierLabel = 'Almost Ready';
    tierTagline = 'Tighten weaker subjects and log full-length timed mock exams.';
  } else if (overallPct >= 40) {
    tierId = 'building';
    tierLabel = 'Building Foundation';
    tierTagline = 'Steady progress—work toward 25 items and 80.00%+ in each subject.';
  }

  let mistakeDetail = 'No answers recorded yet';
  if (totalAttemptedItems > 0) {
    if (trackMistakeCount === 0) {
      mistakeDetail = 'Zero missed items waiting';
    } else if (dueMistakesCount > 0 && scheduledMistakesCount > 0) {
      mistakeDetail = `${dueMistakesCount} ready today · ${scheduledMistakesCount} due tomorrow`;
    } else if (dueMistakesCount > 0) {
      mistakeDetail = `${dueMistakesCount} ready to clear today`;
    } else {
      mistakeDetail = `${scheduledMistakesCount} missed today · due tomorrow`;
    }
  }

  let mockDetail = `Finish a full ${blueprintTotal}-item mock on time`;
  if (eligibleMocks.length > 0 && recentMockAvgPct !== null) {
    const paceLabel = pacingStatus === 'on-pace' ? 'On pace' : 'Watch pacing';
    mockDetail = `${passedEligibleMockCount} of ${eligibleMocks.length} passed on time · ${recentMockAvgPct.toFixed(1)}% avg · ${paceLabel}`;
  } else if (allLevelMocks.length > 0) {
    mockDetail = `Full ${blueprintTotal}-item on-time mock needed to unlock`;
  }

  const pillars: ReadinessPillar[] = [
    {
      id: 'accuracy',
      label: 'Recent Accuracy',
      score: Math.round(accuracyScore * 10) / 10,
      maxScore: 40,
      detail:
        totalAttemptedItems > 0
          ? `${avgWeightedSubjectAcc.toFixed(1)}% recent avg · 25-item baseline`
          : 'Try 25 items per subject at 80.00%+',
      actionLabel: totalAttemptedItems === 0 ? 'Start practice' : undefined,
    },
    {
      id: 'balance',
      label: 'Subject Balance',
      score: Math.round(balanceScore * 10) / 10,
      maxScore: 20,
      detail: `${readySubjectsCount} of ${subjects.length} subjects at 80%+`,
      actionLabel: readySubjectsCount < subjects.length ? 'Explore topics' : undefined,
    },
    {
      id: 'mocks',
      label: 'Timed Mock Proof',
      score: Math.round(mockScore * 10) / 10,
      maxScore: 30,
      detail: mockDetail,
      actionLabel: passedEligibleMockCount < REQUIRED_ELIGIBLE_MOCKS_PASSED ? 'Take mock exam' : undefined,
    },
    {
      id: 'mistakes',
      label: 'Mistake Review',
      score: Math.round(mistakeScore * 10) / 10,
      maxScore: 10,
      detail: mistakeDetail,
      actionLabel: trackMistakeCount > 0 ? 'Review mistakes' : undefined,
    },
  ];

  return {
    overallPct,
    tierId,
    tierLabel,
    tierTagline,
    guardrailSubjects,
    guardrailReasons,
    isCappedByGuardrail,
    readySubjectsCount,
    totalEligibleItems,
    attemptedItems: totalAttemptedItems,
    correctItems: totalCorrectItems,
    recentMockAvgPct,
    mockCount: allLevelMocks.length,
    eligibleMockCount: eligibleMocks.length,
    passedEligibleMockCount,
    pacingStatus,
    trackMistakeCount,
    dueMistakesCount,
    scheduledMistakesCount,
    masteredTopicsCount,
    totalTopicsCount,
    pillars,
    subjects,
  };
}

export function getBadgeById(id: BadgeId): BadgeDefinition | undefined {
  return BADGE_DEFINITIONS.find((b) => b.id === id);
}

export function getEffectiveStreak(state: GamificationState, todayKey: string = getDateKey()): {
  streak: number;
  activeToday: boolean;
  atRisk: boolean;
} {
  const activeToday = (state.dailyCountsByDate[todayKey] ?? 0) > 0;
  if (!state.lastActiveDate || state.currentStreak <= 0) {
    return {streak: 0, activeToday, atRisk: false};
  }
  const gap = diffDaysBetweenKeys(state.lastActiveDate, todayKey);
  if (gap === 0) {
    return {streak: state.currentStreak, activeToday: true, atRisk: false};
  }
  if (gap === 1) {
    return {streak: state.currentStreak, activeToday: false, atRisk: true};
  }
  if (gap === 2 && state.streakShields > 0) {
    return {streak: state.currentStreak, activeToday: false, atRisk: true};
  }
  return {streak: 0, activeToday: false, atRisk: false};
}

export function makeTopicKey(level: ExamLevel, subject: string, topic: string): string {
  return `${level}::${subject}::${topic}`;
}

export function getTopicMastery(
  state: GamificationState,
  level: ExamLevel,
  subject: string,
  topic: string,
): TopicMasteryInfo {
  const questions = getQuestionsForLevel(level, subject, topic);
  const totalItems = questions.length;
  const mistakeSet = new Set(state.mistakeIds);
  const topicIds = new Set<string>();
  let attemptedItems = 0;
  let correctItems = 0;
  let mistakeCount = 0;

  for (const q of questions) {
    topicIds.add(q.id);
    if (Object.prototype.hasOwnProperty.call(state.questionOutcomes, q.id)) {
      attemptedItems += 1;
      if (state.questionOutcomes[q.id]) {
        correctItems += 1;
      }
    }
    if (mistakeSet.has(q.id)) {
      mistakeCount += 1;
    }
  }

  const subjectRecentEntries = state.recentAttemptsBySubject?.[makeSubjectKey(level, subject)];
  const accuracyPct = computeRollingAccuracyFromEntries(
    subjectRecentEntries,
    topicIds,
    attemptedItems,
    correctItems,
  );
  const requiredAttempts = getRequiredTopicItems(totalItems);
  const isMastered =
    totalItems > 0 &&
    attemptedItems >= requiredAttempts &&
    accuracyPct !== null &&
    accuracyPct >= MASTERY_THRESHOLD &&
    mistakeCount === 0;

  return {
    topic,
    subject,
    totalItems,
    attemptedItems,
    correctItems,
    accuracyPct,
    status: attemptedItems === 0 ? 'new' : isMastered ? 'mastered' : 'in-progress',
  };
}

export function getAllTopicsForLevel(level: ExamLevel, state: GamificationState): {
  items: TopicMasteryInfo[];
  masteredCount: number;
  totalTopics: number;
} {
  const subjects = getSubjectsForLevel(level);
  const items: TopicMasteryInfo[] = [];
  for (const {subject} of subjects) {
    for (const {topic} of getTopicsForSubject(level, subject)) {
      items.push(getTopicMastery(state, level, subject, topic));
    }
  }
  const masteredCount = items.filter((item) => item.status === 'mastered').length;
  return {items, masteredCount, totalTopics: items.length};
}

export function getBadgeProgress(
  badgeId: BadgeId,
  state: GamificationState,
  level: ExamLevel,
): {current: number; target: number} {
  const totalAnswered = Object.values(state.dailyCountsByDate).reduce((a, b) => a + b, 0);
  const {masteredCount, totalTopics} = getAllTopicsForLevel(level, state);
  const halfTarget = Math.max(1, Math.ceil(totalTopics / 2));

  switch (badgeId) {
    case 'first-step':
      return {current: Math.min(1, totalAnswered), target: 1};
    case 'warming-up':
      return {current: Math.min(1, state.dailyGoalBonusClaimedDates.length), target: 1};
    case 'streak-3':
      return {current: Math.min(3, state.longestStreak), target: 3};
    case 'streak-7':
      return {current: Math.min(7, state.longestStreak), target: 7};
    case 'streak-14':
      return {current: Math.min(14, state.longestStreak), target: 14};
    case 'combo-5':
      return {current: Math.min(5, state.bestCombo), target: 5};
    case 'combo-10':
      return {current: Math.min(10, state.bestCombo), target: 10};
    case 'mistake-sweeper':
      return {current: Math.min(10, state.mistakesClearedTotal), target: 10};
    case 'topic-master':
      return {current: Math.min(1, state.masteredTopics.length), target: 1};
    case 'halfway-scholar':
      return {current: Math.min(halfTarget, masteredCount), target: halfTarget};
    case 'mock-finisher':
      return {current: Math.min(1, state.mockExamsCompleted), target: 1};
    case 'pass-club':
      return {current: Math.min(1, state.mockExamsPassed), target: 1};
    default:
      return {current: 0, target: 1};
  }
}

function advanceStreak(
  state: GamificationState,
  todayKey: string,
  toasts: RewardToast[],
): GamificationState {
  if (state.lastActiveDate === todayKey) {
    return state;
  }

  let nextStreak = 1;
  let nextShields = state.streakShields;

  if (state.lastActiveDate) {
    const gap = diffDaysBetweenKeys(state.lastActiveDate, todayKey);
    if (gap === 1) {
      nextStreak = state.currentStreak + 1;
    } else if (gap === 2 && nextShields > 0) {
      nextStreak = state.currentStreak + 1;
      nextShields -= 1;
      toasts.push({
        id: `shield-used-${Date.now()}`,
        kind: 'shield',
        title: 'Streak Shield saved you!',
        detail: `${nextStreak}-day streak kept alive`,
      });
    }
  }

  let nextShieldEarnedAt = state.shieldEarnedAtStreak;
  if (nextStreak >= 7 && nextStreak % 7 === 0 && nextStreak > state.shieldEarnedAtStreak) {
    nextShields = Math.min(3, nextShields + 1);
    nextShieldEarnedAt = nextStreak;
    toasts.push({
      id: `shield-earned-${Date.now()}`,
      kind: 'shield',
      title: 'Earned a Streak Shield',
      detail: `${nextStreak} active days reached`,
    });
  }

  return {
    ...state,
    currentStreak: nextStreak,
    longestStreak: Math.max(state.longestStreak, nextStreak),
    lastActiveDate: todayKey,
    streakShields: nextShields,
    shieldEarnedAtStreak: nextShieldEarnedAt,
  };
}

function evaluateNewBadges(
  state: GamificationState,
  level: ExamLevel,
  isoNow: string,
): {nextUnlocked: Record<string, string>; newIds: BadgeId[]} {
  const nextUnlocked = {...state.unlockedBadges};
  const newIds: BadgeId[] = [];

  for (const badge of BADGE_DEFINITIONS) {
    if (nextUnlocked[badge.id]) continue;
    const progress = getBadgeProgress(badge.id, state, level);
    if (progress.current >= progress.target) {
      nextUnlocked[badge.id] = isoNow;
      newIds.push(badge.id);
    }
  }

  return {nextUnlocked, newIds};
}

function makeToastId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function applyPracticeAnswerOutcome(
  prev: GamificationState,
  question: ReviewerQuestion,
  isCorrect: boolean,
  level: ExamLevel,
  isMistakeReview: boolean,
): {
  nextState: GamificationState;
  xpEarned: number;
  comboCount: number;
  mistakeCleared: boolean;
  mistakeScheduledForTomorrow: boolean;
  toasts: RewardToast[];
} {
  const toasts: RewardToast[] = [];
  const todayKey = getDateKey();
  const isoNow = new Date().toISOString();

  let next = advanceStreak(prev, todayKey, toasts);

  const prevDailyCount = next.dailyCountsByDate[todayKey] ?? 0;
  const nextDailyCount = prevDailyCount + 1;
  const dailyCountsByDate = {...next.dailyCountsByDate, [todayKey]: nextDailyCount};

  let xpEarned = XP_VALUES.practiceAttempt;
  let nextCombo = 0;
  let nextBestCombo = next.bestCombo;
  let mistakeIds = [...next.mistakeIds];
  const mistakeAddedDateById = {...(next.mistakeAddedDateById ?? {})};
  let mistakesClearedTotal = next.mistakesClearedTotal;
  let mistakeCleared = false;
  let mistakeScheduledForTomorrow = false;

  if (isCorrect) {
    nextCombo = next.currentCombo + 1;
    nextBestCombo = Math.max(nextBestCombo, nextCombo);

    const comboSteps = nextCombo >= 3 ? nextCombo - 2 : 0;
    const rawCorrectXp = XP_VALUES.practiceCorrect + comboSteps * XP_VALUES.comboBonusStep;
    xpEarned = Math.min(XP_VALUES.maxPracticePerItem, rawCorrectXp);

    if (mistakeIds.includes(question.id)) {
      if (isMistakeDueToday(next, question.id, todayKey)) {
        mistakeIds = mistakeIds.filter((id) => id !== question.id);
        delete mistakeAddedDateById[question.id];
        mistakesClearedTotal += 1;
        mistakeCleared = true;
        if (isMistakeReview) {
          xpEarned = Math.max(xpEarned, XP_VALUES.mistakeCleared);
        } else {
          xpEarned += 5;
        }
        toasts.push({
          id: makeToastId('mistake'),
          kind: 'mistake-cleared',
          title: 'Mistake Cleared!',
          detail: `${question.topic} verified on a later day`,
          xpAmount: xpEarned,
        });
      } else {
        mistakeScheduledForTomorrow = true;
      }
    } else if (nextCombo >= 3) {
      toasts.push({
        id: makeToastId('combo'),
        kind: 'combo',
        title: `${nextCombo} in a row!`,
        detail: `Combo bonus active`,
        xpAmount: xpEarned,
      });
    }
  } else {
    nextCombo = 0;
    if (!mistakeIds.includes(question.id)) {
      mistakeIds.push(question.id);
    }
    mistakeAddedDateById[question.id] = todayKey;
  }

  let dailyGoalBonusClaimedDates = [...next.dailyGoalBonusClaimedDates];
  let totalXp = next.totalXp + xpEarned;

  if (
    nextDailyCount >= next.dailyGoal &&
    !dailyGoalBonusClaimedDates.includes(todayKey)
  ) {
    dailyGoalBonusClaimedDates.push(todayKey);
    totalXp += XP_VALUES.dailyGoalBonus;
    toasts.push({
      id: makeToastId('goal'),
      kind: 'daily-goal',
      title: `Daily Goal Hit! (${next.dailyGoal}/${next.dailyGoal})`,
      detail: `${next.currentStreak}-day streak going strong`,
      xpAmount: XP_VALUES.dailyGoalBonus,
    });
  }

  const questionOutcomes = {
    ...next.questionOutcomes,
    [question.id]: isCorrect,
  };
  const recentAttemptsBySubject = appendRecentAttempt(
    next.recentAttemptsBySubject ?? {},
    level,
    question.subject,
    question.id,
    isCorrect,
    todayKey,
  );

  next = {
    ...next,
    totalXp,
    currentCombo: nextCombo,
    bestCombo: nextBestCombo,
    dailyCountsByDate,
    dailyGoalBonusClaimedDates,
    mistakeIds,
    mistakeAddedDateById,
    mistakesClearedTotal,
    questionOutcomes,
    recentAttemptsBySubject,
  };

  // Check Topic Mastery
  const tKey = makeTopicKey(level, question.subject, question.topic);
  let masteredTopics = [...next.masteredTopics];
  if (!masteredTopics.includes(tKey)) {
    const info = getTopicMastery(next, level, question.subject, question.topic);
    if (info.status === 'mastered') {
      masteredTopics.push(tKey);
      next = {
        ...next,
        masteredTopics,
        totalXp: next.totalXp + XP_VALUES.topicMasteredBonus,
      };
      toasts.push({
        id: makeToastId('topic'),
        kind: 'topic-mastered',
        title: `Topic Mastered!`,
        detail: `${question.topic} reached 80.00%+`,
        xpAmount: XP_VALUES.topicMasteredBonus,
      });
    }
  }

  // Check Badges
  const {nextUnlocked, newIds} = evaluateNewBadges(next, level, isoNow);
  if (newIds.length > 0) {
    next = {...next, unlockedBadges: nextUnlocked};
    for (const bId of newIds) {
      const def = getBadgeById(bId);
      if (def) {
        toasts.push({
          id: makeToastId(`badge-${bId}`),
          kind: 'badge',
          title: `Badge Unlocked: ${def.title}`,
          detail: def.description,
        });
      }
    }
  }

  return {
    nextState: next,
    xpEarned,
    comboCount: nextCombo,
    mistakeCleared,
    mistakeScheduledForTomorrow,
    toasts,
  };
}

export function applyMockExamRewards(
  prev: GamificationState,
  attempt: ExamAttempt,
): {
  nextState: GamificationState;
  summary: ExamRewardsSummary;
  toasts: RewardToast[];
} {
  const toasts: RewardToast[] = [];
  const todayKey = getDateKey();
  const isoNow = new Date().toISOString();

  let next = advanceStreak(prev, todayKey, toasts);

  const prevDailyCount = next.dailyCountsByDate[todayKey] ?? 0;
  const nextDailyCount = prevDailyCount + attempt.answeredCount;
  const dailyCountsByDate = {...next.dailyCountsByDate, [todayKey]: nextDailyCount};

  const mistakeSet = new Set(next.mistakeIds);
  const mistakeAddedDateById = {...(next.mistakeAddedDateById ?? {})};
  const questionOutcomes = {...next.questionOutcomes};
  let recentAttemptsBySubject = {...(next.recentAttemptsBySubject ?? {})};
  let mistakesClearedCount = 0;
  let mistakesAddedCount = 0;
  let runningCombo = 0;
  let bestSessionCombo = 0;

  const touchedTopics = new Set<string>();

  for (const r of attempt.responses) {
    touchedTopics.add(`${r.subject}:::${r.topic}`);
    if (r.selectedIndex === null) continue;
    questionOutcomes[r.questionId] = r.isCorrect;
    recentAttemptsBySubject = appendRecentAttempt(
      recentAttemptsBySubject,
      attempt.level,
      r.subject,
      r.questionId,
      r.isCorrect,
      todayKey,
    );

    if (r.isCorrect) {
      runningCombo += 1;
      bestSessionCombo = Math.max(bestSessionCombo, runningCombo);
      if (mistakeSet.has(r.questionId) && isMistakeDueToday(next, r.questionId, todayKey)) {
        mistakeSet.delete(r.questionId);
        delete mistakeAddedDateById[r.questionId];
        mistakesClearedCount += 1;
      }
    } else {
      runningCombo = 0;
      if (!mistakeSet.has(r.questionId)) {
        mistakeSet.add(r.questionId);
        mistakesAddedCount += 1;
      }
      mistakeAddedDateById[r.questionId] = todayKey;
    }
  }

  const baseXp = XP_VALUES.mockBase;
  const correctXp = attempt.correctCount * XP_VALUES.mockPerCorrect;
  const passingBonusXp = attempt.passed ? XP_VALUES.mockPassBonus : 0;

  let dailyGoalBonusXp = 0;
  const dailyGoalBonusClaimedDates = [...next.dailyGoalBonusClaimedDates];
  if (
    attempt.answeredCount > 0 &&
    nextDailyCount >= next.dailyGoal &&
    !dailyGoalBonusClaimedDates.includes(todayKey)
  ) {
    dailyGoalBonusClaimedDates.push(todayKey);
    dailyGoalBonusXp = XP_VALUES.dailyGoalBonus;
  }

  const totalXpBeforeTopic =
    next.totalXp + baseXp + correctXp + passingBonusXp + dailyGoalBonusXp;

  next = {
    ...next,
    totalXp: totalXpBeforeTopic,
    bestCombo: Math.max(next.bestCombo, bestSessionCombo),
    currentCombo: 0,
    dailyCountsByDate,
    dailyGoalBonusClaimedDates,
    mistakeIds: Array.from(mistakeSet),
    mistakeAddedDateById,
    mistakesClearedTotal: next.mistakesClearedTotal + mistakesClearedCount,
    questionOutcomes,
    recentAttemptsBySubject,
    mockExamsCompleted: next.mockExamsCompleted + 1,
    mockExamsPassed: next.mockExamsPassed + (attempt.passed ? 1 : 0),
  };

  // Check newly mastered topics
  const masteredTopics = [...next.masteredTopics];
  const newlyMasteredTopics: string[] = [];
  for (const pair of touchedTopics) {
    const [subject, topic] = pair.split(':::');
    const tKey = makeTopicKey(attempt.level, subject, topic);
    if (!masteredTopics.includes(tKey)) {
      const info = getTopicMastery(next, attempt.level, subject, topic);
      if (info.status === 'mastered') {
        masteredTopics.push(tKey);
        newlyMasteredTopics.push(topic);
      }
    }
  }

  const topicBonusXp = newlyMasteredTopics.length * XP_VALUES.topicMasteredBonus;
  next = {
    ...next,
    masteredTopics,
    totalXp: next.totalXp + topicBonusXp,
  };

  const {nextUnlocked, newIds} = evaluateNewBadges(next, attempt.level, isoNow);
  next = {...next, unlockedBadges: nextUnlocked};

  for (const bId of newIds) {
    const def = getBadgeById(bId);
    if (def) {
      toasts.push({
        id: makeToastId(`badge-${bId}`),
        kind: 'badge',
        title: `Badge Unlocked: ${def.title}`,
        detail: def.description,
      });
    }
  }

  return {
    nextState: next,
    toasts,
    summary: {
      totalXpEarned: baseXp + correctXp + passingBonusXp + dailyGoalBonusXp + topicBonusXp,
      baseXp,
      correctXp,
      passingBonusXp,
      dailyGoalBonusXp,
      mistakesClearedCount,
      mistakesAddedCount,
      bestSessionCombo,
      newlyMasteredTopics,
      newlyUnlockedBadges: newIds,
    },
  };
}

/**
 * One-time backfill so existing learners with saved attempts immediately
 * see accurate XP, topic mastery, mistakes, and badges without starting at zero.
 */
export function backfillGamificationFromAttempts(attempts: ExamAttempt[]): GamificationState {
  let state = createInitialGamificationState();
  if (attempts.length === 0) return state;

  // Process oldest to newest
  const chronological = [...attempts].reverse();
  const mistakeSet = new Set<string>();

  for (const attempt of chronological) {
    const dayKey = getDateKey(new Date(attempt.completedAt));
    state.dailyCountsByDate[dayKey] =
      (state.dailyCountsByDate[dayKey] ?? 0) + attempt.answeredCount;

    let runCombo = 0;
    for (const r of attempt.responses) {
      if (r.selectedIndex === null) continue;
      state.questionOutcomes[r.questionId] = r.isCorrect;
      state.recentAttemptsBySubject = appendRecentAttempt(
        state.recentAttemptsBySubject,
        attempt.level,
        r.subject,
        r.questionId,
        r.isCorrect,
        dayKey,
      );
      if (r.isCorrect) {
        runCombo += 1;
        state.bestCombo = Math.max(state.bestCombo, runCombo);
        if (mistakeSet.has(r.questionId)) {
          const addedDate = state.mistakeAddedDateById[r.questionId];
          if (!addedDate || addedDate < dayKey) {
            mistakeSet.delete(r.questionId);
            delete state.mistakeAddedDateById[r.questionId];
            state.mistakesClearedTotal += 1;
          }
        }
      } else {
        runCombo = 0;
        mistakeSet.add(r.questionId);
        state.mistakeAddedDateById[r.questionId] = dayKey;
      }
    }

    if (attempt.mode === 'mock') {
      state.mockExamsCompleted += 1;
      if (attempt.passed) state.mockExamsPassed += 1;
      state.totalXp +=
        XP_VALUES.mockBase +
        attempt.correctCount * XP_VALUES.mockPerCorrect +
        (attempt.passed ? XP_VALUES.mockPassBonus : 0);
    } else {
      state.totalXp +=
        attempt.correctCount * XP_VALUES.practiceCorrect +
        Math.max(0, attempt.answeredCount - attempt.correctCount) * XP_VALUES.practiceAttempt;
    }

    if (state.dailyCountsByDate[dayKey] >= state.dailyGoal) {
      if (!state.dailyGoalBonusClaimedDates.includes(dayKey)) {
        state.dailyGoalBonusClaimedDates.push(dayKey);
        state.totalXp += XP_VALUES.dailyGoalBonus;
      }
    }
  }

  state.mistakeIds = Array.from(mistakeSet);

  // Recompute streaks from active dates
  const activeDates = Object.keys(state.dailyCountsByDate)
    .filter((d) => state.dailyCountsByDate[d] > 0)
    .sort();
  let longest = 0;
  let running = 0;
  let prevDate: string | null = null;
  for (const d of activeDates) {
    if (prevDate && diffDaysBetweenKeys(prevDate, d) === 1) {
      running += 1;
    } else {
      running = 1;
    }
    longest = Math.max(longest, running);
    prevDate = d;
  }
  state.longestStreak = longest;
  state.currentStreak = running;
  state.lastActiveDate = prevDate;

  // Evaluate mastered topics for both levels
  for (const lvl of ['pro', 'subpro'] as ExamLevel[]) {
    const {items} = getAllTopicsForLevel(lvl, state);
    for (const item of items) {
      if (item.status === 'mastered') {
        const key = makeTopicKey(lvl, item.subject, item.topic);
        if (!state.masteredTopics.includes(key)) {
          state.masteredTopics.push(key);
        }
      }
    }
  }

  const latestLevel = chronological[chronological.length - 1]?.level ?? 'pro';
  const {nextUnlocked} = evaluateNewBadges(state, latestLevel, new Date().toISOString());
  state.unlockedBadges = nextUnlocked;

  return state;
}

export function getRecentDateKeys(count: number = 7): {
  key: string;
  dayLabel: string;
  dayNum: number;
  isToday: boolean;
}[] {
  const today = new Date();
  const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const result: {key: string; dayLabel: string; dayNum: number; isToday: boolean}[] = [];

  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    result.push({
      key: getDateKey(d),
      dayLabel: labels[d.getDay()],
      dayNum: d.getDate(),
      isToday: i === 0,
    });
  }
  return result;
}

export function getExamCountdownInfo(targetExamDate: string | null): {
  daysLeft: number;
  label: string;
  isPast: boolean;
  isToday: boolean;
} | null {
  if (!targetExamDate) return null;
  const todayKey = getDateKey();
  const daysLeft = diffDaysBetweenKeys(todayKey, targetExamDate);
  if (daysLeft === 0) {
    return {daysLeft: 0, label: 'Exam day is today!', isPast: false, isToday: true};
  }
  if (daysLeft < 0) {
    return {
      daysLeft,
      label: `${Math.abs(daysLeft)} ${Math.abs(daysLeft) === 1 ? 'day' : 'days'} since target date`,
      isPast: true,
      isToday: false,
    };
  }
  return {
    daysLeft,
    label: `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`,
    isPast: false,
    isToday: false,
  };
}
