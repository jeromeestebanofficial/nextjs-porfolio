"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

/** Thin gradient bar pinned to the top that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-300"
    />
  );
}

/**
 * A ring that trails the pointer and swells over anything clickable.
 * Only mounts for mouse users; the native cursor stays visible.
 */
export function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) {
      return;
    }

    const id = window.setTimeout(() => setEnabled(true), 0);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element | null;
      setHovering(Boolean(target?.closest("a, button, [role='button'], input, textarea, select")));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("pointermove", onMove);
    };
  }, [x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[150] mix-blend-difference"
    >
      <motion.div
        animate={{ scale: hovering ? 2.4 : 1, opacity: hovering ? 0.9 : 0.55 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="-ml-3.5 -mt-3.5 h-7 w-7 rounded-full border border-white bg-white/10"
      />
    </motion.div>
  );
}

const MARQUEE_TOP = ["Laravel", "Next.js", "Node.js", "PHP", "MySQL", "JavaScript", "Express", "Docker"];
const MARQUEE_BOTTOM = ["REST APIs", "Real-time Systems", "Clean UI", "Automation", "AI Integration", "Responsive Design"];

function MarqueeRow({ items, reverse, outline }: { items: string[]; reverse?: boolean; outline?: boolean }) {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const doubled = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      {doubled.map((item, index) => (
        <span
          key={`${item}-${index}`}
          aria-hidden={index >= items.length}
          className={`display-font flex items-center whitespace-nowrap px-5 text-4xl font-black uppercase tracking-tight sm:px-7 sm:text-6xl ${
            outline ? "outline-text" : "text-white/90"
          }`}
        >
          {item}
          <svg viewBox="-50 -50 100 100" className="ml-10 h-5 w-5 shrink-0 sm:ml-14 sm:h-7 sm:w-7" aria-hidden>
            <path
              fill="#67e8f9"
              d="M0 -36 C4 -9 9 -4 36 0 C9 4 4 9 0 36 C-4 9 -9 4 -36 0 C-9 -4 -4 -9 0 -36 Z"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Two counter-scrolling bands of oversized type that skew with scroll speed. */
export function TechMarquee() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 120, damping: 40 });
  const skewX = useTransform(smooth, [-2500, 0, 2500], [10, 0, -10], { clamp: true });

  return (
    <div className="relative -rotate-2 overflow-hidden border-y border-white/10 bg-black/40 py-5 backdrop-blur-sm sm:py-7">
      <motion.div style={{ skewX }} className="space-y-3">
        <MarqueeRow items={MARQUEE_TOP} />
        <MarqueeRow items={MARQUEE_BOTTOM} reverse outline />
      </motion.div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050507] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050507] to-transparent" />
    </div>
  );
}

/** Glass card whose border lights up under the pointer and that tilts slightly in 3D. */
export function SpotCard({ children, className }: { children: ReactNode; className?: string }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 200, damping: 18 });
  const springRY = useSpring(rotateY, { stiffness: 200, damping: 18 });

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--spot-x", `${px * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${py * 100}%`);
    rotateY.set((px - 0.5) * 7);
    rotateX.set((0.5 - py) * 7);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: springRX, rotateY: springRY, transformPerspective: 900 }}
      className={`spot-card ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

/** Animated gradient divider that scales in when scrolled into view. */
export function SectionDivider() {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto my-4 h-px w-full max-w-6xl origin-center bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
      aria-hidden
    />
  );
}

/** Heading whose words rise out of a mask, one after another, when scrolled into view. */
export function RevealHeading({ text, accent }: { text: string; accent?: string }) {
  const words = text.split(" ");
  // The observer lives on the heading itself: the words start clipped, so they can't be observed.
  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.08 }}
      className="text-[2.1rem] font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-[3.4rem]"
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${word === accent ? "accent-text" : ""}`}
            variants={{
              hidden: { y: "110%" },
              visible: { y: "0%", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

/**
 * Wraps a child so it is gently pulled toward the pointer while hovered.
 * Skipped for touch and reduced-motion users.
 */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div onMouseMove={onMove} onMouseLeave={onLeave} style={{ x: sx, y: sy }} className={`inline-block ${className ?? ""}`}>
      {children}
    </motion.div>
  );
}

// Both paths share one command structure, so the browser can interpolate between them.
const WAVE_A = "M0 60 C180 10 360 110 540 60 C720 10 900 110 1080 60 C1260 10 1380 90 1440 60 L1440 120 L0 120 Z";
const WAVE_B = "M0 60 C180 110 360 10 540 60 C720 110 900 10 1080 60 C1260 110 1380 30 1440 60 L1440 120 L0 120 Z";

/** A liquid band whose edge morphs between two wave shapes as it scrolls through the viewport. */
export function MorphDivider({ flip }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const d = useTransform(smooth, [0, 0.5, 1], [WAVE_A, WAVE_B, WAVE_A]);
  const shift = useTransform(smooth, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none relative h-20 w-full overflow-hidden sm:h-28 ${flip ? "rotate-180" : ""}`}>
      <motion.svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ x: shift }}
        className="absolute -inset-x-[8%] inset-y-0 h-full w-[116%]"
      >
        <defs>
          <linearGradient id={`wave-fill-${flip ? "b" : "a"}`} x1="0" x2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#e879f9" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <motion.path d={d} fill={`url(#wave-fill-${flip ? "b" : "a"})`} />
        <motion.path d={d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </motion.svg>
    </div>
  );
}

/** "01 — Stack" style eyebrow: the number counts in and a line draws out beside it. */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      transition={{ staggerChildren: 0.12 }}
      className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400"
    >
      <motion.span
        variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0 } }}
        className="accent-text font-bold"
      >
        {index}
      </motion.span>
      <motion.span
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } }}
        className="h-px w-12 origin-left bg-gradient-to-r from-cyan-300 to-violet-400"
      />
      <motion.span variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>{label}</motion.span>
    </motion.div>
  );
}
