import { Section, SectionHeading } from "@/components/parts/Section";
import { milestones } from "@/data/timeline";

export default function Timeline() {
  return (
    <Section id="sejarah" tone="soft" className="grid gap-10 lg:grid-cols-[minmax(0,391px)_minmax(0,1fr)] lg:gap-0">
      <div className="lg:sticky lg:top-28 lg:self-start lg:pr-10">
        <SectionHeading sectionId="sejarah" eyebrow="Jejak Sejarah" title="Perjalanan sejak 1998." />
        <p className="mt-4 max-w-[360px] text-[15px] leading-[1.65] text-lilac">
          Lebih dari dua dekade membangun kapabilitas energi dari kawasan timur Indonesia.
        </p>
      </div>

      <ol className="border-l border-line">
        {milestones.map((milestone) => (
          <li key={milestone.year} className="pb-10 pl-6 last:pb-0 sm:pl-8">
            <p className="font-serif text-[22px] font-semibold leading-none text-gold tabular-nums">
              <time dateTime={String(milestone.year)}>{milestone.year}</time>
            </p>
            <h3 className="mt-3 text-[15px] font-semibold leading-snug text-mist">{milestone.title}</h3>
            <p className="mt-1.5 max-w-[540px] text-sm leading-[1.6] text-lilac">{milestone.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
