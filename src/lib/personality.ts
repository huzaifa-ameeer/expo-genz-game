import { QUESTIONS, type QuizOption } from '@/data/questions';
import type { ResultId } from '@/data/results';

const OPTION_BY_ID = new Map<string, QuizOption>(
  QUESTIONS.flatMap((question) => question.options.map((option) => [option.id, option]))
);

const PRIMARY_WEIGHT = 2;
const SECONDARY_WEIGHT = 1;

type Score = {
  total: number;
  primaries: number;
};

function hash(value: string) {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) | 0;
  }
  return Math.abs(result);
}

export function getPersonalityResult(answerIds: readonly string[], seed: string): ResultId {
  const scores = new Map<ResultId, Score>();

  for (const answerId of answerIds) {
    const option = OPTION_BY_ID.get(answerId);
    if (!option) {
      continue;
    }
    option.votes.forEach((vote, index) => {
      const current = scores.get(vote) ?? { total: 0, primaries: 0 };
      if (index === 0) {
        current.total += PRIMARY_WEIGHT;
        current.primaries += 1;
      } else {
        current.total += SECONDARY_WEIGHT;
      }
      scores.set(vote, current);
    });
  }

  const ranked = [...scores.entries()].sort((a, b) => {
    const [idA, scoreA] = a;
    const [idB, scoreB] = b;
    return (
      scoreB.total - scoreA.total ||
      scoreB.primaries - scoreA.primaries ||
      hash(`${seed}:${idB}`) - hash(`${seed}:${idA}`)
    );
  });

  return ranked[0]?.[0] ?? 'mystery-person';
}
