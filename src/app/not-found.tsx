import type { Metadata } from "next";
import Link from "next/link";
import LogoMark from "@/components/parts/LogoMark";
import { company } from "@/data/company";
import { btnPrimary, container } from "@/lib/ui";

export const metadata: Metadata = {
  title: `Halaman tidak ditemukan — ${company.name}`,
};

export default function NotFound() {
  return (
    <main className={`${container} flex min-h-dvh flex-col justify-center py-20`}>
      <Link href="/" className="flex items-center gap-3 self-start rounded-md">
        <LogoMark />
        <span className="font-serif text-[15px] font-semibold text-mist">{company.name}</span>
      </Link>

      <p className="eyebrow mt-16">Galat 404</p>
      <h1 className="display-xl mt-5 max-w-[680px] text-mist">Halaman yang Anda cari tidak ditemukan.</h1>
      <p className="mt-6 max-w-[520px] text-base leading-[1.65] text-lilac">
        Alamatnya mungkin salah ketik atau halamannya sudah dipindahkan. Kembali ke beranda untuk melanjutkan.
      </p>
      <div className="mt-8">
        <Link href="/" className={btnPrimary}>
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
