import {useState} from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Flame,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Trophy,
} from 'lucide-react';
import {LEVEL_LABELS, SAMPLE_QUESTIONS} from '../data/questions';
import {ExamLevel, GamificationState} from '../types';
import {
  BADGE_DEFINITIONS,
  getAllTopicsForLevel,
  getBadgeProgress,
  getDateKey,
  getEffectiveStreak,
  getExamCountdownInfo,
  getRankInfo,
  getRecentDateKeys,
  RANK_TIERS,
} from '../utils/gamification';
import {BadgeIcon} from './BadgeIcon';

interface ProgressViewProps {
  level: ExamLevel;
  gamification: GamificationState;
  onUpdateDailyGoal: (goal: number) => void;
  onUpdateTargetExamDate: (date: string | null) => void;
  onStartMistakeReview: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onStartPractice: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onResetGamification: () => void;
}

const GOAL_PRESETS = [10, 20, 30, 50];

export function ProgressView({
  level,
  gamification,
  onUpdateDailyGoal,
  onUpdateTargetExamDate,
  onStartMistakeReview,
  onStartPractice,
  onResetGamification,
}: ProgressViewProps) {
  const [customGoal, setCustomGoal] = useState(String(gamification.dailyGoal));
  const [confirmReset, setConfirmReset] = useState(false);

  const todayKey = getDateKey();
  const todayCount = gamification.dailyCountsByDate[todayKey] ?? 0;
  const streakInfo = getEffectiveStreak(gamification, todayKey);
  const rankInfo = getRankInfo(gamification.totalXp);
  const recentDays = getRecentDateKeys(7);
  const countdown = getExamCountdownInfo(gamification.targetExamDate);
  const trackTopics = getAllTopicsForLevel(level, gamification);
  const unmasteredTopics = trackTopics.totalTopics - trackTopics.masteredCount;

  // Group queued mistakes by subject & topic
  const mistakeGroupsMap = new Map<
    string,
    {subject: string; topic: string; count: number; levels: Set<string>}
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
      existing.levels.add(q.level);
    } else {
      mistakeGroupsMap.set(key, {
        subject: q.subject,
        topic: q.topic,
        count: 1,
        levels: new Set([q.level]),
      });
    }
  }
  const mistakeGroups = Array.from(mistakeGroupsMap.values()).sort((a, b) => b.count - a.count);

  const unlockedCount = Object.keys(gamification.unlockedBadges).length;

  const suggestedPace = (() => {
    if (!countdown || countdown.isPast || countdown.daysLeft <= 0) return null;
    const remainingItems = trackTopics.items.reduce(
      (sum, t) => sum + Math.max(0, t.totalItems - t.attemptedItems),
      0,
    );
    const itemsToReview = Math.max(remainingItems, totalValidMistakes);
    if (itemsToReview === 0) return null;
    return Math.max(5, Math.ceil(itemsToReview / countdown.daysLeft));
  })();

  const handleApplyCustomGoal = () => {
    const parsed = Math.round(Number(customGoal));
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.max(5, Math.min(200, parsed));
    setCustomGoal(String(clamped));
    onUpdateDailyGoal(clamped);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-gold">Study Momentum · {LEVEL_LABELS[level]}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Progress &amp; Milestones
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Track your XP rank, daily streaks, exam countdown, mistake queue, and earned badges.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartPractice(null, null)}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:self-auto"
        >
          Keep Studying
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Rank Hero Panel */}
      <section className="mt-8 rounded-lg border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold text-gold">Current Public Service Rank</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-4">
              <h2 className="font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
                {rankInfo.current.title}
              </h2>
              <span className="font-mono text-2xl font-bold tabular-nums text-gold">
                {gamification.totalXp.toLocaleString()} XP
              </span>
            </div>
            <p className="mt-2 text-sm text-ink-muted">{rankInfo.current.tagline}</p>
          </div>

          <div className="grid grid-cols-3 gap-5 border-t border-line pt-5 lg:border-t-0 lg:pt-0">
            <div>
              <p className="text-xs text-ink-muted">Best Combo</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                {gamification.bestCombo}
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">Mastered</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                {trackTopics.masteredCount}/{trackTopics.totalTopics}
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">Badges</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                {unlockedCount}/{BADGE_DEFINITIONS.length}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar to Next Rank */}
        <div className="mt-7">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-navy">
              {rankInfo.next
                ? `Next rank: ${rankInfo.next.title}`
                : 'Highest rank unlocked'}
            </span>
            <span className="font-mono tabular-nums text-ink-muted">
              {rankInfo.next
                ? `${rankInfo.xpNeededForNext.toLocaleString()} XP needed (${rankInfo.next.minXp.toLocaleString()} XP)`
                : 'All 8 tiers achieved'}
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full w-full origin-left rounded-full bg-gold transition-transform duration-500 ease-out"
              style={{transform: `scaleX(${Math.max(0.02, rankInfo.progressPct / 100)})`}}
            />
          </div>
        </div>

        {/* Compact Rank Ladder */}
        <div className="mt-7 grid grid-cols-2 gap-2 border-t border-line pt-6 sm:grid-cols-4 lg:grid-cols-8">
          {RANK_TIERS.map((tier) => {
            const reached = gamification.totalXp >= tier.minXp;
            const isCurrent = rankInfo.current.id === tier.id;
            return (
              <div
                key={tier.id}
                className={`rounded-md border px-2.5 py-2 text-center transition-colors ${
                  isCurrent
                    ? 'border-gold bg-gold-soft/70 text-navy'
                    : reached
                      ? 'border-line-strong bg-canvas text-navy'
                      : 'border-line/70 bg-surface text-ink-muted opacity-70'
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  {reached ? (
                    <Trophy
                      className={`h-3 w-3 shrink-0 ${isCurrent ? 'text-gold' : 'text-pass'}`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock className="h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
                  )}
                  <span className="truncate text-[11px] font-semibold">{tier.title}</span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] tabular-nums text-ink-muted">
                  {tier.minXp.toLocaleString()} XP
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Streak + Daily Goal & Target Exam Countdown */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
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
                <p className="inline-flex items-center gap-1 font-mono text-xl font-bold tabular-nums text-gold">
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
                  <p className="mt-1 text-sm font-medium text-gold">{countdown.label}</p>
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
                {unmasteredTopics} / {trackTopics.totalTopics}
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
              Cleared mistakes count toward the Mistake Sweeper badge and earn +15 XP each.
            </p>
          </div>

          {totalValidMistakes > 0 && (
            <button
              type="button"
              onClick={() => onStartMistakeReview(null, null)}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 self-start rounded-md bg-action px-4 py-2 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:self-auto"
            >
              Drill All Mistakes
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                  <ArrowRight
                    className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-navy"
                    aria-hidden="true"
                  />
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
                        ? 'bg-gold-soft text-gold ring-1 ring-gold/40'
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
              Gamification data (XP, streaks, badges, and mistake queue) is stored locally in this
              browser separately from your Attempt History.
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
