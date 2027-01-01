import {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Flame,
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
import {ExplanationText, MathText, QuestionText} from './QuestionText';

interface ResultsViewProps {
  attempt: ExamAttempt;
  fromHistory: boolean;
  onRetake: () => void;
  onPracticeSubject: (subject: string, topic?: string | null) => void;
  onOpenHistory: () => void;
  onBackToOverview: () => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct';

function matchesReviewFilter(isCorrect: boolean, filter: ReviewFilter): boolean {
  if (filter === 'incorrect') return !isCorrect;
  if (filter === 'correct') return isCorrect;
  return true;
}

function getInitialReviewFilter(attempt: ExamAttempt): ReviewFilter {
  const incorrectCount = attempt.totalQuestions - attempt.correctCount;
  return incorrectCount > 0 ? 'incorrect' : 'all';
}

export function ResultsView({
  attempt,
  fromHistory,
  onRetake,
  onPracticeSubject,
  onOpenHistory,
  onBackToOverview,
}: ResultsViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>(() =>
    getInitialReviewFilter(attempt),
  );
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [reviewIndex, setReviewIndex] = useState<number>(0);
  const [showJumpGridMobile, setShowJumpGridMobile] = useState<boolean>(false);
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setReviewFilter(getInitialReviewFilter(attempt));
    setSubjectFilter('all');
    setReviewIndex(0);
    setShowJumpGridMobile(false);
    setExpandedSubjects(new Set());
  }, [attempt.id]);

  const toggleSubjectExpanded = (subject: string) => {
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

  const topicsBySubject = useMemo(() => {
    const grouped = new Map<string, Map<string, {correct: number; total: number}>>();
    for (const r of attempt.responses) {
      let subjectMap = grouped.get(r.subject);
      if (!subjectMap) {
        subjectMap = new Map();
        grouped.set(r.subject, subjectMap);
      }
      const existing = subjectMap.get(r.topic) ?? {correct: 0, total: 0};
      existing.total += 1;
      if (r.isCorrect) existing.correct += 1;
      subjectMap.set(r.topic, existing);
    }

    const result = new Map<
      string,
      Array<{topic: string; correct: number; total: number; percentage: number; passed: boolean}>
    >();

    for (const [subject, topicMap] of grouped.entries()) {
      const list = Array.from(topicMap.entries())
        .map(([topic, stats]) => {
          const percentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
          return {
            topic,
            correct: stats.correct,
            total: stats.total,
            percentage,
            passed: percentage >= PASSING_PERCENT,
          };
        })
        .sort((a, b) => a.percentage - b.percentage || a.topic.localeCompare(b.topic));
      result.set(subject, list);
    }

    return result;
  }, [attempt.responses]);

  const weakSubjects = attempt.subjectBreakdowns.filter((s) => !s.passed);

  const indexedResponses = useMemo(
    () => attempt.responses.map((response, idx) => ({response, itemNumber: idx + 1})),
    [attempt.responses],
  );

  const availableSubjects = useMemo(() => {
    const ordered = attempt.subjectBreakdowns.map((s) => s.subject);
    const seen = new Set(ordered);
    for (const r of attempt.responses) {
      if (!seen.has(r.subject)) {
        seen.add(r.subject);
        ordered.push(r.subject);
      }
    }
    return ordered;
  }, [attempt.responses, attempt.subjectBreakdowns]);

  const subjectScopedResponses = useMemo(
    () =>
      subjectFilter === 'all'
        ? indexedResponses
        : indexedResponses.filter(({response}) => response.subject === subjectFilter),
    [indexedResponses, subjectFilter],
  );

  const allInSubjectCount = subjectScopedResponses.length;
  const incorrectInSubjectCount = subjectScopedResponses.filter(
    ({response}) => !response.isCorrect,
  ).length;
  const correctInSubjectCount = subjectScopedResponses.filter(
    ({response}) => response.isCorrect,
  ).length;

  const subjectDropdownCounts = useMemo(() => {
    const map: Record<string, number> = {};
    let totalMatchingStatus = 0;
    for (const {response} of indexedResponses) {
      if (matchesReviewFilter(response.isCorrect, reviewFilter)) {
        totalMatchingStatus += 1;
        map[response.subject] = (map[response.subject] ?? 0) + 1;
      }
    }
    return {total: totalMatchingStatus, bySubject: map};
  }, [indexedResponses, reviewFilter]);

  const filteredResponses = useMemo(
    () =>
      subjectScopedResponses.filter(({response}) =>
        matchesReviewFilter(response.isCorrect, reviewFilter),
      ),
    [reviewFilter, subjectScopedResponses],
  );

  const safeReviewIndex =
    filteredResponses.length > 0 ? Math.min(reviewIndex, filteredResponses.length - 1) : 0;
  const activeEntry = filteredResponses[safeReviewIndex] ?? null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (filteredResponses.length <= 1) return;

      if (event.key === 'ArrowLeft' && safeReviewIndex > 0) {
        event.preventDefault();
        setReviewIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === 'ArrowRight' && safeReviewIndex < filteredResponses.length - 1) {
        event.preventDefault();
        setReviewIndex((prev) => Math.min(filteredResponses.length - 1, prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredResponses.length, safeReviewIndex]);

  const handleStatusFilterChange = (next: ReviewFilter) => {
    setReviewFilter(next);
    setReviewIndex(0);
  };

  const handleSubjectFilterChange = (next: string) => {
    setSubjectFilter(next);
    setReviewIndex(0);
  };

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
              <span className="font-semibold text-gold-text">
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
              <h1
                className={`font-display text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl ${
                  attempt.percentage >= PASSING_PERCENT ? 'text-pass' : 'text-fail'
                }`}
              >
                {formatPercent(attempt.percentage)}
              </h1>

              {attempt.passed && (
                <div className="inline-flex items-center gap-2 rounded-md border border-pass-line bg-pass-soft px-3 py-1.5 text-sm font-semibold text-pass">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Passed (≥ 80.00%)</span>
                </div>
              )}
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
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
            >
              {attempt.isMistakeReview
                ? 'Drill Mistakes Again'
                : attempt.mode === 'mock'
                  ? 'Retake Mock Exam'
                  : 'Practice Again'}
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
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-gold-soft text-gold-text ring-1 ring-gold/40">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gold-text">Exam Rewards Summary</p>
                <h2 className="font-display text-2xl font-semibold text-navy">
                  {attempt.passed ? 'Passed & rewarded!' : 'Progress banked!'}
                </h2>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-gold/50 bg-gold-soft px-4 py-2 font-mono text-lg font-bold tabular-nums text-gold-text sm:self-auto">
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
              Click any subject to inspect topic scores benchmarked against the 80.00% passing mark.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-ink-muted">
            <span className="inline-block h-4 w-0.5 bg-gold" aria-hidden="true" />
            <span>80.00% passing benchmark</span>
          </div>
        </div>

        <div className="mt-7 space-y-6">
          {attempt.subjectBreakdowns.map((item) => {
            const topicRows = topicsBySubject.get(item.subject) ?? [];
            const isExpanded = expandedSubjects.has(item.subject);
            const hasTopics = topicRows.length > 0;

            return (
              <div key={item.subject} className="space-y-2.5">
                <button
                  type="button"
                  disabled={!hasTopics}
                  aria-expanded={hasTopics ? isExpanded : undefined}
                  onClick={() => hasTopics && toggleSubjectExpanded(item.subject)}
                  className="group block w-full space-y-2.5 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy disabled:cursor-default"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {hasTopics && (
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-navy' : 'group-hover:text-navy'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-sm font-semibold text-navy transition-colors group-hover:text-gold-text">
                        {item.subject}
                      </span>
                      {item.passed && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-pass">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Passed
                        </span>
                      )}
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
                      style={{
                        transform: `scaleX(${Math.min(1, Math.max(0, item.percentage / 100))})`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      title="80.00% passing threshold"
                      className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold"
                      style={{left: `${PASSING_PERCENT}%`}}
                    />
                  </div>
                </button>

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

                {isExpanded && hasTopics && (
                  <div className="divide-y divide-line/70 overflow-hidden rounded-lg border border-line bg-canvas/55">
                    {topicRows.map((topic) => (
                      <div
                        key={`${item.subject}-${topic.topic}`}
                        className="space-y-2 px-4 py-3 sm:px-5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="text-xs font-medium text-navy sm:text-sm">
                              {topic.topic}
                            </span>
                            {topic.passed && (
                              <span className="text-[11px] font-medium text-pass">
                                Passed
                              </span>
                            )}
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            <span className="font-mono text-[11px] tabular-nums text-ink-muted sm:text-xs">
                              {topic.correct}/{topic.total} correct
                            </span>
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums sm:text-sm ${
                                topic.passed ? 'text-pass' : 'text-fail'
                              }`}
                            >
                              {formatPercent(topic.percentage)}
                            </span>
                          </div>
                        </div>

                        <div className="relative h-2 w-full overflow-hidden rounded bg-surface-muted">
                          <div
                            className={`h-full w-full origin-left rounded transition-transform duration-300 ${
                              topic.passed ? 'bg-pass' : 'bg-fail'
                            }`}
                            style={{
                              transform: `scaleX(${Math.min(1, Math.max(0, topic.percentage / 100))})`,
                            }}
                          />
                          <div
                            aria-hidden="true"
                            title="80.00% passing threshold"
                            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gold/85"
                            style={{left: `${PASSING_PERCENT}%`}}
                          />
                        </div>

                        {!topic.passed && (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => onPracticeSubject(item.subject, topic.topic)}
                              className="text-[11px] font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy"
                            >
                              Practice {topic.topic}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Scale labels under chart */}
        <div className="relative mt-6 flex justify-between border-t border-line pt-2 font-mono text-[11px] tabular-nums text-ink-muted">
          <span>0%</span>
          <span>50%</span>
          <span
            className="absolute top-2 -translate-x-1/2 font-semibold text-gold-text"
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
      <section className="mt-10" aria-label="Answer Key Review">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Answer Key Review</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Review one item at a time with your answer, correct key, and rationale.
            </p>
          </div>
        </div>

        {/* Filter Controls: Status Tabs + Subject Dropdown */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter answer review status"
            className="grid w-full grid-cols-3 items-center gap-1 rounded-lg border border-line bg-surface-muted p-1 sm:inline-flex sm:w-auto"
          >
            {(
              [
                {id: 'all', label: `All (${allInSubjectCount})`},
                {id: 'incorrect', label: `Incorrect (${incorrectInSubjectCount})`},
                {id: 'correct', label: `Correct (${correctInSubjectCount})`},
              ] as {id: ReviewFilter; label: string}[]
            ).map((tab) => {
              const active = reviewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleStatusFilterChange(tab.id)}
                  className={`min-h-[38px] rounded-md px-2.5 py-1.5 text-center font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap sm:px-3 ${
                    active
                      ? 'bg-surface text-navy shadow-xs ring-1 ring-line'
                      : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <label htmlFor="review-subject-filter" className="sr-only">
              Filter by subject
            </label>
            <select
              id="review-subject-filter"
              value={subjectFilter}
              onChange={(e) => handleSubjectFilterChange(e.target.value)}
              className="min-h-[44px] w-full appearance-none rounded-lg border border-line-strong bg-surface py-2 pr-10 pl-3.5 text-xs font-medium text-navy transition-colors focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-navy/20 sm:min-h-[42px]"
            >
              <option value="all">
                All subjects ({subjectDropdownCounts.total})
              </option>
              {availableSubjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject} ({subjectDropdownCounts.bySubject[subject] ?? 0})
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Single-Card Viewer + Quick Jump Grid */}
        {!activeEntry ? (
          <div className="mt-5 rounded-lg border border-line bg-surface p-8 text-center">
            <p className="text-sm font-medium text-navy">
              {reviewFilter === 'incorrect'
                ? subjectFilter === 'all'
                  ? 'No incorrect answers in this attempt — well done!'
                  : `No incorrect answers in ${subjectFilter} — well done!`
                : reviewFilter === 'correct'
                  ? subjectFilter === 'all'
                    ? 'No correct answers recorded for this attempt.'
                    : `No correct answers in ${subjectFilter}.`
                  : 'No questions match the selected filter.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {reviewFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleStatusFilterChange('all')}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-line-strong bg-canvas px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-navy-soft whitespace-nowrap"
                >
                  Show all items
                </button>
              )}
              {subjectFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleSubjectFilterChange('all')}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-line bg-surface px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy whitespace-nowrap"
                >
                  Show all subjects
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Active Single Question Card */}
            <article className="rounded-lg border border-line bg-surface p-5 sm:p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-ink-muted">
                  <span className="font-mono font-semibold tabular-nums text-gold-text">
                    Item #{activeEntry.itemNumber}
                  </span>
                  <span className="mx-2 text-line-strong" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-semibold text-navy">{activeEntry.response.subject}</span>
                  <span className="mx-2 text-line-strong" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeEntry.response.topic}</span>
                </p>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                    activeEntry.response.isCorrect ? 'text-pass' : 'text-fail'
                  }`}
                >
                  {activeEntry.response.isCorrect ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {activeEntry.response.isCorrect
                    ? 'Correct'
                    : activeEntry.response.selectedIndex === null
                      ? 'Unanswered'
                      : 'Incorrect'}
                </span>
              </div>

              <div className="mt-5 max-w-[68ch] text-sm font-medium leading-snug text-ink sm:text-[15px]">
                <QuestionText text={activeEntry.response.question} />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-md border border-line bg-canvas px-3.5 py-3 text-xs">
                  <span className="block font-medium text-ink-muted">Your Answer</span>
                  <span
                    className={`mt-1 block font-medium leading-snug ${
                      activeEntry.response.isCorrect
                        ? 'text-pass'
                        : activeEntry.response.selectedIndex === null
                          ? 'text-ink-muted'
                          : 'text-fail'
                    }`}
                  >
                    {activeEntry.response.selectedIndex === null ? (
                      'No answer selected'
                    ) : (
                      <>
                        {choiceLetter(activeEntry.response.selectedIndex)}.{' '}
                        <MathText
                          text={activeEntry.response.choices[activeEntry.response.selectedIndex]}
                        />
                      </>
                    )}
                  </span>
                </div>

                <div className="rounded-md border border-pass-line/80 bg-pass-soft/50 px-3.5 py-3 text-xs">
                  <span className="block font-medium text-ink-muted">Correct Answer</span>
                  <span className="mt-1 block font-semibold leading-snug text-pass">
                    {choiceLetter(activeEntry.response.correctIndex)}.{' '}
                    <MathText
                      text={activeEntry.response.choices[activeEntry.response.correctIndex]}
                    />
                  </span>
                </div>
              </div>

              <div
                className={`mt-5 rounded-md border p-4 sm:p-5 ${
                  activeEntry.response.isCorrect
                    ? 'border-pass-line bg-pass-soft/50'
                    : 'border-fail-line bg-fail-soft/50'
                }`}
              >
                <ExplanationText text={activeEntry.response.explanation} />
              </div>

              {/* Previous / Next Navigation Bar */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  disabled={safeReviewIndex === 0}
                  onClick={() => setReviewIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-line px-3.5 py-2 text-xs font-medium text-navy transition-colors hover:border-line-strong hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap sm:min-h-[40px] sm:px-4 sm:text-sm"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Previous
                </button>

                <span className="font-mono text-xs font-semibold tabular-nums text-ink-muted whitespace-nowrap">
                  {safeReviewIndex + 1} / {filteredResponses.length}
                </span>

                <button
                  type="button"
                  disabled={safeReviewIndex >= filteredResponses.length - 1}
                  onClick={() =>
                    setReviewIndex((prev) => Math.min(filteredResponses.length - 1, prev + 1))
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-action px-3.5 py-2 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap sm:min-h-[40px] sm:px-4 sm:text-sm"
                >
                  Next
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Quick Jump Grid Rail */}
            <aside className="rounded-lg border border-line bg-surface p-4 sm:p-5 lg:col-span-4">
              <button
                type="button"
                onClick={() => setShowJumpGridMobile((prev) => !prev)}
                aria-expanded={showJumpGridMobile}
                className="flex min-h-[40px] w-full items-center justify-between gap-2 text-left text-sm font-semibold text-navy lg:pointer-events-none lg:min-h-0"
              >
                <span>
                  Quick Jump{' '}
                  <span className="ml-1 font-mono text-xs font-normal tabular-nums text-ink-muted">
                    ({filteredResponses.length})
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted lg:hidden">
                  {showJumpGridMobile ? 'Hide' : 'Show'}
                  {showJumpGridMobile ? (
                    <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </span>
              </button>

              <div className={`${showJumpGridMobile ? 'block' : 'hidden'} mt-3 lg:block`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-line pb-3 text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-xs border border-pass-line bg-pass-soft"
                      aria-hidden="true"
                    />
                    Correct
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-xs border border-fail-line bg-fail-soft"
                      aria-hidden="true"
                    />
                    Incorrect
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-xs border border-line-strong bg-surface-muted"
                      aria-hidden="true"
                    />
                    Unanswered
                  </span>
                </div>

                <div
                  className="mt-3 grid max-h-[260px] grid-cols-6 gap-1.5 overflow-y-auto p-0.5 sm:grid-cols-8 lg:max-h-[340px] lg:grid-cols-5"
                  role="navigation"
                  aria-label="Jump to review item"
                >
                  {filteredResponses.map(({response, itemNumber}, idx) => {
                    const isActive = idx === safeReviewIndex;
                    const stateLabel = response.isCorrect
                      ? 'Correct'
                      : response.selectedIndex === null
                        ? 'Unanswered'
                        : 'Incorrect';

                    const tileClasses = response.isCorrect
                      ? 'border-pass-line bg-pass-soft/75 text-pass hover:border-pass'
                      : response.selectedIndex === null
                        ? 'border-line-strong bg-surface-muted text-ink-muted hover:border-navy'
                        : 'border-fail-line bg-fail-soft/75 text-fail hover:border-fail';

                    return (
                      <button
                        key={`${response.questionId}-${itemNumber}`}
                        type="button"
                        onClick={() => setReviewIndex(idx)}
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={`Item ${itemNumber}, ${response.subject}, ${stateLabel}`}
                        title={`Item #${itemNumber} · ${response.subject} · ${stateLabel}`}
                        className={`flex min-h-[38px] items-center justify-center rounded border font-mono text-xs tabular-nums transition-colors ${tileClasses} ${
                          isActive
                            ? 'font-bold ring-2 ring-navy ring-offset-1 ring-offset-surface'
                            : 'font-medium'
                        }`}
                      >
                        {itemNumber}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
