import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CardEntry, Reading } from "@/lib/progress/schema";
import { newId } from "@/lib/progress/store";
import { getCardById } from "@/lib/tarot-cards";
import { cn } from "@/lib/utils";

import { CardPicker } from "./card-picker";

interface ReadingEditorProps {
  /** Unique prefix for input ids on the page. */
  idPrefix: string;
  reading: Reading;
  onChange: (reading: Reading) => void;
  /** Show validation messages for empty parts (after a reveal attempt). */
  showErrors?: boolean;
}

const fieldClass = "h-11 border-input bg-background/40 focus-visible:ring-2";

export function ReadingEditor({
  idPrefix,
  reading,
  onChange,
  showErrors = false,
}: ReadingEditorProps) {
  const updateCard = (cardEntryId: string, patch: Partial<CardEntry>) =>
    onChange({
      ...reading,
      cards: reading.cards.map((card) => (card.id === cardEntryId ? { ...card, ...patch } : card)),
    });

  const addCard = () =>
    onChange({
      ...reading,
      cards: [
        ...reading.cards,
        { id: newId(), cardId: "", reversed: false, position: "", note: "" },
      ],
    });

  const removeCard = (cardEntryId: string) =>
    onChange({ ...reading, cards: reading.cards.filter((card) => card.id !== cardEntryId) });

  const interpretationId = `${idPrefix}-deutung`;
  const interpretationMissing = showErrors && reading.interpretation.trim() === "";

  return (
    <div className="space-y-8">
      <div>
        <h4 className="text-sm font-medium tracking-[0.18em] text-gold uppercase">Deine Karten</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Ziehe die Karten aus deinem eigenen Deck und trage sie in der gezogenen Reihenfolge ein.
        </p>

        {reading.cards.length === 0 ? (
          <p
            className={cn(
              "mt-4 rounded-lg border border-dashed px-4 py-5 text-sm",
              showErrors
                ? "border-destructive/70 text-destructive"
                : "border-border text-muted-foreground",
            )}
            role={showErrors ? "alert" : undefined}
          >
            Noch keine Karten eingetragen.
          </p>
        ) : (
          <ol className="mt-4 space-y-4">
            {reading.cards.map((card, index) => {
              const number = index + 1;
              const base = `${idPrefix}-karte-${card.id}`;
              const cardName = getCardById(card.cardId)?.name;
              const missing = card.cardId === "";
              const errorId = `${base}-fehler`;
              return (
                <li
                  key={card.id}
                  className={cn(
                    "animate-rise rounded-lg border bg-background/30 p-4 sm:p-5",
                    card.reversed ? "border-lavender/50" : "border-border",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-xl">
                      Karte {number}
                      {cardName ? (
                        <span className="sr-only">
                          : {cardName}, {card.reversed ? "umgekehrt" : "aufrecht"}
                        </span>
                      ) : null}
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="touch"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => removeCard(card.id)}
                      aria-label={`Karte ${number} entfernen`}
                    >
                      <Trash2 aria-hidden="true" />
                      <span className="hidden sm:inline">Entfernen</span>
                    </Button>
                  </div>

                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                      <Label htmlFor={`${base}-name`}>Karte {number}: Name</Label>
                      <CardPicker
                        id={`${base}-name`}
                        value={card.cardId}
                        onChange={(cardId) => updateCard(card.id, { cardId })}
                        invalid={showErrors && missing}
                        {...(missing ? { describedBy: errorId } : {})}
                      />
                      {missing ? (
                        <p
                          id={errorId}
                          role={showErrors ? "alert" : undefined}
                          className={cn(
                            "text-xs",
                            showErrors ? "text-destructive" : "text-muted-foreground",
                          )}
                        >
                          Bitte wähle eine Karte aus oder entferne den leeren Eintrag.
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <p id={`${base}-lage`} className="text-sm leading-none font-medium">
                        Karte {number}: Lage
                      </p>
                      <div
                        role="radiogroup"
                        aria-labelledby={`${base}-lage`}
                        className="grid grid-cols-2 gap-1 rounded-md border border-input p-1"
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={!card.reversed}
                          onClick={() => updateCard(card.id, { reversed: false })}
                          className={cn(
                            "inline-flex h-9 items-center justify-center gap-1.5 rounded-sm text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                            !card.reversed
                              ? "bg-gold text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <ArrowUp className="size-4" aria-hidden="true" />
                          Aufrecht
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={card.reversed}
                          onClick={() => updateCard(card.id, { reversed: true })}
                          className={cn(
                            "inline-flex h-9 items-center justify-center gap-1.5 rounded-sm text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                            card.reversed
                              ? "bg-lavender text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <ArrowDown className="size-4" aria-hidden="true" />
                          Umgekehrt
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`${base}-position`}>
                        Position oder Rolle{" "}
                        <span className="font-normal text-muted-foreground">(optional)</span>
                      </Label>
                      <Input
                        id={`${base}-position`}
                        value={card.position}
                        maxLength={200}
                        onChange={(event) => updateCard(card.id, { position: event.target.value })}
                        placeholder="z. B. Vergangenheit, Hindernis, Rat"
                        className={fieldClass}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`${base}-notiz`}>
                        Notiz zur Karte{" "}
                        <span className="font-normal text-muted-foreground">(optional)</span>
                      </Label>
                      <Input
                        id={`${base}-notiz`}
                        value={card.note}
                        maxLength={2000}
                        onChange={(event) => updateCard(card.id, { note: event.target.value })}
                        placeholder="Was fällt dir an dieser Karte auf?"
                        className={fieldClass}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        <Button type="button" variant="outline" size="touch" className="mt-4" onClick={addCard}>
          <Plus aria-hidden="true" />
          Karte hinzufügen
        </Button>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor={interpretationId}
          className="text-sm font-medium tracking-[0.18em] text-gold uppercase"
        >
          Deine Deutung
        </Label>
        <Textarea
          id={interpretationId}
          value={reading.interpretation}
          onChange={(event) => onChange({ ...reading, interpretation: event.target.value })}
          placeholder="Was sagen dir diese Karten? Wie interpretierst du die Legung in Bezug auf die Frage?"
          rows={8}
          maxLength={20000}
          aria-invalid={interpretationMissing || undefined}
          aria-describedby={interpretationMissing ? `${interpretationId}-fehler` : undefined}
          className={cn(
            "min-h-48 resize-y bg-background/40 px-4 py-3 text-base leading-relaxed focus-visible:ring-2 md:text-base",
            interpretationMissing ? "border-destructive" : "border-input",
          )}
        />
        {interpretationMissing ? (
          <p id={`${interpretationId}-fehler`} role="alert" className="text-xs text-destructive">
            Du hast noch keine Deutung geschrieben.
          </p>
        ) : null}
      </div>
    </div>
  );
}
