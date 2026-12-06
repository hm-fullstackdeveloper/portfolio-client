"use client";

import Link from "next/link";
import { Download, Eye, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, RESUME, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Section ids the Navbar tracks, in page order: ["home", "about", ...]. */
const SECTION_IDS = NAV_LINKS.map(({ href }) => href.slice(1));

type NavbarProps = {
  /** Whether the resume PDF exists — checked once in `layout.tsx`. */
  resumeAvailable?: boolean;
};

export function Navbar({ resumeAvailable = true }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const headerRef = useRef<HTMLElement>(null);

  // Highlight the section the user is currently looking at.
  //
  // A single scroll-position sync replaces the old `hashchange` listener and
  // IntersectionObserver, because both missed real cases:
  //  - Next.js navigates with `history.pushState`, so `hashchange` never
  //    fires for same-page nav clicks;
  //  - `#home` wraps the entire page, so it stops intersecting (and stops
  //    being re-reported) as soon as the page is scrolled — the underline
  //    then got stuck on some other section.
  // Position-based sync also covers direct URLs, refresh, back/forward and
  // plain scrolling, with exactly one link active at any time.
  useEffect(() => {
    const threshold = (headerRef.current?.offsetHeight ?? 64) + 96;

    const resolveActiveId = () => {
      const lastId = SECTION_IDS[SECTION_IDS.length - 1];
      const lastSection = document.getElementById(lastId);
      const atPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      // At the very bottom of the page the last section wins — its top may
      // never cross the threshold above. Only applies when that section
      // actually exists and is on screen (e.g. not on the 404 page).
      if (
        atPageBottom &&
        lastSection &&
        lastSection.getBoundingClientRect().top < window.innerHeight
      ) {
        return lastId;
      }

      // Otherwise: the last section whose top has passed under the header.
      let active = SECTION_IDS[0];
      let closestTop = -Infinity;
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        if (top <= threshold && top > closestTop) {
          closestTop = top;
          active = id;
        }
      }
      return active;
    };

    let frame = 0;
    let mounted = true;
    const sync = () => {
      frame = 0;
      if (!mounted) return;
      setActiveId((previous) => {
        const next = resolveActiveId();
        return next === previous ? previous : next;
      });
    };
    // Coalesce scroll events to one measurement per animation frame.
    const scheduleSync = () => {
      if (!mounted || frame) return;
      frame = window.requestAnimationFrame(sync);
    };

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    // Late layout shifts (web fonts, images) move sections without firing
    // a scroll event, so re-check once everything has settled.
    window.addEventListener("load", scheduleSync);
    document.fonts?.ready.then(scheduleSync).catch(() => undefined);
    sync();

    return () => {
      mounted = false;
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("load", scheduleSync);
    };
  }, []);

  // Let keyboard users dismiss the open mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  // Download opens the real PDF with a professional filename; View opens
  // it in a new tab. If the file is missing, `layout.tsx` has already
  // logged a warning — we render a disabled button rather than a link
  // that would 404.
  const resumeControl = resumeAvailable ? (
    <>
      <a
        href={RESUME.url}
        download={RESUME.filename}
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "w-full gap-2 px-4 md:w-auto",
        )}
      >
        <Download aria-hidden="true" />
        Resume
      </a>
      <a
        href={RESUME.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View resume (opens in a new tab)"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "w-full gap-2 px-4 md:w-auto",
        )}
      >
        <Eye aria-hidden="true" />
        View
      </a>
    </>
  ) : (
    <Button variant="default" size="lg" disabled className="w-full px-4 md:w-auto">
      Resume
      <span className="sr-only"> (resume PDF not available)</span>
    </Button>
  );

  const renderLinks = (isMobile: boolean) =>
    NAV_LINKS.map(({ label, href }) => {
      const isActive = activeId === href.slice(1);
      return (
        <Link
          key={href}
          href={href}
          aria-current={isActive ? "location" : undefined}
          onClick={closeMenu}
          className={cn(
            "relative rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
            isMobile ? "block px-3 py-2.5 text-base" : "px-3.5 py-2 text-sm",
            isActive
              ? "font-medium text-foreground"
              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
          )}
        >
          {label}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary transition-opacity",
              isActive ? "opacity-100" : "opacity-0"
            )}
          />
        </Link>
      );
    });

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          {SITE.brand}
          <span className="text-primary">.</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-1">
            {renderLinks(false)}
          </nav>
          {resumeControl}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="md:hidden"
        >
          {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="border-t border-border bg-background md:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
          {renderLinks(true)}
          <div className="mt-2 flex flex-col gap-2 border-t border-border/70 pt-4">
            {resumeControl}
          </div>
        </nav>
      </div>
    </header>
  );
}
