/**
 * Sumber data berita & siaran pers (data ilustrasi).
 *
 * Untuk pindah ke database: ganti isi `getNews()` dengan query (mis. Drizzle
 * lewat `@/db`). Komponen `News` hanya bergantung pada fungsi ini dan tipe
 * `NewsItem`; urutan dan pemilihan sorotan diatur di komponen.
 */

export interface NewsItem {
  id: string;
  /** Tanggal terbit dalam format ISO: yyyy-mm-dd. */
  date: string;
  category: string;
  title: string;
  summary: string;
  /** Tandai satu berita sebagai sorotan utama. Bila tidak ada, berita terbaru yang dipakai. */
  featured?: boolean;
}

const news: NewsItem[] = [
  {
    id: "plts-klalin-tahap-2",
    date: "2024-11-14",
    category: "Operasi",
    featured: true,
    title: "PT. Sorong Energi Tbk. Resmikan Operasi Komersial PLTS Klalin Tahap II Berkapasitas 25 MWp",
    summary:
      "Tambahan kapasitas 25 MWp melengkapi total bauran energi surya perseroan menjadi 85 MWp, memperkuat keandalan jaringan kelistrikan kawasan industri Sorong sekaligus menekan konsumsi bahan bakar diesel pembangkit puncak.",
  },
  {
    id: "kinerja-kuartal-3-2024",
    date: "2024-10-28",
    category: "Kinerja",
    title: "Pendapatan Kuartal III 2024 Tumbuh 11,8% Didorong Segmen Infrastruktur Gas",
    summary:
      "Pendapatan kuartal III 2024 naik 11,8% secara tahunan, ditopang kontribusi koridor pipa transmisi dan terminal mini LNG yang mulai beroperasi penuh.",
  },
  {
    id: "terminal-mini-lng-sorong",
    date: "2024-09-09",
    category: "Logistik",
    title: "Pengoperasian Terminal Mini LNG Sorong untuk Pasokan Kepulauan Maluku",
    summary:
      "Terminal mini LNG Sorong mulai menyalurkan gas ke pembangkit listrik di Kepulauan Maluku melalui kapal pengangkut LNG skala kecil.",
  },
  {
    id: "beasiswa-teknik-energi",
    date: "2024-07-18",
    category: "Sosial",
    title: "Program Beasiswa Teknik Energi bagi 120 Putra-Putri Papua Barat Daya",
    summary:
      "Beasiswa penuh bidang teknik energi diberikan kepada 120 pelajar asal Papua Barat Daya bekerja sama dengan perguruan tinggi dan politeknik mitra.",
  },
];

export async function getNews(): Promise<NewsItem[]> {
  return news;
}
