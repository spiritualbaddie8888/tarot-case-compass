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
import { SiteHeader } from "@/components/site/site-header";
import { Button } from "@/components/ui/button";

function NotFoundComponent() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-16 text-center">
      <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">404</p>
      <h1 className="mt-4 text-5xl leading-none">Page not found.</h1>
      <p className="mt-5 text-muted-foreground">
        This page does not exist. It may have moved, or the address has a typo.
      </p>
      <div className="mt-10 flex flex-col gap-3">
        <Button asChild size="xl">
          <Link to="/play">Go to levels</Link>
        </Button>
        <Button asChild size="xl" variant="outline">
          <Link to="/">Home</Link>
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
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md text-center" role="alert">
        <h1 className="text-4xl leading-none">This page could not be loaded.</h1>
        <p className="mt-5 text-muted-foreground">
          Something unexpected went wrong. Your saved progress is not affected. Please try again.
        </p>
        <div className="mt-10 flex flex-col gap-3">
          <Button
            size="xl"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </Button>
          <Button asChild size="xl" variant="outline">
            <a href="/">Home</a>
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
      { title: "easytarot – Learn Tarot. Play. Discover." },
      {
        name: "description",
        content:
          "A minimalist Tarot learning game: read a fictional situation, draw cards from your own deck, write your interpretation and reveal the truth.",
      },
      { name: "theme-color", content: "#FFFFFF" },
      { property: "og:site_name", content: "easytarot" },
      { property: "og:title", content: "easytarot – Learn Tarot. Play. Discover." },
      {
        property: "og:description",
        content:
          "Read a fictional situation, draw cards from your own deck, write your interpretation and reveal the truth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary" },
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
    <html lang="en">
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
      <div className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" key={pathname} className="flex flex-1 animate-page-in flex-col">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
      </div>
    </QueryClientProvider>
  );
}
