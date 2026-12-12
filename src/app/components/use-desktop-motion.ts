"use client";

import { useSyncExternalStore } from "react";

const query = "(min-width: 1024px) and (prefers-reduced-motion: no-preference) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function useDesktopMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
