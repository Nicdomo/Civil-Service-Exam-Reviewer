import {useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertTriangle,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flame,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Zap,
} from 'lucide-react';
import {LEVEL_LABELS, SAMPLE_QUESTIONS} from '../data/questions';
import {
  ExamAttempt,
  ExamLevel,
  GamificationState,
  ReadinessPillar,
  ReadinessTierId,
  SubjectReadinessInfo,
  TopicReadinessInfo,
} from '../types';
import {
  BADGE_DEFINITIONS,
  computeExamReadiness,
  getBadgeProgress,
  getDateKey,
  getEffectiveStreak,
  getExamCountdownInfo,
  getRecentDateKeys,
  getRequiredSubjectItems,
  getRequiredTopicItems,
  MASTERY_THRESHOLD,
  READY_THRESHOLD,
} from '../utils/gamification';
import {BadgeIcon} from './BadgeIcon';

interface ProgressViewProps {
  level: ExamLevel;
  attempts: ExamAttempt[];
  gamification: GamificationState;
  onLevelChange: (level: ExamLevel) => void;
  onUpdateDailyGoal: (goal: number) => void;
  onUpdateTargetExamDate: (date: string | null) => void;
  onStartMistakeReview: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onStartPractice: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onOpenMockSetup: () => void;
  onResetGamification: () => void;
}

const GOAL_PRESETS = [10, 20, 30, 50];

function MomentumReadinessRing({pct, isReady}: {pct: number; isReady: boolean}) {
  const clamped = Math.min(100, Math.max(0, pct));
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);

  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60" aria-hidden="true">
        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke="var(--theme-surface-muted)"
          strokeWidth="5"
        />
        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke={isReady ? 'var(--theme-pass)' : 'var(--theme-gold)'}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      <span
        className={`absolute font-mono text-[11px] font-semibold tabular-nums ${
          isReady ? 'text-pass' : 'text-navy'
        }`}
      >
        {Math.round(clamped)}%
      </span>
    </div>
  );
}

function ReadinessGauge({
  pct,
  tierId,
  tierLabel,
}: {
  pct: number;
  tierId: ReadinessTierId;
  tierLabel: string;
}) {
  const clamped = Math.min(100, Math.max(0, pct));
  const radius = 66;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);
  const strokeColor =
    tierId === 'ready'
      ? 'var(--theme-pass)'
      : tierId === 'borderline' || tierId === 'almost-ready'
        ? 'var(--theme-gold)'
        : tierId === 'building'
          ? 'var(--theme-warn)'
          : 'var(--theme-line-strong)';

  // Position of the 80% pass benchmark tick on the circle
  const passAngle = (MASTERY_THRESHOLD / 100) * 2 * Math.PI - Math.PI / 2;
  const tickInner = radius - 10;
  const tickOuter = radius + 10;
  const tx1 = 80 + tickInner * Math.cos(passAngle);
  const ty1 = 80 + tickInner * Math.sin(passAngle);
  const tx2 = 80 + tickOuter * Math.cos(passAngle);
  const ty2 = 80 + tickOuter * Math.sin(passAngle);

  // Position of the 83% Exam Ready safety-margin tick
  const readyAngle = (READY_THRESHOLD / 100) * 2 * Math.PI - Math.PI / 2;
  const rx1 = 80 + (radius - 7) * Math.cos(readyAngle);
  const ry1 = 80 + (radius - 7) * Math.sin(readyAngle);
  const rx2 = 80 + (radius + 7) * Math.cos(readyAngle);
  const ry2 = 80 + (radius + 7) * Math.sin(readyAngle);

  return (
    <div className="relative flex h-44 w-44 shrink-0 items-center justify-center sm:h-48 sm:w-48">
      <svg
        viewBox="0 0 160 160"
        className="h-full w-full"
        role="img"
        aria-label={`Exam readiness ${Math.round(clamped)} percent — ${tierLabel}`}
      >
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="var(--theme-surface-muted)"
          strokeWidth="12"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 80 80)"
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
        {/* 80% benchmark tick */}
        <line
          x1={tx1}
          y1={ty1}
          x2={tx2}
          y2={ty2}
          stroke="var(--theme-navy)"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* 83% Exam Ready safety-margin tick */}
        <line
          x1={rx1}
          y1={ry1}
          x2={rx2}
          y2={ry2}
          stroke="var(--theme-pass)"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-navy">
          {Math.round(clamped)}%
        </span>
        <span className="mt-0.5 text-[11px] font-medium text-ink-muted">Readiness</span>
      </div>
    </div>
  );
}

function getSubjectStatusMeta(status: SubjectReadinessInfo['status']): {
  label: string;
  textClass: string;
  barClass: string;
  icon: 'ready' | 'on-track' | 'needs-work' | 'new';
} {
  switch (status) {
    case 'ready':
      return {
        label: 'Ready',
        textClass: 'text-pass',
        barClass: 'bg-pass',
        icon: 'ready',
      };
    case 'on-track':
      return {
        label: 'On track',
        textClass: 'text-gold-text',
        barClass: 'bg-gold',
        icon: 'on-track',
      };
    case 'needs-work':
      return {
        label: 'Below 80%',
        textClass: 'text-fail',
        barClass: 'bg-fail',
        icon: 'needs-work',
      };
    default:
      return {
        label: 'Not started',
        textClass: 'text-ink-muted',
        barClass: 'bg-transparent',
        icon: 'new',
      };
  }
}

