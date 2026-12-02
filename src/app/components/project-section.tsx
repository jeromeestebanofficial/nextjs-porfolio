"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Globe,
  Lock,
  Maximize2,
  Unlock,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { RevealHeading, SectionLabel } from "./motion-extras";
import { MORPH_SEQUENCE } from "./morph-shapes";

type ProjectItem = {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  repoVisibility: "public" | "private";
  repoUrl?: string;
  websiteUrl?: string;
  privateNote?: string;
  images?: string[];
  previewImages?: string[];
  proofUrl?: string;
  proofLabel?: string;
};

const CLAW_IMAGES = [
  "About Page.png",
  "Accept Bet Page.png",
  "Cancel Bet Page.png",
  "Create Match Page.png",
  "Dashboard Page (Admin Side Only).png",
  "Event Management Page.png",
  "Event Matches Page.png",
  "Live Monitoring Page (Bettors View).png",
  "Login Page.png",
  "Payout Page.png",
  "Print Receipt.png",
  "Profile Management.png",
  "Remittance Page.png",
  "Report Generator Page.png",
  "Request Credit Page.png",
  "Role and Permission Management.png",
  "Send User Credit Modal.png",
  "Settings Page.png",
  "User Credit Management.png",
  "User Management Page.png",
  "Void Page.png",
].map((file) => `/claw/${encodeURIComponent(file)}`);

const TEACH_RATER_IMAGES = [
  "AI Generate Feedback Results (Evaluation Result).png",
  "AI Generate Feedback Results 2 (Evaluation Result).png",
  "Enrollment Management.png",
  "Evaluation Category Management.png",
  "Evaluation Question Management.png",
  "Evaluation Results.png",
  "Login Page.png",
  "Notification.png",
  "Peer Evaluation Page (Teacher Side).png",
  "Profile Page.png",
  "Report Page.png",
  "Review Assessment Page (Student Side).png",
  "Semester Management.png",
  "Subject Management.png",
  "Teacher Evaluation Form Page (Student Side).png",
  "Teacher Evaluation Page (Student Side).png",
  "Update Account Details Page.png",
  "Update Account Level Page.png",
  "Update Personal Detail Page.png",
  "User Management.png",
].map((file) => `/teachRater/${encodeURIComponent(file)}`);

const HEALTH_NUT_IMAGES = [
  "Account Management Page.png",
  "Add Food list Page (Admin Side).png",
  "BMI Calculator Page.png",
  "BMI Record Page.png",
  "BMI Result Page.png",
  "Calorie Food Selector Page.png",
  "Health Blood Sugar Result Page.png",
  "Home Screen Section 1.png",
  "Home Screen Section 2.png",
  "Home Screen Section 3.png",
  "Home Screen Section 4.png",
  "Home Screen Section 5.png",
  "Home Screen Section 6.png",
  "Home Screen Section 7.png",
  "Meal Pattern Page (Admin Side).png",
  "Profile Page.png",
  "Sugar Level Page.png",
].map((file) => `/healthNut/${encodeURIComponent(file)}`);

const DIGIDINING_IMAGES = Array.from({ length: 10 }, (_, i) => `/digidining/Screenshot_${i + 1}.png`);

