import {useEffect, useRef, useState} from 'react';
import {
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  RotateCcw,
  Scale,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import {
  getQuestionsForLevel,
  getSubjectsForLevel,
  getTopicsForSubject,
  LEVEL_LABELS,
  SAMPLE_QUESTIONS,
} from '../data/questions';
import {ExamAttempt, ExamLevel, GamificationState} from '../types';
import {getBlueprintTotal, getSubjectQuota} from '../utils/blueprint';
import {
  getDateKey,
  getTopicMastery,
  isMistakeDueToday,
} from '../utils/gamification';

import HERO_IMAGE_SRC from '../assets/images/hero_civic_study_desk_1798482032455.jpg';
import {stripFractionMarkup} from './QuestionText';

type ReviewModeTab = 'practice' | 'mock';

interface OverviewViewProps {
  level: ExamLevel;
  attempts: ExamAttempt[];
  gamification: GamificationState;
  onLevelChange: (level: ExamLevel) => void;
  onStartPractice: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onStartMistakeReview: (subjectFilter?: string | null, topicFilter?: string | null) => void;
  onOpenPracticeSetup: () => void;
  onOpenMockSetup: () => void;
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

const SUBJECT_DESCRIPTIONS: Record<string, string> = {
  'Verbal Ability':
    'Tests grammar, vocabulary, word usage, paragraph organization, and reading comprehension.',
  'Analytical Ability':
    'Measures word analogy, logical reasoning, and data interpretation from tables and charts.',
  'Clerical Ability':
    'Evaluates accuracy and speed in alphabetizing, filing, and clerical checking tasks.',
  'Numerical Ability':
    'Covers arithmetic operations, percentages, ratios, number series, and word problems.',
  'General Information':
    'Covers the Philippine Constitution, public ethics (R.A. 6713), peace and human rights, and environmental laws.',
};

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
  gamification,
  onLevelChange,
  onStartPractice,
  onStartMistakeReview,
  onOpenPracticeSetup,
  onOpenMockSetup,
}: OverviewViewProps) {
  const [imageError, setImageError] = useState(false);
  const [selectedMode, setSelectedMode] = useState<ReviewModeTab>('practice');
  const [openTopicsPopover, setOpenTopicsPopover] = useState<string | null>(null);
  const popoverContainerRef = useRef<HTMLDivElement | null>(null);
  const [mistakeToastOpen, setMistakeToastOpen] = useState(false);
  const [mistakeToastDismissed, setMistakeToastDismissed] = useState(false);
  const mistakeToastRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpenTopicsPopover(null);
    setMistakeToastOpen(false);
  }, [level]);

  useEffect(() => {
    if (!mistakeToastOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        mistakeToastRef.current &&
        !mistakeToastRef.current.contains(event.target as Node)
      ) {
        setMistakeToastOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMistakeToastOpen(false);
      }
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mistakeToastOpen]);

  useEffect(() => {
    if (!openTopicsPopover) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        popoverContainerRef.current &&
        !popoverContainerRef.current.contains(event.target as Node)
      ) {
        setOpenTopicsPopover(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenTopicsPopover(null);
      }
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openTopicsPopover]);

  const eligibleQuestions = getQuestionsForLevel(level);
  const blueprintTotal = getBlueprintTotal(level);

  const orderedSubjects = getSubjectsForLevel(level)
    .map(({subject}) => {
      const subjectQuota = getSubjectQuota(level, subject);
      const weightPct = Math.round((subjectQuota / Math.max(1, blueprintTotal)) * 100);
      const topics = getTopicsForSubject(level, subject)
        .map(({topic}) => topic)
        .sort((a, b) => a.localeCompare(b));
      return {
        subject,
        subjectQuota,
        weightPct,
        topics,
      };
    })
    .sort((a, b) => b.weightPct - a.weightPct || b.subjectQuota - a.subjectQuota);

  const eligibleIdSet = new Set(eligibleQuestions.map((q) => q.id));
  const todayKey = getDateKey();
  const levelMistakeIds = gamification.mistakeIds.filter((id) => eligibleIdSet.has(id));
  const levelMistakeCount = levelMistakeIds.length;
  const dueMistakeCount = levelMistakeIds.filter((id) =>
    isMistakeDueToday(gamification, id, todayKey),
  ).length;
  const scheduledMistakeCount = levelMistakeCount - dueMistakeCount;
  const totalMistakeCount = gamification.mistakeIds.length;
  const displayMistakeCount = levelMistakeCount > 0 ? levelMistakeCount : totalMistakeCount;
  const activeMistakeIds =
    levelMistakeCount > 0 ? levelMistakeIds : gamification.mistakeIds;

  const queuedMistakeItems = activeMistakeIds
    .map((id) => {
      const question = SAMPLE_QUESTIONS.find((q) => q.id === id);
      if (!question) return null;
      const isDue = isMistakeDueToday(gamification, id, todayKey);
      const preview = stripFractionMarkup(question.question)
        .replace(/\[PIE_CHART:[\s\S]*?\[\/PIE_CHART\]/g, '')
        .replace(/\|[^\n]*\|/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      return {
        id: question.id,
        subject: question.subject,
        topic: question.topic,
        preview: preview || question.topic,
        isDue,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => Number(b.isDue) - Number(a.isDue));

  const mistakeStatusLabel =
    levelMistakeCount > 0
      ? dueMistakeCount > 0 && scheduledMistakeCount > 0
        ? `${dueMistakeCount} ready · ${scheduledMistakeCount} tomorrow`
        : dueMistakeCount > 0
          ? `${dueMistakeCount} ready today`
          : `${scheduledMistakeCount} due tomorrow`
      : `${totalMistakeCount} from other level`;

  return (
    <div>
      {/* Floating Mistake Review Queue Toaster (Upper Right) */}
      {displayMistakeCount > 0 && !mistakeToastDismissed && (
        <div
          ref={mistakeToastRef}
          className="fixed top-20 right-4 z-30 flex w-[calc(100vw-2rem)] max-w-sm flex-col items-end sm:right-6"
        >
          <div className="animate-toast-in flex w-full items-center gap-1 rounded-xl border border-warn-line bg-surface/95 p-1.5 shadow-lg backdrop-blur-sm sm:w-auto sm:min-w-[270px]">
            <button
              type="button"
              aria-expanded={mistakeToastOpen}
              aria-haspopup="dialog"
              onClick={() => setMistakeToastOpen((prev) => !prev)}
              className="flex min-h-[44px] flex-1 items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-warn-soft/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-warn-soft text-warn ring-1 ring-warn-line">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-navy">
                  Mistake Review Queue
                </span>
                <span className="block truncate font-mono text-[11px] font-semibold tabular-nums text-warn">
                  {mistakeStatusLabel}
                </span>
              </span>
            </button>

            <button
              type="button"
              aria-label="Dismiss mistake review toaster"
              onClick={() => {
                setMistakeToastOpen(false);
                setMistakeToastDismissed(true);
              }}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {mistakeToastOpen && (
            <div
              role="dialog"
              aria-label="Queued mistakes"
              className="animate-panel-swap-in mt-2 flex max-h-[min(65vh,420px)] w-full flex-col overflow-hidden rounded-xl border border-line-strong bg-surface shadow-xl"
            >
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3">
                <div>
                  <h2 className="text-sm font-semibold text-navy">Queued Mistakes</h2>
                  <p className="text-[11px] text-ink-muted">
                    {queuedMistakeItems.length}{' '}
                    {queuedMistakeItems.length === 1 ? 'item' : 'items'} · click one to drill its
                    topic
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMistakeToastOpen(false)}
                  aria-label="Close mistakes list"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <ul className="flex-1 divide-y divide-line/70 overflow-y-auto">
                {queuedMistakeItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setMistakeToastOpen(false);
                        onStartMistakeReview(item.subject, item.topic);
                      }}
                      className="block w-full px-4 py-3 text-left transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] font-semibold text-navy">
                          {item.subject}
                          <span className="mx-1.5 font-normal text-line-strong" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-normal text-ink-muted">{item.topic}</span>
                        </span>
                        <span
                          className={`shrink-0 font-mono text-[10px] font-semibold whitespace-nowrap ${
                            item.isDue ? 'text-warn' : 'text-ink-muted'
                          }`}
                        >
                          {item.isDue ? 'Ready' : 'Tomorrow'}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-ink-muted">
                        {item.preview}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="shrink-0 border-t border-line bg-canvas/55 p-3">
                <button
                  type="button"
                  onClick={() => {
                    setMistakeToastOpen(false);
                    onStartMistakeReview(null, null);
                  }}
                  className="inline-flex min-h-[40px] w-full items-center justify-center rounded-lg bg-[#8C6A24] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#74561B] whitespace-nowrap dark:bg-gold-cta dark:text-gold-cta-fg dark:hover:bg-gold-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  Review All Mistakes
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Streamlined Editorial Hero Band */}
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

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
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
        {/* Review Modes Section (Toggle + Single Dynamic Card) */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-text">
                Review Modes
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl">
              Choose your study path.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
              Sharpen your knowledge with flexible review modes tailored to your goals.
            </p>
          </div>

          <div className="lg:col-span-7">
            {/* Review Mode Segmented Toggle */}
            <div
              role="tablist"
              aria-label="Review mode selection"
              className="mb-4 w-full rounded-lg border border-line bg-surface-muted p-1 sm:inline-block sm:w-auto"
            >
              <div className="relative grid grid-cols-2">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-md bg-action shadow-xs transition-transform duration-300 ease-out ${
                    selectedMode === 'mock' ? 'translate-x-full' : 'translate-x-0'
                  }`}
                />
                {(
                  [
                    {id: 'practice', label: 'Practice Mode'},
                    {id: 'mock', label: 'Timed Mock Exam'},
                  ] as {id: ReviewModeTab; label: string}[]
                ).map((tab) => {
                  const active = selectedMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedMode(tab.id)}
                      className={`relative z-10 min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                        active ? 'text-action-fg' : 'text-ink-muted hover:text-navy'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Single Dynamic Review Mode Card */}
            <article className="overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-7">
              <div
                key={selectedMode}
                className="animate-panel-swap-in flex flex-col justify-between"
              >
                {selectedMode === 'practice' ? (
                  <>
                    <div className="flex items-start justify-between gap-6">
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
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                          Answer questions at your own pace with instant explanations.
                        </p>
                      </div>
                      <PracticeModeIllustration />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
                      <span className="text-xs font-medium text-ink-muted">
                        Untimed · Instant explanations · customizable
                      </span>
                      <button
                        type="button"
                        onClick={onOpenPracticeSetup}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-action px-5 py-2 text-xs font-semibold text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                      >
                        Begin Practice
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-6">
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
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                          Practice under a custom timer. Scores and explanations appear when you
                          submit or time expires.
                        </p>
                      </div>
                      <MockExamIllustration />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
                      <span className="text-xs font-medium text-ink-muted">
                        Custom timer ·  No Instant explanations · {blueprintTotal} weighted items
                      </span>
                      <button
                        type="button"
                        onClick={onOpenMockSetup}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-action px-5 py-2 text-xs font-semibold text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                      >
                        Begin Mock Exam
                      </button>
                    </div>
                  </>
                )}
              </div>
            </article>
          </div>
        </section>

        {/* Weighted 2x2 Subject Coverage Section */}
        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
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

            <div
              role="tablist"
              aria-label="Subject coverage exam level"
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

          <div
            key={level}
            ref={popoverContainerRef}
            className="animate-panel-swap-in mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:gap-5"
          >
            {orderedSubjects.map(({subject, topics}) => {
              const visibleTopics = topics.slice(0, 3);
              const hiddenCount = Math.max(0, topics.length - 3);
              const isPopoverOpen = openTopicsPopover === subject;
              const description = SUBJECT_DESCRIPTIONS[subject];

              return (
                <article
                  key={subject}
                  className="relative flex h-full flex-col rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(20,42,67,0.03)] transition-colors hover:border-line-strong sm:p-6"
                >
                  {/* 1. Header Row */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EBF1F8] text-[#1E446D] dark:bg-navy-soft dark:text-navy">
                      <SubjectIcon subject={subject} />
                    </div>
                    <h3 className="truncate text-base font-semibold text-navy">{subject}</h3>
                  </div>

                  {/* 2. Description & Topic Chips */}
                  <div className="mt-4 mb-5 flex-1">
                    {description && (
                      <p className="text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                        {description}
                      </p>
                    )}

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {visibleTopics.map((topic) => {
                        const mastery = getTopicMastery(gamification, level, subject, topic);
                        const isMastered = mastery.status === 'mastered';

                        return (
                          <button
                            key={`${subject}-${topic}`}
                            type="button"
                            title={topic}
                            onClick={() => onStartPractice(subject, topic)}
                            className={`inline-flex max-w-full min-h-[28px] items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                              isMastered
                                ? 'border-pass-line bg-pass-soft/55 text-pass hover:border-pass'
                                : 'border-line bg-canvas text-ink hover:border-navy hover:bg-navy-soft/55 hover:text-navy'
                            }`}
                          >
                            {isMastered && (
                              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                            <span className="truncate">{topic}</span>
                          </button>
                        );
                      })}

                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          aria-expanded={isPopoverOpen}
                          aria-haspopup="dialog"
                          onClick={() =>
                            setOpenTopicsPopover((prev) => (prev === subject ? null : subject))
                          }
                          className="inline-flex min-h-[28px] items-center rounded-full border border-warn-line bg-warn-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-warn transition-colors hover:border-warn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                        >
                          +{hiddenCount} more
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Anchored Subtopics Popover */}
                  {isPopoverOpen && (
                    <div
                      role="dialog"
                      aria-label={`All ${subject} subtopics`}
                      className="absolute right-5 bottom-16 left-5 z-20 rounded-xl border border-line-strong bg-surface p-4 shadow-lg sm:right-6 sm:left-6"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
                        <div>
                          <p className="text-xs font-semibold text-navy">{subject}</p>
                          <p className="text-[11px] text-ink-muted">
                            All {topics.length} subtopics · select one to practice
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setOpenTopicsPopover(null)}
                          aria-label="Close subtopics list"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-col gap-1.5">
                        {topics.map((topic) => {
                          const mastery = getTopicMastery(gamification, level, subject, topic);
                          const isMastered = mastery.status === 'mastered';

                          return (
                            <button
                              key={`popover-${subject}-${topic}`}
                              type="button"
                              onClick={() => {
                                setOpenTopicsPopover(null);
                                onStartPractice(subject, topic);
                              }}
                              className={`flex min-h-[38px] w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                                isMastered
                                  ? 'border-pass-line bg-pass-soft/50 text-pass hover:border-pass'
                                  : 'border-line bg-canvas text-ink hover:border-navy hover:bg-navy-soft/50 hover:text-navy'
                              }`}
                            >
                              <span className="leading-snug">{topic}</span>
                              {isMastered && (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0 text-pass"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 4. Pinned Footer Row */}
                  <div className="mt-auto flex items-center justify-end gap-3 border-t border-line/70 pt-4">
                    <button
                      type="button"
                      onClick={() => onStartPractice(subject, null)}
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    >
                      Practice subject
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>
              CSC rule: 80.00% passing grade, strictly no rounding (79.99% fails).
            </span>
          </p>
        </section>

        {/* Closing Editorial CTA Banner */}
        <section className="relative mt-12 overflow-hidden rounded-2xl bg-[#142A43] px-6 py-8 text-white shadow-[0_6px_20px_rgba(20,42,67,0.12)] sm:px-10 sm:py-9 dark:border dark:border-line dark:bg-surface">
          <svg
            aria-hidden="true"
            viewBox="0 0 260 160"
            className="pointer-events-none absolute right-0 bottom-0 h-32 w-52 opacity-20 sm:h-40 sm:w-64"
            fill="none"
          >
            <path d="M20 160C90 128 158 76 260 12V160H20Z" fill="#E5BE5E" />
            <path d="M78 160C140 130 198 86 260 44" stroke="#E5BE5E" strokeWidth="2" />
          </svg>

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-5 md:items-center">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-cta sm:flex">
                <Trophy className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <span aria-hidden="true" className="hidden h-14 w-px bg-white/20 sm:block" />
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
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-lg bg-gold-cta px-6 py-2.5 text-sm font-semibold text-gold-cta-fg shadow-xs transition-colors hover:bg-gold-cta-hover whitespace-nowrap md:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-cta"
            >
              Start Exam Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
