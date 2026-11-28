"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { lacakAduanSchema, type LacakAduanInput } from "@/lib/validations/pelapor";

export default function LacakAduan() {
  const [result, setResult] = useState<"idle" | "loading" | "found" | "not-found">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LacakAduanInput>({
    resolver: zodResolver(lacakAduanSchema),
  });

  const onSubmit = async (data: LacakAduanInput) => {
    setResult("loading");
    // Dummy lookup — ganti dengan query Supabase:
    // supabase.from("aduan").select().eq("nomor_aduan", data.idLacak)
    await new Promise((r) => setTimeout(r, 700));
    setResult(data.idLacak.endsWith("28") ? "found" : "not-found");
  };

  return (
    <div className="-mt-2 rounded-xl2 border border-brand-red/15 bg-brand-red/5 p-6 shadow-soft sm:p-8">
      <h2 className="text-lg font-bold tracking-wide text-brand-ink">LACAK ADUAN</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold tracking-wide text-brand-ink/70">
            ID LACAK
          </label>
          <input
            {...register("idLacak")}
            placeholder="Nomor aduan, contoh: 2026000028"
            className="w-full rounded-lg border border-brand-line bg-white px-4 py-3 text-sm transition-colors focus:border-brand-red"
          />
          {errors.idLacak && (
            <p className="mt-1 text-xs text-brand-red">{errors.idLacak.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold tracking-wide text-brand-ink/70">
            4 DIGIT TERAKHIR NO. HP
          </label>
          <input
            {...register("hp4digit")}
            placeholder="4 digit terakhir"
            maxLength={4}
            className="w-full rounded-lg border border-brand-line bg-white px-4 py-3 text-sm transition-colors focus:border-brand-red"
          />
          {errors.hp4digit && (
            <p className="mt-1 text-xs text-brand-red">{errors.hp4digit.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-fit rounded-lg bg-brand-red px-8 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark active:scale-[0.97] disabled:opacity-60"
        >
          {result === "loading" ? "Mencari..." : "Lacak"}
        </button>
      </form>

      <p className="mt-3 text-xs text-brand-muted">
        Nomor aduan tertera pada bukti pengiriman. Cocokkan dengan 4 digit
        terakhir nomor HP yang dipakai saat melapor.
      </p>

      {result === "found" && (
        <div className="mt-4 animate-fade-up rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Aduan ditemukan — status: <strong>Sedang diproses oleh OPD terkait.</strong> (dummy)
        </div>
      )}
      {result === "not-found" && (
        <div className="mt-4 animate-fade-up rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Aduan tidak ditemukan. Periksa kembali nomor aduan dan 4 digit HP Anda.
        </div>
      )}
    </div>
  );
}