import {ReviewerQuestion} from '../types';

const POSITION_DEPENDENT_CHOICE_PATTERN =
  /\b(all|none) of the above\b|\bboth [a-d] and [a-d]\b/i;

/**
 * Unbiased Fisher-Yates shuffle returning a new array without mutating input.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Returns a cloned question with shuffled choices and an updated correctIndex.
 * Skips shuffling choices if any option depends on letter/vertical position.
 */
export function shuffleQuestionChoices(question: ReviewerQuestion): ReviewerQuestion {
  const hasPositionDependentChoice = question.choices.some((choice) =>
    POSITION_DEPENDENT_CHOICE_PATTERN.test(choice),
  );

  if (hasPositionDependentChoice || question.choices.length <= 1) {
    return {
      ...question,
      choices: [...question.choices],
    };
  }

  const indices = question.choices.map((_, idx) => idx);
  const shuffledIndices = shuffleArray(indices);
  const choices = shuffledIndices.map((idx) => question.choices[idx]);
  const correctIndex = shuffledIndices.indexOf(question.correctIndex);

  return {
    ...question,
    choices,
    correctIndex: correctIndex >= 0 ? correctIndex : question.correctIndex,
  };
}

/**
 * Randomizes question order (within each topic and across the session)
 * and randomizes every question's answer choice order without mutating the bank.
 */
export function prepareSessionQuestions(questions: readonly ReviewerQuestion[]): ReviewerQuestion[] {
  if (questions.length === 0) return [];

  // Group by subject + topic, shuffle inside each topic bucket, then shuffle all
  const topicBuckets = new Map<string, ReviewerQuestion[]>();
  for (const q of questions) {
    const key = `${q.subject}::${q.topic}`;
    const bucket = topicBuckets.get(key);
    if (bucket) {
      bucket.push(q);
    } else {
      topicBuckets.set(key, [q]);
    }
  }

  const randomized: ReviewerQuestion[] = [];
  for (const bucket of topicBuckets.values()) {
    randomized.push(...shuffleArray(bucket));
  }

  return shuffleArray(randomized).map(shuffleQuestionChoices);
}
