import { createFileRoute } from "@tanstack/react-router";

import { OperatorPlaceholder, TextPage, TextSection } from "@/components/site/legal";

export const Route = createFileRoute("/imprint")({
  head: () => ({
    meta: [
      { title: "Imprint – easytarot" },
      { name: "description", content: "Imprint and provider information for easytarot." },
      { property: "og:title", content: "Imprint – easytarot" },
      { property: "og:description", content: "Imprint and provider information for easytarot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ImprintPage,
});

function ImprintPage() {
  return (
    <TextPage label="Legal" title="Imprint">
      <TextSection title="Provider">
        <OperatorPlaceholder>
          Full name or company name, legal form and postal address (street, number, postcode, city,
          country).
        </OperatorPlaceholder>
      </TextSection>

      <TextSection title="Contact">
        <OperatorPlaceholder>
          Email address and telephone number, or another way to get in touch quickly.
        </OperatorPlaceholder>
      </TextSection>

      <TextSection title="Representatives and register details">
        <OperatorPlaceholder>
          If applicable: authorised representative(s), register court and number, VAT identification
          number.
        </OperatorPlaceholder>
      </TextSection>

      <TextSection title="Responsible for content">
        <OperatorPlaceholder>
          Name and address of the person responsible for the content.
        </OperatorPlaceholder>
      </TextSection>

      <TextSection title="About the content">
        <p>
          All people, situations and truths shown on easytarot are fictional and exist only for
          practising Tarot interpretation. Any resemblance to real people is coincidental.
        </p>
        <p>
          Tarot is used here for reflection and entertainment. The content does not replace advice
          from medical, legal or financial professionals.
        </p>
      </TextSection>
    </TextPage>
  );
}
