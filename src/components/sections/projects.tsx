import Image from "next/image";
import { BookOpen, Check, ExternalLink, Heart } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/sections/section-heading";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import booknookScreenshot from "../../../public/website-screensort/BookNook Portfolio Showcase-2.png"
import wedplanScreenshot from "../../../public/website-screensort/WedPlan_ Your Perfect Wedding.png"



/** Placeholder artwork per project until real screenshots are provided. */
const PROJECT_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  booknook: BookOpen,
  wedplan: Heart,
};

type ProjectLinkProps = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

function ProjectLink({ label, href, icon: Icon }: ProjectLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant: "outline", size: "lg" }), "gap-2")}
    >
      <Icon aria-hidden="true" />
      {label}
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = PROJECT_ICONS[project.id] ?? BookOpen;
  const number = String(index + 1).padStart(2, "0");

const PROJECT_SCREENSHOTS: Record<string, typeof booknookScreenshot> = {
  booknook: booknookScreenshot,
  wedplan: wedplanScreenshot,
};
  const screenshot = PROJECT_SCREENSHOTS[project.id];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20">
      {/* Screenshot — placeholder until a real image path is configured. */}
      <div className="relative aspect-video overflow-hidden border-b border-border bg-linear-to-br from-muted to-background">
        {screenshot ? (
          <Image
            src={screenshot}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <Icon className="size-10 text-muted-foreground/60" aria-hidden="true" />
            <span className="text-xs uppercase tracking-widest text-muted-foreground/80">
              Screenshot coming soon
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
            {number}
          </span>
          <span className="text-right text-xs uppercase tracking-widest text-muted-foreground">
            {project.type}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">{project.title}</h3>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground">
            Key Features
          </h4>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons render only when a real URL exists — never a fake link. */}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.liveUrl ? (
            <ProjectLink label="Live Demo" href={project.liveUrl} icon={ExternalLink} />
          ) : null}
          {project.github.client ? (
            <ProjectLink label="Client" href={project.github.client} icon={GitHubIcon} />
          ) : null}
          {project.github.server ? (
            <ProjectLink label="Server" href={project.github.server} icon={GitHubIcon} />
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title="Selected projects"
          description="A selection of web applications I've built with modern frontend and backend technologies."
        />

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
