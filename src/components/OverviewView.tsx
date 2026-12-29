import {useState} from 'react';
import {ArrowRight, BookOpen, CheckCircle2, Clock, Scale} from 'lucide-react';
import {
  getQuestionsForLevel,
  getSubjectsForLevel,
  getTopicsForSubject,
  LEVEL_DESCRIPTIONS,
  LEVEL_LABELS,
  OFFICIAL_LEVEL_SPECS,
  SAMPLE_QUESTIONS,
} from '../data/questions';
import {ExamAttempt, ExamLevel} from '../types';
import {formatPercent} from '../utils/scoring';

const HERO_IMAGE_SRC = '/src/assets/images/hero_civic_study_desk_1798482032455.jpg';

interface OverviewViewProps {
  level: ExamLevel;
  attempts: ExamAttempt[];
  onLevelChange: (level: ExamLevel) => void;
  onStartPractice: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onOpenMockSetup: () => void;
  onOpenHistory: () => void;
}

export function OverviewView({
  level,
  attempts,
  onLevelChange,
  onStartPractice,
  onOpenMockSetup,
  onOpenHistory,
}: OverviewViewProps) {
  const [imageError, setImageError] = useState(false);

  const eligibleQuestions = getQuestionsForLevel(level);
  const subjects = getSubjectsForLevel(level);
  const officialSpec = OFFICIAL_LEVEL_SPECS[level];

  const levelAttempts = attempts.filter((a) => a.level === level);
  const bestAttempt =
    levelAttempts.length > 0
      ? levelAttempts.reduce((best, cur) => (cur.percentage > best.percentage ? cur : best))
      : null;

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
              <div className="flex items-center justify-between max-w-md">
                <span className="text-xs font-semibold text-navy">Select Exam Level</span>
                <span className="text-xs font-mono tabular-nums text-ink-muted">
                  {eligibleQuestions.length} sample items ready
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Exam level selection"
                className="mt-2.5 grid max-w-md grid-cols-2 gap-1 rounded-lg border border-line bg-surface-muted p-1"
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

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartPractice(null)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-action px-5 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Start Practice Mode
            </button>

            <button
              type="button"
              onClick={onOpenMockSetup}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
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

      {/* Full-Width 4-Column Summary Strip */}
      <section
        aria-label="Reviewer summary"
        className="mt-10 grid grid-cols-2 divide-y divide-line rounded-lg border border-line bg-surface sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-ink-muted">Eligible Sample Items</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-navy">
            {eligibleQuestions.length}
            <span className="ml-1.5 text-sm font-normal text-ink-muted">
              / {SAMPLE_QUESTIONS.length} total
            </span>
          </p>
        </div>

        <div className="border-l border-line p-5 sm:border-l-0 sm:p-6">
          <p className="text-xs font-medium text-ink-muted">Passing Standard</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-navy">
            80.00%
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-ink-muted">Best {LEVEL_LABELS[level]} Score</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-navy">
            {bestAttempt ? formatPercent(bestAttempt.percentage) : '—'}
          </p>
        </div>

        <div className="border-l border-line p-5 sm:border-l-0 sm:p-6">
          <p className="text-xs font-medium text-ink-muted">Saved Attempts</p>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <p className="font-mono text-2xl font-semibold tabular-nums text-navy">
              {attempts.length}
            </p>
            {attempts.length > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-xs font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-navy whitespace-nowrap"
              >
                View history
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Study Modes Comparison */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold text-gold">01. Self-Paced Review</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">Practice Mode</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Drill all {eligibleQuestions.length} items or focus on one subject or topic with
              instant explanations.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <span className="text-xs text-ink-muted">Untimed · Instant explanations</span>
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
              Set your timer, answer without hints, and get a subject-by-subject 80.00% breakdown
              on submit.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <span className="text-xs text-ink-muted">Custom timer · Flag &amp; review</span>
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

      {/* Subject Coverage Table */}
      <section className="mt-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">
              Subject Coverage — {LEVEL_LABELS[level]}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Includes {officialSpec.exclusiveSubject}. Pick a subject or topic to practice.
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-ink-muted">
            {subjects.length} subjects · {eligibleQuestions.length} sample items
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
                      <p className="mt-1 text-xs font-mono tabular-nums text-ink-muted">
                        {count} {count === 1 ? 'sample question' : 'sample questions'}
                        <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                          ·
                        </span>
                        {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
                        {latestPct !== null && (
                          <>
                            <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                              ·
                            </span>
                            <span className={latestPct >= 80 ? 'text-pass' : 'text-fail'}>
                              {formatPercent(latestPct)} cumulative accuracy ({subjectCorrect}/
                              {subjectResponses.length})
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

                  {/* Topic Drill List */}
                  <div className="mt-4 border-t border-line/70 pt-3.5">
                    <div className="flex flex-wrap gap-2">
                      {topics.map(({topic, count: topicCount}) => {
                        const topicResponses = subjectResponses.filter((r) => r.topic === topic);
                        const topicCorrect = topicResponses.filter((r) => r.isCorrect).length;
                        const topicPct =
                          topicResponses.length > 0
                            ? (topicCorrect / topicResponses.length) * 100
                            : null;

                        return (
                          <button
                            key={`${subject}-${topic}`}
                            type="button"
                            onClick={() => onStartPractice(subject, topic)}
                            className="group inline-flex min-h-[36px] items-center gap-2 rounded-md border border-line bg-canvas px-3 py-1.5 text-left text-xs transition-colors hover:border-navy hover:bg-navy-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                          >
                            <span className="font-medium text-navy">{topic}</span>
                            <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                              {topicCount}
                            </span>
                            {topicPct !== null && (
                              <span
                                className={`font-mono text-[11px] font-medium tabular-nums ${
                                  topicPct >= 80 ? 'text-pass' : 'text-fail'
                                }`}
                              >
                                · {Math.round(topicPct)}%
                              </span>
                            )}
                            <ArrowRight
                              className="h-3 w-3 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-navy"
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>CSC rule: 80.00% passing grade, strictly no rounding (79.99% fails).</span>
        </p>
      </section>
    </div>
  );
}
