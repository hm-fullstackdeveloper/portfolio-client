import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { ABOUT } from "@/lib/data";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.github, icon: GitHubIcon },
  { label: "LinkedIn", href: SITE.linkedin, icon: LinkedInIcon },
];

/**
 * Homepage hero — the visible introduction at the top of the page.
 * All copy comes from `SITE` and `ABOUT` so nothing is hardcoded here.
 */
export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          {/* Introduction */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {SITE.title}
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {SITE.name}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {ABOUT.intro[0]}
            </p>

            {/* Primary and secondary calls to action */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-2 px-6")}
              >
                View My Projects
                <ArrowRight aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "gap-2 px-6")}
              >
                Contact Me
              </a>
            </div>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Profile photo — placeholder until a real image is provided. */}
          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted/40">
              {ABOUT.photo.src ? (
                <Image
                  src={ABOUT.photo.src}
                  alt={ABOUT.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <span
                    aria-hidden="true"
                    className="flex size-24 items-center justify-center rounded-full border border-border bg-background text-3xl font-semibold text-muted-foreground"
                  >
                    TI
                  </span>
                  <p className="text-sm text-muted-foreground">Professional photo coming soon</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
