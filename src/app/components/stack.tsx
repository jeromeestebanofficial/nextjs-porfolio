"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { SKILL_GROUPS, skillUsage, type SkillGroupId } from "../content/skills";
import { Reveal } from "./reveal";

const SkillConstellation = dynamic(() => import("./three/skill-constellation"), {
  ssr: false,
  loading: () => null,
});

export function Stack() {
  const [hovered, setHovered] = useState<SkillGroupId | null>(null);
  const [pinned, setPinned] = useState<SkillGroupId | null>(null);
  const active = hovered ?? pinned;

  return (
    <section id="skills" aria-labelledby="stack-title" className="sheet px-5 py-16 sm:px-8 md:px-12 md:py-24">
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label">Skills</p>
            <h2 id="stack-title" className="t-h2 mt-4 max-w-[15ch]">
              The tools I use, and how often.
            </h2>
          </div>
          <p className="t-lead self-end lg:col-span-5">
            Picked for the job rather than the trend. The number beside each tool is how many of my
            projects use it. Point at a group to find it in the map.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:sticky lg:top-24 lg:col-span-6 lg:self-start">
          <figure className="relative isolate h-[340px] overflow-hidden rounded-[20px] bg-well ring-1 ring-line sm:h-[420px] lg:h-[560px]">
            <SkillConstellation active={active} />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-4 py-3 text-[12.5px] text-muted">
              <span>{active ? SKILL_GROUPS.find((g) => g.id === active)?.title : "All tools"}</span>
              <span className="hidden sm:inline">Drag to turn</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={0.05}>
          <div
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2"
            onMouseLeave={() => setHovered(null)}
          >
            {SKILL_GROUPS.map((group) => {
              const isActive = active === group.id;
              return (
                <div
                  key={group.id}
                  onMouseEnter={() => setHovered(group.id)}
                  className={`border-t pt-4 transition-[border-color,opacity] duration-200 ${
                    isActive ? "border-accent" : "border-ink"
                  } ${active && !isActive ? "opacity-55" : ""}`}
                >
                  <button
                    type="button"
                    aria-pressed={pinned === group.id}
                    onClick={() => setPinned((p) => (p === group.id ? null : group.id))}
                    onFocus={() => setHovered(group.id)}
                    onBlur={() => setHovered(null)}
                    className="-mx-1 block w-[calc(100%+0.5rem)] rounded-[8px] px-1 py-1 text-left"
                  >
                    <span className="flex items-center justify-between">
                      <span className="text-[16px] font-semibold tracking-[-0.02em]">{group.title}</span>
                      <span
                        aria-hidden
                        className={`h-2 w-2 rounded-full transition-colors ${isActive ? "bg-accent" : "bg-line-strong"}`}
                      />
                    </span>
                    <span className="block text-[14px] text-muted">{group.note}</span>
                  </button>
                  <ul className="mt-4">
                    {group.skills.map((skill) => {
                      const count = skillUsage(skill);
                      return (
                        <li
                          key={skill.name}
                          className="flex items-baseline justify-between border-b border-line py-2.5 text-[15px]"
                        >
                          <span>{skill.name}</span>
                          <span
                            className="font-mono text-[12px] tabular-nums text-muted"
                            aria-label={count ? `used in ${count} projects` : "not in listed projects"}
                          >
                            {count || "–"}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
