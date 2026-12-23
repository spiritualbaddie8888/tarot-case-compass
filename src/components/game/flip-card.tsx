import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Face shown while saved progress is still being read; it never animates. */
export const LOADING_FACE = "loading";

type Phase = "idle" | "out" | "in";

/** Longest a half turn may take before the card moves on by itself. */
const HALF_TURN_FALLBACK_MS = 450;

interface FlipCardProps {
  /** Identifies the face that should be showing. A change flips the card. */
  faceKey: string;
  /** Position of the face in the game; a lower number flips the card backwards. */
  order: number;
  /** Renders the face for a key. Called with the old key until the card is edge-on. */
  renderFace: (faceKey: string) => ReactNode;
  /** Extra classes for a face, e.g. the inverted truth face. */
  faceClassName?: (faceKey: string) => string;
}

/**
 * One large card that turns over horizontally when its face changes: it
 * rotates to its edge, swaps content, and rotates back. Faces can have any
 * height, and no back-face tricks are needed, so it behaves the same in
 * iOS Safari and Android browsers.
 */
export function FlipCard({ faceKey, order, renderFace, faceClassName }: FlipCardProps) {
  const [shown, setShown] = useState({ key: faceKey, order });
  const [phase, setPhase] = useState<Phase>("idle");
  const [direction, setDirection] = useState<1 | -1>(1);
  const cardRef = useRef<HTMLDivElement>(null);

  if (faceKey !== shown.key && phase === "idle") {
    if (shown.key === LOADING_FACE || faceKey === LOADING_FACE) {
      setShown({ key: faceKey, order });
    } else {
      setDirection(order >= shown.order ? 1 : -1);
      setPhase("out");
    }
  }

  const advance = (from: Phase) => {
    setPhase((current) => {
      if (current !== from) return current;
      return from === "out" ? "in" : "idle";
    });
    if (from === "out") {
      setShown({ key: faceKey, order });
    }
  };

  // Latest advance for the fallback timer below.
  const advanceRef = useRef(advance);
  advanceRef.current = advance;

  useEffect(() => {
    if (phase === "idle") return;
    const timer = window.setTimeout(() => advanceRef.current(phase), HALF_TURN_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // A new face starts at the top, and keyboard and screen-reader users land on it.
  const shownKey = shown.key;
  const firstFace = useRef(true);
  useEffect(() => {
    if (firstFace.current) {
      firstFace.current = false;
      return;
    }
    if (shownKey === LOADING_FACE) return;
    window.scrollTo({ top: 0 });
    cardRef.current?.focus({ preventScroll: true });
  }, [shownKey]);

  return (
    <div className="flip-stage flex flex-1 flex-col">
      <div
        ref={cardRef}
        tabIndex={-1}
        data-phase={phase === "idle" ? undefined : phase}
        data-face={shown.key}
        aria-busy={phase !== "idle"}
        style={{ "--flip-dir": direction } as React.CSSProperties}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget || phase === "idle") return;
          advance(phase);
        }}
        className={cn(
          "flip-card flex min-h-[calc(100dvh-9.5rem)] flex-1 flex-col rounded-3xl border border-foreground bg-card p-6 text-card-foreground shadow-(--shadow-card) outline-hidden will-change-transform sm:min-h-160 sm:p-8",
          faceClassName?.(shown.key),
        )}
      >
        {renderFace(shown.key)}
      </div>
    </div>
  );
}
