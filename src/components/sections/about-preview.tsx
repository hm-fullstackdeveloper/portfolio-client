import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ABOUT } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Short About teaser on the homepage — only the first intro paragraph
 * from `ABOUT`, with a link to the full About section.
 */
export function AboutPreview() {
  return (
    <section aria-label="About preview" className="pt-14 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">About</p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {ABOUT.intro[0]}
            </p>
          </div>

          <a
            href="#about"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2 justify-self-start px-6"
            )}
          >
            More about me
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
