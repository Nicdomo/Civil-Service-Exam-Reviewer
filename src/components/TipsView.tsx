import {useMemo, useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  Lock,
  Play,
  RotateCw,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  EXAM_TIP_CARDS,
  ExamTipCard,
  getTipUnlockProgress,
  TIP_CATEGORIES,
  TipCategory,
} from '../data/tips';

interface TipsViewProps {
  totalXp: number;
  onStartPractice: () => void;
  onOpenMockSetup: () => void;
}

type CategoryFilter = 'all' | TipCategory;
type LockStatusFilter = 'all' | 'unlocked' | 'locked';

const CATEGORY_SHORT_LABELS: Record<TipCategory, string> = {
  'Verbal Ability': 'Verbal',
  'Numerical Ability': 'Numerical',
  'Analytical Ability': 'Analytical',
  'Clerical Ability': 'Clerical',
  'General Information': 'Gen Info',
  'Exam Strategy': 'Strategy',
};

function formatCardNumber(order: number): string {
  return `#${String(order).padStart(2, '0')}`;
}

export function TipsView({totalXp, onStartPractice, onOpenMockSetup}: TipsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [statusFilter, setStatusFilter] = useState<LockStatusFilter>('all');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const safeXp = Math.max(0, Math.floor(totalXp));
  const progress = getTipUnlockProgress(safeXp);

  const categoryScopedCards = useMemo(
    () =>
      categoryFilter === 'all'
        ? EXAM_TIP_CARDS
        : EXAM_TIP_CARDS.filter((c) => c.category === categoryFilter),
    [categoryFilter],
  );

  const statusCounts = useMemo(() => {
    let unlocked = 0;
    let locked = 0;
    for (const c of categoryScopedCards) {
      if (safeXp >= c.unlockXp) unlocked += 1;
      else locked += 1;
    }
    return {all: categoryScopedCards.length, unlocked, locked};
  }, [categoryScopedCards, safeXp]);

  const visibleCards = useMemo(() => {
    return categoryScopedCards.filter((card) => {
      const unlocked = safeXp >= card.unlockXp;
      if (statusFilter === 'unlocked') return unlocked;
      if (statusFilter === 'locked') return !unlocked;
      return true;
    });
  }, [categoryScopedCards, safeXp, statusFilter]);

  const toggleFlip = (card: ExamTipCard) => {
    if (safeXp < card.unlockXp) return;
    setFlippedIds((prev) => ({...prev, [card.id]: !prev[card.id]}));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
              Exam Strategy Deck
            </p>
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Civil Service Exam Tips
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            Unlock one strategy flashcard for every{' '}
            <span className="font-mono font-semibold tabular-nums text-navy">100 XP</span> you earn.
            Flip unlocked cards to compare the common exam trap against the winning strategy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onStartPractice}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
          >
            <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
            Earn XP in Practice
          </button>
        </div>
      </div>

      {/* Unlock Progress Panel */}
      <section
        aria-label="Tip card unlock progress"
        className="mt-8 rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-6"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-mono text-2xl font-semibold tabular-nums text-navy">
              {progress.unlockedCount} / {progress.totalCount}
            </p>
            <span className="text-sm font-medium text-ink-muted">cards unlocked</span>
            <span className="text-line-strong" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-sm font-semibold tabular-nums text-gold-text">
              <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {safeXp.toLocaleString()} XP
            </span>
          </div>

          <p className="text-xs font-medium text-ink-muted">
            {progress.allUnlocked ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-pass">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                All 24 tip cards unlocked
              </span>
            ) : (
              progress.nextCard && (
                <>
                  <span className="font-mono font-semibold tabular-nums text-navy">
                    {progress.xpRemainingToNext} XP
                  </span>{' '}
                  until Card {formatCardNumber(progress.nextCard.order)} ({progress.nextCard.category})
                </>
              )
            )}
          </p>
        </div>

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded bg-surface-muted">
          <div
            className={`h-full w-full origin-left rounded transition-transform duration-300 ${
              progress.allUnlocked ? 'bg-pass' : 'bg-gold'
            }`}
            style={{
              transform: `scaleX(${
                progress.allUnlocked
                  ? 1
                  : Math.max(0, Math.min(1, progress.progressToNextPct / 100))
              })`,
            }}
          />
        </div>

        {!progress.allUnlocked && progress.nextCard && (
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums text-ink-muted">
            <span>{Math.max(0, progress.nextCard.unlockXp - 100)} XP</span>
            <span>
              {progress.xpIntoCurrentTier} / 100 XP toward Card{' '}
              {formatCardNumber(progress.nextCard.order)}
            </span>
            <span>{progress.nextCard.unlockXp} XP</span>
          </div>
        )}
      </section>

      {/* Filter Toolbar */}
      <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter tips by category"
        >
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            aria-pressed={categoryFilter === 'all'}
            className={`min-h-[38px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              categoryFilter === 'all'
                ? 'border-action bg-action text-action-fg'
                : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
            }`}
          >
            All Categories
          </button>
          {TIP_CATEGORIES.map((category) => {
            const active = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategoryFilter(category)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-action bg-action text-action-fg'
                    : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
                }`}
              >
                {CATEGORY_SHORT_LABELS[category]}
              </button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Filter tips by lock status"
          className="grid w-full grid-cols-3 items-center gap-1 rounded-lg border border-line bg-surface-muted p-1 sm:inline-flex sm:w-auto"
        >
          {(
            [
              {id: 'all', label: `All (${statusCounts.all})`},
              {id: 'unlocked', label: `Unlocked (${statusCounts.unlocked})`},
              {id: 'locked', label: `Locked (${statusCounts.locked})`},
            ] as {id: LockStatusFilter; label: string}[]
          ).map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(tab.id)}
                className={`min-h-[36px] rounded-md px-2.5 py-1 text-center font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap sm:px-3 ${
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
      </div>

      {/* Flashcard Grid */}
      {visibleCards.length === 0 ? (
        <div className="mt-8 rounded-lg border border-line bg-surface p-10 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md bg-navy-soft text-navy">
            {statusFilter === 'unlocked' ? (
              <Lock className="h-5 w-5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-pass" aria-hidden="true" />
            )}
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-navy">
            {statusFilter === 'unlocked'
              ? progress.unlockedCount === 0
                ? 'No tip cards unlocked yet'
                : 'No unlocked cards in this category yet'
              : statusFilter === 'locked' && progress.allUnlocked
                ? 'Every tip card is unlocked'
                : 'No cards match these filters'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            {statusFilter === 'unlocked'
              ? progress.nextCard
                ? `Earn ${progress.xpRemainingToNext} more XP in Practice Mode or a Timed Mock Exam to unlock Card ${formatCardNumber(progress.nextCard.order)}.`
                : 'Continue practicing to unlock more strategy tips.'
              : statusFilter === 'locked' && progress.allUnlocked
                ? 'You have unlocked all 24 strategies across every Civil Service Exam subject.'
                : 'Try switching back to all categories or card statuses.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {statusFilter === 'unlocked' && (
              <>
                <button
                  type="button"
                  onClick={onStartPractice}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
                >
                  Start Practice
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('all');
                    setCategoryFilter('all');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
                >
                  View all cards
                </button>
              </>
            )}
            {statusFilter !== 'unlocked' && (
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setCategoryFilter('all');
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
              >
                Show all cards
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCards.map((card) => {
            const isUnlocked = safeXp >= card.unlockXp;
            const isNext = progress.nextCard?.id === card.id;

            if (!isUnlocked) {
              const remaining = Math.max(0, card.unlockXp - safeXp);
              const tierProgress = Math.max(0, Math.min(1, (safeXp - (card.unlockXp - 100)) / 100));

              return (
                <article
                  key={card.id}
                  aria-label={`Tip card ${card.order}, ${card.category}, locked, unlocks at ${card.unlockXp} XP`}
                  className={`flex min-h-[300px] flex-col justify-between rounded-lg border p-5 ${
                    isNext
                      ? 'border-gold/70 bg-surface'
                      : 'border-line bg-canvas/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                    <span className="font-mono font-semibold tabular-nums text-navy">
                      {formatCardNumber(card.order)}
                    </span>
                    <span className="truncate font-medium">{card.category}</span>
                  </div>

                  <div className="my-6 flex flex-col items-center text-center">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-md border ${
                        isNext
                          ? 'border-gold/50 bg-gold-soft text-gold-text'
                          : 'border-line bg-surface text-ink-muted'
                      }`}
                    >
                      <Lock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-navy">
                      {isNext ? 'Next Card to Unlock' : 'Locked Tip Card'}
                    </p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-ink-muted">
                      Unlocks at {card.unlockXp.toLocaleString()} XP
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="h-1.5 w-full overflow-hidden rounded bg-surface-muted">
                      <div
                        className={`h-full w-full origin-left rounded transition-transform duration-300 ${
                          isNext ? 'bg-gold' : 'bg-line-strong'
                        }`}
                        style={{transform: `scaleX(${tierProgress})`}}
                      />
                    </div>
                    <p className="text-center font-mono text-[11px] tabular-nums text-ink-muted">
                      {remaining.toLocaleString()} XP remaining
                    </p>
                  </div>
                </article>
              );
            }

            const isFlipped = Boolean(flippedIds[card.id]);

            return (
              <div key={card.id} className="tip-card-scene min-h-[300px]">
                <button
                  type="button"
                  onClick={() => toggleFlip(card)}
                  aria-pressed={isFlipped}
                  aria-label={`${formatCardNumber(card.order)} ${card.category} tip: ${card.title}. ${
                    isFlipped ? 'Showing winning strategy. Activate to flip back to common trap.' : 'Showing common trap. Activate to flip for winning strategy.'
                  }`}
                  className="group relative h-full min-h-[300px] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy rounded-lg"
                >
                  <div
                    className={`tip-card-inner relative h-full min-h-[300px] w-full ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    {/* Front Face: Common Trap */}
                    <div className="tip-card-face tip-card-front absolute inset-0 flex flex-col justify-between rounded-lg border border-line bg-surface p-5 transition-colors group-hover:border-line-strong">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-ink-muted">
                            <span className="font-mono font-semibold tabular-nums text-navy">
                              {formatCardNumber(card.order)}
                            </span>
                            <span className="mx-1.5 text-line-strong" aria-hidden="true">
                              ·
                            </span>
                            <span>{CATEGORY_SHORT_LABELS[card.category]}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-warn whitespace-nowrap">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            Common Trap
                          </span>
                        </div>

                        <h2 className="mt-4 font-display text-lg font-semibold leading-snug text-navy">
                          {card.title}
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-ink">
                          {card.trap}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-muted">
                        <span className="font-mono tabular-nums">
                          {card.unlockXp.toLocaleString()} XP
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-navy whitespace-nowrap">
                          <RotateCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Tap for strategy
                        </span>
                      </div>
                    </div>

                    {/* Back Face: Winning Strategy */}
                    <div className="tip-card-face tip-card-back absolute inset-0 flex flex-col justify-between rounded-lg border border-pass-line bg-surface p-5 transition-colors group-hover:border-pass">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-ink-muted">
                            <span className="font-mono font-semibold tabular-nums text-navy">
                              {formatCardNumber(card.order)}
                            </span>
                            <span className="mx-1.5 text-line-strong" aria-hidden="true">
                              ·
                            </span>
                            <span>{CATEGORY_SHORT_LABELS[card.category]}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-pass whitespace-nowrap">
                            <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            Strategy
                          </span>
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-ink">
                          {card.strategy}
                        </p>

                        <div className="mt-3 rounded-md border border-line bg-canvas p-3 text-xs leading-relaxed text-ink-muted">
                          <span className="font-semibold text-navy">Example: </span>
                          {card.example}
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-muted">
                        <span className="inline-flex items-center gap-1 font-medium text-pass whitespace-nowrap">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Unlocked
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-navy whitespace-nowrap">
                          <RotateCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Flip back
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Quiet Footer Action Strip */}
      <div className="mt-10 flex flex-col justify-between gap-4 rounded-lg border border-line bg-canvas p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-navy">Note on Timed Mock Exams</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            To keep mock simulations realistic and closed-book, the Tips page is locked automatically
            whenever a Timed Mock Exam is in progress.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenMockSetup}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-navy-soft whitespace-nowrap"
        >
          Configure Mock Exam
        </button>
      </div>
    </div>
  );
}
