"use client";

import { Fragment, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    title: "Pantau Setiap Tahap Laporan",
    // Placeholder graphic — drop your own photo at public/images/hero-1.jpg
    // and swap the src below (any image works; aspect ratio ~16:10 is best).
    image: "/images/hero-placeholder.svg",
    steps: [
      { label: "Input Laporan", desc: "Laporan pengaduan diterima melalui permohonan informasi SMS atau website ULAS/ASPIRASI." },
      { label: "Verifikasi Laporan", desc: "Verifikasi laporan yang relevan dengan oleh administrator ULAS/ASPIRASI." },
      { label: "Disposisi Laporan", desc: "Disposisi laporan ke Kementerian/Lembaga atau Pemerintah Daerah terkait." },
      { label: "Tindak Lanjut", desc: "Tindak lanjut dari Lembaga/Pemerintah Daerah terkait langsung disampaikan ke pelapor." },
    ],
  },
  {
    title: "Transparan Dari Awal Hingga Selesai",
    // Placeholder graphic — drop your own photo at public/images/hero-2.jpg
    image: "/images/hero-placeholder-2.svg",
    steps: [
      { label: "Aduan Masuk", desc: "Setiap aduan tercatat dengan nomor unik yang bisa Anda lacak kapan saja." },
      { label: "Diteruskan ke OPD", desc: "Aduan diteruskan ke dinas terkait sesuai kategori layanan." },
      { label: "Dikerjakan", desc: "OPD menindaklanjuti dan mencatat progres penanganan." },
      { label: "Selesai & Dilaporkan", desc: "Status akhir dan bukti penanganan dikirim kembali ke Anda." },
    ],
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 lg:px-8 lg:pb-20 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-20">
        {/* Left copy */}
        <div className="animate-fade-up">
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-ink sm:text-5xl lg:text-6xl">
            Sampaikan suara Anda,{" "}
            <span className="italic font-extrabold text-brand-red">kami rawat</span>{" "}
            kotanya.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-brand-muted">
            Laporkan jalan rusak, layanan yang lambat, atau aspirasi untuk
            lingkungan Anda, lalu pantau langsung sampai mana ditindaklanjuti
            oleh dinas terkait.
          </p>
          <Link
            href="/kirim-aspirasi"
            className="mt-9 inline-flex items-center justify-center rounded-full bg-brand-red px-8 py-4 text-base font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark hover:shadow-card active:scale-[0.97]"
          >
            Kirim aduan baru
          </Link>
        </div>

        {/* Right carousel card */}
        <div className="relative w-full overflow-hidden rounded-xl2 shadow-card">
          {/* Semua slide ditumpuk di satu sel grid, jadi tinggi kartu mengikuti
              slide yang paling tinggi dan teks tidak pernah terpotong. */}
          <div className="relative grid min-h-[400px] overflow-hidden bg-gradient-to-br from-brand-maroon via-[#5c171b] to-brand-maroon-dark sm:min-h-[430px] lg:min-h-[470px]">
            {/* Background placeholder graphic — replace /public/images/hero-1.jpg
                and hero-2.jpg with your own photos, same filenames, and this
                keeps working with zero code changes. */}
            {slides.map((slide, i) => (
              <Image
                key={slide.image}
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                className={`object-cover transition-opacity duration-700 ease-in-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            {/* Lapisan gelap tipis supaya teks putih tetap terbaca di atas foto */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />

            {slides.map((slide, i) => (
              <div
                key={slide.title}
                aria-hidden={i !== active}
                className={`relative z-10 col-start-1 row-start-1 flex flex-col justify-between gap-6 p-6 text-white transition-opacity duration-700 ease-in-out sm:gap-8 sm:p-7 lg:p-8 ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {/* Baris ikon langkah */}
                <div className="flex items-start justify-between gap-1 sm:gap-2">
                  {slide.steps.map((s, idx) => (
                    <Fragment key={s.label}>
                      <div className="flex flex-1 flex-col items-center gap-2.5 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur sm:h-12 sm:w-12">
                          <div className="h-4 w-4 rounded-full bg-white/80 sm:h-5 sm:w-5" />
                        </div>
                        <span className="text-xs font-bold uppercase leading-snug tracking-wide sm:text-sm">
                          {s.label}
                        </span>
                      </div>
                      {idx < slide.steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mt-3 text-lg text-white/50 sm:mt-3.5 sm:text-xl"
                        >
                          &rarr;
                        </span>
                      )}
                    </Fragment>
                  ))}
                </div>

                {/* Deskripsi bernomor */}
                <div className="rounded-2xl bg-black/35 p-4 backdrop-blur-sm sm:p-5">
                  <ol className="space-y-3">
                    {slide.steps.map((s, idx) => (
                      <li
                        key={s.label}
                        className="flex gap-3 text-sm leading-relaxed text-white/95 sm:text-base"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                          {idx + 1}
                        </span>
                        <span>{s.desc}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2.5 bg-white py-3.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Tampilkan slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-brand-red" : "w-2 bg-brand-line"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}