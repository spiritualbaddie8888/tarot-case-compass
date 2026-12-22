import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CARD_GROUPS, getCardById } from "@/lib/tarot-cards";
import { cn } from "@/lib/utils";

interface CardPickerProps {
  id: string;
  value: string;
  onChange: (cardId: string) => void;
  invalid?: boolean;
  describedBy?: string;
}

/** Searchable picker for the 78 Rider-Waite cards. */
export function CardPicker({ id, value, onChange, invalid = false, describedBy }: CardPickerProps) {
  const [open, setOpen] = useState(false);
  const selected = value ? getCardById(value) : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            "flex h-11 w-full items-center justify-between gap-2 rounded-md border bg-background/40 px-3 text-left text-base transition-colors hover:border-gold/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
            invalid ? "border-destructive" : "border-input",
            selected ? "text-foreground" : "text-muted-foreground",
          )}
        >
          <span className="truncate">{selected ? selected.name : "Karte auswählen"}</span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-60" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-64 border-gold/30 p-0"
      >
        <Command>
          <CommandInput placeholder="Karte suchen …" aria-label="Karte suchen" />
          <CommandList className="max-h-64">
            <CommandEmpty>Keine Karte gefunden.</CommandEmpty>
            {CARD_GROUPS.map((group) => (
              <CommandGroup key={group.key} heading={group.label}>
                {group.cards.map((card) => (
                  <CommandItem
                    key={card.id}
                    value={card.name}
                    onSelect={() => {
                      onChange(card.id);
                      setOpen(false);
                    }}
                    className="min-h-10"
                  >
                    <Check
                      className={cn(
                        "size-4 text-gold",
                        card.id === value ? "opacity-100" : "opacity-0",
                      )}
                      aria-hidden="true"
                    />
                    {card.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
