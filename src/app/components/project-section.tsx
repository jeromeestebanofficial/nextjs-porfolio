"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Globe, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { GITHUB_URL, SITE_URL } from "../site";
import { RevealHeading, SectionLabel } from "./motion-extras";
import { MORPH_SEQUENCE } from "./morph-shapes";

type Screenshot = { src: string; alt: string };
type ScreenshotList = [Screenshot, ...Screenshot[]];

type Project = {
  name: string;
  subtitle: string;
  description: string;
  tags?: string[];
  repoUrl?: string;
  websiteUrl?: string;
  creditUrl?: string;
  facebookUrl?: string;
  testingUrl?: string;
  screenshots?: ScreenshotList;
};

type FeaturedProject = Project & { screenshots: ScreenshotList };

function screenshots(folder: string, [cover, ...rest]: [[string, string], ...[string, string][]]): ScreenshotList {
  const toScreenshot = ([file, alt]: [string, string]) => ({ src: `/${folder}/${encodeURIComponent(file)}`, alt });
  return [toScreenshot(cover), ...rest.map(toScreenshot)];
}

const PROJECTS: Project[] = [
  {
    name: "Tuluyan",
    subtitle: "Personal project",
    description: "A boarding house and bedspace finder for students in the Philippines. Browse listings near a school or city and filter by budget.",
    tags: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    websiteUrl: "https://tuluyan-two.vercel.app/",
    repoUrl: `${GITHUB_URL}/tuluyan`,
    screenshots: [{ src: "/projects/tuluyan.webp", alt: "Tuluyan home page with boarding house listings and search filters" }],
  },
  {
    name: "DigiDining",
    subtitle: "Restaurant point of sale",
    description: "A restaurant management interface with a point of sale, order tracking, and stock management.",
    screenshots: screenshots("digidining", [
      ["Screenshot_3.png", "Point-of-sale screen with a table grid and current order"],
      ["Screenshot_1.png", "Mobile dining menu with item prices and add buttons"],
      ["Screenshot_2.png", "Mobile payment screen with a QR code"],
      ["Screenshot_4.png", "Branch orders grouped by status"],
      ["Screenshot_5.png", "Stock management dashboard"],
      ["Screenshot_6.png", "Sync activity with date and status filters"],
      ["Screenshot_7.png", "Orders table with payment and order status"],
      ["Screenshot_8.png", "Refund payment dialog over the orders table"],
      ["Screenshot_9.png", "Active orders board"],
      ["Screenshot_10.png", "Order details and receipt preview"],
    ]),
  },
  {
    name: "Claw",
    subtitle: "Betting management system",
    description: "An administration interface for managing events, matches, payouts, and reports.",
    screenshots: screenshots("claw", [
      ["Dashboard Page (Admin Side Only).png", "Admin dashboard with two summary charts"],
      ["Event Management Page.png", "Event management screen"],
      ["Event Matches Page.png", "Matches listed by event"],
      ["Payout Page.png", "Payout management screen"],
      ["Report Generator Page.png", "Report generator screen"],
    ]),
  },
  {
    name: "TeachRater",
    subtitle: "Teacher evaluation system",
    description: "A teacher evaluation portal with student assessment forms and administrative tools for evaluation questions and results.",
    websiteUrl: "https://evaluation.holycross.edu.ph/",
    creditUrl: "https://news.holycross.edu.ph/empowering-voices-enhancing-quality-hcc-opens-student-teacher-evaluations-for-ay-2025-2026/",
    screenshots: screenshots("teachRater", [
      ["Evaluation Question Management.png", "Administrative tools for managing evaluation questions"],
      ["Teacher Evaluation Form Page (Student Side).png", "Teacher evaluation form shown to a student"],
      ["Evaluation Category Management.png", "Evaluation category management screen"],
      ["Enrollment Management.png", "Enrollment management screen"],
      ["Semester Management.png", "Semester management screen"],
    ]),
  },
  {
    name: "HealthNut",
    subtitle: "2019 capstone project",
    description: "A health and nutrition record system with a BMI calculator, meal plans, and blood sugar records.",
    screenshots: screenshots("healthNut", [
      ["BMI Calculator Page.png", "BMI calculator with height and weight fields"],
      ["BMI Result Page.png", "BMI calculation results screen"],
      ["Meal Pattern Page (Admin Side).png", "Admin screen for managing meal patterns"],
      ["Health Blood Sugar Result Page.png", "Blood sugar results screen"],
    ]),
  },
  {
    name: "Dayboard",
    subtitle: "Flutter day planner · Closed testing",
    description: "Dayboard is a personal Flutter app for planning tasks on a daily timeline, with Clara, a chat and voice assistant. It is currently in closed testing on Google Play.",
    tags: ["Flutter"],
    websiteUrl: "https://dayboard.web.app/",
    facebookUrl: "https://www.facebook.com/profile.php?id=61597643122091",
    testingUrl: "https://play.google.com/apps/testing/com.jerome.dayboard",
  },
  {
    name: "SNHS",
    subtitle: "School website and reports portal",
    description: "A website and reports portal for Sibul National High School.",
  },
  {
    name: "X Cleaner",
    subtitle: "Unpublished Chrome extension",
    description: "A browser extension for removing posts and likes from your own X account.",
  },
  {
    name: "Estatein",
    subtitle: "Real estate WordPress theme",
    description: "A WordPress theme with property listings and team profiles.",
    tags: ["WordPress", "PHP", "CSS", "JavaScript"],
    repoUrl: `${GITHUB_URL}/real-state-wp-theme`,
  },
  {
    name: "Pyrotechnics",
    subtitle: "Business website",
    description: "A website for Fantasy in the Sky Fireworks with service information and past displays.",
    tags: ["Next.js"],
    websiteUrl: "https://pyrotechnics.vercel.app/",
  },
  {
    name: "Portfolio",
    subtitle: "Personal portfolio",
    description: "This site collects my projects, the tools I work with, and my contact details.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    repoUrl: `${GITHUB_URL}/nextjs-porfolio`,
    websiteUrl: `${SITE_URL}/`,
  },
];

