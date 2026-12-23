export type CardGroupKey = "major" | "staebe" | "kelche" | "schwerter" | "muenzen";

export interface TarotCard {
  id: string;
  name: string;
  group: CardGroupKey;
}

export interface TarotCardGroup {
  key: CardGroupKey;
  label: string;
  cards: TarotCard[];
}

const MAJOR_ARCANA = [
  "The Fool",
  "The Magician",
  "The High Priestess",
  "The Empress",
  "The Emperor",
  "The Hierophant",
  "The Lovers",
  "The Chariot",
  "Strength",
  "The Hermit",
  "Wheel of Fortune",
  "Justice",
  "The Hanged Man",
  "Death",
  "Temperance",
  "The Devil",
  "The Tower",
  "The Star",
  "The Moon",
  "The Sun",
  "Judgement",
  "The World",
] as const;

const RANKS = [
  "Ace",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Page",
  "Knight",
  "Queen",
  "King",
] as const;

// The keys are stored in visitors' browsers as part of card ids, so they keep
// their original spelling; only the labels are shown.
const SUITS: { key: Exclude<CardGroupKey, "major">; label: string }[] = [
  { key: "staebe", label: "Wands" },
  { key: "kelche", label: "Cups" },
  { key: "schwerter", label: "Swords" },
  { key: "muenzen", label: "Pentacles" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** All 78 cards of the Rider-Waite deck, grouped for the picker. */
export const CARD_GROUPS: TarotCardGroup[] = [
  {
    key: "major",
    label: "Major Arcana",
    cards: MAJOR_ARCANA.map((name, index) => ({
      id: `major-${pad(index)}`,
      name,
      group: "major" as const,
    })),
  },
  ...SUITS.map((suit) => ({
    key: suit.key,
    label: suit.label,
    cards: RANKS.map((rank, index) => ({
      id: `${suit.key}-${pad(index + 1)}`,
      name: `${rank} of ${suit.label}`,
      group: suit.key,
    })),
  })),
];

export const ALL_CARDS: TarotCard[] = CARD_GROUPS.flatMap((group) => group.cards);

const CARDS_BY_ID = new Map(ALL_CARDS.map((card) => [card.id, card]));

export function getCardById(id: string): TarotCard | undefined {
  return CARDS_BY_ID.get(id);
}

export function isKnownCardId(id: string): boolean {
  return CARDS_BY_ID.has(id);
}
