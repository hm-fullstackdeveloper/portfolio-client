import {
  Code,
  Database,
  Layers,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { SKILL_CATEGORIES } from "@/lib/data";
import type { SkillIconName } from "@/lib/types";

const SKILL_ICONS: Record<SkillIconName, LucideIcon> = {
  frontend: Code,
  frameworks: Layers,
  styling: Palette,
  backend: Server,
  database: Database,
  authentication: ShieldCheck,
  tools: Wrench,
  deployment: Rocket,
};

/**
 * Skill groups come from `src/lib/data.ts`. No ratings or progress
 * bars — only the technologies themselves.
 */
export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border bg-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="My development toolkit"
          description="The technologies I use to build modern, responsive and scalable web applications."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = SKILL_ICONS[category.icon];
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20"
              >
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-lg border border-border bg-background"
                >
                  <Icon className="size-5 text-primary" />
                </span>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-foreground">
                  {category.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