function getTopicRowPresentation(
  topic: TopicReadinessInfo,
  requiredTopicItems: number,
): {
  label: string;
  textClass: string;
  barClass: string;
  isLowSample: boolean;
} {
  if (topic.attemptedItems === 0) {
    return {
      label: 'Not started',
      textClass: 'text-ink-muted',
      barClass: 'bg-transparent',
      isLowSample: false,
    };
  }

  const isLowSample = topic.attemptedItems < requiredTopicItems;
  const barClass = isLowSample
    ? 'bg-line-strong'
    : topic.status === 'mastered'
      ? 'bg-pass'
      : topic.status === 'needs-work'
        ? 'bg-fail'
        : 'bg-gold';

  if (topic.mistakeCount > 0) {
    return {
      label: `${topic.mistakeCount} ${topic.mistakeCount === 1 ? 'mistake' : 'mistakes'}`,
      textClass: 'text-warn',
      barClass,
      isLowSample,
    };
  }

  if (isLowSample) {
    return {
      label: `${topic.attemptedItems}/${requiredTopicItems} tried`,
      textClass: 'text-ink-muted',
      barClass,
      isLowSample: true,
    };
  }

  if (topic.status === 'mastered') {
    return {label: 'Mastered', textClass: 'text-pass', barClass, isLowSample: false};
  }
  if (topic.status === 'needs-work') {
    return {label: 'Below 80%', textClass: 'text-fail', barClass, isLowSample: false};
  }
  return {label: 'On track', textClass: 'text-gold-text', barClass, isLowSample: false};
}

function StatusGlyph({kind}: {kind: 'ready' | 'on-track' | 'needs-work' | 'new'}) {
  if (kind === 'ready') {
    return <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-pass" aria-hidden="true" />;
  }
  if (kind === 'needs-work') {
    return <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-fail" aria-hidden="true" />;
  }
  if (kind === 'on-track') {
    return <Target className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />;
  }
  return <Clock className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />;
}

