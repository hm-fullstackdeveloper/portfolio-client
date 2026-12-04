"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The resume file has not been provided yet. Once the real PDF is added to
 * `public/`, set this to its path (e.g. "/resume.pdf") and the button turns
 * into a working download link — no other changes needed.
 *
 * While empty, the button renders in a disabled state so no broken or
 * fake download URL is ever shipped.
 */
const RESUME_URL = "";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  // Follow the URL hash (e.g. /#projects) so the active link updates after
  // a navigation. State is only set from the event handler, never
  // synchronously inside the effect.
  useEffect(() => {
    const syncFromHash = () => {
      setActiveId(window.location.hash.slice(1) || "home");
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Highlight the section currently in view as the user scrolls the page.
  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.getElementById(href.slice(1))
    ).filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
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

  const resumeControl = RESUME_URL ? (
    <a
      href={RESUME_URL}
      download
      className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full px-4 md:w-auto")}
    >
      Resume
    </a>
  ) : (
    <Button variant="default" size="lg" disabled className="w-full px-4 md:w-auto">
      Resume
      <span className="sr-only"> (coming soon)</span>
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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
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
          <div className="mt-2 border-t border-border/70 pt-4">{resumeControl}</div>
        </nav>
      </div>
    </header>
  );
}
