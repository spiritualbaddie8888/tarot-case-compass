import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getHiddenTruth } from "./truths.server";

const revealInput = z.object({
  caseSlug: z.string().min(1).max(64),
  questionId: z.string().min(1).max(64),
});

/**
 * Returns the prepared hidden truth for exactly one original question.
 * The truths stay on the server; the browser only ever receives the one
 * the user explicitly asked to reveal.
 */
export const revealTruth = createServerFn({ method: "POST" })
  .inputValidator((input) => revealInput.parse(input))
  .handler(async ({ data }) => {
    const truth = getHiddenTruth(data.caseSlug, data.questionId);
    if (!truth) {
      return { found: false as const };
    }
    return { found: true as const, truth };
  });
