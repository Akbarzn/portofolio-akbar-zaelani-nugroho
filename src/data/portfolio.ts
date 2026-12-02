export const profile = {
  name: "Akbar Zaelani Nugroho",
  shortName: "Akbar ZN",
  initials: "AZ",
  role: "Full-Stack Developer & L1 SOC Analyst",
  tagline:
    "Lulusan S1 Teknik Informatika (IPK 3,55) peminatan Cyber Security. Membangun web app yang rapi, dan menjaga sistem tetap aman.",
  location: "Bandung, Indonesia",
  email: "akbarzn13@gmail.com",
  phone: "+62 857-2382-3649",
  linkedin: "https://linkedin.com/in/akbar-zaelani-204612298",
  linkedinLabel: "linkedin.com/in/akbar-zaelani-204612298",
  instagram: "https://instagram.com/akbarzn",
  instagramLabel: "@akbarzn",
  github: "https://github.com/Akbarzn",
  university: "Universitas Langlangbuana",
  degree: "S1 Teknik Informatika",
  gpa: "3,55 / 4,00",
  idNumber: "AZN-2026-001",
  // Foto asli: simpan sebagai public/profile.jpg (JPG/PNG, idealnya persegi,
  // min. 512x512). Kalau file belum ada, kartu otomatis menampilkan inisial AZ.
  photo: "/profile.jpg",
};

export const stats = [
  { value: "3,55", label: "IPK / 4,00" },
  { value: "3", label: "Pengalaman magang" },
  { value: "8", label: "Proyek Pilihan" },
  { value: "5", label: "Sertifikasi" },
];

export const skillGroups = [
  {
    title: "Web & Back-End",
    skills: ["Laravel", "CodeIgniter", "Vue.js", "React", "Next.js", "Node.js", "Express.js", "REST API"],
  },
  {
    title: "Database",
    skills: ["MySQL", "SQL Server", "Prisma ORM"],
  },
  {
    title: "Cyber Security",
    skills: [
      "Penetration Testing",
      "OWASP Top 10",
      "Wazuh SIEM",
      "Log Analysis",
      "Security Monitoring",
      "Nessus",
      "Metasploit",
    ],
  },
  {
    title: "Auth & Otomasi",
    skills: ["JWT", "Role-Based Access Control", "n8n", "Git", "GitHub", "Postman"],
  },
];

export const experiences = [
  {
    company: "Xcode",
    role: "L1 SOC Analyst — Magang",
    period: "16 Des 2025 – 17 Feb 2026",
    location: "Yogyakarta",
    points: [
      "Penetration testing & SOC dengan Wazuh SIEM, Grafana, Prometheus, Netdata, dan Proxmox di sistem internal perusahaan.",
      "Memantau dan menganalisis alert keamanan, menindaklanjuti alert yang sudah ditriase level pertama.",
    ],
    tag: "SOC / Security",
  },
  {
    company: "PT Dirgantara Indonesia (PTDI)",
    role: "Web Developer Intern — Transformasi Digital & Inovasi",
    period: "15 Sep – 15 Des 2025",
    location: "Bandung (Hybrid)",
    points: [
      "Membangun Project Management System untuk divisi IT (Laravel 12 + Blade, layered architecture, MySQL): client/divisi lain request project atau update, manager approve lalu tentukan jadwal dan timnya (repo: Akbarzn/Project_Management).",
      "Algoritma Least Load membagi tim otomatis ke 5 role tetap (Business Analyst, Programmer, Database Functional, Quality Test, SysAdmin), dipetakan dari kesulitan 1–5 ke level Junior–Lead; karyawan dengan ≥4 project aktif dianggap overload dan tidak dipilih.",
      "Karyawan update progres harian (maksimal 7 jam/hari); biaya project terhitung otomatis dari jam kerja × tarif per jam, jadi manager bisa memantau keuangan tiap project.",
    ],
    tag: "Full-Stack",
  },
  {
    company: "PT Stechoq Robotika Indonesia",
    role: "MSIB: Full-Stack Web Developer for Industry 4.0",
    period: "6 Sep – 31 Des 2024",
    location: "Bandung (Remote)",
    points: [
      "Membangun sistem supply chain & inventory management untuk manufaktur: frontend Vue.js (inventory-manajement-fr) dan backend Node.js/Express.js (inventory-manajement-be).",
      "Website Material Supply Management & Monitoring (msib-materialSupply): manajemen material, pelacakan stok, dan monitoring rantai pasok.",
      "Auth JWT, role-based access (PH Operator & WH Operator), database PostgreSQL + Prisma ORM.",
    ],
    tag: "Full-Stack",
  },
];

