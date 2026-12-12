import { CONTACT } from "../content/projects";
import { Reveal } from "./reveal";

const FACTS = [
  ["Role", "Full-stack developer"],
  ["Focus", "Web apps, internal systems, APIs"],
  ["Working", `Remote, ${CONTACT.timezone}`],
  ["Open to", "Freelance and contract work"],
];

const SERVICES = [
  {
    title: "Web and app development",
    body: "New products, rebuilds of systems that have outgrown themselves, and features added to apps already in use.",
  },
  {
    title: "Infrastructure and support",
    body: "Servers, deployment and the unglamorous work of keeping a system running after launch.",
  },
  {
    title: "Training and mentorship",
    body: "Helping a developer or a small team get comfortable with Laravel, modern JavaScript and shipping.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="sheet px-5 py-16 sm:px-8 md:px-12 md:py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="t-label">About</p>
          <h2 id="about-title" className="t-h2 mt-4 max-w-[14ch]">
            I&apos;m Jerome. I like owning the <span className="mark">whole stack</span>.
          </h2>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
          <div className="space-y-5 text-[clamp(1rem,0.95rem+0.25vw,1.125rem)] leading-[1.6] tracking-[-0.014em] text-ink-2">
            <p>
              I build web applications from the database to the screen. Most of what I make is used
              by real organisations every day: a college running its teacher evaluations, a local
              arena tracking matches and payouts, a restaurant taking orders at the table.
            </p>
            <p>
              I started with PHP and MySQL on my 2019 capstone. Today I work mostly in Laravel,
              Next.js and SvelteKit, with Flutter for mobile. I care about software that stays
              simple to use, and simple to maintain once the launch is over.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 border-t border-line sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {FACTS.map(([term, value]) => (
              <div key={term} className="border-b border-line py-4">
                <dt className="text-[13px] text-muted">{term}</dt>
                <dd className="mt-1 text-[14.5px] font-medium leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal delay={0.05}>
        <h3 className="mt-20 text-[17px] font-semibold tracking-[-0.02em] md:mt-24">What I can help with</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <li key={service.title} className="border-t border-ink pt-5">
              <p className="font-mono text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-3 text-[19px] font-semibold tracking-[-0.025em]">{service.title}</p>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">{service.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
