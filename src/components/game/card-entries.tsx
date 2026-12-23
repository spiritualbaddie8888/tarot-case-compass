import { Plus, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import type { CardEntry, Reading } from "@/lib/progress/schema";
import { newId } from "@/lib/progress/store";
import { getCardById } from "@/lib/tarot-cards";
import { cn } from "@/lib/utils";

import { CardPicker } from "./card-picker";

const fieldClass =
  "h-12 rounded-lg border-input bg-background text-base shadow-none placeholder:text-muted-foreground focus-visible:ring-2 md:text-base";

/** The cards the player drew from their own deck, typed in by hand. */
export function CardEntries({
  idPrefix,
  reading,
  onChange,
}: {
  idPrefix: string;
  reading: Reading;
  onChange: (reading: Reading) => void;
}) {
  const updateCard = (entryId: string, patch: Partial<CardEntry>) =>
    onChange({
      ...reading,
      cards: reading.cards.map((card) => (card.id === entryId ? { ...card, ...patch } : card)),
    });

  const addCard = () =>
    onChange({
      ...reading,
      cards: [
        ...reading.cards,
        { id: newId(), cardId: "", reversed: false, position: "", note: "" },
      ],
    });

  const removeCard = (entryId: string) =>
    onChange({ ...reading, cards: reading.cards.filter((card) => card.id !== entryId) });

  return (
    <div>
      {reading.cards.length > 0 ? (
        <ol className="space-y-4">
          {reading.cards.map((card, index) => {
            const number = index + 1;
            const base = `${idPrefix}-card-${card.id}`;
            return (
              <li key={card.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.22em] uppercase">Card {number}</p>
                  <button
                    type="button"
                    onClick={() => removeCard(card.id)}
                    aria-label={`Remove card ${number}`}
                    className="-my-2 -mr-2 inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-2 space-y-3">
                  <div>
                    <label htmlFor={`${base}-name`} className="sr-only">
                      Card {number}: name
                    </label>
                    <CardPicker
                      id={`${base}-name`}
                      value={card.cardId}
                      onChange={(cardId) => updateCard(card.id, { cardId })}
                    />
                  </div>

                  <div
                    role="radiogroup"
                    aria-label={`Card ${number}: orientation`}
                    className="grid grid-cols-2 gap-1 rounded-lg border border-input p-1"
                  >
                    {(
                      [
                        { reversed: false, label: "Upright" },
                        { reversed: true, label: "Reversed" },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.label}
                        type="button"
                        role="radio"
                        aria-checked={card.reversed === option.reversed}
                        onClick={() => updateCard(card.id, { reversed: option.reversed })}
                        className={cn(
                          "inline-flex h-10 items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                          card.reversed === option.reversed
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label htmlFor={`${base}-position`} className="sr-only">
                      Card {number}: position (optional)
                    </label>
                    <Input
                      id={`${base}-position`}
                      value={card.position}
                      maxLength={200}
                      onChange={(event) => updateCard(card.id, { position: event.target.value })}
                      placeholder="Position (optional), e.g. Past"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${base}-note`} className="sr-only">
                      Card {number}: note (optional)
                    </label>
                    <Input
                      id={`${base}-note`}
                      value={card.note}
                      maxLength={2000}
                      onChange={(event) => updateCard(card.id, { note: event.target.value })}
                      placeholder="Note (optional)"
                      className={fieldClass}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      ) : null}

      <button
        type="button"
        onClick={addCard}
        className={cn(
          "inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-input text-sm font-semibold tracking-[0.2em] uppercase transition-colors hover:border-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
          reading.cards.length > 0 ? "mt-4" : "",
        )}
      >
        <Plus className="size-4" aria-hidden="true" />
        Add card
      </button>
    </div>
  );
}

/** Read-only list of the entered cards, shown next to the truth. */
export function CardSummary({ reading }: { reading: Reading }) {
  const named = reading.cards.filter((card) => card.cardId !== "");
  if (named.length === 0) return <p className="text-muted-foreground">No cards entered.</p>;
  return (
    <ul className="space-y-1">
      {named.map((card) => (
        <li key={card.id}>
          <span className="font-semibold">{getCardById(card.cardId)?.name}</span>
          <span className="text-muted-foreground">
            {" "}
            · {card.reversed ? "Reversed" : "Upright"}
            {card.position.trim() !== "" ? ` · ${card.position.trim()}` : ""}
          </span>
          {card.note.trim() !== "" ? (
            <span className="block text-sm text-muted-foreground">{card.note.trim()}</span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
