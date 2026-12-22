import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Check, RotateCcw } from "lucide-react";
import { useState } from "react";

import { ExtraQuestions } from "@/components/reading/extra-questions";
import { ReadingEditor } from "@/components/reading/reading-editor";
import { RevealPanel } from "@/components/reading/reveal-panel";
import { SaveIndicator, StorageAlerts } from "@/components/reading/save-indicator";
import { Eyebrow, MoonPhases, OrnamentDivider } from "@/components/site/ornaments";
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
import { Button } from "@/components/ui/button";
import { useCaseProgress, type CaseProgressApi } from "@/hooks/use-progress";
import { getCaseBySlug, type CaseQuestion, type TarotCase } from "@/lib/cases";
import { EMPTY_READING, hasCaseContent } from "@/lib/progress/schema";

export const Route = createFileRoute("/cases/$slug")({
  loader: ({ params }) => {
    const tarotCase = getCaseBySlug(params.slug);
    if (!tarotCase) throw notFound();
    return { tarotCase };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Fall nicht gefunden – easytarot" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { tarotCase } = loaderData;
    const title = `${tarotCase.name}, ${tarotCase.age} – ${tarotCase.categoryLabel} | easytarot`;
    return {
      meta: [
        { title },
        { name: "description", content: tarotCase.preview },
        { property: "og:title", content: title },
        { property: "og:description", content: tarotCase.preview },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CasePage,
  notFoundComponent: CaseNotFound,
  errorComponent: CaseError,
});

function CaseNotFound() {
  const { slug } = Route.useParams();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-20 text-center">
      <MoonPhases />
      <h1 className="mt-8 text-5xl">Diesen Fall gibt es nicht</h1>
      <p className="mt-4 text-muted-foreground">
        Unter „{slug}“ ist kein Übungsfall hinterlegt. Vielleicht enthält die Adresse einen
        Tippfehler.
      </p>
      <Button asChild size="touch" className="mt-8">
        <Link to="/cases">Alle Fälle ansehen</Link>
      </Button>
    </div>
  );
}

function CaseError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div
      role="alert"
      className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-20 text-center"
    >
      <h1 className="text-4xl">Der Fall konnte nicht geladen werden</h1>
      <p className="mt-4 text-muted-foreground">
        Es ist ein unerwarteter Fehler aufgetreten. Deine gespeicherten Einträge sind davon nicht
        betroffen.
      </p>
      <Button asChild size="touch" className="mt-8">
        <Link to="/cases">Zurück zur Übersicht</Link>
      </Button>
    </div>
  );
}

const INSTRUCTIONS = [
  "Lies die Situation und die Frage in Ruhe durch.",
  "Mische dein eigenes Tarot-Deck und ziehe so viele Karten, wie du für die Frage legen möchtest.",
  "Trage jede gezogene Karte ein – mit Lage (aufrecht oder umgekehrt) und, wenn du magst, ihrer Position in der Legung.",
  "Schreibe deine Deutung auf. Erst danach deckst du die Wahrheit auf und vergleichst.",
];

function OriginalQuestion({
  tarotCase,
  question,
  number,
  api,
}: {
  tarotCase: TarotCase;
  question: CaseQuestion;
  number: number;
  api: CaseProgressApi;
}) {
  const [showErrors, setShowErrors] = useState(false);
  const reading = api.progress.readings[question.id] ?? EMPTY_READING;
  const total = tarotCase.questions.length;

  return (
    <section
      aria-labelledby={`frage-${question.id}-titel`}
      className="rounded-xl border border-border bg-card p-5 sm:p-8"
    >
      <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
        {total > 1 ? `Frage ${number} von ${total}` : "Die Frage"} · mit vorbereiteter Auflösung
      </p>
      <h3 id={`frage-${question.id}-titel`} className="mt-3 text-3xl leading-snug sm:text-4xl">
        {question.text}
      </h3>

      <div className="mt-8">
        <ReadingEditor
          idPrefix={`frage-${question.id}`}
          reading={reading}
          onChange={(next) => api.setReading(question.id, next)}
          showErrors={showErrors}
        />
      </div>

      <div className="mt-8">
        <RevealPanel
          caseSlug={tarotCase.slug}
          questionId={question.id}
          reading={reading}
          revealed={api.progress.revealed[question.id] === true}
          ready={api.ready}
          onRevealed={() => api.markRevealed(question.id)}
          onIncompleteAttempt={() => setShowErrors(true)}
        />
      </div>
    </section>
  );
}

