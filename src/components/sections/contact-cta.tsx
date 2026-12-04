import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Call-to-action band above the Contact section — links to the existing
 * `#contact` anchor without touching the contact form itself.
 */
export function ContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="border-t border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center sm:px-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</p>
          <h2
            id="contact-cta-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            My inbox is always open — feel free to reach out.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-2 px-6")}
            >
              Contact Me
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
