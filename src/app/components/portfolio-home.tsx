"use client";

import dynamic from "next/dynamic";
import { MotionConfig, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Home, Layers, FolderKanban, Mail, Brain } from "lucide-react";
import { HeroOverlay } from "./hero-overlay";
import { ProjectSection } from "./project-section";
import { ContactForm } from "./contact-form";
import { AuroraBackground } from "./aurora-background";
import { MorphDivider, RevealHeading, ScrollProgress, SectionLabel, TechMarquee } from "./motion-extras";
import { StackGrid } from "./stack-grid";
import { useDesktopMotion } from "./use-desktop-motion";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "../site";
import { ThinkingProcessLoop } from "./thinking-process-loop";

const TechHub3D = dynamic(() => import("./tech-hub-3d"), { ssr: false });

const NAV_ITEMS = [
  { id: "hero", label: "Home", shortLabel: "Home", icon: Home },
  { id: "tools", label: "Tech Stack", shortLabel: "Stack", icon: Layers },
  { id: "thinking", label: "Process", shortLabel: "Process", icon: Brain },
  { id: "projects", label: "Projects", shortLabel: "Work", icon: FolderKanban },
  { id: "contact", label: "Contact", shortLabel: "Contact", icon: Mail },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

export function PortfolioHome() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");

  const hubRef = useRef<HTMLDivElement>(null);
  const hubVisible = useInView(hubRef, { margin: "80px" });
  const desktopMotion = useDesktopMotion();

  useEffect(() => {
    const updateActiveSection = () => {
      const anchorLine = window.innerHeight * 0.32;

      for (let index = NAV_ITEMS.length - 1; index >= 0; index -= 1) {
        const sectionId = NAV_ITEMS[index].id;
        const section = document.getElementById(sectionId);
        if (!section) {
          continue;
        }
        const rect = section.getBoundingClientRect();
        if (rect.top <= anchorLine && rect.bottom > anchorLine) {
          setActiveSection(sectionId);
          return;
        }
      }

      setActiveSection("hero");
    };

    let ticking = false;
    const handleScroll = () => {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate overflow-x-clip bg-[#050507] text-zinc-100">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <ScrollProgress />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <AuroraBackground />
        </div>
        <div className="noise-overlay pointer-events-none fixed inset-0 z-40 opacity-30" />

        <div className="relative z-10">
          <header className="pointer-events-none fixed inset-x-0 top-2.5 z-50 flex justify-center px-2 sm:top-4 sm:px-4">
            <div className="pointer-events-auto w-full max-w-[29rem] sm:w-auto sm:max-w-none">
              <nav aria-label="Main navigation" className="grid grid-cols-5 items-center gap-0.5 rounded-full border border-white/20 bg-black/85 p-1 backdrop-blur-2xl sm:flex sm:gap-1 sm:p-1.5 glass-2026">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-0 flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-medium transition-colors sm:flex-row sm:gap-1.5 sm:px-3 sm:text-sm ${
                      isActive ? "text-white" : "text-zinc-200 hover:text-white"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="active-header-indicator"
                        className="absolute inset-0 -z-10 rounded-full border border-white/20 bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      />
                    ) : null}
                    <Icon className="h-3.5 w-3.5 opacity-90 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </a>
                );
              })}
              </nav>
            </div>
          </header>

          <main id="main-content" tabIndex={-1} className="scroll-mt-20">
            <section
              id="hero"
              tabIndex={-1}
              aria-labelledby="hero-title"
              className="relative flex min-h-[100svh] w-full scroll-mt-24 items-center justify-center overflow-hidden px-0 pb-10 pt-24 sm:pt-20"
            >
              <div className="gradient-mesh" aria-hidden />
              <HeroOverlay />
            </section>

            <TechMarquee />

            <MorphDivider />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-16 pt-20 sm:px-6 md:gap-28 md:px-10 md:pt-28">
              <section id="tools" tabIndex={-1} aria-labelledby="stack-title" className="scroll-mt-24">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
                  <div>
                    <SectionLabel index="01" label="Stack" />
                    <RevealHeading id="stack-title" text="Tech Stack & Tools" accent="Stack" />
                    <StackGrid />
                  </div>
                  <div ref={hubRef} aria-hidden="true" className="relative hidden h-[24rem] overflow-hidden lg:block">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.16),transparent_65%)]" />
                    {desktopMotion && hubVisible && <TechHub3D />}
                  </div>
                </div>
              </section>

              <ThinkingProcessLoop />
            </div>

            <MorphDivider flip />

            <ProjectSection />

            <MorphDivider />

            <ContactForm />
          </main>

          <footer className="relative overflow-hidden border-t border-white/10 bg-black/70 py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.18),transparent_60%)]" />
            <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="display-font text-xl font-black tracking-tight text-white">
                    Jerome<span className="accent-text">.</span>
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
                    Full-Stack Developer. Laravel, Next.js, Node.
                  </p>
                  <div className="mt-5 flex items-center gap-2.5">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-zinc-300 backdrop-blur-xl transition-colors hover:border-cyan-300/50 hover:text-white"
                      aria-label="GitHub"
                    >
                      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-300/0 to-violet-400/0 transition-all duration-300 group-hover:from-cyan-300/20 group-hover:to-violet-400/20" />
                      <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="currentColor" aria-hidden>
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                      </svg>
                    </a>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-zinc-300 backdrop-blur-xl transition-colors hover:border-violet-300/50 hover:text-white"
                      aria-label="LinkedIn"
                    >
                      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-300/0 to-fuchsia-400/0 transition-all duration-300 group-hover:from-violet-300/20 group-hover:to-fuchsia-400/20" />
                      <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="currentColor" aria-hidden>
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                    Navigate
                  </h2>
                  <nav aria-label="Footer navigation" className="mt-3 flex flex-col items-start text-sm text-zinc-300">
                    {[
                      { href: "#hero", label: "Home" },
                      { href: "#tools", label: "Tech Stack" },
                      { href: "#thinking", label: "Process" },
                      { href: "#projects", label: "Projects" },
                      { href: "#contact", label: "Contact" },
                    ].map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="group inline-flex min-h-11 items-center gap-2 transition-colors hover:text-zinc-100"
                      >
                        <span className="h-px w-4 bg-white/20 transition-all duration-300 group-hover:w-6 group-hover:bg-cyan-300" />
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>

                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                    Contact
                  </h2>
                  <div className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-400">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex min-h-11 w-fit items-center break-all underline underline-offset-4 hover:text-white"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <span>Available for freelance / contract</span>
                    <span>Timezone: GMT+8</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs tracking-wide text-zinc-400">
                  © {new Date().getFullYear()} Jerome Esteban. All rights reserved.
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                  Built with Next.js · Tailwind · Framer Motion
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}
