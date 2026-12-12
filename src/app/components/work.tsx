"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState, type MouseEventHandler } from "react";
import { FEATURED, MORE, screenLabel, type Project } from "../content/projects";
import { Gallery } from "./gallery";
import { Reveal } from "./reveal";

function ProjectLinks({ project }: { project: Project }) {
  const proofLabel = project.proofLabel ?? "See more";
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
      {project.websiteUrl ? (
        <a href={project.websiteUrl} target="_blank" rel="noreferrer" aria-label={`Visit site: ${project.name}`} className="link-arrow min-h-11">
          Visit site <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      ) : null}
      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Source: ${project.name}`} className="link-arrow min-h-11">
          Source <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      ) : null}
      {project.proofUrl ? (
        <a href={project.proofUrl} target="_blank" rel="noreferrer" aria-label={`${proofLabel}: ${project.name}`} className="link-arrow min-h-11">
          {proofLabel} <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      ) : null}
      {project.testingUrl ? (
        <a href={project.testingUrl} target="_blank" rel="noreferrer" aria-label={`Google Play closed testing: ${project.name}`} className="link-arrow min-h-11">
          Google Play closed testing <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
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
  number,
  onOpen,
}: {
  project: Project;
  number: number;
  onOpen: MouseEventHandler<HTMLButtonElement>;
}) {
  const cover = project.images?.[0];
  const count = project.images?.length ?? 0;
  const screens = `View ${count} ${count === 1 ? "screen" : "screens"}`;

  return (
    <Reveal>
      <article id={project.slug}>
        {cover ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${screens}: ${project.name}`}
            aria-haspopup="dialog"
            className="group relative block aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-well ring-1 ring-line"
          >
            <Image
              src={cover}
              alt={`${project.name}: ${screenLabel(cover)}`}
              fill
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-cover object-[0%_0%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 left-3 rounded-[8px] bg-sheet px-3 py-2 text-sm font-medium text-ink shadow-[var(--shadow-float)] transition-transform duration-150 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none">
              {screens}
            </span>
          </button>
        ) : null}

        <div className="mt-6 grid grid-cols-[1fr_auto] items-baseline gap-x-4">
          <h3 className="t-h3">{project.name}</h3>
          <span className="font-mono text-[13px] tabular-nums text-muted">
            {String(number).padStart(2, "0")}
          </span>
          <p className="col-span-2 mt-1 text-[15px] font-medium text-muted">{project.kind}</p>
        </div>
        <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-2">{project.description}</p>
        <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted">{project.tags.join("  ·  ")}</p>
        <div className="mt-5">
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const [open, setOpen] = useState<{ project: Project; index: number; trigger: HTMLButtonElement } | null>(null);

  return (
    <section id="work" aria-labelledby="work-title" className="sheet px-5 py-16 sm:px-8 md:px-12 md:py-24">
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label">Work</p>
            <h2 id="work-title" className="t-h2 mt-4 max-w-[16ch]">
              Selected projects, 2019 to now.
            </h2>
          </div>
          <p className="t-lead self-end lg:col-span-5">
            Client systems, products and a capstone, each shown with screens from the running app.
            Most of the code is private, so open any project to look through its screens.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-x-10 gap-y-16 md:mt-20 lg:grid-cols-2 lg:gap-y-20">
        {FEATURED.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            number={i + 1}
            onOpen={(event) => setOpen({ project, index: 0, trigger: event.currentTarget })}
          />
        ))}
      </div>

      <Reveal className="mt-20 md:mt-28">
        <h3 id="more" className="text-[17px] font-semibold tracking-[-0.02em]">More projects</h3>
        <ul className="mt-5">
          {MORE.map((project, i) => (
            <li
              key={project.slug}
              className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.4fr)] lg:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)]"
            >
              <span className="font-mono text-[13px] tabular-nums text-muted md:pt-1">
                {String(FEATURED.length + i + 1).padStart(2, "0")}
              </span>
              <div>
                <h4 className="text-[16px] font-semibold tracking-[-0.02em]">{project.name}</h4>
                <p className="text-[14px] text-muted">{project.kind}</p>
              </div>
              <div>
                <p className="text-[15px] leading-relaxed text-ink-2">{project.description}</p>
                <p className="mt-2 font-mono text-[13px] text-muted">{project.tags.join("  ·  ")}</p>
              </div>
              <div className="md:col-start-3 lg:col-start-auto lg:justify-self-end lg:pt-0.5">
                <ProjectLinks project={project} />
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Gallery
        project={open?.project ?? null}
        index={open?.index ?? 0}
        onIndexChange={(index) => setOpen((current) => (current ? { ...current, index } : current))}
        onClose={() => {
          open?.trigger.focus({ preventScroll: true });
          setOpen(null);
        }}
      />
    </section>
  );
}
