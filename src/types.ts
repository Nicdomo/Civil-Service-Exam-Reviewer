export type QuestionLevel = 'pro' | 'subpro' | 'both';
export type ExamLevel = 'pro' | 'subpro';
export type ExamMode = 'practice' | 'mock';
export type AppView = 'overview' | 'mock-setup' | 'session' | 'results' | 'history';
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
  questions: ReviewerQuestion[];
  answers: Record<string, number>;
  flaggedIds: string[];
  currentIndex: number;
  startedAt: number;
  configuredDurationSeconds: number | null;
  remainingSeconds: number | null;
}
