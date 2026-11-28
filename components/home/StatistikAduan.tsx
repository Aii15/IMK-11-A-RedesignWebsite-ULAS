"use client";

import { statistikAduan } from "@/lib/data/dummy";
import { useReveal } from "@/lib/hooks/useReveal";

function Counter({ value }: { value: number }) {
  return <>{value.toLocaleString("id-ID")}</>;
}

export default function StatistikAduan() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#2a0507] via-[#4A0F12] to-[#6b1a1f] py-16 text-white">
      <svg
        viewBox="0 0 900 260"
        className="pointer-events-none absolute bottom-0 right-0 h-48 w-full max-w-5xl opacity-20"
        preserveAspectRatio="xMaxYMax meet"
      >
        <rect x="560" y="140" width="40" height="120" fill="#fff" />
        <rect x="610" y="100" width="55" height="160" fill="#fff" />
        <rect x="680" y="160" width="35" height="100" fill="#fff" />
        <rect x="730" y="70" width="60" height="190" fill="#fff" />
        <rect x="810" y="120" width="40" height="140" fill="#fff" />
        <rect x="860" y="40" width="30" height="220" fill="#fff" />
      </svg>

      <div ref={ref} className="reveal relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-extrabold tracking-wide sm:text-3xl">
          STATISTIK ADUAN
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {statistikAduan.map((col) => (
            <div key={col.key} className="text-center">
              <p className="text-xs font-bold tracking-wider text-white/70">{col.label}</p>
              <div className="mt-4 h-px w-full bg-white/15" />

              <p className="mt-5 text-4xl font-extrabold sm:text-5xl">
                <Counter value={col.masuk} />
              </p>
              <p className="text-xs text-white/60">aduan masuk</p>

              <p className="mt-4 text-2xl font-bold text-brand-red/90 sm:text-3xl">
                <Counter value={col.direspon} />
              </p>
              <p className="text-xs text-white/60">telah direspon</p>

              <p className="mt-4 text-2xl font-bold text-amber-300/90 sm:text-3xl">
                <Counter value={col.terselesaikan} />
              </p>
              <p className="text-xs text-white/60">aduan terselesaikan</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}