const PROJECTS: ProjectItem[] = [
  {
    name: "DigiDining",
    title: "DigiDining - Restaurant Management Platform",
    subtitle: "SaaS Restaurant POS",
    description:
      "Restaurant SaaS: SvelteKit + Laravel, real-time POS.",
    tags: ["SvelteKit", "Laravel", "Tailwind", "MySQL", "Redis", "Docker"],
    repoVisibility: "private",
    privateNote: "Private repository",
    images: DIGIDINING_IMAGES,
    previewImages: DIGIDINING_IMAGES.slice(0, 3),
  },
  {
    name: "Dayboard",
    title: "Dayboard - Day Planner App",
    subtitle: "Flutter Mobile App",
    description:
      "Calm day planner in Flutter with an AI assistant.",
    tags: ["Flutter", "Dart", "Firebase", "SQLite"],
    repoVisibility: "private",
    privateNote: "Private repository",
  },
  {
    name: "SNHS",
    title: "Sibul National High School Website and Reports Portal",
    subtitle: "School Website + Reports Portal",
    description:
      "School reports portal with role access and virus-scanned uploads.",
    tags: ["Laravel", "Inertia", "React", "Tailwind", "MySQL", "Docker"],
    repoVisibility: "private",
    privateNote: "Private repository",
  },
  {
    name: "X Cleaner",
    title: "X Cleaner - Tweet & Like Deleter",
    subtitle: "Chrome Extension",
    description:
      "Chrome extension that bulk-deletes your own posts and likes.",
    tags: ["JavaScript", "Chrome Extension", "Manifest V3"],
    repoVisibility: "private",
    privateNote: "Local project (not published)",
  },
  {
    name: "Claw",
    title: "Claw - Cock Fighting Local Arena Wagering",
    subtitle: "Betting Management System",
    description:
      "Betting management system with real-time updates; +100% efficiency.",
    tags: ["PHP", "Laravel", "MySQL", "JavaScript", "WebSockets"],
    repoVisibility: "private",
    websiteUrl: "https://claw-main-lnj1oh.free.laravel.cloud",
    privateNote: "Private (client repository)",
    images: CLAW_IMAGES,
    previewImages: CLAW_IMAGES.slice(0, 3),
  },
  {
    name: "TeachRater",
    title: "TeachRater - Teacher Evaluation System",
    subtitle: "AI-Integrated Evaluation Platform",
    description:
      "AI-assisted feedback analysis for institutions.",
    tags: ["Laravel", "OpenAI API", "HTML", "CSS", "JavaScript"],
    repoVisibility: "private",
    websiteUrl: "https://evaluation.holycross.edu.ph",
    privateNote: "Private (client repository)",
    proofUrl:
      "https://news.holycross.edu.ph/empowering-voices-enhancing-quality-hcc-opens-student-teacher-evaluations-for-ay-2025-2026/",
    proofLabel: "See more",
    images: TEACH_RATER_IMAGES,
    previewImages: TEACH_RATER_IMAGES.slice(0, 3),
  },
  {
    name: "HealthNut",
    title: "Health & Nutrition Management System",
    subtitle: "Capstone Project 2019",
    description:
      "Health tracker: BMI, meal plans, records (2019 capstone).",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    repoVisibility: "private",
    privateNote: "Private repository",
    images: HEALTH_NUT_IMAGES,
    previewImages: HEALTH_NUT_IMAGES.slice(0, 3),
  },
  {
    name: "Estatein",
    title: "Estatein Real Estate Wordpress Theme",
    subtitle: "WordPress Theme Development",
    description:
      "WordPress theme for real estate sites.",
    tags: ["WordPress", "PHP", "CSS", "HTML", "JavaScript"],
    repoVisibility: "public",
    repoUrl: "https://github.com/jeromeestebanofficial/real-state-wp-theme",
    websiteUrl: "https://real-state-theme.42web.io",
  },
  {
    name: "Pyrotechnics",
    title: "Pyrotechnic Portfolio Website",
    subtitle: "Compliance + Operations Hub",
    description:
      "Minimal portfolio site for a pyrotechnics and lighting firm.",
    tags: ["Next.js", "HTML", "CSS", "Tailwind"],
    repoVisibility: "private",
    websiteUrl: "https://pyrotechnics.vercel.app/",
    privateNote: "Private (for sale)",
  },
  {
    name: "Portfolio",
    title: "NextJS Portfolio",
    subtitle: "Personal Portfolio",
    description:
      "This portfolio: clean design, smooth performance.",
    tags: ["Next.js", "HTML", "Tailwind"],
    repoVisibility: "public",
    repoUrl: "https://github.com/jeromeestebanofficial/nextjs-porfolio.git",
    websiteUrl: "https://estebanjerome.vercel.app/",
  },
];

