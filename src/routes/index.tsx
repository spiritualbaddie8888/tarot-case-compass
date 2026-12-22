import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Eye, Layers } from "lucide-react";

import { CaseCard } from "@/components/site/case-card";
import {
  Constellation,
  Eyebrow,
  LogoMark,
  MoonPhases,
  OrnamentDivider,
} from "@/components/site/ornaments";
import { Button } from "@/components/ui/button";
import { CASES } from "@/lib/cases";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "easytarot – Verstehe die Karten. Entdecke die Geschichte dahinter." },
      {
        name: "description",
        content:
          "Übe Tarot-Deutung an zehn fiktiven Fällen: Situation lesen, Karten aus deinem eigenen Deck legen, deuten und anschließend die vorbereitete Wahrheit aufdecken.",
      },
      {
        property: "og:title",
        content: "easytarot – Verstehe die Karten. Entdecke die Geschichte dahinter.",
      },
      {
        property: "og:description",
        content:
          "Ein stiller Übungsraum für Tarot: fiktive Fälle, dein eigenes Deck, deine Deutung – und die Auflösung auf Knopfdruck.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  {
    icon: BookOpen,
    title: "Situation lesen",
    text: "Öffne einen fiktiven Fall und lies, was die Person bewegt und welche Frage sie an die Karten stellt.",
  },
  {
    icon: Layers,
    title: "Karten interpretieren",
    text: "Ziehe Karten aus deinem eigenen Deck, trage sie ein – aufrecht oder umgekehrt – und halte deine Deutung fest.",
  },
  {
    icon: Eye,
    title: "Wahrheit aufdecken",
    text: "Erst wenn du bereit bist, enthüllst du die vorbereitete Geschichte hinter der Situation und vergleichst.",
  },
] as const;

const PREVIEW_SLUGS = ["anna", "daniel", "sarah"];

function Index() {
  const previewCases = CASES.filter((tarotCase) => PREVIEW_SLUGS.includes(tarotCase.slug));

  return (
    <>
      <section className="starfield relative overflow-hidden">
        <Constellation className="pointer-events-none absolute top-16 -left-6 hidden w-56 opacity-50 md:block" />
        <Constellation className="pointer-events-none absolute right-0 bottom-10 hidden w-64 -scale-x-100 opacity-40 lg:block" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 pt-20 pb-24 text-center sm:px-6 sm:pt-28 sm:pb-32">
          <div className="animate-rise">
            <LogoMark className="mx-auto size-12" />
            <p className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
              easy<span className="text-gold italic">tarot</span>
            </p>
          </div>
          <OrnamentDivider className="mt-8 animate-rise [animation-delay:80ms]" />
          <h1 className="mt-8 animate-rise text-5xl leading-[1.05] text-balance [animation-delay:140ms] sm:text-6xl md:text-7xl">
            Verstehe die Karten.{" "}
            <span className="text-gold italic">Entdecke die Geschichte dahinter.</span>
          </h1>
          <p className="mt-7 max-w-2xl animate-rise text-base leading-relaxed text-muted-foreground [animation-delay:220ms] sm:text-lg">
            easytarot ist dein stiller Übungsraum: Du liest fiktive Lebenssituationen, legst Karten
            aus deinem eigenen Deck und schreibst deine Deutung nieder. Danach deckst du auf, was
            wirklich hinter der Geschichte steckt.
          </p>
          <div className="mt-10 flex w-full animate-rise flex-col items-stretch justify-center gap-3 [animation-delay:300ms] sm:w-auto sm:flex-row sm:items-center">
            <Button asChild size="xl" className="shadow-(--shadow-glow)">
              <Link to="/cases">
                Training starten
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <a href="#so-funktionierts">So funktioniert’s</a>
            </Button>
          </div>
          <MoonPhases className="mt-16 animate-rise opacity-80 [animation-delay:380ms]" />
        </div>
      </section>

      <section
        id="so-funktionierts"
        aria-labelledby="so-funktionierts-titel"
        className="border-y border-border/60 bg-surface/50"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>So funktioniert’s</Eyebrow>
            <h2 id="so-funktionierts-titel" className="mt-3 text-4xl sm:text-5xl">
              Drei Schritte, ein Ritual
            </h2>
            <p className="mt-4 text-muted-foreground">
              Kein digitales Deck, keine automatische Deutung. Du arbeitest mit deinen echten Karten
              – easytarot gibt dir die Geschichten und bewahrt deine Notizen auf.
            </p>
          </div>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-xl border border-border bg-card p-7 transition-colors hover:border-gold/40"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-6 font-display text-5xl text-gold/25"
                >
                  {index + 1}
                </span>
                <span className="inline-flex size-11 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl">
                  <span className="sr-only">Schritt {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faelle-titel" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Ausgewählte Fälle</Eyebrow>
            <h2 id="faelle-titel" className="mt-3 text-4xl sm:text-5xl">
              Wessen Geschichte liest du zuerst?
            </h2>
          </div>
          <Link
            to="/cases"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-gold transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            Alle {CASES.length} Fälle ansehen
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {previewCases.map((tarotCase, index) => (
            <CaseCard key={tarotCase.id} tarotCase={tarotCase} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
