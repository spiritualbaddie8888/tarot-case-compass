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
}

/** Searchable picker for the 78 Rider-Waite cards. */
export function CardPicker({ id, value, onChange }: CardPickerProps) {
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
          className={cn(
            "flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 text-left text-base transition-colors hover:border-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
            selected ? "font-semibold text-foreground" : "text-muted-foreground",
          )}
        >
          <span className="truncate">{selected ? selected.name : "Select a card"}</span>
          <ChevronsUpDown className="size-4 shrink-0 text-subtle" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-64 border-foreground p-0"
      >
        <Command>
          <CommandInput
            placeholder="Search cards…"
            aria-label="Search cards"
            className="text-base"
          />
          <CommandList className="max-h-64">
            <CommandEmpty>No card found.</CommandEmpty>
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
                    className="min-h-11 text-base"
                  >
                    <Check
                      className={cn("size-4", card.id === value ? "opacity-100" : "opacity-0")}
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