const FEATURED = PROJECTS.filter((project): project is FeaturedProject => Boolean(project.screenshots));
const POSTERS = PROJECTS.filter((project) => !project.screenshots);
const ART_COLORS = ["#22d3ee", "#fb923c", "#a78bfa"];

const linkStyle = "inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 text-sm font-medium text-cyan-100 transition-colors hover:bg-cyan-400/20";
const controlStyle = "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#171720] text-zinc-100 transition-colors hover:bg-white hover:text-black";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.websiteUrl && !project.repoUrl && !project.facebookUrl && !project.testingUrl) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {project.websiteUrl && (
        <a href={project.websiteUrl} aria-label={`Live site for ${project.name}`} className={linkStyle}>
          <Globe className="size-4" aria-hidden="true" />
          Live site
        </a>
      )}
      {project.facebookUrl && (
        <a href={project.facebookUrl} aria-label={`Facebook page for ${project.name}`} className={linkStyle}>
          <Globe className="size-4" aria-hidden="true" />
          Facebook
        </a>
      )}
      {project.testingUrl && (
        <a href={project.testingUrl} aria-label={`Google Play closed testing for ${project.name}`} className={linkStyle}>
          <Globe className="size-4" aria-hidden="true" />
          Google Play closed testing
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} aria-label={`Source code for ${project.name}`} className={linkStyle}>
          <Github className="size-4" aria-hidden="true" />
          Source
        </a>
      )}
    </div>
  );
}

