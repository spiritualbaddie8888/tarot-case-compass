import { Link } from "@tanstack/react-router";

import { Wordmark } from "./ornaments";

const linkClass =
  "inline-flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring data-[status=active]:text-gold";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          aria-label="easytarot – Startseite"
          className="rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Wordmark />
        </Link>
        <nav aria-label="Hauptnavigation" className="flex items-center sm:gap-2">
          <Link to="/cases" className={linkClass}>
            Fälle
          </Link>
          <Link
            to="/"
            hash="so-funktionierts"
            className={linkClass}
            activeOptions={{ includeHash: true }}
          >
            <span className="sm:hidden">Ablauf</span>
            <span className="hidden sm:inline">So funktioniert’s</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
