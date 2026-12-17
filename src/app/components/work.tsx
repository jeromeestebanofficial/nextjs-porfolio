"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { FEATURED, MORE, type Project } from "../content/projects";
import { Gallery } from "./gallery";

function ProjectLinks({ project, onOpen }: { project: Project; onOpen?: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
      {onOpen && project.images?.length ? (
        <button type="button" onClick={onOpen} className="link-arrow min-h-11">
          View {project.images.length === 1 ? "screen" : `${project.images.length} screens`}
        </button>
      ) : null}
      {project.websiteUrl ? (
        <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="link-arrow min-h-11">
          Visit site <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      ) : null}
      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="link-arrow min-h-11">
          Source <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      ) : null}
      {project.proofUrl ? (
        <a href={project.proofUrl} target="_blank" rel="noreferrer" className="link-arrow min-h-11">
          {project.proofLabel ?? "See more"} <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      ) : null}
      {project.testingUrl ? (
        <a href={project.testingUrl} target="_blank" rel="noreferrer" className="link-arrow min-h-11">
          Google Play closed testing <ArrowUpRight aria-hidden size={14} />
        </a>
      ) : null}
      {project.repoVisibility === "private" && project.privateNote ? (
        <span className="text-[13px] text-muted">{project.privateNote}</span>
      ) : null}
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const cover = project.images?.[0];

  return (
    <div>
      <article id={project.slug} className="grid items-center gap-7 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={`Open ${project.name} screens`}
          className="group project-cover"
        >
          {cover ? (
            <Image
              src={cover}
              alt=""
              fill
              sizes="(min-width: 1024px) 54vw, 92vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          ) : null}
        </button>

        <div>
          <h3 className="t-h3">{project.name}</h3>
          <p className="mt-2 font-semibold text-accent">{project.kind}</p>
          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-2">{project.description}</p>
          <p className="mt-4 font-mono text-[12px] leading-relaxed text-muted">{project.tags.join("  ·  ")}</p>
          <div className="mt-5">
            <ProjectLinks project={project} onOpen={onOpen} />
          </div>
        </div>
      </article>
    </div>
  );
}

export function Work() {
  const trigger = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null);

  return (
    <section id="work" aria-labelledby="work-title" className="sheet">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="work-title" className="t-h2">Selected work</h2>
          <a href="#more" className="link-arrow min-h-11">More projects ↓</a>
        </div>
      </div>

      <div className="mt-10 grid gap-16 md:gap-24">
        {FEATURED.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onOpen={() => {
              trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
              setOpen({ project, index: 0 });
            }}
          />
        ))}
      </div>

      <div className="mt-20 md:mt-28">
        <h3 id="more" className="t-h3">More projects</h3>
        <ul className="mt-8">
          {MORE.map((project, i) => (
            <li
              key={project.slug}
              className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.4fr)] lg:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)]"
            >
              <span className="font-mono text-[12px] tabular-nums text-muted md:pt-1">
                {String(FEATURED.length + i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[16px] font-semibold tracking-[-0.02em]">{project.name}</p>
                <p className="text-[14px] text-muted">{project.kind}</p>
              </div>
              <div>
                <p className="text-[15px] leading-relaxed text-ink-2">{project.description}</p>
                <p className="mt-2 font-mono text-[12px] text-muted">{project.tags.join("  ·  ")}</p>
              </div>
              <div className="md:col-start-3 lg:col-start-auto lg:justify-self-end lg:pt-0.5">
                <ProjectLinks project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Gallery
        project={open?.project ?? null}
        index={open?.index ?? 0}
        onIndexChange={(index) => setOpen((current) => (current ? { ...current, index } : current))}
        onClose={() => {
          trigger.current?.focus({ preventScroll: true });
          setOpen(null);
        }}
      />
    </section>
  );
}
