"use client";

import { use, useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { aduanRepo, formatWaktu } from "@/lib/aduan";
import type { Aduan } from "@/lib/aduan";
import StatusBadge from "@/components/aspirasi/StatusBadge";
import KomentarPublik from "@/components/aspirasi/KomentarPublik";
import { DetailSkeleton } from "@/components/aspirasi/Skeletons";

const kartu = "rounded-2xl border border-brand-line bg-white p-6 shadow-soft sm:p-7";
const tombolBagikan =
  "inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-brand-line bg-white px-4 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red";

function InfoCard({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className={kartu}>
      <h2 className="flex items-center gap-3 text-xl font-semibold text-brand-ink">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-brand-red" />
        {judul}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bintang({ nilai }: { nilai: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Penilaian ${nilai.toFixed(2)} dari 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`h-8 w-8 ${i < Math.round(nilai) ? "text-amber-400" : "text-neutral-400"}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function AspirasiDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  // undefined = sedang dimuat, null = tidak ditemukan
  const [aduan, setAduan] = useState<Aduan | null | undefined>(undefined);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    let batal = false;
    const muat = () =>
      aduanRepo
        .get(id)
        .then((hasil) => {
          if (batal) return;
          setAduan(hasil);
          setGagal(false);
        })
        .catch(() => {
          if (!batal) setGagal(true);
        });

    muat();
    const berhenti = aduanRepo.subscribe(muat);
    return () => {
      batal = true;
      berhenti();
    };
  }, [id]);

  if (aduan === undefined && gagal) {
    return (
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
          Aspirasi gagal dimuat
        </h1>
        <p role="alert" className="mt-3 text-base text-brand-ink/80">
          Terjadi masalah saat mengambil data. Periksa koneksi Anda lalu muat ulang halaman.
        </p>
        <Link
          href="/aspirasi"
          className="mt-6 inline-flex h-11 items-center rounded-lg bg-brand-red px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Kembali ke semua aspirasi
        </Link>
      </section>
    );
  }

  if (aduan === undefined) return <DetailSkeleton />;

  if (aduan === null) {
    return (
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
          Aspirasi tidak ditemukan
        </h1>
        <p className="mt-3 text-base text-brand-ink/80">
          Nomor aduan {id} tidak ada atau belum dipublikasikan.
        </p>
        <Link
          href="/aspirasi"
          className="mt-6 inline-flex h-11 items-center rounded-lg bg-brand-red px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Kembali ke semua aspirasi
        </Link>
      </section>
    );
  }

  const bagikanEmail = () => {
    const subject = encodeURIComponent(aduan.judul);
    const body = encodeURIComponent(`${aduan.judul}\n\n${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <Link
        href="/aspirasi"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:underline"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
          <path d="M16 10H4m0 0 5-5m-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Semua aspirasi
      </Link>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
        {aduan.judul}
      </h1>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Kolom kiri */}
        <div className="space-y-6">
          <article className={kartu}>
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 font-mono text-sm text-brand-muted">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                  <path d="M5 2h7l4 4v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" strokeLinejoin="round" />
                  <path d="M7 10h6M7 13h6M7 7h3" strokeLinecap="round" />
                </svg>
                ID. {aduan.id}
              </p>
              <StatusBadge status={aduan.status} />
            </div>

            <p className="mt-4 text-sm text-brand-muted sm:text-base">
              Oleh <strong className="font-semibold text-brand-ink">{aduan.pelapor}</strong>
              {" · "}
              {formatWaktu(aduan.createdAt, true)}
            </p>

            <p className="mt-5 whitespace-pre-line text-base leading-8 text-brand-ink sm:text-lg sm:leading-9">
              {aduan.isi}
            </p>
            <p className="mt-3 font-mono text-sm text-brand-muted">{aduan.telepon}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-brand-line pt-5">
              <span className="text-sm font-semibold text-brand-muted">Bagikan</span>
              <button type="button" onClick={bagikanEmail} className={tombolBagikan}>
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                  <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" />
                  <path d="m3 5.5 7 5 7-5" strokeLinejoin="round" />
                </svg>
                Email
              </button>
              <button type="button" onClick={() => window.print()} className={tombolBagikan}>
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                  <path d="M6 7V3h8v4M6 14H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2" strokeLinejoin="round" />
                  <rect x="6" y="11" width="8" height="6" />
                </svg>
                Cetak
              </button>
            </div>
          </article>

          <article className={`${kartu} sm:pt-10`}>
            <h2 className="px-1 text-sm font-semibold text-brand-red">Respon Aspirasi</h2>
            <div className="mt-2.5 border-b border-brand-line" />

            <div className="mt-6 flex items-center gap-4">
              <Bintang nilai={aduan.rating} />
              <span className="font-mono text-sm font-bold text-brand-muted">
                {aduan.rating.toFixed(2)}/5
              </span>
            </div>

            {aduan.respon.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-brand-line px-6 py-8 text-center text-base text-brand-muted">
                Belum ada respon.
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {aduan.respon.map((r) => (
                  <li key={r.id} className="rounded-xl border border-brand-line bg-brand-cream/50 p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-brand-ink">{r.oleh}</span>
                      <time dateTime={r.createdAt} className="font-mono text-xs text-brand-muted">
                        {formatWaktu(r.createdAt)}
                      </time>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink/90">{r.isi}</p>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </div>

        {/* Kolom kanan */}
        <aside className="space-y-6">
          <InfoCard judul="Kategori">
            <p className="font-semibold text-brand-ink">{aduan.kategori}</p>
            <p className="mt-0.5 text-brand-muted">Melalui {aduan.sumber}</p>
          </InfoCard>

          <InfoCard judul="Disposisi">
            {aduan.disposisi ? (
              <p className="text-brand-ink">
                Didelegasikan ke <strong className="font-semibold">{aduan.disposisi}</strong>
              </p>
            ) : (
              <p className="text-brand-muted">Belum didisposisikan.</p>
            )}
          </InfoCard>

          <InfoCard judul="Lokasi">
            <dl className="space-y-3.5 text-base">
              {[
                ["Kecamatan", aduan.kecamatan],
                ["Kelurahan", aduan.kelurahan],
                ["Alamat", aduan.alamat],
              ].map(([label, nilai]) => (
                <div key={label} className="flex flex-wrap gap-x-4">
                  <dt className="font-medium text-brand-muted">{label}</dt>
                  {nilai && <dd className="font-semibold text-brand-ink">{nilai}</dd>}
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-brand-muted">
              Titik koordinat tidak lengkap, peta tidak dapat ditampilkan.
            </p>
          </InfoCard>

          <InfoCard judul="Komentar publik">
            <KomentarPublik aduanId={aduan.id} />
          </InfoCard>
        </aside>
      </div>
    </section>
  );
}