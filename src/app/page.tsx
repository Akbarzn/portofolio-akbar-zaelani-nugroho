import Navbar from "@/components/Navbar";
import Lanyard from "@/components/Lanyard";
import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  skillGroups,
  stats,
} from "@/data/portfolio";

function SectionHeading({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">{kicker}</p>
      <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      {desc && <p className="mt-2 max-w-2xl text-zinc-400">{desc}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div id="atas" className="min-h-screen bg-zinc-950 text-zinc-50">
      <Navbar />

      {/* HERO + LANYARD */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to Work — Bandung, Indonesia
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
              Halo, saya
              <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="mt-3 text-lg font-semibold text-zinc-200">{profile.role}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-zinc-400">{profile.tagline}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#kontak"
                className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
              >
                Hubungi Saya
              </a>
              <a
                href="/cv-akbar-zaelani-nugroho.pdf"
                download
                className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                ↓ Download CV (PDF)
              </a>
              <a
                href="#proyek"
                className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                Lihat Proyek
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
                  <div className="text-xl font-black text-emerald-400">{s.value}</div>
                  <div className="mt-0.5 text-xs text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* LANYARD — highlight utama */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl"
            />
            <Lanyard />
          </div>
        </section>

        {/* TENTANG */}
        <section id="tentang" className="scroll-mt-24 border-t border-zinc-800 py-14">
          <SectionHeading
            kicker="Tentang"
            title="Developer yang juga paham keamanan"
            desc="Lulusan S1 Teknik Informatika Universitas Langlangbuana (IPK 3,55/4,00) dengan peminatan Cyber Security. Tertarik berkarier di Full-Stack Web Development, Cyber Security, Penetration Testing, dan SOC."
          />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h3 className="font-bold text-white">🛠️ Full-Stack</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Membangun web app end-to-end: Laravel, Vue, React / Next.js, Node + Express, REST API, MySQL + Prisma, JWT &amp; RBAC.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h3 className="font-bold text-white">🛡️ SOC &amp; Security</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                L2 SOC Analyst di Xcode: Wazuh SIEM, Grafana, Prometheus, log analysis, triase alert, dan penetration testing (OWASP Top 10).
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h3 className="font-bold text-white">🤖 Otomasi</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Otomasi triase alert SOC berbasis evidence dengan n8n + Wazuh, terintegrasi VirusTotal, Telegram, dan LLM (Gemini &amp; Grok).
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {education.map((e) => (
              <div key={e.school} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
                <p className="text-xs font-semibold text-emerald-400">{e.period}</p>
                <h3 className="mt-1 font-bold text-white">{e.school}</h3>
                <p className="text-sm text-zinc-300">{e.degree}</p>
                <p className="mt-1 text-sm text-zinc-400">{e.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PENGALAMAN */}
        <section id="pengalaman" className="scroll-mt-24 border-t border-zinc-800 py-14">
          <SectionHeading kicker="Pengalaman" title="Magang & Pelatihan" />
          <div className="space-y-4">
            {experiences.map((exp) => (
              <article key={exp.company} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                      {exp.tag}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-white">{exp.role}</h3>
                    <p className="font-semibold text-zinc-300">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">{exp.period}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-400">
                  {exp.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* PROYEK */}
        <section id="proyek" className="scroll-mt-24 border-t border-zinc-800 py-14">
          <SectionHeading
            kicker="Proyek"
            title="Proyek Pilihan"
            desc="Dari skripsi SOC sampai sistem manufaktur Industry 4.0 dan sistem kasir QR."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-emerald-500/40">
                <span className="w-fit rounded-full bg-zinc-800 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                  {p.highlight}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{p.title}</h3>
                <p className="text-sm font-medium text-zinc-400">{p.subtitle}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-200">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24 border-t border-zinc-800 py-14">
          <SectionHeading kicker="Skills" title="Tools & Teknologi" />
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <h3 className="font-bold text-white">{g.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm text-zinc-100">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            Organisasi: HIMA Informatika — Koordinator Divisi Creative (2024–2025), Sekretaris Panitia LDKM / Sarasehan, Pubdok Dies Natalis.
          </p>
        </section>

        {/* SERTIFIKASI */}
        <section id="sertifikasi" className="scroll-mt-24 border-t border-zinc-800 py-14">
          <SectionHeading kicker="Sertifikasi" title="Sertifikasi & Pelatihan" />
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <div key={c.title} className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-white">{c.title}</h3>
                  <span className="shrink-0 text-xs text-zinc-500">{c.period}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{c.detail}</p>
                {"file" in c && c.file ? (
                  <div className="mt-4 flex gap-2">
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
                    >
                      Lihat Sertifikat ↗
                    </a>
                    <a
                      href={c.file}
                      download
                      className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-emerald-500/50"
                    >
                      Download PDF
                    </a>
                  </div>
                ) : (
                  <p className="mt-4 text-xs text-zinc-500">Dokumen tidak dilampirkan.</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* KONTAK */}
        <section id="kontak" className="scroll-mt-24 border-t border-zinc-800 py-14">
          <div className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/60 via-zinc-900 to-zinc-900 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-black text-white sm:text-3xl">Mari bekerja sama</h2>
            <p className="mx-auto mt-3 max-w-xl text-zinc-400">
              Terbuka untuk peluang Full-Stack Developer, SOC Analyst, dan Penetration Testing.
              Paling cepat dibalas lewat email / WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400">
                ✉️ {profile.email}
              </a>
              <a href={`https://wa.me/6285723823649`} target="_blank" rel="noreferrer" className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-emerald-500/50">
                💬 WhatsApp
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-emerald-500/50">
                in LinkedIn
              </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-emerald-500/50">
                📷 Instagram
              </a>
            </div>
            <p className="mt-5 text-sm text-zinc-500">{profile.location} • {profile.phone}</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        © 2026 {profile.name} — Dibangun dengan Next.js &amp; Tailwind CSS • Lanyard interaktif di hero
      </footer>
    </div>
  );
}
