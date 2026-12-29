export type QuestionLevel = 'pro' | 'subpro' | 'both';
export type ExamLevel = 'pro' | 'subpro';
export type ExamMode = 'practice' | 'mock';
export type AppView = 'overview' | 'mock-setup' | 'session' | 'results' | 'history' | 'progress';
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

export interface ExamAttempt {
  id: string;
  completedAt: string;
  mode: ExamMode;
  level: ExamLevel;
  subjectFilter: string | null;
  topicFilter?: string | null;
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
  isMistakeReview?: boolean;
  questions: ReviewerQuestion[];
  answers: Record<string, number>;
  flaggedIds: string[];
  currentIndex: number;
  startedAt: number;
  configuredDurationSeconds: number | null;
  remainingSeconds: number | null;
}

export interface RankTier {
  id: string;
  title: string;
  minXp: number;
  tagline: string;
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
  mistakesClearedTotal: number;
  questionOutcomes: Record<string, boolean>;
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
  | 'rank-up'
  | 'badge'
  | 'shield';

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
  previousRankTitle: string;
  newRankTitle: string;
  rankedUp: boolean;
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
