"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { screenLabel, type Project } from "../content/projects";

type Props = {
  project: Project | null;
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export function Gallery({ project, index, onIndexChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const images = project?.images ?? [];
  const total = images.length;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const go = useCallback(
    (delta: number) => {
      if (!total) return;
      onIndexChange((index + delta + total) % total);
    },
    [index, total, onIndexChange],
  );

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, go]);

  const src = images[index];
  const next = images[(index + 1) % Math.max(total, 1)];

  return (
    <dialog
      ref={ref}
      className="gallery"
      aria-label={project ? `${project.name} screens` : "Screens"}
      onClose={onClose}
    >
      {project && src ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold tracking-[-0.02em]">{project.name}</p>
              <p className="truncate text-[13px] text-white/60">{screenLabel(src)}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[12px] tabular-nums text-white/60" aria-live="polite">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-[10px] bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Close gallery"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <div
            className="relative min-h-0 flex-1 px-4 md:px-20"
            onClick={(event) => event.target === event.currentTarget && onClose()}
          >
            <div className="relative h-full w-full">
              <Image
                key={src}
                src={src}
                alt={`${project.name}: ${screenLabel(src)}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {/* Warm the next screen so stepping through feels instant */}
            {next && next !== src ? (
              <Image src={next} alt="" width={16} height={9} sizes="100vw" loading="eager" className="hidden" />
            ) : null}
          </div>

          <div className="flex items-center justify-center gap-2 px-4 py-4 md:py-6">
            <button
              type="button"
              onClick={() => go(-1)}
              className="btn !min-h-11 bg-white/10 !px-5 text-white hover:bg-white/20"
            >
              <span aria-hidden>←</span> Previous
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="btn !min-h-11 bg-white !px-5 text-ink hover:opacity-90"
            >
              Next <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
