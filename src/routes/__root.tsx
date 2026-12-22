import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MoonPhases } from "@/components/site/ornaments";
import { Button } from "@/components/ui/button";

function NotFoundComponent() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-20 text-center">
      <MoonPhases />
      <h1 className="mt-8 text-5xl">Seite nicht gefunden</h1>
      <p className="mt-4 text-muted-foreground">
        Diese Seite gibt es nicht – vielleicht wurde sie verschoben oder die Adresse enthält einen
        Tippfehler.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="touch">
          <Link to="/">Zur Startseite</Link>
        </Button>
        <Button asChild size="touch" variant="outline">
          <Link to="/cases">Alle Fälle ansehen</Link>
        </Button>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center" role="alert">
        <h1 className="text-4xl">Diese Seite konnte nicht geladen werden</h1>
        <p className="mt-4 text-muted-foreground">
          Es ist ein unerwarteter Fehler aufgetreten. Deine gespeicherten Einträge sind davon nicht
          betroffen. Bitte versuche es erneut.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            size="touch"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Erneut versuchen
          </Button>
          <Button asChild size="touch" variant="outline">
            <a href="/">Zur Startseite</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "easytarot – Tarot deuten üben" },
      {
        name: "description",
        content:
          "easytarot ist ein Tarot-Übungsraum: fiktive Lebenssituationen lesen, eigene Karten legen, deuten und die Wahrheit dahinter aufdecken.",
      },
      { name: "theme-color", content: "#130D1D" },
      { property: "og:site_name", content: "easytarot" },
      { property: "og:title", content: "easytarot – Tarot deuten üben" },
      {
        property: "og:description",
        content:
          "Fiktive Lebenssituationen lesen, eigene Karten legen, deuten und die Wahrheit dahinter aufdecken.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "de_DE" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="inhalt" key={pathname} className="flex-1 animate-page-in">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
