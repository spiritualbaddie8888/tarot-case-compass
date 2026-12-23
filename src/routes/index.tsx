import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "easytarot – Learn Tarot. Play. Discover." },
      {
        name: "description",
        content:
          "Understand the cards through real-life situations. A minimalist Tarot learning game you play with your own deck.",
      },
      { property: "og:title", content: "easytarot – Learn Tarot. Play. Discover." },
      {
        property: "og:description",
        content: "Understand the cards through real-life situations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
      <h1 className="text-6xl leading-[0.95] tracking-tighter sm:text-8xl">
        Learn Tarot.
        <span className="block font-light">Play. Discover.</span>
      </h1>
      <p className="mt-7 text-muted-foreground">
        Understand the cards through real-life situations.
      </p>
      <Button asChild size="xl" className="mt-12 max-w-xs">
        <Link to="/play">Start game</Link>
      </Button>
    </div>
  );
}
