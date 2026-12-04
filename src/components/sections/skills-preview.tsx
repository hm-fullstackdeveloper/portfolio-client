import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SKILL_CATEGORIES } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Categories shown in the homepage preview — a subset of `SKILL_CATEGORIES`. */
const PREVIEW_CATEGORY_IDS = [
  "frontend",
  "frameworks",
  "styling",
  "backend",
  "database",
  "authentication",
];

/**
 * Compact skills teaser — selected chips from the existing skills data,
 * linking to the full Skills section. No ratings or percentages.
 */
export function SkillsPreview() {
  const previewSkills = SKILL_CATEGORIES.filter((category) =>
    PREVIEW_CATEGORY_IDS.includes(category.id)
  ).flatMap((category) => category.skills);

  return (
    <section aria-label="Skills preview" className="border-b border-border pb-14 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Skills</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {previewSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-sm font-medium text-muted-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#skills"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2 justify-self-start px-6"
            )}
          >
            Full skillset
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
