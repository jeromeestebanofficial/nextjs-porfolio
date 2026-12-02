"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

type Tool = { name: string; icon: string };

const GROUPS: { label: string; accent: string; tools: Tool[] }[] = [
  {
    label: "Frontend",
    accent: "text-cyan-300/80",
    tools: [
      { name: "HTML", icon: "html5/html5-original" },
      { name: "CSS", icon: "css3/css3-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "Next.js", icon: "nextjs/nextjs-original" },
      { name: "Bootstrap", icon: "bootstrap/bootstrap-original" },
      { name: "Bulma", icon: "bulma/bulma-plain" },
    ],
  },
  {
    label: "Backend",
    accent: "text-violet-300/80",
    tools: [
      { name: "Laravel", icon: "laravel/laravel-original" },
      { name: "PHP", icon: "php/php-original" },
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "Express", icon: "express/express-original" },
      { name: "MySQL", icon: "mysql/mysql-original" },
      { name: "Python", icon: "python/python-original" },
    ],
  },
  {
    label: "Tooling",
    accent: "text-fuchsia-300/80",
    tools: [
      { name: "Docker", icon: "docker/docker-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "Postman", icon: "postman/postman-original" },
      { name: "FileZilla", icon: "filezilla/filezilla-original" },
      { name: "PuTTY", icon: "putty/putty-original" },
    ],
  },
];

function ToolTile({ tool }: { tool: Tool }) {
  const [broken, setBroken] = useState(false);

  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.8 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
      }}
      whileHover={{ y: -6, scale: 1.08 }}
      className="group relative"
    >
      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-white/92 shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(103,232,249,0.35)] sm:h-14 sm:w-14">
        {broken ? (
          <span className="font-mono text-xs font-bold text-zinc-800">{tool.name.slice(0, 2)}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${ICON_BASE}/${tool.icon}.svg`}
            alt=""
            className="h-6 w-6 object-contain sm:h-7 sm:w-7"
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setBroken(true)}
          />
        )}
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
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.05 }}
            className="mt-3 flex flex-wrap gap-x-3 gap-y-3 sm:gap-x-4"
          >
            {group.tools.map((tool) => (
              <ToolTile key={tool.name} tool={tool} />
            ))}
          </motion.ul>
        </div>
      ))}
    </div>
  );
}