function ProjectSummary({ project }: { project: Project }) {
  return (
    <div className="min-w-0 space-y-2">
      <h3 className="display-font text-2xl font-black tracking-tight text-white sm:text-3xl">{project.name}</h3>
      <p className="font-mono text-xs uppercase tracking-wider text-violet-200">{project.subtitle}</p>
      <p className="max-w-prose text-sm leading-relaxed text-zinc-300">{project.description}</p>
      {project.tags && (
        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-xs text-zinc-200">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ShowcaseCard({ project, onOpen }: { project: FeaturedProject; onOpen: (project: FeaturedProject) => void }) {
  const cover = project.screenshots[0];
  return (
    <article className="overflow-hidden rounded-3xl border border-white/15 bg-[#0b0b10] shadow-[0_26px_80px_rgba(0,0,0,0.38)]">
      <div className="flex h-9 items-center gap-1.5 border-b border-white/10 bg-white/5 px-4" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.name} gallery`}
        aria-haspopup="dialog"
        className="group relative block aspect-[1.65/1] max-h-[31rem] w-full cursor-zoom-in overflow-hidden bg-zinc-950 focus-visible:outline-offset-[-4px] sm:aspect-[2.1/1]"
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), (max-width: 1151px) calc(100vw - 80px), 1072px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/85 px-3 py-1.5 text-xs font-medium text-white">
          <Maximize2 className="size-3.5" aria-hidden="true" />
          Gallery
        </span>
      </button>
      <div className="flex flex-col gap-4 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <ProjectSummary project={project} />
        <div className="shrink-0 space-y-1">
          <ProjectLinks project={project} />
          {project.creditUrl && (
            <a href={project.creditUrl} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-zinc-200 underline underline-offset-4 hover:text-white">
              HCC evaluation article
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function PosterCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative flex min-h-64 flex-col justify-end gap-4 overflow-hidden rounded-3xl border border-white/15 bg-[#0b0b10] p-5 transition-colors hover:border-violet-300/45">
      <svg
        viewBox="-50 -50 100 100"
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-14 size-64 opacity-65 transition-transform duration-500 group-hover:scale-110"
      >
        <path fill={ART_COLORS[index % ART_COLORS.length]} d={MORPH_SEQUENCE[index % MORPH_SEQUENCE.length]} />
      </svg>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/95 to-transparent" />
      <div className="relative">
        <ProjectSummary project={project} />
      </div>
      {(project.websiteUrl || project.repoUrl || project.facebookUrl || project.testingUrl) && (
        <div className="relative">
          <ProjectLinks project={project} />
        </div>
      )}
    </article>
  );
}

function ProjectGallery({ project, onClose }: { project: FeaturedProject; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const images = project.screenshots;
  const current = images[index];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, []);

  function move(offset: number) {
    setIndex((currentIndex) => (currentIndex + offset + images.length) % images.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (images.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="gallery-title"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onKeyDown={handleKeys}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-auto rounded-3xl border border-white/20 bg-[#0e0e12] text-zinc-100 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div>
        <div className="flex items-center justify-between gap-3 p-3 sm:px-5">
          <h2 id="gallery-title" className="px-2 text-lg font-bold sm:text-xl">{project.name} gallery</h2>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={controlStyle} aria-label="Close gallery">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="relative h-[min(54dvh,36rem)] min-h-40 bg-black">
          <Image src={current.src} alt={current.alt} fill loading="eager" sizes="(max-width: 1024px) calc(100vw - 24px), 1024px" className="object-contain" />
        </div>
        <div className="flex items-center justify-between gap-2 p-3 text-sm sm:px-5">
          {images.length > 1 && (
            <button type="button" onClick={() => move(-1)} className={controlStyle} aria-label="Previous image">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          )}
          <p aria-live="polite" className="mx-auto text-center leading-relaxed text-zinc-200">
            {current.alt}
            {images.length > 1 && <span className="block font-mono text-xs text-zinc-300">{index + 1} / {images.length}</span>}
          </p>
          {images.length > 1 && (
            <button type="button" onClick={() => move(1)} className={controlStyle} aria-label="Next image">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function ProjectSection() {
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null);

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="relative scroll-mt-24 bg-black/55 pb-20 pt-16 sm:pb-24 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_28px),repeating-linear-gradient(90deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_28px)] opacity-25" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
        <SectionLabel index="03" label="Work" />
        <RevealHeading id="projects-title" text="Selected Projects" accent="Projects" />
        <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
          {FEATURED.map((project) => <ShowcaseCard key={project.name} project={project} onOpen={setActiveProject} />)}
        </div>
        <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {POSTERS.map((project, index) => <PosterCard key={project.name} project={project} index={index} />)}
        </div>
      </div>
      {activeProject && <ProjectGallery project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}
