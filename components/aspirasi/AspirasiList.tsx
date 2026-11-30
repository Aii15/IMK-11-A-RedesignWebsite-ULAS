"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { aduanRepo, daftarKategori } from "@/lib/aduan";
import type { ListResult } from "@/lib/aduan";
import AspirasiCard from "@/components/aspirasi/AspirasiCard";
import { AspirasiGridSkeleton } from "@/components/aspirasi/Skeletons";

const PER_PAGE_OPTIONS = [10, 20, 50];
const DEFAULT_PER_PAGE = 20;

const tombolOutline =
  "inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-brand-ink bg-white px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-ink hover:text-white";

function PagerButton({
  label,
  ariaLabel,
  disabled,
  onClick,
  bordered = true,
}: {
  label: string;
  ariaLabel: string;
  disabled: boolean;
  onClick: () => void;
  bordered?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={`h-10 cursor-pointer px-3.5 text-sm font-semibold text-brand-muted transition-colors hover:bg-brand-cream hover:text-brand-red disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-brand-muted ${
        bordered ? "border-r border-brand-line" : ""
      }`}
    >
      {label}
    </button>
  );
}

export default function AspirasiList() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Semua kondisi (pencarian, filter, halaman) disimpan di URL supaya tombol
  // "kembali" dari halaman detail membawa pengguna ke hasil yang sama.
  const q = searchParams.get("q") ?? "";
  const kategori = searchParams.get("kategori") ?? "";
  const perParam = Number(searchParams.get("per"));
  const perPage = PER_PAGE_OPTIONS.includes(perParam) ? perParam : DEFAULT_PER_PAGE;
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const [qInput, setQInput] = useState(q);
  const [kategoriInput, setKategoriInput] = useState(kategori);
  const [lanjutanTerbuka, setLanjutanTerbuka] = useState(kategori !== "");
  const [data, setData] = useState<ListResult | null>(null);
  const [gagal, setGagal] = useState(false);

  const ubahUrl = useCallback(
    (patch: Record<string, string | number | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        const kosong =
          value === null ||
          value === "" ||
          (key === "page" && value === 1) ||
          (key === "per" && value === DEFAULT_PER_PAGE);
        if (kosong) params.delete(key);
        else params.set(key, String(value));
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  useEffect(() => {
    let batal = false;
    const muat = () =>
      aduanRepo
        .list({ q, kategori, page, perPage })
        .then((hasil) => {
          if (batal) return;
          setData(hasil);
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
  }, [q, kategori, page, perPage]);

  function cari(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    ubahUrl({ q: qInput.trim(), kategori: kategoriInput, page: 1 });
  }

  function reset() {
    setQInput("");
    setKategoriInput("");
    ubahUrl({ q: null, kategori: null, page: 1 });
  }

  const jumlahHalaman = data ? Math.max(1, Math.ceil(data.total / perPage)) : 1;
  const halaman = data?.page ?? page;
  const dari = data && data.total > 0 ? (halaman - 1) * perPage + 1 : 0;
  const sampai = data ? Math.min(halaman * perPage, data.total) : 0;
  const adaFilter = q !== "" || kategori !== "";

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
        Semua Aspirasi
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-ink/80">
        Aduan publik dari warga Solo beserta status tindak lanjutnya. Gunakan pencarian
        untuk menemukan aduan tertentu.
      </p>

      {/* Panel pencarian */}
      <div className="mt-8 rounded-2xl border border-brand-line bg-white p-4 shadow-soft sm:p-5">
        <form onSubmit={cari} role="search" className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
            placeholder="Cari konten aduan"
            aria-label="Cari konten aduan"
            className="field-input h-11 min-w-[220px] flex-1"
          />
          <button
            type="submit"
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-brand-red px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark active:scale-[0.97]"
          >
            Cari
          </button>
          <button
            type="button"
            aria-expanded={lanjutanTerbuka}
            aria-controls="pencarian-lanjutan"
            onClick={() => setLanjutanTerbuka((v) => !v)}
            className={tombolOutline}
          >
            Pencarian lanjutan
          </button>
          <Link href="/posyandu-plus" className={tombolOutline}>
            Posyandu Plus
          </Link>
          <Link
            href="/rekapitulasi"
            className="inline-flex h-11 items-center px-3 text-sm font-semibold text-brand-red hover:underline"
          >
            Rekapitulasi
          </Link>
        </form>

        {lanjutanTerbuka && (
          <div
            id="pencarian-lanjutan"
            className="mt-4 grid gap-4 border-t border-brand-line pt-4 sm:grid-cols-[minmax(0,320px)_auto] sm:items-end"
          >
            <label className="block text-xs font-semibold text-brand-ink/70">
              Kategori
              <select
                value={kategoriInput}
                onChange={(e) => setKategoriInput(e.target.value)}
                className="field-input mt-1.5"
              >
                <option value="">Semua kategori</option>
                {daftarKategori.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => ubahUrl({ q: qInput.trim(), kategori: kategoriInput, page: 1 })}
                className={tombolOutline}
              >
                Terapkan
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-11 cursor-pointer items-center px-3 text-sm font-semibold text-brand-red hover:underline"
              >
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hasil */}
      <p className="sr-only" aria-live="polite">
        {data ? `${data.total} aduan ditemukan` : "Memuat aduan"}
      </p>

      {gagal && (
        <p role="alert" className="mt-8 rounded-xl bg-brand-red/10 px-5 py-4 text-sm text-brand-red-dark">
          Aduan gagal dimuat. Coba muat ulang halaman.
        </p>
      )}

      {!data && !gagal && <AspirasiGridSkeleton />}

      {data && data.items.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-brand-line px-6 py-14 text-center">
          <p className="text-base text-brand-ink">
            {adaFilter
              ? "Tidak ada aduan yang cocok dengan pencarian Anda."
              : "Belum ada aduan publik."}
          </p>
          {adaFilter && (
            <button
              type="button"
              onClick={reset}
              className="mt-3 cursor-pointer text-sm font-semibold text-brand-red hover:underline"
            >
              Hapus pencarian
            </button>
          )}
        </div>
      )}

      {data && data.items.length > 0 && (
        <ul className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((aduan) => (
            <li key={aduan.id}>
              <AspirasiCard aduan={aduan} />
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      {data && data.total > 0 && (
        <nav
          aria-label="Halaman aduan"
          className="mt-10 flex flex-wrap items-center justify-end gap-4"
        >
          <select
            aria-label="Jumlah aduan per halaman"
            value={perPage}
            onChange={(e) => ubahUrl({ per: Number(e.target.value), page: 1 })}
            className="h-10 cursor-pointer rounded-lg border border-brand-line bg-white px-3 text-sm text-brand-ink"
          >
            {PER_PAGE_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center overflow-hidden rounded-lg border border-brand-line bg-white">
            <PagerButton
              label="«"
              ariaLabel="Halaman pertama"
              disabled={halaman <= 1}
              onClick={() => ubahUrl({ page: 1 })}
            />
            <PagerButton
              label="<"
              ariaLabel="Halaman sebelumnya"
              disabled={halaman <= 1}
              onClick={() => ubahUrl({ page: halaman - 1 })}
            />
            <span className="border-r border-brand-line px-4 text-sm text-brand-muted">
              {dari}-{sampai} dari <strong className="font-bold">{data.total}</strong>
            </span>
            <PagerButton
              label=">"
              ariaLabel="Halaman berikutnya"
              disabled={halaman >= jumlahHalaman}
              onClick={() => ubahUrl({ page: halaman + 1 })}
            />
            <PagerButton
              label="»"
              ariaLabel="Halaman terakhir"
              disabled={halaman >= jumlahHalaman}
              onClick={() => ubahUrl({ page: jumlahHalaman })}
              bordered={false}
            />
          </div>
        </nav>
      )}
    </section>
  );
}