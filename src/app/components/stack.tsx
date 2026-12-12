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
  const [paused, setPaused] = useState(false);
  const active = hovered ?? pinned;
  const activeGroup = SKILL_GROUPS.find((group) => group.id === active);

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
            projects use it. Select a group to highlight it on the map.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
        <Reveal className="min-w-0 lg:sticky lg:top-24 lg:col-span-6 lg:self-start">
          <div className="mx-auto max-w-[640px] rounded-[20px] bg-well p-3 ring-1 ring-line sm:p-4">
            <figure>
              <div className="relative isolate h-[280px] overflow-hidden sm:h-[360px] lg:h-[440px]">
                <SkillConstellation active={active} paused={paused} />
              </div>
              <figcaption className="text-sm leading-relaxed text-muted">
                <span className="block font-medium">{activeGroup?.title ?? "All tools"}</span>
                <p className="min-h-12">
                  {activeGroup?.skills.map((skill) => skill.name).join(" · ")}
                </p>
              </figcaption>
            </figure>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm text-muted">
              <button
                type="button"
                aria-pressed={paused}
                onClick={() => setPaused((value) => !value)}
                className="btn btn-quiet aria-pressed:bg-accent-tint motion-reduce:hidden"
              >
                Pause rotation
              </button>
              <span className="hidden pointer-fine:inline">Drag to turn</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="min-w-0 lg:col-span-6" delay={0.05}>
          <div
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2"
            onPointerLeave={() => setHovered(null)}
          >
            {SKILL_GROUPS.map((group) => {
              const isActive = active === group.id;
              return (
                <div
                  key={group.id}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(group.id);
                  }}
                  className={`border-t pt-4 transition-colors duration-200 ${
                    isActive ? "border-accent" : "border-ink"
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={pinned === group.id}
                    onClick={() => setPinned((p) => (p === group.id ? null : group.id))}
                    className="-mx-1 block min-h-11 w-[calc(100%+0.5rem)] rounded-[8px] px-1 py-1 text-left"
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
                          className="flex items-baseline justify-between gap-2 border-b border-line py-2.5 text-[15px]"
                        >
                          <span>{skill.name}</span>
                          <span aria-hidden className="shrink-0 font-mono text-[13px] tabular-nums text-muted">
                            {count || "–"}
                          </span>
                          <span className="sr-only">
                            {count ? `used in ${count} ${count === 1 ? "project" : "projects"}` : "not in listed projects"}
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
