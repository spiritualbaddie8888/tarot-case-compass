import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const MENU = [
  { to: "/", label: "Home" },
  { to: "/play", label: "Play" },
  { to: "/how-to-play", label: "How to Play" },
  { to: "/about", label: "About" },
  { to: "/imprint", label: "Imprint" },
  { to: "/privacy", label: "Privacy Policy" },
] as const;

const focusRing =
  "rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Wordmark() {
  return <span className="text-base font-bold tracking-tight">easytarot</span>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
      <Link
        to="/"
        aria-label="easytarot – home"
        className={`inline-flex min-h-11 items-center ${focusRing}`}
      >
        <Wordmark />
      </Link>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label="Open menu"
            className={`-mr-2 inline-flex size-11 items-center justify-center ${focusRing}`}
          >
            <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full border-l border-border p-0 sm:max-w-sm">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Pages of easytarot</SheetDescription>
          <nav aria-label="Main" className="flex h-full flex-col px-6 pt-20 pb-8">
            <ul className="space-y-1">
              {MENU.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    className={`flex min-h-14 items-center text-3xl font-bold tracking-tight decoration-2 underline-offset-8 hover:underline data-[status=active]:underline ${focusRing}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
