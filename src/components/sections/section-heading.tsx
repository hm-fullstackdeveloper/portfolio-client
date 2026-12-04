import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** id of the heading, referenced by the section's aria-labelledby. */
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

/**
 * Consistent heading block used by every section so the visual
 * hierarchy stays identical across the page.
 */
export function SectionHeading({ id, eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
