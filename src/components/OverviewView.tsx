import {useState} from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  getQuestionsForLevel,
  getSubjectsForLevel,
  getTopicsForSubject,
  LEVEL_DESCRIPTIONS,
  LEVEL_LABELS,
  OFFICIAL_LEVEL_SPECS,
  SAMPLE_QUESTIONS,
} from '../data/questions';
import {ExamAttempt, ExamLevel, GamificationState} from '../types';
import {
  computeExamReadiness,
  getDateKey,
  getEffectiveStreak,
  getExamCountdownInfo,
  getTopicMastery,
  MASTERY_THRESHOLD,
} from '../utils/gamification';
import {formatPercent} from '../utils/scoring';

const HERO_IMAGE_SRC = '/src/assets/images/hero_civic_study_desk_1798482032455.jpg';

interface OverviewViewProps {
  level: ExamLevel;
  attempts: ExamAttempt[];
  gamification: GamificationState;
  onLevelChange: (level: ExamLevel) => void;
  onStartPractice: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onStartMistakeReview: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onUpdateTargetExamDate: (date: string | null) => void;
  onOpenMockSetup: () => void;
  onOpenHistory: () => void;
  onOpenProgress: () => void;
}

function DailyGoalRing({count, goal}: {count: number; goal: number}) {
  const safeGoal = Math.max(1, goal);
  const ratio = Math.min(1, count / safeGoal);
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);
  const reached = count >= safeGoal;

  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="var(--theme-surface-muted)"
          strokeWidth="5"
        />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke={reached ? 'var(--theme-pass)' : 'var(--theme-gold)'}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      <span
        className={`absolute font-mono text-[11px] font-semibold tabular-nums ${
          reached ? 'text-pass' : 'text-navy'
        }`}
      >
        {Math.round(ratio * 100)}%
      </span>
    </div>
  );
}

