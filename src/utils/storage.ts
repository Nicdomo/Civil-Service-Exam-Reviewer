import {AppTheme, ExamAttempt, UserPreferences} from '../types';

const ATTEMPTS_KEY = 'lingkod_reviewer_attempts_v1';
const PREFS_KEY = 'lingkod_reviewer_prefs_v1';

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