export const contributions =
  "Saya bertanggung jawab penuh atas pengembangan sistem di tempat magang: sistem manajemen proyek untuk divisi IT PTDI (request → approval → tim otomatis → progres & biaya), sistem inventory & supply chain manufaktur untuk MSIB Stechoq (Vue + Express + Prisma, JWT, role-based access), serta otomasi triase alert SOC yang memangkas 26.904 alert menjadi 135 notifikasi. Di luar magang, saya membangun aplikasi AI (DocuChat & MailPilot) di atas Groq API dan sistem e-menu QR untuk warung bakso.";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  details?: string;
  stack: string[];
  highlight: string;
  status?: string;
  repo?: string;
  demo?: string;
  image?: string;
  gallery?: string[];
};

export const projects: Project[] = [
  {
    slug: "triase-alert-soc",
    title: "Otomatisasi Triase Alert SOC",
    subtitle: "Skripsi — Universitas Langlangbuana",
    description:
      "Sistem otomasi triase alert SOC yang memeriksa bukti tiap alert — berhasil, diblokir, atau tanpa dampak — sebelum notifikasi dikirim ke analis. Dari 26.904 alert seminggu, hanya 135 notifikasi yang sampai (turun 99,50%).",
    details:
      "Alur n8n enam langkah: webhook menerima alert, klasifikasi serangan, normalisasi, validasi bukti, kueri VirusTotal dan threat intelligence, lalu keputusan akhir sebelum notifikasi Telegram. Klasifikasi Groq mencapai 87% berbanding Gemini 76%, dengan rata-rata waktu triase 7,42 detik per alert.",
    stack: ["Wazuh", "n8n", "VirusTotal", "Telegram", "Gemini", "Groq"],
    highlight: "Skripsi",
    image: "/projects/soc.png",
    gallery: ["/projects/soc.png", "/projects/soc-flowchart.png"],
  },
  {
    slug: "project-management-ptdi",
    title: "Project Management System — PTDI",
    subtitle: "Web Developer Intern — PT Dirgantara Indonesia",
    description:
      "Sistem manajemen proyek untuk divisi IT PT Dirgantara Indonesia: client mengajukan project, manager menyetujui dan membentuk tim otomatis, lalu progres dan biaya tiap project terpantau dalam satu tempat.",
    details:
      "Tim dibentuk otomatis oleh algoritma Least Load ke 5 role tetap — Business Analyst, Programmer, Database Functional, Quality Test, SysAdmin — dipetakan dari tingkat kesulitan 1–5 ke level Junior sampai Lead. Karyawan dengan 4 project aktif atau lebih dianggap overload dan tidak dipilih; progres harian dibatasi 7 jam dan biaya project dihitung dari jam kerja dikali tarif per jam.",
    stack: ["Laravel 12", "Blade", "MySQL", "PHP"],
    highlight: "Internship",
    repo: "https://github.com/Akbarzn/Project_Management",
    image: "/projects/ptdi-dashboard.png",
    gallery: ["/projects/ptdi-dashboard.png", "/projects/ptdi-semua-task.png", "/projects/ptdi-detail-project.png", "/projects/ptdi-tim-otomatis.png", "/projects/ptdi-breakdown-biaya.png", "/projects/ptdi-create-request-manager.png", "/projects/ptdi-persetujuan-baru.png", "/projects/ptdi-tugas-saya-citra.png", "/projects/ptdi-update-progress.png", "/projects/ptdi-riwayat-task.png", "/projects/ptdi-buat-request-client.png"],
  },
  {
    slug: "inventory-supply-chain",
    title: "Sistem Inventory & Supply Chain",
    subtitle: "MSIB — PT Stechoq Robotika Indonesia",
    description:
      "Sistem inventory dan supply chain untuk manufaktur: operator mengelola stok dan peminjaman barang, admin memverifikasi, dengan akses berbasis peran dan riwayat lengkap.",
    details:
      "Admin mengelola pengguna, barang, dan transaksi; user meminjam dan mengembalikan barang dengan status yang diverifikasi admin. Semua tercatat di riwayat lengkap, dengan login berbasis peran (admin/user) dan token JWT.",
    stack: ["Vue.js", "Node.js", "Express.js", "Prisma", "PostgreSQL", "JWT"],
    highlight: "Industry 4.0",
    repo: "https://github.com/Akbarzn/inventory-manajement",
    demo: "https://instant-zephyr-m0udh62-akbarzns-projects.vercel.app",
    image: "/projects/inventory.png",
    gallery: ["/projects/inventory.png", "/projects/inventory-transactions.png", "/projects/inventory-login.png"],
  },
  {
    slug: "material-supply",
    title: "Material Supply Management",
    subtitle: "MSIB — PT Stechoq Robotika Indonesia",
    description:
      "Website untuk mengelola dan memonitor material tekstil — dari pencatatan material sampai pelacakan penggunaannya — supaya rantai pasok lebih efisien dan terpantau.",
    details:
      "PH Operator mengajukan SPK ke WH Operator; WH menerima dan memprosesnya, dan stok material berkurang otomatis saat SPK selesai. Data live saat ini: 14 material tekstil dan 4 SPK dengan status DONE, ON_PROCESS, dan PENDING.",
    stack: ["Vue.js", "Node.js", "Express.js", "Prisma", "PostgreSQL", "JWT"],
    highlight: "Industry 4.0",
    repo: "https://github.com/Akbarzn/Technominds-Material-Supply",
    demo: "https://technominds-frontend.vercel.app",
    image: "/projects/material-supply.png",
    gallery: [
      "/projects/material-supply.png",
      "/projects/ms-tables.png",
      "/projects/ms-spk-masuk.png",
      "/projects/ms-pengajuan-spk.png",
      "/projects/ms-riwayat-ph.png",
      "/projects/ms-riwayat-wh.png",
      "/projects/ms-login.png",
    ],
  },
  {
    slug: "battery-stock-manager",
    title: "Battery Stock Manager",
    subtitle: "Proyek Mandiri — Stack PT Century",
    description:
      "Sistem internal stok & produksi baterai: kelola produk, transaksi stok masuk/keluar, dan order produksi — dengan peringatan stok menipis dan autentikasi JWT.",
    details:
      "Dibangun mengikuti stack PT Century: backend CodeIgniter 4 + SQL Server, frontend React + Vite. Versi demo yang ter-deploy berjalan tanpa backend — login, dashboard, CRUD produk, transaksi stok, dan order produksi memakai data contoh di browser.",
    stack: ["CodeIgniter 4", "SQL Server", "React", "TypeScript", "JWT"],
    highlight: "Full-Stack",
    repo: "https://github.com/Akbarzn/battery-stock-manager",
    demo: "https://quick-antimony-qn1z67w.tmp.now",
    image: "/projects/battery-stock.png",
    gallery: ["/projects/battery-stock.png", "/projects/battery-stock-login.png", "/projects/battery-stock-products.png", "/projects/battery-stock-transactions.png", "/projects/battery-stock-orders.png"],
  },
  {
    slug: "e-menu-bakso",
    title: "Sistem E-Menu Warung Bakso Lembur",
    subtitle: "Kerja Praktik",
    description:
      "E-menu berbasis QR code untuk warung bakso: tiap meja punya QR sendiri, pelanggan memindai, melihat menu, dan memesan langsung dari meja tanpa antre.",
    details:
      "Setiap meja mendapat QR code sendiri; pelanggan memindai, memilih menu, dan memesan langsung dari meja. Pesanan masuk ke dapur tanpa antre di kasir, dengan tombol checkout di akhir.",
    stack: ["PHP", "QR Code", "MySQL"],
    highlight: "Kerja Praktik",
    repo: "https://github.com/Akbarzn/E-Menu-Bakso-Berbasis-QRCode",
    image: "/projects/emenu.png",
    gallery: ["/projects/emenu.png", "/projects/emenu-login.png", "/projects/emenu-dashboard.png", "/projects/emenu-menu.png", "/projects/emenu-qr.png"],
  },
  {
    slug: "docuchat",
    title: "DocuChat — Tanya Jawab Dokumen (mini-RAG)",
    subtitle: "Aplikasi AI — Groq API",
    description:
      "Chatbot mini-RAG untuk tanya-jawab dokumen: upload PDF/.txt/.md, lalu tanyakan isinya — jawaban diambil dari potongan dokumen yang relevan beserta sumbernya.",
    details:
      "Dokumen dipecah menjadi potongan teks dan dicari yang paling relevan dengan pertanyaan; jawaban disusun dari potongan tersebut dan selalu disertai sumbernya. Berjalan dengan Groq (openai/gpt-oss-20b) tanpa database.",
    stack: ["Next.js", "TypeScript", "Groq API", "Tailwind CSS"],
    highlight: "AI App",
    repo: "https://github.com/Akbarzn/docuchat-rag",
    demo: "https://instant-lilac-ehr9uhq-akbarzns-projects.vercel.app",
    image: "/projects/docuchat.png",
    gallery: ["/projects/docuchat.png"],
  },
  {
    slug: "mailpilot",
    title: "MailPilot — Triase Email AI",
    subtitle: "Aplikasi AI — Groq API",
    description:
      "Triase email berbasis AI: tempel email, lalu dapatkan kategori, prioritas, ringkasan, action item, dan tiga draf balasan siap kirim.",
    details:
      "Setiap email yang ditempel dianalisis menjadi kategori, prioritas, ringkasan, dan action item, lalu dibuatkan tiga draf balasan dengan nada berbeda. Berjalan dengan Groq (openai/gpt-oss-20b) tanpa database.",
    stack: ["Next.js", "TypeScript", "Groq API", "Tailwind CSS"],
    highlight: "AI App",
    repo: "https://github.com/Akbarzn/mailpilot",
    demo: "https://swift-delta-pjy7fu9-akbarzns-projects.vercel.app",
    image: "/projects/mailpilot.png",
    gallery: ["/projects/mailpilot.png"],
  },
];

