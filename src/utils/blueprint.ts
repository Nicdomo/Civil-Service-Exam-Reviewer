import {getQuestionsForLevel} from '../data/questions';
import {ExamLevel, ReviewerQuestion} from '../types';
import {prepareSessionQuestions, shuffleArray} from './shuffle';

export interface ExamBlueprint {
  totalItems: number;
  passingItems: number;
  subjectQuotas: Record<string, number>;
  subjectShortLabels: Record<string, string>;
}

/**
 * Single source of truth for CSE weighted exam blueprints.
 * Professional (150 items): 30% Verbal (45), 35% Analytical (53), 30% Numerical (45), 5% Gen Info (7)
 * Sub-Professional (145 items): 30% Verbal (44), 35% Clerical (51), 30% Numerical (43), 5% Gen Info (7)
 */
export const EXAM_BLUEPRINTS: Record<ExamLevel, ExamBlueprint> = {
  pro: {
    totalItems: 150,
    passingItems: 120,
    subjectQuotas: {
      'Verbal Ability': 45,
      'Analytical Ability': 53,
      'Numerical Ability': 45,
      'General Information': 7,
    },
    subjectShortLabels: {
      'Verbal Ability': 'Verbal',
      'Analytical Ability': 'Analytical',
      'Numerical Ability': 'Numerical',
      'General Information': 'Gen Info',
    },
  },
  subpro: {
    totalItems: 145,
    passingItems: 116,
    subjectQuotas: {
      'Verbal Ability': 44,
      'Clerical Ability': 51,
      'Numerical Ability': 43,
      'General Information': 7,
    },
    subjectShortLabels: {
      'Verbal Ability': 'Verbal',
      'Clerical Ability': 'Clerical',
      'Numerical Ability': 'Numerical',
      'General Information': 'Gen Info',
    },
  },
};

export function getBlueprintTotal(level: ExamLevel): number {
  return EXAM_BLUEPRINTS[level].totalItems;
}

export function getBlueprintPassingItems(level: ExamLevel): number {
  return EXAM_BLUEPRINTS[level].passingItems;
}

export function getSubjectQuota(level: ExamLevel, subject: string): number {
  return EXAM_BLUEPRINTS[level].subjectQuotas[subject] ?? 0;
}

export function getBlueprintSummaryText(level: ExamLevel): string {
  const blueprint = EXAM_BLUEPRINTS[level];
  return Object.entries(blueprint.subjectQuotas)
    .map(([subject, quota]) => `${blueprint.subjectShortLabels[subject] ?? subject} ${quota}`)
    .join(' · ');
}

/**
 * Samples a weighted, repeat-free set of questions according to the exam blueprint
 * and randomizes both question order and choice order.
 * - Full run (`subjectFilter === null`): pulls each subject's exact quota (150 Pro / 145 Sub-Pro).
 * - Subject/topic drill (`subjectFilter !== null`): caps at the parent subject's quota size.
 */
export function sampleSessionQuestions(
  level: ExamLevel,
  subjectFilter: string | null = null,
  topicFilter: string | null = null,
): ReviewerQuestion[] {
  if (subjectFilter === null) {
    const blueprint = EXAM_BLUEPRINTS[level];
    const sampled: ReviewerQuestion[] = [];

    for (const [subject, quota] of Object.entries(blueprint.subjectQuotas)) {
      const pool = getQuestionsForLevel(level, subject);
      sampled.push(...shuffleArray(pool).slice(0, quota));
    }

    return prepareSessionQuestions(sampled);
  }

  const pool = getQuestionsForLevel(level, subjectFilter, topicFilter);
  const quota = getSubjectQuota(level, subjectFilter);
  const sliced = quota > 0 ? shuffleArray(pool).slice(0, quota) : shuffleArray(pool);

  return prepareSessionQuestions(sliced);
}

/**
 * Samples a repeat-free set of questions matching the configured subject -> topics map.
 * - `questionLimit === null` includes all matching questions.
 * - Shuffles both the combined question pool and each item's answer choices.
 */
export function sampleCustomPracticeQuestions(
  level: ExamLevel,
  selections: Record<string, string[]>,
  questionLimit: number | null = null,
): ReviewerQuestion[] {
  const allowedTopicsBySubject = new Map<string, Set<string>>();
  for (const [subject, topics] of Object.entries(selections)) {
    if (topics.length > 0) {
      allowedTopicsBySubject.set(subject, new Set(topics));
    }
  }

  if (allowedTopicsBySubject.size === 0) {
    return [];
  }

  const seenIds = new Set<string>();
  const pool: ReviewerQuestion[] = [];
  for (const question of getQuestionsForLevel(level)) {
    const allowedTopics = allowedTopicsBySubject.get(question.subject);
    if (allowedTopics && allowedTopics.has(question.topic) && !seenIds.has(question.id)) {
      seenIds.add(question.id);
      pool.push(question);
    }
  }

  const shuffled = shuffleArray(pool);
  const sliced =
    questionLimit !== null && questionLimit > 0 ? shuffled.slice(0, questionLimit) : shuffled;

  return prepareSessionQuestions(sliced);
}
