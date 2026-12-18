import StatsCounter from "@/components/parts/StatsCounter";
import { stats } from "@/data/stats";
import { container } from "@/lib/ui";

export default function Stats() {
  return (
    <section id="kinerja" aria-labelledby="kinerja-judul" className="border-t border-line bg-panel">
      <div className={`${container} py-12 md:py-16 lg:py-22`}>
        <h2 id="kinerja-judul" className="eyebrow">
          Kinerja Operasional
        </h2>
        <StatsCounter stats={stats} />
      </div>
    </section>
  );
}
