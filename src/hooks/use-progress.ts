import { useCallback, useMemo, useSyncExternalStore } from "react";

import {
  EMPTY_CASE_PROGRESS,
  type CaseProgress,
  type ExtraQuestion,
  type Reading,
  revealQuestion,
} from "@/lib/progress/schema";
import {
  getServerSnapshot,
  getSnapshot,
  newId,
  resetCaseProgress,
  subscribe,
  updateCaseProgress,
  type ProgressSnapshot,
} from "@/lib/progress/store";

export function useProgress(): ProgressSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export interface CaseProgressApi {
  ready: boolean;
  progress: CaseProgress;
  setReading: (questionId: string, reading: Reading) => void;
  /** Returns the id of the new question. */
  addExtra: (text: string) => string;
  updateExtra: (extraId: string, patch: Partial<Omit<ExtraQuestion, "id">>) => void;
  removeExtra: (extraId: string) => void;
  markRevealed: (questionId: string) => void;
  setCompleted: (completed: boolean) => void;
  reset: () => void;
}

export function useCaseProgress(slug: string): CaseProgressApi {
  const snapshot = useProgress();
  const progress = snapshot.data.cases[slug] ?? EMPTY_CASE_PROGRESS;

  const setReading = useCallback(
    (questionId: string, reading: Reading) =>
      updateCaseProgress(slug, (current) => ({
        ...current,
        readings: { ...current.readings, [questionId]: reading },
      })),
    [slug],
  );

  const addExtra = useCallback(
    (text: string) => {
      const id = newId();
      updateCaseProgress(slug, (current) => ({
        ...current,
        extras: [...current.extras, { id, text, reading: { cards: [], interpretation: "" } }],
      }));
      return id;
    },
    [slug],
  );

  const updateExtra = useCallback(
    (extraId: string, patch: Partial<Omit<ExtraQuestion, "id">>) =>
      updateCaseProgress(slug, (current) => ({
        ...current,
        extras: current.extras.map((extra) =>
          extra.id === extraId ? { ...extra, ...patch } : extra,
        ),
      })),
    [slug],
  );

  const removeExtra = useCallback(
    (extraId: string) =>
      updateCaseProgress(slug, (current) => ({
        ...current,
        extras: current.extras.filter((extra) => extra.id !== extraId),
      })),
    [slug],
  );

  const markRevealed = useCallback(
    (questionId: string) =>
      updateCaseProgress(slug, (current) => revealQuestion(current, questionId)),
    [slug],
  );

  const setCompleted = useCallback(
    (completed: boolean) => updateCaseProgress(slug, (current) => ({ ...current, completed })),
    [slug],
  );

  const reset = useCallback(() => resetCaseProgress(slug), [slug]);

  return useMemo(
    () => ({
      ready: snapshot.ready,
      progress,
      setReading,
      addExtra,
      updateExtra,
      removeExtra,
      markRevealed,
      setCompleted,
      reset,
    }),
    [
      snapshot.ready,
      progress,
      setReading,
      addExtra,
      updateExtra,
      removeExtra,
      markRevealed,
      setCompleted,
      reset,
    ],
  );
}
