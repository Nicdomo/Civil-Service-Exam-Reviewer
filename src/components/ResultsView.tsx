import {useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  History,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {LEVEL_LABELS} from '../data/questions';
import {getBadgeById} from '../utils/gamification';
import {BadgeIcon} from './BadgeIcon';
import {ExamAttempt} from '../types';
import {
  choiceLetter,
  formatAttemptDate,
  formatDurationLabel,
  formatPercent,
  PASSING_PERCENT,
} from '../utils/scoring';
import {QuestionText} from './QuestionText';

interface ResultsViewProps {
  attempt: ExamAttempt;
  fromHistory: boolean;
  onRetake: () => void;
  onPracticeSubject: (subject: string) => void;
  onOpenHistory: () => void;
  onBackToOverview: () => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct';

export function ResultsView({
  attempt,
  fromHistory,
  onRetake,
  onPracticeSubject,
  onOpenHistory,
  onBackToOverview,
}: ResultsViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const weakSubjects = attempt.subjectBreakdowns.filter((s) => !s.passed);
  const filteredResponses = attempt.responses.filter((r) => {
    if (reviewFilter === 'incorrect') return !r.isCorrect;
    if (reviewFilter === 'correct') return r.isCorrect;
    return true;
  });

  const incorrectCount = attempt.totalQuestions - attempt.correctCount;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <button
        type="button"
        onClick={fromHistory ? onOpenHistory : onBackToOverview}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {fromHistory ? 'Back to history' : 'Back to overview'}
      </button>

      {/* Overall Result Hero */}
      <section className="mt-6 rounded-lg border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-ink-muted">
              <span className="font-semibold text-gold">
                {attempt.isMistakeReview
                  ? 'Mistake Review'
                  : attempt.mode === 'mock'
                    ? 'Timed Mock Exam'
                    : 'Practice Session'}
              </span>
              <span className="mx-2 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span>{LEVEL_LABELS[attempt.level]} Level</span>
              {attempt.subjectFilter && (
                <>
                  <span className="mx-2 text-line-strong" aria-hidden="true">
                    ·
                  </span>
                  <span>{attempt.subjectFilter}</span>
                </>
              )}
              {attempt.topicFilter && (
                <>
                  <span className="mx-2 text-line-strong" aria-hidden="true">
                    ·
                  </span>
                  <span>{attempt.topicFilter}</span>
                </>
              )}
              <span className="mx-2 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span>{formatAttemptDate(attempt.completedAt)}</span>
            </p>

            <div className="mt-4 flex flex-wrap items-baseline gap-4">
              <h1 className="font-display text-5xl font-semibold tracking-tight tabular-nums text-navy sm:text-6xl">
                {formatPercent(attempt.percentage)}
              </h1>

              <div
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-semibold ${
                  attempt.passed
                    ? 'border-pass-line bg-pass-soft text-pass'
                    : 'border-fail-line bg-fail-soft text-fail'
                }`}
              >
                {attempt.passed ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{attempt.passed ? 'Passed (≥ 80.00%)' : 'Below Passing (< 80.00%)'}</span>
              </div>
            </div>

            {attempt.timedOut && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-warn">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Time expired — this exam was submitted automatically.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {attempt.isMistakeReview
                ? 'Drill Mistakes Again'
                : attempt.mode === 'mock'
                  ? 'Retake Mock Exam'
                  : 'Practice Again'}
            </button>
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              History
            </button>
          </div>
        </div>

        {/* 4-Column Metric Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
          <div>
            <p className="text-xs text-ink-muted">Raw Score</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              {attempt.correctCount} / {attempt.totalQuestions}
            </p>
          </div>
          <div>
            <p className="text-xs text-ink-muted">Answered</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              {attempt.answeredCount} / {attempt.totalQuestions}
            </p>
          </div>
          <div>
            <p className="text-xs text-ink-muted">Time Used</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              {formatDurationLabel(attempt.elapsedSeconds)}
              {attempt.configuredDurationSeconds !== null && (
                <span className="ml-1 text-xs font-normal text-ink-muted">
                  / {formatDurationLabel(attempt.configuredDurationSeconds)}
                </span>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs text-ink-muted">Passing Requirement</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              80.00%
            </p>
          </div>
        </div>
      </section>

      {/* Exam Rewards Summary (Mock Exams) */}
      {attempt.rewardsSummary && (
        <section
          aria-label="Exam rewards summary"
          className="mt-8 rounded-lg border border-gold/60 bg-surface p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-gold-soft text-gold ring-1 ring-gold/40">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gold">Exam Rewards Summary</p>
                <h2 className="font-display text-2xl font-semibold text-navy">
                  {attempt.rewardsSummary.rankedUp
                    ? `Ranked up to ${attempt.rewardsSummary.newRankTitle}!`
                    : attempt.passed
                      ? 'Passed & rewarded!'
                      : 'Progress banked!'}
                </h2>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-gold/50 bg-gold-soft px-4 py-2 font-mono text-lg font-bold tabular-nums text-gold sm:self-auto">
              <Zap className="h-4 w-4" aria-hidden="true" />
              +{attempt.rewardsSummary.totalXpEarned} XP
            </div>
          </div>

          {/* XP Breakdown Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
            <div className="rounded-md border border-line bg-canvas p-3">
              <p className="text-[11px] text-ink-muted">Completion base</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums text-navy">
                +{attempt.rewardsSummary.baseXp} XP
              </p>
            </div>
            <div className="rounded-md border border-line bg-canvas p-3">
              <p className="text-[11px] text-ink-muted">Correct answers</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums text-navy">
                +{attempt.rewardsSummary.correctXp} XP
              </p>
            </div>
            <div className="rounded-md border border-line bg-canvas p-3">
              <p className="text-[11px] text-ink-muted">80.00% pass bonus</p>
              <p
                className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                  attempt.rewardsSummary.passingBonusXp > 0 ? 'text-pass' : 'text-ink-muted'
                }`}
              >
                {attempt.rewardsSummary.passingBonusXp > 0
                  ? `+${attempt.rewardsSummary.passingBonusXp} XP`
                  : '—'}
              </p>
            </div>
            <div className="rounded-md border border-line bg-canvas p-3">
              <p className="text-[11px] text-ink-muted">Daily goal bonus</p>
              <p
                className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                  attempt.rewardsSummary.dailyGoalBonusXp > 0 ? 'text-pass' : 'text-ink-muted'
                }`}
              >
                {attempt.rewardsSummary.dailyGoalBonusXp > 0
                  ? `+${attempt.rewardsSummary.dailyGoalBonusXp} XP`
                  : '—'}
              </p>
            </div>
          </div>

          {/* Highlights Row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Flame className="h-3.5 w-3.5 text-warn" aria-hidden="true" />
              Best combo: <strong className="text-navy">{attempt.rewardsSummary.bestSessionCombo}</strong>
            </span>
            {attempt.rewardsSummary.mistakesClearedCount > 0 && (
              <span className="inline-flex items-center gap-1.5 font-medium text-pass">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {attempt.rewardsSummary.mistakesClearedCount} mistake
                {attempt.rewardsSummary.mistakesClearedCount === 1 ? '' : 's'} cleared
              </span>
            )}
            {attempt.rewardsSummary.mistakesAddedCount > 0 && (
              <span>
                {attempt.rewardsSummary.mistakesAddedCount} queued for Mistake Review
              </span>
            )}
            {attempt.rewardsSummary.newlyMasteredTopics.length > 0 && (
              <span className="font-medium text-pass">
                Mastered: {attempt.rewardsSummary.newlyMasteredTopics.join(', ')}
              </span>
            )}
          </div>

          {attempt.rewardsSummary.newlyUnlockedBadges.length > 0 && (
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs font-semibold text-navy">New Badges Unlocked</p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {attempt.rewardsSummary.newlyUnlockedBadges.map((bId) => {
                  const def = getBadgeById(bId);
                  if (!def) return null;
                  return (
                    <div
                      key={bId}
                      className="animate-badge-pop inline-flex items-center gap-2 rounded-md border border-gold/60 bg-gold-soft/65 px-3 py-2 text-xs font-semibold text-navy"
                    >
                      <BadgeIcon id={bId} className="h-4 w-4 text-gold" />
                      <span>{def.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Subject-by-Subject Score Breakdown with 80% Passing Reference Line */}
      <section className="mt-10 rounded-lg border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">
              Subject-by-Subject Breakdown
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Each subject bar is benchmarked directly against the 80.00% passing mark.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-ink-muted">
            <span className="inline-block h-4 w-0.5 bg-gold" aria-hidden="true" />
            <span>80.00% passing benchmark</span>
          </div>
        </div>

        <div className="mt-7 space-y-6">
          {attempt.subjectBreakdowns.map((item) => (
            <div key={item.subject} className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-navy">{item.subject}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      item.passed ? 'text-pass' : 'text-fail'
                    }`}
                  >
                    {item.passed ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {item.passed ? 'Passed' : 'Below 80%'}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-ink-muted">
                    {item.correct}/{item.total} correct
                  </span>
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      item.passed ? 'text-pass' : 'text-fail'
                    }`}
                  >
                    {formatPercent(item.percentage)}
                  </span>
                </div>
              </div>

              {/* Track with vertical 80% threshold line */}
              <div className="relative h-3.5 w-full overflow-hidden rounded bg-surface-muted">
                <div
                  className={`h-full w-full origin-left rounded transition-transform duration-300 ${
                    item.passed ? 'bg-pass' : 'bg-fail'
                  }`}
                  style={{transform: `scaleX(${Math.min(1, Math.max(0, item.percentage / 100))})`}}
                />
                <div
                  aria-hidden="true"
                  title="80.00% passing threshold"
                  className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold"
                  style={{left: `${PASSING_PERCENT}%`}}
                />
              </div>

              {!item.passed && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onPracticeSubject(item.subject)}
                    className="text-xs font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy"
                  >
                    Practice {item.subject}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Scale labels under chart */}
        <div className="relative mt-6 flex justify-between border-t border-line pt-2 font-mono text-[11px] tabular-nums text-ink-muted">
          <span>0%</span>
          <span>50%</span>
          <span
            className="absolute top-2 -translate-x-1/2 font-semibold text-gold"
            style={{left: `${PASSING_PERCENT}%`}}
          >
            80%
          </span>
          <span>100%</span>
        </div>

        {weakSubjects.length > 0 && (
          <p className="mt-4 text-xs text-ink-muted">
            Focus recommendation: review{' '}
            <span className="font-medium text-navy">
              {weakSubjects.map((s) => s.subject).join(', ')}
            </span>{' '}
            to reach or exceed the 80.00% mark across every subject.
          </p>
        )}
      </section>

      {/* Answer Key Review */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Answer Key Review</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Inspect every item with your selected choice, correct key, and rationale.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter answer review"
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-muted p-1 self-start sm:self-auto"
          >
            {(
              [
                {id: 'all', label: `All (${attempt.totalQuestions})`},
                {id: 'incorrect', label: `Incorrect (${incorrectCount})`},
                {id: 'correct', label: `Correct (${attempt.correctCount})`},
              ] as {id: ReviewFilter; label: string}[]
            ).map((tab) => {
              const active = reviewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setReviewFilter(tab.id)}
                  className={`min-h-[34px] rounded-md px-3 py-1 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap ${
                    active ? 'bg-surface text-navy shadow-xs ring-1 ring-line' : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {filteredResponses.length === 0 ? (
            <div className="rounded-lg border border-line bg-surface p-8 text-center text-sm text-ink-muted">
              No questions match the selected filter.
            </div>
          ) : (
            filteredResponses.map((item, idx) => (
              <article
                key={`${item.questionId}-${idx}`}
                className="rounded-lg border border-line bg-surface p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-ink-muted">
                    <span className="font-semibold text-navy">{item.subject}</span>
                    <span className="mx-2 text-line-strong" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.topic}</span>
                  </p>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      item.isCorrect ? 'text-pass' : 'text-fail'
                    }`}
                  >
                    {item.isCorrect ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {item.isCorrect
                      ? 'Correct'
                      : item.selectedIndex === null
                        ? 'Unanswered'
                        : 'Incorrect'}
                  </span>
                </div>

                <div className="mt-3 text-base font-semibold leading-relaxed text-navy">
                  <QuestionText text={item.question} compact />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-md border border-line bg-canvas px-3.5 py-2.5 text-xs">
                    <span className="block font-medium text-ink-muted">Your Answer</span>
                    <span
                      className={`mt-1 block font-medium ${
                        item.isCorrect
                          ? 'text-pass'
                          : item.selectedIndex === null
                            ? 'text-ink-muted'
                            : 'text-fail'
                      }`}
                    >
                      {item.selectedIndex === null
                        ? 'No answer selected'
                        : `${choiceLetter(item.selectedIndex)}. ${item.choices[item.selectedIndex]}`}
                    </span>
                  </div>

                  <div className="rounded-md border border-pass-line/80 bg-pass-soft/50 px-3.5 py-2.5 text-xs">
                    <span className="block font-medium text-ink-muted">Correct Answer</span>
                    <span className="mt-1 block font-semibold text-pass">
                      {choiceLetter(item.correctIndex)}. {item.choices[item.correctIndex]}
                    </span>
                  </div>
                </div>

                <p className="mt-4 border-t border-line pt-3.5 text-sm leading-relaxed text-ink">
                  <span className="font-semibold text-navy">Explanation: </span>
                  {item.explanation}
                </p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
