import { cn } from "@/lib/utils";

/** Crescent-and-star mark of the easytarot wordmark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <path d="M18 4A12 12 0 0 0 18 28A8 12 0 0 1 18 4Z" className="fill-gold" />
      <path d="M24 10l1 2.8 2.8 1-2.8 1L24 17.6l-1-2.8-2.8-1 2.8-1Z" className="fill-foreground" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-display text-2xl leading-none tracking-wide">
        easy<span className="text-gold italic">tarot</span>
      </span>
    </span>
  );
}

/** Row of five moon phases: new, waxing, full, waning, new. */
export function MoonPhases({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 148 24"
      aria-hidden="true"
      className={cn("h-5 w-auto text-gold", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="12" cy="12" r="7" opacity="0.5" />
      <path d="M43 5A7 7 0 0 1 43 19A4 7 0 0 0 43 5Z" fill="currentColor" opacity="0.8" />
      <circle cx="74" cy="12" r="8" fill="currentColor" />
      <path d="M105 5A7 7 0 0 0 105 19A4 7 0 0 1 105 5Z" fill="currentColor" opacity="0.8" />
      <circle cx="136" cy="12" r="7" opacity="0.5" />
    </svg>
  );
}

/** Delicate divider: two hairlines meeting at a small star. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center gap-4", className)}>
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold/60 sm:w-28" />
      <svg viewBox="0 0 16 16" className="size-3 fill-gold">
        <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8Z" />
      </svg>
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold/60 sm:w-28" />
    </div>
  );
}

/** Small constellation drawing used as a quiet background accent. */
export function Constellation({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 140"
      aria-hidden="true"
      className={cn("text-gold", className)}
      fill="none"
      stroke="currentColor"
    >
      <path d="M12 96 62 60 108 78 150 30 204 48" strokeWidth="0.6" opacity="0.45" />
      <path d="M108 78 128 122" strokeWidth="0.6" opacity="0.45" />
      {[
        [12, 96, 2],
        [62, 60, 2.6],
        [108, 78, 2],
        [150, 30, 3],
        [204, 48, 2],
        [128, 122, 1.8],
      ].map(([cx, cy, r]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="currentColor"
          stroke="none"
          className="animate-twinkle"
          style={{ animationDelay: `${((cx ?? 0) % 5) * 0.7}s` }}
        />
      ))}
    </svg>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-xs font-medium tracking-[0.28em] text-gold uppercase", className)}>
      {children}
    </p>
  );
}
