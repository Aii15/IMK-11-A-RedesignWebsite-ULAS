"use client";

import Link from "next/link";
import { aduanTerbaru } from "@/lib/data/dummy";
import { useReveal } from "@/lib/hooks/useReveal";

export default function AduanTerbaru() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-extrabold text-brand-ink sm:text-3xl">
        Aduan terbaru dari warga Solo
      </h2>
      <p className="mt-2 max-w-xl text-base text-brand-muted">
        Aduan bersifat publik yang baru saja masuk dan dapat dipantau siapa saja.
      </p>

      <div ref={ref} className="reveal mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {aduanTerbaru.map((aduan, i) => (
          <Link
            key={aduan.id}
            href={`/aspirasi/${aduan.id}`}
            style={{ transitionDelay: `${i * 70}ms` }}
            className="group flex flex-col rounded-xl2 border border-brand-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-brand-red">{aduan.kategori}</span>
              <span className="text-brand-muted">{aduan.tanggal}</span>
            </div>
            <h3 className="mt-3 text-lg font-bold leading-snug text-brand-ink transition-colors group-hover:text-brand-red">
              {aduan.judul}
            </h3>
            <p className="mt-2 line-clamp-3 flex-1 text-base leading-relaxed text-brand-muted">
              {aduan.excerpt}
            </p>
            <div className="mt-4 border-t border-brand-line pt-3 text-base font-medium text-brand-ink/80">
              {aduan.pelapor}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/aspirasi"
          className="rounded-full border border-brand-ink/15 px-7 py-3 text-base font-semibold text-brand-ink transition-all duration-300 hover:border-brand-red hover:text-brand-red"
        >
          Lihat aduan lainnya
        </Link>
      </div>
    </section>
  );
}