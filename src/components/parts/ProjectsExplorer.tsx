"use client";

import { useState, type ReactNode } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

const ALL = "Semua";

/**
 * Pola bento dari desain (desktop): baris ganjil 7/5 kolom, baris genap 4/8 kolom.
 * Di tablet kartu dibagi rata dua kolom supaya kartu sempit tetap nyaman dibaca.
 */
const ROW_SPANS = [
  ["md:col-span-6 lg:col-span-7", "md:col-span-6 lg:col-span-5"],
  ["md:col-span-6 lg:col-span-4", "md:col-span-6 lg:col-span-8"],
] as const;
const ROW_HEIGHTS = ["lg:min-h-[260px]", "lg:min-h-[220px]"] as const;
const TONES = ["bg-panel", "bg-panel-high", "bg-ink-soft", "bg-panel"] as const;

function layoutFor(index: number, total: number) {
  const row = Math.floor(index / 2);
  const alone = total % 2 === 1 && index === total - 1;
  return {
    span: alone ? "md:col-span-12" : ROW_SPANS[row % 2][index % 2],
    height: ROW_HEIGHTS[row % 2],
    tone: TONES[index % TONES.length],
  };
}

interface ProjectsExplorerProps {
  projects: Project[];
  categories: readonly string[];
  /** Judul section, dirender di server dan disejajarkan dengan filter. */
  heading: ReactNode;
}

export default function ProjectsExplorer({ projects, categories, heading }: ProjectsExplorerProps) {
  const [filter, setFilter] = useState<string>(ALL);
  // Animasi masuk hanya diputar setelah filter diganti, bukan saat halaman dimuat.
  const [animate, setAnimate] = useState(false);

  const visible = filter === ALL ? projects : projects.filter((project) => project.category === filter);

  const choose = (next: string) => {
    if (next === filter) return;
    setFilter(next);
    setAnimate(true);
  };

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        {heading}
        <div role="group" aria-label="Filter kategori proyek" className="flex flex-wrap gap-x-2 gap-y-3">
          {[ALL, ...categories].map((category) => {
            const active = category === filter;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => choose(category)}
                className={cn(
                  // before: memperluas area sentuh menjadi 44 px tanpa mengubah tampilan chip.
                  "relative h-8 rounded-full border px-3.5 text-xs font-semibold transition-colors duration-200 before:absolute before:-inset-y-[7px] before:inset-x-0",
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-line-strong text-lilac hover:border-lilac hover:text-mist",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status">
        {filter === ALL
          ? `Menampilkan semua ${visible.length} proyek.`
          : `Menampilkan ${visible.length} proyek kategori ${filter}.`}
      </p>

      {visible.length > 0 ? (
        <ul key={filter} className="mt-8 grid gap-4 md:grid-cols-12 md:gap-5">
          {visible.map((project, index) => {
            const layout = layoutFor(index, visible.length);
            return (
              <li
                key={project.id}
                style={animate ? { animationDelay: `${index * 60}ms` } : undefined}
                className={cn(
                  "flex flex-col justify-between rounded-lg border border-line p-5 sm:p-6 lg:p-8",
                  layout.span,
                  layout.height,
                  layout.tone,
                  animate && "animate-card-in",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11px] font-semibold uppercase leading-normal tracking-[0.14em] text-lilac">
                    {project.category} · {project.location}
                  </p>
                  {project.metric ? (
                    <p className="shrink-0 text-xs font-semibold leading-normal text-gold tabular-nums">
                      {project.metric}
                    </p>
                  ) : null}
                </div>
                <div className="mt-8 lg:mt-12">
                  <h3 className="font-serif text-lg font-semibold leading-snug text-mist sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[560px] text-[13.5px] leading-[1.6] text-lilac">{project.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-8 rounded-lg border border-dashed border-line-strong px-6 py-10 text-sm text-lilac">
          Belum ada proyek pada kategori {filter}.
        </p>
      )}
    </>
  );
}
