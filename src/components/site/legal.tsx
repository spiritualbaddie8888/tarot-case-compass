import type { ReactNode } from "react";

/** Small uppercase label used above headings and on card faces. */
export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase ${className}`}
    >
      {children}
    </p>
  );
}

/** Shell for the plain text pages (How to Play, About, Imprint, Privacy Policy). */
export function TextPage({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-10 pb-20 sm:px-6 sm:pt-16">
      <Label>{label}</Label>
      <h1 className="mt-4 text-5xl leading-none sm:text-6xl">{title}</h1>
      <div className="mt-12 space-y-10">{children}</div>
    </div>
  );
}

export function TextSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

/** Clearly marked blank the site operator has to fill in. */
export function OperatorPlaceholder({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-input bg-muted px-4 py-3 text-sm text-foreground">
      <span className="font-semibold">To be completed by the site operator: </span>
      {children}
    </p>
  );
}
