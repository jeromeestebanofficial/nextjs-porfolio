"use client";

import { useState } from "react";

const PROJECTS = [
  { name: "Tuluyan", stack: "Next.js, TypeScript, Supabase", href: "#work" },
  { name: "Dayboard", stack: "Flutter/Dart, Firebase", href: "#work" },
  { name: "DigiDining", stack: "SvelteKit, Laravel/PHP, MySQL", href: "#work" },
  {
    name: "AI Short-Form Video Studio",
    stack: "Node.js, Flutter",
    href: "https://github.com/jeromeestebanofficial/ai-short-form-video-studio",
  },
];

export function HeroOrbit() {
  const [selected, setSelected] = useState(0);
  const project = PROJECTS[selected];

  return (
    <div className="rounded-card border border-line bg-[#fffbf4] p-3 sm:p-4">
      <div
        role="group"
        aria-label="Project and tech stack navigator"
        className="relative isolate grid grid-cols-2 place-items-center gap-2 sm:mx-auto sm:aspect-[7/4] sm:w-full sm:max-w-[25rem] sm:grid-rows-3"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[6%] inset-y-[10%] -z-10 hidden rounded-[50%] border border-[#e5b68b] sm:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[21%] inset-y-[24%] -z-10 hidden rounded-[50%] border border-dashed border-[#e5b68b] sm:block"
        />
        <a
          href="#contact"
          className="col-span-2 col-start-1 flex min-h-11 flex-col items-center justify-center rounded-full border border-line-strong bg-sheet px-4 py-1 text-center leading-tight focus-visible:outline-[#a34514] sm:row-start-2"
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
            Available for work
          </span>
          <span className="text-xs text-muted">Philippines UTC+8</span>
        </a>
        {PROJECTS.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className="min-h-11 w-full max-w-full cursor-pointer rounded-full border border-line-strong bg-sheet px-2 py-1.5 text-sm font-semibold leading-tight wrap-break-word hover:border-ink focus-visible:outline-[#a34514] aria-pressed:border-[#a34514] aria-pressed:bg-[#f8d9bc] sm:w-auto sm:px-4"
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-3 border-t border-line pt-3">
        <p className="text-sm font-semibold">{project.name}</p>
        <p className="text-sm text-muted">{project.stack}</p>
        <a href={project.href} className="link-arrow min-h-11 text-sm focus-visible:outline-[#a34514]">
          {project.href === "#work" ? "View selected work" : "View GitHub repository"}
        </a>
      </div>
    </div>
  );
}
