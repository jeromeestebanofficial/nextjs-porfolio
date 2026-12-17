"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
    <a href="#top" aria-label="Jerome Esteban, back to top" className="logo">
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden>
        <circle cx="20" cy="20" r="19" fill="#dfa12c" />
        <path d="M1 20h38a19 19 0 0 1-38 0" fill="#173431" />
        <path d="M20 1v19H1a19 19 0 0 1 19-19" fill="#bf4d1a" />
        <circle cx="27" cy="13" r="7" fill="#fff5d8" />
        <path d="M6 33 32 6M1 20h38M20 1v38" stroke="#291a10" strokeWidth=".7" />
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" />
      </svg>
      Jerome<br />Esteban
    </a>
  );
}

export function SiteNav() {
  const active = useActiveSection();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="masthead" data-solid={scrolled || open} onClick={(event) => {
      if ((event.target as Element).closest("a")) setOpen(false);
    }}>
      <div className="wrap flex items-center justify-between">
        {/* Left block: identity + sections */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-2"
        >
          <Monogram />

          <ul className="hidden items-center md:flex">
            {SECTIONS.filter(({ id }) => id !== "contact").map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex h-9 items-center rounded-[9px] px-3 text-[14px] font-medium transition-colors duration-150 ${
                      isActive ? "underline decoration-accent decoration-2 underline-offset-6" : "text-ink hover:text-accent"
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
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/jeromeestebanofficial"
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center gap-1 rounded-[9px] px-3 text-[14px] font-medium text-muted transition-colors hover:text-ink sm:flex"
          >
            GitHub
            <ArrowUpRight aria-hidden className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <a href="#contact" className="btn btn-primary !min-h-10 !px-4 ">
            Get in touch <ArrowUpRight size={16} aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            ref={menuButton}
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
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-65px)] overflow-auto border-y border-line bg-paper px-[6%] py-2 md:hidden"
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
