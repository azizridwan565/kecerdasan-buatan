export interface Milestone {
  year: number;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: 1998,
    title: "Pendirian di Sorong",
    description:
      "Didirikan sebagai penyedia jasa logistik dan fasilitas pendukung operasi minyak dan gas di Sorong.",
  },
  {
    year: 2006,
    title: "Ekspansi ke Hulu Migas",
    description: "Memperoleh hak partisipasi pertama pada lapangan migas di Cekungan Kepala Burung Papua.",
  },
  {
    year: 2012,
    title: "Penawaran Umum Perdana (IDX: SRGE)",
    description:
      "Resmi melantai di Bursa Efek Indonesia untuk memperluas kapasitas infrastruktur energi nasional.",
  },
  {
    year: 2019,
    title: "Peluncuran Unit Energi Terbarukan",
    description:
      "Memulai konstruksi pembangkit surya hibrida dan sistem mikrogrid bagi wilayah kepulauan timur.",
  },
  {
    year: 2024,
    title: "Operasi Terpadu 85 MWp & Terminal LNG",
    description:
      "Merampungkan fase utama PLTS Klalin serta mengoperasikan terminal LNG modular di Sorong.",
  },
];
