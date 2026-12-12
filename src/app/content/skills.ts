import { PROJECTS } from "./projects";

export type SkillGroupId = "interface" | "server" | "data" | "delivery";

export type Skill = {
  name: string;
  /** Equivalent project tags, when they differ from the display name. */
  tags?: string[];
  /** Existing Devicon path. Skills without an icon use a text label on the map. */
  icon?: string;
};

export type SkillGroup = { id: SkillGroupId; title: string; note: string; skills: Skill[] };

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "interface",
    title: "Interface",
    note: "What people touch",
    skills: [
      { name: "Next.js", icon: "nextjs/nextjs-original" },
      { name: "React", icon: "react/react-original" },
      { name: "SvelteKit", icon: "svelte/svelte-original" },
      { name: "Tailwind CSS", tags: ["Tailwind"], icon: "tailwindcss/tailwindcss-original" },
      { name: "TypeScript" },
      { name: "Flutter/Dart", tags: ["Flutter", "Dart"], icon: "flutter/flutter-original" },
    ],
  },
  {
    id: "server",
    title: "Server",
    note: "Where the rules live",
    skills: [
      { name: "Laravel/PHP", tags: ["Laravel", "PHP"], icon: "laravel/laravel-original" },
      { name: "Node.js", icon: "nodejs/nodejs-original" },
    ],
  },
  {
    id: "data",
    title: "Data",
    note: "What has to be right",
    skills: [
      { name: "Supabase" },
      { name: "Firebase", icon: "firebase/firebase-original" },
      { name: "PostgreSQL/MySQL", tags: ["PostgreSQL", "MySQL"], icon: "mysql/mysql-original" },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    note: "Getting it to users",
    skills: [{ name: "Vercel" }],
  },
];

export const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

// Verified stack details omitted from the work cards' short tag lists.
const EXTRA_PROJECT_TAGS: Record<string, string[]> = {
  tuluyan: ["PostgreSQL", "Vercel"],
  digidining: ["TypeScript", "Node.js"],
  portfolio: ["React", "TypeScript", "Vercel"],
};

export function skillUsage(skill: Skill) {
  const tags = skill.tags ?? [skill.name];
  const projectStacks = [
    ...PROJECTS.map((project) => [...project.tags, ...(EXTRA_PROJECT_TAGS[project.slug] ?? [])]),
    ["Node.js", "Flutter"], // AI Reel Studio
  ];
  return projectStacks.filter((stack) => tags.some((tag) => stack.includes(tag))).length;
}
