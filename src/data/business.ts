export interface BusinessLine {
  id: string;
  title: string;
  description: string;
  factLabel: string;
  factValue: string;
}

export const businessLines: BusinessLine[] = [
  {
    id: "hulu-migas",
    title: "Hulu Migas",
    description:
      "Eksplorasi, pengembangan, dan produksi minyak mentah serta gas alam di blok-blok darat dan lepas pantai Cekungan Kepala Burung, Papua Barat Daya. Fokus kami adalah optimalisasi sumur matang dan efisiensi pemulihan lapangan secara aman.",
    factLabel: "Wilayah Kerja Utama",
    factValue: "Salawati, Klamono & Blok Kasuari",
  },
  {
    id: "energi-terbarukan",
    title: "Energi Terbarukan",
    description:
      "Pengembangan dan pengoperasian pembangkit listrik tenaga surya skala utilitas, sistem penyimpanan baterai, serta mikrogrid hibrida bagi kawasan industri dan pulau-pulau kecil. Kapasitas surya terpasang saat ini mencapai 85 MWp.",
    factLabel: "Aset Utama",
    factValue: "PLTS Klalin & Mikrogrid Raja Ampat",
  },
  {
    id: "jasa-infrastruktur-energi",
    title: "Jasa dan Infrastruktur Energi",
    description:
      "Rekayasa, pengadaan, dan konstruksi fasilitas energi, jaringan pipa transmisi gas, serta pengoperasian terminal mini LNG yang memasok pembangkit listrik wilayah dan kawasan industri.",
    factLabel: "Aset Utama",
    factValue: "Koridor Pipa Teluk Bintuni – Sorong & Terminal Mini LNG",
  },
  {
    id: "logistik-distribusi-energi",
    title: "Logistik dan Distribusi Energi",
    description:
      "Pangkalan logistik maritim, layanan kapal suplai lepas pantai, serta distribusi bahan bakar dan LNG antarpulau yang menjaga pasokan energi wilayah kepulauan tetap lancar.",
    factLabel: "Simpul Utama",
    factValue: "Pangkalan Selat Dampier, Sorong",
  },
];
