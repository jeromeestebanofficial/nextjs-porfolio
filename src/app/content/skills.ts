import { PROJECTS } from "./projects";

export type SkillGroupId = "interface" | "server" | "data" | "delivery";

export type Skill = {
  name: string;
  /** Project tag to count usage against, when it differs from the name. */
  tag?: string;
  /** devicon path, e.g. "react/react-original". No icon: listed but not drawn in 3D. */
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
      { name: "Tailwind CSS", tag: "Tailwind", icon: "tailwindcss/tailwindcss-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "Flutter", icon: "flutter/flutter-original" },
    ],
  },
  {
    id: "server",
    title: "Server",
    note: "Where the rules live",
    skills: [
      { name: "Laravel", icon: "laravel/laravel-original" },
      { name: "PHP", icon: "php/php-original" },
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "Express", icon: "express/express-original" },
      { name: "Python", icon: "python/python-original" },
      { name: "WebSockets" },
    ],
  },
  {
    id: "data",
    title: "Data",
    note: "What has to be right",
    skills: [
      { name: "MySQL", icon: "mysql/mysql-original" },
      { name: "Redis", icon: "redis/redis-original" },
      { name: "SQLite", icon: "sqlite/sqlite-original" },
      { name: "Firebase", icon: "firebase/firebase-original" },
      { name: "OpenAI API" },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    note: "Getting it to users",
    skills: [
      { name: "Docker", icon: "docker/docker-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "Postman", icon: "postman/postman-original" },
      { name: "WordPress", icon: "wordpress/wordpress-plain" },
      { name: "FileZilla", icon: "filezilla/filezilla-plain" },
      { name: "PuTTY", icon: "putty/putty-original" },
    ],
  },
];

export const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export function skillUsage(skill: Skill) {
  const tag = skill.tag ?? skill.name;
  return PROJECTS.filter((project) => project.tags.includes(tag)).length;
}
