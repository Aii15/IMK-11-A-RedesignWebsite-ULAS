"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { opdPalingResponsif, opdPerluPercepatan, type OpdRank } from "@/lib/data/dummy";
import { useReveal } from "@/lib/hooks/useReveal";

const rumusPerhitungan = {
  good: [
    "% direspon < 1x24 jam = (jumlah aduan yang mendapat respons pertama dalam 24 jam) / (total aduan masuk ke OPD tersebut) × 100%.",
    "Jam dihitung sejak status aduan berubah dari \u201Cmasuk\u201D menjadi \u201Cditeruskan ke OPD\u201D, bukan sejak dikirim pelapor.",
  ],
  warn: [
    "Waktu respons terlama = selisih waktu terpanjang antara aduan diteruskan ke OPD dan respons pertama OPD diberikan, dari seluruh aduan periode berjalan.",
    "Angka dibulatkan ke satuan hari penuh terdekat.",
  ],
};

function OpdList({
  title,
  items,
  tone,
}: {
  title: string;
  items: OpdRank[];
  tone: "good" | "warn";
}) {
  const [open, setOpen] = useState(false);
  const [panelHeight, setPanelHeight] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setPanelHeight(open ? panelRef.current?.scrollHeight ?? 0 : 0);
  }, [open]);

  return (
    <div className="rounded-xl2 border border-brand-line bg-white p-7 shadow-soft transition-all duration-300 hover:shadow-card sm:p-8">
      <div className="mb-5 flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${tone === "good" ? "bg-emerald-500" : "bg-brand-red"}`} />
        <h3 className="text-base font-bold uppercase tracking-wide text-brand-ink">{title}</h3>
      </div>

      <ol className="space-y-4">
        {items.map((item, i) => (
          <li key={item.nama} className="flex items-center gap-4">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                tone === "good"
                  ? "border-emerald-200 text-emerald-600"
                  : "border-brand-red/30 text-brand-red"
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-base font-semibold text-brand-ink">{item.nama}</p>
              <p className="text-sm text-brand-muted">{item.keterangan}</p>
            </div>
            <span
              className={`shrink-0 text-base font-bold ${
                tone === "good" ? "text-emerald-600" : "text-brand-red"
              }`}
            >
              {item.nilai}
            </span>
          </li>
        ))}
      </ol>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-brand-red transition-colors hover:text-brand-red-dark"
      >
        Lihat rumus perhitungan
        <span
          className={`text-base leading-none transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>

      {/* Smooth expand/collapse — measures the real content height so the
          transition isn't a guessed max-height. */}
      <div
        style={{ maxHeight: panelHeight }}
        className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
      >
        <div ref={panelRef} className="mt-4 space-y-2 border-t border-brand-line pt-4">
          {rumusPerhitungan[tone].map((line, i) => (
            <p key={i} className="text-sm leading-relaxed text-brand-muted">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function KinerjaOpd() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-extrabold text-brand-ink sm:text-3xl">
        Kinerja Respons OPD
      </h2>
      <p className="mt-2 max-w-2xl text-base text-brand-muted">
        Kecepatan respons dihitung dari jeda waktu antara aduan masuk dan
        pertama kali ditanggapi oleh dinas terkait (OPD).
      </p>

      {/* items-start: tiap box setinggi isinya sendiri, jadi box yang tidak
          dibuka tidak ikut memanjang saat box di sebelahnya terbuka. */}
      <div ref={ref} className="reveal mt-8 grid items-start gap-6 lg:grid-cols-2">
        <OpdList title="OPD Paling Responsif" items={opdPalingResponsif} tone="good" />
        <OpdList title="Perlu Percepatan Respons" items={opdPerluPercepatan} tone="warn" />
      </div>
    </section>
  );
}