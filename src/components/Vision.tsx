import { Section, SectionHeading } from "@/components/parts/Section";
import { companyValues, missions, vision } from "@/data/about";

export default function Vision() {
  return (
    <Section
      id="visi"
      tone="soft"
      className="grid gap-12 lg:grid-cols-[minmax(0,0.66fr)_minmax(0,1fr)] lg:gap-[60px]"
    >
      <SectionHeading sectionId="visi" eyebrow="Visi Kami" title={vision} />

      <div>
        <h3 className="eyebrow">Misi Perusahaan</h3>
        <ol className="mt-4 border-t border-line">
          {missions.map((mission, index) => (
            <li key={mission} className="flex gap-5 border-b border-line py-5">
              <span
                aria-hidden="true"
                className="mt-[5px] w-5 shrink-0 text-[11px] font-semibold leading-none tracking-[0.12em] text-lilac/75 tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[15px] leading-[1.6] text-mist">{mission}</p>
            </li>
          ))}
        </ol>

        <h3 className="eyebrow mt-10">Nilai Perusahaan</h3>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
          {companyValues.map((value) => (
            <div key={value.name} className="border-t border-line pt-4">
              <dt className="text-sm font-semibold text-mist">{value.name}</dt>
              <dd className="mt-1 text-[13px] leading-[1.5] text-lilac">{value.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
