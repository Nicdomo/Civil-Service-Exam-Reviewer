import {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import {
  formatLevelTag,
  getSubjectsForLevel,
  LEVEL_LABELS,
} from '../data/questions';
import {ActiveSession} from '../types';
import {choiceLetter, formatClock} from '../utils/scoring';
import {QuestionText} from './QuestionText';

interface QuizSessionViewProps {
  session: ActiveSession;
  onSelectAnswer: (questionId: string, choiceIndex: number) => void;
  onClearAnswer: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
  onJumpToIndex: (index: number) => void;
  onChangePracticeSubject: (subject: string | null) => void;
  onResetSession: () => void;
  onSubmitSession: () => void;
  onExitSession: () => void;
}

export function QuizSessionView({
  session,
  onSelectAnswer,
  onClearAnswer,
  onToggleFlag,
  onJumpToIndex,
  onChangePracticeSubject,
  onResetSession,
  onSubmitSession,
  onExitSession,
}: QuizSessionViewProps) {
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  const isPractice = session.mode === 'practice';
  const currentQuestion = session.questions[session.currentIndex];
  const subjects = getSubjectsForLevel(session.level);

  const answeredCount = session.questions.filter(
    (q) => typeof session.answers[q.id] === 'number',
  ).length;
  const unansweredCount = session.questions.length - answeredCount;
  const flaggedCount = session.flaggedIds.length;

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
    const handleKeyDown = (event: KeyboardEvent) => {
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
      } else if (key === 'arrowleft' && session.currentIndex > 0) {
        event.preventDefault();
        onJumpToIndex(session.currentIndex - 1);
      } else if (!isPractice && key === 'f') {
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
    currentQuestion,
    isPractice,
    onJumpToIndex,
    onSelectAnswer,
    onToggleFlag,
    session.answers,
    session.currentIndex,
    session.questions.length,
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
          <p className="text-xs font-semibold text-gold">
            {isPractice ? 'Practice Mode' : 'Timed Mock Exam'}
            <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-navy">{LEVEL_LABELS[session.level]} Level</span>
            {isPractice && session.subjectFilter && (
              <>
                <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-ink-muted">{session.subjectFilter}</span>
              </>
            )}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-ink-muted">
            Question {session.currentIndex + 1} of {session.questions.length}
            <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
              ·
            </span>
            {answeredCount} answered
            {!isPractice && flaggedCount > 0 && (
              <>
                <span className="mx-2 font-sans text-line-strong" aria-hidden="true">
                  ·
                </span>
                {flaggedCount} flagged
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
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
            onClick={() => (answeredCount > 0 ? setConfirmExit(true) : onExitSession())}
            className="inline-flex min-h-[40px] items-center rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy whitespace-nowrap"
          >
            Exit session
          </button>
        </div>
      </div>

      {/* Inline Exit Confirmation */}
      {confirmExit && (
        <div
          role="alert"
          className="mt-5 flex flex-col justify-between gap-3 rounded-lg border border-warn-line bg-warn-soft p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5 text-sm text-navy">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden="true" />
            <p>
              Leave this {isPractice ? 'practice session' : 'timed mock exam'}? Unsubmitted answers
              will not be saved to History.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmExit(false)}
              className="min-h-[38px] rounded-md border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-navy hover:bg-canvas"
            >
              Stay
            </button>
            <button
              type="button"
              onClick={onExitSession}
              className="min-h-[38px] rounded-md bg-action px-3.5 py-1.5 text-xs font-medium text-action-fg hover:bg-action-hover"
            >
              Leave without saving
            </button>
          </div>
        </div>
      )}

      {/* Practice Subject Filter Bar */}
      {isPractice && (
        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangePracticeSubject(null)}
            className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              session.subjectFilter === null
                ? 'border-action bg-action text-action-fg'
                : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
            }`}
          >
            All Subjects
          </button>
          {subjects.map(({subject}) => {
            const active = session.subjectFilter === subject;
            return (
              <button
                key={subject}
                type="button"
                onClick={() => onChangePracticeSubject(subject)}
                className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-action bg-action text-action-fg'
                    : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
                }`}
              >
                {subject}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Two-Column Exam Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Main Question Stage (~67%) */}
        <section className="rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-8">
          {/* Unboxed Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-ink-muted">
              <span className="font-semibold text-navy">{currentQuestion.subject}</span>
              <span className="mx-2 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span>{currentQuestion.topic}</span>
              <span className="mx-2 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span>{formatLevelTag(currentQuestion.level)}</span>
            </p>

            {!isPractice && (
              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                aria-pressed={isFlagged}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  isFlagged
                    ? 'border-gold bg-gold-soft text-navy'
                    : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
                }`}
              >
                <Flag
                  className={`h-3.5 w-3.5 ${isFlagged ? 'fill-gold text-gold' : ''}`}
                  aria-hidden="true"
                />
                {isFlagged ? 'Flagged' : 'Flag for review'}
              </button>
            )}
          </div>

          <div className="mt-5 max-w-[68ch] text-lg font-semibold leading-relaxed text-navy sm:text-xl">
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
              let stateLabel: string | null = null;
              let stateIcon = null;

              if (reveal) {
                if (isCorrectOption) {
                  buttonClasses = 'border-pass bg-pass-soft/70 text-navy';
                  letterClasses = 'border-pass bg-pass text-on-pass';
                  stateLabel = isSelected ? 'Your answer · Correct' : 'Correct answer';
                  stateIcon = (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-pass" aria-hidden="true" />
                  );
                } else if (isSelected && !isCorrectOption) {
                  buttonClasses = 'border-fail bg-fail-soft/70 text-navy';
                  letterClasses = 'border-fail bg-fail text-on-fail';
                  stateLabel = 'Your answer · Incorrect';
                  stateIcon = (
                    <XCircle className="h-4 w-4 shrink-0 text-fail" aria-hidden="true" />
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
                      {choice}
                    </span>
                  </div>

                  {stateLabel && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      {stateIcon}
                      <span
                        className={`hidden text-xs font-semibold sm:inline whitespace-nowrap ${
                          isCorrectOption ? 'text-pass' : 'text-fail'
                        }`}
                      >
                        {stateLabel}
                      </span>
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
              <div className="flex flex-wrap items-center justify-between gap-2">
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

                <button
                  type="button"
                  onClick={() => onClearAnswer(currentQuestion.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-navy"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Retry question
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink">
                <span className="font-semibold text-navy">Explanation: </span>
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Inline Unanswered Submit Confirmation */}
          {confirmSubmit && (
            <div
              role="alert"
              className="mt-7 flex flex-col justify-between gap-4 rounded-md border border-warn-line bg-warn-soft p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-2.5 text-sm text-navy">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden="true" />
                <p>
                  You still have{' '}
                  <span className="font-mono font-semibold tabular-nums">{unansweredCount}</span>{' '}
                  unanswered {unansweredCount === 1 ? 'question' : 'questions'}. Unanswered items
                  are graded as incorrect.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleJumpFirstUnanswered}
                  className="min-h-[38px] rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-navy hover:bg-canvas whitespace-nowrap"
                >
                  Review unanswered
                </button>
                <button
                  type="button"
                  onClick={onSubmitSession}
                  className="min-h-[38px] rounded-md bg-action px-3.5 py-1.5 text-xs font-medium text-action-fg hover:bg-action-hover whitespace-nowrap"
                >
                  Submit anyway
                </button>
              </div>
            </div>
          )}

          {/* Bottom Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            <button
              type="button"
              disabled={session.currentIndex === 0}
              onClick={() => onJumpToIndex(session.currentIndex - 1)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-line px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-line-strong hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>

            <div className="flex items-center gap-3">
              {session.currentIndex < session.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onJumpToIndex(session.currentIndex + 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-action px-5 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
                >
                  Next question
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-action px-5 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {isPractice ? 'Finish & View Score' : 'Submit Exam'}
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 hidden text-xs text-ink-muted sm:block">
            Keyboard shortcuts: A–D or 1–4 to answer · Arrow keys to navigate
            {!isPractice && ' · F to flag'}
          </p>
        </section>

        {/* Right Navigator Rail (~33%) */}
        <aside className="rounded-lg border border-line bg-surface p-5 sm:p-6 lg:col-span-4">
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
              className="h-full rounded-full bg-action transition-transform duration-200 origin-left"
              style={{transform: `scaleX(${progressRatio / 100})`}}
            />
          </div>

          {/* Index Grid */}
          <div className="mt-5 grid grid-cols-5 gap-2">
            {session.questions.map((q, idx) => {
              const current = idx === session.currentIndex;
              const qAnswer = session.answers[q.id];
              const qAnswered = typeof qAnswer === 'number';
              const qFlagged = session.flaggedIds.includes(q.id);
              const qCorrect = isPractice && qAnswered && qAnswer === q.correctIndex;
              const qIncorrect = isPractice && qAnswered && qAnswer !== q.correctIndex;

              let tileClass = 'border-line bg-canvas text-ink-muted hover:border-line-strong';
              let statusText = 'unanswered';

              if (qCorrect) {
                tileClass = 'border-pass-line bg-pass-soft text-pass';
                statusText = 'correct';
              } else if (qIncorrect) {
                tileClass = 'border-fail-line bg-fail-soft text-fail';
                statusText = 'incorrect';
              } else if (qAnswered) {
                tileClass = 'border-navy/30 bg-navy-soft text-navy';
                statusText = 'answered';
              }

              if (current) {
                tileClass += ' ring-2 ring-navy ring-offset-1';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onJumpToIndex(idx)}
                  aria-current={current ? 'step' : undefined}
                  aria-label={`Question ${idx + 1}, ${statusText}${qFlagged ? ', flagged' : ''}`}
                  className={`relative flex h-11 items-center justify-center rounded-md border font-mono text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${tileClass}`}
                >
                  {idx + 1}
                  {!isPractice && qFlagged && (
                    <Flag
                      aria-hidden="true"
                      className="absolute top-1 right-1 h-2.5 w-2.5 fill-gold text-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explicit Legend */}
          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4 text-xs text-ink-muted">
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
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-3 w-3 rounded-sm border border-navy/30 bg-navy-soft" />
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flag className="h-3 w-3 fill-gold text-gold" aria-hidden="true" />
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

          <div className="mt-5 flex flex-col gap-2.5 border-t border-line pt-4">
            <button
              type="button"
              onClick={handleRequestSubmit}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {isPractice ? 'Finish & View Score' : 'Submit Exam'}
            </button>

            {isPractice && (
              <button
                type="button"
                onClick={onResetSession}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset practice answers
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
