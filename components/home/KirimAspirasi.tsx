"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { aduanRepo, daftarKategori } from "@/lib/aduan";
import type { Aduan } from "@/lib/aduan";
import { formAduanSchema, type FormAduanInput } from "@/lib/validations/aduan";

const steps = [
  { n: 1, label: "Data Pelapor" },
  { n: 2, label: "Detail Aduan" },
  { n: 3, label: "Verifikasi" },
];

const domisiliOptions = [
  "Dalam Kota Surakarta",
  "Luar Kota Surakarta",
];

// Kolom yang divalidasi sebelum boleh pindah dari tiap langkah
const stepFields: (keyof FormAduanInput)[][] = [
  ["nama", "jenisKelamin", "email", "nomorTelepon", "domisili", "kecamatan", "kelurahan"],
  ["kategori", "judul", "isi", "sifat"],
  ["benar"],
];

const stepHints = [
  "Lengkapi data diri Anda untuk membuat aduan.",
  "Ceritakan masalahnya sejelas mungkin.",
  "Periksa kembali data Anda sebelum dikirim.",
];

export default function KirimAspirasi() {
  const [step, setStep] = useState(1);
  const [terkirim, setTerkirim] = useState<{ aduan: Aduan; hp4: string } | null>(null);
  const [gagal, setGagal] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormAduanInput>({
    resolver: zodResolver(formAduanSchema),
    mode: "onTouched",
    defaultValues: { sifat: "publik", benar: false },
  });

  const values = useWatch({ control });

  const lanjut = async () => {
    const valid = await trigger(stepFields[step - 1]);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async (data: FormAduanInput) => {
    setGagal(null);
    try {
      const aduan = await aduanRepo.create({
        kategori: data.kategori,
        judul: data.judul,
        isi: data.isi,
        pelapor: data.nama,
        jenisKelamin: data.jenisKelamin,
        email: data.email,
        telepon: data.nomorTelepon,
        domisili: data.domisili,
        kecamatan: data.kecamatan,
        kelurahan: data.kelurahan,
        sifat: data.sifat,
      });
      setTerkirim({ aduan, hp4: data.nomorTelepon.replace(/\D/g, "").slice(-4) });
      reset({ sifat: "publik", benar: false });
    } catch (e) {
      setGagal(e instanceof Error ? e.message : "Aduan gagal dikirim. Coba lagi.");
    }
  };

  const kirimLagi = () => {
    setTerkirim(null);
    setGagal(null);
    setStep(1);
  };

  return (
    <section
      id="kirim-aspirasi"
      className="relative overflow-hidden bg-gradient-to-br from-brand-red via-brand-red-dark to-[#7a0f14] py-16 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        {/* Left copy */}
        <div className="animate-fade-up">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            Kirim aspirasi cepat
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-white/85">
            Isi formulir di samping. Aduan publik dapat dilihat warga lain
            sedangkan aduan privat hanya dapat dilihat Anda dan dinas terkait.
          </p>

          <div className="mt-8 rounded-xl2 border border-white/25 bg-white/10 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-white/15">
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

        {/* Right form card */}
        <div className="rounded-xl2 bg-white p-6 text-brand-ink shadow-card sm:p-8">
          {terkirim ? (
            <div role="status" aria-live="polite" className="animate-fade-up py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-7 w-7" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Aduan berhasil dikirim</h3>
              <p className="mt-2 text-sm text-brand-muted">
                Simpan nomor aduan berikut. Anda membutuhkannya bersama 4 digit terakhir
                nomor HP ({terkirim.hp4}) untuk melacak aduan.
              </p>
              <p className="mt-4 rounded-lg bg-brand-cream px-4 py-3 font-mono text-2xl font-bold tracking-wide text-brand-red">
                {terkirim.aduan.id}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {terkirim.aduan.sifat === "publik" && (
                  <Link
                    href={`/aspirasi/${terkirim.aduan.id}`}
                    className="rounded-full bg-brand-red px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
                  >
                    Lihat aduan saya
                  </Link>
                )}
                <button
                  type="button"
                  onClick={kirimLagi}
                  className="cursor-pointer rounded-full border border-brand-line px-6 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  Kirim aduan lain
                </button>
              </div>
              {terkirim.aduan.sifat === "privat" && (
                <p className="mt-4 text-xs text-brand-muted">
                  Aduan privat tidak tampil di daftar aspirasi publik.
                </p>
              )}
            </div>
          ) : (
            <>
              {/* Stepper */}
              <div className="mb-7 flex items-center">
                {steps.map((s, i) => (
                  <div key={s.n} className="flex flex-1 items-center last:flex-none">
                    <div className="flex flex-col items-center gap-1.5">
                      <div
                        aria-current={step === s.n ? "step" : undefined}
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

              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold">{steps[step - 1].label}</h3>
                <span className="text-xs text-brand-muted">* Kolom wajib diisi</span>
              </div>
              <p className="mb-5 text-sm text-brand-muted">{stepHints[step - 1]}</p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                {step === 1 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Pengirim" required error={errors.nama?.message}>
                        <input
                          {...register("nama")}
                          autoComplete="name"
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
                          type="email"
                          autoComplete="email"
                          placeholder="Isi alamat email / surel anda"
                          className="field-input"
                        />
                      </Field>
                      <Field label="Nomor Telepon" required error={errors.nomorTelepon?.message}>
                        <input
                          {...register("nomorTelepon")}
                          type="tel"
                          autoComplete="tel"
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
                  </>
                )}

                {step === 2 && (
                  <>
                    <Field label="Kategori Aduan" required error={errors.kategori?.message}>
                      <select {...register("kategori")} defaultValue="" className="field-input">
                        <option value="" disabled>
                          -- Pilih Kategori --
                        </option>
                        {daftarKategori.map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="Judul Aduan" required error={errors.judul?.message}>
                      <input
                        {...register("judul")}
                        placeholder="Contoh: Lampu jalan mati di Jl. Slamet Riyadi"
                        className="field-input"
                      />
                    </Field>

                    <Field label="Isi Aduan" required error={errors.isi?.message}>
                      <textarea
                        {...register("isi")}
                        rows={5}
                        placeholder="Ceritakan apa yang terjadi, di mana, dan sejak kapan."
                        className="field-input"
                      />
                      <span className="mt-1 block text-right text-[11px] text-brand-muted">
                        {values.isi?.length ?? 0}/2000
                      </span>
                    </Field>

                    <fieldset>
                      <legend className="mb-1.5 text-xs font-semibold text-brand-ink/70">
                        Siapa yang boleh melihat aduan ini?
                      </legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          { v: "publik", t: "Publik", d: "Dapat dilihat dan dipantau semua warga." },
                          { v: "privat", t: "Privat", d: "Hanya Anda dan dinas terkait." },
                        ].map((o) => (
                          <label
                            key={o.v}
                            className="flex cursor-pointer gap-3 rounded-lg border border-brand-line p-3.5 transition-colors has-[:checked]:border-brand-red has-[:checked]:bg-brand-cream"
                          >
                            <input
                              type="radio"
                              value={o.v}
                              {...register("sifat")}
                              className="mt-1 accent-brand-red"
                            />
                            <span>
                              <span className="block text-sm font-semibold">{o.t}</span>
                              <span className="block text-xs text-brand-muted">{o.d}</span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </>
                )}

                {step === 3 && (
                  <>
                    <dl className="divide-y divide-brand-line rounded-lg border border-brand-line text-sm">
                      {[
                        ["Pengirim", values.nama],
                        ["Email", values.email],
                        ["Nomor telepon", values.nomorTelepon],
                        ["Domisili", values.domisili],
                        ["Kecamatan / Kelurahan", `${values.kecamatan ?? ""} / ${values.kelurahan ?? ""}`],
                        ["Kategori", values.kategori],
                        ["Judul", values.judul],
                        ["Visibilitas", values.sifat === "privat" ? "Privat" : "Publik"],
                      ].map(([k, v]) => (
                        <div key={k} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[150px_1fr]">
                          <dt className="text-brand-muted">{k}</dt>
                          <dd className="break-words font-medium">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-xs text-brand-muted">
                      Email dan nomor telepon tidak ditampilkan ke publik. Pada aduan
                      publik, nomor telepon hanya tampil dengan 4 digit terakhir disamarkan.
                    </p>

                    <label className="flex cursor-pointer items-start gap-3 text-sm">
                      <input type="checkbox" {...register("benar")} className="mt-0.5 h-4 w-4 accent-brand-red" />
                      Data yang saya isi sudah benar dan dapat dipertanggungjawabkan.
                    </label>
                    {errors.benar && (
                      <p role="alert" className="text-xs text-brand-red">
                        {errors.benar.message}
                      </p>
                    )}

                    {gagal && (
                      <p role="alert" className="rounded-lg bg-brand-red/10 px-4 py-3 text-sm text-brand-red-dark">
                        {gagal}
                      </p>
                    )}
                  </>
                )}

                <div className="mt-2 flex gap-3">
                  {step > 1 && (
                    <button
                      key="kembali"
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      className="cursor-pointer rounded-lg border border-brand-line px-6 py-3.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red"
                    >
                      Kembali
                    </button>
                  )}
                  {step < 3 ? (
                    <button
                      key="lanjut"
                      type="button"
                      onClick={lanjut}
                      className="flex-1 cursor-pointer rounded-lg bg-brand-red py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark active:scale-[0.98]"
                    >
                      Lanjut
                    </button>
                  ) : (
                    <button
                      key="kirim"
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 cursor-pointer rounded-lg bg-brand-red py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark active:scale-[0.98] disabled:opacity-60"
                    >
                      {isSubmitting ? "Mengirim..." : "Kirim aduan"}
                    </button>
                  )}
                </div>
              </form>
            </>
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
  children: ReactNode;
}) {
  return (
    <div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-brand-ink/70">
          {label} {required && <span className="text-brand-red">*</span>}
        </span>
        {children}
      </label>
      {error && (
        <p role="alert" className="mt-1 text-xs text-brand-red">
          {error}
        </p>
      )}
    </div>
  );
}