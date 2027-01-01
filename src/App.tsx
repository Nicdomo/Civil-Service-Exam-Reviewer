/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useRef, useState} from 'react';
import {X} from 'lucide-react';
import {FooterInfoDialog, FooterInfoTopic} from './components/FooterInfoDialog';
import {Header} from './components/Header';
import {HistoryView} from './components/HistoryView';
import {MockSetupModal} from './components/MockSetupModal';
import {OverviewView} from './components/OverviewView';
import {PracticeSetupModal} from './components/PracticeSetupModal';
import {ProgressView} from './components/ProgressView';
import {QuizSessionView, XpFeedback} from './components/QuizSessionView';
import {ResultsView} from './components/ResultsView';
import {RewardToastLayer} from './components/RewardToastLayer';
import {TipsView} from './components/TipsView';
import {SAMPLE_QUESTIONS} from './data/questions';
import {getNewlyUnlockedTipCards} from './data/tips';
import {
  ActiveSession,
  AppTheme,
  AppView,
  CustomPracticeConfig,
  ExamAttempt,
  ExamLevel,
  GamificationState,
  RewardToast,
} from './types';
import {
  applyMockExamRewards,
  applyPracticeAnswerOutcome,
  createInitialGamificationState,
  getDateKey,
  isMistakeDueToday,
} from './utils/gamification';
import {buildExamAttempt} from './utils/scoring';
import {sampleCustomPracticeQuestions, sampleSessionQuestions} from './utils/blueprint';
import {prepareSessionQuestions} from './utils/shuffle';
import {
  loadAttempts,
  loadGamification,
  loadPreferences,
  saveAttempts,
  saveGamification,
  savePreferences,
} from './utils/storage';

