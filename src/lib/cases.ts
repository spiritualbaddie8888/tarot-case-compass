/**
 * Public case content. Everything in this file is shipped to the browser.
 * Hidden truths live in `truths.server.ts` and are only ever returned by the
 * reveal server function — never add them here.
 */

export type CategoryKey = "liebe" | "familie" | "freundschaft" | "beruf" | "finanzen" | "vertrauen";

export const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "liebe", label: "Liebe & Beziehungen" },
  { key: "familie", label: "Familie" },
  { key: "freundschaft", label: "Freundschaft" },
  { key: "beruf", label: "Beruf" },
  { key: "finanzen", label: "Finanzen" },
  { key: "vertrauen", label: "Vertrauen" },
];

export function isCategoryKey(value: unknown): value is CategoryKey {
  return CATEGORIES.some((category) => category.key === value);
}

export interface CaseQuestion {
  id: string;
  text: string;
}

export interface TarotCase {
  id: string;
  slug: string;
  name: string;
  age: number;
  /** Label shown on the case. */
  categoryLabel: string;
  /** Filter categories the case belongs to. */
  categories: CategoryKey[];
  preview: string;
  situation: string[];
  questions: CaseQuestion[];
  /** Optional public notice shown with the situation. */
  notice?: string;
}

export const CASES: TarotCase[] = [
  {
    id: "case-01",
    slug: "anna",
    name: "Anna",
    age: 26,
    categoryLabel: "Liebe & Beziehungen",
    categories: ["liebe"],
    preview:
      "Anna und Jonas sind seit einiger Zeit getrennt. Trotzdem lässt er sie nicht los – vermisst er sie auch?",
    situation: [
      "Anna war mit Jonas in einer Beziehung. Die beiden sind seit einiger Zeit getrennt, doch Anna denkt noch immer an ihn.",
      "Sie fragt sich, ob er sie vermisst – und ob er vielleicht zu ihr zurückkommen möchte.",
    ],
    questions: [
      { id: "q1", text: "Was empfindet Jonas derzeit für Anna?" },
      { id: "q2", text: "Denkt Jonas noch an Anna?" },
      { id: "q3", text: "Gibt es eine realistische Chance auf eine Versöhnung?" },
    ],
  },
  {
    id: "case-02",
    slug: "michelle",
    name: "Michelle",
    age: 31,
    categoryLabel: "Familie & Gesundheit",
    categories: ["familie"],
    preview:
      "Michelles Mutter liegt mit einer schweren Lungenentzündung auf der Intensivstation. Michelle hat große Angst.",
    situation: [
      "Michelles Mutter liegt auf der Intensivstation, nachdem sie eine schwere Lungenentzündung entwickelt hat.",
      "Michelle hat große Angst und möchte unbedingt wissen, ob ihre Mutter wieder gesund wird.",
    ],
    questions: [
      {
        id: "q1",
        text: "Wie stellt sich die aktuelle Situation rund um die Genesung von Michelles Mutter dar?",
      },
    ],
    notice:
      "Dieser Fall ist ein fiktives Übungsszenario. Tarotkarten können keine Krankheiten diagnostizieren, keine medizinischen Verläufe vorhersagen und ersetzen keine ärztliche Einschätzung.",
  },
  {
    id: "case-03",
    slug: "daniel",
    name: "Daniel",
    age: 29,
    categoryLabel: "Beruf",
    categories: ["beruf"],
    preview:
      "Daniel hat sich auf seinen Traumjob beworben. Das Gespräch lief gut – nun wartet er auf die Entscheidung.",
    situation: [
      "Daniel hat sich auf seinen Traumjob beworben. Er hatte ein Vorstellungsgespräch und das Gefühl, dass es sehr gut gelaufen ist.",
      "Nun wartet er auf die Entscheidung.",
    ],
    questions: [
      { id: "q1", text: "Wie wird es mit Daniels Bewerbung voraussichtlich weitergehen?" },
    ],
  },
  {
    id: "case-04",
    slug: "sarah",
    name: "Sarah",
    age: 24,
    categoryLabel: "Freundschaft",
    categories: ["freundschaft"],
    preview:
      "Sarahs Freundin Lisa reagiert manchmal seltsam, wenn Sarah von ihren Erfolgen erzählt. Steckt Eifersucht dahinter?",
    situation: [
      "Sarah ist aufgefallen, dass ihre Freundin Lisa manchmal seltsam reagiert, wenn Sarah von ihren Erfolgen erzählt.",
      "Sie fragt sich, ob Lisa insgeheim eifersüchtig auf sie ist.",
    ],
    questions: [{ id: "q1", text: "Ist Lisa eifersüchtig auf Sarah?" }],
  },
  {
    id: "case-05",
    slug: "kevin",
    name: "Kevin",
    age: 35,
    categoryLabel: "Liebe & Beziehungen",
    categories: ["liebe"],
    preview:
      "Kevins Frau Lisa wirkt in letzter Zeit geheimnisvoll: Laptop, Telefonate hinter verschlossener Tür – und kein Wort zu ihm.",
    situation: [
      "Kevin ist aufgefallen, dass sich seine Frau Lisa in letzter Zeit geheimnisvoll verhält.",
      "Sie verbringt viel Zeit am Laptop, telefoniert für sich allein und scheint etwas zu planen, ohne ihm davon zu erzählen.",
    ],
    questions: [{ id: "q1", text: "Verheimlicht Lisa Kevin etwas Wichtiges?" }],
  },
  {
    id: "case-06",
    slug: "nadine",
    name: "Nadine",
    age: 40,
    categoryLabel: "Familie",
    categories: ["familie"],
    preview:
      "Seit Jahren ist Nadines Verhältnis zu ihrem Vater schwierig. Bereut er, was geschehen ist – und wird er es je aussprechen?",
    situation: [
      "Nadine hat seit Jahren ein schwieriges Verhältnis zu ihrem Vater. Er hat in der Vergangenheit Fehler gemacht und sie emotional verletzt.",
      "Sie fragt sich, ob er bereut, was geschehen ist, und ob er sich jemals bei ihr entschuldigen wird.",
    ],
    questions: [{ id: "q1", text: "Wird sich Nadines Vater aufrichtig bei ihr entschuldigen?" }],
  },
  {
    id: "case-07",
    slug: "laura",
    name: "Laura",
    age: 27,
    categoryLabel: "Liebe & Beziehungen",
    categories: ["liebe"],
    preview:
      "Laura hat vor Kurzem Marco kennengelernt. Die Anziehung ist da – doch meint er es wirklich ernst mit ihr?",
    situation: [
      "Laura hat vor Kurzem Marco kennengelernt. Zwischen den beiden besteht Anziehung, und sie verbringen Zeit miteinander.",
      "Laura möchte verstehen, was er wirklich will und ob er es ernst mit ihr meint.",
    ],
    questions: [{ id: "q1", text: "Welche Absichten hat Marco gegenüber Laura?" }],
  },
  {
    id: "case-08",
    slug: "thomas",
    name: "Thomas",
    age: 51,
    categoryLabel: "Finanzen & Beruf",
    categories: ["finanzen", "beruf"],
    preview:
      "Thomas möchte seine finanzielle Lage verbessern. Ein Bekannter kommt mit einer möglichen Geschäftsgelegenheit auf ihn zu.",
    situation: [
      "Thomas denkt schon länger darüber nach, wie er seine finanzielle Situation verbessern kann.",
      "Vor Kurzem ist ein Bekannter mit einer möglichen Geschäftsgelegenheit auf ihn zugekommen.",
    ],
    questions: [
      {
        id: "q1",
        text: "Könnte diese Gelegenheit Thomas’ finanzielle Situation verbessern?",
      },
    ],
  },
  {
    id: "case-09",
    slug: "emily",
    name: "Emily",
    age: 22,
    categoryLabel: "Liebe & Beziehungen",
    categories: ["liebe"],
    preview:
      "Emilys früherer Partner Leon hat plötzlich aufgehört, sich zu melden. Sie versteht nicht, warum er sich zurückgezogen hat.",
    situation: [
      "Emilys früherer Partner Leon hat plötzlich den Kontakt zu ihr abgebrochen.",
      "Sie versteht nicht, warum er sich zurückgezogen hat, und fragt sich, ob er noch Gefühle für sie hat.",
    ],
    questions: [
      { id: "q1", text: "Warum hat Leon den Kontakt zu Emily abgebrochen?" },
      { id: "q2", text: "Was empfindet Leon derzeit für Emily?" },
    ],
  },
  {
    id: "case-10",
    slug: "claudia",
    name: "Claudia",
    age: 38,
    categoryLabel: "Beruf & Vertrauen",
    categories: ["beruf", "vertrauen"],
    preview:
      "Claudia hat einer Kollegin etwas Persönliches anvertraut – und fürchtet nun, dass es im Büro die Runde macht.",
    situation: [
      "Claudia hat einer Kollegin etwas Persönliches anvertraut. Nun vermutet sie, dass die Kollegin diese Information an andere Personen bei der Arbeit weitergegeben hat.",
      "Sie fragt sich, ob sie dieser Person vertrauen kann.",
    ],
    questions: [{ id: "q1", text: "Kann Claudia ihrer Kollegin vertrauen?" }],
  },
];

export function getCaseBySlug(slug: string): TarotCase | undefined {
  return CASES.find((tarotCase) => tarotCase.slug === slug);
}