/** German genitive of a first name: "Annas", but "Thomas’". */
function possessive(name: string): string {
  return /[sßxz]$/i.test(name) ? `${name}’` : `${name}s`;
}

function CasePage() {
  const { tarotCase } = Route.useLoaderData();
  const api = useCaseProgress(tarotCase.slug);
  // Remount the workspace after a reset so revealed truths are hidden again.
  const [resetCount, setResetCount] = useState(0);
  const hasContent = hasCaseContent(api.progress) || api.progress.completed;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        to="/cases"
        className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Alle Fälle
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <Eyebrow className="text-lavender">{tarotCase.categoryLabel}</Eyebrow>
          {api.progress.completed ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 px-2.5 py-0.5 text-xs text-gold">
              <Check className="size-3" aria-hidden="true" />
              Abgeschlossen
            </span>
          ) : null}
        </div>
        <h1 className="mt-3 text-5xl sm:text-6xl">
          {tarotCase.name}
          <span className="text-muted-foreground">, {tarotCase.age}</span>
        </h1>
        <OrnamentDivider className="mt-6 justify-start" />
      </header>

      <div className="mt-8">
        <StorageAlerts />
      </div>

      <section aria-labelledby="situation-titel" className="mt-6">
        <h2 id="situation-titel" className="text-3xl">
          Die Situation
        </h2>
        <div className="mt-4 space-y-4 text-lg leading-relaxed">
          {tarotCase.situation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {tarotCase.notice ? (
          <p
            role="note"
            className="mt-6 rounded-lg border border-lavender/50 bg-lavender/10 p-4 text-sm leading-relaxed"
          >
            {tarotCase.notice}
          </p>
        ) : null}
      </section>

      <section
        aria-labelledby="anleitung-titel"
        className="mt-10 rounded-xl border border-border bg-surface/60 p-5 sm:p-7"
      >
        <h2 id="anleitung-titel" className="text-2xl">
          So gehst du vor
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {INSTRUCTIONS.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span
                aria-hidden="true"
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-sm text-gold"
              >
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <div key={resetCount}>
        <section aria-labelledby="fragen-titel" className="mt-14">
          <h2 id="fragen-titel" className="text-3xl sm:text-4xl">
            {possessive(tarotCase.name)} {tarotCase.questions.length > 1 ? "Fragen" : "Frage"} an
            die Karten
          </h2>
          <div className="mt-6 space-y-8">
            {tarotCase.questions.map((question, index) => (
              <OriginalQuestion
                key={question.id}
                tarotCase={tarotCase}
                question={question}
                number={index + 1}
                api={api}
              />
            ))}
          </div>
        </section>

        <div className="mt-16">
          <ExtraQuestions api={api} />
        </div>
      </div>

      <section
        aria-label="Fall abschließen"
        className="mt-16 flex flex-col gap-3 border-t border-border/70 pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <Button
          type="button"
          size="touch"
          variant={api.progress.completed ? "outline" : "default"}
          disabled={!api.ready}
          aria-pressed={api.progress.completed}
          onClick={() => api.setCompleted(!api.progress.completed)}
        >
          <Check aria-hidden="true" />
          {api.progress.completed ? "Als offen markieren" : "Fall als abgeschlossen markieren"}
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              type="button"
              size="touch"
              variant="ghost"
              disabled={!api.ready || !hasContent}
              className="text-muted-foreground"
            >
              <RotateCcw aria-hidden="true" />
              Fall zurücksetzen
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="font-display text-2xl">
                Diesen Fall zurücksetzen?
              </AlertDialogTitle>
              <AlertDialogDescription>
                Alle Karten, Deutungen und eigenen Fragen zu diesem Fall werden aus deinem Browser
                gelöscht, und die Auflösung wird wieder verborgen. Das lässt sich nicht rückgängig
                machen.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Abbrechen</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  api.reset();
                  setResetCount((count) => count + 1);
                }}
              >
                Fall zurücksetzen
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>

      <SaveIndicator />
    </div>
  );
}