function MagneticButton({
  href,
  label,
  icon,
  disabledLabel,
  tooltip,
}: {
  href?: string;
  label: string;
  icon: ReactNode;
  disabledLabel?: string;
  tooltip?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.6 });

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.14);
    y.set(dy * 0.14);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (!href) {
    return (
      <span className="group relative inline-flex">
        <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-500">
          {icon}
          {disabledLabel ?? label}
        </span>
        {tooltip ? (
          <span className="pointer-events-none absolute -top-10 left-1/2 z-[90] hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/20 bg-black/90 px-2.5 py-1 text-[11px] font-medium text-zinc-100 opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:block">
            {tooltip}
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className="group relative inline-flex items-center gap-2 rounded-full border border-cyan-300/45 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 backdrop-blur-xl"
    >
      {icon}
      {label}
      <ExternalLink className="h-3.5 w-3.5 opacity-75" />
      {tooltip ? (
        <span className="pointer-events-none absolute -top-10 left-1/2 z-[90] hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/20 bg-black/90 px-2.5 py-1 text-[11px] font-medium text-zinc-100 opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:block">
          {tooltip}
        </span>
      ) : null}
    </motion.a>
  );
}

function hostOf(url?: string) {
  if (!url) {
    return null;
  }
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function RepoIcon({ project }: { project: ProjectItem }) {
  const Badge = project.repoVisibility === "private" ? Lock : Unlock;
  return (
    <span className="relative inline-flex">
      <Github className="h-4 w-4" />
      <Badge className="absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-full bg-black/80 p-[1px] text-zinc-200" />
    </span>
  );
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  const publicRepoLink = project.repoVisibility === "public" ? project.repoUrl : undefined;
  return (
    <>
      <MagneticButton href={project.websiteUrl} label="Live" icon={<Globe className="h-4 w-4" />} disabledLabel="Offline" />
      <MagneticButton
        href={publicRepoLink}
        label="Code"
        icon={<RepoIcon project={project} />}
        disabledLabel="Private"
        tooltip={
          project.repoVisibility === "private" ? (project.privateNote ?? "Private repository") : "Public repository"
        }
      />
    </>
  );
}

function TagRow({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {project.tags.map((tag) => (
        <span
          key={`${project.name}-${tag}`}
          className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

type Shot = { project: ProjectItem; imageIndex: number; src: string };

function pickShots(offset: number): Shot[] {
  const withImages = PROJECTS.filter((project) => (project.images?.length ?? 0) > 0);
  const shots: Shot[] = [];
  for (let round = 0; round < 3; round += 1) {
    for (const project of withImages) {
      const images = project.images ?? [];
      const imageIndex = (offset + round * 5) % images.length;
      shots.push({ project, imageIndex, src: images[imageIndex] });
    }
  }
  return shots;
}

const REEL_ROWS = [pickShots(4), pickShots(1)];

/** Two counter-scrolling bands of real screenshots; clicking one opens it in the gallery. */
function ScreenshotReel({ onOpen }: { onOpen: (project: ProjectItem, imageIndex: number) => void }) {
  return (
    <div className="reel-mask relative -rotate-1 space-y-3 overflow-hidden py-2 sm:space-y-4">
      {REEL_ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`marquee hover:[animation-play-state:paused] ${rowIndex === 1 ? "marquee-reverse" : ""}`}
          style={{ ["--marquee-duration" as string]: rowIndex === 0 ? "70s" : "85s" }}
        >
          {[...row, ...row].map((shot, index) => (
            <button
              key={`${shot.src}-${index}`}
              type="button"
              tabIndex={index >= row.length ? -1 : 0}
              aria-hidden={index >= row.length}
              aria-label={`Open ${shot.project.name} screenshot`}
              onClick={() => onOpen(shot.project, shot.imageIndex)}
              className="group relative mx-1.5 h-24 w-[12.6rem] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-900 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-cyan-300/60 sm:mx-2 sm:h-36 sm:w-[18.9rem]"
            >
              <Image
                src={shot.src}
                alt=""
                fill
                sizes="(max-width: 640px) 202px, 302px"
                className="object-cover object-top opacity-70 transition-[opacity,transform] duration-500 group-hover:scale-105 group-hover:opacity-100"
              />
              <span className="absolute bottom-1.5 left-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-200 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                {shot.project.name}
              </span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Big browser-framed card: the screenshot is the content, text is a single caption row. */
function ShowcaseCard({
  project,
  index,
  last,
  onOpen,
}: {
  project: ProjectItem;
  index: number;
  last: boolean;
  onOpen: (project: ProjectItem, imageIndex: number) => void;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(wrapRef, { amount: 0.35 });
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  const images = project.images ?? [];
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || images.length < 2) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => setSlide((prev) => (prev + 1) % images.length), 3200);
    return () => window.clearInterval(id);
  }, [inView, paused, images.length]);

  const host = hostOf(project.websiteUrl);
  const number = String(index + 1).padStart(2, "0");

  return (
    <div ref={wrapRef} className={`relative ${last ? "" : "lg:min-h-[88vh]"}`}>
      <motion.article
        style={last ? undefined : { scale, opacity }}
        className="group/card overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b10]/95 shadow-[0_40px_120px_rgba(0,0,0,0.6)] lg:sticky lg:top-24"
      >
        {/* Browser chrome */}
        <div className="flex h-9 items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto max-w-[60%] truncate rounded-full bg-white/5 px-4 py-0.5 font-mono text-[10px] text-zinc-400">
            {host ?? project.subtitle}
          </span>
          <span className="font-mono text-[10px] tabular-nums text-zinc-500">
            {String(slide + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        </div>

        {/* Screenshot stage */}
        <motion.div layoutId={`preview-${project.name}`} className="relative">
          <button
            type="button"
            onClick={() => onOpen(project, slide)}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-label={`Open ${project.name} gallery`}
            className="relative block aspect-[2.1/1] max-h-[58vh] w-full cursor-zoom-in overflow-hidden bg-zinc-950"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={images[slide]}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={images[slide]}
                  alt={`${project.name} screenshot ${slide + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-transparent opacity-80" />
            <span
              aria-hidden
              className="outline-text display-font pointer-events-none absolute -bottom-3 left-4 text-7xl font-black leading-none opacity-70 sm:left-6 sm:text-9xl"
            >
              {number}
            </span>
            <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-xl transition-opacity duration-300 group-hover/card:opacity-100">
              <Maximize2 className="h-3 w-3" />
              Gallery
            </span>
            {/* Slide progress */}
            <span className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-end gap-1 sm:inset-x-6">
              {images.slice(0, 12).map((src, dot) => (
                <span
                  key={src}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    dot === slide % 12 ? "w-6 bg-cyan-300" : "w-1.5 bg-white/30"
                  }`}
                />
              ))}
            </span>
          </button>
        </motion.div>

        {/* Caption row */}
        <div className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <h3 className="display-font text-2xl font-black tracking-tight text-white sm:text-3xl">{project.name}</h3>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">{project.subtitle}</p>
          </div>
          <TagRow project={project} />
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

const POSTER_THEMES = [
  { from: "#22d3ee", to: "#6366f1" },
  { from: "#fb923c", to: "#e11d48" },
  { from: "#a78bfa", to: "#e879f9" },
];

/** Projects without screenshots become animated posters: a morphing shape and a name. */
function PosterCard({ project, index, number }: { project: ProjectItem; index: number; number: number }) {
  const theme = POSTER_THEMES[index % POSTER_THEMES.length];
  const [hovered, setHovered] = useState(false);
  const [shape, setShape] = useState(index % MORPH_SEQUENCE.length);
  const gradientId = `poster-${index}`;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(
      () => setShape((prev) => (prev + 1) % MORPH_SEQUENCE.length),
      hovered ? 700 : 2600 + index * 300,
    );
    return () => window.clearInterval(id);
  }, [hovered, index]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b10]/95 p-5 transition-colors duration-500 hover:border-white/30"
    >
      <svg
        viewBox="-50 -50 100 100"
        aria-hidden
        className="pointer-events-none absolute -right-[18%] -top-[22%] h-[105%] w-[105%] opacity-80 transition-transform duration-700 group-hover:scale-110"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={theme.from} />
            <stop offset="100%" stopColor={theme.to} />
          </linearGradient>
        </defs>
        <motion.path
          fill={`url(#${gradientId})`}
          initial={false}
          animate={{ d: MORPH_SEQUENCE[shape], rotate: shape * 45 }}
          transition={{ type: "spring", stiffness: 70, damping: 13 }}
        />
      </svg>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/40 to-transparent" />

      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[11px] tabular-nums text-zinc-300">{String(number).padStart(2, "0")}</span>
        {project.websiteUrl ? (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.name} live site`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-xl transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
      </div>

      <div className="relative space-y-2.5">
        <div>
          <h3 className="display-font text-2xl font-black tracking-tight text-white sm:text-3xl">{project.name}</h3>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">{project.subtitle}</p>
        </div>
        <TagRow project={project} />
        {project.repoVisibility === "public" && project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-300 underline-offset-4 hover:text-white hover:underline"
          >
            <Github className="h-3.5 w-3.5" />
            Source
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

function ProjectDetailsModal({
  project,
  imageIndex,
  onClose,
  onSelect,
}: {
  project: ProjectItem;
  imageIndex: number;
  onClose: () => void;
  onSelect: (index: number) => void;
}) {
  const images = project.images ?? [];
  const currentImage = images[imageIndex];
  const count = images.length;
  const thumbsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && count > 1) {
        onSelect((imageIndex + 1) % count);
      } else if (event.key === "ArrowLeft" && count > 1) {
        onSelect((imageIndex - 1 + count) % count);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, imageIndex, onClose, onSelect]);

  useEffect(() => {
    const strip = thumbsRef.current;
    const active = strip?.querySelector<HTMLElement>("[data-active='true']");
    if (strip && active) {
      strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2, behavior: "smooth" });
    }
  }, [imageIndex]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} gallery`}
    >
      <motion.div
        data-lenis-prevent
        className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/15 bg-[rgba(14,14,18,0.96)] shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-100 backdrop-blur-xl transition-colors hover:bg-white hover:text-black"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Shares a layoutId with the card's screenshot, so the card morphs into this gallery. */}
        <motion.div
          layoutId={`preview-${project.name}`}
          transition={{ type: "spring", stiffness: 210, damping: 26 }}
          className="relative overflow-hidden bg-black"
        >
          <div className="relative aspect-[2.1/1] w-full">
            {currentImage ? (
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentImage}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(10px)" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <Image
                    src={currentImage}
                    alt={`${project.name} screenshot ${imageIndex + 1}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            ) : null}
          </div>

          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => onSelect((imageIndex - 1 + count) % count)}
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-zinc-100 backdrop-blur-lg transition-colors hover:bg-white hover:text-black"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelect((imageIndex + 1) % count)}
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-zinc-100 backdrop-blur-lg transition-colors hover:bg-white hover:text-black"
                aria-label="Next image"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          ) : null}
        </motion.div>

        {count > 1 ? (
          <div ref={thumbsRef} className="relative flex gap-2 overflow-x-auto px-4 pt-3 [scrollbar-width:none] sm:px-6">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                data-active={idx === imageIndex}
                onClick={() => onSelect(idx)}
                aria-label={`Show screenshot ${idx + 1}`}
                className={`relative h-12 w-[6.3rem] shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ${
                  idx === imageIndex ? "border-cyan-300 opacity-100" : "border-white/10 opacity-45 hover:opacity-90"
                }`}
              >
                <Image src={src} alt="" fill sizes="101px" className="object-cover object-top" />
              </button>
            ))}
          </div>
        ) : null}

        <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">{project.subtitle}</p>
            <h3 className="display-font mt-1 text-2xl font-black tracking-tight text-white">{project.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">{project.description}</p>
            <div className="mt-3">
              <TagRow project={project} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ProjectLinks project={project} />
            {project.proofUrl ? (
              <a
                href={project.proofUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-zinc-100 transition-colors hover:bg-white/20"
              >
                Press
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const FEATURED = PROJECTS.filter((project) => (project.images?.length ?? 0) > 0);
const POSTERS = PROJECTS.filter((project) => (project.images?.length ?? 0) === 0);

export function ProjectSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openDetails = useCallback((project: ProjectItem, imageIndex = 0) => {
    setActiveProject(project);
    setActiveImageIndex(imageIndex);
  }, []);
  const closeDetails = useCallback(() => setActiveProject(null), []);

  return (
    <section id="projects" className="relative scroll-mt-24 bg-black/55 pb-24 pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_28px),repeating-linear-gradient(90deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_28px)] opacity-25" />

      <div className="relative mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-4 sm:px-6 md:px-10">
        <div>
          <SectionLabel index="03" label="Work" />
          <RevealHeading text="Selected Projects" accent="Projects" />
        </div>
        <p className="hidden pb-2 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500 sm:block">
          {String(PROJECTS.length).padStart(2, "0")} builds · click any shot
        </p>
      </div>

      <div className="relative mt-10">
        <ScreenshotReel onOpen={openDetails} />
      </div>

      <div className="relative mx-auto mt-14 w-full max-w-6xl space-y-8 px-4 sm:px-6 md:px-10 lg:space-y-0">
        {FEATURED.map((project, index) => (
          <ShowcaseCard
            key={project.name}
            project={project}
            index={index}
            last={index === FEATURED.length - 1}
            onOpen={openDetails}
          />
        ))}
      </div>

      <div className="relative mx-auto mt-8 grid w-full max-w-6xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 md:px-10 lg:mt-16 lg:grid-cols-3">
        {POSTERS.map((project, index) => (
          <PosterCard key={project.name} project={project} index={index} number={FEATURED.length + index + 1} />
        ))}
      </div>

      <AnimatePresence>
        {activeProject ? (
          <ProjectDetailsModal
            project={activeProject}
            imageIndex={activeImageIndex}
            onClose={closeDetails}
            onSelect={setActiveImageIndex}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
