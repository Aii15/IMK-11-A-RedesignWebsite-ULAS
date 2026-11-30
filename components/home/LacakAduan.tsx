"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Link from "next/link";
import { aduanRepo, formatWaktu, KODE_TERLALU_BANYAK_PERCOBAAN } from "@/lib/aduan";
import type { Aduan, StatusAduan } from "@/lib/aduan";
import StatusBadge from "@/components/aspirasi/StatusBadge";
import { lacakAduanSchema, type LacakAduanInput } from "@/lib/validations/pelapor";

type Hasil =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ditemukan"; aduan: Aduan }
  | { status: "tidak-ditemukan" }
  | { status: "dibatasi" }
  | { status: "gagal" };

const TAHAP: { status: StatusAduan; label: string }[] = [
  { status: "masuk", label: "Masuk" },
  { status: "process", label: "Diproses" },
  { status: "selesai", label: "Selesai" },
];

export default function LacakAduan() {
  const [hasil, setHasil] = useState<Hasil>({ status: "idle" });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LacakAduanInput>({
    resolver: zodResolver(lacakAduanSchema),
  });

  const onSubmit = async (data: LacakAduanInput) => {
    setHasil({ status: "loading" });
    try {
      const aduan = await aduanRepo.lacak(data.idLacak.trim(), data.hp4digit.trim());
      setHasil(aduan ? { status: "ditemukan", aduan } : { status: "tidak-ditemukan" });
    } catch (e) {
      setHasil(
        e instanceof Error && e.message === KODE_TERLALU_BANYAK_PERCOBAAN
          ? { status: "dibatasi" }
          : { status: "gagal" },
      );
    }
  };

  return (
    <div className="-mt-2 rounded-xl2 border border-brand-red/15 bg-brand-red/5 p-6 shadow-soft sm:p-8">
      <h2 className="text-lg font-bold tracking-wide text-brand-ink">LACAK ADUAN</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div>
          <label
            htmlFor="lacak-id"
            className="mb-1.5 block text-sm font-semibold tracking-wide text-brand-ink/70"
          >
            ID LACAK
          </label>
          <input
            id="lacak-id"
            {...register("idLacak")}
            inputMode="numeric"
            placeholder="Nomor aduan, contoh: 2026000028"
            className="w-full rounded-lg border border-brand-line bg-white px-4 py-3 text-base transition-colors focus:border-brand-red"
          />
          {errors.idLacak && (
            <p role="alert" className="mt-1 text-sm text-brand-red">
              {errors.idLacak.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lacak-hp"
            className="mb-1.5 block text-sm font-semibold tracking-wide text-brand-ink/70"
          >
            4 DIGIT TERAKHIR NO. HP
          </label>
          <input
            id="lacak-hp"
            {...register("hp4digit")}
            inputMode="numeric"
            placeholder="4 digit terakhir"
            maxLength={4}
            className="w-full rounded-lg border border-brand-line bg-white px-4 py-3 text-base transition-colors focus:border-brand-red"
          />
          {errors.hp4digit && (
            <p role="alert" className="mt-1 text-sm text-brand-red">
              {errors.hp4digit.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-fit cursor-pointer rounded-lg bg-brand-red px-8 py-3 text-base font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark active:scale-[0.97] disabled:opacity-60"
        >
          {hasil.status === "loading" ? "Mencari..." : "Lacak"}
        </button>
      </form>

      <p className="mt-3 text-sm text-brand-muted">
        Nomor aduan tertera pada bukti pengiriman. Cocokkan dengan 4 digit
        terakhir nomor HP yang dipakai saat melapor.
      </p>
      {process.env.NODE_ENV !== "production" && (
        <p className="mt-1 text-xs text-brand-muted">
          Mode uji: coba nomor 2026008072 dengan 4 digit 0000 (data contoh).
        </p>
      )}

      <div role="status" aria-live="polite">
        {hasil.status === "ditemukan" && <HasilAduan aduan={hasil.aduan} />}

        {hasil.status === "tidak-ditemukan" && (
          <div className="mt-4 animate-fade-up rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Aduan tidak ditemukan. Periksa kembali nomor aduan dan 4 digit HP Anda.
          </div>
        )}

        {hasil.status === "dibatasi" && (
          <div className="mt-4 animate-fade-up rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Terlalu banyak percobaan untuk nomor aduan ini. Coba lagi dalam 15 menit.
          </div>
        )}

        {hasil.status === "gagal" && (
          <div className="mt-4 animate-fade-up rounded-lg border border-brand-red/30 bg-brand-red/10 px-4 py-3 text-sm text-brand-red-dark">
            Aduan gagal dilacak. Periksa koneksi Anda lalu coba lagi.
          </div>
        )}
      </div>
    </div>
  );
}

function HasilAduan({ aduan }: { aduan: Aduan }) {
  const posisi = TAHAP.findIndex((t) => t.status === aduan.status);

  return (
    <div className="mt-5 animate-fade-up rounded-xl2 border border-brand-line bg-white p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-sm text-brand-muted">ID. {aduan.id}</p>
        <StatusBadge status={aduan.status} />
      </div>

      <h3 className="mt-3 text-lg font-bold text-brand-ink">{aduan.judul}</h3>
      <p className="mt-1 text-sm text-brand-muted">
        {aduan.kategori} · {formatWaktu(aduan.createdAt, true)}
      </p>

      <ol className="mt-5 grid grid-cols-3 gap-2" aria-label="Tahapan aduan">
        {TAHAP.map((t, i) => (
          <li
            key={t.status}
            aria-current={i === posisi ? "step" : undefined}
            className="text-center"
          >
            <div
              className={`h-1.5 rounded-full ${i <= posisi ? "bg-brand-red" : "bg-brand-line"}`}
            />
            <p
              className={`mt-2 text-xs font-semibold ${
                i <= posisi ? "text-brand-red" : "text-brand-muted"
              }`}
            >
              {t.label}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-5 text-sm text-brand-ink">
        {aduan.disposisi ? (
          <>
            Didelegasikan ke <strong className="font-semibold">{aduan.disposisi}</strong>
          </>
        ) : (
          "Belum didisposisikan ke dinas."
        )}
      </p>

      {aduan.respon.length > 0 ? (
        <div className="mt-4 space-y-3">
          <h4 className="text-sm font-bold text-brand-ink">Respon dinas</h4>
          {aduan.respon.map((r) => (
            <div key={r.id} className="rounded-lg border border-brand-line bg-brand-cream/50 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-brand-ink">{r.oleh}</span>
                <time dateTime={r.createdAt} className="font-mono text-xs text-brand-muted">
                  {formatWaktu(r.createdAt)}
                </time>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-ink/90">{r.isi}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-brand-muted">Belum ada respon dari dinas.</p>
      )}

      <div className="mt-5 border-t border-brand-line pt-4 text-sm">
        {aduan.sifat === "publik" ? (
          <Link
            href={`/aspirasi/${aduan.id}`}
            className="font-semibold text-brand-red hover:underline"
          >
            Lihat detail aduan &rarr;
          </Link>
        ) : (
          <p className="text-brand-muted">
            Aduan privat: hanya Anda dan dinas terkait yang dapat melihatnya.
          </p>
        )}
      </div>
    </div>
  );
}