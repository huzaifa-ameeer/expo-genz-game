import { GAME_QUESTION_COUNT, QUESTIONS, type QuizQuestion } from '@/data/questions';

export function pickQuestions(avoidIds: readonly string[] = []): QuizQuestion[] {
  const fresh = QUESTIONS.filter((question) => !avoidIds.includes(question.id));
  const pool = fresh.length >= GAME_QUESTION_COUNT ? fresh : QUESTIONS;
  const shuffled = [...pool];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled.slice(0, GAME_QUESTION_COUNT);
}
