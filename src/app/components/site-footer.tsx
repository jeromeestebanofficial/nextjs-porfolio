import { RESUME_URL } from "../site";
import { CONTACT, SECTIONS } from "../content/projects";

const linkClass = "inline-flex min-h-11 items-center text-[14.5px] text-white/75 transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="bg-ink py-14 text-paper">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[22px] font-semibold tracking-[-0.03em]">Jerome Esteban</p>
            <p className="mt-2 max-w-[34ch] text-[14.5px] leading-relaxed text-white/60">
              Full-stack developer building clean, fast web apps with Laravel, Next.js and Node.
            </p>
            <a href="#top" className="btn mt-6 bg-white text-ink hover:opacity-90">
              Back to top ↑
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h2 className="text-[13px] font-medium text-white/70">Sections</h2>
            <ul className="mt-4 space-y-2.5">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={linkClass}>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-[13px] font-medium text-white/70">Elsewhere</h2>
            <ul className="mt-4 space-y-2.5">
              <li><a href={RESUME_URL} className={linkClass}>View résumé</a></li>
              <li>
                <a href={CONTACT.github} target="_blank" rel="noreferrer" className={linkClass}>
                  GitHub
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[13px] font-medium text-white/70">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-[14.5px] text-white/70">
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
                  {CONTACT.email}
                </a>
              </li>
              <li>Freelance and contract</li>
              <li>{CONTACT.timezone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/12 pt-6 text-[13px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jerome Esteban</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
