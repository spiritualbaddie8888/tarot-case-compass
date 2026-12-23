import { beforeEach, describe, expect, it, vi } from "vitest";

import { CASES, levelLabel } from "@/lib/cases";
import { resolveStage, STEP } from "@/lib/game";
import {
  EMPTY_CASE_PROGRESS,
  STORAGE_BACKUP_KEY,
  STORAGE_KEY,
  getLevelStatus,
  parseStoredProgress,
  revealQuestion,
} from "@/lib/progress/schema";
import {
  clearAllProgress,
  getSnapshot,
  resetStoreForTests,
  setCurrentLevel,
  updateCaseProgress,
} from "@/lib/progress/store";
import { ALL_CARDS } from "@/lib/tarot-cards";
import { getHiddenTruth } from "@/lib/truths.server";

describe("tarot deck", () => {
  it("contains all 78 Rider-Waite cards with unique ids and names", () => {
    expect(ALL_CARDS).toHaveLength(78);
    expect(new Set(ALL_CARDS.map((card) => card.id)).size).toBe(78);
    expect(new Set(ALL_CARDS.map((card) => card.name)).size).toBe(78);
  });
});

describe("case content", () => {
  it("has ten cases with unique ids and slugs", () => {
    expect(CASES).toHaveLength(10);
    expect(new Set(CASES.map((c) => c.id)).size).toBe(10);
    expect(new Set(CASES.map((c) => c.slug)).size).toBe(10);
  });

  it("makes levels 1–3 easy, 4–7 medium and 8–10 hard", () => {
    expect(CASES.map((c) => c.difficulty)).toEqual([
      "Easy",
      "Easy",
      "Easy",
      "Medium",
      "Medium",
      "Medium",
      "Medium",
      "Hard",
      "Hard",
      "Hard",
    ]);
  });

  it("labels progress as LEVEL 03 / 10", () => {
    expect(levelLabel(3).toUpperCase()).toBe("LEVEL 03 / 10");
  });

  it("tells the player that Tarot cannot diagnose in the medical level", () => {
    expect(getHiddenTruth("michelle", "q1")?.notice).toContain(
      "Tarot cannot diagnose illnesses or predict medical outcomes",
    );
  });

  it("has a prepared truth for every original question", () => {
    for (const tarotCase of CASES) {
      for (const question of tarotCase.questions) {
        expect(getHiddenTruth(tarotCase.slug, question.id)?.story.length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps every hidden truth out of the public case data", () => {
    const publicData = JSON.stringify(CASES);
    for (const tarotCase of CASES) {
      for (const question of tarotCase.questions) {
        const truth = getHiddenTruth(tarotCase.slug, question.id);
        for (const text of [...(truth?.story ?? []), ...(truth?.notice ? [truth.notice] : [])]) {
          expect(publicData).not.toContain(text);
        }
      }
    }
  });

  it("returns nothing for unknown cases or questions", () => {
    expect(getHiddenTruth("anna", "q9")).toBeUndefined();
    expect(getHiddenTruth("nobody", "q1")).toBeUndefined();
    expect(getHiddenTruth("__proto__", "q1")).toBeUndefined();
    expect(getHiddenTruth("constructor", "name")).toBeUndefined();
  });
});

describe("game flow", () => {
  const anna = CASES[0]!;
  const emily = CASES[8]!;

  it("starts a level on the situation", () => {
    expect(resolveStage({}, anna, EMPTY_CASE_PROGRESS).step).toBe(STEP.situation);
  });

  it("never shows the truth face before the question was revealed", () => {
    expect(resolveStage({ step: 5 }, anna, EMPTY_CASE_PROGRESS).step).toBe(STEP.interpretation);
    const revealed = revealQuestion(EMPTY_CASE_PROGRESS, "q1");
    expect(resolveStage({ step: 5 }, anna, revealed).step).toBe(STEP.truth);
  });

  it("reveals each prepared question separately", () => {
    const revealed = revealQuestion(EMPTY_CASE_PROGRESS, "q1");
    expect(resolveStage({ step: 5, q: "q2" }, emily, revealed).step).toBe(STEP.interpretation);
  });

  it("gives the player's own questions no truth face", () => {
    const progress = {
      ...revealQuestion(EMPTY_CASE_PROGRESS, "q1"),
      extras: [
        {
          id: "own-1",
          text: "Does he think about her?",
          reading: { cards: [], interpretation: "" },
        },
      ],
    };
    const stage = resolveStage({ step: 5, q: "own-1" }, anna, progress);
    expect(stage.question.kind).toBe("own");
    expect(stage.step).toBe(STEP.interpretation);
  });

  it("falls back to the first prepared question for an unknown question", () => {
    expect(resolveStage({ q: "gone" }, anna, EMPTY_CASE_PROGRESS).question.id).toBe("q1");
  });

  it("completes a level when its truth is revealed", () => {
    expect(getLevelStatus(undefined)).toBe("new");
    const started = {
      ...EMPTY_CASE_PROGRESS,
      readings: { q1: { cards: [], interpretation: "A first thought" } },
    };
    expect(getLevelStatus(started)).toBe("started");
    expect(getLevelStatus(revealQuestion(started, "q1"))).toBe("completed");
  });
});

describe("stored progress", () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetStoreForTests();
  });

  it("treats missing data as empty and not corrupted", () => {
    expect(parseStoredProgress(null)).toEqual({
      data: { version: 1, cases: {} },
      corrupted: false,
    });
  });

  it("survives broken JSON and unknown versions", () => {
    expect(parseStoredProgress("{nicht json").corrupted).toBe(true);
    expect(parseStoredProgress(JSON.stringify({ version: 99, cases: {} })).corrupted).toBe(true);
  });

  it("keeps valid cases when another case is damaged", () => {
    const raw = JSON.stringify({
      version: 1,
      cases: {
        anna: { readings: { q1: { cards: [], interpretation: "Meine Deutung" } } },
        daniel: { readings: "kaputt" },
      },
    });
    const result = parseStoredProgress(raw);
    expect(result.corrupted).toBe(true);
    expect(result.data.cases["anna"]?.readings["q1"]?.interpretation).toBe("Meine Deutung");
    expect(result.data.cases["daniel"]).toBeUndefined();
  });

  it("clears unknown card names but keeps the entry and its note", () => {
    const raw = JSON.stringify({
      version: 1,
      cases: {
        anna: {
          readings: {
            q1: {
              cards: [{ id: "a", cardId: "erfunden-99", reversed: true, note: "Notiz" }],
              interpretation: "",
            },
          },
        },
      },
    });
    const card = parseStoredProgress(raw).data.cases["anna"]?.readings["q1"]?.cards[0];
    expect(card).toMatchObject({ cardId: "", reversed: true, note: "Notiz" });
  });

  it("writes entries to Local Storage and reads them back after a reload", () => {
    updateCaseProgress("anna", (current) => ({
      ...current,
      readings: {
        q1: {
          cards: [{ id: "a", cardId: "major-18", reversed: true, position: "", note: "" }],
          interpretation: "Der Mond steht kopf.",
        },
      },
    }));
    expect(getSnapshot().saveState).toBe("saved");

    resetStoreForTests();
    const reading = getSnapshot().data.cases["anna"]?.readings["q1"];
    expect(reading?.interpretation).toBe("Der Mond steht kopf.");
    expect(reading?.cards[0]).toMatchObject({ cardId: "major-18", reversed: true });
  });

  it("reports a failed save and keeps the text in memory", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("voll", "QuotaExceededError");
    });
    updateCaseProgress("anna", (current) => ({
      ...current,
      readings: { q1: { cards: [], interpretation: "Nicht verlieren" } },
    }));
    spy.mockRestore();

    const snapshot = getSnapshot();
    expect(snapshot.saveState).toBe("error");
    expect(snapshot.data.cases["anna"]?.readings["q1"]?.interpretation).toBe("Nicht verlieren");
  });

  it("remembers the current level across a reload", () => {
    setCurrentLevel("daniel");
    resetStoreForTests();
    expect(getSnapshot().data.current).toBe("daniel");
  });

  it("removes everything when all progress is reset", () => {
    setCurrentLevel("daniel");
    updateCaseProgress("anna", (current) => revealQuestion(current, "q1"));
    clearAllProgress();
    resetStoreForTests();
    expect(getSnapshot().data).toEqual({ version: 1, cases: {} });
  });

  it("backs up damaged data and tells the user", () => {
    window.localStorage.setItem(STORAGE_KEY, "{kaputt");
    const snapshot = getSnapshot();
    expect(snapshot.notice).not.toBeNull();
    expect(window.localStorage.getItem(STORAGE_BACKUP_KEY)).toBe("{kaputt");
  });

  it("never stores a hidden truth, only the reveal flag", () => {
    updateCaseProgress("anna", (current) => ({ ...current, revealed: { q1: true } }));
    const stored = window.localStorage.getItem(STORAGE_KEY) ?? "";
    expect(stored).toContain('"revealed":{"q1":true}');
    for (const text of getHiddenTruth("anna", "q1")?.story ?? []) {
      expect(stored).not.toContain(text);
    }
  });
});
