import { Reveal } from "./reveal";

const STEPS = [
  {
    title: "Observe",
    body: "Notice the problem and get curious about it. Sit with the people who have it before deciding anything.",
  },
  {
    title: "Visualize",
    body: "Picture the possible solutions and pick the simplest one that will still hold up next year.",
  },
  {
    title: "Gather data",
    body: "Research, plan and sketch. Model the data first, because everything else is built on it.",
  },
  {
    title: "Take action",
    body: "Build it, test it with real cases, ship it, then keep listening once it is in use.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="sheet sheet-corner px-5 py-16 sm:px-8 md:px-12 md:py-24"
    >
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label">How I work</p>
            <h2 id="process-title" className="t-h2 mt-4 max-w-[14ch]">
              Four steps, the same on every project.
            </h2>
          </div>
          <p className="t-lead self-end lg:col-span-5">
            Small or large, the work moves through the same loop. It keeps scope honest and keeps
            surprises early, where they are cheap.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <ol className="relative mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
          {/* One hairline joins the steps on wide screens */}
          <span aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-line md:block" />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[28px_1fr] gap-x-3 md:block">
              <span
                aria-hidden
                className={`relative mt-[1px] block h-[11px] w-[11px] rounded-full ring-4 ring-sheet ${
                  i === STEPS.length - 1 ? "bg-accent" : "bg-ink"
                }`}
              />
              <div className="md:mt-6">
                <p className="font-mono text-[12px] tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.025em]">{step.title}</h3>
                <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-ink-2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
