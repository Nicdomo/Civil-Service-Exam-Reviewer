import {useEffect, useMemo, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  RotateCcw,
  Send,
} from 'lucide-react';
import {ActiveSession} from '../types';

type NavigatorFilter = 'all' | 'unanswered' | 'flagged' | 'incorrect';

const PAGE_SIZE = 25;

interface QuestionNavigatorProps {
  session: ActiveSession;
  answeredCount: number;
  unansweredCount: number;
  flaggedCount: number;
  progressRatio: number;
  onJumpToIndex: (index: number) => void;
  onRequestSubmit: () => void;
  onResetSession: () => void;
}

export function QuestionNavigator({
  session,
  answeredCount,
  unansweredCount,
  flaggedCount,
  progressRatio,
  onJumpToIndex,
  onRequestSubmit,
  onResetSession,
}: QuestionNavigatorProps) {
  const isPractice = session.mode === 'practice';
  const [filter, setFilter] = useState<NavigatorFilter>('all');
  const [page, setPage] = useState(0);

  // Reset local filter when starting a new session or changing practice subject filter
  useEffect(() => {
    setFilter('all');
    setPage(Math.floor(session.currentIndex / PAGE_SIZE));
  }, [session.startedAt, session.subjectFilter, session.mode, session.level]);

  // Keep the active question's page visible when navigating in "All" view
  useEffect(() => {
    if (filter === 'all') {
      const targetPage = Math.floor(session.currentIndex / PAGE_SIZE);
      setPage(targetPage);
    }
  }, [session.currentIndex, filter]);

  const incorrectCount = useMemo(() => {
    if (!isPractice) return 0;
    return session.questions.filter((q) => {
      const ans = session.answers[q.id];
      return typeof ans === 'number' && ans !== q.correctIndex;
    }).length;
  }, [isPractice, session.questions, session.answers]);

  const filteredIndices = useMemo(() => {
    const result: number[] = [];
    for (let i = 0; i < session.questions.length; i += 1) {
      const q = session.questions[i];
      const ans = session.answers[q.id];
      const isAnswered = typeof ans === 'number';
      if (filter === 'unanswered' && isAnswered) continue;
      if (filter === 'flagged' && !session.flaggedIds.includes(q.id)) continue;
      if (filter === 'incorrect' && (!isAnswered || ans === q.correctIndex)) continue;
      result.push(i);
    }
    return result;
  }, [filter, session.questions, session.answers, session.flaggedIds]);

  const totalPages = Math.max(1, Math.ceil(filteredIndices.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  useEffect(() => {
    if (page !== safePage) {
      setPage(safePage);
    }
  }, [page, safePage]);

  const pageStart = safePage * PAGE_SIZE;
  const pageIndices = filteredIndices.slice(pageStart, pageStart + PAGE_SIZE);

  const rangeOptions = useMemo(() => {
    const options: Array<{page: number; label: string}> = [];
    for (let p = 0; p < totalPages; p += 1) {
      const startPos = p * PAGE_SIZE;
      const endPos = Math.min(startPos + PAGE_SIZE, filteredIndices.length) - 1;
      if (filter === 'all') {
        const firstNum = (filteredIndices[startPos] ?? 0) + 1;
        const lastNum = (filteredIndices[endPos] ?? 0) + 1;
        options.push({page: p, label: `${firstNum}–${lastNum}`});
      } else {
        options.push({page: p, label: `${startPos + 1}–${endPos + 1}`});
      }
    }
    return options;
  }, [totalPages, filteredIndices, filter]);

  const handleSelectFilter = (next: NavigatorFilter) => {
    setFilter(next);
    if (next === 'all') {
      setPage(Math.floor(session.currentIndex / PAGE_SIZE));
    } else {
      setPage(0);
    }
  };

  const handleJumpNextUnanswered = () => {
    const total = session.questions.length;
    for (let offset = 1; offset <= total; offset += 1) {
      const idx = (session.currentIndex + offset) % total;
      const q = session.questions[idx];
      if (typeof session.answers[q.id] !== 'number') {
        setFilter('all');
        setPage(Math.floor(idx / PAGE_SIZE));
        onJumpToIndex(idx);
        return;
      }
    }
  };

  const filterTabs: Array<{id: NavigatorFilter; label: string; count?: number}> = isPractice
    ? [
        {id: 'all', label: 'All'},
        {id: 'unanswered', label: 'Unanswered', count: unansweredCount},
        {id: 'flagged', label: 'Flagged', count: flaggedCount},
        {id: 'incorrect', label: 'Incorrect', count: incorrectCount},
      ]
    : [
        {id: 'all', label: 'All'},
        {id: 'unanswered', label: 'Unanswered', count: unansweredCount},
        {id: 'flagged', label: 'Flagged', count: flaggedCount},
      ];

  const hasPagination = totalPages > 1;

  return (
    <aside className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-navy">Question Navigator</h2>
        <span className="font-mono text-xs tabular-nums text-ink-muted">
          {answeredCount}/{session.questions.length} done
        </span>
      </div>

      {/* Slim Progress Track */}
      <div
        aria-label="Session progress"
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
      >
        <div
          className="h-full origin-left rounded-full bg-action transition-transform duration-200"
          style={{transform: `scaleX(${progressRatio / 100})`}}
        />
      </div>

      {/* Interactive Status Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter questions by status"
        className={`mt-4 grid gap-1 rounded-lg bg-canvas p-1 ${
          isPractice ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {filterTabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectFilter(tab.id)}
              className={`min-h-[34px] rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-navy sm:text-xs ${
                active
                  ? 'bg-surface text-navy shadow-xs'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              {tab.label}
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span className="ml-1 font-mono text-[10px] tabular-nums opacity-80">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Compact Range Stepper (shown when more than 25 items match) */}
      {hasPagination && (
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="Previous question range"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-navy transition-colors hover:border-line-strong hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex min-w-0 items-center gap-1.5">
            <label htmlFor="nav-range-select" className="sr-only">
              Select question range
            </label>
            <select
              id="nav-range-select"
              value={safePage}
              onChange={(e) => setPage(Number(e.target.value))}
              className="h-8 rounded-md border border-line bg-canvas px-2.5 font-mono text-xs font-medium tabular-nums text-navy focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-navy"
            >
              {rangeOptions.map((opt) => (
                <option key={opt.page} value={opt.page}>
                  {filter === 'all' ? `Q ${opt.label}` : `Items ${opt.label}`}
                </option>
              ))}
            </select>
            <span className="font-mono text-[11px] tabular-nums text-ink-muted whitespace-nowrap">
              of {filteredIndices.length}
            </span>
          </div>

          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            aria-label="Next question range"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-navy transition-colors hover:border-line-strong hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Windowed 5x5 Index Grid */}
      {pageIndices.length > 0 ? (
        <div className="mt-4 grid grid-cols-5 gap-2">
          {pageIndices.map((idx) => {
            const q = session.questions[idx];
            const current = idx === session.currentIndex;
            const qAnswer = session.answers[q.id];
            const qAnswered = typeof qAnswer === 'number';
            const qFlagged = session.flaggedIds.includes(q.id);
            const qCorrect = isPractice && qAnswered && qAnswer === q.correctIndex;
            const qIncorrect = isPractice && qAnswered && qAnswer !== q.correctIndex;

            let tileClass = 'border-line bg-canvas text-ink-muted hover:border-line-strong';
            let statusText = 'unanswered';

            if (qCorrect) {
              statusText = 'correct';
            } else if (qIncorrect) {
              statusText = 'incorrect';
            } else if (qAnswered) {
              statusText = 'answered';
            }

            if (qFlagged) {
              tileClass = 'border-warn-line bg-warn-soft text-warn';
            } else if (qCorrect) {
              tileClass = 'border-pass-line bg-pass-soft text-pass';
            } else if (qIncorrect) {
              tileClass = 'border-fail-line bg-fail-soft text-fail';
            } else if (qAnswered) {
              tileClass = 'border-navy/30 bg-navy-soft text-navy';
            }

            if (current) {
              tileClass += ' ring-2 ring-navy ring-offset-1 ring-offset-surface';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onJumpToIndex(idx)}
                aria-current={current ? 'step' : undefined}
                aria-label={`Question ${idx + 1}, ${statusText}${qFlagged ? ', flagged' : ''}`}
                className={`relative flex h-10 items-center justify-center rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm ${tileClass}`}
              >
                {idx + 1}
                {qFlagged && (
                  <Flag
                    aria-hidden="true"
                    className="absolute top-1 right-1 h-2.5 w-2.5 fill-warn text-warn"
                  />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 rounded-md border border-dashed border-line bg-canvas px-4 py-6 text-center">
          <p className="text-xs font-medium text-ink-muted">
            {filter === 'flagged'
              ? 'No flagged questions yet.'
              : filter === 'incorrect'
                ? 'No incorrect answers so far.'
                : 'All questions have been answered.'}
          </p>
          <button
            type="button"
            onClick={() => handleSelectFilter('all')}
            className="mt-2 text-xs font-semibold text-navy underline decoration-line-strong underline-offset-4 hover:text-gold"
          >
            Show all questions
          </button>
        </div>
      )}

      {/* Quick Jump Link */}
      {unansweredCount > 0 && filter === 'all' && (
        <div className="mt-3.5 flex items-center justify-between text-xs text-ink-muted">
          <span className="font-mono tabular-nums">{unansweredCount} remaining</span>
          <button
            type="button"
            onClick={handleJumpNextUnanswered}
            className="font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:text-gold whitespace-nowrap"
          >
            Next unanswered
          </button>
        </div>
      )}

      {/* Explicit Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4 text-xs text-ink-muted">
        {isPractice ? (
          <>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm border border-pass-line bg-pass-soft" />
              <span>Correct</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm border border-fail-line bg-fail-soft" />
              <span>Incorrect</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-3 w-3 items-center justify-center rounded-sm border border-warn-line bg-warn-soft">
                <Flag className="h-2 w-2 fill-warn text-warn" aria-hidden="true" />
              </span>
              <span>Flagged</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm border border-navy/30 bg-navy-soft" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-3 w-3 items-center justify-center rounded-sm border border-warn-line bg-warn-soft">
                <Flag className="h-2 w-2 fill-warn text-warn" aria-hidden="true" />
              </span>
              <span>Flagged</span>
            </div>
          </>
        )}
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm border border-line bg-canvas" />
          <span>Unanswered</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm border border-navy ring-1 ring-navy" />
          <span>Current</span>
        </div>
      </div>

      {/* Primary Session Actions */}
      <div className="mt-5 flex flex-col gap-2.5 border-t border-line pt-4">
        <button
          type="button"
          onClick={onRequestSubmit}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {isPractice ? 'Finish & View Score' : 'Submit Exam'}
        </button>

        {isPractice && (
          <button
            type="button"
            onClick={onResetSession}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset practice answers
          </button>
        )}
      </div>
    </aside>
  );
}
