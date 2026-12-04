import Link from "next/link";
import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { NAV_LINKS, SITE } from "@/lib/site";

type SocialLink = {
  label: string;
  href: string;
  /** Opens in a new tab with security attributes when true. */
  external: boolean;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: SITE.github, external: true, icon: GitHubIcon },
  { label: "LinkedIn", href: SITE.linkedin, external: true, icon: LinkedInIcon },
  { label: "Email", href: `mailto:${SITE.email}`, external: false, icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-md md:col-span-2 lg:col-span-1">
            <p className="text-lg font-semibold tracking-tight text-foreground">{SITE.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{SITE.title}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Building modern, responsive, and user-friendly web applications with modern web
              technologies.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Connect
            </h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ label, href, external, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/70 pt-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
