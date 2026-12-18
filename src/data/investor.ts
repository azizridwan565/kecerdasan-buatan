/** Ikhtisar keuangan dan dokumen investor (data ilustrasi). */

export const financialYears = ["2022", "2023", "2024*"] as const;

export interface FinancialRow {
  label: string;
  /** Nilai dalam miliar rupiah, berurutan sesuai `financialYears`. */
  values: [number, number, number];
}

export const financialRows: FinancialRow[] = [
  { label: "Pendapatan Usaha", values: [4120, 4685, 5240] },
  { label: "EBITDA", values: [1180, 1390, 1615] },
  { label: "Laba Bersih Tahun Berjalan", values: [465, 548, 642] },
  { label: "Total Aset", values: [7840, 8410, 9125] },
];

export const financialNote =
  "*Proyeksi disetahunkan berdasarkan laporan keuangan kuartal III 2024 tidak diaudit.";

export interface InvestorDocument {
  id: string;
  title: string;
  /** Lokasi berkas di dalam folder `public`. */
  file: string;
  format: string;
  /** Ukuran berkas yang ditampilkan. Sesuaikan saat berkas diganti. */
  size: string;
}

/*
 * Berkas di `public/dokumen` saat ini adalah PDF CONTOH satu halaman, bukan
 * laporan sungguhan. Ganti dengan dokumen resmi (nama berkas boleh sama), lalu
 * perbarui `size` di bawah.
 */
export const investorDocuments: InvestorDocument[] = [
  {
    id: "laporan-tahunan-2023",
    title: "Laporan Tahunan 2023",
    file: "/dokumen/laporan-tahunan-2023.pdf",
    format: "PDF",
    size: "1 KB",
  },
  {
    id: "laporan-keuangan-q3-2024",
    title: "Laporan Keuangan Q3 2024",
    file: "/dokumen/laporan-keuangan-q3-2024.pdf",
    format: "PDF",
    size: "1 KB",
  },
  {
    id: "materi-paparan-publik-2024",
    title: "Materi Paparan Publik 2024",
    file: "/dokumen/materi-paparan-publik-2024.pdf",
    format: "PDF",
    size: "1 KB",
  },
];
