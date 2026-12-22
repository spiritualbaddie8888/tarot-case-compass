import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";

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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CaseProgressApi } from "@/hooks/use-progress";
import type { ExtraQuestion } from "@/lib/progress/schema";

import { ReadingEditor } from "./reading-editor";

const MAX_QUESTION_LENGTH = 500;

function ExtraQuestionItem({
  extra,
  number,
  api,
}: {
  extra: ExtraQuestion;
  number: number;
  api: CaseProgressApi;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(extra.text);
  const [error, setError] = useState<string | null>(null);
  const inputId = `zusatz-${extra.id}-text`;

  const save = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (text === "") {
      setError("Bitte gib eine Frage ein.");
      return;
    }
    api.updateExtra(extra.id, { text });
    setError(null);
    setEditing(false);
  };

  return (
    <li className="animate-rise rounded-xl border border-lavender/40 bg-card p-5 sm:p-8">
      <p className="text-xs font-medium tracking-[0.2em] text-lavender uppercase">
        Eigene Frage {number} · ohne vorbereitete Auflösung
      </p>

      {editing ? (
        <form onSubmit={save} className="mt-4 space-y-3" noValidate>
          <Label htmlFor={inputId}>Frage bearbeiten</Label>
          <Input
            id={inputId}
            value={draft}
            autoFocus
            maxLength={MAX_QUESTION_LENGTH}
            onChange={(event) => {
              setDraft(event.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${inputId}-fehler` : undefined}
            className="h-11 bg-background/40 focus-visible:ring-2"
          />
          {error ? (
            <p id={`${inputId}-fehler`} role="alert" className="text-xs text-destructive">
              {error}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="touch">
              Änderung speichern
            </Button>
            <Button
              type="button"
              size="touch"
              variant="ghost"
              onClick={() => {
                setDraft(extra.text);
                setError(null);
                setEditing(false);
              }}
            >
              Abbrechen
            </Button>
          </div>
        </form>
      ) : (
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="min-w-0 text-2xl leading-snug break-words sm:text-3xl">{extra.text}</h3>
          <div className="flex shrink-0 gap-1">
            <Button
              type="button"
              variant="ghost"
              size="touch"
              onClick={() => {
                setDraft(extra.text);
                setEditing(true);
              }}
              aria-label={`Eigene Frage ${number} bearbeiten`}
            >
              <Pencil aria-hidden="true" />
              Bearbeiten
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="touch"
                  className="text-muted-foreground hover:text-destructive"
                  aria-label={`Eigene Frage ${number} löschen`}
                >
                  <Trash2 aria-hidden="true" />
                  Löschen
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-display text-2xl">
                    Eigene Frage löschen?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Die Frage wird zusammen mit ihren Karten und deiner Deutung dauerhaft aus diesem
                    Browser entfernt.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                  <AlertDialogAction onClick={() => api.removeExtra(extra.id)}>
                    Frage löschen
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      )}

      <div className="mt-6">
        <ReadingEditor
          idPrefix={`zusatz-${extra.id}`}
          reading={extra.reading}
          onChange={(reading) => api.updateExtra(extra.id, { reading })}
        />
      </div>
    </li>
  );
}

export function ExtraQuestions({ api }: { api: CaseProgressApi }) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    if (value === "") {
      setError("Bitte gib zuerst eine Frage ein.");
      return;
    }
    api.addExtra(value);
    setText("");
    setError(null);
  };

  return (
    <section aria-labelledby="zusatzfragen-titel">
      <h2 id="zusatzfragen-titel" className="text-3xl sm:text-4xl">
        Eigene Zusatzfragen
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Möchtest du tiefer gehen? Stelle eigene Fragen zu diesem Fall und lege dafür weitere Karten.
        Für eigene Fragen gibt es keine vorbereitete Auflösung – sie dienen deiner freien Übung.
      </p>

      {api.progress.extras.length > 0 ? (
        <ol className="mt-8 space-y-6">
          {api.progress.extras.map((extra, index) => (
            <ExtraQuestionItem key={extra.id} extra={extra} number={index + 1} api={api} />
          ))}
        </ol>
      ) : null}

      <form
        onSubmit={submit}
        noValidate
        className="mt-8 rounded-xl border border-border bg-surface/60 p-5 sm:p-6"
      >
        <Label htmlFor="neue-zusatzfrage">Neue eigene Frage</Label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Input
            id="neue-zusatzfrage"
            value={text}
            maxLength={MAX_QUESTION_LENGTH}
            onChange={(event) => {
              setText(event.target.value);
              if (error) setError(null);
            }}
            placeholder="z. B. Was kann die Person jetzt für sich tun?"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "neue-zusatzfrage-fehler" : undefined}
            className="h-11 flex-1 bg-background/40 focus-visible:ring-2"
          />
          <Button type="submit" size="touch" variant="outline" disabled={!api.ready}>
            <Plus aria-hidden="true" />
            Frage hinzufügen
          </Button>
        </div>
        {error ? (
          <p id="neue-zusatzfrage-fehler" role="alert" className="mt-2 text-xs text-destructive">
            {error}
          </p>
        ) : null}
      </form>
    </section>
  );
}
