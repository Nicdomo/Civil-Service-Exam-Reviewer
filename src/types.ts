export type QuestionLevel = 'pro' | 'subpro' | 'both';
export type ExamLevel = 'pro' | 'subpro';
export type ExamMode = 'practice' | 'mock';
export type AppView =
  | 'overview'
  | 'mock-setup'
  | 'session'
  | 'results'
  | 'history'
  | 'progress'
  | 'tips';
export type AppTheme = 'civic' | 'paper' | 'dark';

/**
 * Exact Philippine Civil Service Reviewer question schema.
 */
export interface ReviewerQuestion {
  id: string;
  level: QuestionLevel;
  subject: string;
  topic: string;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubjectBreakdown {
  subject: string;
  correct: number;
  total: number;
  percentage: number;
  passed: boolean;
}

export interface AttemptQuestionSnapshot {
  questionId: string;
  level: QuestionLevel;
  subject: string;
  topic: string;
  question: string;
  choices: string[];
  correctIndex: number;
  selectedIndex: number | null;
  explanation: string;
  isCorrect: boolean;
}

export interface CustomPracticeConfig {
  selections: Record<string, string[]>;
  questionLimit: number | null;
}

export interface ExamAttempt {
  id: string;
  completedAt: string;
  mode: ExamMode;
  level: ExamLevel;
  subjectFilter: string | null;
  topicFilter?: string | null;
  customPractice?: CustomPracticeConfig | null;
  isMistakeReview?: boolean;
  rewardsSummary?: ExamRewardsSummary;
  totalQuestions: number;
  correctCount: number;
  answeredCount: number;
  percentage: number;
  passed: boolean;
  elapsedSeconds: number;
  configuredDurationSeconds: number | null;
  timedOut: boolean;
  subjectBreakdowns: SubjectBreakdown[];
  responses: AttemptQuestionSnapshot[];
}

export interface UserPreferences {
  level: ExamLevel;
  mockDurationMinutes: number;
  theme: AppTheme;
}

export interface ActiveSession {
  mode: ExamMode;
  level: ExamLevel;
  subjectFilter: string | null;
  topicFilter?: string | null;
  customPractice?: CustomPracticeConfig | null;
  isMistakeReview?: boolean;
  questions: ReviewerQuestion[];
  answers: Record<string, number>;
  flaggedIds: string[];
  currentIndex: number;
  startedAt: number;
  configuredDurationSeconds: number | null;
  remainingSeconds: number | null;
}

export type ReadinessTierId =
  | 'getting-started'
  | 'building'
  | 'almost-ready'
  | 'borderline'
  | 'ready';

export interface ReadinessPillar {
  id: 'accuracy' | 'balance' | 'mocks' | 'mistakes';
  label: string;
  score: number;
  maxScore: number;
  detail: string;
  actionLabel?: string;
}

export interface RecentAttemptEntry {
  questionId: string;
  isCorrect: boolean;
  dateKey: string;
}

export interface TopicReadinessInfo {
  topic: string;
  subject: string;
  totalItems: number;
  attemptedItems: number;
  correctItems: number;
  accuracyPct: number | null;
  mistakeCount: number;
  status: 'new' | 'needs-work' | 'on-track' | 'mastered';
}

export interface SubjectReadinessInfo {
  subject: string;
  totalItems: number;
  attemptedItems: number;
  correctItems: number;
  accuracyPct: number | null;
  coveragePct: number;
  confidence: number;
  mistakeCount: number;
  masteredTopics: number;
  totalTopics: number;
  status: 'new' | 'needs-work' | 'on-track' | 'ready';
  topics: TopicReadinessInfo[];
}

export interface ExamReadinessSummary {
  overallPct: number;
  tierId: ReadinessTierId;
  tierLabel: string;
  tierTagline: string;
  guardrailSubjects: string[];
  guardrailReasons: string[];
  isCappedByGuardrail: boolean;
  readySubjectsCount: number;
  totalEligibleItems: number;
  attemptedItems: number;
  correctItems: number;
  recentMockAvgPct: number | null;
  mockCount: number;
  eligibleMockCount: number;
  passedEligibleMockCount: number;
  pacingStatus: 'on-pace' | 'watch-pacing' | null;
  trackMistakeCount: number;
  dueMistakesCount: number;
  scheduledMistakesCount: number;
  masteredTopicsCount: number;
  totalTopicsCount: number;
  pillars: ReadinessPillar[];
  subjects: SubjectReadinessInfo[];
}

export type BadgeId =
  | 'first-step'
  | 'warming-up'
  | 'streak-3'
  | 'streak-7'
  | 'streak-14'
  | 'combo-5'
  | 'combo-10'
  | 'mistake-sweeper'
  | 'topic-master'
  | 'halfway-scholar'
  | 'mock-finisher'
  | 'pass-club';

export interface BadgeDefinition {
  id: BadgeId;
  title: string;
  description: string;
  target: number;
}

export interface GamificationState {
  version: number;
  totalXp: number;
  currentCombo: number;
  bestCombo: number;
  dailyGoal: number;
  dailyCountsByDate: Record<string, number>;
  dailyGoalBonusClaimedDates: string[];
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  streakShields: number;
  shieldEarnedAtStreak: number;
  targetExamDate: string | null;
  mistakeIds: string[];
  mistakeAddedDateById: Record<string, string>;
  mistakesClearedTotal: number;
  questionOutcomes: Record<string, boolean>;
  recentAttemptsBySubject: Record<string, RecentAttemptEntry[]>;
  masteredTopics: string[];
  unlockedBadges: Record<string, string>;
  mockExamsCompleted: number;
  mockExamsPassed: number;
}

export type RewardToastKind =
  | 'xp'
  | 'combo'
  | 'mistake-cleared'
  | 'daily-goal'
  | 'topic-mastered'
  | 'badge'
  | 'shield'
  | 'tip-unlocked';

export interface RewardToast {
  id: string;
  kind: RewardToastKind;
  title: string;
  detail?: string;
  xpAmount?: number;
}

export interface ExamRewardsSummary {
  totalXpEarned: number;
  baseXp: number;
  correctXp: number;
  passingBonusXp: number;
  dailyGoalBonusXp: number;
  mistakesClearedCount: number;
  mistakesAddedCount: number;
  bestSessionCombo: number;
  newlyMasteredTopics: string[];
  newlyUnlockedBadges: BadgeId[];
}

export interface TopicMasteryInfo {
  topic: string;
  subject: string;
  totalItems: number;
  attemptedItems: number;
  correctItems: number;
  accuracyPct: number | null;
  status: 'new' | 'in-progress' | 'mastered';
}
