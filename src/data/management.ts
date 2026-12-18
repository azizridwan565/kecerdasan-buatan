export interface Leader {
  name: string;
  role: string;
  bio: string;
}

/** Nama dan profil adalah data ilustrasi. */
export const leaders: Leader[] = [
  {
    name: "Hendra Wijaya",
    role: "Direktur Utama",
    bio: "24 tahun memimpin operasi energi hulu dan pengembangan korporasi di Indonesia Timur.",
  },
  {
    name: "Siti Rahmawati",
    role: "Direktur Keuangan",
    bio: "Mengelola struktur permodalan, pelaporan pasar modal, dan hubungan investor SRGE.",
  },
  {
    name: "Arif Kurniawan",
    role: "Direktur Operasi",
    bio: "Bertanggung jawab atas keandalan produksi migas, keselamatan kerja, dan proyek EPC.",
  },
  {
    name: "Yohanis Nussy",
    role: "Direktur Transisi Energi",
    bio: "Memimpin ekspansi portofolio pembangkit surya utilitas dan program kemitraan Papua Barat Daya.",
  },
  {
    name: "Dewi Marpaung",
    role: "Komisaris Utama",
    bio: "Mengawasi arah strategis jangka panjang dan penerapan prinsip tata kelola perusahaan.",
  },
  {
    name: "Bambang Prasetyo",
    role: "Komisaris Independen",
    bio: "Ketua Komite Audit dengan pengalaman 30 tahun di regulasi energi dan perbankan korporasi.",
  },
];

/** "Hendra Wijaya" → "HW" */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
