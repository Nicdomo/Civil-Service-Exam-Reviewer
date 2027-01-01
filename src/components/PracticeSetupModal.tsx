import {useEffect, useMemo, useState} from 'react';
import {Check, Plus, Target, Trash2, X} from 'lucide-react';
import {
  getSubjectsForLevel,
  getTopicsForSubject,
  LEVEL_LABELS,
} from '../data/questions';
import {
  CustomPracticeConfig,
  ExamAttempt,
  ExamLevel,
  GamificationState,
} from '../types';
import {computeExamReadiness} from '../utils/gamification';

interface PracticeSetupModalProps {
  initialLevel: ExamLevel;
  gamification: GamificationState;
  attempts: ExamAttempt[];
  onClose: () => void;
  onStart: (level: ExamLevel, config: CustomPracticeConfig) => void;
}

const QUESTION_COUNT_OPTIONS: Array<{label: string; value: number | null}> = [
  {label: '10', value: 10},
  {label: '25', value: 25},
  {label: '50', value: 50},
  {label: 'All', value: null},
];

function buildAllSelections(level: ExamLevel): {
  subjects: string[];
  topicsBySubject: Record<string, string[]>;
  totalItems: number;
} {
  const subjectEntries = getSubjectsForLevel(level);
  const subjects: string[] = [];
  const topicsBySubject: Record<string, string[]> = {};
  let totalItems = 0;

  for (const {subject, count} of subjectEntries) {
    subjects.push(subject);
    topicsBySubject[subject] = getTopicsForSubject(level, subject)
      .map(({topic}) => topic)
      .sort((a, b) => a.localeCompare(b));
    totalItems += count;
  }

  return {subjects, topicsBySubject, totalItems};
}

