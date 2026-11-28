"use client";

import { opdPalingResponsif, opdPerluPercepatan, type OpdRank } from "@/lib/data/dummy";
import { useReveal } from "@/lib/hooks/useReveal";

function OpdList({
  title,
  items,
  tone,
}: {
  title: string;
  items: OpdRank[];
  tone: "good" | "warn";
}) {
  return (
    <div className="rounded-xl2 border border-brand-line bg-white p-6 shadow-soft transition-all duration-300 hover:shadow-card sm:p-7">
      <div className="mb-5 flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${tone === "good" ? "bg-emerald-500" : "bg-brand-red"}`} />
        <h3 className="text-sm font-bold uppercase tracking-wide text-brand-ink">{title}</h3>
      </div>

      <ol className="space-y-4">
        {items.map((item, i) => (
          <li key={item.nama} className="flex items-center gap-4">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                tone === "good"
                  ? "border-emerald-200 text-emerald-600"
                  : "border-brand-red/30 text-brand-red"
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-brand-ink">{item.nama}</p>
              <p className="text-xs text-brand-muted">{item.keterangan}</p>
            </div>
            <span
              className={`shrink-0 text-sm font-bold ${
                tone === "good" ? "text-emerald-600" : "text-brand-red"
              }`}
            >
              {item.nilai}
            </span>
          </li>
        ))}
      </ol>

      <button className="mt-6 flex items-center gap-1 text-xs font-semibold text-brand-red transition-colors hover:text-brand-red-dark">
        Lihat rumus perhitungan <span className="text-base leading-none">+</span>
      </button>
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
      <p className="mt-2 max-w-2xl text-sm text-brand-muted">
        Kecepatan respons dihitung dari jeda waktu antara aduan masuk dan
        pertama kali ditanggapi oleh dinas terkait (OPD).
      </p>

      <div ref={ref} className="reveal mt-8 grid gap-6 lg:grid-cols-2">
        <OpdList title="OPD Paling Responsif" items={opdPalingResponsif} tone="good" />
        <OpdList title="Perlu Percepatan Respons" items={opdPerluPercepatan} tone="warn" />
      </div>
    </section>
  );
}