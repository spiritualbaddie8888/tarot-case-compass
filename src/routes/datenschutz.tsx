import { createFileRoute } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useState } from "react";

import { LegalPage, LegalSection, OperatorPlaceholder } from "@/components/site/legal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { clearAllProgress } from "@/lib/progress/store";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz – easytarot" },
      {
        name: "description",
        content:
          "Datenschutzhinweise von easytarot: Übungseinträge bleiben lokal in deinem Browser, ohne Konto, Tracking oder Werbung.",
      },
      { property: "og:title", content: "Datenschutz – easytarot" },
      {
        property: "og:description",
        content:
          "Übungseinträge bleiben lokal in deinem Browser – ohne Konto, Tracking oder Werbung.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DatenschutzPage,
});

function DeleteLocalData() {
  const { ready, saveState } = useProgress();
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="space-y-3">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button type="button" variant="outline" size="touch" disabled={!ready}>
            <Trash2 aria-hidden="true" />
            Alle lokalen Einträge löschen
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">
              Alle Übungseinträge löschen?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Sämtliche Karten, Deutungen, eigenen Fragen und aufgedeckten Auflösungen werden aus
              diesem Browser entfernt. Das lässt sich nicht rückgängig machen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                clearAllProgress();
                setDeleted(true);
              }}
            >
              Alles löschen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p aria-live="polite" className="text-sm">
        {deleted && saveState === "saved" ? (
          <span className="text-gold">Alle lokalen Einträge wurden gelöscht.</span>
        ) : null}
        {deleted && saveState === "error" ? (
          <span className="text-destructive">
            Die Einträge konnten nicht gelöscht werden, weil dein Browser den Zugriff auf den
            lokalen Speicher verweigert.
          </span>
        ) : null}
      </p>
    </div>
  );
}

function DatenschutzPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Datenschutz">
      <LegalSection title="Das Wichtigste in Kürze">
        <p>
          easytarot funktioniert ohne Konto und ohne Anmeldung. Deine Übungseinträge werden nicht an
          uns übertragen, sondern ausschließlich in deinem eigenen Browser gespeichert. Wir setzen
          keine Analyse-Werkzeuge, keine Werbe-Tracker und keine Cookies zu Marketingzwecken ein.
        </p>
      </LegalSection>

      <LegalSection title="Verantwortliche Stelle">
        <OperatorPlaceholder>
          Name, Anschrift und Kontaktdaten der für die Datenverarbeitung verantwortlichen Person
          oder Firma sowie – falls vorhanden – der oder des Datenschutzbeauftragten.
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Lokal gespeicherte Übungseinträge">
        <p>
          Damit deine Arbeit nach dem Neuladen oder erneuten Öffnen der Seite erhalten bleibt,
          speichert easytarot folgende Angaben im lokalen Speicher deines Browsers (Local Storage):
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>die von dir eingetragenen Karten samt Lage, Position und Notizen,</li>
          <li>deine Deutungen,</li>
          <li>deine eigenen Zusatzfragen,</li>
          <li>welche Fälle du abgeschlossen und welche Auflösungen du aufgedeckt hast.</li>
        </ul>
        <p>
          Diese Daten verlassen dein Gerät nicht. Sie sind nur in diesem Browser auf diesem Gerät
          verfügbar und werden nicht mit anderen Geräten abgeglichen. Du kannst sie jederzeit selbst
          löschen – über die Einstellungen deines Browsers oder direkt hier:
        </p>
        <DeleteLocalData />
      </LegalSection>

      <LegalSection title="Aufdecken einer Auflösung">
        <p>
          Wenn du auf „Wahrheit aufdecken“ klickst, fragt die Seite die vorbereitete Auflösung beim
          Server ab. Dabei wird lediglich übermittelt, um welchen Fall und welche Frage es geht.
          Deine Karten und Deutungen werden dabei nicht übertragen.
        </p>
      </LegalSection>

      <LegalSection title="Hosting und Server-Protokolle">
        <p>
          Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige
          Verbindungsdaten (zum Beispiel IP-Adresse, Zeitpunkt des Abrufs und angefragte Seite), um
          die Seite ausliefern zu können.
        </p>
        <OperatorPlaceholder>
          Name und Sitz des Hosting-Anbieters, Rechtsgrundlage, Speicherdauer der Protokolldaten und
          Hinweis auf einen Vertrag zur Auftragsverarbeitung.
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Schriften, Cookies und Dienste Dritter">
        <p>
          Die verwendeten Schriften werden direkt von dieser Website ausgeliefert; es werden dafür
          keine Verbindungen zu externen Schrift-Diensten aufgebaut. easytarot bindet standardmäßig
          keine Analyse-, Werbe- oder Social-Media-Dienste ein und setzt keine Cookies.
        </p>
      </LegalSection>

      <LegalSection title="Deine Rechte">
        <p>
          Dir stehen nach der Datenschutz-Grundverordnung insbesondere die Rechte auf Auskunft,
          Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch sowie ein
          Beschwerderecht bei einer Aufsichtsbehörde zu.
        </p>
        <OperatorPlaceholder>
          Kontaktweg für Datenschutzanfragen und zuständige Aufsichtsbehörde.
        </OperatorPlaceholder>
      </LegalSection>

      <LegalSection title="Hinweis zu Tarot">
        <p>
          Tarot wird auf easytarot zur persönlichen Reflexion und Unterhaltung genutzt. Die Inhalte
          sind kein Ersatz für medizinische, rechtliche oder finanzielle Beratung durch
          entsprechende Fachleute. Alle Fälle sind frei erfunden.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
