# Portfolio — Akbar Zaelani Nugroho

Portfolio Next.js (App Router, TypeScript, Tailwind CSS 4) untuk Akbar Zaelani Nugroho —
Full-Stack Developer & L1 SOC Analyst, Bandung.

**Live demo:** https://portofolio-akbar-zaelani-nugroho.vercel.app

Highlight: **Lanyard interaktif di hero** — kartu ID yang menggantung dengan tali lanyard,
bisa ditarik untuk mengayun (fisika pendulum), diklik untuk membalik kartu
(depan: foto + nama, belakang: QR LinkedIn).

## Isi

- Hero + Lanyard (`src/components/Lanyard.tsx`)
- Tentang — tiga kartu: Full-Stack, SOC & Security, Otomasi (+ Pendidikan)
- Magang & Pelatihan — ringkasan Kontribusi Profesional + pengalaman
  (Xcode L1 SOC Analyst, PTDI, Stechoq MSIB)
- Proyek Pilihan — 8 proyek kurasi, tiap kartu berisi masalah → solusi,
  stack, link GitHub, dan link demo kalau ada. Klik kartu untuk detail view
  (galeri screenshot + carousel):
  Triase Alert SOC, Project Management System PTDI, Sistem Inventory &
  Supply Chain MSIB, Material Supply Management, Battery Stock Manager,
  E-Menu QR Bakso, DocuChat (mini-RAG), MailPilot (triase email AI)
- Spesialisasi & Tech Stack — dikelompokkan (Web & Back-End, Database,
  Cyber Security, Auth & Otomasi)
- Sertifikasi (Xcode Bootcamp #10, BNSP, MSIB, Kampus Merdeka, EPT 477) —
  file PDF asli sertifikat ada di `public/certificates/` dan bisa dilihat /
  di-download dari section Sertifikasi di web
- Kontak + Download CV (`public/cv-akbar-zaelani-nugroho.pdf`)

Data terpusat di `src/data/portfolio.ts` — edit di sana untuk update isi
(profil, pengalaman, proyek, skills, sertifikasi).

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

Tidak butuh database dan tidak butuh environment variable — semua data statis
di `src/data/portfolio.ts`. Deploy ke Vercel langsung dari repo ini.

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
    ProjectsSection.tsx  # grid + detail view modal (client component)
  data/
    portfolio.ts # profil, pengalaman, proyek, skills, sertifikasi
public/
  cv-akbar-zaelani-nugroho.pdf
  profile.jpg
  certificates/  # PDF sertifikat asli
```

## Proyek lain

Repo GitHub: https://github.com/Akbarzn — aplikasi AI (DocuChat, MailPilot),
sistem inventory MSIB, dan proyek lainnya ada di sana.
