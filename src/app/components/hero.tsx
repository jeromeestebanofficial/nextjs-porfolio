import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { CONTACT, FEATURED, PROJECTS } from "../content/projects";
import { RESUME_URL } from "../site";
import { HeroSculpture } from "./three/hero-sculpture";

/** Index of selected work: the first thing a visitor can act on. */
function WorkIndex() {
  return (
    <nav aria-label="Selected work" className="w-full">
      <div className="flex items-baseline justify-between border-b border-ink pb-3">
        <p className="text-[14px] font-semibold tracking-[-0.015em]">Selected work</p>
        <p className="font-mono text-[13px] tabular-nums text-muted">
          {String(FEATURED.length).padStart(2, "0")} of {String(PROJECTS.length).padStart(2, "0")}
        </p>
      </div>
      <ol>
        {FEATURED.map((project, i) => (
          <li key={project.slug}>
            <a
              href={`#${project.slug}`}
              className="group grid grid-cols-[28px_1fr_auto] items-center gap-2.5 rounded-sm border-b border-line py-3 sm:gap-4"
            >
              <span className="font-mono text-[13px] tabular-nums text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] font-semibold tracking-[-0.025em] decoration-line-strong underline-offset-4 group-hover:underline">
                  {project.name}
                </span>
                <span className="block text-sm text-muted">{project.kind}</span>
              </span>
              {project.images?.[0] ? (
                <span className="relative block aspect-[16/10] w-[64px] overflow-hidden rounded-[8px] bg-well ring-1 ring-line sm:w-[96px]">
                  <Image
                    src={project.images[0]}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 96px, 64px"
                    className="object-cover object-[0%_0%] transition-transform duration-300 group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </span>
              ) : null}
            </a>
          </li>
        ))}
      </ol>
      <a href="#more" className="link-arrow mt-2 min-h-11 text-sm">
        Plus {PROJECTS.length - FEATURED.length} more projects
      </a>
    </nav>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="sheet relative isolate overflow-clip px-5 pb-8 pt-28 sm:px-8 md:px-12 md:pb-14 md:pt-32"
    >
      {/* One soft warm glow in the top corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_100%_0%,rgba(255,206,160,0.38),transparent_70%)]"
      />

      <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="relative z-10 min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-ink-2">
            <span className="flex items-center gap-2 font-medium">
              <span aria-hidden className="h-2 w-2 rounded-full bg-success" />
              Available for freelance and contract work
            </span>
            <span className="text-muted">Working remotely, {CONTACT.timezone}</span>
          </div>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(3.25rem,1.4rem+8vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.06em]"
          >
            Jerome
            <br />
            Esteban
          </h1>

          <p className="mt-10 max-w-[24ch] text-[clamp(1.4rem,1.1rem+1vw,1.95rem)] font-semibold leading-[1.15] tracking-[-0.03em] lg:mt-12">
            Full-stack developer building clean, fast web apps,{" "}
            <span className="mark">end to end</span>.
          </p>
          <p className="t-lead mt-5 max-w-[50ch]">
            I design the data, write the backend in Laravel or Node, and ship the interface in
            Next.js, SvelteKit or Flutter. Here is a selection of what I&apos;ve built since 2019,
            from a restaurant POS to a teacher evaluation system used by a college.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-5">
            <a href="#work" className="btn btn-primary">
              View my work
            </a>
            <a href="#about" className="btn btn-quiet">
              About me
            </a>
            <a href={RESUME_URL} className="btn btn-quiet">
              View résumé
            </a>
            <span className="flex w-full items-center gap-5 sm:ml-3 sm:w-auto sm:border-l sm:border-line sm:pl-5">
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="link-arrow min-h-11 text-sm">
                GitHub <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="link-arrow min-h-11 text-sm">
                LinkedIn <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
              </a>
            </span>
          </div>
        </div>

        <div className="relative min-w-0 lg:col-span-5 lg:pt-40 xl:pt-48">
          <HeroSculpture className="pointer-events-none absolute right-6 top-0 z-0 hidden size-40 lg:block xl:right-10 xl:size-48" />
          <div className="relative z-10">
            <WorkIndex />
          </div>
        </div>
      </div>
    </section>
  );
}