export default function App() {
  const initialPrefs = loadPreferences();
  const initialAttempts = loadAttempts();

  const [view, setView] = useState<AppView>('overview');
  const [level, setLevel] = useState<ExamLevel>(initialPrefs.level);
  const [mockDurationMinutes, setMockDurationMinutes] = useState<number>(
    initialPrefs.mockDurationMinutes,
  );
  const [theme, setTheme] = useState<AppTheme>(initialPrefs.theme);
  const [attempts, setAttempts] = useState<ExamAttempt[]>(initialAttempts);
  const [gamification, setGamification] = useState<GamificationState>(() =>
    loadGamification(initialAttempts),
  );
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [inspectedAttempt, setInspectedAttempt] = useState<ExamAttempt | null>(null);
  const [inspectedFromHistory, setInspectedFromHistory] = useState(false);

  const [toasts, setToasts] = useState<RewardToast[]>([]);
  const [sessionCombo, setSessionCombo] = useState(0);
  const [lastXpFeedback, setLastXpFeedback] = useState<XpFeedback | null>(null);
  const [footerInfo, setFooterInfo] = useState<FooterInfoTopic | null>(null);
  const [showPracticeSetup, setShowPracticeSetup] = useState(false);
  const [showMockSetup, setShowMockSetup] = useState(false);
  const [pendingPracticeStart, setPendingPracticeStart] = useState<{
    subject: string;
    topic: string | null;
    level: ExamLevel;
  } | null>(null);

  const sessionRef = useRef<ActiveSession | null>(null);
  sessionRef.current = activeSession;

  const gamificationRef = useRef<GamificationState>(gamification);
  gamificationRef.current = gamification;

  // Guard against farming XP/combos/daily counts via "Retry question" within the same session
  const awardedIdsRef = useRef<Set<string>>(new Set());
  const feedbackSeqRef = useRef(0);

  const pushToasts = useCallback((items: RewardToast[]) => {
    if (items.length === 0) return;
    setToasts((prev) => [...prev, ...items].slice(-8));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    if (!pendingPracticeStart) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setPendingPracticeStart(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingPracticeStart]);

  const commitGamification = useCallback((next: GamificationState) => {
    gamificationRef.current = next;
    setGamification(next);
    saveGamification(next);
  }, []);

  const resetSessionFeedback = useCallback(() => {
    awardedIdsRef.current = new Set();
    setSessionCombo(0);
    setLastXpFeedback(null);
  }, []);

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
      let attempt = buildExamAttempt(session, timedOut);

      if (session.mode === 'mock') {
        const prevXp = gamificationRef.current.totalXp;
        const {nextState, summary, toasts: mockToasts} = applyMockExamRewards(
          gamificationRef.current,
          attempt,
        );
        const newlyUnlockedTips = getNewlyUnlockedTipCards(prevXp, nextState.totalXp);
        const tipToasts: RewardToast[] =
          newlyUnlockedTips.length === 1
            ? [
                {
                  id: `tip-unlock-${newlyUnlockedTips[0].id}-${Date.now()}`,
                  kind: 'tip-unlocked',
                  title: `Tip Card #${String(newlyUnlockedTips[0].order).padStart(2, '0')} Unlocked!`,
                  detail: `${newlyUnlockedTips[0].category} · ${newlyUnlockedTips[0].title}`,
                },
              ]
            : newlyUnlockedTips.length > 1
              ? [
                  {
                    id: `tip-unlock-batch-${Date.now()}`,
                    kind: 'tip-unlocked',
                    title: `${newlyUnlockedTips.length} Tip Cards Unlocked!`,
                    detail: `Cards #${String(newlyUnlockedTips[0].order).padStart(2, '0')}–#${String(newlyUnlockedTips[newlyUnlockedTips.length - 1].order).padStart(2, '0')} ready on Tips`,
                  },
                ]
              : [];
        attempt = {...attempt, rewardsSummary: summary};
        commitGamification(nextState);
        pushToasts([...mockToasts, ...tipToasts]);
      }

      sessionRef.current = null;
      setAttempts((prev) => {
        const updated = [attempt, ...prev];
        saveAttempts(updated);
        return updated;
      });
      setActiveSession(null);
      resetSessionFeedback();
      setInspectedAttempt(attempt);
      setInspectedFromHistory(false);
      setView('results');
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [commitGamification, pushToasts, resetSessionFeedback],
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
      const questions = sampleSessionQuestions(targetLevel, subjectFilter, topicFilter);
      resetSessionFeedback();
      setActiveSession({
        mode: 'practice',
        level: targetLevel,
        subjectFilter,
        topicFilter,
        isMistakeReview: false,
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
    [level, mockDurationMinutes, persistPrefs, resetSessionFeedback, theme],
  );

  const startCustomPracticeSession = useCallback(
    (targetLevel: ExamLevel, config: CustomPracticeConfig) => {
      if (targetLevel !== level) {
        setLevel(targetLevel);
        persistPrefs(targetLevel, mockDurationMinutes, theme);
      }

      const activeSubjects = Object.entries(config.selections).filter(
        ([, topics]) => topics.length > 0,
      );
      const singleSubject = activeSubjects.length === 1 ? activeSubjects[0][0] : null;
      const singleTopic =
        activeSubjects.length === 1 && activeSubjects[0][1].length === 1
          ? activeSubjects[0][1][0]
          : null;

      const questions = sampleCustomPracticeQuestions(
        targetLevel,
        config.selections,
        config.questionLimit,
      );
      if (questions.length === 0) return;

      setShowPracticeSetup(false);
      resetSessionFeedback();
      setActiveSession({
        mode: 'practice',
        level: targetLevel,
        subjectFilter: singleSubject,
        topicFilter: singleTopic,
        customPractice: config,
        isMistakeReview: false,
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
    [level, mockDurationMinutes, persistPrefs, resetSessionFeedback, theme],
  );

  const startMistakeReviewSession = useCallback(
    (subjectFilter: string | null = null, topicFilter: string | null = null) => {
      const mistakeSet = new Set(gamificationRef.current.mistakeIds);
      let questions = SAMPLE_QUESTIONS.filter((q) => {
        if (!mistakeSet.has(q.id)) return false;
        if (subjectFilter && q.subject !== subjectFilter) return false;
        if (topicFilter && q.topic !== topicFilter) return false;
        return true;
      });

      // Prefer active level mistakes when opening the general Mistake Review Queue,
      // and prioritize items due today over items missed earlier today.
      if (!subjectFilter && !topicFilter) {
        const levelSpecific = questions.filter((q) => q.level === 'both' || q.level === level);
        if (levelSpecific.length > 0) {
          questions = levelSpecific;
        }
      }

      const todayKey = getDateKey();
      const dueQuestions = questions.filter((q) =>
        isMistakeDueToday(gamificationRef.current, q.id, todayKey),
      );
      if (dueQuestions.length > 0) {
        questions = dueQuestions;
      }

      if (questions.length === 0) {
        setView('progress');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }

      resetSessionFeedback();
      setActiveSession({
        mode: 'practice',
        level,
        subjectFilter,
        topicFilter,
        isMistakeReview: true,
        questions: prepareSessionQuestions(questions),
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
    [level, resetSessionFeedback],
  );

  const startMockSession = useCallback(
    (targetLevel: ExamLevel, durationMinutes: number) => {
      if (targetLevel !== level) {
        setLevel(targetLevel);
      }
      setMockDurationMinutes(durationMinutes);
      persistPrefs(targetLevel, durationMinutes, theme);
      const questions = sampleSessionQuestions(targetLevel);
      const durationSeconds = durationMinutes * 60;
      setShowMockSetup(false);
      resetSessionFeedback();
      setActiveSession({
        mode: 'mock',
        level: targetLevel,
        subjectFilter: null,
        topicFilter: null,
        isMistakeReview: false,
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
    [level, persistPrefs, resetSessionFeedback, theme],
  );

  const handleNavigate = useCallback(
    (target: 'overview' | 'practice' | 'mock-setup' | 'tips' | 'progress' | 'history') => {
      if (target === 'tips' && view === 'session' && sessionRef.current?.mode === 'mock') {
        return;
      }
      if (target === 'practice') {
        if (sessionRef.current?.mode === 'practice') {
          if (view !== 'session') {
            setView('session');
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
          return;
        }
        setShowPracticeSetup(true);
        return;
      }
      if (target === 'mock-setup') {
        if (view === 'session' && sessionRef.current?.mode === 'mock') {
          return;
        }
        setShowMockSetup(true);
        return;
      }
      // Keep an active practice session intact while browsing other tabs so
      // starting a new practice run from History/Results can confirm replacing it.
      if (sessionRef.current?.mode !== 'practice') {
        resetSessionFeedback();
        setActiveSession(null);
      }
      setView(target);
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [resetSessionFeedback, view],
  );

  const handleSelectAnswer = useCallback(
    (questionId: string, choiceIndex: number) => {
      const current = sessionRef.current;
      if (!current) return;
      if (current.mode === 'practice' && typeof current.answers[questionId] === 'number') {
        return;
      }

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

      if (current.mode === 'practice' && !awardedIdsRef.current.has(questionId)) {
        const question = current.questions.find((q) => q.id === questionId);
        if (question) {
          awardedIdsRef.current.add(questionId);
          const isCorrect = choiceIndex === question.correctIndex;
          const prevXp = gamificationRef.current.totalXp;
          const outcome = applyPracticeAnswerOutcome(
            gamificationRef.current,
            question,
            isCorrect,
            current.level,
            Boolean(current.isMistakeReview),
          );
          const newlyUnlockedTips = getNewlyUnlockedTipCards(prevXp, outcome.nextState.totalXp);
          const tipToasts: RewardToast[] =
            newlyUnlockedTips.length === 1
              ? [
                  {
                    id: `tip-unlock-${newlyUnlockedTips[0].id}-${Date.now()}`,
                    kind: 'tip-unlocked',
                    title: `Tip Card #${String(newlyUnlockedTips[0].order).padStart(2, '0')} Unlocked!`,
                    detail: `${newlyUnlockedTips[0].category} · ${newlyUnlockedTips[0].title}`,
                  },
                ]
              : newlyUnlockedTips.length > 1
                ? [
                    {
                      id: `tip-unlock-batch-${Date.now()}`,
                      kind: 'tip-unlocked',
                      title: `${newlyUnlockedTips.length} Tip Cards Unlocked!`,
                      detail: `Cards #${String(newlyUnlockedTips[0].order).padStart(2, '0')}–#${String(newlyUnlockedTips[newlyUnlockedTips.length - 1].order).padStart(2, '0')} ready on Tips`,
                    },
                  ]
                : [];
          commitGamification(outcome.nextState);
          setSessionCombo(isCorrect ? outcome.comboCount : 0);
          feedbackSeqRef.current += 1;
          setLastXpFeedback({
            id: feedbackSeqRef.current,
            questionId,
            xp: outcome.xpEarned,
            isCorrect,
            combo: outcome.comboCount,
            mistakeCleared: outcome.mistakeCleared,
            mistakeScheduledForTomorrow: outcome.mistakeScheduledForTomorrow,
          });
          pushToasts([...outcome.toasts, ...tipToasts]);
        }
      }
    },
    [commitGamification, pushToasts],
  );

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

  const handleChangePracticeSubject = useCallback(
    (subject: string | null) => {
      resetSessionFeedback();
      setActiveSession((prev) => {
        if (!prev || prev.mode !== 'practice') return prev;
        const questions = sampleSessionQuestions(prev.level, subject, null);
        return {
          ...prev,
          subjectFilter: subject,
          topicFilter: null,
          isMistakeReview: false,
          questions,
          answers: {},
          flaggedIds: [],
          currentIndex: 0,
          startedAt: Date.now(),
        };
      });
    },
    [resetSessionFeedback],
  );

  const handleChangePracticeTopic = useCallback(
    (topic: string | null) => {
      resetSessionFeedback();
      setActiveSession((prev) => {
        if (!prev || prev.mode !== 'practice' || !prev.subjectFilter) return prev;
        const questions = sampleSessionQuestions(prev.level, prev.subjectFilter, topic);
        return {
          ...prev,
          topicFilter: topic,
          isMistakeReview: false,
          questions,
          answers: {},
          flaggedIds: [],
          currentIndex: 0,
          startedAt: Date.now(),
        };
      });
    },
    [resetSessionFeedback],
  );

  const handleResetSession = useCallback(() => {
    resetSessionFeedback();
    setActiveSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        questions: prev.isMistakeReview
          ? prepareSessionQuestions(prev.questions)
          : prev.customPractice
            ? sampleCustomPracticeQuestions(
                prev.level,
                prev.customPractice.selections,
                prev.customPractice.questionLimit,
              )
            : sampleSessionQuestions(prev.level, prev.subjectFilter, prev.topicFilter ?? null),
        answers: {},
        flaggedIds: [],
        currentIndex: 0,
        startedAt: Date.now(),
      };
    });
  }, [resetSessionFeedback]);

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

  const handleUpdateDailyGoal = useCallback(
    (goal: number) => {
      const clamped = Math.max(5, Math.min(200, Math.round(goal)));
      commitGamification({...gamificationRef.current, dailyGoal: clamped});
    },
    [commitGamification],
  );

  const handleUpdateTargetExamDate = useCallback(
    (date: string | null) => {
      commitGamification({...gamificationRef.current, targetExamDate: date});
    },
    [commitGamification],
  );

  const handleResetGamification = useCallback(() => {
    const fresh = createInitialGamificationState();
    commitGamification(fresh);
    setToasts([]);
    resetSessionFeedback();
  }, [commitGamification, resetSessionFeedback]);

  const handleRetakeFromResults = useCallback(() => {
    if (!inspectedAttempt) return;
    if (inspectedAttempt.isMistakeReview) {
      startMistakeReviewSession(
        inspectedAttempt.subjectFilter,
        inspectedAttempt.topicFilter ?? null,
      );
      return;
    }
    if (inspectedAttempt.mode === 'mock') {
      setLevel(inspectedAttempt.level);
      setShowMockSetup(true);
    } else if (inspectedAttempt.customPractice) {
      startCustomPracticeSession(inspectedAttempt.level, inspectedAttempt.customPractice);
    } else {
      startPracticeSession(
        inspectedAttempt.subjectFilter,
        inspectedAttempt.level,
        inspectedAttempt.topicFilter ?? null,
      );
    }
  }, [inspectedAttempt, startCustomPracticeSession, startMistakeReviewSession, startPracticeSession]);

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
            gamification={gamification}
            onLevelChange={handleLevelChange}
            onStartPractice={(subjectFilter, topicFilter) =>
              startPracticeSession(subjectFilter ?? null, undefined, topicFilter ?? null)
            }
            onStartMistakeReview={(subjectFilter, topicFilter) =>
              startMistakeReviewSession(subjectFilter ?? null, topicFilter ?? null)
            }
            onOpenPracticeSetup={() => setShowPracticeSetup(true)}
            onOpenMockSetup={() => handleNavigate('mock-setup')}
          />
        )}

        {view === 'tips' && activeSession?.mode !== 'mock' && (
          <TipsView
            totalXp={gamification.totalXp}
            onStartPractice={() => startPracticeSession(null)}
            onOpenMockSetup={() => handleNavigate('mock-setup')}
          />
        )}

        {view === 'progress' && (
          <ProgressView
            level={level}
            attempts={attempts}
            gamification={gamification}
            onLevelChange={handleLevelChange}
            onUpdateDailyGoal={handleUpdateDailyGoal}
            onUpdateTargetExamDate={handleUpdateTargetExamDate}
            onStartMistakeReview={(subjectFilter, topicFilter) =>
              startMistakeReviewSession(subjectFilter ?? null, topicFilter ?? null)
            }
            onStartPractice={(subjectFilter, topicFilter) =>
              startPracticeSession(subjectFilter ?? null, undefined, topicFilter ?? null)
            }
            onOpenMockSetup={() => handleNavigate('mock-setup')}
            onResetGamification={handleResetGamification}
          />
        )}

        {view === 'session' && activeSession && (
          <QuizSessionView
            session={activeSession}
            sessionCombo={sessionCombo}
            lastXpFeedback={lastXpFeedback}
            onSelectAnswer={handleSelectAnswer}
            onClearAnswer={handleClearAnswer}
            onToggleFlag={handleToggleFlag}
            onJumpToIndex={handleJumpToIndex}
            onChangePracticeSubject={handleChangePracticeSubject}
            onChangePracticeTopic={handleChangePracticeTopic}
            onResetSession={handleResetSession}
            onSubmitSession={handleSubmitSession}
            onExitSession={() => {
              resetSessionFeedback();
              setActiveSession(null);
              setView('overview');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
          />
        )}

        {view === 'results' && inspectedAttempt && (
          <ResultsView
            attempt={inspectedAttempt}
            fromHistory={inspectedFromHistory}
            onRetake={handleRetakeFromResults}
            onPracticeSubject={(subject, topic) => {
              const normalizedTopic = topic ?? null;
              if (sessionRef.current?.mode === 'practice') {
                setPendingPracticeStart({
                  subject,
                  topic: normalizedTopic,
                  level: inspectedAttempt.level,
                });
                return;
              }
              startPracticeSession(subject, inspectedAttempt.level, normalizedTopic);
            }}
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

      <footer className="mt-14 border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-7 text-xs text-ink-muted sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-navy">Lingkod Reviewer</p>
            <p className="mt-0.5 leading-relaxed">
              © 2027 · Built by{' '}
              <a
                href="https://github.com/Nicdomo"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:text-gold-text hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Nicdomo
              </a>{' '}
              · Saved locally in your browser · Not affiliated with the CSC.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {(
              [
                {id: 'about', label: 'About'},
                {id: 'help', label: 'Help'},
                {id: 'privacy', label: 'Privacy'},
                {id: 'terms', label: 'Terms'},
              ] as {id: FooterInfoTopic; label: string}[]
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => setFooterInfo(link.id)}
                className="font-medium text-ink-muted transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://www.csc.gov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-muted transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              CSC Website
            </a>
            <a
              href="https://github.com/Nicdomo/Civil-Service-Exam-Reviewer/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-muted transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Report an Error
            </a>
          </nav>
        </div>
      </footer>

      <FooterInfoDialog topic={footerInfo} onClose={() => setFooterInfo(null)} />
      {showPracticeSetup && (
        <PracticeSetupModal
          initialLevel={level}
          gamification={gamification}
          attempts={attempts}
          onClose={() => setShowPracticeSetup(false)}
          onStart={startCustomPracticeSession}
        />
      )}
      {showMockSetup && (
        <MockSetupModal
          initialLevel={level}
          onClose={() => setShowMockSetup(false)}
          onStart={startMockSession}
        />
      )}
      {pendingPracticeStart && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="replace-practice-dialog-title"
          onClick={() => setPendingPracticeStart(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="replace-practice-dialog-title"
                  className="font-display text-xl font-semibold leading-snug text-navy"
                >
                  Start new practice session?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  Starting a practice session for{' '}
                  <span className="font-semibold text-navy">
                    {pendingPracticeStart.topic ?? pendingPracticeStart.subject}
                  </span>{' '}
                  will end your current active practice session. Any unsubmitted answers will not be
                  saved.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPendingPracticeStart(null)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setPendingPracticeStart(null)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = pendingPracticeStart;
                  setPendingPracticeStart(null);
                  startPracticeSession(next.subject, next.level, next.topic);
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-action px-4 py-2 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
              >
                Start new session
              </button>
            </div>
          </div>
        </div>
      )}
      <RewardToastLayer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
