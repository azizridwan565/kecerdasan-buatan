"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/data/stats";
import { formatNumber } from "@/lib/format";
import { usePrefersReducedMotion } from "@/lib/hooks";

const DURATION_MS = 1600;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

interface StatsCounterProps {
  stats: Stat[];
}

function withUnit(value: number, unit?: string): string {
  return unit ? `${formatNumber(value)} ${unit}` : formatNumber(value);
}

/**
 * Angka berjalan dari 0 ke nilai akhir ketika bagian ini terlihat di layar.
 * HTML dari server sudah memuat nilai akhir, sehingga tanpa JavaScript — atau
 * saat pengguna meminta gerak dikurangi — angka langsung tampil utuh.
 */
export default function StatsCounter({ stats }: StatsCounterProps) {
  const listRef = useRef<HTMLDListElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const node = listRef.current;
    if (!node || reducedMotion || !("IntersectionObserver" in window)) return;

    let frame = 0;
    let started = false;
    let firstCheck = true;

    const run = () => {
      started = true;
      const begin = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - begin) / DURATION_MS);
        setProgress(easeOutCubic(elapsed));
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      setProgress(0);
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || started) return;
        const rootHeight = entry.rootBounds?.height ?? window.innerHeight;
        const visibleEnough =
          entry.intersectionRatio >= 0.35 || entry.intersectionRect.height >= rootHeight * 0.6;

        if (visibleEnough) {
          observer.disconnect();
          run();
        } else if (firstCheck) {
          // Belum terlihat: siapkan angka di 0 selagi masih di luar layar.
          setProgress(0);
        }
        firstCheck = false;
      },
      { threshold: [0, 0.35, 0.6] },
    );

    observer.observe(node);

    // Saat halaman dicetak, tampilkan nilai akhir walau bagian ini belum pernah terlihat.
    const showFinal = () => {
      started = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      setProgress(1);
    };
    window.addEventListener("beforeprint", showFinal);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("beforeprint", showFinal);
    };
  }, [reducedMotion]);

  const shown = reducedMotion ? 1 : progress;

  return (
    <dl ref={listRef} className="mt-5 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:mt-6 lg:gap-x-8">
      {stats.map((stat) => (
        <div key={stat.id} className="flex flex-col-reverse justify-end gap-2.5">
          <dt className="max-w-[250px] text-[13px] leading-[1.5] text-lilac">{stat.label}</dt>
          <dd className="stat-xl text-gold">
            <span aria-hidden="true">{withUnit(Math.round(stat.value * shown), stat.unit)}</span>
            <span className="sr-only">{withUnit(stat.value, stat.unit)}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
