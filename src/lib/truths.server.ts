/**
 * Hidden truths. SERVER ONLY — this module must never be imported by a
 * component, a route or any other browser-reachable file. The only consumer
 * is the reveal server function, which returns one truth per request.
 */

export interface HiddenTruth {
  /** The background story, one paragraph per entry. */
  story: string[];
  /** Details that were not visible in the situation description. */
  details: string[];
  /** Optional extra notice shown prominently with the reveal. */
  notice?: string;
}

const TRUTHS: Record<string, Record<string, HiddenTruth>> = {
  anna: {
    q1: {
      story: [
        "Jonas vermisst die Vertrautheit, die Aufmerksamkeit und die emotionale Geborgenheit, die er mit Anna geteilt hat.",
        "Allerdings vermisst er eher das Gefühl, das ihm die Beziehung gegeben hat, als dass er die Beziehung selbst wirklich zurückhaben möchte.",
      ],
      details: [
        "Seine Sehnsucht gilt vor allem dem Gefühl von Nähe – nicht einem Neuanfang mit Anna.",
        "Emotional hat er das Kapitel noch nicht vollständig abgeschlossen.",
      ],
    },
    q2: {
      story: [
        "Ja – Jonas denkt gelegentlich an Anna. Ihm fehlen die Vertrautheit und die Geborgenheit der gemeinsamen Zeit.",
        "Diese Gedanken führen bei ihm jedoch nicht zu dem Wunsch, aktiv auf Anna zuzugehen.",
      ],
      details: [
        "Seit ungefähr drei Wochen trifft sich Jonas mit einer anderen Frau.",
        "Er denkt an Anna, ohne daraus Konsequenzen zu ziehen.",
      ],
    },
    q3: {
      story: [
        "Eine Versöhnung ist derzeit nicht in Sicht: Jonas plant nicht aktiv, zu Anna zurückzukehren.",
        "Ganz verschlossen ist die Tür in seinem Inneren nicht – er hat das Kapitel emotional noch nicht vollständig abgeschlossen. Sein Blick richtet sich im Moment aber nach vorn.",
      ],
      details: [
        "Jonas datet seit ungefähr drei Wochen eine andere Frau.",
        "Er vermisst das Gefühl der Beziehung mehr, als dass er die Beziehung wirklich zurückhaben will.",
      ],
    },
  },
  michelle: {
    q1: {
      story: [
        "Michelles Mutter ist schwer krank und wird intensivmedizinisch behandelt.",
        "Die Ärztinnen und Ärzte haben erste positive Anzeichen dafür beobachtet, dass die Behandlung anschlägt. Die Gesamtsituation bleibt jedoch ernst, und die Prognose ist ungewiss.",
      ],
      details: [
        "Es gibt frühe Hoffnungszeichen – aber noch keine Entwarnung.",
        "Niemand kann zum jetzigen Zeitpunkt sicher sagen, wie es ausgeht.",
      ],
      notice:
        "Wichtig: Dies ist ein fiktives Lernszenario. Tarotkarten können keine Krankheiten diagnostizieren, keine medizinischen Verläufe vorhersagen und kein medizinisches Fachpersonal ersetzen. Bei echten gesundheitlichen Fragen zählt allein die Einschätzung der behandelnden Ärztinnen und Ärzte.",
    },
  },
  daniel: {
    q1: {
      story: [
        "Daniel hat im Gespräch überzeugt – die Interviewer waren von ihm beeindruckt.",
        "Trotzdem liegt derzeit eine interne Bewerberin bzw. ein interner Bewerber auf dem ersten Platz. Die endgültige Entscheidung ist noch nicht gefallen.",
      ],
      details: [
        "Ein interner Kandidat ist aktuell an erster Stelle gesetzt.",
        "Es besteht die Möglichkeit, dass eine weitere Stelle frei wird – das würde Daniel eine neue Chance eröffnen.",
      ],
    },
  },
  sarah: {
    q1: {
      story: [
        "Lisa empfindet tatsächlich etwas Neid. Er entsteht aber vor allem aus ihrer eigenen Unsicherheit und der Unzufriedenheit mit ihrem jetzigen Leben.",
        "Manchmal hat sie das Gefühl, dass Sarah vorankommt, während sie selbst auf der Stelle tritt.",
      ],
      details: [
        "Lisa hat Angst, zurückgelassen zu werden.",
        "Sie möchte Sarah nicht aktiv schaden und schmiedet keine Pläne gegen sie.",
      ],
    },
  },
  kevin: {
    q1: {
      story: [
        "Ja, Lisa verheimlicht etwas – aber nichts, was Kevin befürchten müsste: Sie plant heimlich, sich selbstständig zu machen.",
        "Sie hat die Idee bereits recherchiert und Teile der Finanzplanung vorbereitet.",
      ],
      details: [
        "Lisa hat Angst, dass Kevin sie nicht unterstützt oder die Idee als unrealistisch abtut.",
        "Es ist kein anderer Mann im Spiel, und es gibt keine Affäre.",
      ],
    },
  },
  nadine: {
    q1: {
      story: [
        "Nadines Vater denkt durchaus über die Vergangenheit nach und weiß, dass er Fehler gemacht hat.",
        "Er neigt jedoch dazu, einen Teil der Verantwortung auf andere zu schieben, und tut sich schwer, eigene Fehler einzugestehen.",
      ],
      details: [
        "Seine innere Reue ist größer als seine Bereitschaft, sich verletzlich zu zeigen und sich offen zu entschuldigen.",
        "Eine echte Versöhnung ist derzeit nicht absehbar.",
      ],
    },
  },
  laura: {
    q1: {
      story: [
        "Marco fühlt sich zu Laura hingezogen und verbringt aufrichtig gern Zeit mit ihr.",
        "Er genießt die Nähe, kann Laura aber noch nicht die Klarheit und Verbindlichkeit bieten, die sie sich vielleicht erhofft.",
      ],
      details: [
        "Marco hat seine vorherige Beziehung erst vor zwei Monaten beendet.",
        "Er ist emotional nicht bereit für eine feste Beziehung und weiß im Moment selbst nicht genau, was er will.",
      ],
    },
  },
  thomas: {
    q1: {
      story: [
        "Der Bekannte hat eine Geschäftsidee und möchte Thomas daran beteiligen. Es gibt eine echte Chance – doch der Plan ist noch nicht ausreichend ausgearbeitet.",
        "Thomas sollte keine Entscheidung treffen, die allein auf Begeisterung beruht.",
      ],
      details: [
        "Es bestehen finanzielle Risiken und unklare Zuständigkeiten.",
        "Wichtige Details sind noch offen und müssen geprüft werden.",
        "Zahlen, Verträge und Verantwortlichkeiten sollten sorgfältig kontrolliert werden, bevor Thomas zusagt.",
      ],
    },
  },
  emily: {
    q1: {
      story: [
        "Die Beziehung war emotional schwierig geworden und von wiederkehrenden Konflikten geprägt.",
        "Leon hat sich bewusst für Distanz entschieden, weil er nicht wieder in dieselben Beziehungsmuster zurückfallen wollte.",
      ],
      details: [
        "Leon hat eine Therapie begonnen und arbeitet an seinem eigenen Verhalten und seinen emotionalen Mustern.",
        "Der Kontaktabbruch war eine bewusste Grenze – keine heimliche Einladung an Emily, um ihn zu kämpfen.",
      ],
    },
    q2: {
      story: [
        "Leon hatte starke Gefühle für Emily – sein Rückzug bedeutet nicht, dass sie ihm gleichgültig war.",
        "Trotzdem hält er bewusst Abstand: Für ihn steht im Vordergrund, nicht in die alten Muster zurückzufallen.",
      ],
      details: [
        "Er hat eine Therapie begonnen und arbeitet an sich selbst.",
        "Seine Distanz ist eine bewusste Grenze und kein verstecktes Signal, dass Emily ihm nachlaufen soll.",
      ],
    },
  },
  claudia: {
    q1: {
      story: [
        "Die Kollegin hat tatsächlich einen Teil des privaten Gesprächs beiläufig an eine andere Person weitergegeben.",
        "Ihr war dabei allerdings nicht bewusst, dass Claudia die Information als vertraulich betrachtet hat.",
      ],
      details: [
        "Die anderen Kolleginnen und Kollegen wissen deutlich weniger, als Claudia befürchtet.",
        "Es gibt keine abgestimmte Verschwörung gegen sie.",
      ],
    },
  },
};

export function getHiddenTruth(caseSlug: string, questionId: string): HiddenTruth | undefined {
  if (!Object.hasOwn(TRUTHS, caseSlug)) return undefined;
  const caseTruths = TRUTHS[caseSlug];
  if (!caseTruths || !Object.hasOwn(caseTruths, questionId)) return undefined;
  return caseTruths[questionId];
}
