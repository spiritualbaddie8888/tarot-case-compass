import { AlertTriangle, Check, X } from "lucide-react";

import { useProgress } from "@/hooks/use-progress";
import { dismissNotice } from "@/lib/progress/store";

/** Small pill that confirms autosave, plus alerts when storage fails. */
export function SaveIndicator() {
  const { saveState, saveCount } = useProgress();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-30 flex justify-end"
    >
      {saveState === "saved" ? (
        <span
          key={saveCount}
          className="inline-flex animate-saved items-center gap-1.5 rounded-full border border-gold/40 bg-background/90 px-3 py-1.5 text-xs text-gold shadow-lg backdrop-blur-sm"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Gespeichert
        </span>
      ) : null}
      {saveState === "error" ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-destructive/60 bg-background/90 px-3 py-1.5 text-xs text-destructive shadow-lg">
          <AlertTriangle className="size-3.5" aria-hidden="true" />
          Nicht gespeichert
        </span>
      ) : null}
    </div>
  );
}

export function StorageAlerts() {
  const { saveState, notice } = useProgress();
  if (saveState !== "error" && notice === null) return null;

  return (
    <div className="space-y-3">
      {saveState === "error" ? (
        <div
          role="alert"
          className="flex gap-3 rounded-lg border border-destructive/60 bg-destructive/10 p-4 text-sm"
        >
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
          <div>
            <p className="font-medium">Deine Eingaben konnten nicht gespeichert werden.</p>
            <p className="mt-1 text-muted-foreground">
              Dein Browser lässt das Speichern gerade nicht zu – etwa im privaten Modus oder weil
              der Speicher voll ist. Deine Texte bleiben auf dieser Seite sichtbar, gehen aber beim
              Neuladen verloren. Kopiere wichtige Texte zur Sicherheit an einen anderen Ort.
            </p>
          </div>
        </div>
      ) : null}
      {notice !== null ? (
        <div
          role="alert"
          className="flex gap-3 rounded-lg border border-lavender/50 bg-lavender/10 p-4 text-sm"
        >
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-lavender" aria-hidden="true" />
          <p className="flex-1">{notice}</p>
          <button
            type="button"
            onClick={dismissNotice}
            aria-label="Hinweis schließen"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
