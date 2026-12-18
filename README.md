# PT. Sorong Energi Tbk. — Situs Profil Perusahaan

Situs satu halaman berbasis Next.js (App Router), React, dan Tailwind CSS v4, dibuat mengikuti desain Stitch "Sorong Energi Corporate Website". Seluruh konten adalah **data ilustrasi**.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
```

Build produksi: `npm run build` lalu `npm run start`. Butuh Node.js 20.9 atau lebih baru.

Halaman utama tidak memakai database. Hanya `/api/health` (bawaan templat) yang membaca `DATABASE_URL` dari `.env`.

## Struktur folder

```
public/
  dokumen/                 PDF contoh untuk bagian Investor
src/
  app/
    layout.tsx             Font (Fraunces + Hanken Grotesk), metadata, <html lang="id">
    page.tsx               Menyusun semua section sesuai urutan desain
    not-found.tsx          Halaman 404
    globals.css            Token warna & tipografi, gulir halus, reduced motion
    icon.svg               Favicon
    api/health/route.ts    Pemeriksaan kesehatan (bawaan templat)
  components/
    Navbar.tsx  Hero.tsx  About.tsx  Vision.tsx  Business.tsx  Stats.tsx
    Projects.tsx  Timeline.tsx  Management.tsx  News.tsx  Investor.tsx
    Contact.tsx  Footer.tsx
    parts/                 Bagian pendukung
      BusinessAccordion.tsx   Akordeon lini bisnis (klien)
      StatsCounter.tsx        Angka berjalan dari 0 (klien)
      ProjectsExplorer.tsx    Filter kategori + kisi bento (klien)
      ContactForm.tsx         Formulir, validasi, status berhasil/gagal (klien)
      PrefillContactLink.tsx  Tautan yang mengisi topik & draf pesan (klien)
      Section.tsx  HeroArt.tsx  LogoMark.tsx  Icons.tsx
  data/                    Semua konten
    news.ts  projects.ts   Berita & proyek, diakses lewat getNews() / getProjects()
    company.ts  about.ts  business.ts  stats.ts  timeline.ts  management.ts  investor.ts
  lib/
    contact.ts             Aturan validasi + titik sambung pengiriman formulir
    format.ts  hooks.ts  ui.ts  cn.ts
  db/                      Koneksi Drizzle (bawaan templat, belum dipakai halaman)
```

## Mengganti data ke database

Komponen `News` dan `Projects` hanya memanggil `getNews()` dan `getProjects()`. Ganti isi kedua fungsi itu dengan query (misalnya Drizzle lewat `@/db`) dan pertahankan bentuk tipe `NewsItem` serta `Project`; komponen tidak perlu diubah.

## Yang masih berupa pengganti sementara

- **Formulir kontak belum mengirim pesan ke mana pun.** `submitContact()` di `src/lib/contact.ts` hanya meniru jeda jaringan dan mengembalikan `mode: "simulasi"`, sehingga panel hasil menampilkan catatan "Mode pratinjau". Status gagal muncul bila peramban sedang luring. Saat API tersedia, ganti isi fungsi itu dengan `fetch` dan kembalikan `mode: "server"`.
- **PDF di `public/dokumen` adalah berkas contoh satu halaman**, bukan laporan sungguhan. Ganti berkasnya, lalu perbarui `size` di `src/data/investor.ts`.
- **Berita belum punya halaman detail.** Tautan "Minta siaran pers lengkap" membawa pengunjung ke formulir kontak dengan topik dan draf pesan terisi.
