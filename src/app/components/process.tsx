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
    <section id="process" aria-labelledby="process-title" className="sheet grid gap-10 lg:grid-cols-2">
      <h2 id="process-title" className="t-h2">How I work</h2>
      <div>
        <ol>
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-6 border-b border-line py-6 first:pt-0">
              <span className="font-mono text-accent">0{i + 1}</span>
              <div>
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-2 text-ink-2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
