import {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Flame,
  PenLine,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  formatLevelTag,
  getSubjectsForLevel,
  getTopicsForSubject,
  LEVEL_LABELS,
} from '../data/questions';
import {ActiveSession} from '../types';
import {choiceLetter, formatClock} from '../utils/scoring';
import {QuestionText} from './QuestionText';
import {QuestionNavigator} from './QuestionNavigator';
import {ScratchPaper, ScratchStroke} from './ScratchPaper';

export interface XpFeedback {
  id: number;
  questionId: string;
  xp: number;
  isCorrect: boolean;
  combo: number;
  mistakeCleared: boolean;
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
  const [confirmExit, setConfirmExit] = useState(false);
  const [showScratchPaper, setShowScratchPaper] = useState(false);
  const [strokesByQuestion, setStrokesByQuestion] = useState<Record<string, ScratchStroke[]>>({});

  const isPractice = session.mode === 'practice';
  const currentQuestion = session.questions[session.currentIndex];
  const subjects = getSubjectsForLevel(session.level);
  const activeTopics = session.subjectFilter
    ? getTopicsForSubject(session.level, session.subjectFilter)
    : [];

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
    setShowScratchPaper(false);
    setStrokesByQuestion({});
  }, [session.startedAt]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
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
            {isPractice && session.subjectFilter && (
              <>
                <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-ink-muted">{session.subjectFilter}</span>
              </>
            )}
            {isPractice && session.topicFilter && (
              <>
                <span className="mx-2 font-normal text-line-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-ink-muted">{session.topicFilter}</span>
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
            onClick={() => setShowScratchPaper((prev) => !prev)}
            aria-pressed={showScratchPaper}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              showScratchPaper
                ? 'border-navy bg-navy-soft text-navy'
                : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
            }`}
          >
            <PenLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{showScratchPaper ? 'Back to question' : 'Scratch Paper'}</span>
            {!showScratchPaper && (strokesByQuestion[currentQuestion.id]?.length ?? 0) > 0 && (
              <span
                aria-label="Has scratch notes"
                className="h-1.5 w-1.5 rounded-full bg-gold"
              />
            )}
          </button>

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

      {/* Practice Subject & Topic Filter Bar */}
      {isPractice && !session.isMistakeReview && (
        <div className="mt-6 space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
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

          {activeTopics.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-line/70 pt-2.5">
              <span className="mr-1 text-xs font-medium text-ink-muted">Topics:</span>
              <button
                type="button"
                onClick={() => onChangePracticeTopic(null)}
                className={`min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  !session.topicFilter
                    ? 'border-navy/50 bg-navy-soft text-navy'
                    : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-navy'
                }`}
              >
                All topics
              </button>
              {activeTopics.map(({topic, count}) => {
                const active = session.topicFilter === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => onChangePracticeTopic(topic)}
                    className={`min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'border-navy/50 bg-navy-soft text-navy'
                        : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-navy'
                    }`}
                  >
                    {topic}
                    <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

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
                      {!lastXpFeedback.mistakeCleared && lastXpFeedback.combo >= 3 && (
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
              <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:shrink-0 sm:items-center">
                <button
                  type="button"
                  onClick={handleJumpFirstUnanswered}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-line-strong bg-surface px-2.5 py-2 text-center text-xs font-medium text-navy transition-colors hover:bg-canvas whitespace-nowrap sm:min-h-[38px] sm:w-auto sm:px-3.5 sm:py-1.5"
                >
                  Review unanswered
                </button>
                <button
                  type="button"
                  onClick={onSubmitSession}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-action px-2.5 py-2 text-center text-xs font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap sm:min-h-[38px] sm:w-auto sm:px-3.5 sm:py-1.5"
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
                  {/* <ArrowRight className="h-4 w-4" aria-hidden="true" /> */}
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
        )}

        {/* Right Navigator Rail (~33%) */}
        <QuestionNavigator
          session={session}
          answeredCount={answeredCount}
          unansweredCount={unansweredCount}
          flaggedCount={flaggedCount}
          progressRatio={progressRatio}
          onJumpToIndex={onJumpToIndex}
          onRequestSubmit={handleRequestSubmit}
          onResetSession={onResetSession}
        />
      </div>
    </div>
  );
}
