"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Link from "next/link";
import { dataPelaporSchema, type DataPelaporInput } from "@/lib/validations/pelapor";

const steps = [
  { n: 1, label: "Data Pelapor" },
  { n: 2, label: "Detail Aduan" },
  { n: 3, label: "Verifikasi" },
];

const domisiliOptions = [
  "Dalam Kota Surakarta",
  "Luar Kota Surakarta",
];

export default function KirimAspirasi() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState<DataPelaporInput | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DataPelaporInput>({
    resolver: zodResolver(dataPelaporSchema),
  });

  const onSubmit = async (data: DataPelaporInput) => {
    // Dummy submit. Pengganti sungguhan:
    // await supabase.from("aduan").insert({ ...data, ... })
    await new Promise((r) => setTimeout(r, 500));
    setSubmitted(data);
    setStep(2);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-red via-brand-red-dark to-[#7a0f14] py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <div className="animate-fade-up">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            Kirim aspirasi cepat
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
            Isi formulir di samping. Aduan publik dapat dilihat warga lain
            sedangkan aduan privat hanya dapat dilihat Anda dan dinas terkait.
          </p>

          <div className="mt-8 flex items-center gap-4 rounded-xl2 border border-white/25 bg-white/10 p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/15">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M12 2a9 9 0 0 0-9 9v5.5A2.5 2.5 0 0 0 5.5 19H7v-6.5H5v-1.5a7 7 0 0 1 14 0V12h-2V19h1.5a2.5 2.5 0 0 0 2.5-2.5V11a9 9 0 0 0-9-9Z" />
              </svg>
            </div>
            <div className="text-sm">
              <p className="font-semibold">Lapor lewat HP Anda</p>
              <p className="text-white/75">
                Kirim aduan kapan saja lewat aplikasi Solo Destination.
              </p>
              <Link
                href="/unduh"
                className="mt-1 inline-block font-semibold underline decoration-white/40 underline-offset-2 transition-colors hover:text-white"
              >
                Unduh di Google Play &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-xl2 bg-white p-6 text-brand-ink shadow-card sm:p-8">
          <div className="mb-7 flex items-center">
            {steps.map((s, i) => (
              <div key={s.n} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300 ${
                      step >= s.n
                        ? "border-brand-red bg-brand-red text-white"
                        : "border-brand-line text-brand-muted"
                    }`}
                  >
                    {s.n}
                  </div>
                  <span
                    className={`whitespace-nowrap text-[11px] font-semibold ${
                      step >= s.n ? "text-brand-red" : "text-brand-muted"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="mx-2 h-0.5 flex-1 translate-y-[-10px] bg-brand-line">
                    <div
                      className="h-full bg-brand-red transition-all duration-500"
                      style={{ width: step > s.n ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold">Data Pelapor</h3>
                <span className="text-xs text-brand-muted">* Kolom wajib diisi</span>
              </div>
              <p className="mb-5 text-sm text-brand-muted">
                Lengkapi data diri Anda untuk membuat aduan.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Pengirim" required error={errors.nama?.message}>
                    <input
                      {...register("nama")}
                      placeholder="Isi nama Anda"
                      className="field-input"
                    />
                  </Field>
                  <Field label="Jenis Kelamin" required error={errors.jenisKelamin?.message}>
                    <select {...register("jenisKelamin")} defaultValue="" className="field-input">
                      <option value="" disabled>
                        -- Pilih Jenis Kelamin --
                      </option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Email" required error={errors.email?.message}>
                    <input
                      {...register("email")}
                      placeholder="Isi alamat email / surel anda"
                      className="field-input"
                    />
                  </Field>
                  <Field label="Nomor Telepon" required error={errors.nomorTelepon?.message}>
                    <input
                      {...register("nomorTelepon")}
                      placeholder="Isi nomer Telepon/HP"
                      className="field-input"
                    />
                  </Field>
                </div>

                <Field label="Domisili Pengirim" required error={errors.domisili?.message}>
                  <select {...register("domisili")} defaultValue="" className="field-input">
                    <option value="" disabled>
                      -- Pilih Domisili --
                    </option>
                    {domisiliOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Kecamatan" required error={errors.kecamatan?.message}>
                    <input
                      {...register("kecamatan")}
                      placeholder="Kecamatan"
                      className="field-input"
                    />
                  </Field>
                  <Field label="Kelurahan" required error={errors.kelurahan?.message}>
                    <input
                      {...register("kelurahan")}
                      placeholder="Kelurahan"
                      className="field-input"
                    />
                  </Field>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full rounded-lg bg-brand-red py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark active:scale-[0.98] disabled:opacity-60"
                >
                  {isSubmitting ? "Memproses..." : "Lanjut"}
                </button>
              </form>
            </>
          )}

          {step === 2 && submitted && (
            <div className="animate-fade-up py-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-7 w-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Data pelapor tersimpan</h3>
              <p className="mt-2 text-sm text-brand-muted">
                Halo {submitted.nama}, lanjutkan ke langkah &ldquo;Detail Aduan&rdquo; untuk
                menuliskan isi laporan Anda. (langkah ini adalah placeholder &mdash;
                kembangkan sesuai kebutuhan)
              </p>
              <button
                onClick={() => setStep(1)}
                className="mt-5 rounded-full border border-brand-line px-6 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red"
              >
                Kembali ke Data Pelapor
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-brand-ink/70">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-brand-red">{error}</p>}
    </div>
  );
}