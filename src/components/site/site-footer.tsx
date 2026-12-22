import { Link } from "@tanstack/react-router";

import { MoonPhases, Wordmark } from "./ornaments";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-md";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Wordmark />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Tarot dient hier der persönlichen Reflexion und Unterhaltung. Es ersetzt keine
              medizinische, rechtliche oder finanzielle Beratung durch Fachleute. Alle Fälle sind
              frei erfunden.
            </p>
          </div>
          <nav aria-label="Fußnavigation" className="flex flex-wrap gap-x-8 gap-y-1">
            <Link to="/cases" className={linkClass}>
              Alle Fälle
            </Link>
            <Link to="/impressum" className={linkClass}>
              Impressum
            </Link>
            <Link to="/datenschutz" className={linkClass}>
              Datenschutz
            </Link>
          </nav>
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-border/50 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} easytarot · Deine Übungseinträge bleiben in deinem Browser.
          </p>
          <MoonPhases className="h-4 opacity-70" />
        </div>
      </div>
    </footer>
  );
}
