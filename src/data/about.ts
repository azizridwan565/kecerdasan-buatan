export interface CompanyFact {
  label: string;
  value: string;
  note: string;
  /** Nilai berupa angka/tahun ditampilkan dengan warna emas. */
  numeric: boolean;
}

export const companyFacts: CompanyFact[] = [
  {
    label: "Tahun Berdiri",
    value: "1998",
    note: "Berawal dari operasi pendukung di Sorong",
    numeric: true,
  },
  {
    label: "Pencatatan Bursa",
    value: "2012 · SRGE",
    note: "Tercatat di Papan Utama Bursa Efek Indonesia",
    numeric: true,
  },
  {
    label: "Kantor Pusat",
    value: "Sorong, Papua Barat Daya",
    note: "Simpul maritim strategis Indonesia Timur",
    numeric: false,
  },
  {
    label: "Fokus Portofolio",
    value: "4 Lini Terintegrasi",
    note: "Migas, Terbarukan, Infrastruktur, dan Logistik",
    numeric: false,
  },
];

export const vision =
  "Menjadi penggerak ketahanan energi kawasan timur Indonesia yang andal, transparan, dan berjangka panjang.";

export const missions: string[] = [
  "Mengelola aset hulu migas dan pembangkitan energi terbarukan dengan standar keselamatan kerja tertinggi.",
  "Membangun rantai logistik dan infrastruktur energi yang menghubungkan wilayah kepulauan secara efisien.",
  "Memberdayakan talenta lokal Papua Barat Daya dan menjaga nilai berkelanjutan bagi pemegang saham.",
];

export interface CompanyValue {
  name: string;
  description: string;
}

export const companyValues: CompanyValue[] = [
  { name: "Integritas", description: "Kepatuhan tata kelola terbuka" },
  { name: "Ketangguhan", description: "Andal di medan maritim" },
  { name: "Keberlanjutan", description: "Transisi energi bertahap" },
  { name: "Kolaborasi", description: "Tumbuh bersama daerah" },
];
