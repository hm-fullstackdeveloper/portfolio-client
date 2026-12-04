import Image from "next/image";
import { Brain, Briefcase, CalendarCheck, Code, GraduationCap, History, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { ABOUT, EXPERIENCE } from "@/lib/data";
import type { HighlightIconName } from "@/lib/types";

const HIGHLIGHT_ICONS: Record<HighlightIconName, LucideIcon> = {
  "problem-solving": Brain,
  learning: History,
  interest: Code,
  goal: Target,
};

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="about-heading"
          eyebrow="About Me"
          title="Turning ideas into practical digital solutions"
          description="A little about my journey, mindset and goals as a Full-Stack Web Developer."
        />

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[18rem_1fr] lg:gap-14">
          {/* Profile photo — placeholder until the real image is provided. */}
          <div className="mx-auto w-full max-w-xs lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted/40">
              {ABOUT.photo.src ? (
                <Image
                  src={ABOUT.photo.src}
                  alt={ABOUT.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 18rem"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <span
                    aria-hidden="true"
                    className="flex size-20 items-center justify-center rounded-full border border-border bg-background text-2xl font-semibold text-muted-foreground"
                  >
                    TI
                  </span>
                  <p className="text-sm text-muted-foreground">Professional photo coming soon</p>
                </div>
              )}
            </div>
          </div>

          {/* Introduction + highlights */}
          <div>
            <div className="space-y-5">
              {ABOUT.intro.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-lg leading-relaxed text-foreground sm:text-xl"
                      : "text-base leading-relaxed text-muted-foreground"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ABOUT.highlights.map((highlight) => {
                const Icon = HIGHLIGHT_ICONS[highlight.icon];
                return (
                  <div
                    key={highlight.title}
                    className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/20"
                  >
                    <Icon className="size-5 text-primary" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-semibold text-foreground">{highlight.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Professional experience — sales role, presented with transferable skills. */}
        <div className="mt-12 rounded-2xl border border-border bg-card p-6 sm:mt-16 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                <Briefcase className="size-3.5" aria-hidden="true" />
                Professional Experience
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">{EXPERIENCE.position}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {EXPERIENCE.company} · {EXPERIENCE.department} Department
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground">
              <CalendarCheck className="size-3.5" aria-hidden="true" />
              Joined {EXPERIENCE.joinedAt}
            </span>
          </div>

          <div className="mt-6 grid gap-8 border-t border-border/70 pt-6 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-foreground">Key Responsibilities</h4>
              <ul className="mt-3 space-y-2.5">
                {EXPERIENCE.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground">Transferable Skills</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A sales role that sharpened communication, analysis and relationship management —
                skills I bring into every development project.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {EXPERIENCE.transferableSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Education — clearly marked placeholder, no invented details. */}
        <div className="mt-6 flex items-start gap-4 rounded-2xl border border-dashed border-border p-6">
          <GraduationCap
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-sm font-semibold text-foreground">Education</h3>
            <p className="mt-1 text-sm text-muted-foreground">{ABOUT.educationNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
