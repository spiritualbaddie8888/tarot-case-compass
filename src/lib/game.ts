import type { TarotCase } from "@/lib/cases";
import { EMPTY_READING, type CaseProgress, type Reading } from "@/lib/progress/schema";

/** The five faces of the level card, in play order. */
export const STEP = {
  situation: 1,
  question: 2,
  cards: 3,
  interpretation: 4,
  truth: 5,
} as const;

export interface GameQuestion {
  id: string;
  text: string;
  /** Prepared questions have a hidden truth; the player's own questions never do. */
  kind: "prepared" | "own";
  reading: Reading;
  revealed: boolean;
}

/** Prepared questions first, then the player's own, in the order they were added. */
export function listQuestions(tarotCase: TarotCase, progress: CaseProgress): GameQuestion[] {
  return [
    ...tarotCase.questions.map((question) => ({
      id: question.id,
      text: question.text,
      kind: "prepared" as const,
      reading: progress.readings[question.id] ?? EMPTY_READING,
      revealed: progress.revealed[question.id] === true,
    })),
    ...progress.extras.map((extra) => ({
      id: extra.id,
      text: extra.text,
      kind: "own" as const,
      reading: extra.reading,
      revealed: false,
    })),
  ];
}

export interface ResolvedStage {
  step: number;
  question: GameQuestion;
  questions: GameQuestion[];
  /** Position of the question in `questions`. */
  index: number;
}

/**
 * Turns what the address asks for into a face that may be shown. The truth
 * face exists only for a prepared question the player has already revealed;
 * anything else falls back to the interpretation face.
 */
export function resolveStage(
  requested: { step?: number | undefined; q?: string | undefined },
  tarotCase: TarotCase,
  progress: CaseProgress,
): ResolvedStage {
  const questions = listQuestions(tarotCase, progress);
  const found = questions.findIndex((question) => question.id === requested.q);
  const index = found === -1 ? 0 : found;
  const question = questions[index];
  if (!question) throw new Error(`Level ${tarotCase.slug} has no question`);

  let step = requested.step ?? STEP.situation;
  if (!Number.isInteger(step) || step < STEP.situation) step = STEP.situation;
  if (step > STEP.truth) step = STEP.truth;
  if (step === STEP.truth && !question.revealed) step = STEP.interpretation;

  return { step, question, questions, index };
}

/** How many faces a question has: own questions stop before the truth. */
export function stepCount(question: GameQuestion): number {
  return question.kind === "prepared" ? STEP.truth : STEP.interpretation;
}
