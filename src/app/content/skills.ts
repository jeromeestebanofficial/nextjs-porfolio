import { Network, type LucideIcon } from "lucide-react";

export type Skill = { name: string; icon: string | LucideIcon };
type SkillGroup = { title: string; skills: Skill[] };

const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Interface",
    skills: [
      { name: "Next.js", icon: "/tool-icons/nextjs-original.svg" },
      { name: "React", icon: `${ICON_BASE}/react/react-original.svg` },
      { name: "SvelteKit", icon: `${ICON_BASE}/svelte/svelte-original.svg` },
      { name: "Tailwind CSS", icon: `${ICON_BASE}/tailwindcss/tailwindcss-original.svg` },
      { name: "TypeScript", icon: `${ICON_BASE}/typescript/typescript-original.svg` },
      { name: "JavaScript", icon: "/tool-icons/javascript-original.svg" },
      { name: "Flutter", icon: `${ICON_BASE}/flutter/flutter-original.svg` },
      { name: "Dart", icon: `${ICON_BASE}/dart/dart-original.svg` },
      { name: "HTML5", icon: "/tool-icons/html5-original.svg" },
      { name: "CSS3", icon: "/tool-icons/css3-original.svg" },
      { name: "Bootstrap", icon: "/tool-icons/bootstrap-original.svg" },
      { name: "Bulma", icon: "/tool-icons/bulma-plain.svg" },
    ],
  },
  {
    title: "Server",
    skills: [
      { name: "Laravel", icon: "/tool-icons/laravel-original.svg" },
      { name: "PHP", icon: "/tool-icons/php-original.svg" },
      { name: "Node.js", icon: "/tool-icons/nodejs-original.svg" },
      { name: "Express", icon: "/tool-icons/express-original.svg" },
      { name: "Python", icon: "/tool-icons/python-original.svg" },
      { name: "WebSockets", icon: Network },
      { name: "OpenAI API", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openai.svg" },
      { name: "WordPress", icon: `${ICON_BASE}/wordpress/wordpress-plain.svg` },
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "Supabase", icon: `${ICON_BASE}/supabase/supabase-original.svg` },
      { name: "Firebase", icon: `${ICON_BASE}/firebase/firebase-original.svg` },
      { name: "PostgreSQL", icon: `${ICON_BASE}/postgresql/postgresql-original.svg` },
      { name: "MySQL", icon: "/tool-icons/mysql-original.svg" },
      { name: "Redis", icon: `${ICON_BASE}/redis/redis-original.svg` },
      { name: "SQLite", icon: `${ICON_BASE}/sqlite/sqlite-original.svg` },
    ],
  },
  {
    title: "Delivery",
    skills: [
      { name: "Vercel", icon: `${ICON_BASE}/vercel/vercel-original.svg` },
      { name: "Docker", icon: "/tool-icons/docker-original.svg" },
      { name: "GitHub", icon: "/tool-icons/github-original.svg" },
      { name: "Postman", icon: "/tool-icons/postman-original.svg" },
      { name: "FileZilla", icon: "/tool-icons/filezilla-original.svg" },
      { name: "PuTTY", icon: "/tool-icons/putty-original.svg" },
    ],
  },
];
