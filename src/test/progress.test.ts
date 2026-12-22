import { beforeEach, describe, expect, it, vi } from "vitest";

import { CASES } from "@/lib/cases";
import { STORAGE_BACKUP_KEY, STORAGE_KEY, parseStoredProgress } from "@/lib/progress/schema";
import { getSnapshot, resetStoreForTests, updateCaseProgress } from "@/lib/progress/store";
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
        for (const text of [...(truth?.story ?? []), ...(truth?.details ?? [])]) {
          expect(publicData).not.toContain(text);
        }
      }
    }
  });

  it("returns nothing for unknown cases or questions", () => {
    expect(getHiddenTruth("anna", "q9")).toBeUndefined();
    expect(getHiddenTruth("niemand", "q1")).toBeUndefined();
    expect(getHiddenTruth("__proto__", "q1")).toBeUndefined();
    expect(getHiddenTruth("constructor", "name")).toBeUndefined();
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
