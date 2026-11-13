"use client";

import Link from "next/link";
import Lenis from "lenis";
import { motion, type Variants } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { Home, Layers, FolderKanban, Mail, Brain } from "lucide-react";
import { HeroOverlay } from "./hero-overlay";
import { ProjectSection } from "./project-section";
import { ContactForm } from "./contact-form";
import { AuroraBackground } from "./aurora-background";
import { IntroCurtain } from "./intro-curtain";
import { CursorFollower, RevealHeading, ScrollProgress, SectionDivider, SpotCard, TechMarquee } from "./motion-extras";
import { TechHub3D } from "./tech-hub-3d";
import { ThinkingProcessLoop } from "./thinking-process-loop";

const sectionVariant: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || coarsePointer) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.05,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: SectionId) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }
    const rect = section.getBoundingClientRect();
    const offset = window.innerHeight * 0.12; // roughly matches scroll-mt and header height
    const targetY = rect.top + window.scrollY - offset;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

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
    <main className="relative isolate overflow-x-clip bg-[#050507] text-zinc-100">
      <IntroCurtain />
      <ScrollProgress />
      <CursorFollower />
      <motion.a
        href="#hero"
        onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        className="fixed bottom-6 right-6 z-[70] hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-200 backdrop-blur-2xl transition-colors hover:border-cyan-300/50 hover:text-white md:inline-flex"
        aria-label="Back to top"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
      <div className="pointer-events-none fixed inset-0 z-0">
        <AuroraBackground />
      </div>
      <div className="noise-overlay pointer-events-none fixed inset-0 z-40 opacity-30" />

      <div className="relative z-10">
        <header className="pointer-events-none fixed inset-x-0 top-2.5 z-50 flex justify-center px-2 sm:top-4 sm:px-4">
          <div className="pointer-events-auto max-w-full overflow-x-auto">
            <nav className="inline-flex min-w-max items-center gap-1 rounded-full border border-white/20 bg-black/55 p-1 backdrop-blur-2xl sm:p-1.5 glass-2026">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[10px] font-medium transition-colors sm:px-3 sm:text-sm ${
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
                </Link>
              );
            })}
            </nav>
          </div>
        </header>

        <section
          id="hero"
          className="relative flex min-h-[100svh] w-full scroll-mt-24 items-center justify-center overflow-hidden px-4 pb-10 pt-16 sm:px-8 sm:pt-10"
        >
          <div className="gradient-mesh" aria-hidden />
          <HeroOverlay />
        </section>

        <TechMarquee />

        <SectionDivider />

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-16 pt-20 sm:px-6 md:gap-28 md:px-10 md:pt-28">
          <motion.section
            id="tools"
            className="scroll-mt-24 space-y-7"
            variants={sectionVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.24 }}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
              <motion.div variants={itemVariant} className="order-2 lg:order-1 h-full">
                <TechHub3D />
              </motion.div>

              <motion.div variants={itemVariant} className="order-1 lg:order-2">
                <div className="mt-4">
                  <RevealHeading text="Tech Stack & Tools" accent="Stack" />
                  <p className="mt-3 w-full text-sm text-zinc-400 sm:text-base md:max-w-none">
                    The technologies I work with to turn ideas into working web applications, always learning
                    and steadily improving.
                  </p>
                </div>

                <div className="mt-5 grid gap-3">
                  <SpotCard className="rounded-2xl glass-2026 px-4 py-3 shimmer">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300/80">
                      Frontend & UX
                    </p>
                    <p className="mt-1 text-sm text-zinc-200">
                      I build interfaces using HTML, CSS, and JavaScript as my core foundation,
                      with Bootstrap and Bulma for responsive layouts. I use Next.js to create
                      fast, structured web experiences, and try to keep designs clean, accessible,
                      and easy to navigate.
                    </p>
                  </SpotCard>
                  <SpotCard className="rounded-2xl glass-2026 px-4 py-3 shimmer">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300/80">
                      Backend & DevOps
                    </p>
                    <p className="mt-1 text-sm text-zinc-200">
                      For server-side work, I use Node.js, Express, PHP, and Laravel to build and
                      manage APIs. MySQL handles my data, and Python comes in handy for scripting
                      and utilities. I use Docker to keep environments consistent and GitHub for
                      version control and collaboration.
                    </p>
                  </SpotCard>
                  <SpotCard className="rounded-2xl glass-2026 px-4 py-3 shimmer">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fuchsia-300/80">
                      Dev Tools I Rely On
                    </p>
                    <p className="mt-1 text-sm text-zinc-200">
                      Day-to-day, I work with Postman for testing APIs, FileZilla for file
                      transfers, and PuTTY for remote server access: small tools that quietly keep
                      development moving.
                    </p>
                  </SpotCard>
                </div>
              </motion.div>
            </div>
          </motion.section>

          <ThinkingProcessLoop />
        </div>

        <SectionDivider />

        <ProjectSection />

        <SectionDivider />

        <ContactForm />

        <footer className="relative overflow-hidden border-t border-white/10 bg-black/70 py-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.18),transparent_60%)]" />
          <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="display-font text-xl font-black tracking-tight text-white">
                  Jerome<span className="accent-text">.</span>
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
                  Full-Stack Developer focused on scalable systems, clean product experience, and
                  modern web architecture.
                </p>
                <div className="mt-5 flex items-center gap-2.5">
                  <a
                    href="https://github.com/jeromeestebanofficial"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative rounded-full border border-white/15 bg-white/5 p-2.5 text-zinc-300 backdrop-blur-xl transition-colors hover:border-cyan-300/50 hover:text-white"
                    aria-label="GitHub"
                  >
                    <span className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-300/0 to-violet-400/0 transition-all duration-300 group-hover:from-cyan-300/20 group-hover:to-violet-400/20" />
                    <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="currentColor" aria-hidden>
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jeromeestebanofficial/"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative rounded-full border border-white/15 bg-white/5 p-2.5 text-zinc-300 backdrop-blur-xl transition-colors hover:border-violet-300/50 hover:text-white"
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
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Navigate
                </h4>
                <div className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-400">
                  {[
                    { href: "#hero", label: "Home" },
                    { href: "#tools", label: "Tech Stack" },
                    { href: "#thinking", label: "Process" },
                    { href: "#projects", label: "Projects" },
                    { href: "#contact", label: "Contact" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
                    >
                      <span className="h-px w-4 bg-white/20 transition-all duration-300 group-hover:w-6 group-hover:bg-cyan-300" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Contact
                </h4>
                <div className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-400">
                  <a
                    href="mailto:jeromesteban.dev@gmail.com"
                    className="break-all transition-colors hover:text-zinc-100"
                  >
                    jeromesteban.dev@gmail.com
                  </a>
                  <span>Available for freelance / contract</span>
                  <span>Timezone: GMT+8</span>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs tracking-wide text-zinc-500">
                © {new Date().getFullYear()} Jerome Esteban. All rights reserved.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
                Built with Next.js · Tailwind · Framer Motion
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
