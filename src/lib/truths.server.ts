/**
 * Hidden truths. SERVER ONLY — this module must never be imported by a
 * component, a route or any other browser-reachable file. The only consumer
 * is the reveal server function, which returns one truth per request.
 */

export interface HiddenTruth {
  /** The prepared explanation, one paragraph per entry. */
  story: string[];
  /** Optional extra notice shown prominently with the reveal. */
  notice?: string;
}

const TRUTHS: Record<string, Record<string, HiddenTruth>> = {
  anna: {
    q1: {
      story: [
        "Jonas occasionally thinks about Anna and misses the familiarity, attention and emotional comfort of the relationship. However, he misses the feeling of the relationship more than he genuinely wants it back.",
        "He has recently started dating another woman. He is not actively planning to return to Anna, although he has not completely emotionally closed that chapter.",
      ],
    },
  },
  michelle: {
    q1: {
      story: [
        "Her mother is seriously ill and receiving intensive medical treatment. There are some early positive signs, but the overall situation remains serious and the prognosis is uncertain.",
      ],
      notice:
        "This is a fictional learning scenario. Tarot cannot diagnose illnesses or predict medical outcomes, and it does not replace medical professionals.",
    },
  },
  daniel: {
    q1: {
      story: [
        "The interviewers were impressed. However, an internal applicant is currently ranked first.",
        "The decision is not final, and another position might become available.",
      ],
    },
  },
  sarah: {
    q1: {
      story: [
        "Lisa experiences some envy because of her own insecurity and dissatisfaction. She feels that Sarah is progressing while she is standing still.",
        "She is afraid of being left behind but does not intentionally want to hurt Sarah.",
      ],
    },
  },
  kevin: {
    q1: {
      story: [
        "Lisa is secretly preparing to become self-employed. She has researched the idea and started preparing financially.",
        "She fears Kevin will not support her. There is no affair and no other man involved.",
      ],
    },
  },
  nadine: {
    q1: {
      story: [
        "Her father reflects on the past and knows he made mistakes. However, he shifts some responsibility onto others and struggles to admit his faults.",
        "His remorse is greater than his willingness to openly apologize.",
      ],
    },
  },
  laura: {
    q1: {
      story: [
        "Marco is attracted to Laura and enjoys spending time with her. However, he ended his previous relationship only two months ago.",
        "He is not ready for commitment and does not yet know what he wants.",
      ],
    },
  },
  thomas: {
    q1: {
      story: [
        "There is a genuine business opportunity, but the plan is immature. Financial risks, unclear responsibilities and important details remain.",
        "Thomas should carefully review the numbers and agreements before deciding.",
      ],
    },
  },
  emily: {
    q1: {
      story: [
        "The relationship had become emotionally difficult. Leon chose distance to avoid repeating the same conflicts.",
        "He has started therapy and is working on his own behaviour. His decision was a conscious boundary, not an invitation to pursue him.",
      ],
    },
    q2: {
      story: [
        "Leon had strong feelings for Emily, but the relationship had become emotionally difficult.",
        "His distance is a conscious boundary, not an invitation to pursue him. He has started therapy and is working on his own behaviour.",
      ],
    },
  },
  claudia: {
    q1: {
      story: [
        "The colleague casually shared part of the conversation but did not realize Claudia considered it confidential.",
        "Other colleagues know much less than Claudia fears. There is no coordinated conspiracy.",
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
