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
  "Der Narr",
  "Der Magier",
  "Die Hohepriesterin",
  "Die Herrscherin",
  "Der Herrscher",
  "Der Hierophant",
  "Die Liebenden",
  "Der Wagen",
  "Die Kraft",
  "Der Eremit",
  "Rad des Schicksals",
  "Die Gerechtigkeit",
  "Der Gehängte",
  "Der Tod",
  "Die Mäßigkeit",
  "Der Teufel",
  "Der Turm",
  "Der Stern",
  "Der Mond",
  "Die Sonne",
  "Das Gericht",
  "Die Welt",
] as const;

const RANKS = [
  "Ass",
  "Zwei",
  "Drei",
  "Vier",
  "Fünf",
  "Sechs",
  "Sieben",
  "Acht",
  "Neun",
  "Zehn",
  "Bube",
  "Ritter",
  "Königin",
  "König",
] as const;

const SUITS: { key: Exclude<CardGroupKey, "major">; label: string }[] = [
  { key: "staebe", label: "Stäbe" },
  { key: "kelche", label: "Kelche" },
  { key: "schwerter", label: "Schwerter" },
  { key: "muenzen", label: "Münzen" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** All 78 cards of the Rider-Waite deck, grouped for the picker. */
export const CARD_GROUPS: TarotCardGroup[] = [
  {
    key: "major",
    label: "Große Arkana",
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
      name: `${rank} der ${suit.label}`,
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
