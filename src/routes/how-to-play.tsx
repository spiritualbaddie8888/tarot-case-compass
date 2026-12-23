import { createFileRoute, Link } from "@tanstack/react-router";

import { TextPage } from "@/components/site/legal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/how-to-play")({
  head: () => ({
    meta: [
      { title: "How to Play – easytarot" },
      {
        name: "description",
        content:
          "easytarot in four steps: read the situation, draw your own Tarot cards, write your interpretation, reveal the truth.",
      },
      { property: "og:title", content: "How to Play – easytarot" },
      {
        property: "og:description",
        content:
          "Read the situation, draw your own Tarot cards, write your interpretation, reveal the truth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HowToPlayPage,
});

const STEPS = [
  {
    title: "Read the situation.",
    text: "Each level is a short fictional case with one question for the cards.",
  },
  {
    title: "Draw your own physical Tarot cards.",
    text: "Shuffle your deck and draw as many cards as you like. The game never draws for you.",
  },
  {
    title: "Enter your cards and write your interpretation.",
    text: "Note each card, upright or reversed, and write down what the cards tell you.",
  },
  {
    title: "Reveal the truth and compare.",
    text: "Turn the card over to see what was really going on, then compare it with your reading.",
  },
] as const;

function HowToPlayPage() {
  return (
    <TextPage label="Four steps" title="How to Play">
      <ol className="space-y-8">
        {STEPS.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-2">
            <span aria-hidden="true" className="text-4xl font-bold tracking-tighter text-subtle">
              {index + 1}
            </span>
            <div>
              <h2 className="text-xl">{step.title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Everything you enter is saved automatically in this browser. There is no account, so your
        progress stays on this device.
      </p>
      <Button asChild size="xl" className="sm:max-w-xs">
        <Link to="/play">Start game</Link>
      </Button>
    </TextPage>
  );
}
