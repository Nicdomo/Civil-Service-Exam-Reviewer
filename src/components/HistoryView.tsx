import {useEffect, useState} from 'react';
import {
  CheckCircle2,
  Clock,
  X,
} from 'lucide-react';
import {LEVEL_LABELS} from '../data/questions';
import {ExamAttempt, ExamLevel, ExamMode} from '../types';
import {
  formatAttemptDate,
  formatDurationLabel,
  formatPercent,
  PASSING_PERCENT,
} from '../utils/scoring';

interface HistoryViewProps {
  attempts: ExamAttempt[];
  onInspectAttempt: (attempt: ExamAttempt) => void;
  onClearHistory: () => void;
  onStartPractice: () => void;
  onOpenMockSetup: () => void;
}

export function HistoryView({
  attempts,
  onInspectAttempt,
  onClearHistory,
  onStartPractice,
  onOpenMockSetup,
}: HistoryViewProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | ExamLevel>('all');
  const [modeFilter, setModeFilter] = useState<'all' | ExamMode>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!confirmClear) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setConfirmClear(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmClear]);

  const filtered = attempts.filter((a) => {
    const matchesLevel = levelFilter === 'all' || a.level === levelFilter;
    const matchesMode = modeFilter === 'all' || a.mode === modeFilter;
    return matchesLevel && matchesMode;
  });

  const passedCount = filtered.filter((a) => a.passed).length;
  const averagePct =
    filtered.length > 0
      ? filtered.reduce((sum, a) => sum + a.percentage, 0) / filtered.length
      : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
              Review Previous Runs
            </p>
          </div>
          <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Attempt History
          </h1>
        </div>

        {attempts.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex min-h-[40px] items-center self-start rounded-md border border-line px-3.5 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-fail-line hover:bg-fail-soft hover:text-fail sm:self-auto"
          >
            Clear history
          </button>
        )}
      </div>

      {attempts.length === 0 ? (
        <section className="mt-10 rounded-lg border border-line bg-surface p-10 text-center sm:p-14">
          <Clock className="mx-auto h-9 w-9 text-gold" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy">
            No saved attempts yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
            Complete a Practice Mode session or timed Mock Exam and your scores, timing, and subject
            breakdowns will appear here automatically.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
            <button
              type="button"
              onClick={onStartPractice}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-action px-5 py-2.5 text-sm font-medium text-action-fg hover:bg-action-hover sm:min-h-[42px] sm:w-auto sm:py-2"
            >
              Start Practice Mode
            </button>
            <button
              type="button"
              onClick={onOpenMockSetup}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-navy hover:bg-canvas sm:min-h-[42px] sm:w-auto sm:py-2"
            >
              Configure Mock Exam
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Compact Summary Strip */}
          <div className="mt-7 grid grid-cols-1 divide-y divide-line rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <p className="text-xs text-ink-muted">Shown Attempts</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-navy">
                {filtered.length}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-ink-muted">Passed (≥ 80.00%)</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-navy">
                {passedCount}
                <span className="ml-1.5 text-sm font-normal text-ink-muted">
                  / {filtered.length}
                </span>
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-ink-muted">Average Rating</p>
              <p
                className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${
                  averagePct === null
                    ? 'text-navy'
                    : averagePct >= PASSING_PERCENT
                      ? 'text-pass'
                      : 'text-fail'
                }`}
              >
                {averagePct !== null ? formatPercent(averagePct) : '—'}
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-6">
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
              <div className="grid w-full grid-cols-3 gap-1 rounded-lg border border-line bg-surface-muted p-1 sm:inline-flex sm:w-auto sm:items-center">
                {(['all', 'pro', 'subpro'] as const).map((val) => {
                  const active = levelFilter === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setLevelFilter(val)}
                      className={`inline-flex min-h-[38px] w-full min-w-0 items-center justify-center rounded-md px-1.5 py-1.5 text-center text-[11px] font-medium transition-colors whitespace-nowrap sm:min-h-[34px] sm:w-auto sm:px-3 sm:py-1 sm:text-xs ${
                        active
                          ? 'bg-surface text-navy shadow-xs ring-1 ring-line'
                          : 'text-ink-muted hover:text-navy'
                      }`}
                    >
                      {val === 'all' ? 'All Levels' : LEVEL_LABELS[val]}
                    </button>
                  );
                })}
              </div>

              <div className="grid w-full grid-cols-3 gap-1 rounded-lg border border-line bg-surface-muted p-1 sm:inline-flex sm:w-auto sm:items-center">
                {(['all', 'mock', 'practice'] as const).map((val) => {
                  const active = modeFilter === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setModeFilter(val)}
                      className={`inline-flex min-h-[38px] w-full min-w-0 items-center justify-center rounded-md px-1.5 py-1.5 text-center text-[11px] font-medium transition-colors whitespace-nowrap sm:min-h-[34px] sm:w-auto sm:px-3 sm:py-1 sm:text-xs ${
                        active
                          ? 'bg-surface text-navy shadow-xs ring-1 ring-line'
                          : 'text-ink-muted hover:text-navy'
                      }`}
                    >
                      {val === 'all' ? 'All Modes' : val === 'mock' ? 'Mock Exam' : 'Practice'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Attempts List */}
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(20,42,67,0.03)]">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-ink-muted">
                No saved attempts match the active filters.
              </div>
            ) : (
              <div className="divide-y divide-line">
                {filtered.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="flex flex-col justify-between gap-4 px-5 py-4 transition-colors hover:bg-canvas sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                        <span className="font-semibold text-navy">
                          {attempt.isMistakeReview
                            ? 'Mistake Review'
                            : attempt.mode === 'mock'
                              ? 'Timed Mock Exam'
                              : 'Practice Session'}
                        </span>
                        <span className="text-ink-muted">
                          <span aria-hidden="true">· </span>
                          {LEVEL_LABELS[attempt.level]}
                        </span>
                        {attempt.subjectFilter && (
                          <span className="text-ink-muted">
                            <span aria-hidden="true">· </span>
                            {attempt.subjectFilter}
                          </span>
                        )}
                        {attempt.topicFilter && (
                          <span className="text-ink-muted">
                            <span aria-hidden="true">· </span>
                            {attempt.topicFilter}
                          </span>
                        )}
                        {attempt.rewardsSummary && (
                          <span className="font-mono text-xs font-semibold tabular-nums text-gold-text">
                            <span aria-hidden="true">· </span>+{attempt.rewardsSummary.totalXpEarned} XP
                          </span>
                        )}
                      </div>

                      <p className="mt-1 font-mono text-xs tabular-nums text-ink-muted">
                        {formatAttemptDate(attempt.completedAt)}
                        <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                          ·
                        </span>
                        {formatDurationLabel(attempt.elapsedSeconds)} elapsed
                        {attempt.timedOut && (
                          <>
                            <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-sans text-warn">Time expired</span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:shrink-0">
                      <div className="text-left sm:text-right">
                        <p
                          className={`font-mono text-base font-semibold tabular-nums ${
                            attempt.percentage >= PASSING_PERCENT ? 'text-pass' : 'text-fail'
                          }`}
                        >
                          {formatPercent(attempt.percentage)}
                          <span className="ml-2 text-xs font-normal text-ink-muted">
                            ({attempt.correctCount}/{attempt.totalQuestions})
                          </span>
                        </p>
                        {attempt.passed && (
                          <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-pass">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Passed
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onInspectAttempt(attempt)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap"
                      >
                        Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Clear History Confirmation Modal */}
      {confirmClear && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-history-dialog-title"
          onClick={() => setConfirmClear(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="clear-history-dialog-title"
                  className="font-display text-xl font-semibold leading-snug text-navy"
                >
                  Clear attempt history?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  Delete all{' '}
                  <span className="font-mono font-semibold tabular-nums text-navy">
                    {attempts.length}
                  </span>{' '}
                  saved {attempts.length === 1 ? 'attempt' : 'attempts'} from this browser? This
                  cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-fail px-4 py-2 text-xs font-medium text-on-fail transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                Confirm delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
