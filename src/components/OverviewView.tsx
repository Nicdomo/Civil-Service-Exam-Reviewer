import {useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Globe,
  Play,
  RotateCcw,
  Scale,
  Settings2,
  ShieldCheck,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  getQuestionsForLevel,
  getSubjectsForLevel,
  getTopicsForSubject,
  LEVEL_LABELS,
} from '../data/questions';
import {ExamAttempt, ExamLevel, GamificationState} from '../types';
import {getBlueprintTotal, getSubjectQuota} from '../utils/blueprint';
import {
  computeExamReadiness,
  getDateKey,
  getEffectiveStreak,
  getExamCountdownInfo,
  getTopicMastery,
  MASTERY_THRESHOLD,
} from '../utils/gamification';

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

function ReadinessRing({pct, isReady}: {pct: number; isReady: boolean}) {
  const clamped = Math.min(100, Math.max(0, pct));
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);

  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 60 60" aria-hidden="true">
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
        className={`absolute font-mono text-xs font-semibold tabular-nums ${
          isReady ? 'text-pass' : 'text-navy'
        }`}
      >
        {Math.round(clamped)}%
      </span>
    </div>
  );
}

function SubjectIcon({subject}: {subject: string}) {
  const key = subject.toLowerCase();
  if (key.includes('verbal')) {
    return <BookOpen className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />;
  }
  if (key.includes('numerical')) {
    return <Calculator className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />;
  }
  if (key.includes('clerical')) {
    return <FileText className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />;
  }
  if (key.includes('analytical')) {
    return <Brain className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />;
  }
  return <Globe className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />;
}

function PracticeModeIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 128"
      className="pointer-events-none hidden h-28 w-24 shrink-0 text-navy/15 sm:block"
      fill="none"
    >
      <rect x="16" y="14" width="88" height="104" rx="10" fill="currentColor" fillOpacity="0.4" />
      <rect x="40" y="6" width="40" height="16" rx="5" fill="currentColor" fillOpacity="0.7" />
      <rect x="28" y="38" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3" />
      <path d="M32 46l3 3 6-7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="54" y="42" width="38" height="8" rx="4" fill="currentColor" fillOpacity="0.65" />
      <rect x="28" y="64" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3" />
      <path d="M32 72l3 3 6-7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="54" y="68" width="32" height="8" rx="4" fill="currentColor" fillOpacity="0.55" />
      <rect x="28" y="90" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3" />
      <path d="M32 98l3 3 6-7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="54" y="94" width="36" height="8" rx="4" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

function MockExamIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 128"
      className="pointer-events-none hidden h-28 w-24 shrink-0 text-navy/15 sm:block"
      fill="none"
    >
      <rect x="46" y="10" width="28" height="9" rx="4" fill="currentColor" fillOpacity="0.65" />
      <rect x="55" y="18" width="10" height="8" fill="currentColor" fillOpacity="0.55" />
      <rect x="86" y="28" width="11" height="16" rx="4" transform="rotate(38 86 28)" fill="currentColor" fillOpacity="0.5" />
      <circle cx="60" cy="70" r="44" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="5" strokeOpacity="0.55" />
      <circle cx="60" cy="70" r="34" stroke="currentColor" strokeWidth="2" strokeOpacity="0.35" />
      <line x1="60" y1="42" x2="60" y2="48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="92" x2="60" y2="98" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="70" x2="38" y2="70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="82" y1="70" x2="88" y2="70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="70" x2="60" y2="49" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="70" x2="76" y2="78" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="60" cy="70" r="5" fill="currentColor" />
    </svg>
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
  onOpenProgress,
}: OverviewViewProps) {
  const [imageError, setImageError] = useState(false);
  const [editingDate, setEditingDate] = useState(false);

  const eligibleQuestions = getQuestionsForLevel(level);
  const subjects = getSubjectsForLevel(level);
  const blueprintTotal = getBlueprintTotal(level);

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

  const goalPct = Math.min(100, Math.round((todayCount / Math.max(1, gamification.dailyGoal)) * 100));

  return (
    <div>
      {/* Editorial Hero Band */}
      <section className="relative overflow-hidden border-b border-line/80 bg-canvas">
        {/* Desktop Diagonal Blended Study Desk Photograph */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block"
        >
          {!imageError ? (
            <img
              src={HERO_IMAGE_SRC}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center opacity-95 dark:opacity-55"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-scrim to-scrim-to">
              <Scale className="h-16 w-16 text-gold/70" />
            </div>
          )}
          {/* Diagonal editorial mask blending photo smoothly into warm ivory canvas */}
          <div
            className="absolute inset-0 bg-canvas"
            style={{clipPath: 'polygon(0 0, 28% 0, 4% 100%, 0 100%)'}}
          />
          <div
            className="absolute inset-0 bg-canvas/35"
            style={{clipPath: 'polygon(24% 0, 35% 0, 11% 100%, 0 100%)'}}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-canvas/85 via-canvas/20 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md bg-gold-soft px-3 py-1.5 text-xs font-medium ring-1 ring-gold/25">
                <span className="font-semibold text-gold-text">
                  Philippine Civil Service Examination
                </span>
                <span className="text-gold/60" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-muted">CSE-PPT &amp; COMEX Reviewer</span>
              </p>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[54px]">
                Prepare with clarity for public service{' '}
                <span className="relative inline-block">
                  eligibility.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 14"
                    className="absolute -bottom-1.5 left-0 h-3 w-full text-gold"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 10.5C58 2.5 148 1.5 217 8.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
                Practice with instant explanations or take a timed mock exam graded at the strict
                80.00% passing mark.
              </p>

              {/* Level Selector */}
              <div className="mt-7">
                <span className="text-xs font-semibold text-navy">Select Exam Level</span>
                <div
                  role="tablist"
                  aria-label="Exam level selection"
                  className="mt-2.5 grid max-w-md grid-cols-2 gap-2.5"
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
                        className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                          active
                            ? 'bg-action text-action-fg shadow-xs'
                            : 'border border-line-strong bg-surface text-navy hover:border-navy/40 hover:bg-surface-muted/60'
                        }`}
                      >
                        {LEVEL_LABELS[item]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => onStartPractice(null)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-action px-5 py-2.5 text-sm font-medium text-action-fg shadow-xs transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Start Practice Mode</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenMockSetup}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <Settings2 className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  <span>Configure Mock Exam</span>
                </button>
              </div>
            </div>

            {/* Mobile / Tablet Framed Visual */}
            <div className="lg:hidden">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-line bg-navy-soft">
                {!imageError ? (
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Sunlit Philippine civic library study desk with an open notebook, brass bookmark, and navy-bound constitution"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-scrim to-scrim-to p-6 text-center text-white">
                    <Scale className="h-9 w-9 text-gold-cta" aria-hidden="true" />
                    <p className="mt-3 font-display text-xl font-semibold">
                      Career Service Examination
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 lg:px-8">
        {/* Unified 4-Metric Dashboard Strip */}
        <section
          aria-label="Study momentum"
          className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(20,42,67,0.04)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
        >
          {/* 1. Day Streak */}
          <button
            type="button"
            onClick={onOpenProgress}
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
            onClick={onOpenProgress}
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
            onClick={onOpenProgress}
            className="flex items-center gap-3.5 p-5 text-left transition-colors hover:bg-canvas/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
          >
            <ReadinessRing pct={readiness.overallPct} isReady={readiness.tierId === 'ready'} />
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
              {editingDate ? (
                <div className="mt-2 space-y-1.5">
                  <input
                    type="date"
                    value={gamification.targetExamDate ?? ''}
                    onChange={(e) => {
                      onUpdateTargetExamDate(e.target.value || null);
                      setEditingDate(false);
                    }}
                    aria-label="Target exam date"
                    className="min-h-[36px] w-full rounded-md border border-line-strong bg-canvas px-2 py-1 text-xs font-medium text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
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
                      onClick={() => setEditingDate(true)}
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
                    onClick={() => setEditingDate(true)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors hover:text-gold-text"
                  >
                    <span>Set exam date</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Mistake Review Queue Banner */}
        {displayMistakeCount > 0 && (
          <section
            aria-label="Mistake review queue"
            className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-warn-line bg-warn-soft px-5 py-4 sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-warn ring-1 ring-warn-line">
                <RotateCcw className="h-4.5 w-4.5" aria-hidden="true" />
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
              className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#8C6A24] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#74561B] whitespace-nowrap sm:w-auto dark:bg-gold-cta dark:text-gold-cta-fg dark:hover:bg-gold-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <span>Review Mistakes</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </section>
        )}

        {/* Study Modes Asymmetric Section */}
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-text">
                Review Modes
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl">
              Choose your study path.
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Sharpen your knowledge with flexible review modes tailored to your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {/* Practice Mode Card */}
            <article className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(20,42,67,0.03)] transition-colors hover:border-line-strong">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-action text-action-fg"
                    >
                      <Zap className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      01. Self-Paced Review
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy">
                    Practice Mode
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Answer the questions at your own pace with instant explanations.
                  </p>
                </div>
                <PracticeModeIllustration />
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onStartPractice(null)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-action px-4 py-2 text-xs font-semibold text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <span>Begin Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Timed Mock Exam Card */}
            <article className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(20,42,67,0.03)] transition-colors hover:border-line-strong">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-action text-action-fg"
                    >
                      <Clock className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      02. Exam Simulation
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy">
                    Timed Mock Exam
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Answer the exam under a configurable time limit. Explanations reveal after
                    submission.
                  </p>
                </div>
                <MockExamIllustration />
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onOpenMockSetup}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-action px-4 py-2 text-xs font-semibold text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <span>Begin Mock Exam</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Subject Coverage 2x2 Grid */}
        <section className="mt-14">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-text">
                  Subject Coverage
                </span>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-navy sm:text-[34px]">
                Master all key subjects.
              </h2>
            </div>
            <p className="text-sm text-ink-muted md:text-right">
              Weighted review blueprint for {LEVEL_LABELS[level]} ({blueprintTotal} items).
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {subjects.map(({subject}) => {
              const topics = getTopicsForSubject(level, subject);
              const subjectQuota = getSubjectQuota(level, subject);
              const weightPct = Math.round((subjectQuota / Math.max(1, blueprintTotal)) * 100);
              const subjectReadiness = readiness.subjects.find((s) => s.subject === subject);
              const isSubjectMastered = subjectReadiness?.status === 'ready';
              const isSubjectNew = !subjectReadiness || subjectReadiness.status === 'new';
              const isSubjectBelow80 = subjectReadiness?.status === 'needs-work';

              return (
                <article
                  key={subject}
                  className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(20,42,67,0.03)] transition-colors hover:border-line-strong sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-navy">
                        <SubjectIcon subject={subject} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <h3 className="text-base font-semibold text-navy">{subject}</h3>
                          {!isSubjectNew && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-medium ${
                                isSubjectMastered
                                  ? 'text-pass'
                                  : isSubjectBelow80
                                    ? 'text-fail'
                                    : 'text-gold-text'
                              }`}
                            >
                              {isSubjectMastered ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              )}
                              {isSubjectMastered ? 'Mastered' : 'Needs work'}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-muted">
                          {subjectQuota} of {blueprintTotal} items · {weightPct}%
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartPractice(subject, null)}
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    >
                      <span>Practice subject</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Clickable Topic Links */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line/70 pt-3.5 text-xs">
                    {topics.map(({topic}, index) => {
                      const mastery = getTopicMastery(gamification, level, subject, topic);
                      const isMastered = mastery.status === 'mastered';

                      return (
                        <span key={`${subject}-${topic}`} className="inline-flex items-center gap-2">
                          {index > 0 && (
                            <span className="text-line-strong" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onStartPractice(subject, topic)}
                            className={`inline-flex items-center gap-1 font-medium transition-colors hover:text-navy hover:underline hover:decoration-gold hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                              isMastered ? 'text-pass' : 'text-ink-muted'
                            }`}
                          >
                            {isMastered && (
                              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                            <span>{topic}</span>
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>
              CSC rule: 80.00% passing grade, strictly no rounding (79.99% fails). Topic mastery
              requires 75% coverage, 80.00%+ accuracy, and 0 queued mistakes.
            </span>
          </p>
        </section>

        {/* Closing Editorial CTA Banner */}
        <section className="relative mt-12 overflow-hidden rounded-2xl bg-[#142A43] px-6 py-8 text-white shadow-[0_6px_20px_rgba(20,42,67,0.12)] sm:px-10 sm:py-9 dark:border dark:border-line dark:bg-surface">
          {/* Subtle Gold Corner Ribbon Accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 160"
            className="pointer-events-none absolute right-0 bottom-0 h-32 w-52 opacity-20 sm:h-40 sm:w-64"
            fill="none"
          >
            <path
              d="M20 160C90 128 158 76 260 12V160H20Z"
              fill="#E5BE5E"
            />
            <path
              d="M78 160C140 130 198 86 260 44"
              stroke="#E5BE5E"
              strokeWidth="2"
            />
          </svg>

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-5 md:items-center">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-cta sm:flex">
                <Trophy className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <span
                aria-hidden="true"
                className="hidden h-14 w-px bg-white/20 sm:block"
              />
              <div>
                <h2 className="font-display text-2xl font-semibold leading-snug text-white sm:text-[28px]">
                  Your dream public service career starts with good preparation.
                </h2>
                <p className="mt-1.5 text-sm text-white/75">
                  Study smart. Take the exam with confidence.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenMockSetup}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-gold-cta px-6 py-2.5 text-sm font-semibold text-gold-cta-fg shadow-xs transition-colors hover:bg-gold-cta-hover whitespace-nowrap md:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-cta"
            >
              <span>Start Exam Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
