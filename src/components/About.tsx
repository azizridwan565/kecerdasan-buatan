import { Section, SectionHeading } from "@/components/parts/Section";
import { companyFacts } from "@/data/about";
import { cn } from "@/lib/cn";

export default function About() {
  return (
    <Section id="tentang" tone="soft" className="grid gap-10 lg:grid-cols-2 lg:gap-10">
      <div>
        <SectionHeading
          sectionId="tentang"
          eyebrow="Tentang Perusahaan"
          title="Berakar di Papua Barat Daya, tumbuh bersama kebutuhan energi nasional."
          titleClassName="max-w-[460px]"
        />
        <div className="mt-6 space-y-4 text-[15px] leading-[1.65] text-lilac">
          <p>
            Didirikan di Kota Sorong pada tahun 1998, PT. Sorong Energi Tbk. memulai kiprahnya sebagai penyedia jasa
            logistik dan fasilitas pendukung operasi migas di kawasan Kepala Burung Papua. Seiring pertumbuhan
            infrastruktur energi nasional, perseroan memperluas portofolio ke sektor hulu migas, pembangkitan energi
            terbarukan, serta jaringan distribusi terpadu.
          </p>
          <p>
            Pada tahun 2012, perseroan resmi mencatatkan sahamnya di Bursa Efek Indonesia dengan kode emiten{" "}
            <strong className="font-semibold text-mist">SRGE</strong>, memperkuat tata kelola perusahaan terbuka yang
            akuntabel bagi pemegang saham dan masyarakat daerah.
          </p>
        </div>
      </div>

      {/* Ponsel: baris label–nilai. Layar lebih lebar: kisi 2×2 lengkap dengan keterangan. */}
      <dl className="grid gap-px self-start overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {companyFacts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-baseline justify-between gap-4 bg-panel px-5 py-4 sm:block sm:p-6 lg:min-h-[156px]"
          >
            <dt className="shrink-0 text-xs text-lilac">{fact.label}</dt>
            <dd
              className={cn(
                "text-right font-serif text-base font-semibold leading-snug sm:mt-2 sm:text-left sm:text-[22px] sm:leading-tight",
                fact.numeric ? "text-gold" : "text-mist",
              )}
            >
              {fact.value}
            </dd>
            <dd className="mt-2 hidden text-[13px] leading-[1.55] text-lilac sm:block">{fact.note}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
