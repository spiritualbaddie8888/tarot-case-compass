import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ChevronLeft, ChevronRight, Loader2, Plus } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Label } from "@/components/site/legal";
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
import { Textarea } from "@/components/ui/textarea";
import { useCaseProgress, type CaseProgressApi } from "@/hooks/use-progress";
import { getCaseBySlug, getNextCase, LEVEL_COUNT, type TarotCase } from "@/lib/cases";
import { listQuestions, STEP, stepCount, type GameQuestion } from "@/lib/game";
import type { Reading } from "@/lib/progress/schema";
import { revealTruth } from "@/lib/reveal.functions";
import { cn } from "@/lib/utils";

import { CardEntries, CardSummary } from "./card-entries";
import { QuestionDialog } from "./question-dialog";

/** Moves the card to another face of the current level. */
export type Go = (step: number, questionId?: string) => void;

interface FaceProps {
  tarotCase: TarotCase;
  question: GameQuestion;
  questions: GameQuestion[];
  api: CaseProgressApi;
  go: Go;
}

const textButton =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div role="img" aria-label={`Step ${step} of ${total}`} className="flex shrink-0 gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={cn("h-1 w-3 rounded-full", index < step ? "bg-foreground" : "bg-border")}
        />
      ))}
    </div>
  );
}

function Face({
  label,
  step,
  total,
  children,
  actions,
}: {
  label: string;
  step: number;
  total: number;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <Label className="truncate">{label}</Label>
        <StepDots step={step} total={total} />
      </div>
      <div className="mt-8 flex-1">{children}</div>
      <div className="mt-10 flex flex-col gap-3">{actions}</div>
    </>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={textButton}>
      Back
    </button>
  );
}

function saveReading(api: CaseProgressApi, question: GameQuestion, reading: Reading) {
  if (question.kind === "prepared") api.setReading(question.id, reading);
  else api.updateExtra(question.id, { reading });
}

/** Stage 1 */
function SituationFace({ tarotCase, question, go }: FaceProps) {
  return (
    <Face
      label="The situation"
      step={STEP.situation}
      total={stepCount(question)}
      actions={
        <Button type="button" size="xl" onClick={() => go(STEP.question, question.id)}>
          Continue
        </Button>
      }
    >
      <h1 className="text-5xl leading-none sm:text-6xl">
        {tarotCase.name}, {tarotCase.age}
      </h1>
      <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {tarotCase.category} · {tarotCase.difficulty}
      </p>
      <p className="mt-8 text-xl leading-relaxed">{tarotCase.situation}</p>
    </Face>
  );
}

