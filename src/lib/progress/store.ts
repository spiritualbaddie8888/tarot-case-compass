import {
  EMPTY_CASE_PROGRESS,
  STORAGE_BACKUP_KEY,
  STORAGE_KEY,
  emptyProgress,
  parseStoredProgress,
  serializeProgress,
  type CaseProgress,
  type ProgressData,
} from "./schema";

export type SaveState = "idle" | "saved" | "error";

export interface ProgressSnapshot {
  /** False on the server and before the browser storage was read. */
  ready: boolean;
  data: ProgressData;
  saveState: SaveState;
  /** Increases with every successful save, to re-trigger the indicator. */
  saveCount: number;
  /** Set when stored data was damaged and could not be (fully) restored. */
  notice: string | null;
}

const SERVER_SNAPSHOT: ProgressSnapshot = Object.freeze({
  ready: false,
  data: emptyProgress(),
  saveState: "idle",
  saveCount: 0,
  notice: null,
});

const CORRUPT_NOTICE =
  "Some of your saved entries were damaged and could not be restored. A backup copy of the raw data was kept in this browser.";

let snapshot: ProgressSnapshot = SERVER_SNAPSHOT;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function readFromStorage(): ProgressSnapshot {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      ready: true,
      data: emptyProgress(),
      saveState: "error",
      saveCount: 0,
      notice: null,
    };
  }

  const { data, corrupted } = parseStoredProgress(raw);
  if (corrupted && raw !== null) {
    try {
      window.localStorage.setItem(STORAGE_BACKUP_KEY, raw);
    } catch {
      // The backup is best effort; the notice below still informs the user.
    }
  }
  return {
    ready: true,
    data,
    saveState: "idle",
    saveCount: 0,
    notice: corrupted ? CORRUPT_NOTICE : null,
  };
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  snapshot = readFromStorage();
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  // Another tab changed the data: take over its state.
  snapshot = { ...readFromStorage(), saveCount: snapshot.saveCount };
  emit();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

export function getSnapshot(): ProgressSnapshot {
  ensureLoaded();
  return snapshot;
}

export function getServerSnapshot(): ProgressSnapshot {
  return SERVER_SNAPSHOT;
}

function commit(data: ProgressData, quiet = false) {
  let saved = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, serializeProgress(data));
  } catch {
    saved = false;
  }
  // The data always stays in memory, so nothing the user typed is dropped
  // from the page even when the browser refuses to store it.
  snapshot = {
    ...snapshot,
    ready: true,
    data,
    saveState: saved ? (quiet ? snapshot.saveState : "saved") : "error",
    saveCount: saved && !quiet ? snapshot.saveCount + 1 : snapshot.saveCount,
  };
  emit();
}

export function updateCaseProgress(
  slug: string,
  update: (current: CaseProgress) => CaseProgress,
): void {
  ensureLoaded();
  const current = snapshot.data.cases[slug] ?? EMPTY_CASE_PROGRESS;
  const next = update(current);
  if (next === current) return;
  commit({ ...snapshot.data, cases: { ...snapshot.data.cases, [slug]: next } });
}

/** Remembers the level the player is on, without flashing the save indicator. */
export function setCurrentLevel(slug: string): void {
  ensureLoaded();
  if (snapshot.data.current === slug) return;
  commit({ ...snapshot.data, current: slug }, true);
}

export function resetCaseProgress(slug: string): void {
  ensureLoaded();
  const { [slug]: _removed, ...rest } = snapshot.data.cases;
  commit({ ...snapshot.data, cases: rest });
}

export function clearAllProgress(): void {
  ensureLoaded();
  commit(emptyProgress());
}

export function dismissNotice(): void {
  if (snapshot.notice === null) return;
  snapshot = { ...snapshot, notice: null };
  emit();
}

/** Test helper: forget the in-memory state so the next read hits storage again. */
export function resetStoreForTests(): void {
  loaded = false;
  snapshot = SERVER_SNAPSHOT;
  listeners.clear();
}

let idCounter = 0;

/** Creates an id for a new entry. Only call from event handlers. */
export function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  idCounter += 1;
  return `id-${Date.now().toString(36)}-${idCounter}`;
}
