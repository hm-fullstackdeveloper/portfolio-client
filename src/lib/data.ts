/**
 * Central content file for the portfolio sections.
 *
 * Everything here is editable copy — update this file and the About,
 * Skills, Projects and Contact sections update automatically.
 * Keep unknown information as clearly named placeholders.
 */

import type { AboutContent, Experience, Project, SkillCategory } from "@/lib/types";

export const ABOUT: AboutContent = {
  // Set `src` to the real photo (e.g. "/images/tariqul.jpg") once provided.
  photo: {
    src: "",
    alt: "Professional photo of Tariqul Islam Howlader",
  },
  intro: [
    "I'm Tariqul Islam Howlader, a passionate Full-Stack Web Developer focused on building modern, responsive, and user-friendly web applications.",
    "I enjoy transforming ideas into practical digital solutions using modern web technologies. My development journey is driven by problem-solving, continuous learning, and a strong interest in both frontend and backend development.",
    "I work with technologies like React, Next.js, TypeScript, Node.js, Express.js, and MongoDB to build functional and scalable web applications.",
    "My goal is to grow as a professional Full-Stack Developer, contribute to real-world projects, and build meaningful digital experiences.",
  ],
  highlights: [
    {
      icon: "problem-solving",
      title: "Problem Solving",
      description: "My main strength — breaking challenges down into practical, working solutions.",
    },
    {
      icon: "learning",
      title: "Learning Since June 2026",
      description: "Continuous, self-driven learning as the foundation of my development journey.",
    },
    {
      icon: "interest",
      title: "Frontend & Backend",
      description: "A strong interest in both sides of the stack, from interface to server.",
    },
    {
      icon: "goal",
      title: "Full-Stack Developer",
      description: "My career goal: a full-time developer role building meaningful products.",
    },
  ],
  educationNote:
    "Bachelor of Arts (B.A.) — Hella Uddin Ahmed Degree College · Graduated 2024 · CGPA 2.99",
};

/**
 * Professional (non-software) experience — presented as sales experience
 * with transferable skills. Responsibilities are an editable draft.
 */
export const EXPERIENCE: Experience = {
  company: "Emami Bangladesh Limited",
  position: "Sales Promotion Officer",
  department: "Sales",
  joinedAt: "05 October 2024",
  responsibilities: [
    "Sales operations and market development.",
    "Market growth and business development activities.",
    "Retailer and distributor relationship management.",
    "Sales target monitoring and achievement.",
    "Product promotion and brand visibility.",
    "Market analysis and competitor monitoring.",
    "Sales reporting and performance tracking.",
  ],
  transferableSkills: [
    "Communication",
    "Problem Solving",
    "Market Analysis",
    "Relationship Management",
    "Goal Orientation",
  ],
};

/** Skill groups — no ratings or proficiency percentages, by design. */
export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: "frontend", title: "Frontend", icon: "frontend", skills: ["HTML5", "CSS3", "JavaScript", "TypeScript"] },
  { id: "frameworks", title: "Frameworks", icon: "frameworks", skills: ["React.js", "Next.js"] },
  { id: "styling", title: "Styling", icon: "styling", skills: ["Tailwind CSS"] },
  { id: "backend", title: "Backend", icon: "backend", skills: ["Node.js", "Express.js"] },
  { id: "database", title: "Database", icon: "database", skills: ["MongoDB"] },
  { id: "authentication", title: "Authentication", icon: "authentication", skills: ["Better Auth"] },
  { id: "tools", title: "Tools", icon: "tools", skills: ["Git", "GitHub", "VS Code", "Postman"] },
  { id: "deployment", title: "Deployment", icon: "deployment", skills: ["Vercel"] },
];

/**
 * Project cards.
 *
 * NOTE: `features` lists are drafts to verify against the live apps
 * before publishing. Leave `liveUrl` empty until a real URL exists —
 * buttons render only when a valid URL is present.
 */
export const PROJECTS: Project[] = [
  {
    id: "booknook",
    title: "BookNook",
    type: "Online Library Management System",
    image: "",
    tech: ["Next.js", "TypeScript", "MongoDB", "Better Auth"],
    features: [
      "User Authentication",
      "Book Management",
      "Add Book",
      "Update Book",
      "Delete Book",
      "Borrow Book",
      "Return Book",
      "Private Routes",
    ],
    liveUrl: "https://booknook-client-gf1s.vercel.app/",
    github: {
      client: "https://github.com/hm-fullstackdeveloper/booknook-client",
      server: "https://github.com/hm-fullstackdeveloper/booknook-server",
    },
  },
  {
    id: "wedplan",
    title: "WedPlan",
    type: "Wedding Service Booking Platform",
    image: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Express.js", "MongoDB", "Better Auth"],
    features: [
      "Customer and Vendor Roles",
      "Admin Management",
      "Wedding Service Management",
      "Booking Management",
      "Vendor Dashboard",
      "Admin Approval System",
      "Authentication",
      "Responsive Design",
    ],
    liveUrl: "https://wedplan-client-6ewi.vercel.app/",
    github: {
      client: "https://github.com/hm-fullstackdeveloper/wedplan-client",
      server: "https://github.com/hm-fullstackdeveloper/wedplan-server",
    },
  },
];
