import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { container } from "@/lib/ui";

type Tone = "ink" | "soft" | "panel";

const toneClass: Record<Tone, string> = {
  ink: "bg-ink",
  soft: "bg-ink-soft",
  panel: "bg-panel",
};

interface SectionProps {
  /** Dipakai sebagai anchor (#id). Judul section harus memakai id `${id}-judul`. */
  id: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

/** Pembungkus section: garis pemisah atas, warna latar, lebar konten, dan jarak vertikal seragam. */
export function Section({ id, tone = "ink", className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className={cn("border-t border-line", toneClass[tone])}>
      <div className={cn(container, "py-14 md:py-20 lg:py-22", className)}>{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  /** Id section tempat judul ini berada. */
  sectionId: string;
  eyebrow: string;
  /** Teks judul; boleh memuat <br> untuk penggalan baris yang mengikuti desain. */
  title: ReactNode;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({ sectionId, eyebrow, title, className, titleClassName }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${sectionId}-judul`} className={cn("display-md mt-4 text-mist", titleClassName)}>
        {title}
      </h2>
    </div>
  );
}
