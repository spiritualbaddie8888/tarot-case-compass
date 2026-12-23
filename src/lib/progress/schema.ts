import { z } from "zod";

import { isKnownCardId } from "@/lib/tarot-cards";

export const STORAGE_KEY = "easytarot:progress";
export const STORAGE_BACKUP_KEY = "easytarot:progress:backup";
export const STORAGE_VERSION = 1;

const cardEntrySchema = z.object({
  id: z.string().min(1),
  /** Id of one of the 78 cards, or "" while the entry is still empty. */
  cardId: z.string().default(""),
  reversed: z.boolean().default(false),
  position: z.string().default(""),
  note: z.string().default(""),
});

const readingSchema = z.object({
  cards: z.array(cardEntrySchema).default([]),
  interpretation: z.string().default(""),
});

const extraQuestionSchema = z.object({
  id: z.string().min(1),
  text: z.string().default(""),
  reading: readingSchema.default({ cards: [], interpretation: "" }),
});

const caseProgressSchema = z.object({
  /** Readings for the original questions, keyed by question id. */
  readings: z.record(z.string(), readingSchema).default({}),
  extras: z.array(extraQuestionSchema).default([]),
  /** Which original questions were revealed. Only the flag — never the truth itself. */
  revealed: z.record(z.string(), z.boolean()).default({}),
  completed: z.boolean().default(false),
});

const rootSchema = z.object({
  version: z.literal(STORAGE_VERSION),
  cases: z.record(z.string(), z.unknown()),
  /** Slug of the level the player opened last. */
  current: z.string().max(64).optional(),
});

export type CardEntry = z.infer<typeof cardEntrySchema>;
export type Reading = z.infer<typeof readingSchema>;
export type ExtraQuestion = z.infer<typeof extraQuestionSchema>;
export type CaseProgress = z.infer<typeof caseProgressSchema>;

export interface ProgressData {
  version: typeof STORAGE_VERSION;
  cases: Record<string, CaseProgress>;
  /** Slug of the level the player opened last. */
  current?: string;
}

export const EMPTY_READING: Reading = Object.freeze({ cards: [], interpretation: "" });

export const EMPTY_CASE_PROGRESS: CaseProgress = Object.freeze({
  readings: {},
  extras: [],
  revealed: {},
  completed: false,
});

export function emptyProgress(): ProgressData {
  return { version: STORAGE_VERSION, cases: {} };
}

function sanitizeReading(reading: Reading): Reading {
  return {
    ...reading,
    cards: reading.cards.map((card) =>
      card.cardId === "" || isKnownCardId(card.cardId) ? card : { ...card, cardId: "" },
    ),
  };
}

export interface ParseResult {
  data: ProgressData;
  /** True when stored data existed but (partly) could not be read. */
  corrupted: boolean;
}

/** Validates raw Local Storage content. Never throws. */
export function parseStoredProgress(raw: string | null): ParseResult {
  if (raw === null || raw.trim() === "") {
    return { data: emptyProgress(), corrupted: false };
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return { data: emptyProgress(), corrupted: true };
  }

  const root = rootSchema.safeParse(json);
  if (!root.success) {
    return { data: emptyProgress(), corrupted: true };
  }

  const data = emptyProgress();
  if (root.data.current !== undefined) data.current = root.data.current;
  let corrupted = false;
  for (const [slug, value] of Object.entries(root.data.cases)) {
    const parsed = caseProgressSchema.safeParse(value);
    if (!parsed.success) {
      corrupted = true;
      continue;
    }
    data.cases[slug] = {
      ...parsed.data,
      readings: Object.fromEntries(
        Object.entries(parsed.data.readings).map(([id, reading]) => [id, sanitizeReading(reading)]),
      ),
      extras: parsed.data.extras.map((extra) => ({
        ...extra,
        reading: sanitizeReading(extra.reading),
      })),
    };
  }
  return { data, corrupted };
}

export function serializeProgress(data: ProgressData): string {
  return JSON.stringify(data);
}

/** Marks a prepared question as revealed. Revealing completes the level. */
export function revealQuestion(progress: CaseProgress, questionId: string): CaseProgress {
  if (progress.revealed[questionId] && progress.completed) return progress;
  return {
    ...progress,
    revealed: { ...progress.revealed, [questionId]: true },
    completed: true,
  };
}

export type LevelStatus = "new" | "started" | "completed";

export function getLevelStatus(progress: CaseProgress | undefined): LevelStatus {
  if (!progress) return "new";
  if (progress.completed) return "completed";
  return hasCaseContent(progress) ? "started" : "new";
}

/** Whether the user has entered anything for this case. */
export function hasCaseContent(progress: CaseProgress): boolean {
  const readingHasContent = (reading: Reading) =>
    reading.cards.length > 0 || reading.interpretation.trim() !== "";
  return (
    Object.values(progress.readings).some(readingHasContent) ||
    progress.extras.length > 0 ||
    Object.values(progress.revealed).some(Boolean)
  );
}

export interface ReadingIssues {
  noCards: boolean;
  emptyCards: boolean;
  noInterpretation: boolean;
}

export function getReadingIssues(reading: Reading): ReadingIssues {
  return {
    noCards: reading.cards.length === 0,
    emptyCards: reading.cards.some((card) => card.cardId === ""),
    noInterpretation: reading.interpretation.trim() === "",
  };
}

export function hasIssues(issues: ReadingIssues): boolean {
  return issues.noCards || issues.emptyCards || issues.noInterpretation;
}
