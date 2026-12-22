import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { useProgress } from "@/hooks/use-progress";
import type { TarotCase } from "@/lib/cases";
import { hasCaseContent } from "@/lib/progress/schema";

export function CaseCard({ tarotCase, index = 0 }: { tarotCase: TarotCase; index?: number }) {
  const { data } = useProgress();
  const progress = data.cases[tarotCase.slug];
  const status = progress?.completed
    ? "Abgeschlossen"
    : progress && hasCaseContent(progress)
      ? "Begonnen"
      : null;

  return (
    <article
      className="group relative flex animate-rise flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-(--shadow-glow)"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium tracking-[0.2em] text-lavender uppercase">
          {tarotCase.categoryLabel}
        </p>
        {status ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 px-2.5 py-0.5 text-xs text-gold">
            {progress?.completed ? <Check className="size-3" aria-hidden="true" /> : null}
            {status}
          </span>
        ) : null}
      </div>
      <h3 className="mt-4 text-3xl leading-tight">
        {tarotCase.name}
        <span className="text-muted-foreground">, {tarotCase.age}</span>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {tarotCase.preview}
      </p>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
        <span className="text-xs text-muted-foreground">
          {tarotCase.questions.length === 1 ? "1 Frage" : `${tarotCase.questions.length} Fragen`}
        </span>
        <Link
          to="/cases/$slug"
          params={{ slug: tarotCase.slug }}
          aria-label={`Fall öffnen: ${tarotCase.name}, ${tarotCase.age}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-gold transition-colors after:absolute after:inset-0 after:rounded-xl hover:text-foreground focus-visible:outline-hidden focus-visible:after:ring-2 focus-visible:after:ring-ring"
        >
          Fall öffnen
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
