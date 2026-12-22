import { useCallback, useMemo, useSyncExternalStore } from "react";

import {
  EMPTY_CASE_PROGRESS,
  type CaseProgress,
  type ExtraQuestion,
  type Reading,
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
  addExtra: (text: string) => void;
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
    (text: string) =>
      updateCaseProgress(slug, (current) => ({
        ...current,
        extras: [
          ...current.extras,
          { id: newId(), text, reading: { cards: [], interpretation: "" } },
        ],
      })),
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
      updateCaseProgress(slug, (current) =>
        current.revealed[questionId]
          ? current
          : { ...current, revealed: { ...current.revealed, [questionId]: true } },
      ),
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
