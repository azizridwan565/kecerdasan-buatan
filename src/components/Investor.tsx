import { Download } from "@/components/parts/Icons";
import { Section, SectionHeading } from "@/components/parts/Section";
import { company, telHref } from "@/data/company";
import { financialNote, financialRows, financialYears, investorDocuments } from "@/data/investor";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const latestYear = financialYears.length - 1;

export default function Investor() {
  const { investorRelations } = company;

  return (
    <Section id="investor">
      <SectionHeading
        sectionId="investor"
        eyebrow={`Hubungan Investor · ${company.listing}`}
        title={"Ikhtisar Keuangan\u00A0& Keterbukaan Informasi."}
      />

      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,648fr)_minmax(0,452fr)] lg:gap-9">
        <div>
          <div className="overflow-hidden rounded-lg border border-line bg-panel">
            <table className="w-full border-collapse text-left text-[13px]">
              <caption className="sr-only">Ikhtisar keuangan tiga tahun terakhir, dalam miliar rupiah</caption>
              <thead>
                <tr className="border-b border-line bg-panel-high/70 text-xs text-lilac">
                  <th scope="col" className="py-3.5 pl-4 pr-2 font-semibold sm:pl-6">
                    Indikator <span className="font-normal">(Rp Miliar)</span>
                  </th>
                  {financialYears.map((year, index) => (
                    <th
                      key={year}
                      scope="col"
                      className={cn(
                        "py-3.5 pl-2 text-right font-semibold tabular-nums",
                        index === latestYear ? "pr-4 text-gold sm:pr-6" : "pr-2 sm:pr-5",
                      )}
                    >
                      {year}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {financialRows.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="py-4 pl-4 pr-2 font-semibold leading-snug text-mist sm:pl-6">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        key={financialYears[index]}
                        className={cn(
                          "py-4 pl-2 text-right tabular-nums",
                          index === latestYear ? "pr-4 font-semibold text-gold sm:pr-6" : "pr-2 text-lilac sm:pr-5",
                        )}
                      >
                        {formatNumber(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-[1.6] text-lilac/85">{financialNote}</p>
        </div>

        <div className="space-y-5">
          <div className="rounded-lg border border-line bg-panel px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
            <h3 className="text-[15px] font-semibold text-mist">Dokumen Investor</h3>
            <ul className="mt-2 divide-y divide-line">
              {investorDocuments.map((document) => (
                <li key={document.id}>
                  <a
                    href={document.file}
                    download
                    className="group flex items-center justify-between gap-4 rounded-sm py-3.5"
                  >
                    <span>
                      <span className="sr-only">Unduh </span>
                      <span className="block text-[13.5px] font-semibold leading-snug text-mist">
                        {document.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-lilac/85">
                        {document.format} · {document.size}
                      </span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-transparent text-lilac transition-colors duration-200 group-hover:border-line-strong group-hover:text-mist">
                      <Download className="size-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-ink-soft p-5 sm:p-6">
            <h3 className="eyebrow">Kontak Hubungan Investor</h3>
            <p className="mt-2.5 text-sm font-semibold text-mist">{investorRelations.unit}</p>
            <p className="mt-1 text-[13px] leading-[1.7] text-lilac">
              <a
                href={`mailto:${investorRelations.email}`}
                className="underline decoration-transparent [overflow-wrap:anywhere] underline-offset-4 transition-colors duration-200 hover:text-mist hover:decoration-line-strong"
              >
                {investorRelations.email}
              </a>{" "}
              <span aria-hidden="true">·</span>{" "}
              <a
                href={telHref(investorRelations.phone)}
                className="whitespace-nowrap underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-mist hover:decoration-line-strong"
              >
                {investorRelations.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
