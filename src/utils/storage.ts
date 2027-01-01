import {AppTheme, ExamAttempt, GamificationState, UserPreferences} from '../types';
import {backfillGamificationFromAttempts, DEFAULT_DAILY_GOAL} from './gamification';

const ATTEMPTS_KEY = 'lingkod_reviewer_attempts_v1';
const PREFS_KEY = 'lingkod_reviewer_prefs_v1';
const GAMIFICATION_KEY = 'lingkod_reviewer_gamification_v1';

const DEFAULT_PREFERENCES: UserPreferences = {
  level: 'pro',
  mockDurationMinutes: 5,
  theme: 'civic',
};

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadPreferences(): UserPreferences {
  if (!canUseStorage()) return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    const level = parsed.level === 'subpro' ? 'subpro' : 'pro';
    const rawMinutes = Number(parsed.mockDurationMinutes);
    const mockDurationMinutes =
      Number.isFinite(rawMinutes) && rawMinutes >= 1 && rawMinutes <= 180
        ? Math.round(rawMinutes)
        : DEFAULT_PREFERENCES.mockDurationMinutes;
    const theme: AppTheme =
      parsed.theme === 'paper' || parsed.theme === 'dark' ? parsed.theme : 'civic';
    return {level, mockDurationMinutes, theme};
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: UserPreferences): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function loadAttempts(): ExamAttempt[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ExamAttempt[];
  } catch {
    return [];
  }
}

export function saveAttempts(attempts: ExamAttempt[]): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function loadGamification(existingAttempts: ExamAttempt[] = []): GamificationState {
  if (!canUseStorage()) return backfillGamificationFromAttempts(existingAttempts);
  try {
    const raw = window.localStorage.getItem(GAMIFICATION_KEY);
    if (!raw) {
      const seeded = backfillGamificationFromAttempts(existingAttempts);
      if (existingAttempts.length > 0) {
        saveGamification(seeded);
      }
      return seeded;
    }
    const parsed = JSON.parse(raw) as Partial<GamificationState>;
    const rawGoal = Number(parsed.dailyGoal);
    const dailyGoal =
      Number.isFinite(rawGoal) && rawGoal >= 5 && rawGoal <= 200
        ? Math.round(rawGoal)
        : DEFAULT_DAILY_GOAL;
    return {
      version: 1,
      totalXp: Number.isFinite(Number(parsed.totalXp)) ? Math.max(0, Number(parsed.totalXp)) : 0,
      currentCombo: Number.isFinite(Number(parsed.currentCombo))
        ? Math.max(0, Number(parsed.currentCombo))
        : 0,
      bestCombo: Number.isFinite(Number(parsed.bestCombo))
        ? Math.max(0, Number(parsed.bestCombo))
        : 0,
      dailyGoal,
      dailyCountsByDate:
        parsed.dailyCountsByDate && typeof parsed.dailyCountsByDate === 'object'
          ? parsed.dailyCountsByDate
          : {},
      dailyGoalBonusClaimedDates: Array.isArray(parsed.dailyGoalBonusClaimedDates)
        ? parsed.dailyGoalBonusClaimedDates
        : [],
      currentStreak: Number.isFinite(Number(parsed.currentStreak))
        ? Math.max(0, Number(parsed.currentStreak))
        : 0,
      longestStreak: Number.isFinite(Number(parsed.longestStreak))
        ? Math.max(0, Number(parsed.longestStreak))
        : 0,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      streakShields: Number.isFinite(Number(parsed.streakShields))
        ? Math.max(0, Number(parsed.streakShields))
        : 0,
      shieldEarnedAtStreak: Number.isFinite(Number(parsed.shieldEarnedAtStreak))
        ? Math.max(0, Number(parsed.shieldEarnedAtStreak))
        : 0,
      targetExamDate: typeof parsed.targetExamDate === 'string' ? parsed.targetExamDate : null,
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      mistakeAddedDateById:
        parsed.mistakeAddedDateById && typeof parsed.mistakeAddedDateById === 'object'
          ? parsed.mistakeAddedDateById
          : {},
      mistakesClearedTotal: Number.isFinite(Number(parsed.mistakesClearedTotal))
        ? Math.max(0, Number(parsed.mistakesClearedTotal))
        : 0,
      questionOutcomes:
        parsed.questionOutcomes && typeof parsed.questionOutcomes === 'object'
          ? parsed.questionOutcomes
          : {},
      recentAttemptsBySubject:
        parsed.recentAttemptsBySubject && typeof parsed.recentAttemptsBySubject === 'object'
          ? parsed.recentAttemptsBySubject
          : {},
      masteredTopics: Array.isArray(parsed.masteredTopics) ? parsed.masteredTopics : [],
      unlockedBadges:
        parsed.unlockedBadges && typeof parsed.unlockedBadges === 'object'
          ? parsed.unlockedBadges
          : {},
      mockExamsCompleted: Number.isFinite(Number(parsed.mockExamsCompleted))
        ? Math.max(0, Number(parsed.mockExamsCompleted))
        : 0,
      mockExamsPassed: Number.isFinite(Number(parsed.mockExamsPassed))
        ? Math.max(0, Number(parsed.mockExamsPassed))
        : 0,
    };
  } catch {
    return backfillGamificationFromAttempts(existingAttempts);
  }
}

export function saveGamification(state: GamificationState): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}