export function OverviewView({
  level,
  attempts,
  gamification,
  onLevelChange,
  onStartPractice,
  onStartMistakeReview,
  onUpdateTargetExamDate,
  onOpenMockSetup,
  onOpenHistory,
  onOpenProgress,
}: OverviewViewProps) {
  const [imageError, setImageError] = useState(false);
  const [editingDate, setEditingDate] = useState(false);

  const eligibleQuestions = getQuestionsForLevel(level);
  const subjects = getSubjectsForLevel(level);
  const officialSpec = OFFICIAL_LEVEL_SPECS[level];

  const levelAttempts = attempts.filter((a) => a.level === level);
  const bestAttempt =
    levelAttempts.length > 0
      ? levelAttempts.reduce((best, cur) => (cur.percentage > best.percentage ? cur : best))
      : null;

  const todayKey = getDateKey();
  const todayCount = gamification.dailyCountsByDate[todayKey] ?? 0;
  const remainingToday = Math.max(0, gamification.dailyGoal - todayCount);
  const goalComplete = todayCount >= gamification.dailyGoal;

  const streakInfo = getEffectiveStreak(gamification, todayKey);
  const readiness = computeExamReadiness(level, gamification, attempts);
  const countdown = getExamCountdownInfo(gamification.targetExamDate);

  const eligibleIdSet = new Set(eligibleQuestions.map((q) => q.id));
  const levelMistakeCount = gamification.mistakeIds.filter((id) => eligibleIdSet.has(id)).length;
  const totalMistakeCount = gamification.mistakeIds.length;
  const displayMistakeCount = levelMistakeCount > 0 ? levelMistakeCount : totalMistakeCount;

  const unlockedBadgeCount = Object.keys(gamification.unlockedBadges).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-gold">
              Philippine Civil Service Examination
              <span className="mx-2 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span className="text-ink-muted">CSE-PPT &amp; COMEX Reviewer</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl">
              Prepare with clarity for public service eligibility.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
              Practice with instant explanations or take a timed mock exam graded at the strict
              80.00% passing mark.
            </p>

            {/* Level Selector */}
            <div className="mt-8">
              <div className="flex w-full items-center justify-between lg:max-w-md">
                <span className="text-xs font-semibold text-navy">Select Exam Level</span>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  {eligibleQuestions.length} items ready
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Exam level selection"
                className="mt-2.5 grid w-full grid-cols-2 gap-1 rounded-lg border border-line bg-surface-muted p-1 lg:max-w-md"
              >
                {(['pro', 'subpro'] as ExamLevel[]).map((item) => {
                  const active = level === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onLevelChange(item)}
                      className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                        active
                          ? 'bg-surface text-navy shadow-xs ring-1 ring-line'
                          : 'text-ink-muted hover:text-navy'
                      }`}
                    >
                      {LEVEL_LABELS[item]}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
                {LEVEL_DESCRIPTIONS[level]}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
            <button
              type="button"
              onClick={() => onStartPractice(null)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-action px-5 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap lg:min-h-[44px] lg:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Start Practice Mode
            </button>

            <button
              type="button"
              onClick={onOpenMockSetup}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap lg:min-h-[44px] lg:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
              Configure Mock Exam
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-navy-soft lg:aspect-auto lg:h-full lg:min-h-[380px]">
            {!imageError ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Sunlit Philippine civic library study desk with an open notebook, brass bookmark, and navy-bound constitution"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-scrim to-scrim-to p-8 text-center text-white">
                <Scale className="h-10 w-10 text-[#F0C86B]" aria-hidden="true" />
                <p className="mt-4 font-display text-2xl font-semibold">
                  Career Service Examination
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Professional &amp; Sub-Professional Reviewer
                </p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-scrim/85 via-scrim/40 to-transparent"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-medium text-white/80">Official Benchmark</p>
                <p className="mt-0.5 font-mono text-sm font-medium tabular-nums">
                  {LEVEL_LABELS[level]} · {officialSpec.officialItems} items ({officialSpec.officialTime})
                </p>
              </div>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#F0C86B]">
                80.00% to pass
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Study Momentum Strip */}
      <section
        aria-label="Study momentum"
        className="mt-10 grid grid-cols-1 divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
      >
        {/* 1. Day Streak */}
        <button
          type="button"
          onClick={onOpenProgress}
          className="group flex flex-col justify-between p-5 text-left transition-colors hover:bg-canvas/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Day Streak</span>
            <Flame
              className={`h-4 w-4 ${
                streakInfo.streak > 0
                  ? streakInfo.activeToday
                    ? 'animate-flame-bounce text-warn'
                    : 'text-gold'
                  : 'text-line-strong'
              }`}
              aria-hidden="true"
            />
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold tabular-nums text-navy">
              {streakInfo.streak}
            </span>
            <span className="text-xs font-medium text-ink-muted">
              {streakInfo.streak === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs">
            {streakInfo.activeToday ? (
              <span className="font-medium text-pass">Active today</span>
            ) : streakInfo.atRisk ? (
              <span className="font-medium text-warn">Study today to keep it</span>
            ) : (
              <span className="text-ink-muted">Answer 1 item to start</span>
            )}
            {gamification.streakShields > 0 && (
              <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                <ShieldCheck className="h-3 w-3 text-gold" aria-hidden="true" />
                {gamification.streakShields}
              </span>
            )}
          </p>
        </button>

        {/* 2. Today's Goal */}
        <button
          type="button"
          onClick={onOpenProgress}
          className="flex items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-canvas/70 sm:border-l sm:border-line lg:border-l-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        >
          <div className="min-w-0">
            <span className="text-xs font-medium text-ink-muted">Today&apos;s Goal</span>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-navy">
              {todayCount}
              <span className="ml-1 text-sm font-normal text-ink-muted">
                / {gamification.dailyGoal}
              </span>
            </p>
            <p className={`mt-1.5 text-xs ${goalComplete ? 'font-medium text-pass' : 'text-ink-muted'}`}>
              {goalComplete ? 'Goal hit! +50 XP bonus' : `${remainingToday} left today`}
            </p>
          </div>
          <DailyGoalRing count={todayCount} goal={gamification.dailyGoal} />
        </button>

        {/* 3. Exam Readiness */}
        <button
          type="button"
          onClick={onOpenProgress}
          className="flex flex-col justify-between p-5 text-left transition-colors hover:bg-canvas/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Exam Readiness</span>
            <Target
              className={`h-4 w-4 ${
                readiness.tierId === 'ready' ? 'text-pass' : 'text-gold'
              }`}
              aria-hidden="true"
            />
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-semibold tabular-nums text-navy">
              {Math.round(readiness.overallPct)}%
            </span>
            <span
              className={`text-xs font-semibold ${
                readiness.tierId === 'ready'
                  ? 'text-pass'
                  : readiness.tierId === 'almost-ready'
                    ? 'text-gold'
                    : 'text-ink-muted'
              }`}
            >
              {readiness.tierLabel}
            </span>
          </div>
          <div className="mt-2.5">
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${
                  readiness.tierId === 'ready' ? 'bg-pass' : 'bg-gold'
                }`}
                style={{
                  transform: `scaleX(${
                    readiness.overallPct === 0
                      ? 0
                      : Math.max(0.02, readiness.overallPct / 100)
                  })`,
                }}
              />
              <span
                aria-hidden="true"
                title="80.00% readiness target"
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-navy/45"
                style={{left: `${MASTERY_THRESHOLD}%`}}
              />
            </div>
            <p className="mt-1.5 flex items-center justify-between gap-2 text-xs text-ink-muted">
              <span>{readiness.masteredTopicsCount}/{readiness.totalTopicsCount} topics</span>
              <span className="font-mono tabular-nums text-gold">
                {gamification.totalXp.toLocaleString()} XP
              </span>
            </p>
          </div>
        </button>

        {/* 4. Exam Countdown */}
        <div className="flex flex-col justify-between p-5 sm:border-l sm:border-line lg:border-l-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Exam Countdown</span>
            <CalendarDays className="h-4 w-4 text-gold" aria-hidden="true" />
          </div>

          {editingDate ? (
            <div className="mt-2.5 space-y-2">
              <input
                type="date"
                value={gamification.targetExamDate ?? ''}
                onChange={(e) => {
                  onUpdateTargetExamDate(e.target.value || null);
                  setEditingDate(false);
                }}
                aria-label="Target exam date"
                className="min-h-[36px] w-full rounded-md border border-line-strong bg-canvas px-2.5 py-1 text-xs font-medium text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              />
              <button
                type="button"
                onClick={() => setEditingDate(false)}
                className="text-xs font-medium text-ink-muted hover:text-navy"
              >
                Cancel
              </button>
            </div>
          ) : countdown ? (
            <>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-semibold tabular-nums text-navy">
                  {countdown.isToday ? 'Today' : Math.abs(countdown.daysLeft)}
                </span>
                {!countdown.isToday && (
                  <span className="text-xs font-medium text-ink-muted">
                    {countdown.isPast ? 'days past' : countdown.daysLeft === 1 ? 'day left' : 'days left'}
                  </span>
                )}
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums text-ink-muted">
                  {gamification.targetExamDate}
                </span>
                <button
                  type="button"
                  onClick={() => setEditingDate(true)}
                  className="font-medium text-navy underline decoration-line-strong underline-offset-4 hover:decoration-navy"
                >
                  Change
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="mt-2 font-display text-lg font-semibold text-navy">No date set</p>
              <button
                type="button"
                onClick={() => setEditingDate(true)}
                className="mt-1.5 inline-flex items-center gap-1 self-start text-xs font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy"
              >
                Set exam date
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </section>

      {/* Secondary Quick Stats Line */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums">
          <span>
            Bank: <strong className="text-navy">{eligibleQuestions.length}</strong> / {SAMPLE_QUESTIONS.length}
          </span>
          <span>
            Best ({LEVEL_LABELS[level]}):{' '}
            <strong className="text-navy">
              {bestAttempt ? formatPercent(bestAttempt.percentage) : '—'}
            </strong>
          </span>
          <span>
            Badges: <strong className="text-navy">{unlockedBadgeCount}/12</strong>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenProgress}
            className="font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy"
          >
            View progress &amp; badges
          </button>
          {attempts.length > 0 && (
            <button
              type="button"
              onClick={onOpenHistory}
              className="font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy"
            >
              History ({attempts.length})
            </button>
          )}
        </div>
      </div>

      {/* Mistake Review Queue Banner */}
      {displayMistakeCount > 0 && (
        <section
          aria-label="Mistake review queue"
          className="mt-6 flex flex-col justify-between gap-4 rounded-lg border border-warn-line bg-warn-soft/75 px-5 py-4 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface text-warn ring-1 ring-warn-line">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-navy">
                Mistake Review Queue
                <span className="ml-2 font-mono text-xs font-semibold tabular-nums text-warn">
                  {levelMistakeCount > 0
                    ? `${levelMistakeCount} to clear`
                    : `${totalMistakeCount} from other level`}
                </span>
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Retake missed items to clear them from your queue and earn bonus XP.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartMistakeReview(null, null)}
            className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-1.5 rounded-md bg-action px-4 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:min-h-[40px] sm:w-auto sm:self-auto sm:py-2 sm:text-xs"
          >
            Review Mistakes
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </section>
      )}

      {/* Study Modes Comparison */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold text-gold">01. Self-Paced Review</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">Practice Mode</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Drill all {eligibleQuestions.length} items or one topic with instant explanations,
              combos, and live XP.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <span className="text-xs text-ink-muted">Untimed · Live XP &amp; combos</span>
            <button
              type="button"
              onClick={() => onStartPractice(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy transition-colors hover:text-gold whitespace-nowrap"
            >
              Begin practice
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold text-gold">02. Exam Simulation</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">Timed Mock Exam</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Answer under a real timer with no hints, then unlock a full 80.00% breakdown and XP
              rewards on submit.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <span className="text-xs text-ink-muted">Custom timer · Big bonus on 80%+</span>
            <button
              type="button"
              onClick={onOpenMockSetup}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy transition-colors hover:text-gold whitespace-nowrap"
            >
              Set duration
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Subject Coverage Table with Topic Mastery */}
      <section className="mt-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">
              Subject Coverage — {LEVEL_LABELS[level]}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Includes {officialSpec.exclusiveSubject}. Reach 80.00%+ on a topic to master it.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-ink-muted">
            {subjects.length} subjects · {eligibleQuestions.length} items
          </p>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-line bg-surface">
          <div className="divide-y divide-line">
            {subjects.map(({subject, count}) => {
              const isExclusive = subject === officialSpec.exclusiveSubject;
              const topics = getTopicsForSubject(level, subject);
              const subjectResponses = levelAttempts.flatMap((a) =>
                a.responses.filter((r) => r.subject === subject),
              );
              const subjectCorrect = subjectResponses.filter((r) => r.isCorrect).length;
              const latestPct =
                subjectResponses.length > 0
                  ? (subjectCorrect / subjectResponses.length) * 100
                  : null;

              const masteredInSubject = topics.filter(
                ({topic}) => getTopicMastery(gamification, level, subject, topic).status === 'mastered',
              ).length;

              return (
                <div
                  key={subject}
                  className="px-5 py-5 transition-colors hover:bg-canvas/50 sm:px-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-semibold text-navy">{subject}</span>
                        <span className="text-xs text-ink-muted">
                          <span aria-hidden="true">· </span>
                          {isExclusive ? `${LEVEL_LABELS[level]} only` : 'Core subject'}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs tabular-nums text-ink-muted">
                        {count} {count === 1 ? 'item' : 'items'}
                        <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                          ·
                        </span>
                        {masteredInSubject}/{topics.length} mastered
                        {latestPct !== null && (
                          <>
                            <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                              ·
                            </span>
                            <span className={latestPct >= MASTERY_THRESHOLD ? 'text-pass' : 'text-fail'}>
                              {formatPercent(latestPct)} accuracy
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartPractice(subject, null)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 self-start rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap sm:self-auto"
                    >
                      Practice subject
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Topic Mastery Cards Grid */}
                  <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line/70 pt-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {topics.map(({topic, count: topicCount}) => {
                      const mastery = getTopicMastery(gamification, level, subject, topic);
                      const pct = mastery.accuracyPct ?? 0;
                      const isMastered = mastery.status === 'mastered';
                      const isNew = mastery.status === 'new';

                      return (
                        <button
                          key={`${subject}-${topic}`}
                          type="button"
                          onClick={() => onStartPractice(subject, topic)}
                          className={`group flex flex-col justify-between gap-2.5 rounded-md border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                            isMastered
                              ? 'border-pass-line/90 bg-pass-soft/35 hover:border-pass'
                              : 'border-line bg-canvas hover:border-navy hover:bg-navy-soft/40'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold leading-snug text-navy">
                              {topic}
                            </span>
                            <ArrowRight
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-navy"
                              aria-hidden="true"
                            />
                          </div>

                          <div>
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span
                                className={`font-medium ${
                                  isMastered
                                    ? 'text-pass'
                                    : isNew
                                      ? 'text-ink-muted'
                                      : 'text-gold'
                                }`}
                              >
                                {isMastered
                                  ? 'Mastered'
                                  : isNew
                                    ? 'New'
                                    : 'In progress'}
                              </span>
                              <span className="font-mono tabular-nums text-ink-muted">
                                {isNew
                                  ? `${topicCount} items`
                                  : `${Math.round(pct)}% · ${mastery.attemptedItems}/${topicCount}`}
                              </span>
                            </div>

                            <div className="relative mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                              <div
                                className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-out ${
                                  isMastered
                                    ? 'bg-pass'
                                    : isNew
                                      ? 'bg-transparent'
                                      : pct >= MASTERY_THRESHOLD
                                        ? 'bg-pass'
                                        : 'bg-gold'
                                }`}
                                style={{transform: `scaleX(${isNew ? 0 : Math.min(1, Math.max(0.03, pct / 100))})`}}
                              />
                              <span
                                aria-hidden="true"
                                title="80% mastery threshold"
                                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold/80"
                                style={{left: `${MASTERY_THRESHOLD}%`}}
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>
            CSC rule: 80.00% passing grade, strictly no rounding (79.99% fails). Topic mastery
            requires 80.00%+ across at least 5 items.
          </span>
        </p>
      </section>
    </div>
  );
}
