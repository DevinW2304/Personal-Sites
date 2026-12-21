"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";

const linkClass =
  "rounded-md px-3 py-2 font-bold text-foreground underline-offset-[6px] decoration-2 hover:underline";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 h-16">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="font-heading text-xl text-foreground md:text-2xl">
          Devin Washington
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <Link href="/accessibility/" className={linkClass}>
            Accessibility
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(20rem,85vw)] gap-0 text-base">
              <SheetHeader className="border-b p-5">
                <SheetTitle className="font-heading text-2xl font-normal">Menu</SheetTitle>
                <SheetDescription className="sr-only">Pages and sections of this site</SheetDescription>
              </SheetHeader>
              <nav aria-label="Main" className="flex flex-col p-3">
                {[...NAV_LINKS, { href: "/accessibility/", label: "Accessibility" }].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-lg font-bold hover:bg-muted"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
