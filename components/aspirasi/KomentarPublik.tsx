"use client";

import { useCallback, useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { aduanRepo, formatWaktu } from "@/lib/aduan";
import type { Komentar } from "@/lib/aduan";
import { komentarSchema, type KomentarInput } from "@/lib/validations/komentar";

type Tab = "daftar" | "form";

export default function KomentarPublik({ aduanId }: { aduanId: string }) {
  const [tab, setTab] = useState<Tab>("daftar");
  const [komentar, setKomentar] = useState<Komentar[] | null>(null);
  const [terkirim, setTerkirim] = useState(false);
  const [gagalMuat, setGagalMuat] = useState(false);
  const [gagalKirim, setGagalKirim] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KomentarInput>({
    resolver: zodResolver(komentarSchema),
    defaultValues: { nama: "", isi: "" },
  });

  useEffect(() => {
    let batal = false;
    const muat = () =>
      aduanRepo
        .listKomentar(aduanId)
        .then((hasil) => {
          if (batal) return;
          setKomentar(hasil);
          setGagalMuat(false);
        })
        .catch(() => {
          if (!batal) setGagalMuat(true);
        });

    muat();
    const berhenti = aduanRepo.subscribe(muat);
    return () => {
      batal = true;
      berhenti();
    };
  }, [aduanId]);

  const kirim = useCallback(
    async (data: KomentarInput) => {
      setGagalKirim(null);
      try {
        await aduanRepo.addKomentar(aduanId, data);
        reset();
        setTerkirim(true);
        setTab("daftar");
      } catch (e) {
        setGagalKirim(e instanceof Error ? e.message : "Komentar gagal dikirim. Coba lagi.");
      }
    },
    [aduanId, reset],
  );

  const tabClass = (aktif: boolean) =>
    `-mb-px cursor-pointer border-b-2 px-1 pb-2.5 text-sm font-semibold transition-colors ${
      aktif
        ? "border-brand-red text-brand-red"
        : "border-transparent text-brand-ink/80 hover:text-brand-red"
    }`;

  return (
    <div>
      <div role="tablist" aria-label="Komentar" className="flex gap-6 border-b border-brand-line">
        <button
          type="button"
          role="tab"
          id="tab-komentar-daftar"
          aria-selected={tab === "daftar"}
          aria-controls="panel-komentar"
          onClick={() => setTab("daftar")}
          className={tabClass(tab === "daftar")}
        >
          Komentar Publik
        </button>
        <button
          type="button"
          role="tab"
          id="tab-komentar-form"
          aria-selected={tab === "form"}
          aria-controls="panel-komentar"
          onClick={() => {
            setTerkirim(false);
            setGagalKirim(null);
            setTab("form");
          }}
          className={tabClass(tab === "form")}
        >
          Berikan Komentar
        </button>
      </div>

      <div id="panel-komentar" role="tabpanel" className="pt-4">
        {tab === "daftar" && (
          <>
            {terkirim && (
              <p
                role="status"
                className="mb-3 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700"
              >
                Komentar Anda tersimpan.
              </p>
            )}

            {komentar === null && !gagalMuat && (
              <p className="py-3 text-center text-sm text-brand-muted">Memuat komentar...</p>
            )}

            {komentar === null && gagalMuat && (
              <p role="alert" className="py-3 text-center text-sm text-brand-red">
                Komentar gagal dimuat. Coba muat ulang halaman.
              </p>
            )}

            {komentar !== null && komentar.length === 0 && (
              <p className="py-3 text-center text-base text-brand-ink">-- Belum ada komentar --</p>
            )}

            {komentar !== null && komentar.length > 0 && (
              <ul className="divide-y divide-brand-line">
                {komentar.map((k) => (
                  <li key={k.id} className="py-3.5 first:pt-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-bold text-brand-ink">{k.nama}</span>
                      <time
                        dateTime={k.createdAt}
                        className="shrink-0 font-mono text-xs text-brand-muted"
                      >
                        {formatWaktu(k.createdAt)}
                      </time>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-brand-ink/90">
                      {k.isi}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {tab === "form" && (
          <form onSubmit={handleSubmit(kirim)} noValidate className="space-y-4">
            <div>
              <label htmlFor="komentar-nama" className="mb-1.5 block text-xs font-semibold text-brand-ink/70">
                Nama <span className="text-brand-red">*</span>
              </label>
              <input
                id="komentar-nama"
                {...register("nama")}
                autoComplete="name"
                placeholder="Isi nama Anda"
                aria-invalid={!!errors.nama}
                className="field-input"
              />
              {errors.nama && <p className="mt-1 text-xs text-brand-red">{errors.nama.message}</p>}
            </div>

            <div>
              <label htmlFor="komentar-isi" className="mb-1.5 block text-xs font-semibold text-brand-ink/70">
                Komentar <span className="text-brand-red">*</span>
              </label>
              <textarea
                id="komentar-isi"
                {...register("isi")}
                rows={4}
                placeholder="Tulis komentar Anda"
                aria-invalid={!!errors.isi}
                className="field-input"
              />
              {errors.isi && <p className="mt-1 text-xs text-brand-red">{errors.isi.message}</p>}
            </div>

            {gagalKirim && (
              <p role="alert" className="rounded-lg bg-brand-red/10 px-4 py-2.5 text-sm text-brand-red-dark">
                {gagalKirim}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 cursor-pointer items-center rounded-lg bg-brand-red px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark active:scale-[0.97] disabled:opacity-60"
            >
              {isSubmitting ? "Mengirim..." : "Kirim komentar"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}