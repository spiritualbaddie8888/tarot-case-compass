import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection, OperatorPlaceholder } from "@/components/site/legal";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – easytarot" },
      { name: "description", content: "Impressum und Anbieterkennzeichnung von easytarot." },
      { property: "og:title", content: "Impressum – easytarot" },
      { property: "og:description", content: "Impressum und Anbieterkennzeichnung von easytarot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ImpressumPage,
});

function ImpressumPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Impressum">
      <LegalSection title="Angaben zum Anbieter">
        <OperatorPlaceholder>
          Vollständiger Name bzw. Firmenname, Rechtsform und ladungsfähige Anschrift (Straße,
          Hausnummer, Postleitzahl, Ort, Land).
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Kontakt">
        <OperatorPlaceholder>
          E-Mail-Adresse und Telefonnummer oder ein anderer Weg zur schnellen Kontaktaufnahme.
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Vertretungsberechtigte und Registerangaben">
        <OperatorPlaceholder>
          Falls zutreffend: vertretungsberechtigte Person(en), Registergericht und Registernummer,
          Umsatzsteuer-Identifikationsnummer.
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Verantwortlich für den Inhalt">
        <OperatorPlaceholder>
          Name und Anschrift der inhaltlich verantwortlichen Person.
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Hinweis zu den Inhalten">
        <p>
          Alle auf easytarot dargestellten Personen, Situationen und Auflösungen sind frei erfunden
          und dienen ausschließlich dem Üben der Tarot-Deutung. Ähnlichkeiten mit realen Personen
          sind zufällig.
        </p>
        <p>
          Tarot wird hier zur persönlichen Reflexion und Unterhaltung eingesetzt. Die Inhalte
          ersetzen keine medizinische, rechtliche oder finanzielle Beratung durch entsprechende
          Fachleute.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
