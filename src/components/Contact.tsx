import ContactForm from "@/components/parts/ContactForm";
import { Section, SectionHeading } from "@/components/parts/Section";
import { company, telHref } from "@/data/company";

const linkClass =
  "underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-mist hover:decoration-line-strong";

export default function Contact() {
  const { office } = company;

  return (
    <Section
      id="kontak"
      tone="soft"
      className="grid gap-10 lg:grid-cols-[minmax(0,452fr)_minmax(0,648fr)] lg:grid-rows-[auto_1fr] lg:gap-x-9 lg:gap-y-12"
    >
      <div>
        <SectionHeading
          sectionId="kontak"
          eyebrow="Hubungi Kami"
          title={
            <>
              Korespondensi resmi{"\u00A0"}& <br className="hidden lg:block" />
              kemitraan.
            </>
          }
        />
        <p className="mt-4 max-w-[440px] text-[15px] leading-[1.65] text-lilac">
          Sampaikan pertanyaan terkait operasional, pengadaan mitra, maupun keterbukaan informasi investor melalui
          formulir berikut.
        </p>
      </div>

      {/* Urutan DOM mengikuti desain ponsel (judul → formulir → alamat); di desktop formulir pindah ke kolom kanan. */}
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <ContactForm fallbackEmail={office.email} />
      </div>

      <address className="not-italic lg:col-start-1 lg:row-start-2 lg:self-start">
        <p className="text-xs font-semibold text-lilac">{office.label}</p>
        <p className="mt-2 text-sm font-semibold leading-[1.7] text-mist">
          {office.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-3 flex flex-col text-[13px] leading-[1.8] text-lilac sm:flex-row sm:flex-wrap sm:gap-x-2">
          <span>
            Telepon:{" "}
            <a href={telHref(office.phone)} className={`whitespace-nowrap ${linkClass}`}>
              {office.phone}
            </a>
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>
            Surel:{" "}
            <a href={`mailto:${office.email}`} className={`[overflow-wrap:anywhere] ${linkClass}`}>
              {office.email}
            </a>
          </span>
        </p>
      </address>
    </Section>
  );
}
