/**
 * Structured types for the portfolio's editable content.
 *
 * All copy lives in `src/lib/data.ts` — components render it but never
 * hardcode it, so content can be updated in one place.
 */

/** Keys mapped to lucide icons in the Skills section. */
export type SkillIconName =
  | "frontend"
  | "frameworks"
  | "styling"
  | "backend"
  | "database"
  | "authentication"
  | "tools"
  | "deployment";

/** Keys mapped to lucide icons in the About section highlights. */
export type HighlightIconName = "problem-solving" | "learning" | "interest" | "goal";

export interface Highlight {
  icon: HighlightIconName;
  title: string;
  description: string;
}

export interface AboutContent {
  /**
   * Path to the professional photo (e.g. "/images/tariqul.jpg").
   * While empty, a placeholder is rendered — no broken image.
   */
  photo: { src: string; alt: string };
  /** Introduction paragraphs. */
  intro: string[];
  highlights: Highlight[];
  /**
   * Education placeholder. Only fill this in with verified details —
   * never invent institutions, degrees or passing years.
   */
  educationNote: string;
}

export interface Experience {
  company: string;
  position: string;
  department: string;
  joinedAt: string;
  /**
   * Editable draft responsibilities. Keep these free of invented
   * metrics, percentages or business results.
   */
  responsibilities: string[];
  /** Skills from this role that transfer to software work. */
  transferableSkills: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconName;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  type: string;
  /**
   * Screenshot path (e.g. "/projects/booknook.png").
   * While empty, a styled placeholder is rendered.
   */
  image: string;
  tech: string[];
  /**
   * Draft feature list — candidates to verify against the live app,
   * not confirmed claims.
   */
  features: string[];
  /** Empty string = button hidden. Never render a fake link. */
  liveUrl: string;
  github: {
    client: string;
    server: string;
  };
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
