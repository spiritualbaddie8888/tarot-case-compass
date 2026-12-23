import { AlertTriangle, Check, X } from "lucide-react";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useProgress } from "@/hooks/use-progress";
import { clearAllProgress, dismissNotice } from "@/lib/progress/store";

/** Quiet line under the card that confirms autosave. */
export function SaveNote() {
  const { saveState, saveCount } = useProgress();
  return (
    <p
      aria-live="polite"
      className="flex h-8 items-center justify-center text-xs text-muted-foreground"
    >
      {saveState === "saved" ? (
        <span key={saveCount} className="inline-flex animate-saved items-center gap-1.5">
          <Check className="size-3.5" aria-hidden="true" />
          Saved in this browser
        </span>
      ) : null}
      {saveState === "error" ? (
        <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
          <AlertTriangle className="size-3.5" aria-hidden="true" />
          Not saved
        </span>
      ) : null}
    </p>
  );
}

/** Tells the player when the browser refuses to save or stored data was damaged. */
export function StorageAlerts() {
  const { saveState, notice } = useProgress();
  if (saveState !== "error" && notice === null) return null;

  return (
    <div className="mb-3 space-y-3">
      {saveState === "error" ? (
        <div role="alert" className="flex gap-3 rounded-xl border border-foreground p-4 text-sm">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your progress cannot be saved.</p>
            <p className="mt-1 text-muted-foreground">
              This browser is not allowing the site to store data, for example in private mode or
              because storage is full. What you type stays on this page but is lost when you reload
              or leave.
            </p>
          </div>
        </div>
      ) : null}
      {notice !== null ? (
        <div role="alert" className="flex gap-3 rounded-xl border border-foreground p-4 text-sm">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p className="flex-1">{notice}</p>
          <button
            type="button"
            onClick={dismissNotice}
            aria-label="Dismiss notice"
            className="-m-2 inline-flex size-11 shrink-0 items-center justify-center rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** "Reset all progress", with a confirmation step. */
export function ResetProgress() {
  const { ready, saveState } = useProgress();
  const [done, setDone] = useState(false);

  return (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button
            type="button"
            disabled={!ready}
            className="inline-flex min-h-11 items-center rounded-md text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            Reset all progress
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent className="rounded-2xl border-foreground">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl">Reset all progress?</AlertDialogTitle>
            <AlertDialogDescription>
              All completed levels, cards, interpretations and your own questions are removed from
              this browser. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                clearAllProgress();
                setDone(true);
              }}
            >
              Reset everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p aria-live="polite" className="text-sm">
        {done && saveState === "saved" ? "All progress was removed from this browser." : null}
        {done && saveState === "error" ? (
          <span className="font-semibold">
            The progress could not be removed because this browser blocks access to its storage.
          </span>
        ) : null}
      </p>
    </div>
  );
}
