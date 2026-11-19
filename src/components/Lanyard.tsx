"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

/**
 * Lanyard — ID card yang menggantung dan bisa ditarik / digoyang.
 *
 * Fisika pendulum sederhana (bukan three.js, supaya ringan & build stabil):
 * - sudut + kecepatan sudut di-update di requestAnimationFrame
 * - saat drag, sudut mengikuti posisi pointer
 * - saat dilepas, pegas + redaman mengembalikan kartu ke posisi tegak
 * - klik (tanpa drag) membalik kartu ke sisi belakang
 */
export default function Lanyard() {
  const swingRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0.22); // radian, posisi awal miring sedikit
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const lastAngleRef = useRef(0.22);
  const lastTimeRef = useRef(0);
  const movedRef = useRef(0);
  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [photoOk, setPhotoOk] = useState(true);

  useEffect(() => {
    let raf = 0;
    const tick = (t: number) => {
      const dt = Math.min(32, t - (lastTimeRef.current || t)) / 16.666;
      lastTimeRef.current = t;

      if (!draggingRef.current) {
        // pendulum: percepatan = -k * sin(sudut) - redaman * kecepatan
        const accel = -0.0022 * Math.sin(angleRef.current) - 0.012 * velocityRef.current;
        velocityRef.current += accel * dt * 16.666 * 0.12;
        // redaman tambahan supaya cepat tenang tapi tetap terasa lentur
        velocityRef.current *= 0.985;
        angleRef.current += velocityRef.current * dt;
      }

      if (swingRef.current) {
        const deg = (angleRef.current * 180) / Math.PI;
        swingRef.current.style.transform = `rotate(${deg.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    movedRef.current = 0;
    dragStartXRef.current = e.clientX;
    lastAngleRef.current = angleRef.current;
    velocityRef.current = 0;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    movedRef.current = Math.max(movedRef.current, Math.abs(dx));
    // panjang tali efektif ~340px, jadi sudut = atan(dx / 340)
    const next = lastAngleRef.current + Math.atan2(dx, 340);
    const clamped = Math.max(-0.9, Math.min(0.9, next));
    velocityRef.current = (clamped - angleRef.current) * 0.6;
    angleRef.current = clamped;
  };

  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    // kalau cuma klik (hampir tidak bergerak), balik kartu
    if (movedRef.current < 6) setFlipped((v) => !v);
  };

  const shake = () => {
    velocityRef.current += (Math.random() > 0.5 ? 1 : -1) * 0.09;
  };

  return (
    <div className="relative mx-auto flex h-[560px] w-full max-w-[360px] select-none flex-col items-center sm:h-[600px]">
      {/* gantungan di atas */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="h-3 w-16 rounded-full bg-zinc-700 ring-1 ring-zinc-600" />
        <div className="h-4 w-2 rounded-b bg-zinc-600" />
        <div className="h-3 w-3 rounded-full border-2 border-zinc-400 bg-zinc-800" />
      </div>

      {/* bagian yang berayun: tali + kartu */}
      <div
        ref={swingRef}
        className="relative z-10 flex flex-col items-center will-change-transform"
        style={{ transformOrigin: "50% 0px", transform: "rotate(12deg)" }}
      >
        {/* tali lanyard */}
        <div
          aria-hidden
          className="relative h-[128px] w-7 overflow-hidden rounded-b-md shadow-lg"
          style={{
            background:
              "repeating-linear-gradient(180deg, #10b981 0 14px, #064e3b 14px 18px, #111827 18px 22px)",
          }}
        >
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/30" />
        </div>

        {/* klip */}
        <div className="relative z-10 -mt-1 flex h-7 w-12 items-center justify-center rounded-md border border-zinc-600 bg-zinc-800 shadow-md">
          <div className="h-2.5 w-2.5 rounded-full border-2 border-emerald-400 bg-zinc-900" />
          <span className="ml-1.5 text-[8px] font-bold tracking-widest text-zinc-400">AZN</span>
        </div>

        {/* kartu ID — bisa di-drag & di-klik untuk dibalik */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Kartu identitas Akbar — tarik untuk mengayun, klik untuk membalik"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setFlipped((v) => !v);
          }}
          className={`mt-2 h-[380px] w-[300px] cursor-grab touch-none [perspective:1200px] ${
            isDragging ? "cursor-grabbing" : ""
          }`}
        >
          <div
            className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
            style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
          >
            {/* DEPAN */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-zinc-700 bg-gradient-to-b from-zinc-900 via-zinc-900 to-emerald-950 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)] [backface-visibility:hidden]">
              <div className="flex items-center justify-between bg-emerald-500 px-4 py-2.5">
                <span className="text-[11px] font-black tracking-[0.18em] text-emerald-950">
                  PORTFOLIO • ID CARD
                </span>
                <span className="rounded bg-emerald-950 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  2026
                </span>
              </div>

              <div className="flex flex-col items-center px-5 pt-5 text-center">
                <div className="relative">
                  {photoOk && profile.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={profile.photo}
                      alt={`Foto ${profile.name}`}
                      onError={() => setPhotoOk(false)}
                      className="h-24 w-24 rounded-2xl object-cover shadow-lg ring-4 ring-emerald-500/20"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-3xl font-black text-zinc-950 shadow-lg ring-4 ring-emerald-500/20">
                      {profile.initials}
                    </div>
                  )}
                  <span className="absolute -bottom-2 -right-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-zinc-950">
                    OPEN TO WORK
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-tight text-white">
                  {profile.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-emerald-300">{profile.role}</p>
                <p className="mt-1 text-xs text-zinc-400">
                  {profile.university} • IPK {profile.gpa}
                </p>

                <div className="mt-4 grid w-full grid-cols-3 gap-2 text-center">
                  {[
                    ["SOC", "Wazuh"],
                    ["WEB", "Next.js"],
                    ["SEC", "Pentest"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg border border-zinc-700 bg-zinc-800/70 px-1 py-2">
                      <div className="text-[10px] font-bold tracking-wider text-zinc-400">{k}</div>
                      <div className="text-xs font-semibold text-white">{v}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex w-full items-center justify-between border-t border-dashed border-zinc-700 pt-3">
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider text-zinc-500">ID</div>
                    <div className="font-mono text-xs text-zinc-200">{profile.idNumber}</div>
                    <div className="mt-1 text-[10px] text-zinc-500">Bandung, Indonesia</div>
                  </div>
                  {/* barcode dekoratif */}
                  <div className="flex h-9 items-end gap-[2px]" aria-hidden>
                    {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3].map((w, i) => (
                      <span key={i} className="bg-zinc-100" style={{ width: w, height: 28 + (i % 3) * 4 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* BELAKANG */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 p-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <p className="text-[11px] font-bold tracking-[0.18em] text-emerald-400">KONTAK</p>
              <div className="mt-3 space-y-3 text-sm text-zinc-200">
                <p><span className="block text-[11px] text-zinc-500">Email</span>{profile.email}</p>
                <p><span className="block text-[11px] text-zinc-500">WhatsApp</span>{profile.phone}</p>
                <p><span className="block text-[11px] text-zinc-500">LinkedIn</span>{profile.linkedinLabel}</p>
                <p><span className="block text-[11px] text-zinc-500">Instagram</span>{profile.instagramLabel}</p>
                <p><span className="block text-[11px] text-zinc-500">GitHub</span>github.com/akbarzn1311</p>
              </div>
              <div className="mt-5 rounded-xl border border-zinc-700 bg-zinc-800/70 p-3 text-xs leading-relaxed text-zinc-300">
                “Membangun web app yang rapi, dan menjaga sistem tetap aman.
                Fokus: Full-Stack Development, SOC &amp; Penetration Testing.”
              </div>
              <p className="mt-4 text-center text-[11px] text-zinc-500">Klik kartu untuk kembali ke depan</p>
            </div>
          </div>
        </div>
      </div>

      {/* kontrol + hint */}
      <div className="absolute bottom-0 z-20 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={shake}
          className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
        >
          ↻ Goyangkan lanyard
        </button>
        <p className="text-center text-xs text-zinc-500">
          Tarik kartunya untuk mengayun • Klik untuk membalik
        </p>
      </div>
    </div>
  );
}
