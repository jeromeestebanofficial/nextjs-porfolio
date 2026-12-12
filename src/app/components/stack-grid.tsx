"use client";

import { motion } from "framer-motion";

type Tool = { name: string; icon: string };

const GROUPS: { label: string; accent: string; tools: Tool[] }[] = [
  {
    label: "Frontend",
    accent: "text-cyan-300/80",
    tools: [
      { name: "HTML", icon: "html5-original" },
      { name: "CSS", icon: "css3-original" },
      { name: "JavaScript", icon: "javascript-original" },
      { name: "Next.js", icon: "nextjs-original" },
      { name: "Bootstrap", icon: "bootstrap-original" },
      { name: "Bulma", icon: "bulma-plain" },
    ],
  },
  {
    label: "Backend",
    accent: "text-violet-300/80",
    tools: [
      { name: "Laravel", icon: "laravel-original" },
      { name: "PHP", icon: "php-original" },
      { name: "Node.js", icon: "nodejs-original" },
      { name: "Express", icon: "express-original" },
      { name: "MySQL", icon: "mysql-original" },
      { name: "Python", icon: "python-original" },
    ],
  },
  {
    label: "Tooling",
    accent: "text-fuchsia-300/80",
    tools: [
      { name: "Docker", icon: "docker-original" },
      { name: "GitHub", icon: "github-original" },
      { name: "Postman", icon: "postman-original" },
      { name: "FileZilla", icon: "filezilla-original" },
      { name: "PuTTY", icon: "putty-original" },
    ],
  },
];

function ToolTile({ tool }: { tool: Tool }) {
  return (
    <motion.li
      whileHover={{ y: -6, scale: 1.08 }}
      className="group relative"
    >
      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-white/92 shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(103,232,249,0.35)] sm:h-14 sm:w-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/tool-icons/${tool.icon}.svg`}
          alt=""
          width={28}
          height={28}
          className="h-6 w-6 object-contain sm:h-7 sm:w-7"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
      <span className="mt-1.5 block text-center font-mono text-[10px] tracking-wide text-zinc-400 transition-colors group-hover:text-white">
        {tool.name}
      </span>
    </motion.li>
  );
}

/** The stack as logos instead of paragraphs: three labelled rows that pop in one tile at a time. */
export function StackGrid() {
  return (
    <div className="mt-6 space-y-5">
      {GROUPS.map((group) => (
        <div key={group.label}>
          <p className={`font-mono text-[11px] uppercase tracking-[0.22em] ${group.accent}`}>{group.label}</p>
          <ul aria-label={group.label} className="mt-3 flex flex-wrap gap-x-3 gap-y-3 sm:gap-x-4">
            {group.tools.map((tool) => (
              <ToolTile key={tool.name} tool={tool} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
