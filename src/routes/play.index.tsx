import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { ResetProgress, StorageAlerts } from "@/components/game/storage-status";
import { Label } from "@/components/site/legal";
import { useProgress } from "@/hooks/use-progress";
import { CASES, LEVEL_COUNT } from "@/lib/cases";
import { STEP } from "@/lib/game";
import { getLevelStatus } from "@/lib/progress/schema";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/play/")({
  head: () => ({
    meta: [
      { title: "Levels – easytarot" },
      {
        name: "description",
        content:
          "Choose one of ten Tarot training levels, from easy to hard. Your progress is saved in this browser.",
      },
      { property: "og:title", content: "Levels – easytarot" },
      {
        property: "og:description",
        content: "Ten fictional Tarot cases, from easy to hard. Pick a level and play.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LevelsPage,
});

function LevelsPage() {
  const { data, ready } = useProgress();
  const statuses = CASES.map((tarotCase) => getLevelStatus(data.cases[tarotCase.slug]));
  const completedCount = statuses.filter((status) => status === "completed").length;

  // The level to play next: the one opened last if it is still open, else the first open one.
  const lastOpened = CASES.findIndex((tarotCase) => tarotCase.slug === data.current);
  const firstOpen = statuses.findIndex((status) => status !== "completed");
  const currentIndex =
    lastOpened !== -1 && statuses[lastOpened] !== "completed" ? lastOpened : firstOpen;

  return (
    <div className="mx-auto w-full max-w-md px-4 pt-6 pb-16">
      <StorageAlerts />
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-5xl leading-none">Levels</h1>
        <Label className="pb-1">
          <span data-testid="completed-count">
            {String(completedCount).padStart(2, "0")} / {String(LEVEL_COUNT).padStart(2, "0")}
          </span>{" "}
          completed
        </Label>
      </div>

      <ol className="mt-8 space-y-3">
        {CASES.map((tarotCase, index) => {
          const status = statuses[index] ?? "new";
          const isCurrent = ready && index === currentIndex;
          const number = String(tarotCase.level).padStart(2, "0");
          return (
            <li key={tarotCase.id}>
              <Link
                to="/play/$slug"
                params={{ slug: tarotCase.slug }}
                {...(status === "completed" ? { search: { step: STEP.truth } } : {})}
                aria-label={`Level ${number}: ${tarotCase.name}, ${tarotCase.difficulty}, ${
                  status === "completed"
                    ? "completed"
                    : status === "started"
                      ? "in progress"
                      : "not started"
                }`}
                className={cn(
                  "grid min-h-20 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border px-5 py-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isCurrent ? "inverse border-foreground" : "border-border hover:border-foreground",
                )}
              >
                <span
                  className={cn(
                    "text-3xl font-bold tracking-tighter tabular-nums",
                    status === "completed" ? "text-subtle" : "",
                  )}
                >
                  {number}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-lg font-semibold">{tarotCase.name}</span>
                  <span className="block truncate text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                    {tarotCase.difficulty} · {tarotCase.category}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase">
                  {status === "completed" ? (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      Done
                    </>
                  ) : (
                    <>
                      {status === "started" ? "Continue" : isCurrent ? "Play" : null}
                      <ArrowRight
                        className={cn("size-4", isCurrent ? "" : "text-subtle")}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="mt-10 border-t border-border pt-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Your progress is saved in this browser on this device only. It is not synced to other
          devices or browsers.
        </p>
        <ResetProgress />
      </div>
    </div>
  );
}
