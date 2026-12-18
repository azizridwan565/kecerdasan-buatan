import { ArrowRight } from "@/components/parts/Icons";
import PrefillContactLink from "@/components/parts/PrefillContactLink";
import { Section, SectionHeading } from "@/components/parts/Section";
import { getNews } from "@/data/news";
import { formatDate } from "@/lib/format";

const SIDE_LIST_LENGTH = 3;

export default async function News() {
  const items = await getNews();
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((item) => item.featured) ?? sorted[0];
  const others = sorted.filter((item) => item !== featured).slice(0, SIDE_LIST_LENGTH);

  return (
    <Section id="berita" tone="soft">
      <SectionHeading sectionId="berita" eyebrow="Berita & Siaran Pers" title="Kabar terbaru dari perseroan." />

      {featured ? (
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,648fr)_minmax(0,452fr)] lg:gap-9">
          <article className="flex flex-col items-start rounded-lg border border-line bg-panel p-6 lg:p-8">
            <p className="text-xs font-medium text-lilac">
              <time dateTime={featured.date}>{formatDate(featured.date)}</time> · Sorotan Utama
            </p>
            <h3 className="mt-4 max-w-[420px] font-serif text-xl font-semibold leading-[1.3] text-mist sm:text-[22px] lg:text-2xl">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-[560px] text-[14.5px] leading-[1.65] text-lilac">{featured.summary}</p>
            <PrefillContactLink
              topic="Media & Siaran Pers"
              message={`Mohon kirimkan siaran pers lengkap: "${featured.title}".`}
              className="group mt-8 inline-flex items-center gap-2 py-1 text-[13px] font-semibold text-mist"
            >
              <span className="underline decoration-line-strong underline-offset-[5px] transition-colors duration-200 group-hover:decoration-lilac">
                Minta siaran pers lengkap
              </span>
              <ArrowRight className="size-4 text-lilac transition-transform duration-300 ease-soft group-hover:translate-x-1" />
            </PrefillContactLink>
          </article>

          <ul>
            {others.map((item) => (
              <li key={item.id} className="border-t border-line py-5 last:pb-0">
                <article>
                  <p className="text-xs font-medium text-lilac">
                    <time dateTime={item.date}>{formatDate(item.date)}</time> · {item.category}
                  </p>
                  <h3 className="mt-2 text-[15px] font-semibold leading-[1.45] text-mist">{item.title}</h3>
                </article>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-8 rounded-lg border border-dashed border-line-strong px-6 py-10 text-sm text-lilac">
          Belum ada kabar terbaru.
        </p>
      )}
    </Section>
  );
}
