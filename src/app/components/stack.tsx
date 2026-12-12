"use client";

import dynamic from "next/dynamic";
import { SKILL_GROUPS } from "../content/skills";
import { Reveal } from "./reveal";
import { SkillIcon } from "./skill-icon";
import { useDesktopPointer } from "./use-desktop-pointer";

const SkillConstellation = dynamic(() => import("./three/skill-constellation"), {
  ssr: false,
});

export function Stack() {
  const desktop = useDesktopPointer();

  return (
    <section id="skills" aria-labelledby="stack-title" className="sheet px-5 py-16 sm:px-8 md:px-12 md:py-24">
      <Reveal>
        <p className="t-label">Skills</p>
        <h2 id="stack-title" className="t-h2 mt-4">
          The tools I use.
        </h2>
      </Reveal>

      <div className="mt-10 grid items-start gap-6 xl:has-[>figure]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {desktop && <SkillConstellation />}
        <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="min-w-0 rounded-card border border-line bg-well p-4 sm:p-5">
              <h3 className="text-base font-semibold tracking-[-0.02em]">{group.title}</h3>
              <ul role="list" className="mt-4 flex flex-wrap gap-2">
                {group.skills.map(({ name, icon }) => (
                  <li
                    key={name}
                    className="flex min-w-0 max-w-full items-center gap-2 rounded-control border border-line-strong bg-sheet px-3 py-2 text-sm font-medium"
                  >
                    <SkillIcon icon={icon} />
                    <span className="min-w-0 wrap-anywhere">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
