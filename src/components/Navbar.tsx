"use client";

import { useState } from "react";
import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#atas" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 text-sm font-black text-zinc-950">
            AZ
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-white">{profile.shortName}</span>
            <span className="block text-[11px] text-zinc-400">Full-Stack • SOC</span>
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-zinc-300 transition hover:text-emerald-300">
              {l.label}
            </a>
          ))}
          <a
            href="/cv-akbar-zaelani-nugroho.pdf"
            download
            className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Download CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu"
          className="rounded-lg border border-zinc-700 px-3 py-2 text-zinc-200 md:hidden"
        >
          ☰
        </button>
      </nav>

      {open && (
        <div className="border-t border-zinc-800 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-zinc-200">
                {l.label}
              </a>
            ))}
            <a
              href="/cv-akbar-zaelani-nugroho.pdf"
              download
              className="rounded-full bg-emerald-500 px-4 py-2 text-center text-sm font-semibold text-zinc-950"
            >
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
