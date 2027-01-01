import {
  ActiveSession,
  AttemptQuestionSnapshot,
  ExamAttempt,
  SubjectBreakdown,
} from '../types';
import {SUBJECT_ORDER} from '../data/questions';

/**
 * Official CSC passing mark is a strict, non-rounded 80.00%.
 */
export const PASSING_THRESHOLD = 0.8;
export const PASSING_PERCENT = 80;

export function buildExamAttempt(
  session: ActiveSession,
  timedOut: boolean,
): ExamAttempt {
  const responses: AttemptQuestionSnapshot[] = session.questions.map((q) => {
    const selected = session.answers[q.id];
    const selectedIndex = typeof selected === 'number' ? selected : null;
    return {
      questionId: q.id,
      level: q.level,
      subject: q.subject,
      topic: q.topic,
      question: q.question,
      choices: [...q.choices],
      correctIndex: q.correctIndex,
      selectedIndex,
      explanation: q.explanation,
      isCorrect: selectedIndex === q.correctIndex,
    };
  });

  const totalQuestions = responses.length;
  const correctCount = responses.filter((r) => r.isCorrect).length;
  const answeredCount = responses.filter((r) => r.selectedIndex !== null).length;
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const percentage = ratio * 100;
  const passed = totalQuestions > 0 && ratio >= PASSING_THRESHOLD;

  const subjectMap = new Map<string, {correct: number; total: number}>();
  for (const r of responses) {
    const existing = subjectMap.get(r.subject) ?? {correct: 0, total: 0};
    existing.total += 1;
    if (r.isCorrect) existing.correct += 1;
    subjectMap.set(r.subject, existing);
  }

  const subjectBreakdowns: SubjectBreakdown[] = Array.from(subjectMap.entries())
    .sort((a, b) => {
      const idxA = SUBJECT_ORDER.indexOf(a[0]);
      const idxB = SUBJECT_ORDER.indexOf(b[0]);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    })
    .map(([subject, stats]) => {
      const subjectRatio = stats.total > 0 ? stats.correct / stats.total : 0;
      return {
        subject,
        correct: stats.correct,
        total: stats.total,
        percentage: subjectRatio * 100,
        passed: stats.total > 0 && subjectRatio >= PASSING_THRESHOLD,
      };
    });

  const rawElapsed = Math.max(0, Math.round((Date.now() - session.startedAt) / 1000));
  const elapsedSeconds =
    session.configuredDurationSeconds !== null
      ? Math.min(rawElapsed, session.configuredDurationSeconds)
      : rawElapsed;

  return {
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    completedAt: new Date().toISOString(),
    mode: session.mode,
    level: session.level,
    subjectFilter: session.subjectFilter,
    topicFilter: session.topicFilter ?? null,
    customPractice: session.customPractice ?? null,
    isMistakeReview: Boolean(session.isMistakeReview),
    totalQuestions,
    correctCount,
    answeredCount,
    percentage,
    passed,
    elapsedSeconds,
    configuredDurationSeconds: session.configuredDurationSeconds,
    timedOut,
    subjectBreakdowns,
    responses,
  };
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hours > 0 ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
}

export function formatDurationLabel(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  if (minutes === 0) return `${seconds}s`;
  if (seconds === 0) return `${minutes}m`;
  return `${minutes}m ${seconds}s`;
}

export function formatAttemptDate(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('en-PH', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}

export function choiceLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
