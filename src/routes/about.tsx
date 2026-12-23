import { createFileRoute } from "@tanstack/react-router";

import { TextPage, TextSection } from "@/components/site/legal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About – easytarot" },
      {
        name: "description",
        content:
          "easytarot is a Tarot learning game: practise reading the cards on fictional cases with your own physical deck.",
      },
      { property: "og:title", content: "About – easytarot" },
      {
        property: "og:description",
        content: "Practise reading Tarot on fictional cases with your own physical deck.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <TextPage label="The idea" title="About">
      <TextSection title="A game for learning Tarot">
        <p>
          easytarot lets you practise reading the cards on real-life situations. You read a case,
          draw from your own physical deck, write your interpretation and then reveal what was
          really happening.
        </p>
      </TextSection>
      <TextSection title="Fictional cases">
        <p>
          Every person, situation and truth in the game is invented for practice. Any resemblance to
          real people is coincidental.
        </p>
      </TextSection>
      <TextSection title="Your deck, your reading">
        <p>
          The game does not draw cards and does not interpret them for you. There is no account:
          your entries are saved in your browser on this device only.
        </p>
      </TextSection>
      <TextSection title="What Tarot is not">
        <p>
          Tarot is used here for reflection and entertainment. It cannot diagnose illnesses or
          predict outcomes, and it does not replace advice from medical, legal or financial
          professionals.
        </p>
      </TextSection>
    </TextPage>
  );
}
