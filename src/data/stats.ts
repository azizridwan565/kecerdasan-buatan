export interface Stat {
  id: string;
  value: number;
  /** Satuan yang ditulis setelah angka, mis. "tahun" atau "MWp". */
  unit?: string;
  label: string;
}

export const stats: Stat[] = [
  { id: "rekam-jejak", value: 26, unit: "tahun", label: "Rekam jejak operasi energi sejak 1998" },
  { id: "pekerja", value: 1240, label: "Pekerja tetap & spesialis lapangan" },
  { id: "proyek-aktif", value: 18, label: "Proyek aktif di kawasan timur" },
  { id: "kapasitas-surya", value: 85, unit: "MWp", label: "Kapasitas pembangkit surya terpasang" },
];
