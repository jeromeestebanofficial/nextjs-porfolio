"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Frame loop for a 3D canvas: runs only while the canvas is on screen,
 * and renders on demand (a single still frame) for reduced-motion users.
 */
export function useRenderLoop(ref: RefObject<HTMLElement | null>, paused = false) {
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "120px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  const frameloop: "always" | "demand" | "never" = reduced || paused ? "demand" : visible ? "always" : "never";
  return { frameloop, reduced };
}
