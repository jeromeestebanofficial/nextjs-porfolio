"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, MessageCircle } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { MorphingText } from "./morphing-text";
import { Magnetic } from "./motion-extras";
import { INTRO_SECONDS } from "./morph-shapes";

const MorphBlob = dynamic(() => import("./morph-blob"), { ssr: false });

const ROLES = ["Full-Stack Developer", "Laravel Engineer", "Next.js Builder", "Problem Solver"];

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: INTRO_SECONDS - 0.25, staggerChildren: 0.11 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

const lineVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

const letterVariants: Variants = {
  hidden: { y: "110%", rotate: 8 },
  visible: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Each letter rises out of its own clipping mask. */
function MaskedLine({ text, className, whole }: { text: string; className?: string; whole?: boolean }) {
  // Gradient-clipped text can't be split into transformed letters, so it rises as one piece.
  if (whole) {
    return (
      <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
        <motion.span variants={letterVariants} className={`inline-block origin-bottom-left ${className ?? ""}`}>
          {text}
        </motion.span>
      </span>
    );
  }

  return (
    <motion.span variants={lineVariants} className={`inline-flex ${className ?? ""}`} aria-label={text}>
      {text.split("").map((char, index) => (
        <span key={`${char}-${index}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]" aria-hidden>
          <motion.span variants={letterVariants} className="inline-block origin-bottom-left">
            {char === " " ? " " : char}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

function SocialIconButton({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.92 }}
      variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.12, y: -3 } }}
      transition={{ type: "spring", stiffness: 300, damping: 16 }}
      className="group relative rounded-full border border-white/15 bg-white/5 p-3 text-zinc-200 backdrop-blur-xl transition-colors hover:border-cyan-300/50 hover:text-white"
      aria-label={label}
    >
      {children}
      <motion.span
        variants={{ rest: { opacity: 0, y: 6, scale: 0.95 }, hover: { opacity: 1, y: 0, scale: 1 } }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/20 bg-black/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-zinc-100 backdrop-blur-xl sm:block"
      >
        {label}
      </motion.span>
    </motion.a>
  );
}

function OrbitRings({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#f0abfc" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animate ? { rotate: 360 } : undefined}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <circle r="92" fill="none" stroke="url(#orbit-stroke)" strokeWidth="0.5" strokeDasharray="1.5 5" />
        <circle cx="92" cy="0" r="2.2" fill="#67e8f9" />
      </motion.g>
      <motion.g
        animate={animate ? { rotate: -360 } : undefined}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <ellipse rx="97" ry="60" fill="none" stroke="url(#orbit-stroke)" strokeWidth="0.4" transform="rotate(-24)" />
        <circle cx="-88.6" cy="39.4" r="1.8" fill="#f0abfc" />
      </motion.g>
    </svg>
  );
}

function FloatingChip({
  children,
  className,
  delay,
  animate,
}: {
  children: ReactNode;
  className: string;
  delay: number;
  animate: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: INTRO_SECONDS + delay, type: "spring", stiffness: 180, damping: 14 }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={animate ? { y: [0, -9, 0] } : undefined}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
        className="rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[11px] tracking-wide text-zinc-100 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function HeroOverlay() {
  const reduceMotion = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end start"] });
  // Parallax: the text drifts up and fades while the blob lags behind and grows.
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  return (
    <div ref={rootRef} className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
      <div className="grid min-h-[78svh] grid-cols-1 items-center lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          style={reduceMotion ? undefined : { y: textY, opacity: textOpacity }}
          className="relative z-10 flex w-full flex-col items-start text-left"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),transparent_70%)] blur-3xl morph-float"
          />
          <motion.div
            variants={itemVariants}
            className="group relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] text-zinc-200 backdrop-blur-xl sm:text-xs"
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300/0 via-violet-400/30 to-fuchsia-400/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400" />
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
            </span>
            <span className="relative">Open to remote opportunities and collaboration</span>
          </motion.div>

          <h1 className="mt-5 text-[2.9rem] font-black leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[5.6rem]">
            <MaskedLine text="Hi, I'm" className="text-zinc-300" />
            <br />
            <span className="relative inline-block">
              <MaskedLine text="Jerome" className="accent-text" whole />
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: INTRO_SECONDS + 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-300"
              />
            </span>
          </h1>

          <motion.p
            variants={itemVariants}
            className="display-font mt-4 text-[1.45rem] font-bold leading-tight text-white sm:text-4xl"
          >
            <MorphingText words={ROLES} />
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base md:text-lg"
          >
            I build clean, fast web apps, end to end.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Magnetic strength={0.25} className="max-sm:block">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shimmer"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative">Contact Me</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </motion.a>
            </Magnetic>

            <Link
              href="#projects"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-xl transition-colors hover:border-white/50"
            >
              <span className="absolute inset-0 -z-10 translate-y-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0" />
              Show Projects
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>

            <a
              href="/Jerome-CV.pdf"
              download
              className="group relative inline-flex justify-center px-4 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
            >
              Download CV
              <span className="absolute bottom-2 left-4 right-4 h-px origin-left scale-x-0 bg-zinc-100 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-7 flex items-center gap-2.5">
            <SocialIconButton href="https://github.com/jeromeestebanofficial" label="GitHub">
              <Github className="h-4 w-4 sm:h-5 sm:w-5" />
            </SocialIconButton>
            <SocialIconButton href="https://www.linkedin.com/in/jeromeestebanofficial/" label="LinkedIn">
              <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
            </SocialIconButton>
            <SocialIconButton href="https://discord.com/" label="Discord: jeromeesteban">
              <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
            </SocialIconButton>
          </motion.div>
        </motion.div>

        {/* Morphing blob: sits behind the text on small screens, beside it on large ones. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: INTRO_SECONDS - 0.35 }}
          className="pointer-events-none absolute -right-28 -top-6 h-[380px] w-[380px] opacity-45 sm:-right-16 sm:h-[460px] sm:w-[460px] lg:relative lg:right-auto lg:top-auto lg:h-auto lg:w-full lg:opacity-100"
        >
          <motion.div
            style={reduceMotion ? undefined : { y: blobY, scale: blobScale }}
            className="relative mx-auto aspect-square w-full max-w-[540px]"
          >
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.35),transparent_70%)] blur-3xl" />
            <OrbitRings animate={!reduceMotion} />
            <div className="absolute inset-0">
              <MorphBlob />
            </div>
            <FloatingChip className="left-[2%] top-[20%] hidden lg:block" delay={0.2} animate={!reduceMotion}>
              <span className="text-cyan-300">{"<"}</span>Laravel<span className="text-cyan-300">{" />"}</span>
            </FloatingChip>
            <FloatingChip className="right-[0%] top-[36%] hidden lg:block" delay={0.45} animate={!reduceMotion}>
              <span className="text-violet-300">{"<"}</span>Next.js<span className="text-violet-300">{" />"}</span>
            </FloatingChip>
            <FloatingChip className="bottom-[14%] left-[14%] hidden lg:block" delay={0.7} animate={!reduceMotion}>
              <span className="text-fuchsia-300">{"<"}</span>Node.js<span className="text-fuchsia-300">{" />"}</span>
            </FloatingChip>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#tools"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: INTRO_SECONDS + 1.1, duration: 0.8 }}
        className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-zinc-200 md:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-cyan-300 to-transparent"
            animate={reduceMotion ? undefined : { y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </div>
  );
}
