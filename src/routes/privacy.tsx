import { createFileRoute } from "@tanstack/react-router";

import { ResetProgress } from "@/components/game/storage-status";
import { OperatorPlaceholder, TextPage, TextSection } from "@/components/site/legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy – easytarot" },
      {
        name: "description",
        content:
          "Privacy at easytarot: your game progress stays in your browser, with no account, tracking or advertising.",
      },
      { property: "og:title", content: "Privacy Policy – easytarot" },
      {
        property: "og:description",
        content: "Your game progress stays in your browser – no account, tracking or advertising.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <TextPage label="Legal" title="Privacy Policy">
      <TextSection title="In short">
        <p>
          easytarot works without an account or sign-in. What you enter is not sent to us; it is
          stored only in your own browser. We use no analytics, no advertising trackers and no
          marketing cookies.
        </p>
      </TextSection>

      <TextSection title="Controller">
        <OperatorPlaceholder>
          Name, address and contact details of the person or company responsible for data processing
          and, if there is one, of the data protection officer.
        </OperatorPlaceholder>
      </TextSection>

      <TextSection title="Progress saved in your browser">
        <p>
          So that your game is still there after a reload or a later visit, easytarot keeps the
          following in your browser’s Local Storage:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>the level you are on and the levels you have completed,</li>
          <li>the cards you entered, with orientation, position and notes,</li>
          <li>your interpretations,</li>
          <li>your own additional questions,</li>
          <li>which truths you have revealed.</li>
        </ul>
        <p>
          This data does not leave your device. It exists only in this browser on this device and is
          not synced to other devices or browsers. You can delete it at any time in your browser
          settings or right here:
        </p>
        <ResetProgress />
      </TextSection>

      <TextSection title="Revealing a truth">
        <p>
          When you press “Reveal the truth”, the site asks the server for the prepared truth. Only
          the level and the question are sent. Your cards and interpretations are not transmitted.
        </p>
      </TextSection>

      <TextSection title="Hosting and server logs">
        <p>
          When you open the website, the hosting provider processes technically necessary connection
          data (for example IP address, time of the request and the page requested) in order to
          deliver the site.
        </p>
        <OperatorPlaceholder>
          Name and location of the hosting provider, legal basis, retention period of log data and
          reference to a data processing agreement.
        </OperatorPlaceholder>
      </TextSection>

      <TextSection title="Fonts, cookies and third-party services">
        <p>
          The font is delivered by this website itself; no connection to an external font service is
          made. easytarot includes no analytics, advertising or social media services and sets no
          cookies.
        </p>
      </TextSection>

      <TextSection title="Your rights">
        <p>
          Under the General Data Protection Regulation you have, in particular, the rights of
          access, rectification, erasure, restriction of processing and objection, and the right to
          lodge a complaint with a supervisory authority.
        </p>
        <OperatorPlaceholder>
          Contact for privacy requests and the competent supervisory authority.
        </OperatorPlaceholder>
      </TextSection>
    </TextPage>
  );
}