/** Stage 2 */
function QuestionFace({ question, questions, api, go }: FaceProps) {
  const [dialog, setDialog] = useState<"add" | "edit" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const index = questions.findIndex((candidate) => candidate.id === question.id);
  const previous = questions[index - 1];
  const next = questions[index + 1];
  const own = question.kind === "own";

  return (
    <Face
      label={own ? "Your own question" : "Your question"}
      step={STEP.question}
      total={stepCount(question)}
      actions={
        <>
          <Button type="button" size="xl" onClick={() => go(STEP.cards, question.id)}>
            Continue
          </Button>
          <button type="button" className={textButton} onClick={() => setDialog("add")}>
            <Plus className="size-4" aria-hidden="true" />
            Add another question
          </button>
          <BackButton onClick={() => go(STEP.situation, question.id)} />
        </>
      }
    >
      <h1 className="text-4xl leading-[1.1] break-words sm:text-5xl">“{question.text}”</h1>

      {own ? (
        <>
          <p className="mt-6 text-sm text-muted-foreground">
            Your own questions have no prepared truth.
          </p>
          <div className="mt-2 -ml-2 flex gap-2">
            <button type="button" className={textButton} onClick={() => setDialog("edit")}>
              Edit
            </button>
            <button type="button" className={textButton} onClick={() => setConfirmDelete(true)}>
              Delete
            </button>
          </div>
        </>
      ) : null}

      {question.revealed ? (
        <button
          type="button"
          className={cn(textButton, "mt-4 -ml-2")}
          onClick={() => go(STEP.truth, question.id)}
        >
          See the truth
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      ) : null}

      {questions.length > 1 ? (
        <div className="mt-8 flex items-center justify-between rounded-xl border border-border">
          <button
            type="button"
            className={textButton + " size-12 px-0"}
            disabled={!previous}
            aria-label="Previous question"
            onClick={() => previous && go(STEP.question, previous.id)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase">
            Question {index + 1} of {questions.length}
          </p>
          <button
            type="button"
            className={textButton + " size-12 px-0"}
            disabled={!next}
            aria-label="Next question"
            onClick={() => next && go(STEP.question, next.id)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <QuestionDialog
        open={dialog !== null}
        onOpenChange={(open) => {
          if (!open) setDialog(null);
        }}
        mode={dialog === "edit" ? "edit" : "add"}
        initialText={dialog === "edit" ? question.text : ""}
        onSubmit={(text) => {
          if (dialog === "edit") {
            api.updateExtra(question.id, { text });
            setDialog(null);
          } else {
            const id = api.addExtra(text);
            setDialog(null);
            go(STEP.question, id);
          }
        }}
      />

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent className="rounded-2xl border-foreground">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl">Delete this question?</AlertDialogTitle>
            <AlertDialogDescription>
              The question is removed from this browser together with its cards and your
              interpretation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                api.removeExtra(question.id);
                go(STEP.question);
              }}
            >
              Delete question
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Face>
  );
}

/** Stage 3 */
function CardsFace({ question, api, go }: FaceProps) {
  return (
    <Face
      label="Your tarot reading"
      step={STEP.cards}
      total={stepCount(question)}
      actions={
        <>
          <Button type="button" size="xl" onClick={() => go(STEP.interpretation, question.id)}>
            Continue
          </Button>
          <BackButton onClick={() => go(STEP.question, question.id)} />
        </>
      }
    >
      <h1 className="text-4xl leading-none sm:text-5xl">Draw your cards.</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Use your physical Tarot deck and enter the cards you have drawn.
      </p>
      <div className="mt-8">
        <CardEntries
          idPrefix={question.id}
          reading={question.reading}
          onChange={(reading) => saveReading(api, question, reading)}
        />
      </div>
    </Face>
  );
}

function truthQueryOptions(
  reveal: (options: {
    data: { caseSlug: string; questionId: string };
  }) => ReturnType<typeof revealTruth>,
  caseSlug: string,
  questionId: string,
) {
  return {
    queryKey: ["truth", caseSlug, questionId] as const,
    queryFn: () => reveal({ data: { caseSlug, questionId } }),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  };
}

/** Stage 4 */
function InterpretationFace({ tarotCase, question, api, go }: FaceProps) {
  const reveal = useServerFn(revealTruth);
  const queryClient = useQueryClient();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fieldId = `${question.id}-interpretation`;
  const own = question.kind === "own";

  // The truth is requested from the server only on this explicit click.
  const request = useMutation({
    mutationFn: () =>
      queryClient.fetchQuery(truthQueryOptions(reveal, tarotCase.slug, question.id)),
    onSuccess: (result) => {
      if (!result.found) return;
      api.markRevealed(question.id);
      go(STEP.truth, question.id);
    },
  });

  const missing = request.data?.found === false;
  const hasCards = question.reading.cards.some((card) => card.cardId !== "");
  const hasText = question.reading.interpretation.trim() !== "";

  const onReveal = () => {
    if (question.revealed) {
      go(STEP.truth, question.id);
    } else if (!hasCards || !hasText) {
      setConfirmOpen(true);
    } else {
      request.mutate();
    }
  };

  return (
    <Face
      label="Your interpretation"
      step={STEP.interpretation}
      total={stepCount(question)}
      actions={
        <>
          {request.isError ? (
            <p role="alert" className="text-sm font-semibold">
              The truth could not be loaded. Check your connection and try again. Your entries are
              saved.
            </p>
          ) : null}
          {missing ? (
            <p role="alert" className="text-sm font-semibold">
              There is no prepared truth for this question.
            </p>
          ) : null}
          {own ? (
            <Button type="button" size="xl" onClick={() => go(STEP.question, question.id)}>
              Done
            </Button>
          ) : (
            <Button
              type="button"
              size="xl"
              onClick={onReveal}
              disabled={!api.ready || request.isPending || missing}
            >
              {request.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
              {question.revealed ? "See the truth" : "Reveal the truth"}
            </Button>
          )}
          <BackButton onClick={() => go(STEP.cards, question.id)} />
        </>
      }
    >
      <h1 className="text-4xl leading-none sm:text-5xl">
        <label htmlFor={fieldId}>What do the cards tell you?</label>
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">“{question.text}”</p>
      <Textarea
        id={fieldId}
        value={question.reading.interpretation}
        onChange={(event) =>
          saveReading(api, question, { ...question.reading, interpretation: event.target.value })
        }
        placeholder="Write your interpretation here…"
        maxLength={20000}
        className="mt-6 min-h-72 resize-y rounded-xl border-input bg-background p-4 text-base leading-relaxed shadow-none placeholder:text-muted-foreground focus-visible:ring-2 md:text-base"
      />
      {own ? (
        <p className="mt-3 text-sm text-muted-foreground">
          This is your own question, so there is no prepared truth to reveal.
        </p>
      ) : null}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="rounded-2xl border-foreground">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl">Reveal already?</AlertDialogTitle>
            <AlertDialogDescription>
              {!hasCards && !hasText
                ? "You have not entered any cards or written an interpretation yet."
                : !hasCards
                  ? "You have not entered any cards yet."
                  : "You have not written an interpretation yet."}{" "}
              The game works best when you read the cards first.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep reading</AlertDialogCancel>
            <AlertDialogAction onClick={() => request.mutate()}>Reveal anyway</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Face>
  );
}

/** Stage 5 */
function TruthFace({ tarotCase, question, questions, api, go }: FaceProps) {
  const reveal = useServerFn(revealTruth);
  const [addOpen, setAddOpen] = useState(false);
  // Truths are never stored in the browser, so a revisit asks the server again.
  const query = useQuery({
    ...truthQueryOptions(reveal, tarotCase.slug, question.id),
    enabled: api.ready && question.revealed,
  });
  const truth = query.data?.found ? query.data.truth : null;
  const next = getNextCase(tarotCase);
  const interpretation = question.reading.interpretation.trim();

  return (
    <Face
      label={`Level ${String(tarotCase.level).padStart(2, "0")} · ${tarotCase.name}`}
      step={STEP.truth}
      total={stepCount(question)}
      actions={
        <>
          {next ? (
            <Button asChild size="xl">
              <Link to="/play/$slug" params={{ slug: next.slug }}>
                Next level
              </Link>
            </Button>
          ) : (
            <p className="text-center text-sm font-semibold">
              You have reached the last of {LEVEL_COUNT} levels.
            </p>
          )}
          <Button asChild size="xl" variant="outline">
            <Link to="/play">Back to levels</Link>
          </Button>
          <button type="button" className={textButton} onClick={() => setAddOpen(true)}>
            <Plus className="size-4" aria-hidden="true" />
            Add another question
          </button>
          {questions.length > 1 ? (
            <button
              type="button"
              className={textButton}
              onClick={() => go(STEP.question, question.id)}
            >
              All questions
            </button>
          ) : null}
        </>
      }
    >
      <h1 className="text-5xl leading-none sm:text-6xl">The Truth</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">“{question.text}”</p>

      <div className="mt-8" aria-live="polite">
        {truth ? (
          <div data-testid="truth" className="space-y-4 text-xl leading-relaxed">
            {truth.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {truth.notice ? (
              <p role="note" className="rounded-xl border border-foreground p-4 text-sm">
                {truth.notice}
              </p>
            ) : null}
          </div>
        ) : query.isError || query.data?.found === false ? (
          <div role="alert" className="space-y-4">
            <p className="font-semibold">
              The truth could not be loaded. Check your connection and try again.
            </p>
            <Button
              type="button"
              size="touch"
              variant="outline"
              onClick={() => void query.refetch()}
            >
              Try again
            </Button>
          </div>
        ) : (
          <div className="space-y-3" role="status">
            <span className="sr-only">Loading the truth…</span>
            <div className="h-5 w-full animate-pulse rounded bg-muted" />
            <div className="h-5 w-11/12 animate-pulse rounded bg-muted" />
            <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        )}
      </div>

      <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
        Compare your interpretation with the actual situation.
      </p>

      <section aria-label="Your reading" className="mt-4 rounded-2xl border border-border p-4">
        <div className="flex items-center justify-between gap-3">
          <Label>Your reading</Label>
          <button
            type="button"
            className={cn(textButton, "-my-2 -mr-2")}
            onClick={() => go(STEP.interpretation, question.id)}
          >
            Edit
          </button>
        </div>
        <div className="mt-3">
          <CardSummary reading={question.reading} />
        </div>
        <p className="mt-4 leading-relaxed break-words whitespace-pre-wrap">
          {interpretation !== "" ? (
            interpretation
          ) : (
            <span className="text-muted-foreground">No interpretation written.</span>
          )}
        </p>
      </section>

      <QuestionDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        mode="add"
        onSubmit={(text) => {
          const id = api.addExtra(text);
          setAddOpen(false);
          go(STEP.question, id);
        }}
      />
    </Face>
  );
}

export function LoadingFace() {
  return (
    <div role="status" className="flex flex-1 flex-col">
      <span className="sr-only">Loading your progress…</span>
      <div className="h-3 w-28 animate-pulse rounded bg-muted" />
      <div className="mt-10 h-10 w-3/4 animate-pulse rounded bg-muted" />
      <div className="mt-6 h-4 w-full animate-pulse rounded bg-muted" />
      <div className="mt-3 h-4 w-5/6 animate-pulse rounded bg-muted" />
      <div className="mt-auto h-14 w-full animate-pulse rounded-xl bg-muted" />
    </div>
  );
}

/**
 * One face of the level card. It reads its own level and progress, so the
 * outgoing face keeps rendering correctly while the card turns to a new one.
 */
export function LevelFace({
  slug,
  step,
  questionId,
  go,
}: {
  slug: string;
  step: number;
  questionId: string;
  go: Go;
}) {
  const api = useCaseProgress(slug);
  const tarotCase = getCaseBySlug(slug);
  if (!tarotCase) return null;
  const questions = listQuestions(tarotCase, api.progress);
  const question = questions.find((candidate) => candidate.id === questionId);
  // The question was just deleted; the card is already turning away from it.
  if (!question) return null;

  const props: FaceProps = { tarotCase, question, questions, api, go };
  switch (step) {
    case STEP.question:
      return <QuestionFace {...props} />;
    case STEP.cards:
      return <CardsFace {...props} />;
    case STEP.interpretation:
      return <InterpretationFace {...props} />;
    case STEP.truth:
      return <TruthFace {...props} />;
    default:
      return <SituationFace {...props} />;
  }
}
