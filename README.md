# Portfolio — Akbar Zaelani Nugroho

Portfolio Next.js (App Router, TypeScript, Tailwind CSS 4) untuk Akbar Zaelani Nugroho —
Full-Stack Developer & L2 SOC Analyst, Bandung.

Highlight: **Lanyard interaktif di hero** — kartu ID yang menggantung dengan tali lanyard,
bisa ditarik untuk mengayun (fisika pendulum), diklik untuk membalik ke sisi kontak,
dan ada tombol “Goyangkan lanyard”.

## Isi

- Hero + Lanyard (`src/components/Lanyard.tsx`)
- Tentang, Pendidikan, Pengalaman (Xcode, PTDI, Stechoq)
- Proyek (Triase Alert SOC, PMS PTDI, Material Supply, E-Menu QR)
- Skills, Sertifikasi (Xcode Bootcamp #10, BNSP, MSIB, TOEFL 477) — file PDF asli
  sertifikat ada di `public/certificates/` dan bisa dilihat / di-download dari
  section Sertifikasi di web
- Kontak + Download CV (`public/cv-akbar-zaelani-nugroho.pdf`)

Data terpusat di `src/data/portfolio.ts` — edit di sana untuk update isi.

## Menjalankan

```bash
npm install
npm run dev
# buka http://localhost:3000
```

Build produksi:

```bash
npm run build
npm run start
```

## Struktur

```
src/
  app/
    layout.tsx   # metadata + font Geist
    page.tsx     # semua section portfolio
    globals.css  # Tailwind + tema gelap
  components/
    Lanyard.tsx  # lanyard pendulum interaktif (client component)
    Navbar.tsx   # navigasi sticky + menu mobile
  data/
    portfolio.ts # profil, pengalaman, proyek, skills, sertifikasi
public/
  cv-akbar-zaelani-nugroho.pdf
```
