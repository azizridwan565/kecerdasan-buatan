import { Section, SectionHeading } from "@/components/parts/Section";
import { initialsOf, leaders } from "@/data/management";

export default function Management() {
  return (
    <Section id="manajemen">
      <SectionHeading
        sectionId="manajemen"
        eyebrow="Dewan Komisaris & Direksi"
        title="Kepemimpinan yang berdisiplin."
      />

      <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
        {leaders.map((leader) => (
          <li key={leader.name} className="flex gap-4 border-t border-line py-4 sm:py-6">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-panel-high font-serif text-[13px] font-semibold text-lilac"
            >
              {initialsOf(leader.name)}
            </span>
            <div className="min-w-0">
              <h3 className="text-[15px] font-semibold leading-snug text-mist">{leader.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-lilac/85">{leader.role}</p>
              {/* Mengikuti desain ponsel: profil singkat hanya tampil di layar yang lebih lebar. */}
              <p className="mt-2 hidden text-[13.5px] leading-[1.6] text-lilac sm:block">{leader.bio}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
