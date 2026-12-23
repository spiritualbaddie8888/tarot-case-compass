/**
 * Public level content. Everything in this file is shipped to the browser.
 * Hidden truths live in `truths.server.ts` and are only ever returned by the
 * reveal server function — never add them here.
 */

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface CaseQuestion {
  id: string;
  text: string;
}

export interface TarotCase {
  id: string;
  slug: string;
  /** 1-based level number. */
  level: number;
  name: string;
  age: number;
  category: string;
  difficulty: Difficulty;
  situation: string;
  questions: CaseQuestion[];
}

/** Levels 1–3 are easy, 4–7 medium, 8–10 hard. */
export function difficultyForLevel(level: number): Difficulty {
  if (level <= 3) return "Easy";
  if (level <= 7) return "Medium";
  return "Hard";
}

const CONTENT: Omit<TarotCase, "id" | "level" | "difficulty">[] = [
  {
    slug: "anna",
    name: "Anna",
    age: 26,
    category: "Love",
    situation:
      "Anna, 26, recently separated from her former partner Jonas. She still thinks about him and wonders whether he misses her or might want to return.",
    questions: [{ id: "q1", text: "What does Jonas currently feel towards Anna?" }],
  },
  {
    slug: "michelle",
    name: "Michelle",
    age: 31,
    category: "Family",
    situation:
      "Michelle, 31, is worried because her mother is in intensive care with severe pneumonia.",
    questions: [
      {
        id: "q1",
        text: "What does the current situation surrounding her mother’s recovery look like?",
      },
    ],
  },
  {
    slug: "daniel",
    name: "Daniel",
    age: 29,
    category: "Career",
    situation: "Daniel, 29, recently interviewed for his dream job and is waiting for the result.",
    questions: [{ id: "q1", text: "What is likely to happen with Daniel’s job application?" }],
  },
  {
    slug: "sarah",
    name: "Sarah",
    age: 24,
    category: "Friendship",
    situation:
      "Sarah, 24, feels that her friend Lisa sometimes reacts strangely when Sarah talks about her successes.",
    questions: [{ id: "q1", text: "Is Lisa jealous of Sarah?" }],
  },
  {
    slug: "kevin",
    name: "Kevin",
    age: 35,
    category: "Love",
    situation:
      "Kevin, 35, has noticed that his wife Lisa has been acting secretively and seems to be planning something without telling him.",
    questions: [{ id: "q1", text: "Is Lisa hiding something important from Kevin?" }],
  },
  {
    slug: "nadine",
    name: "Nadine",
    age: 40,
    category: "Family",
    situation:
      "Nadine, 40, has a difficult relationship with her father and wonders whether he regrets his past behaviour.",
    questions: [{ id: "q1", text: "Will Nadine’s father genuinely apologize to her?" }],
  },
  {
    slug: "laura",
    name: "Laura",
    age: 27,
    category: "Love",
    situation:
      "Laura, 27, recently met Marco. There is attraction, but she is unsure what he really wants.",
    questions: [{ id: "q1", text: "What are Marco’s intentions towards Laura?" }],
  },
  {
    slug: "thomas",
    name: "Thomas",
    age: 51,
    category: "Finance",
    situation:
      "Thomas, 51, has been approached by an acquaintance with a potential business opportunity.",
    questions: [{ id: "q1", text: "Could this opportunity improve Thomas’s financial situation?" }],
  },
  {
    slug: "emily",
    name: "Emily",
    age: 22,
    category: "Love",
    situation:
      "Emily, 22, suddenly lost contact with her former partner Leon and wonders why he withdrew.",
    questions: [
      { id: "q1", text: "Why did Leon end contact with Emily?" },
      { id: "q2", text: "What does Leon currently feel towards Emily?" },
    ],
  },
  {
    slug: "claudia",
    name: "Claudia",
    age: 38,
    category: "Trust",
    situation:
      "Claudia, 38, shared something personal with a colleague and suspects the information may have spread at work.",
    questions: [{ id: "q1", text: "Can Claudia trust her colleague?" }],
  },
];

export const CASES: TarotCase[] = CONTENT.map((content, index) => ({
  ...content,
  id: `case-${String(index + 1).padStart(2, "0")}`,
  level: index + 1,
  difficulty: difficultyForLevel(index + 1),
}));

export const LEVEL_COUNT = CASES.length;

export function getCaseBySlug(slug: string): TarotCase | undefined {
  return CASES.find((tarotCase) => tarotCase.slug === slug);
}

export function getNextCase(tarotCase: TarotCase): TarotCase | undefined {
  return CASES.find((candidate) => candidate.level === tarotCase.level + 1);
}

/** "LEVEL 03 / 10" */
export function levelLabel(level: number): string {
  return `Level ${String(level).padStart(2, "0")} / ${String(LEVEL_COUNT).padStart(2, "0")}`;
}
