/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useRef, useState} from 'react';
import {Header} from './components/Header';
import {HistoryView} from './components/HistoryView';
import {MockSetupView} from './components/MockSetupView';
import {OverviewView} from './components/OverviewView';
import {QuizSessionView} from './components/QuizSessionView';
import {ResultsView} from './components/ResultsView';
import {ThemeSwitcher} from './components/ThemeSwitcher';
import {getQuestionsForLevel} from './data/questions';
import {ActiveSession, AppTheme, AppView, ExamAttempt, ExamLevel} from './types';
import {buildExamAttempt} from './utils/scoring';
import {
  loadAttempts,
  loadPreferences,
  saveAttempts,
  savePreferences,
} from './utils/storage';

export default function App() {
  const initialPrefs = loadPreferences();

  const [view, setView] = useState<AppView>('overview');
  const [level, setLevel] = useState<ExamLevel>(initialPrefs.level);
  const [mockDurationMinutes, setMockDurationMinutes] = useState<number>(
    initialPrefs.mockDurationMinutes,
  );
  const [theme, setTheme] = useState<AppTheme>(initialPrefs.theme);
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => loadAttempts());
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [inspectedAttempt, setInspectedAttempt] = useState<ExamAttempt | null>(null);
  const [inspectedFromHistory, setInspectedFromHistory] = useState(false);

  const sessionRef = useRef<ActiveSession | null>(null);
  sessionRef.current = activeSession;

  const persistPrefs = useCallback(
    (nextLevel: ExamLevel, nextDuration: number, nextTheme: AppTheme) => {
      savePreferences({
        level: nextLevel,
        mockDurationMinutes: nextDuration,
        theme: nextTheme,
      });
    },
    [],
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'civic') {
      root.removeAttribute('data-theme');
      root.classList.remove('dark');
    } else {
      root.setAttribute('data-theme', theme);
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme]);

  const handleThemeChange = useCallback(
    (nextTheme: AppTheme) => {
      setTheme(nextTheme);
      persistPrefs(level, mockDurationMinutes, nextTheme);
    },
    [level, mockDurationMinutes, persistPrefs],
  );

  const handleLevelChange = useCallback(
    (nextLevel: ExamLevel) => {
      setLevel(nextLevel);
      persistPrefs(nextLevel, mockDurationMinutes, theme);
    },
    [mockDurationMinutes, persistPrefs, theme],
  );

  const finalizeSession = useCallback(
    (session: ActiveSession, timedOut: boolean) => {
      const attempt = buildExamAttempt(session, timedOut);
      setAttempts((prev) => {
        const updated = [attempt, ...prev];
        saveAttempts(updated);
        return updated;
      });
      setActiveSession(null);
      setInspectedAttempt(attempt);
      setInspectedFromHistory(false);
      setView('results');
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [],
  );

  // Accurate Mock Exam countdown timer with automatic submission on timeout
  useEffect(() => {
    if (view !== 'session' || !activeSession || activeSession.mode !== 'mock') {
      return;
    }

    const timerId = window.setInterval(() => {
      setActiveSession((prev) => {
        if (!prev || prev.mode !== 'mock' || prev.remainingSeconds === null) {
          return prev;
        }
        const nextSeconds = prev.remainingSeconds - 1;
        if (nextSeconds <= 0) {
          window.clearInterval(timerId);
          window.setTimeout(() => {
            if (sessionRef.current) {
              finalizeSession({...sessionRef.current, remainingSeconds: 0}, true);
            }
          }, 0);
          return {...prev, remainingSeconds: 0};
        }
        return {...prev, remainingSeconds: nextSeconds};
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [activeSession?.mode, activeSession?.startedAt, finalizeSession, view]);

  const startPracticeSession = useCallback(
    (
      subjectFilter: string | null = null,
      overrideLevel?: ExamLevel,
      topicFilter: string | null = null,
    ) => {
      const targetLevel = overrideLevel ?? level;
      if (overrideLevel && overrideLevel !== level) {
        setLevel(overrideLevel);
        persistPrefs(overrideLevel, mockDurationMinutes, theme);
      }
      const questions = getQuestionsForLevel(targetLevel, subjectFilter, topicFilter);
      setActiveSession({
        mode: 'practice',
        level: targetLevel,
        subjectFilter,
        topicFilter,
        questions,
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
        startedAt: Date.now(),
        configuredDurationSeconds: null,
        remainingSeconds: null,
      });
      setView('session');
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [level, mockDurationMinutes, persistPrefs, theme],
  );

  const startMockSession = useCallback(
    (durationMinutes: number) => {
      setMockDurationMinutes(durationMinutes);
      persistPrefs(level, durationMinutes, theme);
      const questions = getQuestionsForLevel(level);
      const durationSeconds = durationMinutes * 60;
      setActiveSession({
        mode: 'mock',
        level,
        subjectFilter: null,
        topicFilter: null,
        questions,
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
        startedAt: Date.now(),
        configuredDurationSeconds: durationSeconds,
        remainingSeconds: durationSeconds,
      });
      setView('session');
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [level, persistPrefs, theme],
  );

  const handleNavigate = useCallback(
    (target: 'overview' | 'practice' | 'mock-setup' | 'history') => {
      if (target === 'practice') {
        startPracticeSession(null);
        return;
      }
      setActiveSession((prev) => (target === 'overview' || target === 'history' || target === 'mock-setup' ? null : prev));
      setView(target);
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [startPracticeSession],
  );

  const handleSelectAnswer = useCallback((questionId: string, choiceIndex: number) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      if (prev.mode === 'practice' && typeof prev.answers[questionId] === 'number') {
        return prev;
      }
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: choiceIndex,
        },
      };
    });
  }, []);

  const handleClearAnswer = useCallback((questionId: string) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const nextAnswers = {...prev.answers};
      delete nextAnswers[questionId];
      return {
        ...prev,
        answers: nextAnswers,
      };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: string) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const exists = prev.flaggedIds.includes(questionId);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== questionId)
          : [...prev.flaggedIds, questionId],
      };
    });
  }, []);

  const handleJumpToIndex = useCallback((index: number) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const clamped = Math.max(0, Math.min(prev.questions.length - 1, index));
      return {...prev, currentIndex: clamped};
    });
  }, []);

  const handleChangePracticeSubject = useCallback((subject: string | null) => {
    setActiveSession((prev) => {
      if (!prev || prev.mode !== 'practice') return prev;
      const questions = getQuestionsForLevel(prev.level, subject, null);
      return {
        ...prev,
        subjectFilter: subject,
        topicFilter: null,
        questions,
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
        startedAt: Date.now(),
      };
    });
  }, []);

  const handleChangePracticeTopic = useCallback((topic: string | null) => {
    setActiveSession((prev) => {
      if (!prev || prev.mode !== 'practice' || !prev.subjectFilter) return prev;
      const questions = getQuestionsForLevel(prev.level, prev.subjectFilter, topic);
      return {
        ...prev,
        topicFilter: topic,
        questions,
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
        startedAt: Date.now(),
      };
    });
  }, []);

  const handleResetSession = useCallback(() => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
        startedAt: Date.now(),
      };
    });
  }, []);

  const handleSubmitSession = useCallback(() => {
    if (!activeSession) return;
    finalizeSession(activeSession, false);
  }, [activeSession, finalizeSession]);

  const handleInspectAttempt = useCallback((attempt: ExamAttempt) => {
    setInspectedAttempt(attempt);
    setInspectedFromHistory(true);
    setView('results');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleClearHistory = useCallback(() => {
    setAttempts([]);
    saveAttempts([]);
  }, []);

  const handleRetakeFromResults = useCallback(() => {
    if (!inspectedAttempt) return;
    if (inspectedAttempt.mode === 'mock') {
      setLevel(inspectedAttempt.level);
      setActiveSession(null);
      setView('mock-setup');
      window.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      startPracticeSession(
        inspectedAttempt.subjectFilter,
        inspectedAttempt.level,
        inspectedAttempt.topicFilter ?? null,
      );
    }
  }, [inspectedAttempt, startPracticeSession]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header
        activeView={view}
        sessionMode={activeSession?.mode ?? null}
        theme={theme}
        onThemeChange={handleThemeChange}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {view === 'overview' && (
          <OverviewView
            level={level}
            attempts={attempts}
            onLevelChange={handleLevelChange}
            onStartPractice={(subjectFilter, topicFilter) =>
              startPracticeSession(subjectFilter ?? null, undefined, topicFilter ?? null)
            }
            onOpenMockSetup={() => handleNavigate('mock-setup')}
            onOpenHistory={() => handleNavigate('history')}
          />
        )}

        {view === 'mock-setup' && (
          <MockSetupView
            level={level}
            defaultDurationMinutes={mockDurationMinutes}
            onLevelChange={handleLevelChange}
            onStartMock={startMockSession}
            onCancel={() => handleNavigate('overview')}
          />
        )}

        {view === 'session' && activeSession && (
          <QuizSessionView
            session={activeSession}
            onSelectAnswer={handleSelectAnswer}
            onClearAnswer={handleClearAnswer}
            onToggleFlag={handleToggleFlag}
            onJumpToIndex={handleJumpToIndex}
            onChangePracticeSubject={handleChangePracticeSubject}
            onChangePracticeTopic={handleChangePracticeTopic}
            onResetSession={handleResetSession}
            onSubmitSession={handleSubmitSession}
            onExitSession={() => handleNavigate('overview')}
          />
        )}

        {view === 'results' && inspectedAttempt && (
          <ResultsView
            attempt={inspectedAttempt}
            fromHistory={inspectedFromHistory}
            onRetake={handleRetakeFromResults}
            onPracticeSubject={(subject) => startPracticeSession(subject, inspectedAttempt.level)}
            onOpenHistory={() => handleNavigate('history')}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {view === 'history' && (
          <HistoryView
            attempts={attempts}
            onInspectAttempt={handleInspectAttempt}
            onClearHistory={handleClearHistory}
            onStartPractice={() => startPracticeSession(null)}
            onOpenMockSetup={() => handleNavigate('mock-setup')}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-6 text-xs text-ink-muted md:flex-row md:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-medium text-navy">Lingkod Reviewer</p>
            <p className="mt-0.5">
              Career Service Examination prep · Scores and theme saved locally in this browser
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-medium text-ink-muted">Theme</span>
            <ThemeSwitcher theme={theme} onChange={handleThemeChange} variant="segmented" />
          </div>
        </div>
      </footer>
    </div>
  );
}
