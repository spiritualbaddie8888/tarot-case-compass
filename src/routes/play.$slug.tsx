import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect } from "react";

import { FlipCard, LOADING_FACE } from "@/components/game/flip-card";
import { LevelFace, LoadingFace } from "@/components/game/level-faces";
import { SaveNote, StorageAlerts } from "@/components/game/storage-status";
import { Button } from "@/components/ui/button";
import { useCaseProgress } from "@/hooks/use-progress";
import { getCaseBySlug, levelLabel } from "@/lib/cases";
import { resolveStage, STEP } from "@/lib/game";
import { setCurrentLevel } from "@/lib/progress/store";

interface LevelSearch {
  /** Face of the card, 1–5. Missing means the situation. */
  step?: number;
  /** Question id. Missing means the level's first prepared question. */
  q?: string;
}

export const Route = createFileRoute("/play/$slug")({
  validateSearch: (search: Record<string, unknown>): LevelSearch => {
    const result: LevelSearch = {};
    const step = Number(search["step"]);
    if (Number.isInteger(step) && step > STEP.situation && step <= STEP.truth) result.step = step;
    const q = search["q"];
    if (typeof q === "string" && q !== "" && q.length <= 64) result.q = q;
    return result;
  },
  loader: ({ params }) => {
    const tarotCase = getCaseBySlug(params.slug);
    if (!tarotCase) throw notFound();
    return { tarotCase };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Level not found – easytarot" }, { name: "robots", content: "noindex" }],
      };
    }
    const { tarotCase } = loaderData;
    const title = `Level ${String(tarotCase.level).padStart(2, "0")}: ${tarotCase.name} – easytarot`;
    return {
      meta: [
        { title },
        { name: "description", content: tarotCase.situation },
        { property: "og:title", content: title },
        { property: "og:description", content: tarotCase.situation },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: LevelPage,
  notFoundComponent: LevelNotFound,
  errorComponent: LevelError,
});

function LevelNotFound() {
  const { slug } = Route.useParams();
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-16 text-center">
      <h1 className="text-5xl leading-none">Level not found.</h1>
      <p className="mt-5 text-muted-foreground">
        There is no level called “{slug}”. The address may have a typo.
      </p>
      <Button asChild size="xl" className="mt-10">
        <Link to="/play">Back to levels</Link>
      </Button>
    </div>
  );
}

function LevelError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div
      role="alert"
      className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-16 text-center"
    >
      <h1 className="text-4xl leading-none">This level could not be loaded.</h1>
      <p className="mt-5 text-muted-foreground">
        Something unexpected went wrong. Your saved progress is not affected.
      </p>
      <Button asChild size="xl" className="mt-10">
        <Link to="/play">Back to levels</Link>
      </Button>
    </div>
  );
}

const FACE_SEPARATOR = "|";

function LevelPage() {
  const { tarotCase } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const api = useCaseProgress(tarotCase.slug);
  const firstQuestionId = tarotCase.questions[0]?.id;

  useEffect(() => {
    if (api.ready) setCurrentLevel(tarotCase.slug);
  }, [api.ready, tarotCase.slug]);

  // The face lives in the address, so reloading or the browser's back button
  // keeps the player where they were.
  const go = useCallback(
    (step: number, questionId?: string) => {
      const next: LevelSearch = {};
      if (step > STEP.situation) next.step = step;
      if (questionId !== undefined && questionId !== firstQuestionId) next.q = questionId;
      void navigate({ to: ".", search: next, resetScroll: false });
    },
    [navigate, firstQuestionId],
  );

  const stage = resolveStage(search, tarotCase, api.progress);
  // Faces past the question, and the player's own questions, depend on saved
  // progress, which is only known once the browser storage has been read.
  const needsProgress = search.q !== undefined || (search.step ?? STEP.situation) > STEP.question;
  const faceKey =
    !api.ready && needsProgress
      ? LOADING_FACE
      : [tarotCase.slug, stage.step, stage.question.id].join(FACE_SEPARATOR);

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-2">
      <div className="flex h-10 items-center justify-between text-xs font-semibold tracking-[0.2em] uppercase">
        <Link
          to="/play"
          className="-ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Levels
        </Link>
        <p data-testid="level-progress">{levelLabel(tarotCase.level)}</p>
      </div>

      <div className="mt-2 flex flex-1 flex-col">
        <StorageAlerts />
        <FlipCard
          faceKey={faceKey}
          order={tarotCase.level * 1000 + stage.index * 10 + stage.step}
          faceClassName={(key) =>
            key.split(FACE_SEPARATOR)[1] === String(STEP.truth) ? "inverse" : ""
          }
          renderFace={(key) => {
            if (key === LOADING_FACE) return <LoadingFace />;
            const [slug = "", step = "", questionId = ""] = key.split(FACE_SEPARATOR);
            return (
              <LevelFace
                key={key}
                slug={slug}
                step={Number(step)}
                questionId={questionId}
                go={go}
              />
            );
          }}
        />
      </div>
      <SaveNote />
    </div>
  );
}
