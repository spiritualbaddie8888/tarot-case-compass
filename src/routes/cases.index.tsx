import { createFileRoute, Link } from "@tanstack/react-router";

import { CaseCard } from "@/components/site/case-card";
import { Eyebrow, OrnamentDivider } from "@/components/site/ornaments";
import { CASES, CATEGORIES, isCategoryKey } from "@/lib/cases";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cases/")({
  validateSearch: (search: Record<string, unknown>): { kategorie?: string } => {
    const value = search["kategorie"];
    return typeof value === "string" && value !== "" ? { kategorie: value } : {};
  },
  head: () => ({
    meta: [
      { title: "Alle Fälle – easytarot" },
      {
        name: "description",
        content:
          "Zehn fiktive Tarot-Übungsfälle zu Liebe, Familie, Freundschaft, Beruf, Finanzen und Vertrauen. Wähle einen Fall und beginne deine Legung.",
      },
      { property: "og:title", content: "Alle Fälle – easytarot" },
      {
        property: "og:description",
        content:
          "Zehn fiktive Lebenssituationen zum Üben der Tarot-Deutung – mit vorbereiteter Auflösung.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CasesPage,
});

const chipClass =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function CasesPage() {
  const { kategorie } = Route.useSearch();
  const active = isCategoryKey(kategorie) ? kategorie : null;
  const visibleCases = active
    ? CASES.filter((tarotCase) => tarotCase.categories.includes(active))
    : CASES;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>Übungsfälle</Eyebrow>
        <h1 className="mt-3 text-5xl sm:text-6xl">Die Fälle</h1>
        <p className="mt-5 text-muted-foreground">
          Zehn erfundene Menschen, zehn offene Fragen. Wähle einen Fall, lege deine Karten und finde
          heraus, wie nah deine Deutung der Wahrheit kommt.
        </p>
        <OrnamentDivider className="mt-8" />
      </div>

      <nav
        aria-label="Nach Kategorie filtern"
        className="mt-10 flex flex-wrap justify-center gap-2"
      >
        <Link
          to="/cases"
          aria-current={active === null ? "true" : undefined}
          className={cn(
            chipClass,
            active === null
              ? "border-gold bg-gold/15 text-gold"
              : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground",
          )}
        >
          Alle
        </Link>
        {CATEGORIES.map((category) => (
          <Link
            key={category.key}
            to="/cases"
            search={{ kategorie: category.key }}
            aria-current={active === category.key ? "true" : undefined}
            className={cn(
              chipClass,
              active === category.key
                ? "border-gold bg-gold/15 text-gold"
                : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground",
            )}
          >
            {category.label}
          </Link>
        ))}
      </nav>

      <p className="mt-8 text-center text-sm text-muted-foreground" aria-live="polite">
        {visibleCases.length === 1 ? "1 Fall" : `${visibleCases.length} Fälle`}
        {active ? " in dieser Kategorie" : ""}
      </p>

      {visibleCases.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((tarotCase, index) => (
            <CaseCard key={tarotCase.id} tarotCase={tarotCase} index={index} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-center text-muted-foreground">
          In dieser Kategorie gibt es noch keine Fälle.
        </p>
      )}
    </div>
  );
}
