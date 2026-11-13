"use client";

import { useEffect, useRef } from "react";

const MORPH_SECONDS = 1.1;
const HOLD_SECONDS = 1.9;

/**
 * Liquid text morph: two stacked words cross-blur into each other while an SVG
 * threshold filter snaps the blur back into hard edges, so the glyphs appear to melt.
 */
export function MorphingText({ words, className }: { words: string[]; className?: string }) {
  const fromRef = useRef<HTMLSpanElement>(null);
  const toRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = toRef.current;
    if (!from || !to || words.length < 2) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let index = 0;
    let morph = 0;
    let hold = HOLD_SECONDS;
    let last = performance.now();
    let raf = 0;

    from.textContent = words[0];
    to.textContent = words[1];

    const applyMorph = (fraction: number) => {
      to.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`;
      to.style.opacity = `${Math.pow(fraction, 0.4)}`;
      const inverse = 1 - fraction;
      from.style.filter = `blur(${Math.min(8 / inverse - 8, 100)}px)`;
      from.style.opacity = `${Math.pow(inverse, 0.4)}`;
    };

    const settle = () => {
      to.style.filter = "none";
      to.style.opacity = "0";
      from.style.filter = "none";
      from.style.opacity = "1";
    };

    settle();

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      if (hold > 0) {
        hold -= dt;
        return;
      }

      morph += dt;
      const fraction = Math.min(1, morph / MORPH_SECONDS);
      applyMorph(Math.max(fraction, 0.0001));

      if (fraction >= 1) {
        index = (index + 1) % words.length;
        from.textContent = words[index];
        to.textContent = words[(index + 1) % words.length];
        settle();
        morph = 0;
        hold = HOLD_SECONDS;
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [words]);

  // The longest word sets the box size so the layout never shifts.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className={`relative inline-block ${className ?? ""}`} style={{ filter: "url(#text-morph-threshold)" }}>
      <span className="invisible whitespace-nowrap" aria-hidden>
        {longest}
      </span>
      <span ref={fromRef} className="absolute left-0 top-0 whitespace-nowrap">
        {words[0]}
      </span>
      <span ref={toRef} className="absolute left-0 top-0 whitespace-nowrap opacity-0" aria-hidden />
      <svg className="absolute h-0 w-0" aria-hidden focusable="false">
        <defs>
          <filter id="text-morph-threshold">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>
    </span>
  );
}
