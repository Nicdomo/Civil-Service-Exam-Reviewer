import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flag,
  Flame,
  PenLine,
  RotateCcw,
  Send,
  Sparkles,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {LEVEL_LABELS} from '../data/questions';
import {ActiveSession} from '../types';
import {choiceLetter, formatClock} from '../utils/scoring';
import {ExplanationText, MathText, QuestionText} from './QuestionText';
import {QuestionNavigator} from './QuestionNavigator';
import {ScratchPaper, ScratchStroke} from './ScratchPaper';

export interface XpFeedback {
  id: number;
  questionId: string;
  xp: number;
  isCorrect: boolean;
  combo: number;
  mistakeCleared: boolean;
  mistakeScheduledForTomorrow?: boolean;
}

interface QuizSessionViewProps {
  session: ActiveSession;
  sessionCombo?: number;
  lastXpFeedback?: XpFeedback | null;
  onSelectAnswer: (questionId: string, choiceIndex: number) => void;
  onClearAnswer: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
  onJumpToIndex: (index: number) => void;
  onChangePracticeSubject: (subject: string | null) => void;
  onChangePracticeTopic: (topic: string | null) => void;
  onResetSession: () => void;
  onSubmitSession: () => void;
  onExitSession: () => void;
}

export function QuizSessionView({
  session,
  sessionCombo = 0,
  lastXpFeedback = null,
  onSelectAnswer,
  onClearAnswer,
  onToggleFlag,
  onJumpToIndex,
  onChangePracticeSubject,
  onChangePracticeTopic,
  onResetSession,
  onSubmitSession,
  onExitSession,
}: QuizSessionViewProps) {
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [showScratchPaper, setShowScratchPaper] = useState(false);
  const [strokesByQuestion, setStrokesByQuestion] = useState<Record<string, ScratchStroke[]>>({});
  const questionCardRef = useRef<HTMLElement | null>(null);

  const scrollToQuestionCard = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => {
      questionCardRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  }, []);

  const isPractice = session.mode === 'practice';
  const currentQuestion = session.questions[session.currentIndex];

  const answeredCount = session.questions.filter(
    (q) => typeof session.answers[q.id] === 'number',
  ).length;
  const unansweredCount = session.questions.length - answeredCount;

  const selectedIndex = currentQuestion ? session.answers[currentQuestion.id] : undefined;
  const isAnswered = typeof selectedIndex === 'number';
  const isCorrect = isAnswered && selectedIndex === currentQuestion?.correctIndex;
  const isFlagged = currentQuestion ? session.flaggedIds.includes(currentQuestion.id) : false;

  const remainingSeconds = session.remainingSeconds ?? 0;
  const isLowTime = !isPractice && remainingSeconds > 0 && remainingSeconds < 60;
  const progressRatio =
    session.questions.length > 0 ? (answeredCount / session.questions.length) * 100 : 0;

  useEffect(() => {
    setConfirmSubmit(false);
  }, [session.currentIndex, answeredCount]);

  useEffect(() => {
    setShowScratchPaper(false);
    setStrokesByQuestion({});
    setConfirmReset(false);
  }, [session.startedAt]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (confirmSubmit || confirmReset || confirmExit) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setConfirmSubmit(false);
          setConfirmReset(false);
          setConfirmExit(false);
        }
        return;
      }
      if (showScratchPaper) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (!currentQuestion) return;

      const key = event.key.toLowerCase();
      if (key === 'arrowright' && session.currentIndex < session.questions.length - 1) {
        event.preventDefault();
        onJumpToIndex(session.currentIndex + 1);
        scrollToQuestionCard();
      } else if (key === 'arrowleft' && session.currentIndex > 0) {
        event.preventDefault();
        onJumpToIndex(session.currentIndex - 1);
        scrollToQuestionCard();
      } else if (key === 'f') {
        event.preventDefault();
        onToggleFlag(currentQuestion.id);
      } else if (['a', 'b', 'c', 'd', '1', '2', '3', '4'].includes(key)) {
        const index =
          key === 'a' || key === '1'
            ? 0
            : key === 'b' || key === '2'
              ? 1
              : key === 'c' || key === '3'
                ? 2
                : 3;
        if (index < currentQuestion.choices.length) {
          if (isPractice && typeof session.answers[currentQuestion.id] === 'number') {
            return;
          }
          event.preventDefault();
          onSelectAnswer(currentQuestion.id, index);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    confirmExit,
    confirmReset,
    confirmSubmit,
    currentQuestion,
    isPractice,
    onJumpToIndex,
    onSelectAnswer,
    onToggleFlag,
    scrollToQuestionCard,
    session.answers,
    session.currentIndex,
    session.questions.length,
    showScratchPaper,
  ]);

  if (!currentQuestion) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl font-semibold text-navy">No questions found</h1>
        <p className="mt-2 text-sm text-ink-muted">
          No sample questions matched this filter. Switch to all subjects to continue reviewing.
        </p>
        <button
          type="button"
          onClick={() => onChangePracticeSubject(null)}
          className="mt-6 rounded-md bg-action px-5 py-2.5 text-sm font-medium text-action-fg hover:bg-action-hover"
        >
          Show all subjects
        </button>
      </div>
    );
  }

  const handleRequestSubmit = () => {
    if (unansweredCount > 0) {
      setConfirmSubmit(true);
      return;
    }
    onSubmitSession();
  };

  const handleJumpFirstUnanswered = () => {
    const idx = session.questions.findIndex((q) => typeof session.answers[q.id] !== 'number');
    if (idx !== -1) {
      onJumpToIndex(idx);
      setConfirmSubmit(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Top Session Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold text-gold-text">
            {session.isMistakeReview
              ? 'Mistake Review'
              : isPractice
                ? 'Practice Mode'
                : 'Timed Mock Exam'}
            <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-navy">{LEVEL_LABELS[session.level]} Level</span>
            {isPractice && (
              <>
                <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-ink-muted">{currentQuestion.subject}</span>
                <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-ink-muted">{currentQuestion.topic}</span>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isPractice && sessionCombo >= 2 && (
            <div
              aria-live="polite"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-warn-line bg-warn-soft px-3 py-1 font-mono text-xs font-bold tabular-nums text-warn"
            >
              <Flame className="h-3.5 w-3.5 animate-flame-bounce shrink-0" aria-hidden="true" />
              <span>{sessionCombo} in a row</span>
            </div>
          )}

          {!isPractice && (
            <div
              aria-live="polite"
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'border-warn-line bg-warn-soft text-warn'
                  : 'border-line bg-surface text-navy'
              }`}
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formatClock(remainingSeconds)}</span>
              {isLowTime && <span className="font-sans text-xs font-medium">Low time</span>}
            </div>
          )}

          <button
            type="button"
            onClick={() => setConfirmExit(true)}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Exit session
          </button>
        </div>
      </div>

      {/* Main Two-Column Exam Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Main Question Stage or Scratch Paper (~67%) */}
        {showScratchPaper ? (
          <ScratchPaper
            question={currentQuestion}
            strokes={strokesByQuestion[currentQuestion.id] ?? []}
            onChangeStrokes={(next) =>
              setStrokesByQuestion((prev) => ({
                ...prev,
                [currentQuestion.id]: next,
              }))
            }
            onBackToQuestion={() => setShowScratchPaper(false)}
          />
        ) : (
        <section
          ref={questionCardRef}
          className="scroll-mt-24 rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-8 lg:col-span-8"
        >
          {/* Metadata Row & Card Tools */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs font-medium tabular-nums text-ink-muted">
              Question {session.currentIndex + 1} of {session.questions.length}
            </p>

            <p className="hidden items-center text-[11px] font-medium text-ink-muted xl:inline-flex whitespace-nowrap">
              <span>Shortcuts:</span>
              <span className="ml-1.5 font-mono font-semibold text-navy">[1–4]</span>
              <span className="ml-1">select</span>
              <span className="mx-1.5 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-mono font-semibold text-navy">[F]</span>
              <span className="ml-1">flag</span>
              <span className="mx-1.5 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-mono font-semibold text-navy">[← / →]</span>
              <span className="ml-1">navigate</span>
            </p>
          </div>

          <div className="mt-5 max-w-[68ch] text-sm font-medium leading-snug text-ink sm:text-[15px]">
            <QuestionText text={currentQuestion.question} />
          </div>

          {/* Choices */}
          <div className="mt-7 space-y-3" role="radiogroup" aria-label="Answer choices">
            {currentQuestion.choices.map((choice, index) => {
              const isSelected = selectedIndex === index;
              const isCorrectOption = index === currentQuestion.correctIndex;
              const reveal = isPractice && isAnswered;

              let buttonClasses =
                'border-line bg-surface text-ink hover:border-navy/60 hover:bg-canvas';
              let letterClasses = 'border-line-strong bg-canvas text-navy';
              let stateAriaLabel: string | null = null;
              let stateIcon = null;

              if (reveal) {
                if (isCorrectOption) {
                  buttonClasses = 'border-pass bg-pass-soft/70 text-navy';
                  letterClasses = 'border-pass bg-pass text-on-pass';
                  stateAriaLabel = isSelected ? 'Your answer, correct' : 'Correct answer';
                  stateIcon = (
                    <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-pass" aria-hidden="true" />
                  );
                } else if (isSelected && !isCorrectOption) {
                  buttonClasses = 'border-fail bg-fail-soft/70 text-navy';
                  letterClasses = 'border-fail bg-fail text-on-fail';
                  stateAriaLabel = 'Your answer, incorrect';
                  stateIcon = (
                    <XCircle className="h-[18px] w-[18px] shrink-0 text-fail" aria-hidden="true" />
                  );
                } else {
                  buttonClasses = 'border-line/70 bg-surface text-ink-muted opacity-75';
                  letterClasses = 'border-line bg-surface-muted text-ink-muted';
                }
              } else if (isSelected) {
                buttonClasses = 'border-action bg-navy-soft/80 text-navy';
                letterClasses = 'border-action bg-action text-action-fg';
              }

              return (
                <button
                  key={`${currentQuestion.id}-choice-${index}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={reveal}
                  onClick={() => onSelectAnswer(currentQuestion.id, index)}
                  className={`flex min-h-[54px] w-full items-center justify-between gap-4 rounded-md border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-default ${buttonClasses}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border font-mono text-xs font-semibold transition-colors ${letterClasses}`}
                    >
                      {choiceLetter(index)}
                    </span>
                    <span className="text-sm font-medium leading-snug sm:text-[15px]">
                      <MathText text={choice} />
                    </span>
                  </div>

                  {stateIcon && (
                    <div className="flex shrink-0 items-center">
                      {stateIcon}
                      <span className="sr-only">{stateAriaLabel}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation Panel (Practice Mode only) */}
          {isPractice && isAnswered && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-7 rounded-md border p-5 ${
                isCorrect
                  ? 'border-pass-line bg-pass-soft/50'
                  : 'border-fail-line bg-fail-soft/50'
              }`}
            >
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-pass" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-fail" aria-hidden="true" />
                    )}
                    <p className={`text-sm font-semibold ${isCorrect ? 'text-pass' : 'text-fail'}`}>
                      {isCorrect
                        ? 'Correct answer'
                        : `Incorrect — correct answer is ${choiceLetter(currentQuestion.correctIndex)}`}
                    </p>
                  </div>

                  {lastXpFeedback && lastXpFeedback.questionId === currentQuestion.id && (
                    <div className="relative inline-flex items-center gap-2">
                      <span
                        key={lastXpFeedback.id}
                        className={`animate-xp-float inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums ${
                          lastXpFeedback.isCorrect ? 'text-pass' : 'text-gold'
                        }`}
                      >
                        <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                        +{lastXpFeedback.xp} XP
                      </span>
                      {lastXpFeedback.mistakeCleared && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-pass">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Mistake cleared
                        </span>
                      )}
                      {!lastXpFeedback.mistakeCleared && lastXpFeedback.mistakeScheduledForTomorrow && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-warn">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Queued for tomorrow
                        </span>
                      )}
                      {!lastXpFeedback.mistakeCleared &&
                        !lastXpFeedback.mistakeScheduledForTomorrow &&
                        lastXpFeedback.combo >= 3 && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums text-warn">
                            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                            {lastXpFeedback.combo}× combo
                          </span>
                        )}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onClearAnswer(currentQuestion.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-navy"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Retry question
                </button>
              </div>

              <ExplanationText text={currentQuestion.explanation} className="mt-3" />
            </div>
          )}

          {/* Bottom Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 sm:flex-nowrap">
            <button
              type="button"
              disabled={session.currentIndex === 0}
              onClick={() => {
                onJumpToIndex(session.currentIndex - 1);
                scrollToQuestionCard();
              }}
              className="order-1 inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-line-strong hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap sm:order-none sm:min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="order-3 flex w-full items-center justify-center gap-2 sm:order-none sm:w-auto sm:shrink-0">
              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                aria-pressed={isFlagged}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap sm:min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                  isFlagged
                    ? 'border-warn-line bg-warn-soft text-warn'
                    : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
                }`}
              >
                <Flag
                  className={`h-3.5 w-3.5 shrink-0 ${isFlagged ? 'fill-warn text-warn' : ''}`}
                  aria-hidden="true"
                />
                <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowScratchPaper(true)}
                aria-pressed={false}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy whitespace-nowrap sm:min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <PenLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Scratch Paper</span>
                {(strokesByQuestion[currentQuestion.id]?.length ?? 0) > 0 && (
                  <span
                    aria-label="Has scratch notes"
                    className="h-1.5 w-1.5 rounded-full bg-gold"
                  />
                )}
              </button>
            </div>

            <div className="order-2 flex items-center gap-3 shrink-0 sm:order-none">
              {session.currentIndex < session.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    onJumpToIndex(session.currentIndex + 1);
                    scrollToQuestionCard();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-action px-5 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <span>Next question</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-action px-5 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isPractice ? 'Finish Exam' : 'Submit Exam'}</span>
                </button>
              )}
            </div>
          </div>
        </section>
        )}

        {/* Right Navigator Rail (~33%) */}
        <QuestionNavigator
          session={session}
          progressRatio={progressRatio}
          onJumpToIndex={onJumpToIndex}
          onRequestSubmit={handleRequestSubmit}
          onRequestReset={() => setConfirmReset(true)}
        />
      </div>

      {/* Finish Exam Confirmation Modal */}
      {confirmSubmit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="finish-exam-dialog-title"
          onClick={() => setConfirmSubmit(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="finish-exam-dialog-title"
                  className="font-display text-xl font-semibold leading-snug text-navy"
                >
                  Unanswered questions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  You still have{' '}
                  <span className="font-mono font-semibold tabular-nums text-navy">
                    {unansweredCount}
                  </span>{' '}
                  unanswered {unansweredCount === 1 ? 'question' : 'questions'}. These will be
                  graded as incorrect.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleJumpFirstUnanswered}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
              >
                Review unanswered
              </button>
              <button
                type="button"
                onClick={onSubmitSession}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-action px-4 py-2 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
              >
                {isPractice ? 'Finish Exam' : 'Submit Exam'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Practice Answers Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-practice-dialog-title"
          onClick={() => setConfirmReset(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="reset-practice-dialog-title"
                  className="font-display text-xl font-semibold leading-snug text-navy"
                >
                  Reset practice answers?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  This will clear all your answers and flagged questions for this practice
                  session and start you back at Question 1.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetSession();
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-fail px-4 py-2 text-xs font-medium text-on-fail transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                Reset answers
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Session Confirmation Modal */}
      {confirmExit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-session-dialog-title"
          onClick={() => setConfirmExit(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="exit-session-dialog-title"
                  className="font-display text-xl font-semibold leading-snug text-navy"
                >
                  Exit {isPractice ? 'practice session' : 'mock exam'}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {answeredCount > 0
                    ? `Unsubmitted answers in this ${isPractice ? 'practice session' : 'timed mock exam'} will not be saved to History.`
                    : `Are you sure you want to leave this ${isPractice ? 'practice session' : 'timed mock exam'}?`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExit(false);
                  onExitSession();
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-action px-4 py-2 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
              >
                {answeredCount > 0 ? 'Leave without saving' : 'Exit session'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