export function ProgressView({
  level,
  attempts,
  gamification,
  onLevelChange,
  onUpdateDailyGoal,
  onUpdateTargetExamDate,
  onStartMistakeReview,
  onStartPractice,
  onOpenMockSetup,
  onResetGamification,
}: ProgressViewProps) {
  const [customGoal, setCustomGoal] = useState(String(gamification.dailyGoal));
  const [confirmReset, setConfirmReset] = useState(false);
  const [editingStripDate, setEditingStripDate] = useState(false);

  const readiness = useMemo(
    () => computeExamReadiness(level, gamification, attempts),
    [attempts, gamification, level],
  );

  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(() => new Set());

  const readinessHeroRef = useRef<HTMLElement | null>(null);
  const breakdownRef = useRef<HTMLElement | null>(null);
  const streakGoalRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setExpandedSubjects(new Set());
  }, [level]);

  const toggleSubject = (subject: string) => {
    setExpandedSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(subject)) {
        next.delete(subject);
      } else {
        next.add(subject);
      }
      return next;
    });
  };

  const allExpanded =
    readiness.subjects.length > 0 &&
    readiness.subjects.every((s) => expandedSubjects.has(s.subject));

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedSubjects(new Set());
    } else {
      setExpandedSubjects(new Set(readiness.subjects.map((s) => s.subject)));
    }
  };

  const todayKey = getDateKey();
  const todayCount = gamification.dailyCountsByDate[todayKey] ?? 0;
  const remainingToday = Math.max(0, gamification.dailyGoal - todayCount);
  const goalComplete = todayCount >= gamification.dailyGoal;
  const goalPct = Math.min(
    100,
    Math.round((todayCount / Math.max(1, gamification.dailyGoal)) * 100),
  );
  const streakInfo = getEffectiveStreak(gamification, todayKey);
  const recentDays = getRecentDateKeys(7);
  const countdown = getExamCountdownInfo(gamification.targetExamDate);
  const unmasteredTopics = readiness.totalTopicsCount - readiness.masteredTopicsCount;

  // Group queued mistakes across the bank by subject & topic
  const mistakeGroupsMap = new Map<
    string,
    {subject: string; topic: string; count: number}
  >();
  const questionById = new Map(SAMPLE_QUESTIONS.map((q) => [q.id, q]));
  let totalValidMistakes = 0;

  for (const id of gamification.mistakeIds) {
    const q = questionById.get(id);
    if (!q) continue;
    totalValidMistakes += 1;
    const key = `${q.subject}::${q.topic}`;
    const existing = mistakeGroupsMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      mistakeGroupsMap.set(key, {
        subject: q.subject,
        topic: q.topic,
        count: 1,
      });
    }
  }
  const mistakeGroups = Array.from(mistakeGroupsMap.values()).sort((a, b) => b.count - a.count);

  const unlockedCount = Object.keys(gamification.unlockedBadges).length;

  const suggestedPace = (() => {
    if (!countdown || countdown.isPast || countdown.daysLeft <= 0) return null;
    const remainingItems = Math.max(
      readiness.totalEligibleItems - readiness.attemptedItems,
      readiness.trackMistakeCount,
    );
    if (remainingItems === 0) return null;
    return Math.max(5, Math.ceil(remainingItems / countdown.daysLeft));
  })();

  const handleApplyCustomGoal = () => {
    const parsed = Math.round(Number(customGoal));
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.max(5, Math.min(200, parsed));
    setCustomGoal(String(clamped));
    onUpdateDailyGoal(clamped);
  };

  const handlePillarAction = (pillarId: ReadinessPillar['id']) => {
    if (pillarId === 'accuracy') {
      onStartPractice(null, null);
    } else if (pillarId === 'balance') {
      breakdownRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else if (pillarId === 'mocks') {
      onOpenMockSetup();
    } else if (pillarId === 'mistakes') {
      onStartMistakeReview(null, null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
            Exam Readiness · {LEVEL_LABELS[level]}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Progress &amp; Readiness
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Measured against the strict 80.00% Civil Service Exam mark across accuracy, coverage,
            timed mocks, and cleared mistakes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartPractice(null, null)}
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-action px-4 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:min-h-[42px] sm:w-auto sm:py-2"
        >
          Keep Studying
        </button>
      </div>

      {/* Compact 4-Metric Momentum Strip (moved from Overview) */}
      <section
        aria-label="Study momentum"
        className="mt-8 grid grid-cols-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(20,42,67,0.04)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
      >
        {/* 1. Day Streak */}
        <button
          type="button"
          onClick={() => streakGoalRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'})}
          className="flex items-start gap-3.5 p-5 text-left transition-colors hover:bg-canvas/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-navy">
            <Flame
              className={`h-5 w-5 ${
                streakInfo.streak > 0
                  ? streakInfo.activeToday
                    ? 'animate-flame-bounce text-warn'
                    : 'text-gold-text'
                  : 'text-navy/60'
              }`}
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink-muted">Day Streak</span>
              {gamification.streakShields > 0 && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                  {gamification.streakShields}
                </span>
              )}
            </div>
            <p className="mt-1 font-display text-2xl font-semibold leading-none tabular-nums text-navy">
              {streakInfo.streak}{' '}
              <span className="font-sans text-sm font-medium text-navy/85">
                {streakInfo.streak === 1 ? 'day' : 'days'}
              </span>
            </p>
            <p className="mt-2 text-xs">
              {streakInfo.activeToday ? (
                <span className="font-medium text-pass">Active today</span>
              ) : streakInfo.atRisk ? (
                <span className="font-medium text-warn">Study today to keep it</span>
              ) : (
                <span className="text-ink-muted">Answer 1 item to start</span>
              )}
            </p>
          </div>
        </button>

        {/* 2. Today's Goal */}
        <button
          type="button"
          onClick={() => streakGoalRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'})}
          className="flex items-start gap-3.5 p-5 text-left transition-colors hover:bg-canvas/60 sm:border-l sm:border-line lg:border-l-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-navy">
            <Target
              className={`h-5 w-5 ${goalComplete ? 'text-pass' : 'text-navy'}`}
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink-muted">Today&apos;s Goal</span>
              <span className="font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                {goalPct}%
              </span>
            </div>
            <p className="mt-1 font-display text-2xl font-semibold leading-none tabular-nums text-navy">
              {todayCount}{' '}
              <span className="font-sans text-sm font-normal text-ink-muted">
                / {gamification.dailyGoal}
              </span>
            </p>
            <p
              className={`mt-2 text-xs ${
                goalComplete ? 'font-medium text-pass' : 'text-ink-muted'
              }`}
            >
              {goalComplete ? 'Goal hit! +50 XP bonus' : `${remainingToday} left today`}
            </p>
          </div>
        </button>

        {/* 3. Exam Readiness */}
        <button
          type="button"
          onClick={() => readinessHeroRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'})}
          className="flex items-center gap-3.5 p-5 text-left transition-colors hover:bg-canvas/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        >
          <MomentumReadinessRing
            pct={readiness.overallPct}
            isReady={readiness.tierId === 'ready'}
          />
          <div className="min-w-0 flex-1">
            <span className="text-xs font-medium text-ink-muted">Exam Readiness</span>
            <p className="mt-0.5 font-display text-2xl font-semibold leading-none tabular-nums text-navy">
              {Math.round(readiness.overallPct)}%
            </p>
            <div className="relative mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${
                  readiness.tierId === 'ready' ? 'bg-pass' : 'bg-gold'
                }`}
                style={{
                  transform: `scaleX(${
                    readiness.overallPct === 0
                      ? 0
                      : Math.max(0.03, readiness.overallPct / 100)
                  })`,
                }}
              />
              <span
                aria-hidden="true"
                title="80.00% readiness target"
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-navy/40"
                style={{left: `${MASTERY_THRESHOLD}%`}}
              />
            </div>
            <p className="mt-1.5 flex items-center justify-between gap-2 text-xs text-ink-muted">
              <span className="tabular-nums">
                {readiness.masteredTopicsCount}/{readiness.totalTopicsCount} topics
              </span>
              <span className="font-mono font-semibold tabular-nums text-gold-text">
                {gamification.totalXp.toLocaleString()} XP
              </span>
            </p>
          </div>
        </button>

        {/* 4. Exam Countdown */}
        <div className="flex items-start gap-3.5 p-5 sm:border-l sm:border-line lg:border-l-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-gold-text">
            {countdown ? (
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Trophy className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-xs font-medium text-ink-muted">Exam Countdown</span>
            {editingStripDate ? (
              <div className="mt-2 space-y-1.5">
                <input
                  type="date"
                  value={gamification.targetExamDate ?? ''}
                  onChange={(e) => {
                    onUpdateTargetExamDate(e.target.value || null);
                    setEditingStripDate(false);
                  }}
                  aria-label="Target exam date"
                  className="min-h-[36px] w-full rounded-md border border-line-strong bg-canvas px-2 py-1 text-xs font-medium text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                />
                <button
                  type="button"
                  onClick={() => setEditingStripDate(false)}
                  className="text-xs font-medium text-ink-muted hover:text-navy"
                >
                  Cancel
                </button>
              </div>
            ) : countdown ? (
              <>
                <p className="mt-1 font-display text-2xl font-semibold leading-none tabular-nums text-navy">
                  {countdown.isToday ? 'Today' : Math.abs(countdown.daysLeft)}
                  {!countdown.isToday && (
                    <span className="ml-1 font-sans text-xs font-medium text-ink-muted">
                      {countdown.isPast
                        ? 'days past'
                        : countdown.daysLeft === 1
                          ? 'day left'
                          : 'days left'}
                    </span>
                  )}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-mono tabular-nums text-ink-muted">
                    {gamification.targetExamDate}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingStripDate(true)}
                    className="shrink-0 font-semibold text-navy underline decoration-line-strong underline-offset-4 hover:decoration-navy"
                  >
                    Change
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="mt-1 font-display text-xl font-semibold leading-tight text-navy">
                  No date set
                </p>
                <button
                  type="button"
                  onClick={() => setEditingStripDate(true)}
                  className="mt-2 inline-flex items-center text-xs font-semibold text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:text-gold-text"
                >
                  Set exam date
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Exam Readiness Hero Panel */}
      <section
        ref={readinessHeroRef}
        className="mt-8 scroll-mt-20 rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-8"
      >
        <div className="flex flex-col items-center gap-7 lg:flex-row lg:items-center lg:gap-10">
          <ReadinessGauge
            pct={readiness.overallPct}
            tierId={readiness.tierId}
            tierLabel={readiness.tierLabel}
          />

          <div className="w-full min-w-0 flex-1 text-center lg:text-left">
            <div className="flex flex-col items-center gap-3 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-xs font-semibold text-gold-text">
                {LEVEL_LABELS[level]} Readiness Verdict
              </p>

              <div
                role="tablist"
                aria-label="Exam readiness level"
                className="w-full rounded-lg border border-line bg-surface-muted p-1 sm:inline-block sm:w-auto"
              >
                <div className="relative grid grid-cols-2">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-md bg-action shadow-xs transition-transform duration-300 ease-out ${
                      level === 'subpro' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                  />
                  {(['pro', 'subpro'] as ExamLevel[]).map((item) => {
                    const active = level === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onLevelChange(item)}
                        className={`relative z-10 min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                          active ? 'text-action-fg' : 'text-ink-muted hover:text-navy'
                        }`}
                      >
                        {LEVEL_LABELS[item]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:mt-1.5">
              {readiness.tierLabel}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted mx-auto lg:mx-0">
              {readiness.tierTagline}
            </p>

            {readiness.isCappedByGuardrail && (
              <div
                role="note"
                className="mt-4 inline-flex items-start gap-2 rounded-md border border-warn-line bg-warn-soft px-3.5 py-2.5 text-left text-xs text-navy"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden="true" />
                <span>
                  Still needed for <strong>Exam Ready</strong>:{' '}
                  {readiness.guardrailReasons.join(' · ')}.
                </span>
              </div>
            )}

            {/* Supporting Quiet Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
              <div>
                <p className="text-[11px] text-ink-muted">Total XP</p>
                <p className="mt-1 inline-flex items-center gap-1 font-mono text-lg font-semibold tabular-nums text-gold-text">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  {gamification.totalXp.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Topics Mastered</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-navy">
                  {readiness.masteredTopicsCount}/{readiness.totalTopicsCount}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Best Combo</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-navy">
                  {gamification.bestCombo}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Badges</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-navy">
                  {unlockedCount}/{BADGE_DEFINITIONS.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Pillar Score Breakdown */}
        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {readiness.pillars.map((pillar) => {
            const ratio = pillar.maxScore > 0 ? pillar.score / pillar.maxScore : 0;
            const complete = ratio >= 0.8;
            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-md border border-line bg-canvas p-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-navy">{pillar.label}</span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-navy">
                      {pillar.score.toFixed(1)}
                      <span className="font-normal text-ink-muted">/{pillar.maxScore}</span>
                    </span>
                  </div>

                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${
                        complete ? 'bg-pass' : 'bg-gold'
                      }`}
                      style={{
                        transform: `scaleX(${pillar.score === 0 ? 0 : Math.max(0.03, ratio)})`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-[11px] leading-snug text-ink-muted">{pillar.detail}</p>
                </div>

                {pillar.actionLabel && (
                  <button
                    type="button"
                    onClick={() => handlePillarAction(pillar.id)}
                    className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy"
                  >
                    {pillar.actionLabel}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Expandable Subject & Topic Progress Breakdown */}
      <section ref={breakdownRef} className="mt-10 scroll-mt-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">
              Subject &amp; Topic Breakdown
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Click any subject to inspect topics (5 items per topic, 25 per subject).
            </p>
          </div>

          <button
            type="button"
            onClick={toggleExpandAll}
            className="inline-flex min-h-[36px] items-center justify-center self-start text-xs font-semibold text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy whitespace-nowrap sm:self-auto"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {readiness.subjects.map((subject) => {
            const isExpanded = expandedSubjects.has(subject.subject);
            const meta = getSubjectStatusMeta(subject.status);
            const subjectPct = subject.accuracyPct ?? 0;
            const requiredSubject = getRequiredSubjectItems(subject.totalItems);
            const unstartedTopics = subject.topics.filter((t) => t.attemptedItems === 0).length;

            const sublineParts = [`${subject.attemptedItems} / ${requiredSubject} tried`];
            if (subject.mistakeCount > 0) {
              sublineParts.push(
                `${subject.mistakeCount} ${subject.mistakeCount === 1 ? 'mistake' : 'mistakes'}`,
              );
            } else if (
              subject.status === 'on-track' &&
              subject.attemptedItems >= requiredSubject &&
              unstartedTopics > 0
            ) {
              sublineParts.push(
                `${unstartedTopics} ${unstartedTopics === 1 ? 'topic' : 'topics'} unstarted`,
              );
            }

            return (
              <article
                key={subject.subject}
                className="overflow-hidden rounded-lg border border-line bg-surface"
              >
                {/* Subject Accordion Header (Shared 4-column desktop grid) */}
                <div className="px-5 py-4 sm:px-6 md:grid md:grid-cols-[minmax(0,1.4fr)_210px_112px_84px] md:items-center md:gap-4">
                  {/* Col 1: Chevron + Subject Name + 1-line Baseline */}
                  <div className="flex items-center justify-between gap-3 md:justify-start">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleSubject(subject.subject)}
                      className="group flex min-w-0 flex-1 items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    >
                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-navy' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold text-navy transition-colors group-hover:text-gold-text">
                          {subject.subject}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-muted">
                          {sublineParts.join(' · ')}
                        </p>
                      </div>
                    </button>

                    {/* Mobile single action link */}
                    <button
                      type="button"
                      onClick={() => onStartPractice(subject.subject, null)}
                      className="inline-flex min-h-[40px] shrink-0 items-center text-xs font-semibold text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy whitespace-nowrap md:hidden"
                    >
                      {subject.attemptedItems === 0 ? 'Start' : 'Practice'}
                    </button>
                  </div>

                  {/* Mobile second row: bar + % + status */}
                  <div className="mt-3 flex items-center gap-3 pl-7 md:hidden">
                    {subject.attemptedItems > 0 ? (
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
                          <div
                            className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${meta.barClass}`}
                            style={{
                              transform: `scaleX(${Math.min(1, Math.max(0.03, subjectPct / 100))})`,
                            }}
                          />
                          <span
                            aria-hidden="true"
                            title="80.00% passing benchmark"
                            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold"
                            style={{left: `${MASTERY_THRESHOLD}%`}}
                          />
                        </div>
                        <span className="w-10 shrink-0 text-right font-mono text-xs font-semibold tabular-nums text-navy">
                          {Math.round(subjectPct)}%
                        </span>
                      </div>
                    ) : (
                      <span className="flex-1 font-mono text-xs text-ink-muted">—</span>
                    )}
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap ${meta.textClass}`}
                    >
                      <StatusGlyph kind={meta.icon} />
                      {meta.label}
                    </span>
                  </div>

                  {/* Desktop Col 2: Fixed-width aligned bar + % */}
                  <div className="hidden md:flex md:items-center md:gap-2.5">
                    {subject.attemptedItems > 0 ? (
                      <>
                        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
                          <div
                            className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${meta.barClass}`}
                            style={{
                              transform: `scaleX(${Math.min(1, Math.max(0.03, subjectPct / 100))})`,
                            }}
                          />
                          <span
                            aria-hidden="true"
                            title="80.00% passing benchmark"
                            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold"
                            style={{left: `${MASTERY_THRESHOLD}%`}}
                          />
                        </div>
                        <span className="w-10 shrink-0 text-right font-mono text-xs font-semibold tabular-nums text-navy">
                          {Math.round(subjectPct)}%
                        </span>
                      </>
                    ) : (
                      <span className="font-mono text-xs text-ink-muted">—</span>
                    )}
                  </div>

                  {/* Desktop Col 3: Status label */}
                  <div className="hidden md:flex md:items-center">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap ${meta.textClass}`}
                    >
                      <StatusGlyph kind={meta.icon} />
                      {meta.label}
                    </span>
                  </div>

                  {/* Desktop Col 4: Single right-aligned text action */}
                  <div className="hidden md:flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => onStartPractice(subject.subject, null)}
                      className="inline-flex min-h-[36px] items-center text-xs font-semibold text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy whitespace-nowrap"
                    >
                      {subject.attemptedItems === 0 ? 'Start' : 'Practice'}
                    </button>
                  </div>
                </div>

                {/* Expanded Topic Rows (Matching 4-column desktop grid) */}
                {isExpanded && (
                  <div className="divide-y divide-line/80 border-t border-line bg-canvas/55">
                    {subject.topics.map((topic) => {
                      const requiredTopic = getRequiredTopicItems(topic.totalItems);
                      const row = getTopicRowPresentation(topic, requiredTopic);
                      const topicPct = topic.accuracyPct ?? 0;
                      const hasMistakes = topic.mistakeCount > 0;
                      const isUnstarted = topic.attemptedItems === 0;

                      const actionLabel = hasMistakes
                        ? `Clear ${topic.mistakeCount}`
                        : isUnstarted
                          ? 'Start'
                          : 'Practice';
                      const handleRowAction = () =>
                        hasMistakes
                          ? onStartMistakeReview(subject.subject, topic.topic)
                          : onStartPractice(subject.subject, topic.topic);

                      return (
                        <div
                          key={`${subject.subject}-${topic.topic}`}
                          className="px-5 py-3 sm:px-6 md:grid md:grid-cols-[minmax(0,1.4fr)_210px_112px_84px] md:items-center md:gap-4"
                        >
                          {/* Col 1: Topic Name */}
                          <div className="flex items-center justify-between gap-3 md:pl-7">
                            <span className="min-w-0 truncate text-sm font-medium text-navy">
                              {topic.topic}
                            </span>

                            {/* Mobile single action link */}
                            <button
                              type="button"
                              onClick={handleRowAction}
                              className={`inline-flex min-h-[40px] shrink-0 items-center text-xs font-semibold underline underline-offset-4 transition-colors whitespace-nowrap md:hidden ${
                                hasMistakes
                                  ? 'text-warn decoration-warn-line hover:text-navy hover:decoration-navy'
                                  : 'text-navy decoration-line-strong hover:decoration-navy'
                              }`}
                            >
                              {actionLabel}
                            </button>
                          </div>

                          {/* Mobile second row: bar + % + short label */}
                          <div className="mt-1.5 flex items-center gap-3 md:hidden">
                            {!isUnstarted ? (
                              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                                <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
                                  <div
                                    className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${row.barClass}`}
                                    style={{
                                      transform: `scaleX(${Math.min(1, Math.max(0.03, topicPct / 100))})`,
                                    }}
                                  />
                                  <span
                                    aria-hidden="true"
                                    title="80.00% mastery threshold"
                                    className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold/85"
                                    style={{left: `${MASTERY_THRESHOLD}%`}}
                                  />
                                </div>
                                <span
                                  className={`w-10 shrink-0 text-right font-mono text-xs font-semibold tabular-nums ${
                                    row.isLowSample ? 'text-ink-muted' : 'text-navy'
                                  }`}
                                >
                                  {Math.round(topicPct)}%
                                </span>
                              </div>
                            ) : (
                              <span className="flex-1 font-mono text-xs text-ink-muted">—</span>
                            )}
                            <span
                              className={`shrink-0 text-xs font-medium whitespace-nowrap ${row.textClass}`}
                            >
                              {row.label}
                            </span>
                          </div>

                          {/* Desktop Col 2: Fixed-width aligned bar + % */}
                          <div className="hidden md:flex md:items-center md:gap-2.5">
                            {!isUnstarted ? (
                              <>
                                <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
                                  <div
                                    className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${row.barClass}`}
                                    style={{
                                      transform: `scaleX(${Math.min(1, Math.max(0.03, topicPct / 100))})`,
                                    }}
                                  />
                                  <span
                                    aria-hidden="true"
                                    title="80.00% mastery threshold"
                                    className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold/85"
                                    style={{left: `${MASTERY_THRESHOLD}%`}}
                                  />
                                </div>
                                <span
                                  className={`w-10 shrink-0 text-right font-mono text-xs font-semibold tabular-nums ${
                                    row.isLowSample ? 'text-ink-muted' : 'text-navy'
                                  }`}
                                >
                                  {Math.round(topicPct)}%
                                </span>
                              </>
                            ) : (
                              <span className="font-mono text-xs text-ink-muted">—</span>
                            )}
                          </div>

                          {/* Desktop Col 3: Short status / sample count */}
                          <div className="hidden md:flex md:items-center">
                            <span className={`text-xs font-medium whitespace-nowrap ${row.textClass}`}>
                              {row.label}
                            </span>
                          </div>

                          {/* Desktop Col 4: Single right-aligned action link */}
                          <div className="hidden md:flex md:justify-end">
                            <button
                              type="button"
                              onClick={handleRowAction}
                              className={`inline-flex min-h-[36px] items-center text-xs font-semibold underline underline-offset-4 transition-colors whitespace-nowrap ${
                                hasMistakes
                                  ? 'text-warn decoration-warn-line hover:text-navy hover:decoration-navy'
                                  : 'text-navy decoration-line-strong hover:decoration-navy'
                              }`}
                            >
                              {actionLabel}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Streak + Daily Goal & Target Exam Countdown */}
      <section
        ref={streakGoalRef}
        className="mt-10 scroll-mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* Streak & Daily Goal Card */}
        <div className="rounded-lg border border-line bg-surface p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Flame
                  className={`h-5 w-5 ${
                    streakInfo.streak > 0 ? 'animate-flame-bounce text-warn' : 'text-line-strong'
                  }`}
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-semibold text-navy">
                  Streak &amp; Daily Goal
                </h2>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Earn a Streak Shield every 7 active days (up to 3 shields).
              </p>
            </div>

            <div className="flex items-center gap-4 text-right">
              <div>
                <p className="text-[11px] text-ink-muted">Current</p>
                <p className="font-mono text-xl font-bold tabular-nums text-navy">
                  {streakInfo.streak}d
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Longest</p>
                <p className="font-mono text-xl font-bold tabular-nums text-navy">
                  {gamification.longestStreak}d
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Shields</p>
                <p className="inline-flex items-center gap-1 font-mono text-xl font-bold tabular-nums text-gold-text">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {gamification.streakShields}
                </p>
              </div>
            </div>
          </div>

          {/* 7-Day Activity Strip */}
          <div className="mt-6 grid grid-cols-7 gap-2">
            {recentDays.map((day) => {
              const count = gamification.dailyCountsByDate[day.key] ?? 0;
              const hitGoal = count >= gamification.dailyGoal;
              const ratio = Math.min(1, count / Math.max(1, gamification.dailyGoal));
              return (
                <div
                  key={day.key}
                  className={`flex flex-col items-center rounded-md border px-1.5 py-2.5 text-center ${
                    hitGoal
                      ? 'border-pass-line bg-pass-soft/55'
                      : day.isToday
                        ? 'border-gold bg-gold-soft/45'
                        : 'border-line bg-canvas'
                  }`}
                >
                  <span className="text-[10px] font-medium text-ink-muted">{day.dayLabel}</span>
                  <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-navy">
                    {day.dayNum}
                  </span>
                  <div className="relative mt-2 h-8 w-2 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={`absolute right-0 bottom-0 left-0 origin-bottom rounded-full transition-transform duration-500 ${
                        hitGoal ? 'bg-pass' : 'bg-gold'
                      }`}
                      style={{
                        height: '100%',
                        transform: `scaleY(${count === 0 ? 0 : Math.max(0.12, ratio)})`,
                      }}
                    />
                  </div>
                  <span
                    className={`mt-1.5 inline-flex items-center gap-0.5 font-mono text-[10px] font-medium tabular-nums ${
                      hitGoal ? 'text-pass' : 'text-ink-muted'
                    }`}
                  >
                    {hitGoal && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
                    {count}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Goal Editor */}
          <div className="mt-6 border-t border-line pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-navy">
                <Target className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Daily Question Goal</span>
              </div>
              <span className="font-mono text-xs tabular-nums text-ink-muted">
                Today: {todayCount}/{gamification.dailyGoal}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {GOAL_PRESETS.map((preset) => {
                const active = gamification.dailyGoal === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setCustomGoal(String(preset));
                      onUpdateDailyGoal(preset);
                    }}
                    className={`min-h-[38px] rounded-md border px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-action bg-action text-action-fg'
                        : 'border-line bg-canvas text-navy hover:border-navy'
                    }`}
                  >
                    {preset} / day
                  </button>
                );
              })}

              <div className="ml-auto flex items-center gap-1.5">
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleApplyCustomGoal();
                  }}
                  aria-label="Custom daily question goal"
                  className="min-h-[38px] w-20 rounded-md border border-line-strong bg-canvas px-2.5 py-1 font-mono text-xs tabular-nums text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                />
                <button
                  type="button"
                  onClick={handleApplyCustomGoal}
                  className="min-h-[38px] rounded-md border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/50"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Target Exam Countdown Card */}
        <div className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-gold" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-navy">Exam Countdown</h2>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Set your target CSE date to pace your remaining topics.
            </p>

            <div className="mt-6 rounded-md border border-line bg-canvas p-5 text-center">
              {countdown ? (
                <>
                  <p className="font-mono text-4xl font-bold tabular-nums text-navy">
                    {countdown.isToday ? 'Today!' : Math.abs(countdown.daysLeft)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-gold-text">{countdown.label}</p>
                </>
              ) : (
                <>
                  <p className="font-display text-2xl font-semibold text-navy">Pick a target date</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Choose your exam schedule below to unlock pacing tips.
                  </p>
                </>
              )}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <input
                type="date"
                value={gamification.targetExamDate ?? ''}
                onChange={(e) => onUpdateTargetExamDate(e.target.value || null)}
                aria-label="Target Civil Service Exam date"
                className="min-h-[40px] flex-1 rounded-md border border-line-strong bg-canvas px-3 py-1.5 text-sm text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              />
              {gamification.targetExamDate && (
                <button
                  type="button"
                  onClick={() => onUpdateTargetExamDate(null)}
                  className="min-h-[40px] rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-2 border-t border-line pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">Unmastered topics ({LEVEL_LABELS[level]})</span>
              <span className="font-mono font-semibold tabular-nums text-navy">
                {unmasteredTopics} / {readiness.totalTopicsCount}
              </span>
            </div>
            {suggestedPace !== null && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-ink-muted">Suggested daily pace</span>
                <span className="font-mono font-semibold tabular-nums text-pass">
                  ~{suggestedPace} items / day
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mistake Review Queue Panel */}
      <section className="mt-8 rounded-lg border border-line bg-surface p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-warn" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-navy">
                Mistake Review Queue
              </h2>
              <span className="font-mono text-sm font-semibold tabular-nums text-warn">
                ({totalValidMistakes})
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Cleared mistakes lift your Readiness score, earn +15 XP, and count toward Mistake
              Sweeper.
            </p>
          </div>

          {totalValidMistakes > 0 && (
            <button
              type="button"
              onClick={() => onStartMistakeReview(null, null)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-md bg-action px-4 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:min-h-[40px] sm:w-auto sm:py-2 sm:text-xs"
            >
              Drill All Mistakes
            </button>
          )}
        </div>

        {totalValidMistakes === 0 ? (
          <div className="mt-5 flex flex-col items-center justify-center rounded-md border border-pass-line bg-pass-soft/35 p-8 text-center">
            <Sparkles className="h-7 w-7 text-pass" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-navy">Zero mistakes waiting!</p>
            <p className="mt-1 text-xs text-ink-muted">
              You have cleared {gamification.mistakesClearedTotal} missed{' '}
              {gamification.mistakesClearedTotal === 1 ? 'question' : 'questions'} so far.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {mistakeGroups.map((group) => (
              <button
                key={`${group.subject}-${group.topic}`}
                type="button"
                onClick={() => onStartMistakeReview(group.subject, group.topic)}
                className="group flex items-center justify-between gap-3 rounded-md border border-line bg-canvas px-4 py-3 text-left transition-colors hover:border-warn hover:bg-warn-soft/45"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-navy">{group.topic}</p>
                  <p className="mt-0.5 truncate text-[11px] text-ink-muted">{group.subject}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono text-xs font-bold tabular-nums text-warn">
                    {group.count}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Milestone Badges Shelf */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Milestone Badges</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Unlock achievements across streaks, combos, topic mastery, and timed mock exams.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-ink-muted">
            {unlockedCount} of {BADGE_DEFINITIONS.length} unlocked
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlockedAt = gamification.unlockedBadges[badge.id];
            const isUnlocked = Boolean(unlockedAt);
            const prog = getBadgeProgress(badge.id, gamification, level);
            const ratio = Math.min(1, prog.current / Math.max(1, prog.target));

            return (
              <div
                key={badge.id}
                className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                  isUnlocked
                    ? 'border-gold/70 bg-surface shadow-xs'
                    : 'border-line bg-surface/70'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${
                      isUnlocked
                        ? 'bg-gold-soft text-gold-text ring-1 ring-gold/40'
                        : 'bg-surface-muted text-ink-muted'
                    }`}
                  >
                    <BadgeIcon id={badge.id} className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-sm font-semibold ${
                          isUnlocked ? 'text-navy' : 'text-ink-muted'
                        }`}
                      >
                        {badge.title}
                      </h3>
                      {isUnlocked ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-pass" aria-hidden="true" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 shrink-0 text-line-strong" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-snug text-ink-muted">{badge.description}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={isUnlocked ? 'font-medium text-pass' : 'text-ink-muted'}>
                      {isUnlocked
                        ? `Unlocked ${new Date(unlockedAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                          })}`
                        : 'In progress'}
                    </span>
                    <span className="font-mono tabular-nums text-ink-muted">
                      {prog.current}/{prog.target}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={`h-full w-full origin-left rounded-full transition-transform duration-500 ${
                        isUnlocked ? 'bg-pass' : 'bg-gold/75'
                      }`}
                      style={{transform: `scaleX(${isUnlocked ? 1 : Math.max(0.02, ratio)})`}}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Gamification Progress */}
      <section className="mt-12 border-t border-line pt-6">
        {!confirmReset ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-ink-muted">
              Progress data (XP, streaks, readiness outcomes, badges, and mistake queue) is saved
              locally in this browser separately from your Attempt History.
            </p>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-fail-line hover:bg-fail-soft hover:text-fail"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Reset progress
            </button>
          </div>
        ) : (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-lg border border-fail-line bg-fail-soft p-4 sm:flex-row sm:items-center"
          >
            <p className="text-sm font-medium text-navy">
              Reset all XP, streaks, daily goals, topic mastery, mistake queue, and unlocked badges?
              Your saved Attempt History stays intact.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] rounded-md border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-navy hover:bg-canvas"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetGamification();
                  setConfirmReset(false);
                }}
                className="min-h-[38px] rounded-md bg-fail px-3.5 py-1.5 text-xs font-medium text-on-fail hover:opacity-90"
              >
                Confirm reset
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
