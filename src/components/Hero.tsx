import HeroArt from "@/components/parts/HeroArt";
import { btnOutline, btnPrimary, container } from "@/lib/ui";

export default function Hero() {
  return (
    <section id="beranda" aria-labelledby="beranda-judul" className="bg-ink">
      <div
        className={`${container} grid items-center gap-10 pb-14 pt-10 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,456px)] lg:gap-12 lg:py-22`}
      >
        <div>
          <p className="eyebrow">
            Sorong · Papua Barat Daya · <span className="sm:hidden">BEI: SRGE</span>
            <span className="hidden sm:inline">Terdaftar di BEI sejak 2012</span>
          </p>
          <h1 id="beranda-judul" className="display-xl mt-5 text-mist">
            Dari Sorong, kami <br className="hidden lg:block" />
            menyalakan Indonesia.
          </h1>
          <p className="mt-6 max-w-[640px] text-base leading-[1.65] text-lilac md:text-lg md:leading-[1.6]">
            Perusahaan energi terintegrasi yang mengelola sumber daya hulu migas, pembangkit surya utilitas, serta
            infrastruktur logistik energi untuk mendukung ketahanan pasokan kawasan timur hingga seluruh Nusantara.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#bisnis" className={btnPrimary}>
              Lihat bisnis kami
            </a>
            <a href="#kontak" className={btnOutline}>
              Hubungi kami
            </a>
          </div>
        </div>

        <HeroArt />
      </div>
    </section>
  );
}
