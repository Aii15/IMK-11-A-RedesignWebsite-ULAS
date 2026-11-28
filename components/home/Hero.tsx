"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    title: "Pantau Setiap Tahap Laporan",
    steps: [
      { label: "Input Laporan", desc: "Laporan pengaduan diterima melalui permohonan informasi SMS atau website ULAS/ASPIRASI." },
      { label: "Verifikasi Laporan", desc: "Verifikasi laporan yang relevan dengan oleh administrator ULAS/ASPIRASI." },
      { label: "Disposisi Laporan", desc: "Disposisi laporan ke Kementerian/Lembaga atau Pemerintah Daerah terkait." },
      { label: "Tindak Lanjut", desc: "Tindak lanjut dari Lembaga/Pemerintah Daerah terkait langsung disampaikan ke pelapor." },
    ],
  },
  {
    title: "Transparan Dari Awal Hingga Selesai",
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
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="animate-fade-up">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-5xl">
            Sampaikan suara Anda,{" "}
            <span className="font-serif italic font-semibold text-brand-red">kami rawat</span>{" "}
            kotanya.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-brand-muted">
            Laporkan jalan rusak, layanan yang lambat, atau aspirasi untuk
            lingkungan Anda, lalu pantau langsung sampai mana ditindaklanjuti
            oleh dinas terkait.
          </p>
          <Link
            href="/kirim-aspirasi"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-brand-red-dark hover:shadow-card active:scale-[0.97]"
          >
            Kirim aduan baru
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-xl2 shadow-card">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-brand-maroon via-[#5c171b] to-brand-maroon-dark">
            <svg
              viewBox="0 0 800 300"
              className="absolute bottom-0 left-0 h-2/3 w-full opacity-30"
              preserveAspectRatio="none"
            >
              <rect x="0" y="120" width="40" height="180" fill="#000" />
              <rect x="50" y="90" width="55" height="210" fill="#000" />
              <rect x="120" y="150" width="35" height="150" fill="#000" />
              <rect x="170" y="60" width="60" height="240" fill="#000" />
              <rect x="250" y="110" width="40" height="190" fill="#000" />
              <rect x="320" y="40" width="70" height="260" fill="#000" />
              <rect x="420" y="130" width="45" height="170" fill="#000" />
              <rect x="480" y="80" width="60" height="220" fill="#000" />
              <rect x="560" y="140" width="40" height="160" fill="#000" />
              <rect x="620" y="70" width="65" height="230" fill="#000" />
              <rect x="700" y="120" width="50" height="180" fill="#000" />
              <rect x="760" y="100" width="40" height="200" fill="#000" />
            </svg>

            {slides.map((slide, i) => (
              <div
                key={slide.title}
                className={`absolute inset-0 flex flex-col justify-between p-6 text-white transition-opacity duration-700 ease-in-out sm:p-8 ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <div className="grid grid-cols-4 gap-3 text-center">
                  {slide.steps.map((s) => (
                    <div key={s.label} className="flex flex-col items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur sm:h-12 sm:w-12">
                        <div className="h-4 w-4 rounded-full bg-white/80 sm:h-5 sm:w-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wide sm:text-xs">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-black/25 p-4 backdrop-blur-sm">
                  <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                    {slide.steps.map((s, idx) => (
                      <span key={s.label}>
                        {idx + 1}. {s.desc}{" "}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 bg-white py-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Tampilkan slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-brand-red" : "w-1.5 bg-brand-line"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}