export function PracticeSetupModal({
  initialLevel,
  gamification,
  attempts,
  onClose,
  onStart,
}: PracticeSetupModalProps) {
  const [selectedLevel, setSelectedLevel] = useState<ExamLevel>(initialLevel);
  const [addedSubjects, setAddedSubjects] = useState<string[]>(
    () => buildAllSelections(initialLevel).subjects,
  );
  const [selectedTopicsBySubject, setSelectedTopicsBySubject] = useState<Record<string, string[]>>(
    () => buildAllSelections(initialLevel).topicsBySubject,
  );
  const [questionLimit, setQuestionLimit] = useState<number | null>(() => {
    const {totalItems} = buildAllSelections(initialLevel);
    return totalItems >= 25 ? 25 : null;
  });
  const [showAddPicker, setShowAddPicker] = useState(false);
  const [weakNotice, setWeakNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const allSubjectsData = useMemo(() => {
    return getSubjectsForLevel(selectedLevel).map(({subject}) => {
      const topics = getTopicsForSubject(selectedLevel, subject)
        .map(({topic, count}) => ({topic, count}))
        .sort((a, b) => a.topic.localeCompare(b.topic));
      return {subject, topics};
    });
  }, [selectedLevel]);

  const readiness = useMemo(
    () => computeExamReadiness(selectedLevel, gamification, attempts),
    [selectedLevel, gamification, attempts],
  );

  const topicStatusLookup = useMemo(() => {
    const map = new Map<string, {isWeak: boolean; label: string | null}>();
    for (const subjectInfo of readiness.subjects) {
      for (const topicInfo of subjectInfo.topics) {
        const key = `${subjectInfo.subject}::${topicInfo.topic}`;
        const hasMistakes = topicInfo.mistakeCount > 0;
        const isNeedsWork = topicInfo.status === 'needs-work';
        const isWeak = hasMistakes || isNeedsWork;
        let label: string | null = null;
        if (hasMistakes) {
          label = `${topicInfo.mistakeCount} ${topicInfo.mistakeCount === 1 ? 'mistake' : 'mistakes'}`;
        } else if (isNeedsWork) {
          label = 'Below 80%';
        }
        map.set(key, {isWeak, label});
      }
    }
    return map;
  }, [readiness]);

  const unaddedSubjects = useMemo(
    () => allSubjectsData.filter((entry) => !addedSubjects.includes(entry.subject)),
    [allSubjectsData, addedSubjects],
  );

  const matchingCount = useMemo(() => {
    let total = 0;
    for (const subjectEntry of allSubjectsData) {
      if (!addedSubjects.includes(subjectEntry.subject)) continue;
      const chosen = new Set(selectedTopicsBySubject[subjectEntry.subject] ?? []);
      for (const topicEntry of subjectEntry.topics) {
        if (chosen.has(topicEntry.topic)) {
          total += topicEntry.count;
        }
      }
    }
    return total;
  }, [allSubjectsData, addedSubjects, selectedTopicsBySubject]);

  const effectiveLimit =
    questionLimit !== null && questionLimit > matchingCount ? null : questionLimit;
  const effectiveCount =
    effectiveLimit === null ? matchingCount : Math.min(effectiveLimit, matchingCount);

  const handleLevelChange = (nextLevel: ExamLevel) => {
    if (nextLevel === selectedLevel) return;
    const defaults = buildAllSelections(nextLevel);
    setSelectedLevel(nextLevel);
    setAddedSubjects(defaults.subjects);
    setSelectedTopicsBySubject(defaults.topicsBySubject);
    setQuestionLimit(defaults.totalItems >= 25 ? 25 : null);
    setShowAddPicker(false);
    setWeakNotice(null);
  };

  const handleAddSubject = (subject: string) => {
    const entry = allSubjectsData.find((item) => item.subject === subject);
    if (!entry) return;
    setAddedSubjects((prev) => (prev.includes(subject) ? prev : [...prev, subject]));
    setSelectedTopicsBySubject((prev) => ({
      ...prev,
      [subject]: entry.topics.map((t) => t.topic),
    }));
    setShowAddPicker(false);
    setWeakNotice(null);
  };

  const handleRemoveSubject = (subject: string) => {
    setAddedSubjects((prev) => prev.filter((item) => item !== subject));
    setSelectedTopicsBySubject((prev) => {
      const next = {...prev};
      delete next[subject];
      return next;
    });
    setWeakNotice(null);
  };

  const handleToggleTopic = (subject: string, topic: string) => {
    setSelectedTopicsBySubject((prev) => {
      const current = prev[subject] ?? [];
      const exists = current.includes(topic);
      return {
        ...prev,
        [subject]: exists ? current.filter((item) => item !== topic) : [...current, topic],
      };
    });
    setWeakNotice(null);
  };

  const handleToggleAllTopicsForSubject = (subject: string) => {
    const entry = allSubjectsData.find((item) => item.subject === subject);
    if (!entry) return;
    const current = selectedTopicsBySubject[subject] ?? [];
    const selectAll = current.length < entry.topics.length;
    setSelectedTopicsBySubject((prev) => ({
      ...prev,
      [subject]: selectAll ? entry.topics.map((t) => t.topic) : [],
    }));
    setWeakNotice(null);
  };

  const handleSelectWeakTopics = () => {
    const nextSubjects: string[] = [];
    const nextTopics: Record<string, string[]> = {};
    let weakTopicTotal = 0;

    for (const subjectEntry of allSubjectsData) {
      const weakTopics = subjectEntry.topics
        .filter((t) => topicStatusLookup.get(`${subjectEntry.subject}::${t.topic}`)?.isWeak)
        .map((t) => t.topic);
      if (weakTopics.length > 0) {
        nextSubjects.push(subjectEntry.subject);
        nextTopics[subjectEntry.subject] = weakTopics;
        weakTopicTotal += weakTopics.length;
      }
    }

    if (weakTopicTotal === 0) {
      setWeakNotice('No weak topics yet — try a practice set first to build your diagnostics.');
      return;
    }

    setAddedSubjects(nextSubjects);
    setSelectedTopicsBySubject(nextTopics);
    setShowAddPicker(false);
    setWeakNotice(
      `Selected ${weakTopicTotal} weak ${weakTopicTotal === 1 ? 'topic' : 'topics'} across ${nextSubjects.length} ${nextSubjects.length === 1 ? 'subject' : 'subjects'}.`,
    );
  };

  const handleStart = () => {
    if (effectiveCount === 0) return;
    const cleanSelections: Record<string, string[]> = {};
    for (const subject of addedSubjects) {
      const topics = selectedTopicsBySubject[subject] ?? [];
      if (topics.length > 0) {
        cleanSelections[subject] = topics;
      }
    }
    onStart(selectedLevel, {
      selections: cleanSelections,
      questionLimit: effectiveLimit,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-setup-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Pinned Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2
              id="practice-setup-title"
              className="font-display text-2xl font-semibold leading-tight text-navy"
            >
              Practice Setup
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Choose your exam level, subjects, topics, and session length.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close practice setup"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Exam Level Toggle */}
          <div>
            <p className="text-xs font-semibold text-navy">Exam Level</p>
            <div
              role="radiogroup"
              aria-label="Practice exam level"
              className="mt-2.5 grid grid-cols-2 gap-1 rounded-lg border border-line bg-surface-muted p-1"
            >
              {(['pro', 'subpro'] as ExamLevel[]).map((item) => {
                const active = selectedLevel === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleLevelChange(item)}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm ${
                      active
                        ? 'bg-action text-action-fg shadow-xs'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    {LEVEL_LABELS[item]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subjects & Topics */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-navy">Subjects &amp; Topics</p>
              <button
                type="button"
                onClick={handleSelectWeakTopics}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <Target className="h-3.5 w-3.5 shrink-0 text-gold-text" aria-hidden="true" />
                <span>Select weak topics</span>
              </button>
            </div>

            {weakNotice && (
              <p className="mt-2.5 text-xs font-medium text-ink-muted" role="status">
                {weakNotice}
              </p>
            )}

            <div className="mt-3 space-y-3">
              {addedSubjects.length === 0 ? (
                <div className="rounded-lg border border-dashed border-line-strong bg-canvas/50 px-4 py-6 text-center">
                  <p className="text-xs font-medium text-ink-muted sm:text-sm">
                    No subjects selected yet. Use <span className="font-semibold text-navy">Add subject</span> or{' '}
                    <span className="font-semibold text-navy">Select weak topics</span> to begin.
                  </p>
                </div>
              ) : (
                addedSubjects.map((subject) => {
                  const entry = allSubjectsData.find((item) => item.subject === subject);
                  if (!entry) return null;
                  const chosenList = selectedTopicsBySubject[subject] ?? [];
                  const chosenSet = new Set(chosenList);
                  const allChecked = chosenList.length === entry.topics.length;

                  return (
                    <div
                      key={`${selectedLevel}-${subject}`}
                      className="rounded-lg border border-line bg-canvas/45 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/70 pb-3">
                        <div className="flex min-w-0 items-baseline gap-2">
                          <h3 className="truncate text-sm font-semibold text-navy">{subject}</h3>
                          <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                            {chosenList.length}/{entry.topics.length} topics
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleToggleAllTopicsForSubject(subject)}
                            className="text-xs font-medium text-navy underline decoration-line-strong underline-offset-4 transition-colors hover:text-gold-text hover:decoration-gold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                          >
                            {allChecked ? 'Clear topics' : 'Select all'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveSubject(subject)}
                            aria-label={`Remove ${subject}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-fail-soft/70 hover:text-fail focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {entry.topics.map(({topic, count}) => {
                          const checked = chosenSet.has(topic);
                          const statusInfo = topicStatusLookup.get(`${subject}::${topic}`);
                          return (
                            <label
                              key={`${subject}-${topic}`}
                              className={`flex min-h-[40px] cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2 transition-colors ${
                                checked
                                  ? 'bg-surface text-navy'
                                  : 'text-ink-muted hover:bg-surface/70 hover:text-ink'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => handleToggleTopic(subject, topic)}
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                  checked
                                    ? 'border-action bg-action text-action-fg'
                                    : 'border-line-strong bg-surface'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-xs font-medium leading-snug">
                                  {topic}
                                </span>
                                <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 font-mono text-[10px] tabular-nums text-ink-muted">
                                  <span>{count} items</span>
                                  {statusInfo?.label && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-sans font-medium text-warn">
                                        {statusInfo.label}
                                      </span>
                                    </>
                                  )}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Add Subject Button & Inline Picker */}
            {unaddedSubjects.length > 0 && (
              <div className="mt-3">
                <button
                  type="button"
                  aria-expanded={showAddPicker}
                  onClick={() => setShowAddPicker((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-dashed border-line-strong bg-surface px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy-soft/50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Add subject</span>
                </button>

                {showAddPicker && (
                  <div className="mt-2 flex flex-wrap gap-2 rounded-lg border border-line bg-canvas p-3">
                    {unaddedSubjects.map((entry) => {
                      const subjectTotal = entry.topics.reduce((sum, t) => sum + t.count, 0);
                      return (
                        <button
                          key={`add-${entry.subject}`}
                          type="button"
                          onClick={() => handleAddSubject(entry.subject)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy-soft/60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                        >
                          <Plus className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{entry.subject}</span>
                          <span className="font-mono text-[10px] tabular-nums text-ink-muted">
                            {subjectTotal}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Question Count Picker */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-semibold text-navy">Questions</p>
              <span className="font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                {matchingCount} matching available
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Number of questions"
              className="mt-2.5 grid grid-cols-4 gap-1 rounded-lg border border-line bg-surface-muted p-1"
            >
              {QUESTION_COUNT_OPTIONS.map((option) => {
                const isDisabled =
                  option.value !== null && option.value > matchingCount;
                const active = effectiveLimit === option.value;
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={isDisabled}
                    onClick={() => setQuestionLimit(option.value)}
                    className={`min-h-[40px] rounded-md px-3 py-2 font-mono text-xs font-semibold tabular-nums transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm ${
                      active
                        ? 'bg-action text-action-fg shadow-xs'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pinned Footer */}
        <div className="flex shrink-0 flex-col gap-3 border-t border-line bg-canvas/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs font-medium text-ink-muted">
            {effectiveCount > 0 ? (
              <>
                <span className="font-mono font-semibold tabular-nums text-navy">
                  {effectiveCount}
                </span>{' '}
                {effectiveCount === 1 ? 'question' : 'questions'} selected
              </>
            ) : (
              'Select at least one topic to start'
            )}
          </p>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-surface-muted whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={effectiveCount === 0}
              onClick={handleStart}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-action px-5 py-2 text-xs font-semibold text-action-fg transition-colors hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
