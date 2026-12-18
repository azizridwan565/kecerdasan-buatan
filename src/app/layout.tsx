import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

/*
 * Berkas font berasal dari paket @fontsource-variable (ikut terpasang lewat
 * `npm install`), sehingga build tidak perlu mengunduh apa pun dari Google Fonts.
 */
const fraunces = localFont({
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const hankenGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
});

const title = "PT. Sorong Energi Tbk. (IDX: SRGE) — Energi terintegrasi dari Papua Barat Daya";
const description =
  "Profil perusahaan PT. Sorong Energi Tbk.: hulu migas, energi terbarukan, infrastruktur, dan logistik energi dari Sorong untuk ketahanan pasokan kawasan timur Indonesia.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "PT. Sorong Energi Tbk.",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "id_ID",
    siteName: "PT. Sorong Energi Tbk.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0612",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${fraunces.variable} ${hankenGrotesk.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
