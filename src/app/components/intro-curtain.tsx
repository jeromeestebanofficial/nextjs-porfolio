"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { INTRO_SECONDS, MORPH_SEQUENCE } from "./morph-shapes";

const CURTAIN_FULL = "M0 0 H100 V100 Q50 100 0 100 Z";
const CURTAIN_BOWED = "M0 0 H100 V46 Q50 92 0 46 Z";
const CURTAIN_GONE = "M0 0 H100 V0 Q50 0 0 0 Z";

/**
 * Opening sequence: a glyph morphs through four shapes, then the dark curtain
 * peels upward with a curved trailing edge to reveal the page.
 */
export function IntroCurtain() {
  const [phase, setPhase] = useState<"morph" | "lift" | "done">("morph");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(id);
    }
    const timer = window.setTimeout(() => setPhase("lift"), (INTRO_SECONDS - 0.55) * 1000);
    return () => window.clearTimeout(timer);
  }, []);

  if (phase === "done") {
    return null;
  }

  const lifting = phase === "lift";

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          fill="#050507"
          initial={{ d: CURTAIN_FULL }}
          animate={{ d: lifting ? [CURTAIN_FULL, CURTAIN_BOWED, CURTAIN_GONE] : CURTAIN_FULL }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1], times: [0, 0.5, 1] }}
          onAnimationComplete={() => {
            if (lifting) {
              setPhase("done");
            }
          }}
        />
      </svg>

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-5"
        animate={lifting ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeIn" }}
      >
        <svg viewBox="-50 -50 100 100" className="h-24 w-24 overflow-visible">
          <defs>
            <linearGradient id="intro-glyph" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="55%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#f0abfc" />
            </linearGradient>
          </defs>
          <motion.path
            fill="url(#intro-glyph)"
            initial={{ d: MORPH_SEQUENCE[0], rotate: 0, scale: 0.6 }}
            animate={{ d: [...MORPH_SEQUENCE, MORPH_SEQUENCE[0]], rotate: 180, scale: 1 }}
            transition={{ duration: INTRO_SECONDS - 0.4, ease: "easeInOut" }}
          />
        </svg>
        <motion.p
          className="font-mono text-[11px] uppercase tracking-[0.5em] text-zinc-400"
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Jerome Esteban
        </motion.p>
      </motion.div>
    </div>
  );
}
