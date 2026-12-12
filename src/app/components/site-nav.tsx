"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CONTACT, SECTIONS } from "../content/projects";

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
      className="flex min-h-11 min-w-11 items-center justify-center gap-2.5 rounded-lg px-2 text-[15px] font-semibold tracking-[-0.02em]"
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

  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-[1360px] items-start justify-between gap-3">
        {/* Left block: identity + sections */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex h-[52px] items-center gap-1 rounded-[14px] bg-sheet px-1 shadow-[var(--shadow-float)]"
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
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex h-11 items-center rounded-[9px] px-3 text-[14px] font-medium transition-colors duration-150 ${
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
        <div className="pointer-events-auto flex h-[52px] items-center gap-1 rounded-[14px] bg-sheet p-1 shadow-[var(--shadow-float)]">
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="hidden h-11 items-center rounded-[9px] px-3 text-[14px] font-medium text-muted transition-colors hover:text-ink sm:flex"
          >
            GitHub
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary !px-3 !text-sm sm:!px-4">
            Get in touch
          </a>
          <button
            type="button"
            ref={menuButton}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 shrink-0 place-items-center rounded-[9px] text-ink transition-colors hover:bg-well md:hidden"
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

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="pointer-events-auto mx-auto mt-2 max-h-[calc(100dvh-5rem)] max-w-[1360px] overflow-y-auto rounded-[14px] bg-sheet p-2 shadow-[var(--shadow-lift)] md:hidden"
      >
        <ul>
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? "location" : undefined}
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
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-12 items-center justify-between rounded-[10px] px-3 text-[16px] font-medium hover:bg-well"
            >
              GitHub
              <ArrowUpRight aria-hidden className="h-4 w-4 text-muted" strokeWidth={1.8} />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