export const certifications = [
  {
    title: "Sertifikasi Kompetensi BNSP",
    detail:
      "Pengembangan Perangkat Lunak — Pemrogram Muda / Associate Software Developer. No. 62199 2513 0 0000964 2026, berlaku 3 tahun, LSP Universitas Langlangbuana, Bandung 31 Agu 2026.",
    period: "31 Agu 2026",
    file: "/certificates/sertifikat-bnsp-pemrogram-muda.pdf",
  },
  {
    title: "Xcode Bootcamp #10",
    detail:
      "Penetration Testing & Cyber Security Engineer — web exploitation, API pentest, privilege escalation, Nessus, Metasploit, Wazuh SIEM.",
    period: "Des 2025 – Feb 2026",
    file: "/certificates/sertifikat-xcode-bootcamp-10-pentest.pdf",
  },
  {
    title: "MSIB — PT Stechoq Robotika Indonesia",
    detail:
      "Full-Stack Specialist in Industry 4.0 for Manufacturing Industry — Studi Independen Kampus Merdeka, 6 Sep – 31 Des 2024.",
    period: "Sep – Des 2024",
    file: "/certificates/sertifikat-msib-stechoq-fullstack.pdf",
  },
  {
    title: "Sertifikat Kepesertaan Kampus Merdeka",
    detail:
      "Studi Independen Bersertifikat Angkatan 7 di PT Stechoq Robotika Indonesia. NIM 41155050220068, ID Kegiatan 11899960.",
    period: "2024",
    file: "/certificates/sertifikat-kampus-merdeka-msib-batch-7.pdf",
  },
  {
    title: "EPT — English Proficiency Test, 477",
    detail:
      "English Proficiency Test (EPT), Langlangbuana University Language Centre — skor total 477. Reg. 180/UNLA/PB/PP/12-22/IX/2026.",
    period: "9 Sep 2026",
    file: "/certificates/sertifikat-ept-477.pdf",
  },
];

export const education = [
  {
    school: "Universitas Langlangbuana, Bandung",
    degree: "S1 Teknik Informatika — IPK 3,55 / 4,00",
    period: "2022 – 2026",
    detail: "Peminatan Cyber Security.",
  },
  {
    school: "Pondok Pesantren Al-Basyariah 2",
    degree: "Tarbiyatul Mu’allimin",
    period: "2017 – 2022",
    detail: "Aktif di Organisasi Santri Pondok Pesantren Al-Basyariah.",
  },
];

export const navLinks = [
  { label: "Tentang", href: "#tentang" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Proyek", href: "#proyek" },
  { label: "Skills", href: "#skills" },
  { label: "Sertifikasi", href: "#sertifikasi" },
  { label: "Kontak", href: "#kontak" },
];
