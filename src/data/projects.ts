/**
 * Sumber data portofolio proyek (data ilustrasi).
 *
 * Untuk pindah ke database: ganti isi `getProjects()` dengan query (mis. Drizzle
 * lewat `@/db`). Komponen `Projects` hanya bergantung pada fungsi ini, tipe
 * `Project`, dan daftar `PROJECT_CATEGORIES`.
 */

export const PROJECT_CATEGORIES = ["Migas", "Terbarukan", "Infrastruktur", "Logistik"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  id: string;
  category: ProjectCategory;
  location: string;
  title: string;
  description: string;
  /** Angka kunci proyek, mis. "45 MWp". `null` bila tidak ada. */
  metric: string | null;
}

const projects: Project[] = [
  {
    id: "plts-klalin",
    category: "Terbarukan",
    location: "Sorong Selatan",
    title: "PLTS Utilitas Klalin & Penyimpanan Baterai",
    description:
      "Pembangkit surya skala utilitas pertama di Papua Barat Daya yang menstabilkan pasokan listrik kawasan industri dan pelabuhan Sorong.",
    metric: "45 MWp",
  },
  {
    id: "gas-salawati",
    category: "Migas",
    location: "Salawati",
    title: "Revitalisasi Lapangan Gas Salawati",
    description: "Peningkatan perolehan gas alam dengan sistem kompresi bertekanan rendah.",
    metric: "14.300 BOEPD",
  },
  {
    id: "pangkalan-logistik-sorong",
    category: "Logistik",
    location: "Selat Dampier",
    title: "Pangkalan Logistik Maritim Sorong",
    description: "Dermaga sandar kapal suplai lepas pantai dan fasilitas bunkering bahan bakar bersih.",
    metric: null,
  },
  {
    id: "koridor-pipa-lng",
    category: "Infrastruktur",
    location: "Teluk Bintuni — Sorong",
    title: "Koridor Pipa Transmisi & Terminal Mini LNG",
    description:
      "Jaringan transmisi gas terpadu yang memasok pembangkit listrik wilayah serta unit pencairan LNG modular untuk distribusi antarpulau.",
    metric: "118 km",
  },
  {
    id: "sumur-klamono",
    category: "Migas",
    location: "Klamono",
    title: "Optimalisasi Sumur Matang Klamono",
    description:
      "Kerja ulang sumur dan injeksi air terukur untuk menahan laju penurunan produksi di lapangan minyak darat yang telah beroperasi puluhan tahun.",
    metric: "2.150 BOPD",
  },
  {
    id: "mikrogrid-raja-ampat",
    category: "Terbarukan",
    location: "Raja Ampat",
    title: "Mikrogrid Surya Hibrida Raja Ampat",
    description:
      "Rangkaian pembangkit surya dan baterai yang mengurangi ketergantungan pulau-pulau berpenduduk pada pembangkit diesel.",
    metric: "15 MWp",
  },
  {
    id: "gardu-induk-kek-sorong",
    category: "Infrastruktur",
    location: "KEK Sorong",
    title: "Gardu Induk & Jaringan Distribusi KEK Sorong",
    description:
      "Gardu induk dan jaringan distribusi yang menyalurkan listrik dari PLTS Klalin dan pembangkit gas ke penyewa kawasan ekonomi khusus.",
    metric: "150 kV",
  },
  {
    id: "armada-lng-antarpulau",
    category: "Logistik",
    location: "Sorong — Maluku",
    title: "Armada Distribusi LNG Antarpulau",
    description:
      "Kapal pengangkut LNG skala kecil dan tangki ISO yang menyalurkan gas dari Terminal Sorong ke pembangkit di Kepulauan Maluku.",
    metric: "4 kapal",
  },
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}
