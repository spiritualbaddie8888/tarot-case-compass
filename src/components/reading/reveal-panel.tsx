import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Eye, Loader2, Lock, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { OrnamentDivider } from "@/components/site/ornaments";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { getReadingIssues, hasIssues, type Reading } from "@/lib/progress/schema";
import { revealTruth } from "@/lib/reveal.functions";

interface RevealPanelProps {
  caseSlug: string;
  questionId: string;
  reading: Reading;
  /** Stored flag: the user revealed this question before. */
  revealed: boolean;
  /** Storage was read, so `revealed` is trustworthy. */
  ready: boolean;
  onRevealed: () => void;
  /** Called when the user tries to reveal with an incomplete reading. */
  onIncompleteAttempt: () => void;
}

export function RevealPanel({
  caseSlug,
  questionId,
  reading,
  revealed,
  ready,
  onRevealed,
  onIncompleteAttempt,
}: RevealPanelProps) {
  const reveal = useServerFn(revealTruth);
  const [requested, setRequested] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  // Animate only when the user just revealed it, not when restoring after a reload.
  const [justRevealed, setJustRevealed] = useState(false);

  const active = ready && (revealed || requested);

  // The truth is fetched from the server only after the explicit click (or
  // when the stored flag says it was revealed before). It is never stored.
  const query = useQuery({
    queryKey: ["truth", caseSlug, questionId],
    queryFn: () => reveal({ data: { caseSlug, questionId } }),
    enabled: active,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const truth = query.data?.found ? query.data.truth : null;

  useEffect(() => {
    if (truth && requested && !revealed) onRevealed();
  }, [truth, requested, revealed, onRevealed]);

  const startReveal = () => {
    setConfirmOpen(false);
    setJustRevealed(true);
    setRequested(true);
  };

  const handleClick = () => {
    const issues = getReadingIssues(reading);
    if (hasIssues(issues)) {
      onIncompleteAttempt();
      setConfirmOpen(true);
      return;
    }
    startReveal();
  };

  const issues = getReadingIssues(reading);

  if (active && truth) {
    return (
      <section
        aria-label="Die Wahrheit hinter der Situation"
        data-testid={`wahrheit-${questionId}`}
        className={
          "gold-frame starfield relative overflow-hidden rounded-xl bg-surface p-6 sm:p-9 " +
          (justRevealed ? "animate-reveal" : "")
        }
      >
        <div className="flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-gold uppercase">
          <Sparkles className="size-4" aria-hidden="true" />
          Aufgedeckt
        </div>
        <h4 className="mt-3 font-display text-3xl sm:text-4xl">
          Die Wahrheit hinter der Situation
        </h4>
        <div className="mt-5 space-y-4 text-base leading-relaxed sm:text-lg">
          {truth.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {truth.details.length > 0 ? (
          <div className="mt-8">
            <h5 className="text-sm font-medium tracking-[0.18em] text-lavender uppercase">
              Was vorher nicht sichtbar war
            </h5>
            <ul className="mt-3 space-y-3">
              {truth.details.map((detail) => (
                <li key={detail} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {truth.notice ? (
          <p
            role="note"
            className="mt-8 rounded-lg border border-lavender/50 bg-lavender/10 p-4 text-sm leading-relaxed"
          >
            {truth.notice}
          </p>
        ) : null}

        <OrnamentDivider className="mt-8" />
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Dieser Fall ist frei erfunden und wurde eigens zum Üben der Tarot-Deutung geschrieben.
        </p>
      </section>
    );
  }

  const isLoading = active && query.isFetching;
  const notFound = active && query.data?.found === false;
  const failed = active && query.isError;
  const offline = typeof navigator !== "undefined" && navigator.onLine === false;

  return (
    <section
      aria-label="Auflösung"
      className="rounded-xl border border-dashed border-gold/40 bg-surface/60 p-6 text-center sm:p-8"
    >
      <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full border border-gold/40 text-gold">
        <Lock className="size-5" aria-hidden="true" />
      </span>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
        Die Auflösung bleibt verborgen, bis du sie bewusst aufdeckst. Schreibe zuerst deine eigene
        Deutung – danach kannst du vergleichen.
      </p>

      {failed ? (
        <div role="alert" className="mx-auto mt-5 max-w-md text-sm text-destructive">
          <p className="font-medium">Die Wahrheit konnte nicht geladen werden.</p>
          <p className="mt-1">
            {offline
              ? "Du bist offenbar offline. Prüfe deine Internetverbindung und versuche es erneut."
              : "Bitte versuche es in einem Moment erneut."}{" "}
            Deine Einträge bleiben gespeichert.
          </p>
        </div>
      ) : null}

      {notFound ? (
        <p role="alert" className="mx-auto mt-5 max-w-md text-sm text-destructive">
          Für diese Frage ist keine Auflösung hinterlegt.
        </p>
      ) : null}

      <div className="mt-6">
        {failed ? (
          <Button type="button" size="xl" onClick={() => void query.refetch()} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw aria-hidden="true" />
            )}
            Erneut versuchen
          </Button>
        ) : (
          <Button
            type="button"
            size="xl"
            onClick={handleClick}
            disabled={!ready || isLoading || notFound}
            className="shadow-(--shadow-glow)"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <Eye aria-hidden="true" />
            )}
            {isLoading ? "Wird aufgedeckt …" : "Wahrheit aufdecken"}
          </Button>
        )}
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">
              Deine Legung ist noch nicht vollständig
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 text-left">
                <ul className="list-disc space-y-1 pl-5">
                  {issues.noCards ? <li>Du hast noch keine Karten eingetragen.</li> : null}
                  {issues.emptyCards ? (
                    <li>Mindestens ein Karteneintrag hat noch keine Karte.</li>
                  ) : null}
                  {issues.noInterpretation ? (
                    <li>Du hast noch keine Deutung geschrieben.</li>
                  ) : null}
                </ul>
                <p>
                  Die Übung wirkt am besten, wenn du zuerst selbst deutest. Möchtest du die Wahrheit
                  trotzdem schon aufdecken?
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Zurück zur Deutung</AlertDialogCancel>
            <AlertDialogAction onClick={startReveal}>Trotzdem aufdecken</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
