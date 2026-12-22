import type { ReactNode } from "react";

import { Eyebrow, OrnamentDivider } from "./ornaments";

export function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
      <OrnamentDivider className="mt-8 justify-start" />
      <div className="mt-10 space-y-10">{children}</div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
}

/** Clearly marked blank the site operator has to fill in. */
export function OperatorPlaceholder({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md border border-dashed border-gold/50 bg-gold/5 px-4 py-3 text-sm text-foreground">
      <span className="font-medium text-gold">Vom Betreiber zu ergänzen: </span>
      {children}
    </p>
  );
}
