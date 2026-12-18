/** Identitas perseroan dan tautan navigasi. Seluruh isi adalah data ilustrasi. */

export const company = {
  name: "PT. Sorong Energi Tbk.",
  ticker: "SRGE",
  listing: "IDX: SRGE",
  region: "Papua Barat Daya",
  coordinates: "0°52'S 131°15'E · Selat Dampier, Sorong",
  office: {
    label: "Kantor Pusat Sorong",
    addressLines: [
      "Gedung Sorong Energi, Jl. Jend. Sudirman No. 48",
      "Klaligi, Kec. Sorong Manoi, Kota Sorong",
      "Papua Barat Daya 98414, Indonesia",
    ],
    phone: "+62 951 324 800",
    email: "sekretariat@sorongenergi.co.id",
  },
  investorRelations: {
    unit: "Sekretaris Perusahaan & IR",
    email: "investor@sorongenergi.co.id",
    phone: "+62 951 324 890",
  },
} as const;

export interface NavLink {
  href: string;
  label: string;
}

export const primaryNav: NavLink[] = [
  { href: "#tentang", label: "Tentang" },
  { href: "#bisnis", label: "Bisnis" },
  { href: "#proyek", label: "Proyek" },
  { href: "#sejarah", label: "Sejarah" },
  { href: "#investor", label: "Investor" },
];

export const contactNav: NavLink = { href: "#kontak", label: "Kontak" };

export const footerNav: NavLink[] = [
  { href: "#tentang", label: "Tentang" },
  { href: "#bisnis", label: "Bisnis" },
  { href: "#proyek", label: "Proyek" },
  { href: "#investor", label: "Investor" },
  { href: "#kontak", label: "Kontak" },
];

/** "+62 951 324 800" → "tel:+62951324800" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
