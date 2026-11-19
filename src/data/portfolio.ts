export const profile = {
  name: "Akbar Zaelani Nugroho",
  shortName: "Akbar ZN",
  initials: "AZ",
  role: "Full-Stack Developer & SOC Analyst",
  tagline:
    "Lulusan S1 Teknik Informatika (IPK 3,55) peminatan Cyber Security. Membangun web app yang rapi, dan menjaga sistem tetap aman.",
  location: "Bandung, Indonesia",
  email: "akbarzn13@gmail.com",
  phone: "+62 857-2382-3649",
  linkedin: "https://linkedin.com/in/akbarzn",
  linkedinLabel: "linkedin.com/in/akbarzn",
  instagram: "https://instagram.com/akbarzn",
  instagramLabel: "@akbarzn",
  github: "https://github.com/akbarzn1311",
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
  { value: "4+", label: "Proyek web & SOC" },
  { value: "2", label: "Sertifikasi utama" },
];

export const skillGroups = [
  {
    title: "Web & Back-End",
    skills: ["Laravel", "Vue.js", "React", "Next.js", "Node.js", "Express.js", "REST API"],
  },
  {
    title: "Database",
    skills: ["MySQL", "Prisma ORM"],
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
    role: "L2 SOC Analyst — Magang",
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
      "Membangun Project Management System berbasis web untuk divisi IT memantau progres dan status proyek.",
      "Laravel 12 + Blade dengan layered architecture, database MySQL, di bawah bimbingan langsung Manager IT.",
    ],
    tag: "Full-Stack",
  },
  {
    company: "PT Stechoq Robotika Indonesia",
    role: "MSIB: Full-Stack Web Developer for Industry 4.0",
    period: "6 Sep – 31 Des 2024",
    location: "Bandung (Remote)",
    points: [
      "Website Material Supply Management & Monitoring untuk manufaktur: Vue.js + Node.js / Express.js.",
      "Fitur manajemen material, auth JWT, role-based access (PH Operator & WH Operator), database MySQL + Prisma ORM.",
    ],
    tag: "Full-Stack",
  },
];

export const projects = [
  {
    title: "Otomatisasi Triase Alert SOC",
    subtitle: "Skripsi — Universitas Langlangbuana",
    description:
      "Triase alert berbasis evidence dengan Wazuh + n8n, terintegrasi VirusTotal, Telegram, dan analisis LLM (Gemini & Grok) untuk rekomendasi mitigasi dan mengurangi alert fatigue.",
    stack: ["Wazuh", "n8n", "VirusTotal", "Telegram", "Gemini", "Grok"],
    highlight: "Skripsi",
  },
  {
    title: "Project Management System — PTDI",
    subtitle: "Web Developer Intern",
    description:
      "Sistem web untuk divisi IT PT Dirgantara Indonesia memantau progres dan status proyek, dengan layered architecture dan dokumentasi sistem lengkap.",
    stack: ["Laravel 12", "Blade", "MySQL", "PHP"],
    highlight: "Internship",
  },
  {
    title: "Material Supply Management",
    subtitle: "MSIB — PT Stechoq Robotika Indonesia",
    description:
      "Website manajemen & monitoring material untuk sektor manufaktur Industry 4.0, mendukung efisiensi rantai pasok dan pelacakan material.",
    stack: ["Vue.js", "Node.js", "Express.js", "Prisma", "MySQL", "JWT"],
    highlight: "Industry 4.0",
  },
  {
    title: "Sistem E-Menu Warung Bakso Lembur",
    subtitle: "Kerja Praktik",
    description:
      "Sistem pemesanan menu berbasis QR code — setiap meja punya QR code sendiri, pelanggan bisa pesan langsung dari meja tanpa antre di kasir.",
    stack: ["Web App", "QR Code", "MySQL"],
    highlight: "Kerja Praktik",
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
    title: "TOEFL ITP — 477",
    detail: "Skor TOEFL ITP 477.",
    period: "—",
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
