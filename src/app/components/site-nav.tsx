"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SECTIONS } from "../content/projects";

type SectionId = (typeof SECTIONS)[number]["id"];

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current: SectionId | null = null;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

function Monogram() {
  return (
    <a
      href="#top"
      className="flex items-center gap-2.5 rounded-lg pr-1 text-[15px] font-semibold tracking-[-0.02em]"
    >
      <span
        aria-hidden
        className="grid h-7 w-7 place-items-center rounded-[8px] bg-ink font-mono text-[11px] font-medium tracking-normal text-white"
      >
        JE
      </span>
      <span className="max-[420px]:sr-only">Jerome Esteban</span>
    </a>
  );
}

export function SiteNav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div className="mx-auto flex max-w-[1360px] items-start justify-between gap-3">
        {/* Left block: identity + sections */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex h-[52px] items-center gap-1 rounded-[14px] bg-sheet pl-3 pr-1.5 shadow-[var(--shadow-float)]"
        >
          <Monogram />
          <span aria-hidden className="mx-3 hidden h-5 w-px bg-line md:block" />
          <ul className="hidden items-center md:flex">
            {SECTIONS.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex h-9 items-center rounded-[9px] px-3 text-[14px] font-medium transition-colors duration-150 ${
                      isActive ? "bg-well text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right block: secondary link + CTA */}
        <div className="pointer-events-auto flex h-[52px] items-center gap-1 rounded-[14px] bg-sheet p-1.5 shadow-[var(--shadow-float)]">
          <a
            href="https://github.com/jeromeestebanofficial"
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center rounded-[9px] px-3 text-[14px] font-medium text-muted transition-colors hover:text-ink sm:flex"
          >
            GitHub
          </a>
          <a href="#contact" className="btn btn-primary !min-h-10 !px-4 !text-[14px]">
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-[9px] text-ink transition-colors hover:bg-well md:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              ) : (
                <path d="M3.5 7h13M3.5 13h13" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="pointer-events-auto mx-auto mt-2 max-w-[1360px] rounded-[14px] bg-sheet p-2 shadow-[var(--shadow-lift)] md:hidden"
        >
          <ul>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-between rounded-[10px] px-3 text-[16px] font-medium hover:bg-well"
                >
                  {section.label}
                  <span aria-hidden className="text-muted">→</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/jeromeestebanofficial"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-between rounded-[10px] px-3 text-[16px] font-medium hover:bg-well"
              >
                GitHub
                <ArrowUpRight aria-hidden className="h-4 w-4 text-muted" strokeWidth={1.8} />
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
