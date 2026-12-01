'use client'

import { useCallback, useEffect, useState } from "react";
import type { Project } from "@/data/portfolio";

function hashFor(p: Project) {
  return `#proyek-${p.slug}`;
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [imgIndex, setImgIndex] = useState(0);

  const gallery = selected ? selected.gallery ?? (selected.image ? [selected.image] : []) : [];

  const openProject = useCallback((p: Project) => {
    setSelected(p);
    setImgIndex(0);
    window.history.pushState(null, "", hashFor(p));
  }, []);

  const closeModal = useCallback(() => {
    setSelected(null);
    window.history.replaceState(null, "", "#proyek");
  }, []);

  // Deep-link: buka modal kalau URL membawa #proyek-<slug>
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#proyek-")) {
        setSelected(null);
        return;
      }
      const slug = hash.replace("#proyek-", "");
      const found = projects.find((p) => p.slug === slug);
      if (found) {
        setSelected(found);
        setImgIndex(0);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [projects]);

  // ESC menutup modal, panah kiri/kanan pindah gambar
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (gallery.length > 1) {
        if (e.key === "ArrowRight") setImgIndex((i) => (i + 1) % gallery.length);
        if (e.key === "ArrowLeft") setImgIndex((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, gallery.length, closeModal]);

  // Kunci scroll body saat modal terbuka
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.slug}
            onClick={() => openProject(p)}
            className="flex cursor-pointer flex-col rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-emerald-500/40"
          >
            {p.image && (
              <img
                src={p.image}
                alt={`Tampilan ${p.title}`}
                className="-mx-6 -mt-6 mb-5 aspect-[16/10] w-[calc(100%+3rem)] rounded-t-2xl border-b border-zinc-800 object-cover"
              />
            )}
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
            <div className="mt-3 flex flex-wrap gap-4">
              <span className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-emerald-300">
                Lihat Detail →
              </span>
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Lihat di GitHub ↗
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Lihat Disini ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail proyek ${selected.title}`}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Tutup detail proyek"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-lg font-bold text-white transition hover:bg-black/80"
            >
              ✕
            </button>

            {/* GALERI */}
            {gallery.length > 0 && (
              <div className="relative aspect-[16/10] w-full border-b border-zinc-800 bg-zinc-950">
                <img
                  src={gallery[imgIndex]}
                  alt={`Tampilan ${selected.title} (${imgIndex + 1} dari ${gallery.length})`}
                  className="h-full w-full object-cover"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      onClick={() => setImgIndex((i) => (i - 1 + gallery.length) % gallery.length)}
                      aria-label="Gambar sebelumnya"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white transition hover:bg-black/80"
                    >
                      ‹
                    </button>
                    <button
                      onClick={() => setImgIndex((i) => (i + 1) % gallery.length)}
                      aria-label="Gambar berikutnya"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white transition hover:bg-black/80"
                    >
                      ›
                    </button>
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {gallery.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIndex(i)}
                          aria-label={`Gambar ${i + 1}`}
                          className={`h-2 rounded-full transition ${
                            i === imgIndex ? "w-6 bg-emerald-400" : "w-2 bg-white/50 hover:bg-white"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
                      {imgIndex + 1} / {gallery.length}
                    </span>
                  </>
                )}
              </div>
            )}

            {/* ISI */}
            <div className="p-6 sm:p-8">
              <span className="w-fit rounded-full border border-zinc-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                {selected.highlight}
              </span>
              <h3 className="mt-3 text-2xl font-black text-white">{selected.title}</h3>
              <p className="mt-1 text-sm font-medium text-zinc-400">{selected.subtitle}</p>

              <h4 className="mt-6 flex items-center gap-2 font-bold text-white">
                <span className="text-emerald-400">▤</span> About project
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{selected.description}</p>
              {selected.details && (
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{selected.details}</p>
              )}

              <h4 className="mt-6 flex items-center gap-2 font-bold text-white">
                <span className="text-emerald-400">▣</span> Technologies &amp; tools
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-100"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-sm font-bold text-emerald-300">
                  ✓ {selected.status ?? "Done"}
                </span>
                {selected.repo && (
                  <a
                    href={selected.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                  >
                    Lihat di GitHub ↗
                  </a>
                )}
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-emerald-500/50 hover:text-emerald-300"
                  >
                    Lihat Demo ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
