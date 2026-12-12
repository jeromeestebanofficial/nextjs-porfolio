"use client";

import dynamic from "next/dynamic";

const InkSculpture = dynamic(() => import("./ink-sculpture"), { ssr: false, loading: () => null });

/** Client-only mount point so the hero itself can stay a server component. */
export function HeroSculpture({ className }: { className?: string }) {
  return (
    <div className={className}>
      <InkSculpture />
    </div>
  );
}
