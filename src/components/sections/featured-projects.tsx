import { ArrowRight, ExternalLink } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/sections/section-heading";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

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

/** Compact card — title, type, tech stack and working links only. */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20">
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
    </article>
  );
}

/**
 * Homepage highlight of the featured projects from `PROJECTS` —
 * a compact version of the full Projects section below.
 */
export function FeaturedProjects() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="border-t border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="featured-heading"
          eyebrow="Featured"
          title="Featured projects"
          description="A closer look at BookNook and WedPlan."
        />

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-8 flex">
          <a
            href="#projects"
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "gap-2 px-4 text-muted-foreground hover:text-foreground"
            )}
          >
            All projects
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
